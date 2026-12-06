function Dh(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var Oa = { exports: {} }, gi = {}, Fa = { exports: {} }, je = {};
var Bc;
function Bh() {
  if (Bc) return je;
  Bc = 1;
  var a = /* @__PURE__ */ Symbol.for("react.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), k = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), w = Symbol.iterator;
  function _(S) {
    return S === null || typeof S != "object" ? null : (S = w && S[w] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, L = Object.assign, C = {};
  function P(S, R, ae) {
    this.props = S, this.context = R, this.refs = C, this.updater = ae || M;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(S, R) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, R, "setState");
  }, P.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function D() {
  }
  D.prototype = P.prototype;
  function B(S, R, ae) {
    this.props = S, this.context = R, this.refs = C, this.updater = ae || M;
  }
  var W = B.prototype = new D();
  W.constructor = B, L(W, P.prototype), W.isPureReactComponent = !0;
  var te = Array.isArray, fe = Object.prototype.hasOwnProperty, Ee = { current: null }, de = { key: !0, ref: !0, __self: !0, __source: !0 };
  function b(S, R, ae) {
    var ce, ge = {}, ye = null, Ne = null;
    if (R != null) for (ce in R.ref !== void 0 && (Ne = R.ref), R.key !== void 0 && (ye = "" + R.key), R) fe.call(R, ce) && !de.hasOwnProperty(ce) && (ge[ce] = R[ce]);
    var xe = arguments.length - 2;
    if (xe === 1) ge.children = ae;
    else if (1 < xe) {
      for (var Ce = Array(xe), z = 0; z < xe; z++) Ce[z] = arguments[z + 2];
      ge.children = Ce;
    }
    if (S && S.defaultProps) for (ce in xe = S.defaultProps, xe) ge[ce] === void 0 && (ge[ce] = xe[ce]);
    return { $$typeof: a, type: S, key: ye, ref: Ne, props: ge, _owner: Ee.current };
  }
  function le(S, R) {
    return { $$typeof: a, type: S.type, key: R, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function we(S) {
    return typeof S == "object" && S !== null && S.$$typeof === a;
  }
  function Pe(S) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(ae) {
      return R[ae];
    });
  }
  var Be = /\/+/g;
  function $e(S, R) {
    return typeof S == "object" && S !== null && S.key != null ? Pe("" + S.key) : R.toString(36);
  }
  function Ae(S, R, ae, ce, ge) {
    var ye = typeof S;
    (ye === "undefined" || ye === "boolean") && (S = null);
    var Ne = !1;
    if (S === null) Ne = !0;
    else switch (ye) {
      case "string":
      case "number":
        Ne = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case a:
          case r:
            Ne = !0;
        }
    }
    if (Ne) return Ne = S, ge = ge(Ne), S = ce === "" ? "." + $e(Ne, 0) : ce, te(ge) ? (ae = "", S != null && (ae = S.replace(Be, "$&/") + "/"), Ae(ge, R, ae, "", function(z) {
      return z;
    })) : ge != null && (we(ge) && (ge = le(ge, ae + (!ge.key || Ne && Ne.key === ge.key ? "" : ("" + ge.key).replace(Be, "$&/") + "/") + S)), R.push(ge)), 1;
    if (Ne = 0, ce = ce === "" ? "." : ce + ":", te(S)) for (var xe = 0; xe < S.length; xe++) {
      ye = S[xe];
      var Ce = ce + $e(ye, xe);
      Ne += Ae(ye, R, ae, Ce, ge);
    }
    else if (Ce = _(S), typeof Ce == "function") for (S = Ce.call(S), xe = 0; !(ye = S.next()).done; ) ye = ye.value, Ce = ce + $e(ye, xe++), Ne += Ae(ye, R, ae, Ce, ge);
    else if (ye === "object") throw R = String(S), Error("Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead.");
    return Ne;
  }
  function We(S, R, ae) {
    if (S == null) return S;
    var ce = [], ge = 0;
    return Ae(S, ce, "", "", function(ye) {
      return R.call(ae, ye, ge++);
    }), ce;
  }
  function Ue(S) {
    if (S._status === -1) {
      var R = S._result;
      R = R(), R.then(function(ae) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = ae);
      }, function(ae) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = ae);
      }), S._status === -1 && (S._status = 0, S._result = R);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var Te = { current: null }, $ = { transition: null }, J = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: $, ReactCurrentOwner: Ee };
  function U() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return je.Children = { map: We, forEach: function(S, R, ae) {
    We(S, function() {
      R.apply(this, arguments);
    }, ae);
  }, count: function(S) {
    var R = 0;
    return We(S, function() {
      R++;
    }), R;
  }, toArray: function(S) {
    return We(S, function(R) {
      return R;
    }) || [];
  }, only: function(S) {
    if (!we(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, je.Component = P, je.Fragment = s, je.Profiler = c, je.PureComponent = B, je.StrictMode = u, je.Suspense = g, je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = J, je.act = U, je.cloneElement = function(S, R, ae) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var ce = L({}, S.props), ge = S.key, ye = S.ref, Ne = S._owner;
    if (R != null) {
      if (R.ref !== void 0 && (ye = R.ref, Ne = Ee.current), R.key !== void 0 && (ge = "" + R.key), S.type && S.type.defaultProps) var xe = S.type.defaultProps;
      for (Ce in R) fe.call(R, Ce) && !de.hasOwnProperty(Ce) && (ce[Ce] = R[Ce] === void 0 && xe !== void 0 ? xe[Ce] : R[Ce]);
    }
    var Ce = arguments.length - 2;
    if (Ce === 1) ce.children = ae;
    else if (1 < Ce) {
      xe = Array(Ce);
      for (var z = 0; z < Ce; z++) xe[z] = arguments[z + 2];
      ce.children = xe;
    }
    return { $$typeof: a, type: S.type, key: ge, ref: ye, props: ce, _owner: Ne };
  }, je.createContext = function(S) {
    return S = { $$typeof: p, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: d, _context: S }, S.Consumer = S;
  }, je.createElement = b, je.createFactory = function(S) {
    var R = b.bind(null, S);
    return R.type = S, R;
  }, je.createRef = function() {
    return { current: null };
  }, je.forwardRef = function(S) {
    return { $$typeof: m, render: S };
  }, je.isValidElement = we, je.lazy = function(S) {
    return { $$typeof: j, _payload: { _status: -1, _result: S }, _init: Ue };
  }, je.memo = function(S, R) {
    return { $$typeof: k, type: S, compare: R === void 0 ? null : R };
  }, je.startTransition = function(S) {
    var R = $.transition;
    $.transition = {};
    try {
      S();
    } finally {
      $.transition = R;
    }
  }, je.unstable_act = U, je.useCallback = function(S, R) {
    return Te.current.useCallback(S, R);
  }, je.useContext = function(S) {
    return Te.current.useContext(S);
  }, je.useDebugValue = function() {
  }, je.useDeferredValue = function(S) {
    return Te.current.useDeferredValue(S);
  }, je.useEffect = function(S, R) {
    return Te.current.useEffect(S, R);
  }, je.useId = function() {
    return Te.current.useId();
  }, je.useImperativeHandle = function(S, R, ae) {
    return Te.current.useImperativeHandle(S, R, ae);
  }, je.useInsertionEffect = function(S, R) {
    return Te.current.useInsertionEffect(S, R);
  }, je.useLayoutEffect = function(S, R) {
    return Te.current.useLayoutEffect(S, R);
  }, je.useMemo = function(S, R) {
    return Te.current.useMemo(S, R);
  }, je.useReducer = function(S, R, ae) {
    return Te.current.useReducer(S, R, ae);
  }, je.useRef = function(S) {
    return Te.current.useRef(S);
  }, je.useState = function(S) {
    return Te.current.useState(S);
  }, je.useSyncExternalStore = function(S, R, ae) {
    return Te.current.useSyncExternalStore(S, R, ae);
  }, je.useTransition = function() {
    return Te.current.useTransition();
  }, je.version = "18.3.1", je;
}
var Uc;
function eo() {
  return Uc || (Uc = 1, Fa.exports = Bh()), Fa.exports;
}
var Vc;
function Uh() {
  if (Vc) return gi;
  Vc = 1;
  var a = eo(), r = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, g, k) {
    var j, w = {}, _ = null, M = null;
    k !== void 0 && (_ = "" + k), g.key !== void 0 && (_ = "" + g.key), g.ref !== void 0 && (M = g.ref);
    for (j in g) u.call(g, j) && !d.hasOwnProperty(j) && (w[j] = g[j]);
    if (m && m.defaultProps) for (j in g = m.defaultProps, g) w[j] === void 0 && (w[j] = g[j]);
    return { $$typeof: r, type: m, key: _, ref: M, props: w, _owner: c.current };
  }
  return gi.Fragment = s, gi.jsx = p, gi.jsxs = p, gi;
}
var Hc;
function Vh() {
  return Hc || (Hc = 1, Oa.exports = Uh()), Oa.exports;
}
var f = Vh(), ee = eo(), Os = {}, $a = { exports: {} }, Et = {}, za = { exports: {} }, Da = {};
var Wc;
function Hh() {
  return Wc || (Wc = 1, (function(a) {
    function r($, J) {
      var U = $.length;
      $.push(J);
      e: for (; 0 < U; ) {
        var S = U - 1 >>> 1, R = $[S];
        if (0 < c(R, J)) $[S] = J, $[U] = R, U = S;
        else break e;
      }
    }
    function s($) {
      return $.length === 0 ? null : $[0];
    }
    function u($) {
      if ($.length === 0) return null;
      var J = $[0], U = $.pop();
      if (U !== J) {
        $[0] = U;
        e: for (var S = 0, R = $.length, ae = R >>> 1; S < ae; ) {
          var ce = 2 * (S + 1) - 1, ge = $[ce], ye = ce + 1, Ne = $[ye];
          if (0 > c(ge, U)) ye < R && 0 > c(Ne, ge) ? ($[S] = Ne, $[ye] = U, S = ye) : ($[S] = ge, $[ce] = U, S = ce);
          else if (ye < R && 0 > c(Ne, U)) $[S] = Ne, $[ye] = U, S = ye;
          else break e;
        }
      }
      return J;
    }
    function c($, J) {
      var U = $.sortIndex - J.sortIndex;
      return U !== 0 ? U : $.id - J.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      a.unstable_now = function() {
        return d.now();
      };
    } else {
      var p = Date, m = p.now();
      a.unstable_now = function() {
        return p.now() - m;
      };
    }
    var g = [], k = [], j = 1, w = null, _ = 3, M = !1, L = !1, C = !1, P = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, B = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function W($) {
      for (var J = s(k); J !== null; ) {
        if (J.callback === null) u(k);
        else if (J.startTime <= $) u(k), J.sortIndex = J.expirationTime, r(g, J);
        else break;
        J = s(k);
      }
    }
    function te($) {
      if (C = !1, W($), !L) if (s(g) !== null) L = !0, Ue(fe);
      else {
        var J = s(k);
        J !== null && Te(te, J.startTime - $);
      }
    }
    function fe($, J) {
      L = !1, C && (C = !1, D(b), b = -1), M = !0;
      var U = _;
      try {
        for (W(J), w = s(g); w !== null && (!(w.expirationTime > J) || $ && !Pe()); ) {
          var S = w.callback;
          if (typeof S == "function") {
            w.callback = null, _ = w.priorityLevel;
            var R = S(w.expirationTime <= J);
            J = a.unstable_now(), typeof R == "function" ? w.callback = R : w === s(g) && u(g), W(J);
          } else u(g);
          w = s(g);
        }
        if (w !== null) var ae = !0;
        else {
          var ce = s(k);
          ce !== null && Te(te, ce.startTime - J), ae = !1;
        }
        return ae;
      } finally {
        w = null, _ = U, M = !1;
      }
    }
    var Ee = !1, de = null, b = -1, le = 5, we = -1;
    function Pe() {
      return !(a.unstable_now() - we < le);
    }
    function Be() {
      if (de !== null) {
        var $ = a.unstable_now();
        we = $;
        var J = !0;
        try {
          J = de(!0, $);
        } finally {
          J ? $e() : (Ee = !1, de = null);
        }
      } else Ee = !1;
    }
    var $e;
    if (typeof B == "function") $e = function() {
      B(Be);
    };
    else if (typeof MessageChannel < "u") {
      var Ae = new MessageChannel(), We = Ae.port2;
      Ae.port1.onmessage = Be, $e = function() {
        We.postMessage(null);
      };
    } else $e = function() {
      P(Be, 0);
    };
    function Ue($) {
      de = $, Ee || (Ee = !0, $e());
    }
    function Te($, J) {
      b = P(function() {
        $(a.unstable_now());
      }, J);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function($) {
      $.callback = null;
    }, a.unstable_continueExecution = function() {
      L || M || (L = !0, Ue(fe));
    }, a.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : le = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, a.unstable_getFirstCallbackNode = function() {
      return s(g);
    }, a.unstable_next = function($) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = _;
      }
      var U = _;
      _ = J;
      try {
        return $();
      } finally {
        _ = U;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function($, J) {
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
      var U = _;
      _ = $;
      try {
        return J();
      } finally {
        _ = U;
      }
    }, a.unstable_scheduleCallback = function($, J, U) {
      var S = a.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? S + U : S) : U = S, $) {
        case 1:
          var R = -1;
          break;
        case 2:
          R = 250;
          break;
        case 5:
          R = 1073741823;
          break;
        case 4:
          R = 1e4;
          break;
        default:
          R = 5e3;
      }
      return R = U + R, $ = { id: j++, callback: J, priorityLevel: $, startTime: U, expirationTime: R, sortIndex: -1 }, U > S ? ($.sortIndex = U, r(k, $), s(g) === null && $ === s(k) && (C ? (D(b), b = -1) : C = !0, Te(te, U - S))) : ($.sortIndex = R, r(g, $), L || M || (L = !0, Ue(fe))), $;
    }, a.unstable_shouldYield = Pe, a.unstable_wrapCallback = function($) {
      var J = _;
      return function() {
        var U = _;
        _ = J;
        try {
          return $.apply(this, arguments);
        } finally {
          _ = U;
        }
      };
    };
  })(Da)), Da;
}
var bc;
function Wh() {
  return bc || (bc = 1, za.exports = Hh()), za.exports;
}
var Kc;
function bh() {
  if (Kc) return Et;
  Kc = 1;
  var a = eo(), r = Wh();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function d(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, k = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, j = {}, w = {};
  function _(e) {
    return g.call(w, e) ? !0 : g.call(j, e) ? !1 : k.test(e) ? w[e] = !0 : (j[e] = !0, !1);
  }
  function M(e, t, n, i) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return i ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function L(e, t, n, i) {
    if (t === null || typeof t > "u" || M(e, t, n, i)) return !0;
    if (i) return !1;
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
  function C(e, t, n, i, l, o, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = h;
  }
  var P = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    P[e] = new C(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    P[t] = new C(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    P[e] = new C(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    P[e] = new C(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    P[e] = new C(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    P[e] = new C(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    P[e] = new C(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    P[e] = new C(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    P[e] = new C(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var D = /[\-:]([a-z])/g;
  function B(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      B
    );
    P[t] = new C(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, B);
    P[t] = new C(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, B);
    P[t] = new C(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    P[e] = new C(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), P.xlinkHref = new C("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    P[e] = new C(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function W(e, t, n, i) {
    var l = P.hasOwnProperty(t) ? P[t] : null;
    (l !== null ? l.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (L(t, n, l, i) && (n = null), i || l === null ? _(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, i = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var te = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, fe = /* @__PURE__ */ Symbol.for("react.element"), Ee = /* @__PURE__ */ Symbol.for("react.portal"), de = /* @__PURE__ */ Symbol.for("react.fragment"), b = /* @__PURE__ */ Symbol.for("react.strict_mode"), le = /* @__PURE__ */ Symbol.for("react.profiler"), we = /* @__PURE__ */ Symbol.for("react.provider"), Pe = /* @__PURE__ */ Symbol.for("react.context"), Be = /* @__PURE__ */ Symbol.for("react.forward_ref"), $e = /* @__PURE__ */ Symbol.for("react.suspense"), Ae = /* @__PURE__ */ Symbol.for("react.suspense_list"), We = /* @__PURE__ */ Symbol.for("react.memo"), Ue = /* @__PURE__ */ Symbol.for("react.lazy"), Te = /* @__PURE__ */ Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var U = Object.assign, S;
  function R(e) {
    if (S === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
  }
  var ae = !1;
  function ce(e, t) {
    if (!e || ae) return "";
    ae = !0;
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
        } catch (T) {
          var i = T;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (T) {
          i = T;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (T) {
          i = T;
        }
        e();
      }
    } catch (T) {
      if (T && i && typeof T.stack == "string") {
        for (var l = T.stack.split(`
`), o = i.stack.split(`
`), h = l.length - 1, v = o.length - 1; 1 <= h && 0 <= v && l[h] !== o[v]; ) v--;
        for (; 1 <= h && 0 <= v; h--, v--) if (l[h] !== o[v]) {
          if (h !== 1 || v !== 1)
            do
              if (h--, v--, 0 > v || l[h] !== o[v]) {
                var y = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
              }
            while (1 <= h && 0 <= v);
          break;
        }
      }
    } finally {
      ae = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? R(e) : "";
  }
  function ge(e) {
    switch (e.tag) {
      case 5:
        return R(e.type);
      case 16:
        return R("Lazy");
      case 13:
        return R("Suspense");
      case 19:
        return R("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ce(e.type, !1), e;
      case 11:
        return e = ce(e.type.render, !1), e;
      case 1:
        return e = ce(e.type, !0), e;
      default:
        return "";
    }
  }
  function ye(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case de:
        return "Fragment";
      case Ee:
        return "Portal";
      case le:
        return "Profiler";
      case b:
        return "StrictMode";
      case $e:
        return "Suspense";
      case Ae:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Pe:
        return (e.displayName || "Context") + ".Consumer";
      case we:
        return (e._context.displayName || "Context") + ".Provider";
      case Be:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case We:
        return t = e.displayName || null, t !== null ? t : ye(e.type) || "Memo";
      case Ue:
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
        return t === b ? "StrictMode" : "Mode";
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
  function xe(e) {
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
  function Ce(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function z(e) {
    var t = Ce(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(h) {
        i = "" + h, o.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return i;
      }, setValue: function(h) {
        i = "" + h;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Z(e) {
    e._valueTracker || (e._valueTracker = z(e));
  }
  function V(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = Ce(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ne(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ue(e, t) {
    var n = t.checked;
    return U({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function q(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    n = xe(t.value != null ? t.value : n), e._wrapperState = { initialChecked: i, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function se(e, t) {
    t = t.checked, t != null && W(e, "checked", t, !1);
  }
  function Y(e, t) {
    se(e, t);
    var n = xe(t.value), i = t.type;
    if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && pe(e, t.type, xe(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function he(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function pe(e, t, n) {
    (t !== "number" || ne(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Se = Array.isArray;
  function Re(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + xe(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, i && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function _e(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return U({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ve(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (Se(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: xe(n) };
  }
  function rt(e, t) {
    var n = xe(t.value), i = xe(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), i != null && (e.defaultValue = "" + i);
  }
  function en(e) {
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
  var Ye, Mt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, i, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, i, l);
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
  var tn = {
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
  Object.keys(tn).forEach(function(e) {
    Oe.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), tn[t] = tn[e];
    });
  });
  function Fe(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || tn.hasOwnProperty(e) && tn[e] ? ("" + t).trim() : t + "px";
  }
  function ve(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, l = Fe(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var me = U({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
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
  var nn = null;
  function Ct(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Fn = null, Gt = null, Qt = null;
  function rr(e) {
    if (e = ni(e)) {
      if (typeof Fn != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = Yi(t), Fn(e.stateNode, e.type, t));
    }
  }
  function ro(e) {
    Gt ? Qt ? Qt.push(e) : Qt = [e] : Gt = e;
  }
  function io() {
    if (Gt) {
      var e = Gt, t = Qt;
      if (Qt = Gt = null, rr(e), t) for (e = 0; e < t.length; e++) rr(t[e]);
    }
  }
  function so(e, t) {
    return e(t);
  }
  function lo() {
  }
  var Js = !1;
  function ao(e, t, n) {
    if (Js) return e(t, n);
    Js = !0;
    try {
      return so(e, t, n);
    } finally {
      Js = !1, (Gt !== null || Qt !== null) && (lo(), io());
    }
  }
  function Or(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = Yi(n);
    if (i === null) return null;
    n = i[t];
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var Zs = !1;
  if (m) try {
    var Fr = {};
    Object.defineProperty(Fr, "passive", { get: function() {
      Zs = !0;
    } }), window.addEventListener("test", Fr, Fr), window.removeEventListener("test", Fr, Fr);
  } catch {
    Zs = !1;
  }
  function bf(e, t, n, i, l, o, h, v, y) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (I) {
      this.onError(I);
    }
  }
  var $r = !1, Pi = null, Mi = !1, el = null, Kf = { onError: function(e) {
    $r = !0, Pi = e;
  } };
  function Gf(e, t, n, i, l, o, h, v, y) {
    $r = !1, Pi = null, bf.apply(Kf, arguments);
  }
  function Qf(e, t, n, i, l, o, h, v, y) {
    if (Gf.apply(this, arguments), $r) {
      if ($r) {
        var T = Pi;
        $r = !1, Pi = null;
      } else throw Error(s(198));
      Mi || (Mi = !0, el = T);
    }
  }
  function $n(e) {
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
  function oo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function uo(e) {
    if ($n(e) !== e) throw Error(s(188));
  }
  function qf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = $n(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (i = l.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return uo(l), e;
          if (o === i) return uo(l), t;
          o = o.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== i.return) n = l, i = o;
      else {
        for (var h = !1, v = l.child; v; ) {
          if (v === n) {
            h = !0, n = l, i = o;
            break;
          }
          if (v === i) {
            h = !0, i = l, n = o;
            break;
          }
          v = v.sibling;
        }
        if (!h) {
          for (v = o.child; v; ) {
            if (v === n) {
              h = !0, n = o, i = l;
              break;
            }
            if (v === i) {
              h = !0, i = o, n = l;
              break;
            }
            v = v.sibling;
          }
          if (!h) throw Error(s(189));
        }
      }
      if (n.alternate !== i) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function co(e) {
    return e = qf(e), e !== null ? fo(e) : null;
  }
  function fo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = fo(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ho = r.unstable_scheduleCallback, po = r.unstable_cancelCallback, Yf = r.unstable_shouldYield, Xf = r.unstable_requestPaint, Je = r.unstable_now, Jf = r.unstable_getCurrentPriorityLevel, tl = r.unstable_ImmediatePriority, mo = r.unstable_UserBlockingPriority, Ci = r.unstable_NormalPriority, Zf = r.unstable_LowPriority, vo = r.unstable_IdlePriority, Ri = null, qt = null;
  function ed(e) {
    if (qt && typeof qt.onCommitFiberRoot == "function") try {
      qt.onCommitFiberRoot(Ri, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : rd, td = Math.log, nd = Math.LN2;
  function rd(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (td(e) / nd | 0) | 0;
  }
  var Li = 64, Ai = 4194304;
  function zr(e) {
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
  function Ii(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, l = e.suspendedLanes, o = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var v = h & ~l;
      v !== 0 ? i = zr(v) : (o &= h, o !== 0 && (i = zr(o)));
    } else h = n & ~l, h !== 0 ? i = zr(h) : o !== 0 && (i = zr(o));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & l) === 0 && (l = i & -i, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - $t(t), l = 1 << n, i |= e[n], t &= ~l;
    return i;
  }
  function id(e, t) {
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
  function sd(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var h = 31 - $t(o), v = 1 << h, y = l[h];
      y === -1 ? ((v & n) === 0 || (v & i) !== 0) && (l[h] = id(v, t)) : y <= t && (e.expiredLanes |= v), o &= ~v;
    }
  }
  function nl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function go() {
    var e = Li;
    return Li <<= 1, (Li & 4194240) === 0 && (Li = 64), e;
  }
  function rl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Dr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = n;
  }
  function ld(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - $t(n), o = 1 << l;
      t[l] = 0, i[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function il(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - $t(n), l = 1 << i;
      l & t | e[i] & t && (e[i] |= t), n &= ~l;
    }
  }
  var ze = 0;
  function yo(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ko, sl, wo, xo, So, ll = !1, Oi = [], mn = null, vn = null, gn = null, Br = /* @__PURE__ */ new Map(), Ur = /* @__PURE__ */ new Map(), yn = [], ad = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function jo(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        mn = null;
        break;
      case "dragenter":
      case "dragleave":
        vn = null;
        break;
      case "mouseover":
      case "mouseout":
        gn = null;
        break;
      case "pointerover":
      case "pointerout":
        Br.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ur.delete(t.pointerId);
    }
  }
  function Vr(e, t, n, i, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: o, targetContainers: [l] }, t !== null && (t = ni(t), t !== null && sl(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function od(e, t, n, i, l) {
    switch (t) {
      case "focusin":
        return mn = Vr(mn, e, t, n, i, l), !0;
      case "dragenter":
        return vn = Vr(vn, e, t, n, i, l), !0;
      case "mouseover":
        return gn = Vr(gn, e, t, n, i, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Br.set(o, Vr(Br.get(o) || null, e, t, n, i, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Ur.set(o, Vr(Ur.get(o) || null, e, t, n, i, l)), !0;
    }
    return !1;
  }
  function Eo(e) {
    var t = zn(e.target);
    if (t !== null) {
      var n = $n(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = oo(n), t !== null) {
            e.blockedOn = t, So(e.priority, function() {
              wo(n);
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
  function Fi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ol(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        nn = i, n.target.dispatchEvent(i), nn = null;
      } else return t = ni(n), t !== null && sl(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function No(e, t, n) {
    Fi(e) && n.delete(t);
  }
  function ud() {
    ll = !1, mn !== null && Fi(mn) && (mn = null), vn !== null && Fi(vn) && (vn = null), gn !== null && Fi(gn) && (gn = null), Br.forEach(No), Ur.forEach(No);
  }
  function Hr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ll || (ll = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, ud)));
  }
  function Wr(e) {
    function t(l) {
      return Hr(l, e);
    }
    if (0 < Oi.length) {
      Hr(Oi[0], e);
      for (var n = 1; n < Oi.length; n++) {
        var i = Oi[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (mn !== null && Hr(mn, e), vn !== null && Hr(vn, e), gn !== null && Hr(gn, e), Br.forEach(t), Ur.forEach(t), n = 0; n < yn.length; n++) i = yn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < yn.length && (n = yn[0], n.blockedOn === null); ) Eo(n), n.blockedOn === null && yn.shift();
  }
  var ir = te.ReactCurrentBatchConfig, $i = !0;
  function cd(e, t, n, i) {
    var l = ze, o = ir.transition;
    ir.transition = null;
    try {
      ze = 1, al(e, t, n, i);
    } finally {
      ze = l, ir.transition = o;
    }
  }
  function fd(e, t, n, i) {
    var l = ze, o = ir.transition;
    ir.transition = null;
    try {
      ze = 4, al(e, t, n, i);
    } finally {
      ze = l, ir.transition = o;
    }
  }
  function al(e, t, n, i) {
    if ($i) {
      var l = ol(e, t, n, i);
      if (l === null) Nl(e, t, i, zi, n), jo(e, i);
      else if (od(l, e, t, n, i)) i.stopPropagation();
      else if (jo(e, i), t & 4 && -1 < ad.indexOf(e)) {
        for (; l !== null; ) {
          var o = ni(l);
          if (o !== null && ko(o), o = ol(e, t, n, i), o === null && Nl(e, t, i, zi, n), o === l) break;
          l = o;
        }
        l !== null && i.stopPropagation();
      } else Nl(e, t, i, null, n);
    }
  }
  var zi = null;
  function ol(e, t, n, i) {
    if (zi = null, e = Ct(i), e = zn(e), e !== null) if (t = $n(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = oo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return zi = e, null;
  }
  function _o(e) {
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
        switch (Jf()) {
          case tl:
            return 1;
          case mo:
            return 4;
          case Ci:
          case Zf:
            return 16;
          case vo:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var kn = null, ul = null, Di = null;
  function To() {
    if (Di) return Di;
    var e, t = ul, n = t.length, i, l = "value" in kn ? kn.value : kn.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === l[o - i]; i++) ;
    return Di = l.slice(e, 1 < i ? 1 - i : void 0);
  }
  function Bi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ui() {
    return !0;
  }
  function Po() {
    return !1;
  }
  function Nt(e) {
    function t(n, i, l, o, h) {
      this._reactName = n, this._targetInst = l, this.type = i, this.nativeEvent = o, this.target = h, this.currentTarget = null;
      for (var v in e) e.hasOwnProperty(v) && (n = e[v], this[v] = n ? n(o) : o[v]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ui : Po, this.isPropagationStopped = Po, this;
    }
    return U(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ui);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ui);
    }, persist: function() {
    }, isPersistent: Ui }), t;
  }
  var sr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, cl = Nt(sr), br = U({}, sr, { view: 0, detail: 0 }), dd = Nt(br), fl, dl, Kr, Vi = U({}, br, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: pl, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Kr && (Kr && e.type === "mousemove" ? (fl = e.screenX - Kr.screenX, dl = e.screenY - Kr.screenY) : dl = fl = 0, Kr = e), fl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : dl;
  } }), Mo = Nt(Vi), hd = U({}, Vi, { dataTransfer: 0 }), pd = Nt(hd), md = U({}, br, { relatedTarget: 0 }), hl = Nt(md), vd = U({}, sr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), gd = Nt(vd), yd = U({}, sr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), kd = Nt(yd), wd = U({}, sr, { data: 0 }), Co = Nt(wd), xd = {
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
  }, Sd = {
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
  }, jd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Ed(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = jd[e]) ? !!t[e] : !1;
  }
  function pl() {
    return Ed;
  }
  var Nd = U({}, br, { key: function(e) {
    if (e.key) {
      var t = xd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Bi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Sd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: pl, charCode: function(e) {
    return e.type === "keypress" ? Bi(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Bi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), _d = Nt(Nd), Td = U({}, Vi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ro = Nt(Td), Pd = U({}, br, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: pl }), Md = Nt(Pd), Cd = U({}, sr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Rd = Nt(Cd), Ld = U({}, Vi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ad = Nt(Ld), Id = [9, 13, 27, 32], ml = m && "CompositionEvent" in window, Gr = null;
  m && "documentMode" in document && (Gr = document.documentMode);
  var Od = m && "TextEvent" in window && !Gr, Lo = m && (!ml || Gr && 8 < Gr && 11 >= Gr), Ao = " ", Io = !1;
  function Oo(e, t) {
    switch (e) {
      case "keyup":
        return Id.indexOf(t.keyCode) !== -1;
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
  function Fo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var lr = !1;
  function Fd(e, t) {
    switch (e) {
      case "compositionend":
        return Fo(t);
      case "keypress":
        return t.which !== 32 ? null : (Io = !0, Ao);
      case "textInput":
        return e = t.data, e === Ao && Io ? null : e;
      default:
        return null;
    }
  }
  function $d(e, t) {
    if (lr) return e === "compositionend" || !ml && Oo(e, t) ? (e = To(), Di = ul = kn = null, lr = !1, e) : null;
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
        return Lo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var zd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function $o(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!zd[e.type] : t === "textarea";
  }
  function zo(e, t, n, i) {
    ro(i), t = Gi(t, "onChange"), 0 < t.length && (n = new cl("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var Qr = null, qr = null;
  function Dd(e) {
    nu(e, 0);
  }
  function Hi(e) {
    var t = fr(e);
    if (V(t)) return e;
  }
  function Bd(e, t) {
    if (e === "change") return t;
  }
  var Do = !1;
  if (m) {
    var vl;
    if (m) {
      var gl = "oninput" in document;
      if (!gl) {
        var Bo = document.createElement("div");
        Bo.setAttribute("oninput", "return;"), gl = typeof Bo.oninput == "function";
      }
      vl = gl;
    } else vl = !1;
    Do = vl && (!document.documentMode || 9 < document.documentMode);
  }
  function Uo() {
    Qr && (Qr.detachEvent("onpropertychange", Vo), qr = Qr = null);
  }
  function Vo(e) {
    if (e.propertyName === "value" && Hi(qr)) {
      var t = [];
      zo(t, qr, e, Ct(e)), ao(Dd, t);
    }
  }
  function Ud(e, t, n) {
    e === "focusin" ? (Uo(), Qr = t, qr = n, Qr.attachEvent("onpropertychange", Vo)) : e === "focusout" && Uo();
  }
  function Vd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Hi(qr);
  }
  function Hd(e, t) {
    if (e === "click") return Hi(t);
  }
  function Wd(e, t) {
    if (e === "input" || e === "change") return Hi(t);
  }
  function bd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : bd;
  function Yr(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var l = n[i];
      if (!g.call(t, l) || !zt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Ho(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Wo(e, t) {
    var n = Ho(e);
    e = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = e + n.textContent.length, e <= t && i >= t) return { node: n, offset: t - e };
        e = i;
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
      n = Ho(n);
    }
  }
  function bo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? bo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ko() {
    for (var e = window, t = ne(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ne(e.document);
    }
    return t;
  }
  function yl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Kd(e) {
    var t = Ko(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && bo(n.ownerDocument.documentElement, n)) {
      if (i !== null && yl(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(i.start, l);
          i = i.end === void 0 ? o : Math.min(i.end, l), !e.extend && o > i && (l = i, i = o, o = l), l = Wo(n, o);
          var h = Wo(
            n,
            i
          );
          l && h && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > i ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Gd = m && "documentMode" in document && 11 >= document.documentMode, ar = null, kl = null, Xr = null, wl = !1;
  function Go(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    wl || ar == null || ar !== ne(i) || (i = ar, "selectionStart" in i && yl(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), Xr && Yr(Xr, i) || (Xr = i, i = Gi(kl, "onSelect"), 0 < i.length && (t = new cl("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = ar)));
  }
  function Wi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var or = { animationend: Wi("Animation", "AnimationEnd"), animationiteration: Wi("Animation", "AnimationIteration"), animationstart: Wi("Animation", "AnimationStart"), transitionend: Wi("Transition", "TransitionEnd") }, xl = {}, Qo = {};
  m && (Qo = document.createElement("div").style, "AnimationEvent" in window || (delete or.animationend.animation, delete or.animationiteration.animation, delete or.animationstart.animation), "TransitionEvent" in window || delete or.transitionend.transition);
  function bi(e) {
    if (xl[e]) return xl[e];
    if (!or[e]) return e;
    var t = or[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Qo) return xl[e] = t[n];
    return e;
  }
  var qo = bi("animationend"), Yo = bi("animationiteration"), Xo = bi("animationstart"), Jo = bi("transitionend"), Zo = /* @__PURE__ */ new Map(), eu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function wn(e, t) {
    Zo.set(e, t), d(t, [e]);
  }
  for (var Sl = 0; Sl < eu.length; Sl++) {
    var jl = eu[Sl], Qd = jl.toLowerCase(), qd = jl[0].toUpperCase() + jl.slice(1);
    wn(Qd, "on" + qd);
  }
  wn(qo, "onAnimationEnd"), wn(Yo, "onAnimationIteration"), wn(Xo, "onAnimationStart"), wn("dblclick", "onDoubleClick"), wn("focusin", "onFocus"), wn("focusout", "onBlur"), wn(Jo, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Jr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Yd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jr));
  function tu(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, Qf(i, t, void 0, e), e.currentTarget = null;
  }
  function nu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], l = i.event;
      i = i.listeners;
      e: {
        var o = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var v = i[h], y = v.instance, T = v.currentTarget;
          if (v = v.listener, y !== o && l.isPropagationStopped()) break e;
          tu(l, v, T), o = y;
        }
        else for (h = 0; h < i.length; h++) {
          if (v = i[h], y = v.instance, T = v.currentTarget, v = v.listener, y !== o && l.isPropagationStopped()) break e;
          tu(l, v, T), o = y;
        }
      }
    }
    if (Mi) throw e = el, Mi = !1, el = null, e;
  }
  function be(e, t) {
    var n = t[Rl];
    n === void 0 && (n = t[Rl] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (ru(t, e, 2, !1), n.add(i));
  }
  function El(e, t, n) {
    var i = 0;
    t && (i |= 4), ru(n, e, i, t);
  }
  var Ki = "_reactListening" + Math.random().toString(36).slice(2);
  function Zr(e) {
    if (!e[Ki]) {
      e[Ki] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Yd.has(n) || El(n, !1, e), El(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ki] || (t[Ki] = !0, El("selectionchange", !1, t));
    }
  }
  function ru(e, t, n, i) {
    switch (_o(t)) {
      case 1:
        var l = cd;
        break;
      case 4:
        l = fd;
        break;
      default:
        l = al;
    }
    n = l.bind(null, t, n, e), l = void 0, !Zs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), i ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function Nl(e, t, n, i, l) {
    var o = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var h = i.tag;
      if (h === 3 || h === 4) {
        var v = i.stateNode.containerInfo;
        if (v === l || v.nodeType === 8 && v.parentNode === l) break;
        if (h === 4) for (h = i.return; h !== null; ) {
          var y = h.tag;
          if ((y === 3 || y === 4) && (y = h.stateNode.containerInfo, y === l || y.nodeType === 8 && y.parentNode === l)) return;
          h = h.return;
        }
        for (; v !== null; ) {
          if (h = zn(v), h === null) return;
          if (y = h.tag, y === 5 || y === 6) {
            i = o = h;
            continue e;
          }
          v = v.parentNode;
        }
      }
      i = i.return;
    }
    ao(function() {
      var T = o, I = Ct(n), O = [];
      e: {
        var A = Zo.get(e);
        if (A !== void 0) {
          var H = cl, G = e;
          switch (e) {
            case "keypress":
              if (Bi(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = _d;
              break;
            case "focusin":
              G = "focus", H = hl;
              break;
            case "focusout":
              G = "blur", H = hl;
              break;
            case "beforeblur":
            case "afterblur":
              H = hl;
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
              H = Mo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = pd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Md;
              break;
            case qo:
            case Yo:
            case Xo:
              H = gd;
              break;
            case Jo:
              H = Rd;
              break;
            case "scroll":
              H = dd;
              break;
            case "wheel":
              H = Ad;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = kd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = Ro;
          }
          var Q = (t & 4) !== 0, Ze = !Q && e === "scroll", E = Q ? A !== null ? A + "Capture" : null : A;
          Q = [];
          for (var x = T, N; x !== null; ) {
            N = x;
            var F = N.stateNode;
            if (N.tag === 5 && F !== null && (N = F, E !== null && (F = Or(x, E), F != null && Q.push(ei(x, F, N)))), Ze) break;
            x = x.return;
          }
          0 < Q.length && (A = new H(A, G, null, n, I), O.push({ event: A, listeners: Q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (A = e === "mouseover" || e === "pointerover", H = e === "mouseout" || e === "pointerout", A && n !== nn && (G = n.relatedTarget || n.fromElement) && (zn(G) || G[rn])) break e;
          if ((H || A) && (A = I.window === I ? I : (A = I.ownerDocument) ? A.defaultView || A.parentWindow : window, H ? (G = n.relatedTarget || n.toElement, H = T, G = G ? zn(G) : null, G !== null && (Ze = $n(G), G !== Ze || G.tag !== 5 && G.tag !== 6) && (G = null)) : (H = null, G = T), H !== G)) {
            if (Q = Mo, F = "onMouseLeave", E = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (Q = Ro, F = "onPointerLeave", E = "onPointerEnter", x = "pointer"), Ze = H == null ? A : fr(H), N = G == null ? A : fr(G), A = new Q(F, x + "leave", H, n, I), A.target = Ze, A.relatedTarget = N, F = null, zn(I) === T && (Q = new Q(E, x + "enter", G, n, I), Q.target = N, Q.relatedTarget = Ze, F = Q), Ze = F, H && G) t: {
              for (Q = H, E = G, x = 0, N = Q; N; N = ur(N)) x++;
              for (N = 0, F = E; F; F = ur(F)) N++;
              for (; 0 < x - N; ) Q = ur(Q), x--;
              for (; 0 < N - x; ) E = ur(E), N--;
              for (; x--; ) {
                if (Q === E || E !== null && Q === E.alternate) break t;
                Q = ur(Q), E = ur(E);
              }
              Q = null;
            }
            else Q = null;
            H !== null && iu(O, A, H, Q, !1), G !== null && Ze !== null && iu(O, Ze, G, Q, !0);
          }
        }
        e: {
          if (A = T ? fr(T) : window, H = A.nodeName && A.nodeName.toLowerCase(), H === "select" || H === "input" && A.type === "file") var X = Bd;
          else if ($o(A)) if (Do) X = Wd;
          else {
            X = Vd;
            var re = Ud;
          }
          else (H = A.nodeName) && H.toLowerCase() === "input" && (A.type === "checkbox" || A.type === "radio") && (X = Hd);
          if (X && (X = X(e, T))) {
            zo(O, X, n, I);
            break e;
          }
          re && re(e, A, T), e === "focusout" && (re = A._wrapperState) && re.controlled && A.type === "number" && pe(A, "number", A.value);
        }
        switch (re = T ? fr(T) : window, e) {
          case "focusin":
            ($o(re) || re.contentEditable === "true") && (ar = re, kl = T, Xr = null);
            break;
          case "focusout":
            Xr = kl = ar = null;
            break;
          case "mousedown":
            wl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            wl = !1, Go(O, n, I);
            break;
          case "selectionchange":
            if (Gd) break;
          case "keydown":
          case "keyup":
            Go(O, n, I);
        }
        var ie;
        if (ml) e: {
          switch (e) {
            case "compositionstart":
              var oe = "onCompositionStart";
              break e;
            case "compositionend":
              oe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              oe = "onCompositionUpdate";
              break e;
          }
          oe = void 0;
        }
        else lr ? Oo(e, n) && (oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (oe = "onCompositionStart");
        oe && (Lo && n.locale !== "ko" && (lr || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && lr && (ie = To()) : (kn = I, ul = "value" in kn ? kn.value : kn.textContent, lr = !0)), re = Gi(T, oe), 0 < re.length && (oe = new Co(oe, e, null, n, I), O.push({ event: oe, listeners: re }), ie ? oe.data = ie : (ie = Fo(n), ie !== null && (oe.data = ie)))), (ie = Od ? Fd(e, n) : $d(e, n)) && (T = Gi(T, "onBeforeInput"), 0 < T.length && (I = new Co("onBeforeInput", "beforeinput", null, n, I), O.push({ event: I, listeners: T }), I.data = ie));
      }
      nu(O, t);
    });
  }
  function ei(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Gi(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Or(e, n), o != null && i.unshift(ei(e, o, l)), o = Or(e, t), o != null && i.push(ei(e, o, l))), e = e.return;
    }
    return i;
  }
  function ur(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function iu(e, t, n, i, l) {
    for (var o = t._reactName, h = []; n !== null && n !== i; ) {
      var v = n, y = v.alternate, T = v.stateNode;
      if (y !== null && y === i) break;
      v.tag === 5 && T !== null && (v = T, l ? (y = Or(n, o), y != null && h.unshift(ei(n, y, v))) : l || (y = Or(n, o), y != null && h.push(ei(n, y, v)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var Xd = /\r\n?/g, Jd = /\u0000|\uFFFD/g;
  function su(e) {
    return (typeof e == "string" ? e : "" + e).replace(Xd, `
`).replace(Jd, "");
  }
  function Qi(e, t, n) {
    if (t = su(t), su(e) !== t && n) throw Error(s(425));
  }
  function qi() {
  }
  var _l = null, Tl = null;
  function Pl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ml = typeof setTimeout == "function" ? setTimeout : void 0, Zd = typeof clearTimeout == "function" ? clearTimeout : void 0, lu = typeof Promise == "function" ? Promise : void 0, eh = typeof queueMicrotask == "function" ? queueMicrotask : typeof lu < "u" ? function(e) {
    return lu.resolve(null).then(e).catch(th);
  } : Ml;
  function th(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Cl(e, t) {
    var n = t, i = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (i === 0) {
          e.removeChild(l), Wr(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = l;
    } while (n);
    Wr(t);
  }
  function xn(e) {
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
  function au(e) {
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
  var cr = Math.random().toString(36).slice(2), Yt = "__reactFiber$" + cr, ti = "__reactProps$" + cr, rn = "__reactContainer$" + cr, Rl = "__reactEvents$" + cr, nh = "__reactListeners$" + cr, rh = "__reactHandles$" + cr;
  function zn(e) {
    var t = e[Yt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[rn] || n[Yt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = au(e); e !== null; ) {
          if (n = e[Yt]) return n;
          e = au(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ni(e) {
    return e = e[Yt] || e[rn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function fr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Yi(e) {
    return e[ti] || null;
  }
  var Ll = [], dr = -1;
  function Sn(e) {
    return { current: e };
  }
  function Ke(e) {
    0 > dr || (e.current = Ll[dr], Ll[dr] = null, dr--);
  }
  function He(e, t) {
    dr++, Ll[dr] = e.current, e.current = t;
  }
  var jn = {}, dt = Sn(jn), kt = Sn(!1), Dn = jn;
  function hr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return jn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Xi() {
    Ke(kt), Ke(dt);
  }
  function ou(e, t, n) {
    if (dt.current !== jn) throw Error(s(168));
    He(dt, t), He(kt, n);
  }
  function uu(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var l in i) if (!(l in t)) throw Error(s(108, Ne(e) || "Unknown", l));
    return U({}, n, i);
  }
  function Ji(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || jn, Dn = dt.current, He(dt, e), He(kt, kt.current), !0;
  }
  function cu(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(s(169));
    n ? (e = uu(e, t, Dn), i.__reactInternalMemoizedMergedChildContext = e, Ke(kt), Ke(dt), He(dt, e)) : Ke(kt), He(kt, n);
  }
  var sn = null, Zi = !1, Al = !1;
  function fu(e) {
    sn === null ? sn = [e] : sn.push(e);
  }
  function ih(e) {
    Zi = !0, fu(e);
  }
  function En() {
    if (!Al && sn !== null) {
      Al = !0;
      var e = 0, t = ze;
      try {
        var n = sn;
        for (ze = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        sn = null, Zi = !1;
      } catch (l) {
        throw sn !== null && (sn = sn.slice(e + 1)), ho(tl, En), l;
      } finally {
        ze = t, Al = !1;
      }
    }
    return null;
  }
  var pr = [], mr = 0, es = null, ts = 0, Rt = [], Lt = 0, Bn = null, ln = 1, an = "";
  function Un(e, t) {
    pr[mr++] = ts, pr[mr++] = es, es = e, ts = t;
  }
  function du(e, t, n) {
    Rt[Lt++] = ln, Rt[Lt++] = an, Rt[Lt++] = Bn, Bn = e;
    var i = ln;
    e = an;
    var l = 32 - $t(i) - 1;
    i &= ~(1 << l), n += 1;
    var o = 32 - $t(t) + l;
    if (30 < o) {
      var h = l - l % 5;
      o = (i & (1 << h) - 1).toString(32), i >>= h, l -= h, ln = 1 << 32 - $t(t) + l | n << l | i, an = o + e;
    } else ln = 1 << o | n << l | i, an = e;
  }
  function Il(e) {
    e.return !== null && (Un(e, 1), du(e, 1, 0));
  }
  function Ol(e) {
    for (; e === es; ) es = pr[--mr], pr[mr] = null, ts = pr[--mr], pr[mr] = null;
    for (; e === Bn; ) Bn = Rt[--Lt], Rt[Lt] = null, an = Rt[--Lt], Rt[Lt] = null, ln = Rt[--Lt], Rt[Lt] = null;
  }
  var _t = null, Tt = null, Ge = !1, Dt = null;
  function hu(e, t) {
    var n = Ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function pu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = xn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Bn !== null ? { id: ln, overflow: an } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, _t = e, Tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Fl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function $l(e) {
    if (Ge) {
      var t = Tt;
      if (t) {
        var n = t;
        if (!pu(e, t)) {
          if (Fl(e)) throw Error(s(418));
          t = xn(n.nextSibling);
          var i = _t;
          t && pu(e, t) ? hu(i, n) : (e.flags = e.flags & -4097 | 2, Ge = !1, _t = e);
        }
      } else {
        if (Fl(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Ge = !1, _t = e;
      }
    }
  }
  function mu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    _t = e;
  }
  function ns(e) {
    if (e !== _t) return !1;
    if (!Ge) return mu(e), Ge = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Pl(e.type, e.memoizedProps)), t && (t = Tt)) {
      if (Fl(e)) throw vu(), Error(s(418));
      for (; t; ) hu(e, t), t = xn(t.nextSibling);
    }
    if (mu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Tt = xn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Tt = null;
      }
    } else Tt = _t ? xn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function vu() {
    for (var e = Tt; e; ) e = xn(e.nextSibling);
  }
  function vr() {
    Tt = _t = null, Ge = !1;
  }
  function zl(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  var sh = te.ReactCurrentBatchConfig;
  function ri(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var i = n.stateNode;
        }
        if (!i) throw Error(s(147, e));
        var l = i, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(h) {
          var v = l.refs;
          h === null ? delete v[o] : v[o] = h;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function rs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function gu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function yu(e) {
    function t(E, x) {
      if (e) {
        var N = E.deletions;
        N === null ? (E.deletions = [x], E.flags |= 16) : N.push(x);
      }
    }
    function n(E, x) {
      if (!e) return null;
      for (; x !== null; ) t(E, x), x = x.sibling;
      return null;
    }
    function i(E, x) {
      for (E = /* @__PURE__ */ new Map(); x !== null; ) x.key !== null ? E.set(x.key, x) : E.set(x.index, x), x = x.sibling;
      return E;
    }
    function l(E, x) {
      return E = Ln(E, x), E.index = 0, E.sibling = null, E;
    }
    function o(E, x, N) {
      return E.index = N, e ? (N = E.alternate, N !== null ? (N = N.index, N < x ? (E.flags |= 2, x) : N) : (E.flags |= 2, x)) : (E.flags |= 1048576, x);
    }
    function h(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function v(E, x, N, F) {
      return x === null || x.tag !== 6 ? (x = Ma(N, E.mode, F), x.return = E, x) : (x = l(x, N), x.return = E, x);
    }
    function y(E, x, N, F) {
      var X = N.type;
      return X === de ? I(E, x, N.props.children, F, N.key) : x !== null && (x.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Ue && gu(X) === x.type) ? (F = l(x, N.props), F.ref = ri(E, x, N), F.return = E, F) : (F = Ts(N.type, N.key, N.props, null, E.mode, F), F.ref = ri(E, x, N), F.return = E, F);
    }
    function T(E, x, N, F) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== N.containerInfo || x.stateNode.implementation !== N.implementation ? (x = Ca(N, E.mode, F), x.return = E, x) : (x = l(x, N.children || []), x.return = E, x);
    }
    function I(E, x, N, F, X) {
      return x === null || x.tag !== 7 ? (x = qn(N, E.mode, F, X), x.return = E, x) : (x = l(x, N), x.return = E, x);
    }
    function O(E, x, N) {
      if (typeof x == "string" && x !== "" || typeof x == "number") return x = Ma("" + x, E.mode, N), x.return = E, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case fe:
            return N = Ts(x.type, x.key, x.props, null, E.mode, N), N.ref = ri(E, null, x), N.return = E, N;
          case Ee:
            return x = Ca(x, E.mode, N), x.return = E, x;
          case Ue:
            var F = x._init;
            return O(E, F(x._payload), N);
        }
        if (Se(x) || J(x)) return x = qn(x, E.mode, N, null), x.return = E, x;
        rs(E, x);
      }
      return null;
    }
    function A(E, x, N, F) {
      var X = x !== null ? x.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number") return X !== null ? null : v(E, x, "" + N, F);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case fe:
            return N.key === X ? y(E, x, N, F) : null;
          case Ee:
            return N.key === X ? T(E, x, N, F) : null;
          case Ue:
            return X = N._init, A(
              E,
              x,
              X(N._payload),
              F
            );
        }
        if (Se(N) || J(N)) return X !== null ? null : I(E, x, N, F, null);
        rs(E, N);
      }
      return null;
    }
    function H(E, x, N, F, X) {
      if (typeof F == "string" && F !== "" || typeof F == "number") return E = E.get(N) || null, v(x, E, "" + F, X);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case fe:
            return E = E.get(F.key === null ? N : F.key) || null, y(x, E, F, X);
          case Ee:
            return E = E.get(F.key === null ? N : F.key) || null, T(x, E, F, X);
          case Ue:
            var re = F._init;
            return H(E, x, N, re(F._payload), X);
        }
        if (Se(F) || J(F)) return E = E.get(N) || null, I(x, E, F, X, null);
        rs(x, F);
      }
      return null;
    }
    function G(E, x, N, F) {
      for (var X = null, re = null, ie = x, oe = x = 0, at = null; ie !== null && oe < N.length; oe++) {
        ie.index > oe ? (at = ie, ie = null) : at = ie.sibling;
        var Le = A(E, ie, N[oe], F);
        if (Le === null) {
          ie === null && (ie = at);
          break;
        }
        e && ie && Le.alternate === null && t(E, ie), x = o(Le, x, oe), re === null ? X = Le : re.sibling = Le, re = Le, ie = at;
      }
      if (oe === N.length) return n(E, ie), Ge && Un(E, oe), X;
      if (ie === null) {
        for (; oe < N.length; oe++) ie = O(E, N[oe], F), ie !== null && (x = o(ie, x, oe), re === null ? X = ie : re.sibling = ie, re = ie);
        return Ge && Un(E, oe), X;
      }
      for (ie = i(E, ie); oe < N.length; oe++) at = H(ie, E, oe, N[oe], F), at !== null && (e && at.alternate !== null && ie.delete(at.key === null ? oe : at.key), x = o(at, x, oe), re === null ? X = at : re.sibling = at, re = at);
      return e && ie.forEach(function(An) {
        return t(E, An);
      }), Ge && Un(E, oe), X;
    }
    function Q(E, x, N, F) {
      var X = J(N);
      if (typeof X != "function") throw Error(s(150));
      if (N = X.call(N), N == null) throw Error(s(151));
      for (var re = X = null, ie = x, oe = x = 0, at = null, Le = N.next(); ie !== null && !Le.done; oe++, Le = N.next()) {
        ie.index > oe ? (at = ie, ie = null) : at = ie.sibling;
        var An = A(E, ie, Le.value, F);
        if (An === null) {
          ie === null && (ie = at);
          break;
        }
        e && ie && An.alternate === null && t(E, ie), x = o(An, x, oe), re === null ? X = An : re.sibling = An, re = An, ie = at;
      }
      if (Le.done) return n(
        E,
        ie
      ), Ge && Un(E, oe), X;
      if (ie === null) {
        for (; !Le.done; oe++, Le = N.next()) Le = O(E, Le.value, F), Le !== null && (x = o(Le, x, oe), re === null ? X = Le : re.sibling = Le, re = Le);
        return Ge && Un(E, oe), X;
      }
      for (ie = i(E, ie); !Le.done; oe++, Le = N.next()) Le = H(ie, E, oe, Le.value, F), Le !== null && (e && Le.alternate !== null && ie.delete(Le.key === null ? oe : Le.key), x = o(Le, x, oe), re === null ? X = Le : re.sibling = Le, re = Le);
      return e && ie.forEach(function(zh) {
        return t(E, zh);
      }), Ge && Un(E, oe), X;
    }
    function Ze(E, x, N, F) {
      if (typeof N == "object" && N !== null && N.type === de && N.key === null && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case fe:
            e: {
              for (var X = N.key, re = x; re !== null; ) {
                if (re.key === X) {
                  if (X = N.type, X === de) {
                    if (re.tag === 7) {
                      n(E, re.sibling), x = l(re, N.props.children), x.return = E, E = x;
                      break e;
                    }
                  } else if (re.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Ue && gu(X) === re.type) {
                    n(E, re.sibling), x = l(re, N.props), x.ref = ri(E, re, N), x.return = E, E = x;
                    break e;
                  }
                  n(E, re);
                  break;
                } else t(E, re);
                re = re.sibling;
              }
              N.type === de ? (x = qn(N.props.children, E.mode, F, N.key), x.return = E, E = x) : (F = Ts(N.type, N.key, N.props, null, E.mode, F), F.ref = ri(E, x, N), F.return = E, E = F);
            }
            return h(E);
          case Ee:
            e: {
              for (re = N.key; x !== null; ) {
                if (x.key === re) if (x.tag === 4 && x.stateNode.containerInfo === N.containerInfo && x.stateNode.implementation === N.implementation) {
                  n(E, x.sibling), x = l(x, N.children || []), x.return = E, E = x;
                  break e;
                } else {
                  n(E, x);
                  break;
                }
                else t(E, x);
                x = x.sibling;
              }
              x = Ca(N, E.mode, F), x.return = E, E = x;
            }
            return h(E);
          case Ue:
            return re = N._init, Ze(E, x, re(N._payload), F);
        }
        if (Se(N)) return G(E, x, N, F);
        if (J(N)) return Q(E, x, N, F);
        rs(E, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" ? (N = "" + N, x !== null && x.tag === 6 ? (n(E, x.sibling), x = l(x, N), x.return = E, E = x) : (n(E, x), x = Ma(N, E.mode, F), x.return = E, E = x), h(E)) : n(E, x);
    }
    return Ze;
  }
  var gr = yu(!0), ku = yu(!1), is = Sn(null), ss = null, yr = null, Dl = null;
  function Bl() {
    Dl = yr = ss = null;
  }
  function Ul(e) {
    var t = is.current;
    Ke(is), e._currentValue = t;
  }
  function Vl(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function kr(e, t) {
    ss = e, Dl = yr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (xt = !0), e.firstContext = null);
  }
  function At(e) {
    var t = e._currentValue;
    if (Dl !== e) if (e = { context: e, memoizedValue: t, next: null }, yr === null) {
      if (ss === null) throw Error(s(308));
      yr = e, ss.dependencies = { lanes: 0, firstContext: e };
    } else yr = yr.next = e;
    return t;
  }
  var Vn = null;
  function Hl(e) {
    Vn === null ? Vn = [e] : Vn.push(e);
  }
  function wu(e, t, n, i) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Hl(t)) : (n.next = l.next, l.next = n), t.interleaved = n, on(e, i);
  }
  function on(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Nn = !1;
  function Wl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function xu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function un(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function _n(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Me & 2) !== 0) {
      var l = i.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), i.pending = t, on(e, n);
    }
    return l = i.interleaved, l === null ? (t.next = t, Hl(i)) : (t.next = l.next, l.next = t), i.interleaved = t, on(e, n);
  }
  function ls(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, il(e, n);
    }
  }
  function Su(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var h = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = h : o = o.next = h, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: i.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: i.shared, effects: i.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function as(e, t, n, i) {
    var l = e.updateQueue;
    Nn = !1;
    var o = l.firstBaseUpdate, h = l.lastBaseUpdate, v = l.shared.pending;
    if (v !== null) {
      l.shared.pending = null;
      var y = v, T = y.next;
      y.next = null, h === null ? o = T : h.next = T, h = y;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, v = I.lastBaseUpdate, v !== h && (v === null ? I.firstBaseUpdate = T : v.next = T, I.lastBaseUpdate = y));
    }
    if (o !== null) {
      var O = l.baseState;
      h = 0, I = T = y = null, v = o;
      do {
        var A = v.lane, H = v.eventTime;
        if ((i & A) === A) {
          I !== null && (I = I.next = {
            eventTime: H,
            lane: 0,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null
          });
          e: {
            var G = e, Q = v;
            switch (A = t, H = n, Q.tag) {
              case 1:
                if (G = Q.payload, typeof G == "function") {
                  O = G.call(H, O, A);
                  break e;
                }
                O = G;
                break e;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = Q.payload, A = typeof G == "function" ? G.call(H, O, A) : G, A == null) break e;
                O = U({}, O, A);
                break e;
              case 2:
                Nn = !0;
            }
          }
          v.callback !== null && v.lane !== 0 && (e.flags |= 64, A = l.effects, A === null ? l.effects = [v] : A.push(v));
        } else H = { eventTime: H, lane: A, tag: v.tag, payload: v.payload, callback: v.callback, next: null }, I === null ? (T = I = H, y = O) : I = I.next = H, h |= A;
        if (v = v.next, v === null) {
          if (v = l.shared.pending, v === null) break;
          A = v, v = A.next, A.next = null, l.lastBaseUpdate = A, l.shared.pending = null;
        }
      } while (!0);
      if (I === null && (y = O), l.baseState = y, l.firstBaseUpdate = T, l.lastBaseUpdate = I, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      bn |= h, e.lanes = h, e.memoizedState = O;
    }
  }
  function ju(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], l = i.callback;
      if (l !== null) {
        if (i.callback = null, i = n, typeof l != "function") throw Error(s(191, l));
        l.call(i);
      }
    }
  }
  var ii = {}, Xt = Sn(ii), si = Sn(ii), li = Sn(ii);
  function Hn(e) {
    if (e === ii) throw Error(s(174));
    return e;
  }
  function bl(e, t) {
    switch (He(li, t), He(si, e), He(Xt, ii), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ie(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ie(t, e);
    }
    Ke(Xt), He(Xt, t);
  }
  function wr() {
    Ke(Xt), Ke(si), Ke(li);
  }
  function Eu(e) {
    Hn(li.current);
    var t = Hn(Xt.current), n = Ie(t, e.type);
    t !== n && (He(si, e), He(Xt, n));
  }
  function Kl(e) {
    si.current === e && (Ke(Xt), Ke(si));
  }
  var Qe = Sn(0);
  function os(e) {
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
  var Gl = [];
  function Ql() {
    for (var e = 0; e < Gl.length; e++) Gl[e]._workInProgressVersionPrimary = null;
    Gl.length = 0;
  }
  var us = te.ReactCurrentDispatcher, ql = te.ReactCurrentBatchConfig, Wn = 0, qe = null, tt = null, st = null, cs = !1, ai = !1, oi = 0, lh = 0;
  function ht() {
    throw Error(s(321));
  }
  function Yl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function Xl(e, t, n, i, l, o) {
    if (Wn = o, qe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, us.current = e === null || e.memoizedState === null ? ch : fh, e = n(i, l), ai) {
      o = 0;
      do {
        if (ai = !1, oi = 0, 25 <= o) throw Error(s(301));
        o += 1, st = tt = null, t.updateQueue = null, us.current = dh, e = n(i, l);
      } while (ai);
    }
    if (us.current = hs, t = tt !== null && tt.next !== null, Wn = 0, st = tt = qe = null, cs = !1, t) throw Error(s(300));
    return e;
  }
  function Jl() {
    var e = oi !== 0;
    return oi = 0, e;
  }
  function Jt() {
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
  function ui(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Zl(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var i = tt, l = i.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var h = l.next;
        l.next = o.next, o.next = h;
      }
      i.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, i = i.baseState;
      var v = h = null, y = null, T = o;
      do {
        var I = T.lane;
        if ((Wn & I) === I) y !== null && (y = y.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), i = T.hasEagerState ? T.eagerState : e(i, T.action);
        else {
          var O = {
            lane: I,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          y === null ? (v = y = O, h = i) : y = y.next = O, qe.lanes |= I, bn |= I;
        }
        T = T.next;
      } while (T !== null && T !== o);
      y === null ? h = i : y.next = v, zt(i, t.memoizedState) || (xt = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = y, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, qe.lanes |= o, bn |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ea(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var h = l = l.next;
      do
        o = e(o, h.action), h = h.next;
      while (h !== l);
      zt(o, t.memoizedState) || (xt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, i];
  }
  function Nu() {
  }
  function _u(e, t) {
    var n = qe, i = It(), l = t(), o = !zt(i.memoizedState, l);
    if (o && (i.memoizedState = l, xt = !0), i = i.queue, ta(Mu.bind(null, n, i, e), [e]), i.getSnapshot !== t || o || st !== null && st.memoizedState.tag & 1) {
      if (n.flags |= 2048, ci(9, Pu.bind(null, n, i, l, t), void 0, null), lt === null) throw Error(s(349));
      (Wn & 30) !== 0 || Tu(n, t, l);
    }
    return l;
  }
  function Tu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Pu(e, t, n, i) {
    t.value = n, t.getSnapshot = i, Cu(t) && Ru(e);
  }
  function Mu(e, t, n) {
    return n(function() {
      Cu(t) && Ru(e);
    });
  }
  function Cu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function Ru(e) {
    var t = on(e, 1);
    t !== null && Ht(t, e, 1, -1);
  }
  function Lu(e) {
    var t = Jt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ui, lastRenderedState: e }, t.queue = e, e = e.dispatch = uh.bind(null, qe, e), [t.memoizedState, e];
  }
  function ci(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function Au() {
    return It().memoizedState;
  }
  function fs(e, t, n, i) {
    var l = Jt();
    qe.flags |= e, l.memoizedState = ci(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function ds(e, t, n, i) {
    var l = It();
    i = i === void 0 ? null : i;
    var o = void 0;
    if (tt !== null) {
      var h = tt.memoizedState;
      if (o = h.destroy, i !== null && Yl(i, h.deps)) {
        l.memoizedState = ci(t, n, o, i);
        return;
      }
    }
    qe.flags |= e, l.memoizedState = ci(1 | t, n, o, i);
  }
  function Iu(e, t) {
    return fs(8390656, 8, e, t);
  }
  function ta(e, t) {
    return ds(2048, 8, e, t);
  }
  function Ou(e, t) {
    return ds(4, 2, e, t);
  }
  function Fu(e, t) {
    return ds(4, 4, e, t);
  }
  function $u(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function zu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ds(4, 4, $u.bind(null, t, e), n);
  }
  function na() {
  }
  function Du(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Yl(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function Bu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Yl(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Uu(e, t, n) {
    return (Wn & 21) === 0 ? (e.baseState && (e.baseState = !1, xt = !0), e.memoizedState = n) : (zt(n, t) || (n = go(), qe.lanes |= n, bn |= n, e.baseState = !0), t);
  }
  function ah(e, t) {
    var n = ze;
    ze = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = ql.transition;
    ql.transition = {};
    try {
      e(!1), t();
    } finally {
      ze = n, ql.transition = i;
    }
  }
  function Vu() {
    return It().memoizedState;
  }
  function oh(e, t, n) {
    var i = Cn(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, Hu(e)) Wu(t, n);
    else if (n = wu(e, t, n, i), n !== null) {
      var l = yt();
      Ht(n, e, i, l), bu(n, t, i);
    }
  }
  function uh(e, t, n) {
    var i = Cn(e), l = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Hu(e)) Wu(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var h = t.lastRenderedState, v = o(h, n);
        if (l.hasEagerState = !0, l.eagerState = v, zt(v, h)) {
          var y = t.interleaved;
          y === null ? (l.next = l, Hl(t)) : (l.next = y.next, y.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = wu(e, t, l, i), n !== null && (l = yt(), Ht(n, e, i, l), bu(n, t, i));
    }
  }
  function Hu(e) {
    var t = e.alternate;
    return e === qe || t !== null && t === qe;
  }
  function Wu(e, t) {
    ai = cs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function bu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, il(e, n);
    }
  }
  var hs = { readContext: At, useCallback: ht, useContext: ht, useEffect: ht, useImperativeHandle: ht, useInsertionEffect: ht, useLayoutEffect: ht, useMemo: ht, useReducer: ht, useRef: ht, useState: ht, useDebugValue: ht, useDeferredValue: ht, useTransition: ht, useMutableSource: ht, useSyncExternalStore: ht, useId: ht, unstable_isNewReconciler: !1 }, ch = { readContext: At, useCallback: function(e, t) {
    return Jt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: At, useEffect: Iu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, fs(
      4194308,
      4,
      $u.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return fs(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return fs(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Jt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = Jt();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = oh.bind(null, qe, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = Jt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Lu, useDebugValue: na, useDeferredValue: function(e) {
    return Jt().memoizedState = e;
  }, useTransition: function() {
    var e = Lu(!1), t = e[0];
    return e = ah.bind(null, e[1]), Jt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = qe, l = Jt();
    if (Ge) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(s(349));
      (Wn & 30) !== 0 || Tu(i, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, Iu(Mu.bind(
      null,
      i,
      o,
      e
    ), [e]), i.flags |= 2048, ci(9, Pu.bind(null, i, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Jt(), t = lt.identifierPrefix;
    if (Ge) {
      var n = an, i = ln;
      n = (i & ~(1 << 32 - $t(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = oi++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = lh++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, fh = {
    readContext: At,
    useCallback: Du,
    useContext: At,
    useEffect: ta,
    useImperativeHandle: zu,
    useInsertionEffect: Ou,
    useLayoutEffect: Fu,
    useMemo: Bu,
    useReducer: Zl,
    useRef: Au,
    useState: function() {
      return Zl(ui);
    },
    useDebugValue: na,
    useDeferredValue: function(e) {
      var t = It();
      return Uu(t, tt.memoizedState, e);
    },
    useTransition: function() {
      var e = Zl(ui)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: Nu,
    useSyncExternalStore: _u,
    useId: Vu,
    unstable_isNewReconciler: !1
  }, dh = { readContext: At, useCallback: Du, useContext: At, useEffect: ta, useImperativeHandle: zu, useInsertionEffect: Ou, useLayoutEffect: Fu, useMemo: Bu, useReducer: ea, useRef: Au, useState: function() {
    return ea(ui);
  }, useDebugValue: na, useDeferredValue: function(e) {
    var t = It();
    return tt === null ? t.memoizedState = e : Uu(t, tt.memoizedState, e);
  }, useTransition: function() {
    var e = ea(ui)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: Nu, useSyncExternalStore: _u, useId: Vu, unstable_isNewReconciler: !1 };
  function Bt(e, t) {
    if (e && e.defaultProps) {
      t = U({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ra(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : U({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ps = { isMounted: function(e) {
    return (e = e._reactInternals) ? $n(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = yt(), l = Cn(e), o = un(i, l);
    o.payload = t, n != null && (o.callback = n), t = _n(e, o, l), t !== null && (Ht(t, e, l, i), ls(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = yt(), l = Cn(e), o = un(i, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = _n(e, o, l), t !== null && (Ht(t, e, l, i), ls(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = yt(), i = Cn(e), l = un(n, i);
    l.tag = 2, t != null && (l.callback = t), t = _n(e, l, i), t !== null && (Ht(t, e, i, n), ls(t, e, i));
  } };
  function Ku(e, t, n, i, l, o, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, o, h) : t.prototype && t.prototype.isPureReactComponent ? !Yr(n, i) || !Yr(l, o) : !0;
  }
  function Gu(e, t, n) {
    var i = !1, l = jn, o = t.contextType;
    return typeof o == "object" && o !== null ? o = At(o) : (l = wt(t) ? Dn : dt.current, i = t.contextTypes, o = (i = i != null) ? hr(e, l) : jn), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ps, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Qu(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && ps.enqueueReplaceState(t, t.state, null);
  }
  function ia(e, t, n, i) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Wl(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = At(o) : (o = wt(t) ? Dn : dt.current, l.context = hr(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (ra(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ps.enqueueReplaceState(l, l.state, null), as(e, n, l, i), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function xr(e, t) {
    try {
      var n = "", i = t;
      do
        n += ge(i), i = i.return;
      while (i);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function sa(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function la(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var hh = typeof WeakMap == "function" ? WeakMap : Map;
  function qu(e, t, n) {
    n = un(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      xs || (xs = !0, xa = i), la(e, t);
    }, n;
  }
  function Yu(e, t, n) {
    n = un(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var l = t.value;
      n.payload = function() {
        return i(l);
      }, n.callback = function() {
        la(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      la(e, t), typeof i != "function" && (Pn === null ? Pn = /* @__PURE__ */ new Set([this]) : Pn.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function Xu(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new hh();
      var l = /* @__PURE__ */ new Set();
      i.set(t, l);
    } else l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l));
    l.has(n) || (l.add(n), e = Th.bind(null, e, t, n), t.then(e, e));
  }
  function Ju(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Zu(e, t, n, i, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = un(-1, 1), t.tag = 2, _n(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var ph = te.ReactCurrentOwner, xt = !1;
  function gt(e, t, n, i) {
    t.child = e === null ? ku(t, null, n, i) : gr(t, e.child, n, i);
  }
  function ec(e, t, n, i, l) {
    n = n.render;
    var o = t.ref;
    return kr(t, l), i = Xl(e, t, n, i, o, l), n = Jl(), e !== null && !xt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, cn(e, t, l)) : (Ge && n && Il(t), t.flags |= 1, gt(e, t, i, l), t.child);
  }
  function tc(e, t, n, i, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Pa(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, nc(e, t, o, i, l)) : (e = Ts(n.type, null, i, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var h = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Yr, n(h, i) && e.ref === t.ref) return cn(e, t, l);
    }
    return t.flags |= 1, e = Ln(o, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function nc(e, t, n, i, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Yr(o, i) && e.ref === t.ref) if (xt = !1, t.pendingProps = i = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (xt = !0);
      else return t.lanes = e.lanes, cn(e, t, l);
    }
    return aa(e, t, n, i, l);
  }
  function rc(e, t, n) {
    var i = t.pendingProps, l = i.children, o = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, He(jr, Pt), Pt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, He(jr, Pt), Pt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = o !== null ? o.baseLanes : n, He(jr, Pt), Pt |= i;
    }
    else o !== null ? (i = o.baseLanes | n, t.memoizedState = null) : i = n, He(jr, Pt), Pt |= i;
    return gt(e, t, l, n), t.child;
  }
  function ic(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function aa(e, t, n, i, l) {
    var o = wt(n) ? Dn : dt.current;
    return o = hr(t, o), kr(t, l), n = Xl(e, t, n, i, o, l), i = Jl(), e !== null && !xt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, cn(e, t, l)) : (Ge && i && Il(t), t.flags |= 1, gt(e, t, n, l), t.child);
  }
  function sc(e, t, n, i, l) {
    if (wt(n)) {
      var o = !0;
      Ji(t);
    } else o = !1;
    if (kr(t, l), t.stateNode === null) vs(e, t), Gu(t, n, i), ia(t, n, i, l), i = !0;
    else if (e === null) {
      var h = t.stateNode, v = t.memoizedProps;
      h.props = v;
      var y = h.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = At(T) : (T = wt(n) ? Dn : dt.current, T = hr(t, T));
      var I = n.getDerivedStateFromProps, O = typeof I == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      O || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (v !== i || y !== T) && Qu(t, h, i, T), Nn = !1;
      var A = t.memoizedState;
      h.state = A, as(t, i, h, l), y = t.memoizedState, v !== i || A !== y || kt.current || Nn ? (typeof I == "function" && (ra(t, n, I, i), y = t.memoizedState), (v = Nn || Ku(t, n, v, i, A, y, T)) ? (O || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = y), h.props = i, h.state = y, h.context = T, i = v) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, xu(e, t), v = t.memoizedProps, T = t.type === t.elementType ? v : Bt(t.type, v), h.props = T, O = t.pendingProps, A = h.context, y = n.contextType, typeof y == "object" && y !== null ? y = At(y) : (y = wt(n) ? Dn : dt.current, y = hr(t, y));
      var H = n.getDerivedStateFromProps;
      (I = typeof H == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (v !== O || A !== y) && Qu(t, h, i, y), Nn = !1, A = t.memoizedState, h.state = A, as(t, i, h, l);
      var G = t.memoizedState;
      v !== O || A !== G || kt.current || Nn ? (typeof H == "function" && (ra(t, n, H, i), G = t.memoizedState), (T = Nn || Ku(t, n, T, i, A, G, y) || !1) ? (I || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, G, y), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, G, y)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = G), h.props = i, h.state = G, h.context = y, i = T) : (typeof h.componentDidUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return oa(e, t, n, i, o, l);
  }
  function oa(e, t, n, i, l, o) {
    ic(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return l && cu(t, n, !1), cn(e, t, o);
    i = t.stateNode, ph.current = t;
    var v = h && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = gr(t, e.child, null, o), t.child = gr(t, null, v, o)) : gt(e, t, v, o), t.memoizedState = i.state, l && cu(t, n, !0), t.child;
  }
  function lc(e) {
    var t = e.stateNode;
    t.pendingContext ? ou(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ou(e, t.context, !1), bl(e, t.containerInfo);
  }
  function ac(e, t, n, i, l) {
    return vr(), zl(l), t.flags |= 256, gt(e, t, n, i), t.child;
  }
  var ua = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ca(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function oc(e, t, n) {
    var i = t.pendingProps, l = Qe.current, o = !1, h = (t.flags & 128) !== 0, v;
    if ((v = h) || (v = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), v ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), He(Qe, l & 1), e === null)
      return $l(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, o ? (i = t.mode, o = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = h) : o = Ps(h, i, 0, null), e = qn(e, i, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ca(n), t.memoizedState = ua, e) : fa(t, h));
    if (l = e.memoizedState, l !== null && (v = l.dehydrated, v !== null)) return mh(e, t, h, i, v, l, n);
    if (o) {
      o = i.fallback, h = t.mode, l = e.child, v = l.sibling;
      var y = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== l ? (i = t.child, i.childLanes = 0, i.pendingProps = y, t.deletions = null) : (i = Ln(l, y), i.subtreeFlags = l.subtreeFlags & 14680064), v !== null ? o = Ln(v, o) : (o = qn(o, h, n, null), o.flags |= 2), o.return = t, i.return = t, i.sibling = o, t.child = i, i = o, o = t.child, h = e.child.memoizedState, h = h === null ? ca(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, o.memoizedState = h, o.childLanes = e.childLanes & ~n, t.memoizedState = ua, i;
    }
    return o = e.child, e = o.sibling, i = Ln(o, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function fa(e, t) {
    return t = Ps({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ms(e, t, n, i) {
    return i !== null && zl(i), gr(t, e.child, null, n), e = fa(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function mh(e, t, n, i, l, o, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = sa(Error(s(422))), ms(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = i.fallback, l = t.mode, i = Ps({ mode: "visible", children: i.children }, l, 0, null), o = qn(o, l, h, null), o.flags |= 2, i.return = t, o.return = t, i.sibling = o, t.child = i, (t.mode & 1) !== 0 && gr(t, e.child, null, h), t.child.memoizedState = ca(h), t.memoizedState = ua, o);
    if ((t.mode & 1) === 0) return ms(e, t, h, null);
    if (l.data === "$!") {
      if (i = l.nextSibling && l.nextSibling.dataset, i) var v = i.dgst;
      return i = v, o = Error(s(419)), i = sa(o, i, void 0), ms(e, t, h, i);
    }
    if (v = (h & e.childLanes) !== 0, xt || v) {
      if (i = lt, i !== null) {
        switch (h & -h) {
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
        l = (l & (i.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, on(e, l), Ht(i, e, l, -1));
      }
      return Ta(), i = sa(Error(s(421))), ms(e, t, h, i);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ph.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Tt = xn(l.nextSibling), _t = t, Ge = !0, Dt = null, e !== null && (Rt[Lt++] = ln, Rt[Lt++] = an, Rt[Lt++] = Bn, ln = e.id, an = e.overflow, Bn = t), t = fa(t, i.children), t.flags |= 4096, t);
  }
  function uc(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Vl(e.return, t, n);
  }
  function da(e, t, n, i, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = i, o.tail = n, o.tailMode = l);
  }
  function cc(e, t, n) {
    var i = t.pendingProps, l = i.revealOrder, o = i.tail;
    if (gt(e, t, i.children, n), i = Qe.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && uc(e, n, t);
        else if (e.tag === 19) uc(e, n, t);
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
      i &= 1;
    }
    if (He(Qe, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && os(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), da(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && os(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        da(t, !0, n, null, o);
        break;
      case "together":
        da(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function vs(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function cn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), bn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = Ln(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Ln(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function vh(e, t, n) {
    switch (t.tag) {
      case 3:
        lc(t), vr();
        break;
      case 5:
        Eu(t);
        break;
      case 1:
        wt(t.type) && Ji(t);
        break;
      case 4:
        bl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, l = t.memoizedProps.value;
        He(is, i._currentValue), i._currentValue = l;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (He(Qe, Qe.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? oc(e, t, n) : (He(Qe, Qe.current & 1), e = cn(e, t, n), e !== null ? e.sibling : null);
        He(Qe, Qe.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return cc(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), He(Qe, Qe.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, rc(e, t, n);
    }
    return cn(e, t, n);
  }
  var fc, ha, dc, hc;
  fc = function(e, t) {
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
  }, ha = function() {
  }, dc = function(e, t, n, i) {
    var l = e.memoizedProps;
    if (l !== i) {
      e = t.stateNode, Hn(Xt.current);
      var o = null;
      switch (n) {
        case "input":
          l = ue(e, l), i = ue(e, i), o = [];
          break;
        case "select":
          l = U({}, l, { value: void 0 }), i = U({}, i, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = _e(e, l), i = _e(e, i), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof i.onClick == "function" && (e.onclick = qi);
      }
      it(n, i);
      var h;
      n = null;
      for (T in l) if (!i.hasOwnProperty(T) && l.hasOwnProperty(T) && l[T] != null) if (T === "style") {
        var v = l[T];
        for (h in v) v.hasOwnProperty(h) && (n || (n = {}), n[h] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (c.hasOwnProperty(T) ? o || (o = []) : (o = o || []).push(T, null));
      for (T in i) {
        var y = i[T];
        if (v = l?.[T], i.hasOwnProperty(T) && y !== v && (y != null || v != null)) if (T === "style") if (v) {
          for (h in v) !v.hasOwnProperty(h) || y && y.hasOwnProperty(h) || (n || (n = {}), n[h] = "");
          for (h in y) y.hasOwnProperty(h) && v[h] !== y[h] && (n || (n = {}), n[h] = y[h]);
        } else n || (o || (o = []), o.push(
          T,
          n
        )), n = y;
        else T === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, v = v ? v.__html : void 0, y != null && v !== y && (o = o || []).push(T, y)) : T === "children" ? typeof y != "string" && typeof y != "number" || (o = o || []).push(T, "" + y) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (c.hasOwnProperty(T) ? (y != null && T === "onScroll" && be("scroll", e), o || v === y || (o = [])) : (o = o || []).push(T, y));
      }
      n && (o = o || []).push("style", n);
      var T = o;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, hc = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function fi(e, t) {
    if (!Ge) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var i = null; n !== null; ) n.alternate !== null && (i = n), n = n.sibling;
        i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
    }
  }
  function pt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, i |= l.subtreeFlags & 14680064, i |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, i |= l.subtreeFlags, i |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function gh(e, t, n) {
    var i = t.pendingProps;
    switch (Ol(t), t.tag) {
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
        return wt(t.type) && Xi(), pt(t), null;
      case 3:
        return i = t.stateNode, wr(), Ke(kt), Ke(dt), Ql(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (ns(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Dt !== null && (Ea(Dt), Dt = null))), ha(e, t), pt(t), null;
      case 5:
        Kl(t);
        var l = Hn(li.current);
        if (n = t.type, e !== null && t.stateNode != null) dc(e, t, n, i, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(s(166));
            return pt(t), null;
          }
          if (e = Hn(Xt.current), ns(t)) {
            i = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (i[Yt] = t, i[ti] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                be("cancel", i), be("close", i);
                break;
              case "iframe":
              case "object":
              case "embed":
                be("load", i);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Jr.length; l++) be(Jr[l], i);
                break;
              case "source":
                be("error", i);
                break;
              case "img":
              case "image":
              case "link":
                be(
                  "error",
                  i
                ), be("load", i);
                break;
              case "details":
                be("toggle", i);
                break;
              case "input":
                q(i, o), be("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!o.multiple }, be("invalid", i);
                break;
              case "textarea":
                Ve(i, o), be("invalid", i);
            }
            it(n, o), l = null;
            for (var h in o) if (o.hasOwnProperty(h)) {
              var v = o[h];
              h === "children" ? typeof v == "string" ? i.textContent !== v && (o.suppressHydrationWarning !== !0 && Qi(i.textContent, v, e), l = ["children", v]) : typeof v == "number" && i.textContent !== "" + v && (o.suppressHydrationWarning !== !0 && Qi(
                i.textContent,
                v,
                e
              ), l = ["children", "" + v]) : c.hasOwnProperty(h) && v != null && h === "onScroll" && be("scroll", i);
            }
            switch (n) {
              case "input":
                Z(i), he(i, o, !0);
                break;
              case "textarea":
                Z(i), en(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (i.onclick = qi);
            }
            i = l, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(n, { is: i.is }) : (e = h.createElement(n), n === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, n), e[Yt] = t, e[ti] = i, fc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = ot(n, i), n) {
                case "dialog":
                  be("cancel", e), be("close", e), l = i;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  be("load", e), l = i;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Jr.length; l++) be(Jr[l], e);
                  l = i;
                  break;
                case "source":
                  be("error", e), l = i;
                  break;
                case "img":
                case "image":
                case "link":
                  be(
                    "error",
                    e
                  ), be("load", e), l = i;
                  break;
                case "details":
                  be("toggle", e), l = i;
                  break;
                case "input":
                  q(e, i), l = ue(e, i), be("invalid", e);
                  break;
                case "option":
                  l = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, l = U({}, i, { value: void 0 }), be("invalid", e);
                  break;
                case "textarea":
                  Ve(e, i), l = _e(e, i), be("invalid", e);
                  break;
                default:
                  l = i;
              }
              it(n, l), v = l;
              for (o in v) if (v.hasOwnProperty(o)) {
                var y = v[o];
                o === "style" ? ve(e, y) : o === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, y != null && Mt(e, y)) : o === "children" ? typeof y == "string" ? (n !== "textarea" || y !== "") && Kt(e, y) : typeof y == "number" && Kt(e, "" + y) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (c.hasOwnProperty(o) ? y != null && o === "onScroll" && be("scroll", e) : y != null && W(e, o, y, h));
              }
              switch (n) {
                case "input":
                  Z(e), he(e, i, !1);
                  break;
                case "textarea":
                  Z(e), en(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + xe(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, o = i.value, o != null ? Re(e, !!i.multiple, o, !1) : i.defaultValue != null && Re(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = qi);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  i = !!i.autoFocus;
                  break e;
                case "img":
                  i = !0;
                  break e;
                default:
                  i = !1;
              }
            }
            i && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return pt(t), null;
      case 6:
        if (e && t.stateNode != null) hc(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(s(166));
          if (n = Hn(li.current), Hn(Xt.current), ns(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[Yt] = t, (o = i.nodeValue !== n) && (e = _t, e !== null)) switch (e.tag) {
              case 3:
                Qi(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Qi(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[Yt] = t, t.stateNode = i;
        }
        return pt(t), null;
      case 13:
        if (Ke(Qe), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ge && Tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) vu(), vr(), t.flags |= 98560, o = !1;
          else if (o = ns(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(s(317));
              o[Yt] = t;
            } else vr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            pt(t), o = !1;
          } else Dt !== null && (Ea(Dt), Dt = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Qe.current & 1) !== 0 ? nt === 0 && (nt = 3) : Ta())), t.updateQueue !== null && (t.flags |= 4), pt(t), null);
      case 4:
        return wr(), ha(e, t), e === null && Zr(t.stateNode.containerInfo), pt(t), null;
      case 10:
        return Ul(t.type._context), pt(t), null;
      case 17:
        return wt(t.type) && Xi(), pt(t), null;
      case 19:
        if (Ke(Qe), o = t.memoizedState, o === null) return pt(t), null;
        if (i = (t.flags & 128) !== 0, h = o.rendering, h === null) if (i) fi(o, !1);
        else {
          if (nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = os(e), h !== null) {
              for (t.flags |= 128, fi(o, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) o = n, e = i, o.flags &= 14680066, h = o.alternate, h === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = h.childLanes, o.lanes = h.lanes, o.child = h.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = h.memoizedProps, o.memoizedState = h.memoizedState, o.updateQueue = h.updateQueue, o.type = h.type, e = h.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return He(Qe, Qe.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Je() > Er && (t.flags |= 128, i = !0, fi(o, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = os(h), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), fi(o, !0), o.tail === null && o.tailMode === "hidden" && !h.alternate && !Ge) return pt(t), null;
          } else 2 * Je() - o.renderingStartTime > Er && n !== 1073741824 && (t.flags |= 128, i = !0, fi(o, !1), t.lanes = 4194304);
          o.isBackwards ? (h.sibling = t.child, t.child = h) : (n = o.last, n !== null ? n.sibling = h : t.child = h, o.last = h);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Je(), t.sibling = null, n = Qe.current, He(Qe, i ? n & 1 | 2 : n & 1), t) : (pt(t), null);
      case 22:
      case 23:
        return _a(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (Pt & 1073741824) !== 0 && (pt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function yh(e, t) {
    switch (Ol(t), t.tag) {
      case 1:
        return wt(t.type) && Xi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return wr(), Ke(kt), Ke(dt), Ql(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Kl(t), null;
      case 13:
        if (Ke(Qe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          vr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ke(Qe), null;
      case 4:
        return wr(), null;
      case 10:
        return Ul(t.type._context), null;
      case 22:
      case 23:
        return _a(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var gs = !1, mt = !1, kh = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function Sr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      Xe(e, t, i);
    }
    else n.current = null;
  }
  function pa(e, t, n) {
    try {
      n();
    } catch (i) {
      Xe(e, t, i);
    }
  }
  var pc = !1;
  function wh(e, t) {
    if (_l = $i, e = Ko(), yl(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var l = i.anchorOffset, o = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var h = 0, v = -1, y = -1, T = 0, I = 0, O = e, A = null;
          t: for (; ; ) {
            for (var H; O !== n || l !== 0 && O.nodeType !== 3 || (v = h + l), O !== o || i !== 0 && O.nodeType !== 3 || (y = h + i), O.nodeType === 3 && (h += O.nodeValue.length), (H = O.firstChild) !== null; )
              A = O, O = H;
            for (; ; ) {
              if (O === e) break t;
              if (A === n && ++T === l && (v = h), A === o && ++I === i && (y = h), (H = O.nextSibling) !== null) break;
              O = A, A = O.parentNode;
            }
            O = H;
          }
          n = v === -1 || y === -1 ? null : { start: v, end: y };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Tl = { focusedElem: e, selectionRange: n }, $i = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
    else for (; K !== null; ) {
      t = K;
      try {
        var G = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (G !== null) {
              var Q = G.memoizedProps, Ze = G.memoizedState, E = t.stateNode, x = E.getSnapshotBeforeUpdate(t.elementType === t.type ? Q : Bt(t.type, Q), Ze);
              E.__reactInternalSnapshotBeforeUpdate = x;
            }
            break;
          case 3:
            var N = t.stateNode.containerInfo;
            N.nodeType === 1 ? N.textContent = "" : N.nodeType === 9 && N.documentElement && N.removeChild(N.documentElement);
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
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return G = pc, pc = !1, G;
  }
  function di(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var l = i = i.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && pa(t, n, o);
        }
        l = l.next;
      } while (l !== i);
    }
  }
  function ys(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var i = n.create;
          n.destroy = i();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function ma(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function mc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, mc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Yt], delete t[ti], delete t[Rl], delete t[nh], delete t[rh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function vc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function gc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || vc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function va(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = qi));
    else if (i !== 4 && (e = e.child, e !== null)) for (va(e, t, n), e = e.sibling; e !== null; ) va(e, t, n), e = e.sibling;
  }
  function ga(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (ga(e, t, n), e = e.sibling; e !== null; ) ga(e, t, n), e = e.sibling;
  }
  var ut = null, Ut = !1;
  function Tn(e, t, n) {
    for (n = n.child; n !== null; ) yc(e, t, n), n = n.sibling;
  }
  function yc(e, t, n) {
    if (qt && typeof qt.onCommitFiberUnmount == "function") try {
      qt.onCommitFiberUnmount(Ri, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || Sr(n, t);
      case 6:
        var i = ut, l = Ut;
        ut = null, Tn(e, t, n), ut = i, Ut = l, ut !== null && (Ut ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && (Ut ? (e = ut, n = n.stateNode, e.nodeType === 8 ? Cl(e.parentNode, n) : e.nodeType === 1 && Cl(e, n), Wr(e)) : Cl(ut, n.stateNode));
        break;
      case 4:
        i = ut, l = Ut, ut = n.stateNode.containerInfo, Ut = !0, Tn(e, t, n), ut = i, Ut = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mt && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          l = i = i.next;
          do {
            var o = l, h = o.destroy;
            o = o.tag, h !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && pa(n, t, h), l = l.next;
          } while (l !== i);
        }
        Tn(e, t, n);
        break;
      case 1:
        if (!mt && (Sr(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (v) {
          Xe(n, t, v);
        }
        Tn(e, t, n);
        break;
      case 21:
        Tn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (mt = (i = mt) || n.memoizedState !== null, Tn(e, t, n), mt = i) : Tn(e, t, n);
        break;
      default:
        Tn(e, t, n);
    }
  }
  function kc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new kh()), t.forEach(function(i) {
        var l = Mh.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(l, l));
      });
    }
  }
  function Vt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var i = 0; i < n.length; i++) {
      var l = n[i];
      try {
        var o = e, h = t, v = h;
        e: for (; v !== null; ) {
          switch (v.tag) {
            case 5:
              ut = v.stateNode, Ut = !1;
              break e;
            case 3:
              ut = v.stateNode.containerInfo, Ut = !0;
              break e;
            case 4:
              ut = v.stateNode.containerInfo, Ut = !0;
              break e;
          }
          v = v.return;
        }
        if (ut === null) throw Error(s(160));
        yc(o, h, l), ut = null, Ut = !1;
        var y = l.alternate;
        y !== null && (y.return = null), l.return = null;
      } catch (T) {
        Xe(l, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) wc(t, e), t = t.sibling;
  }
  function wc(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Vt(t, e), Zt(e), i & 4) {
          try {
            di(3, e, e.return), ys(3, e);
          } catch (Q) {
            Xe(e, e.return, Q);
          }
          try {
            di(5, e, e.return);
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        break;
      case 1:
        Vt(t, e), Zt(e), i & 512 && n !== null && Sr(n, n.return);
        break;
      case 5:
        if (Vt(t, e), Zt(e), i & 512 && n !== null && Sr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Kt(l, "");
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        if (i & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, h = n !== null ? n.memoizedProps : o, v = e.type, y = e.updateQueue;
          if (e.updateQueue = null, y !== null) try {
            v === "input" && o.type === "radio" && o.name != null && se(l, o), ot(v, h);
            var T = ot(v, o);
            for (h = 0; h < y.length; h += 2) {
              var I = y[h], O = y[h + 1];
              I === "style" ? ve(l, O) : I === "dangerouslySetInnerHTML" ? Mt(l, O) : I === "children" ? Kt(l, O) : W(l, I, O, T);
            }
            switch (v) {
              case "input":
                Y(l, o);
                break;
              case "textarea":
                rt(l, o);
                break;
              case "select":
                var A = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var H = o.value;
                H != null ? Re(l, !!o.multiple, H, !1) : A !== !!o.multiple && (o.defaultValue != null ? Re(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : Re(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[ti] = o;
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        break;
      case 6:
        if (Vt(t, e), Zt(e), i & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (Q) {
            Xe(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (Vt(t, e), Zt(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Wr(t.containerInfo);
        } catch (Q) {
          Xe(e, e.return, Q);
        }
        break;
      case 4:
        Vt(t, e), Zt(e);
        break;
      case 13:
        Vt(t, e), Zt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (wa = Je())), i & 4 && kc(e);
        break;
      case 22:
        if (I = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (T = mt) || I, Vt(t, e), mt = T) : Vt(t, e), Zt(e), i & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !I && (e.mode & 1) !== 0) for (K = e, I = e.child; I !== null; ) {
            for (O = K = I; K !== null; ) {
              switch (A = K, H = A.child, A.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  di(4, A, A.return);
                  break;
                case 1:
                  Sr(A, A.return);
                  var G = A.stateNode;
                  if (typeof G.componentWillUnmount == "function") {
                    i = A, n = A.return;
                    try {
                      t = i, G.props = t.memoizedProps, G.state = t.memoizedState, G.componentWillUnmount();
                    } catch (Q) {
                      Xe(i, n, Q);
                    }
                  }
                  break;
                case 5:
                  Sr(A, A.return);
                  break;
                case 22:
                  if (A.memoizedState !== null) {
                    jc(O);
                    continue;
                  }
              }
              H !== null ? (H.return = A, K = H) : jc(O);
            }
            I = I.sibling;
          }
          e: for (I = null, O = e; ; ) {
            if (O.tag === 5) {
              if (I === null) {
                I = O;
                try {
                  l = O.stateNode, T ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (v = O.stateNode, y = O.memoizedProps.style, h = y != null && y.hasOwnProperty("display") ? y.display : null, v.style.display = Fe("display", h));
                } catch (Q) {
                  Xe(e, e.return, Q);
                }
              }
            } else if (O.tag === 6) {
              if (I === null) try {
                O.stateNode.nodeValue = T ? "" : O.memoizedProps;
              } catch (Q) {
                Xe(e, e.return, Q);
              }
            } else if ((O.tag !== 22 && O.tag !== 23 || O.memoizedState === null || O === e) && O.child !== null) {
              O.child.return = O, O = O.child;
              continue;
            }
            if (O === e) break e;
            for (; O.sibling === null; ) {
              if (O.return === null || O.return === e) break e;
              I === O && (I = null), O = O.return;
            }
            I === O && (I = null), O.sibling.return = O.return, O = O.sibling;
          }
        }
        break;
      case 19:
        Vt(t, e), Zt(e), i & 4 && kc(e);
        break;
      case 21:
        break;
      default:
        Vt(
          t,
          e
        ), Zt(e);
    }
  }
  function Zt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (vc(n)) {
              var i = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (i.tag) {
          case 5:
            var l = i.stateNode;
            i.flags & 32 && (Kt(l, ""), i.flags &= -33);
            var o = gc(e);
            ga(e, o, l);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, v = gc(e);
            va(e, v, h);
            break;
          default:
            throw Error(s(161));
        }
      } catch (y) {
        Xe(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function xh(e, t, n) {
    K = e, xc(e);
  }
  function xc(e, t, n) {
    for (var i = (e.mode & 1) !== 0; K !== null; ) {
      var l = K, o = l.child;
      if (l.tag === 22 && i) {
        var h = l.memoizedState !== null || gs;
        if (!h) {
          var v = l.alternate, y = v !== null && v.memoizedState !== null || mt;
          v = gs;
          var T = mt;
          if (gs = h, (mt = y) && !T) for (K = l; K !== null; ) h = K, y = h.child, h.tag === 22 && h.memoizedState !== null ? Ec(l) : y !== null ? (y.return = h, K = y) : Ec(l);
          for (; o !== null; ) K = o, xc(o), o = o.sibling;
          K = l, gs = v, mt = T;
        }
        Sc(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, K = o) : Sc(e);
    }
  }
  function Sc(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              mt || ys(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !mt) if (n === null) i.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                i.componentDidUpdate(l, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && ju(t, o, i);
              break;
            case 3:
              var h = t.updateQueue;
              if (h !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                ju(t, h, n);
              }
              break;
            case 5:
              var v = t.stateNode;
              if (n === null && t.flags & 4) {
                n = v;
                var y = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    y.autoFocus && n.focus();
                    break;
                  case "img":
                    y.src && (n.src = y.src);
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
                var T = t.alternate;
                if (T !== null) {
                  var I = T.memoizedState;
                  if (I !== null) {
                    var O = I.dehydrated;
                    O !== null && Wr(O);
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
          mt || t.flags & 512 && ma(t);
        } catch (A) {
          Xe(t, t.return, A);
        }
      }
      if (t === e) {
        K = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function jc(e) {
    for (; K !== null; ) {
      var t = K;
      if (t === e) {
        K = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function Ec(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ys(4, t);
            } catch (y) {
              Xe(t, n, y);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var l = t.return;
              try {
                i.componentDidMount();
              } catch (y) {
                Xe(t, l, y);
              }
            }
            var o = t.return;
            try {
              ma(t);
            } catch (y) {
              Xe(t, o, y);
            }
            break;
          case 5:
            var h = t.return;
            try {
              ma(t);
            } catch (y) {
              Xe(t, h, y);
            }
        }
      } catch (y) {
        Xe(t, t.return, y);
      }
      if (t === e) {
        K = null;
        break;
      }
      var v = t.sibling;
      if (v !== null) {
        v.return = t.return, K = v;
        break;
      }
      K = t.return;
    }
  }
  var Sh = Math.ceil, ks = te.ReactCurrentDispatcher, ya = te.ReactCurrentOwner, Ot = te.ReactCurrentBatchConfig, Me = 0, lt = null, et = null, ct = 0, Pt = 0, jr = Sn(0), nt = 0, hi = null, bn = 0, ws = 0, ka = 0, pi = null, St = null, wa = 0, Er = 1 / 0, fn = null, xs = !1, xa = null, Pn = null, Ss = !1, Mn = null, js = 0, mi = 0, Sa = null, Es = -1, Ns = 0;
  function yt() {
    return (Me & 6) !== 0 ? Je() : Es !== -1 ? Es : Es = Je();
  }
  function Cn(e) {
    return (e.mode & 1) === 0 ? 1 : (Me & 2) !== 0 && ct !== 0 ? ct & -ct : sh.transition !== null ? (Ns === 0 && (Ns = go()), Ns) : (e = ze, e !== 0 || (e = window.event, e = e === void 0 ? 16 : _o(e.type)), e);
  }
  function Ht(e, t, n, i) {
    if (50 < mi) throw mi = 0, Sa = null, Error(s(185));
    Dr(e, n, i), ((Me & 2) === 0 || e !== lt) && (e === lt && ((Me & 2) === 0 && (ws |= n), nt === 4 && Rn(e, ct)), jt(e, i), n === 1 && Me === 0 && (t.mode & 1) === 0 && (Er = Je() + 500, Zi && En()));
  }
  function jt(e, t) {
    var n = e.callbackNode;
    sd(e, t);
    var i = Ii(e, e === lt ? ct : 0);
    if (i === 0) n !== null && po(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && po(n), t === 1) e.tag === 0 ? ih(_c.bind(null, e)) : fu(_c.bind(null, e)), eh(function() {
        (Me & 6) === 0 && En();
      }), n = null;
      else {
        switch (yo(i)) {
          case 1:
            n = tl;
            break;
          case 4:
            n = mo;
            break;
          case 16:
            n = Ci;
            break;
          case 536870912:
            n = vo;
            break;
          default:
            n = Ci;
        }
        n = Ic(n, Nc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Nc(e, t) {
    if (Es = -1, Ns = 0, (Me & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Nr() && e.callbackNode !== n) return null;
    var i = Ii(e, e === lt ? ct : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = _s(e, i);
    else {
      t = i;
      var l = Me;
      Me |= 2;
      var o = Pc();
      (lt !== e || ct !== t) && (fn = null, Er = Je() + 500, Gn(e, t));
      do
        try {
          Nh();
          break;
        } catch (v) {
          Tc(e, v);
        }
      while (!0);
      Bl(), ks.current = o, Me = l, et !== null ? t = 0 : (lt = null, ct = 0, t = nt);
    }
    if (t !== 0) {
      if (t === 2 && (l = nl(e), l !== 0 && (i = l, t = ja(e, l))), t === 1) throw n = hi, Gn(e, 0), Rn(e, i), jt(e, Je()), n;
      if (t === 6) Rn(e, i);
      else {
        if (l = e.current.alternate, (i & 30) === 0 && !jh(l) && (t = _s(e, i), t === 2 && (o = nl(e), o !== 0 && (i = o, t = ja(e, o))), t === 1)) throw n = hi, Gn(e, 0), Rn(e, i), jt(e, Je()), n;
        switch (e.finishedWork = l, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            Qn(e, St, fn);
            break;
          case 3:
            if (Rn(e, i), (i & 130023424) === i && (t = wa + 500 - Je(), 10 < t)) {
              if (Ii(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & i) !== i) {
                yt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Ml(Qn.bind(null, e, St, fn), t);
              break;
            }
            Qn(e, St, fn);
            break;
          case 4:
            if (Rn(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, l = -1; 0 < i; ) {
              var h = 31 - $t(i);
              o = 1 << h, h = t[h], h > l && (l = h), i &= ~o;
            }
            if (i = l, i = Je() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Sh(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = Ml(Qn.bind(null, e, St, fn), i);
              break;
            }
            Qn(e, St, fn);
            break;
          case 5:
            Qn(e, St, fn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return jt(e, Je()), e.callbackNode === n ? Nc.bind(null, e) : null;
  }
  function ja(e, t) {
    var n = pi;
    return e.current.memoizedState.isDehydrated && (Gn(e, t).flags |= 256), e = _s(e, t), e !== 2 && (t = St, St = n, t !== null && Ea(t)), e;
  }
  function Ea(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function jh(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var l = n[i], o = l.getSnapshot;
          l = l.value;
          try {
            if (!zt(o(), l)) return !1;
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
  function Rn(e, t) {
    for (t &= ~ka, t &= ~ws, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - $t(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function _c(e) {
    if ((Me & 6) !== 0) throw Error(s(327));
    Nr();
    var t = Ii(e, 0);
    if ((t & 1) === 0) return jt(e, Je()), null;
    var n = _s(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = nl(e);
      i !== 0 && (t = i, n = ja(e, i));
    }
    if (n === 1) throw n = hi, Gn(e, 0), Rn(e, t), jt(e, Je()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Qn(e, St, fn), jt(e, Je()), null;
  }
  function Na(e, t) {
    var n = Me;
    Me |= 1;
    try {
      return e(t);
    } finally {
      Me = n, Me === 0 && (Er = Je() + 500, Zi && En());
    }
  }
  function Kn(e) {
    Mn !== null && Mn.tag === 0 && (Me & 6) === 0 && Nr();
    var t = Me;
    Me |= 1;
    var n = Ot.transition, i = ze;
    try {
      if (Ot.transition = null, ze = 1, e) return e();
    } finally {
      ze = i, Ot.transition = n, Me = t, (Me & 6) === 0 && En();
    }
  }
  function _a() {
    Pt = jr.current, Ke(jr);
  }
  function Gn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Zd(n)), et !== null) for (n = et.return; n !== null; ) {
      var i = n;
      switch (Ol(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && Xi();
          break;
        case 3:
          wr(), Ke(kt), Ke(dt), Ql();
          break;
        case 5:
          Kl(i);
          break;
        case 4:
          wr();
          break;
        case 13:
          Ke(Qe);
          break;
        case 19:
          Ke(Qe);
          break;
        case 10:
          Ul(i.type._context);
          break;
        case 22:
        case 23:
          _a();
      }
      n = n.return;
    }
    if (lt = e, et = e = Ln(e.current, null), ct = Pt = t, nt = 0, hi = null, ka = ws = bn = 0, St = pi = null, Vn !== null) {
      for (t = 0; t < Vn.length; t++) if (n = Vn[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var l = i.next, o = n.pending;
        if (o !== null) {
          var h = o.next;
          o.next = l, i.next = h;
        }
        n.pending = i;
      }
      Vn = null;
    }
    return e;
  }
  function Tc(e, t) {
    do {
      var n = et;
      try {
        if (Bl(), us.current = hs, cs) {
          for (var i = qe.memoizedState; i !== null; ) {
            var l = i.queue;
            l !== null && (l.pending = null), i = i.next;
          }
          cs = !1;
        }
        if (Wn = 0, st = tt = qe = null, ai = !1, oi = 0, ya.current = null, n === null || n.return === null) {
          nt = 1, hi = t, et = null;
          break;
        }
        e: {
          var o = e, h = n.return, v = n, y = t;
          if (t = ct, v.flags |= 32768, y !== null && typeof y == "object" && typeof y.then == "function") {
            var T = y, I = v, O = I.tag;
            if ((I.mode & 1) === 0 && (O === 0 || O === 11 || O === 15)) {
              var A = I.alternate;
              A ? (I.updateQueue = A.updateQueue, I.memoizedState = A.memoizedState, I.lanes = A.lanes) : (I.updateQueue = null, I.memoizedState = null);
            }
            var H = Ju(h);
            if (H !== null) {
              H.flags &= -257, Zu(H, h, v, o, t), H.mode & 1 && Xu(o, T, t), t = H, y = T;
              var G = t.updateQueue;
              if (G === null) {
                var Q = /* @__PURE__ */ new Set();
                Q.add(y), t.updateQueue = Q;
              } else G.add(y);
              break e;
            } else {
              if ((t & 1) === 0) {
                Xu(o, T, t), Ta();
                break e;
              }
              y = Error(s(426));
            }
          } else if (Ge && v.mode & 1) {
            var Ze = Ju(h);
            if (Ze !== null) {
              (Ze.flags & 65536) === 0 && (Ze.flags |= 256), Zu(Ze, h, v, o, t), zl(xr(y, v));
              break e;
            }
          }
          o = y = xr(y, v), nt !== 4 && (nt = 2), pi === null ? pi = [o] : pi.push(o), o = h;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var E = qu(o, y, t);
                Su(o, E);
                break e;
              case 1:
                v = y;
                var x = o.type, N = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof x.getDerivedStateFromError == "function" || N !== null && typeof N.componentDidCatch == "function" && (Pn === null || !Pn.has(N)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var F = Yu(o, v, t);
                  Su(o, F);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        Cc(n);
      } catch (X) {
        t = X, et === n && n !== null && (et = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Pc() {
    var e = ks.current;
    return ks.current = hs, e === null ? hs : e;
  }
  function Ta() {
    (nt === 0 || nt === 3 || nt === 2) && (nt = 4), lt === null || (bn & 268435455) === 0 && (ws & 268435455) === 0 || Rn(lt, ct);
  }
  function _s(e, t) {
    var n = Me;
    Me |= 2;
    var i = Pc();
    (lt !== e || ct !== t) && (fn = null, Gn(e, t));
    do
      try {
        Eh();
        break;
      } catch (l) {
        Tc(e, l);
      }
    while (!0);
    if (Bl(), Me = n, ks.current = i, et !== null) throw Error(s(261));
    return lt = null, ct = 0, nt;
  }
  function Eh() {
    for (; et !== null; ) Mc(et);
  }
  function Nh() {
    for (; et !== null && !Yf(); ) Mc(et);
  }
  function Mc(e) {
    var t = Ac(e.alternate, e, Pt);
    e.memoizedProps = e.pendingProps, t === null ? Cc(e) : et = t, ya.current = null;
  }
  function Cc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = gh(n, t, Pt), n !== null) {
          et = n;
          return;
        }
      } else {
        if (n = yh(n, t), n !== null) {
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
  function Qn(e, t, n) {
    var i = ze, l = Ot.transition;
    try {
      Ot.transition = null, ze = 1, _h(e, t, n, i);
    } finally {
      Ot.transition = l, ze = i;
    }
    return null;
  }
  function _h(e, t, n, i) {
    do
      Nr();
    while (Mn !== null);
    if ((Me & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (ld(e, o), e === lt && (et = lt = null, ct = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ss || (Ss = !0, Ic(Ci, function() {
      return Nr(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = Ot.transition, Ot.transition = null;
      var h = ze;
      ze = 1;
      var v = Me;
      Me |= 4, ya.current = null, wh(e, n), wc(n, e), Kd(Tl), $i = !!_l, Tl = _l = null, e.current = n, xh(n), Xf(), Me = v, ze = h, Ot.transition = o;
    } else e.current = n;
    if (Ss && (Ss = !1, Mn = e, js = l), o = e.pendingLanes, o === 0 && (Pn = null), ed(n.stateNode), jt(e, Je()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], i(l.value, { componentStack: l.stack, digest: l.digest });
    if (xs) throw xs = !1, e = xa, xa = null, e;
    return (js & 1) !== 0 && e.tag !== 0 && Nr(), o = e.pendingLanes, (o & 1) !== 0 ? e === Sa ? mi++ : (mi = 0, Sa = e) : mi = 0, En(), null;
  }
  function Nr() {
    if (Mn !== null) {
      var e = yo(js), t = Ot.transition, n = ze;
      try {
        if (Ot.transition = null, ze = 16 > e ? 16 : e, Mn === null) var i = !1;
        else {
          if (e = Mn, Mn = null, js = 0, (Me & 6) !== 0) throw Error(s(331));
          var l = Me;
          for (Me |= 4, K = e.current; K !== null; ) {
            var o = K, h = o.child;
            if ((K.flags & 16) !== 0) {
              var v = o.deletions;
              if (v !== null) {
                for (var y = 0; y < v.length; y++) {
                  var T = v[y];
                  for (K = T; K !== null; ) {
                    var I = K;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        di(8, I, o);
                    }
                    var O = I.child;
                    if (O !== null) O.return = I, K = O;
                    else for (; K !== null; ) {
                      I = K;
                      var A = I.sibling, H = I.return;
                      if (mc(I), I === T) {
                        K = null;
                        break;
                      }
                      if (A !== null) {
                        A.return = H, K = A;
                        break;
                      }
                      K = H;
                    }
                  }
                }
                var G = o.alternate;
                if (G !== null) {
                  var Q = G.child;
                  if (Q !== null) {
                    G.child = null;
                    do {
                      var Ze = Q.sibling;
                      Q.sibling = null, Q = Ze;
                    } while (Q !== null);
                  }
                }
                K = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && h !== null) h.return = o, K = h;
            else e: for (; K !== null; ) {
              if (o = K, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  di(9, o, o.return);
              }
              var E = o.sibling;
              if (E !== null) {
                E.return = o.return, K = E;
                break e;
              }
              K = o.return;
            }
          }
          var x = e.current;
          for (K = x; K !== null; ) {
            h = K;
            var N = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && N !== null) N.return = h, K = N;
            else e: for (h = x; K !== null; ) {
              if (v = K, (v.flags & 2048) !== 0) try {
                switch (v.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ys(9, v);
                }
              } catch (X) {
                Xe(v, v.return, X);
              }
              if (v === h) {
                K = null;
                break e;
              }
              var F = v.sibling;
              if (F !== null) {
                F.return = v.return, K = F;
                break e;
              }
              K = v.return;
            }
          }
          if (Me = l, En(), qt && typeof qt.onPostCommitFiberRoot == "function") try {
            qt.onPostCommitFiberRoot(Ri, e);
          } catch {
          }
          i = !0;
        }
        return i;
      } finally {
        ze = n, Ot.transition = t;
      }
    }
    return !1;
  }
  function Rc(e, t, n) {
    t = xr(n, t), t = qu(e, t, 1), e = _n(e, t, 1), t = yt(), e !== null && (Dr(e, 1, t), jt(e, t));
  }
  function Xe(e, t, n) {
    if (e.tag === 3) Rc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Rc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Pn === null || !Pn.has(i))) {
          e = xr(n, e), e = Yu(t, e, 1), t = _n(t, e, 1), e = yt(), t !== null && (Dr(t, 1, e), jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Th(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = yt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ct & n) === n && (nt === 4 || nt === 3 && (ct & 130023424) === ct && 500 > Je() - wa ? Gn(e, 0) : ka |= n), jt(e, t);
  }
  function Lc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ai, Ai <<= 1, (Ai & 130023424) === 0 && (Ai = 4194304)));
    var n = yt();
    e = on(e, t), e !== null && (Dr(e, t, n), jt(e, n));
  }
  function Ph(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Lc(e, n);
  }
  function Mh(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var i = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    i !== null && i.delete(t), Lc(e, n);
  }
  var Ac;
  Ac = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kt.current) xt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return xt = !1, vh(e, t, n);
      xt = (e.flags & 131072) !== 0;
    }
    else xt = !1, Ge && (t.flags & 1048576) !== 0 && du(t, ts, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        vs(e, t), e = t.pendingProps;
        var l = hr(t, dt.current);
        kr(t, n), l = Xl(null, t, i, e, l, n);
        var o = Jl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, wt(i) ? (o = !0, Ji(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Wl(t), l.updater = ps, t.stateNode = l, l._reactInternals = t, ia(t, i, e, n), t = oa(null, t, i, !0, o, n)) : (t.tag = 0, Ge && o && Il(t), gt(null, t, l, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (vs(e, t), e = t.pendingProps, l = i._init, i = l(i._payload), t.type = i, l = t.tag = Rh(i), e = Bt(i, e), l) {
            case 0:
              t = aa(null, t, i, e, n);
              break e;
            case 1:
              t = sc(null, t, i, e, n);
              break e;
            case 11:
              t = ec(null, t, i, e, n);
              break e;
            case 14:
              t = tc(null, t, i, Bt(i.type, e), n);
              break e;
          }
          throw Error(s(
            306,
            i,
            ""
          ));
        }
        return t;
      case 0:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Bt(i, l), aa(e, t, i, l, n);
      case 1:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Bt(i, l), sc(e, t, i, l, n);
      case 3:
        e: {
          if (lc(t), e === null) throw Error(s(387));
          i = t.pendingProps, o = t.memoizedState, l = o.element, xu(e, t), as(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.element, o.isDehydrated) if (o = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = xr(Error(s(423)), t), t = ac(e, t, i, n, l);
            break e;
          } else if (i !== l) {
            l = xr(Error(s(424)), t), t = ac(e, t, i, n, l);
            break e;
          } else for (Tt = xn(t.stateNode.containerInfo.firstChild), _t = t, Ge = !0, Dt = null, n = ku(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (vr(), i === l) {
              t = cn(e, t, n);
              break e;
            }
            gt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Eu(t), e === null && $l(t), i = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, h = l.children, Pl(i, l) ? h = null : o !== null && Pl(i, o) && (t.flags |= 32), ic(e, t), gt(e, t, h, n), t.child;
      case 6:
        return e === null && $l(t), null;
      case 13:
        return oc(e, t, n);
      case 4:
        return bl(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = gr(t, null, i, n) : gt(e, t, i, n), t.child;
      case 11:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Bt(i, l), ec(e, t, i, l, n);
      case 7:
        return gt(e, t, t.pendingProps, n), t.child;
      case 8:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, l = t.pendingProps, o = t.memoizedProps, h = l.value, He(is, i._currentValue), i._currentValue = h, o !== null) if (zt(o.value, h)) {
            if (o.children === l.children && !kt.current) {
              t = cn(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var v = o.dependencies;
            if (v !== null) {
              h = o.child;
              for (var y = v.firstContext; y !== null; ) {
                if (y.context === i) {
                  if (o.tag === 1) {
                    y = un(-1, n & -n), y.tag = 2;
                    var T = o.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var I = T.pending;
                      I === null ? y.next = y : (y.next = I.next, I.next = y), T.pending = y;
                    }
                  }
                  o.lanes |= n, y = o.alternate, y !== null && (y.lanes |= n), Vl(
                    o.return,
                    n,
                    t
                  ), v.lanes |= n;
                  break;
                }
                y = y.next;
              }
            } else if (o.tag === 10) h = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (h = o.return, h === null) throw Error(s(341));
              h.lanes |= n, v = h.alternate, v !== null && (v.lanes |= n), Vl(h, n, t), h = o.sibling;
            } else h = o.child;
            if (h !== null) h.return = o;
            else for (h = o; h !== null; ) {
              if (h === t) {
                h = null;
                break;
              }
              if (o = h.sibling, o !== null) {
                o.return = h.return, h = o;
                break;
              }
              h = h.return;
            }
            o = h;
          }
          gt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, i = t.pendingProps.children, kr(t, n), l = At(l), i = i(l), t.flags |= 1, gt(e, t, i, n), t.child;
      case 14:
        return i = t.type, l = Bt(i, t.pendingProps), l = Bt(i.type, l), tc(e, t, i, l, n);
      case 15:
        return nc(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Bt(i, l), vs(e, t), t.tag = 1, wt(i) ? (e = !0, Ji(t)) : e = !1, kr(t, n), Gu(t, i, l), ia(t, i, l, n), oa(null, t, i, !0, e, n);
      case 19:
        return cc(e, t, n);
      case 22:
        return rc(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Ic(e, t) {
    return ho(e, t);
  }
  function Ch(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(e, t, n, i) {
    return new Ch(e, t, n, i);
  }
  function Pa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Rh(e) {
    if (typeof e == "function") return Pa(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Be) return 11;
      if (e === We) return 14;
    }
    return 2;
  }
  function Ln(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ft(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ts(e, t, n, i, l, o) {
    var h = 2;
    if (i = e, typeof e == "function") Pa(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case de:
        return qn(n.children, l, o, t);
      case b:
        h = 8, l |= 8;
        break;
      case le:
        return e = Ft(12, n, t, l | 2), e.elementType = le, e.lanes = o, e;
      case $e:
        return e = Ft(13, n, t, l), e.elementType = $e, e.lanes = o, e;
      case Ae:
        return e = Ft(19, n, t, l), e.elementType = Ae, e.lanes = o, e;
      case Te:
        return Ps(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case we:
            h = 10;
            break e;
          case Pe:
            h = 9;
            break e;
          case Be:
            h = 11;
            break e;
          case We:
            h = 14;
            break e;
          case Ue:
            h = 16, i = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = Ft(h, n, t, l), t.elementType = e, t.type = i, t.lanes = o, t;
  }
  function qn(e, t, n, i) {
    return e = Ft(7, e, i, t), e.lanes = n, e;
  }
  function Ps(e, t, n, i) {
    return e = Ft(22, e, i, t), e.elementType = Te, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ma(e, t, n) {
    return e = Ft(6, e, null, t), e.lanes = n, e;
  }
  function Ca(e, t, n) {
    return t = Ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Lh(e, t, n, i, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = rl(0), this.expirationTimes = rl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = rl(0), this.identifierPrefix = i, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Ra(e, t, n, i, l, o, h, v, y) {
    return e = new Lh(e, t, n, v, y), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ft(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Wl(o), e;
  }
  function Ah(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ee, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function Oc(e) {
    if (!e) return jn;
    e = e._reactInternals;
    e: {
      if ($n(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (wt(t.type)) {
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
      if (wt(n)) return uu(e, n, t);
    }
    return t;
  }
  function Fc(e, t, n, i, l, o, h, v, y) {
    return e = Ra(n, i, !0, e, l, o, h, v, y), e.context = Oc(null), n = e.current, i = yt(), l = Cn(n), o = un(i, l), o.callback = t ?? null, _n(n, o, l), e.current.lanes = l, Dr(e, l, i), jt(e, i), e;
  }
  function Ms(e, t, n, i) {
    var l = t.current, o = yt(), h = Cn(l);
    return n = Oc(n), t.context === null ? t.context = n : t.pendingContext = n, t = un(o, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = _n(l, t, h), e !== null && (Ht(e, l, h, o), ls(e, l, h)), h;
  }
  function Cs(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function $c(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function La(e, t) {
    $c(e, t), (e = e.alternate) && $c(e, t);
  }
  function Ih() {
    return null;
  }
  var zc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Aa(e) {
    this._internalRoot = e;
  }
  Rs.prototype.render = Aa.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Ms(e, t, null, null);
  }, Rs.prototype.unmount = Aa.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Kn(function() {
        Ms(null, e, null, null);
      }), t[rn] = null;
    }
  };
  function Rs(e) {
    this._internalRoot = e;
  }
  Rs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = xo();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < yn.length && t !== 0 && t < yn[n].priority; n++) ;
      yn.splice(n, 0, e), n === 0 && Eo(e);
    }
  };
  function Ia(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ls(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Dc() {
  }
  function Oh(e, t, n, i, l) {
    if (l) {
      if (typeof i == "function") {
        var o = i;
        i = function() {
          var T = Cs(h);
          o.call(T);
        };
      }
      var h = Fc(t, i, e, 0, null, !1, !1, "", Dc);
      return e._reactRootContainer = h, e[rn] = h.current, Zr(e.nodeType === 8 ? e.parentNode : e), Kn(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof i == "function") {
      var v = i;
      i = function() {
        var T = Cs(y);
        v.call(T);
      };
    }
    var y = Ra(e, 0, !1, null, null, !1, !1, "", Dc);
    return e._reactRootContainer = y, e[rn] = y.current, Zr(e.nodeType === 8 ? e.parentNode : e), Kn(function() {
      Ms(t, y, n, i);
    }), y;
  }
  function As(e, t, n, i, l) {
    var o = n._reactRootContainer;
    if (o) {
      var h = o;
      if (typeof l == "function") {
        var v = l;
        l = function() {
          var y = Cs(h);
          v.call(y);
        };
      }
      Ms(t, h, e, l);
    } else h = Oh(n, t, e, l, i);
    return Cs(h);
  }
  ko = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = zr(t.pendingLanes);
          n !== 0 && (il(t, n | 1), jt(t, Je()), (Me & 6) === 0 && (Er = Je() + 500, En()));
        }
        break;
      case 13:
        Kn(function() {
          var i = on(e, 1);
          if (i !== null) {
            var l = yt();
            Ht(i, e, 1, l);
          }
        }), La(e, 1);
    }
  }, sl = function(e) {
    if (e.tag === 13) {
      var t = on(e, 134217728);
      if (t !== null) {
        var n = yt();
        Ht(t, e, 134217728, n);
      }
      La(e, 134217728);
    }
  }, wo = function(e) {
    if (e.tag === 13) {
      var t = Cn(e), n = on(e, t);
      if (n !== null) {
        var i = yt();
        Ht(n, e, t, i);
      }
      La(e, t);
    }
  }, xo = function() {
    return ze;
  }, So = function(e, t) {
    var n = ze;
    try {
      return ze = e, t();
    } finally {
      ze = n;
    }
  }, Fn = function(e, t, n) {
    switch (t) {
      case "input":
        if (Y(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var l = Yi(i);
              if (!l) throw Error(s(90));
              V(i), Y(i, l);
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
  }, so = Na, lo = Kn;
  var Fh = { usingClientEntryPoint: !1, Events: [ni, fr, Yi, ro, io, Na] }, vi = { findFiberByHostInstance: zn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, $h = { bundleType: vi.bundleType, version: vi.version, rendererPackageName: vi.rendererPackageName, rendererConfig: vi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: te.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = co(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: vi.findFiberByHostInstance || Ih, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Is = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Is.isDisabled && Is.supportsFiber) try {
      Ri = Is.inject($h), qt = Is;
    } catch {
    }
  }
  return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Fh, Et.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ia(t)) throw Error(s(200));
    return Ah(e, t, null, n);
  }, Et.createRoot = function(e, t) {
    if (!Ia(e)) throw Error(s(299));
    var n = !1, i = "", l = zc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Ra(e, 1, !1, null, null, n, !1, i, l), e[rn] = t.current, Zr(e.nodeType === 8 ? e.parentNode : e), new Aa(t);
  }, Et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = co(t), e = e === null ? null : e.stateNode, e;
  }, Et.flushSync = function(e) {
    return Kn(e);
  }, Et.hydrate = function(e, t, n) {
    if (!Ls(t)) throw Error(s(200));
    return As(null, e, t, !0, n);
  }, Et.hydrateRoot = function(e, t, n) {
    if (!Ia(e)) throw Error(s(405));
    var i = n != null && n.hydratedSources || null, l = !1, o = "", h = zc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = Fc(t, null, e, 1, n ?? null, l, !1, o, h), e[rn] = t.current, Zr(e), i) for (e = 0; e < i.length; e++) n = i[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Rs(t);
  }, Et.render = function(e, t, n) {
    if (!Ls(t)) throw Error(s(200));
    return As(null, e, t, !1, n);
  }, Et.unmountComponentAtNode = function(e) {
    if (!Ls(e)) throw Error(s(40));
    return e._reactRootContainer ? (Kn(function() {
      As(null, null, e, !1, function() {
        e._reactRootContainer = null, e[rn] = null;
      });
    }), !0) : !1;
  }, Et.unstable_batchedUpdates = Na, Et.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!Ls(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return As(e, t, n, !1, i);
  }, Et.version = "18.3.1-next-f1338f8080-20240426", Et;
}
var Gc;
function Kh() {
  if (Gc) return $a.exports;
  Gc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (r) {
        console.error(r);
      }
  }
  return a(), $a.exports = bh(), $a.exports;
}
var Qc;
function Gh() {
  if (Qc) return Os;
  Qc = 1;
  var a = Kh();
  return Os.createRoot = a.createRoot, Os.hydrateRoot = a.hydrateRoot, Os;
}
var Qh = Gh();
const qh = /audio\s*session|category/i, Yh = /fully active|not active|inactive|focus|detached/i;
function pf(a, r = globalThis.navigator) {
  const s = a;
  if (s?.name !== "InvalidStateError" || !mf(r)) return !1;
  const u = typeof s.message == "string" ? s.message : "";
  return qh.test(u) ? !0 : !Yh.test(u);
}
function mf(a) {
  return a?.audioSession;
}
function ba(a, r) {
  try {
    return a.type = r, !0;
  } catch {
    return !1;
  }
}
function vf(a) {
  try {
    return a.type;
  } catch {
    return "";
  }
}
let Ws = null;
function qc(a) {
  a.ended || (a.ended = !0, Ws === a && (Ws = null), a.page?.removeEventListener?.("pagehide", a.leave), vf(a.session) === a.expected && ba(a.session, !a.previous || a.previous === "play-and-record" ? "auto" : a.previous));
}
function Xh(a = globalThis.navigator, r = globalThis) {
  const s = mf(a);
  if (!s) {
    let p = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      p = !0;
    }, get released() {
      return p;
    } };
  }
  let u = Ws;
  if (!u || u.ended || u.session !== s) {
    const p = { session: s, page: r, previous: vf(s), expected: "", holders: 0, ended: !1, leave: () => qc(p) };
    r?.addEventListener?.("pagehide", p.leave), u = Ws = p;
  }
  const c = u;
  c.holders++, ba(s, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !ba(s, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && qc(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const Jh = (() => {
  const a = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], r = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, p = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], g = ["e", "B", "G", "D", "A", "E"], k = ["ohut e", "B", "G", "D", "A", "paksu E"], j = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], w = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], _ = {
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
      base: w,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: w,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: w,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: w,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, M = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, L = 0, C = M.rail, P = 42, D = 54, B = 34, W = 11, te = (L + C) / 2, fe = P + (u.length - 1) * B + 30, Ee = (z) => C + z * D, de = (z) => z === 0 ? te : Ee(z) - D / 2, b = (z) => P + z * B;
  let le = 0;
  function we({ count: z, cell: Z, row: V, firstY: ne, dimmed: ue = [] }) {
    const q = M.rail, se = q + z * Z, Y = ne - V * 0.46, he = ne + V * 5.46, pe = (_e) => q + (_e - 0.5) * Z, Se = "neck-" + ++le;
    let Re = `<defs><linearGradient id="${Se}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${M.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Se}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${M.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${q}" y="${Y}" width="${z * Z}" height="${he - Y}" rx="3" fill="url(#${Se}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let _e = 1; _e <= z; _e++) {
      const Ve = q + _e * Z, rt = _e % 12 === 0;
      Re += `<text x="${pe(_e)}" y="${Y - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${_e}</text>
        <line x1="${Ve}" y1="${Y}" x2="${Ve}" y2="${he}" stroke="${M.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Re += `<rect x="${q}" y="${Y}" width="4" height="${he - Y}" rx="1.5" fill="url(#${Se}-nut)"/>`;
    for (const _e of M.markers.filter((Ve) => Ve <= z))
      for (const Ve of _e % 12 ? [2.5] : [1.5, 3.5])
        Re += `<circle cx="${pe(_e)}" cy="${ne + Ve * V}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return g.forEach((_e, Ve) => {
      const rt = ne + Ve * V;
      Re += `<line x1="${q}" x2="${se}" y1="${rt}" y2="${rt}" stroke="${M.string}" stroke-width="${1 + Ve * 0.32}" opacity="${ue[Ve] ? ".35" : 0.49 + Ve * 0.06}"/>`;
    }), Re;
  }
  function Pe(z, Z, V) {
    const ne = r.indexOf(a[z][0]) + Number(V.slice(-1)) - 1, ue = ne % r.length, q = s[ue] + 12 * Math.floor(ne / r.length), se = z + Z - q;
    return r[ue] + (se < 0 ? "♭" : "♯").repeat(Math.abs(se));
  }
  function Be(z) {
    return [...z.base, ...z.add].sort((Z, V) => Z[0] - V[0]);
  }
  function $e(z, Z, V) {
    const ne = Z + (V ? 1 : 0), ue = m[ne % m.length], q = Math.min(...ue.map(([Se]) => Se)), se = Math.max(...ue.map(([, Se]) => Se));
    let pe = (z - c % 12 + 12) % 12 - (V ? 8 : 5) + 12 * Math.floor(ne / m.length);
    return q + pe < 0 && (pe += 12), se + pe > d.pentatonic && (pe -= 12), {
      strings: ue.map((Se) => Se.map((Re) => Re + pe)),
      start: q + pe,
      end: se + pe
    };
  }
  function Ae(z, Z, V) {
    const ne = V[Z], ue = (z + ne - c % 12 + 12) % 12, q = c + ue - ne, se = u.map((Y, he) => {
      const pe = Z + (u.length - 1 - he) * 3;
      return [pe, pe + 1, pe + 2].map((Se) => {
        const Re = Math.floor(Se / V.length), _e = V[Se % V.length];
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
    const V = [], ne = Math.ceil(-z.end / 12) * 12;
    for (let q = ne; z.start + q <= Z; q += 12) {
      const se = z.strings.map((he) => he.map((pe) => pe + q).filter((pe) => pe >= 0 && pe <= Z)), Y = se.flat();
      V.push({
        strings: se,
        start: Math.min(...Y),
        end: Math.max(...Y),
        partial: z.start + q < 0 || z.end + q > Z
      });
    }
    const ue = V.filter((q) => !q.partial);
    return ue.length ? ue : V;
  }
  function Ue(z) {
    return Be(z).length === p;
  }
  function Te(z, Z, V) {
    const ne = Ue(Z);
    z.querySelector('[value="3nps"]').disabled = !ne, z.value = ne ? V ?? "3nps" : "pentatonic";
  }
  function $(z, Z, V, ne, ue) {
    const q = Be(Z).map(([se]) => se);
    return ne.map((se) => {
      const Y = se - 1, he = V === "3nps" ? Ae(z, Y, q) : $e(z, Y, Z.base === w), pe = ue === void 0 ? [he] : We(he, ue);
      return { number: se, positions: pe };
    });
  }
  function J(z, Z) {
    const V = z.getBoundingClientRect(), ne = z.querySelectorAll(Z);
    let ue = 1 / 0;
    ne.forEach((q) => {
      const se = q.getBoundingClientRect();
      let Y = 0;
      se.left < V.left ? Y = se.left - V.left - 8 : se.right > V.right && (Y = se.right - V.right + 8), Math.abs(Y) < Math.abs(ue) && (ue = Y);
    }), Number.isFinite(ue) && (z.scrollLeft += ue);
  }
  function U(z, Z = !1) {
    const V = z === "3nps" ? p : m.length;
    return Array.from({ length: V }, (ne, ue) => {
      const q = ue + 1;
      return '<label class="box-toggle" data-box="' + q + '"><input type="checkbox" value="' + q + '"' + (Z && ue === 0 ? " checked" : "") + "> Boksi " + q + "</label>";
    }).join("");
  }
  function S(z, Z) {
    const V = Be(Z), ne = new Map(V.map(([q, se]) => [q, Pe(z, q, se)])), ue = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return V.flatMap(([q, se]) => ue.flatMap(({ suffix: Y, base: he }) => {
      const pe = he.map(([Se]) => ne.get((q + Se) % 12));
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
  function R(z, Z) {
    const V = z.base.map(([q]) => (z.root + q) % 12), ne = u.map((q) => {
      const se = [];
      for (let Y = 0; Y <= Z; Y++) {
        const he = (q + Y) % 12;
        V.includes(he) && se.push({ fret: Y, pitch: he });
      }
      return se;
    }), ue = [];
    for (let q = 0; q <= ne.length - 3; q++)
      for (const se of ne[q])
        for (const Y of ne[q + 1])
          if (se.pitch !== Y.pitch)
            for (const he of ne[q + 2]) {
              if (he.pitch === se.pitch || he.pitch === Y.pitch) continue;
              const pe = [se.fret, Y.fret, he.fret], Se = Math.min(...pe), Re = Math.max(...pe);
              if (Re - Se > 3) continue;
              const _e = Array(u.length).fill(null);
              _e.splice(q, 3, ...pe), ue.push({ strings: _e, low: Se, high: Re });
            }
    return ue.sort((q, se) => q.high - se.high || q.low - se.low);
  }
  const ae = {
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
  }, ce = [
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
    const V = ae[z + ":" + Z];
    if (V) return { frets: V, barre: null };
    let ne = null;
    return ce.forEach(({ string: ue, openPC: q, shapes: se }) => {
      const Y = se[Z];
      if (!Y) return;
      let he = (z - q + 12) % 12;
      if (he + Math.min(...Y.filter((Re) => Re !== null)) < 0 && (he += 12), ne && ne.fret <= he) return;
      const pe = Y.map((Re) => Re === null ? null : he + Re), Se = he > 0 && Y.at(-1) === 0 ? { fret: he, from: ue, to: Y.length - 1 } : null;
      ne = { fret: he, frets: pe, barre: Se };
    }), ne && { frets: ne.frets, barre: ne.barre };
  }
  function ye(z, { frets: Z, barre: V }, ne) {
    const pe = [...u].reverse(), Se = Z.filter((Ie) => Ie > 0), _e = !Se.length || Math.max(...Se) <= 4 && (Z.includes(0) || Math.min(...Se) === 1) ? 1 : Math.min(...Se), Ve = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - _e) * 18 + 18 / 2, en = 102;
    let vt = '<svg class="chord-svg" viewBox="0 0 108 ' + (en + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ne + "-ote paksusta kielestä ohueen: " + Z.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      vt += '<line class="' + (Ie === 0 && _e === 1 ? "nut" : "fret") + '" x1="' + Ve(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + Ve(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return Z.forEach((Ie, Ye) => {
      vt += '<line class="string" x1="' + Ve(Ye) + '" y1="30" x2="' + Ve(Ye) + '" y2="' + en + '"/>';
    }), _e > 1 && (vt += '<text class="fret-label" x="15" y="' + (rt(_e) + 4) + '">' + _e + "</text>"), V && (vt += '<rect class="barre" x="' + (Ve(V.from) - 6.5) + '" y="' + (rt(V.fret) - 6.5) + '" width="' + ((V.to - V.from) * 14 + 13) + '" height="13" rx="6.5"/>'), Z.forEach((Ie, Ye) => {
      if (Ie === null) {
        vt += '<text class="marker" x="' + Ve(Ye) + '" y="22">×</text>';
        return;
      }
      const Mt = (pe[Ye] + Ie) % 12 === z;
      if (Ie === 0) {
        vt += '<circle class="open' + (Mt ? " root-open" : "") + '" cx="' + Ve(Ye) + '" cy="18" r="4.5"/>';
        return;
      }
      V && Ie === V.fret && Ye >= V.from && Ye <= V.to && !Mt || (vt += '<circle class="' + (Mt ? "root" : "tone") + '" cx="' + Ve(Ye) + '" cy="' + rt(Ie) + '" r="6.5"/>');
    }), vt + "</svg>";
  }
  function Ne(z, Z) {
    const V = new URLSearchParams(location.search), ne = a.indexOf(V.get("toonikka")), ue = V.get("asteikko");
    return {
      rootPC: ne === -1 ? z : ne,
      scaleId: Object.hasOwn(_, ue) ? ue : Z
    };
  }
  function xe(z, Z, V) {
    return z + "?" + new URLSearchParams({ toonikka: a[Z], asteikko: V });
  }
  function Ce(z, Z, V, {
    boxes: ne = [],
    onlyBoxNotes: ue = !1,
    automatic: q = !0,
    focusDegree: se = "",
    grip: Y = null,
    barre: he = null,
    label: pe = a[z] + " " + Z.name,
    notes: Se = null,
    targets: Re = !1,
    muteFret: _e = null
  } = {}) {
    const rt = Ee(V) + 2, en = q ? 680 : Math.ceil(rt * 0.64), vt = ne.flatMap((Fe) => Fe.positions), Ie = {};
    Z.base.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !1 }), Z.add.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !0 });
    const Ye = u.map((Fe, ve) => !!Y && Y[ve] === null), Mt = !!Y && _e !== null, Kt = k.filter((Fe, ve) => Ye[ve]).reverse(), tn = pe + ". " + V + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Kt.length ? " Soittamatta jäävät kielet: " + Kt.join(", ") + "." : "");
    let Oe = '<svg viewBox="0 0 ' + rt + " " + fe + '" style="min-width:' + en + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Re ? "group" : "img") + '" aria-label="' + tn + '">';
    if (Oe += we({
      count: V,
      cell: D,
      row: B,
      firstY: P,
      dimmed: Ye.map((Fe) => Fe && !Mt)
    }), ne.forEach(({ number: Fe, positions: ve }) => {
      ve.forEach((me) => {
        const it = me.partial ? "box-highlight box-partial" : "box-highlight";
        Oe += '<g class="' + it + '" data-box="' + Fe + '" aria-hidden="true">';
        const ot = me.strings.find((Ct) => Ct.length), nn = (de(ot[0]) + de(ot.at(-1))) / 2;
        Oe += '<text class="box-number" x="' + nn + '" y="' + (fe - 2) + '">' + Fe + "</text>", me.strings.forEach((Ct, Fn) => {
          if (!Ct.length) return;
          const Gt = de(Ct[0]) - 16, Qt = de(Ct.at(-1)) - de(Ct[0]) + 32;
          Oe += '<rect class="box-band" x="' + Gt + '" y="' + (b(Fn) - 14) + '" width="' + Qt + '" height="28" rx="14"/>';
        }), Oe += "</g>";
      });
    }), u.forEach((Fe, ve) => {
      const me = b(ve);
      Ye[ve] && !Mt ? Oe += '<text class="muted-mark" x="' + te + '" y="' + (me + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[ve] && _e === 0 || (Oe += '<line x1="' + (L + 4) + '" y1="' + me + '" x2="' + (C - 4) + '" y2="' + me + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Oe += '<text x="7" y="' + (me + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + g[ve] + "</text>";
    }), Y && he && he.fret >= 1 && he.fret <= V) {
      const Fe = b(he.from), ve = b(he.to), me = Math.min(Fe, ve) - 6, it = Math.max(Fe, ve) + 6;
      Oe += '<rect class="barre-indicator" x="' + (de(he.fret) - 7) + '" y="' + me + '" width="14" height="' + (it - me) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Re && (Oe += '<g class="fret-targets">', u.forEach((Fe, ve) => {
      for (let me = 0; me <= V; me++) {
        const it = me ? k[ve] + "-kieli, " + me + ". nauha" : "vapaa " + k[ve] + "-kieli", ot = me ? D : C;
        Oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ve + '" data-fret="' + me + '" data-midi="' + (Fe + me) + '" aria-label="' + it + '" x="' + (de(me) - ot / 2) + '" y="' + (b(ve) - B / 2) + '" width="' + ot + '" height="' + B + '" fill="transparent"/>';
      }
    }), Oe += "</g>"), (Se ?? []).forEach(({ string: Fe, fret: ve, label: me, kind: it }) => {
      Oe += '<g class="octave-note octave-' + it + '">', Oe += '<circle cx="' + de(ve) + '" cy="' + b(Fe) + '" r="' + W + '"/>', Oe += '<text x="' + de(ve) + '" y="' + (b(Fe) + 3.5) + '" font-size="' + (me.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + me + "</text>", Oe += "</g>";
    }), Y && (Oe += '<g class="grip-notes">'), (Se ? [] : u).forEach((Fe, ve) => {
      for (let me = 0; me <= V; me++) {
        const it = (Fe + me) % 12;
        if (!(it in Ie) || Y && Y[ve] !== me || ue && !vt.some(({ strings: Qt }) => {
          const rr = Qt[ve];
          return rr.length > 0 && me >= rr[0] && me <= rr.at(-1);
        })) continue;
        const ot = Ie[it], nn = ot.deg === "1", Ct = ot.added ? "#f0a13c" : nn ? "#4b2fd6" : "#6d4aff", Fn = ot.added ? "#1a1430" : "#fff";
        ot.deg === se && (Oe += '<circle class="focus-note" cx="' + de(me) + '" cy="' + b(ve) + '" r="14.5"/>');
        const Gt = Y ? ' data-string="' + (ve + 1) + '" data-fret="' + me + '" data-degree="' + ot.deg + '"' : "";
        Oe += "<circle" + Gt + ' cx="' + de(me) + '" cy="' + b(ve) + '" r="' + W + '" fill="' + Ct + '" stroke="' + (nn ? "#fff" : "#1a1430") + '" stroke-width="' + (nn ? 2.5 : 1) + '"/>', Oe += '<text x="' + de(me) + '" y="' + (b(ve) + 3.5) + '" font-size="' + (ot.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Fn + '" text-anchor="middle">' + ot.deg + "</text>";
      }
    }), Y && (Oe += "</g>"), Mt && Ye.forEach((Fe, ve) => {
      if (!Fe) return;
      const me = de(_e), it = b(ve);
      Oe += '<g class="muted-mark grip-mute" data-string="' + (ve + 1) + '" data-fret="' + _e + '">', Oe += '<circle cx="' + me + '" cy="' + it + '" r="9" fill="' + (_e === 0 ? "#2a2338" : "#231a12") + '"/>', Oe += '<text x="' + me + '" y="' + (it + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Oe += "</g>";
    }), Oe += "</svg>", Oe;
  }
  return {
    neckStyle: M,
    neckSurface: we,
    STRING_NAMES: g,
    CHROM: a,
    OPEN_PITCHES: u,
    PENT_MAJ: w,
    SCALES: _,
    noteName: Pe,
    scaleNotes: Be,
    scaleTriads: S,
    triadGrips: R,
    chordGrip: ge,
    renderChordDiagram: ye,
    selectionFromURL: Ne,
    selectionHref: xe,
    renderBoard: Ce,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: Ue,
    syncBoxSystem: Te,
    fingeringBoxes: $,
    boxOptions: U,
    revealPositions: J
  };
})();
globalThis.MusicMapFretboard = Jh;
function Ba(a) {
  return 440 * Math.pow(2, (a - 69) / 12);
}
function Zh(a) {
  return 69 + 12 * Math.log2(a / 440);
}
function ep(a) {
  const r = Zh(a), s = Math.round(r), u = (r - s) * 100;
  return { midi: s, cents: u };
}
const Cr = globalThis.MusicMapFretboard, tp = (a) => (a % 12 + 12) % 12, np = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], rp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ip = (a, r = !1, s = !1) => (r ? rp : np)[tp(a)] + (s ? Math.floor(a / 12) - 1 : ""), bs = ["ohut E", "B", "G", "D", "A", "paksu E"], sp = (a) => a === 0 ? "vapaa kieli" : `${a}. nauha`, lp = (a, r) => ({ string: a, fret: r, midi: Cr.OPEN_PITCHES[a] + r });
function ap(a, r, s) {
  return [...a].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, s - r + 1) }, (c, d) => lp(u, r + d)));
}
const yi = (a) => `${a.string}:${a.fret}`, op = 4e3;
class Ua extends Error {
  name = "MicSetupError";
}
async function up(a, r) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Ua("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const s = {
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
  }, u = Xh();
  let c;
  try {
    c = await cp(s, u);
  } catch (p) {
    throw u.release(), p;
  }
  if (u.released)
    throw c.getTracks().forEach((p) => p.stop()), new Ua("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = r ? r() : new AudioContext(), d.state !== "running") {
      let j;
      await Promise.race([
        d.resume(),
        new Promise((w, _) => {
          j = setTimeout(() => _(new Ua("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), op);
        })
      ]).finally(() => clearTimeout(j));
    }
    const p = d.createMediaStreamSource(c), m = d, g = c.getAudioTracks?.()[0] ?? c.getTracks()[0], k = g?.getSettings?.() ?? {};
    return {
      context: d,
      source: p,
      stream: c,
      label: g?.label ?? "",
      deviceId: k.deviceId ?? "",
      channelCount: k.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((j) => j.stop()), p.disconnect(), r || m.close().catch(() => {
        }), u.release();
      }
    };
  } catch (p) {
    throw c.getTracks().forEach((m) => m.stop()), r || await d?.close().catch(() => {
    }), u.release(), p;
  }
}
async function cp(a, r) {
  try {
    return await navigator.mediaDevices.getUserMedia(a);
  } catch (s) {
    if (!pf(s) || !r.retryWithPlayAndRecord()) throw s;
    return navigator.mediaDevices.getUserMedia(a);
  }
}
async function fp() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((r) => r.kind === "audioinput" && r.deviceId) : [];
}
var Va, Yc;
function dp() {
  if (Yc) return Va;
  Yc = 1;
  function a(r) {
    if (this.size = r | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = r << 1;
    for (var s = new Array(this.size * 2), u = 0; u < s.length; u += 2) {
      const k = Math.PI * u / this.size;
      s[u] = Math.cos(k), s[u + 1] = -Math.sin(k);
    }
    this.table = s;
    for (var c = 0, d = 1; this.size > d; d <<= 1)
      c++;
    this._width = c % 2 === 0 ? c - 1 : c, this._bitrev = new Array(1 << this._width);
    for (var p = 0; p < this._bitrev.length; p++) {
      this._bitrev[p] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var g = this._width - m - 2;
        this._bitrev[p] |= (p >>> m & 3) << g;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Va = a, a.prototype.fromComplexArray = function(s, u) {
    for (var c = u || new Array(s.length >>> 1), d = 0; d < s.length; d += 2)
      c[d >>> 1] = s[d];
    return c;
  }, a.prototype.createComplexArray = function() {
    const s = new Array(this._csize);
    for (var u = 0; u < s.length; u++)
      s[u] = 0;
    return s;
  }, a.prototype.toComplexArray = function(s, u) {
    for (var c = u || this.createComplexArray(), d = 0; d < c.length; d += 2)
      c[d] = s[d >>> 1], c[d + 1] = 0;
    return c;
  }, a.prototype.completeSpectrum = function(s) {
    for (var u = this._csize, c = u >>> 1, d = 2; d < c; d += 2)
      s[u - d] = s[d], s[u - d + 1] = -s[d + 1];
  }, a.prototype.transform = function(s, u) {
    if (s === u)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, a.prototype.realTransform = function(s, u) {
    if (s === u)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, a.prototype.inverseTransform = function(s, u) {
    if (s === u)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = u, this._inv = 1, this._transform4();
    for (var c = 0; c < s.length; c++)
      s[c] /= this.size;
    this._out = null, this._data = null;
  }, a.prototype._transform4 = function() {
    var s = this._out, u = this._csize, c = this._width, d = 1 << c, p = u / d << 1, m, g, k = this._bitrev;
    if (p === 4)
      for (m = 0, g = 0; m < u; m += p, g++) {
        const P = k[g];
        this._singleTransform2(m, P, d);
      }
    else
      for (m = 0, g = 0; m < u; m += p, g++) {
        const P = k[g];
        this._singleTransform4(m, P, d);
      }
    var j = this._inv ? -1 : 1, w = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      p = u / d << 1;
      var _ = p >>> 2;
      for (m = 0; m < u; m += p)
        for (var M = m + _, L = m, C = 0; L < M; L += 2, C += d) {
          const P = L, D = P + _, B = D + _, W = B + _, te = s[P], fe = s[P + 1], Ee = s[D], de = s[D + 1], b = s[B], le = s[B + 1], we = s[W], Pe = s[W + 1], Be = te, $e = fe, Ae = w[C], We = j * w[C + 1], Ue = Ee * Ae - de * We, Te = Ee * We + de * Ae, $ = w[2 * C], J = j * w[2 * C + 1], U = b * $ - le * J, S = b * J + le * $, R = w[3 * C], ae = j * w[3 * C + 1], ce = we * R - Pe * ae, ge = we * ae + Pe * R, ye = Be + U, Ne = $e + S, xe = Be - U, Ce = $e - S, z = Ue + ce, Z = Te + ge, V = j * (Ue - ce), ne = j * (Te - ge), ue = ye + z, q = Ne + Z, se = ye - z, Y = Ne - Z, he = xe + ne, pe = Ce - V, Se = xe - ne, Re = Ce + V;
          s[P] = ue, s[P + 1] = q, s[D] = he, s[D + 1] = pe, s[B] = se, s[B + 1] = Y, s[W] = Se, s[W + 1] = Re;
        }
    }
  }, a.prototype._singleTransform2 = function(s, u, c) {
    const d = this._out, p = this._data, m = p[u], g = p[u + 1], k = p[u + c], j = p[u + c + 1], w = m + k, _ = g + j, M = m - k, L = g - j;
    d[s] = w, d[s + 1] = _, d[s + 2] = M, d[s + 3] = L;
  }, a.prototype._singleTransform4 = function(s, u, c) {
    const d = this._out, p = this._data, m = this._inv ? -1 : 1, g = c * 2, k = c * 3, j = p[u], w = p[u + 1], _ = p[u + c], M = p[u + c + 1], L = p[u + g], C = p[u + g + 1], P = p[u + k], D = p[u + k + 1], B = j + L, W = w + C, te = j - L, fe = w - C, Ee = _ + P, de = M + D, b = m * (_ - P), le = m * (M - D), we = B + Ee, Pe = W + de, Be = te + le, $e = fe - b, Ae = B - Ee, We = W - de, Ue = te - le, Te = fe + b;
    d[s] = we, d[s + 1] = Pe, d[s + 2] = Be, d[s + 3] = $e, d[s + 4] = Ae, d[s + 5] = We, d[s + 6] = Ue, d[s + 7] = Te;
  }, a.prototype._realTransform4 = function() {
    var s = this._out, u = this._csize, c = this._width, d = 1 << c, p = u / d << 1, m, g, k = this._bitrev;
    if (p === 4)
      for (m = 0, g = 0; m < u; m += p, g++) {
        const me = k[g];
        this._singleRealTransform2(m, me >>> 1, d >>> 1);
      }
    else
      for (m = 0, g = 0; m < u; m += p, g++) {
        const me = k[g];
        this._singleRealTransform4(m, me >>> 1, d >>> 1);
      }
    var j = this._inv ? -1 : 1, w = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      p = u / d << 1;
      var _ = p >>> 1, M = _ >>> 1, L = M >>> 1;
      for (m = 0; m < u; m += p)
        for (var C = 0, P = 0; C <= L; C += 2, P += d) {
          var D = m + C, B = D + M, W = B + M, te = W + M, fe = s[D], Ee = s[D + 1], de = s[B], b = s[B + 1], le = s[W], we = s[W + 1], Pe = s[te], Be = s[te + 1], $e = fe, Ae = Ee, We = w[P], Ue = j * w[P + 1], Te = de * We - b * Ue, $ = de * Ue + b * We, J = w[2 * P], U = j * w[2 * P + 1], S = le * J - we * U, R = le * U + we * J, ae = w[3 * P], ce = j * w[3 * P + 1], ge = Pe * ae - Be * ce, ye = Pe * ce + Be * ae, Ne = $e + S, xe = Ae + R, Ce = $e - S, z = Ae - R, Z = Te + ge, V = $ + ye, ne = j * (Te - ge), ue = j * ($ - ye), q = Ne + Z, se = xe + V, Y = Ce + ue, he = z - ne;
          if (s[D] = q, s[D + 1] = se, s[B] = Y, s[B + 1] = he, C === 0) {
            var pe = Ne - Z, Se = xe - V;
            s[W] = pe, s[W + 1] = Se;
            continue;
          }
          if (C !== L) {
            var Re = Ce, _e = -z, Ve = Ne, rt = -xe, en = -j * ue, vt = -j * ne, Ie = -j * V, Ye = -j * Z, Mt = Re + en, Kt = _e + vt, tn = Ve + Ye, Oe = rt - Ie, Fe = m + M - C, ve = m + _ - C;
            s[Fe] = Mt, s[Fe + 1] = Kt, s[ve] = tn, s[ve + 1] = Oe;
          }
        }
    }
  }, a.prototype._singleRealTransform2 = function(s, u, c) {
    const d = this._out, p = this._data, m = p[u], g = p[u + c], k = m + g, j = m - g;
    d[s] = k, d[s + 1] = 0, d[s + 2] = j, d[s + 3] = 0;
  }, a.prototype._singleRealTransform4 = function(s, u, c) {
    const d = this._out, p = this._data, m = this._inv ? -1 : 1, g = c * 2, k = c * 3, j = p[u], w = p[u + c], _ = p[u + g], M = p[u + k], L = j + _, C = j - _, P = w + M, D = m * (w - M), B = L + P, W = C, te = -D, fe = L - P, Ee = C, de = D;
    d[s] = B, d[s + 1] = 0, d[s + 2] = W, d[s + 3] = te, d[s + 4] = fe, d[s + 5] = 0, d[s + 6] = Ee, d[s + 7] = de;
  }, Va;
}
var hp = dp();
const pp = /* @__PURE__ */ Dh(hp);
class Si {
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
    return new Si(
      r,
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
  static forFloat64Array(r) {
    return new Si(
      r,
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
  static forNumberArray(r) {
    return new Si(r, (s) => Array(s));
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
  constructor(r, s) {
    if (r < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = r, this._fft = new pp(gp(2 * r)), this._bufferSupplier = s, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(r, s = this._bufferSupplier(r.length)) {
    if (r.length !== this._inputLength)
      throw new Error(
        `Input must have length ${this._inputLength} but had length ${r.length}`
      );
    for (let c = 0; c < r.length; c++)
      this._paddedInputBuffer[c] = r[c];
    for (let c = r.length; c < this._paddedInputBuffer.length; c++)
      this._paddedInputBuffer[c] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const u = this._transformBuffer;
    for (let c = 0; c < u.length; c += 2)
      u[c] = u[c] * u[c] + u[c + 1] * u[c + 1], u[c + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let c = 0; c < r.length; c++)
      s[c] = this._inverseBuffer[2 * c];
    return s;
  }
}
function mp(a) {
  const r = [];
  let s = !1, u = -1 / 0, c = -1;
  for (let d = 1; d < a.length - 1; d++)
    a[d - 1] <= 0 && a[d] > 0 ? (s = !0, c = d, u = a[d]) : a[d - 1] > 0 && a[d] <= 0 ? (s = !1, c !== -1 && r.push(c)) : s && a[d] > u && (u = a[d], c = d);
  return r;
}
function vp(a, r) {
  const [s, u, c] = [a - 1, a, a + 1], [d, p, m] = [r[s], r[u], r[c]], g = d / 2 - p + m / 2, k = -(d / 2) * (u + c) + p * (s + c) - m / 2 * (s + u), j = d * u * c / 2 - p * s * c + m * s * u / 2, w = -k / (2 * g), _ = g * w * w + k * w + j;
  return [w, _];
}
class ji {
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
    return new ji(r, (s) => new Float32Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(r) {
    return new ji(r, (s) => new Float64Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(r) {
    return new ji(r, (s) => Array(s));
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
  constructor(r, s) {
    this._autocorrelator = new Si(r, s), this._nsdfBuffer = s(r);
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
  findPitch(r, s) {
    if (this._belowMinimumVolume(r)) return [0, 0];
    this._nsdf(r);
    const u = mp(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((g) => this._nsdfBuffer[g])), d = u.find(
      (g) => this._nsdfBuffer[g] >= this._clarityThreshold * c
    ), [p, m] = vp(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [s / p, Math.min(m, 1)];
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
    let s = 0;
    for (let u = 0; u < r.length; u++)
      s += r[u] ** 2;
    return Math.sqrt(s / r.length) < this._minVolumeAbsolute;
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
    let s = 2 * this._nsdfBuffer[0], u;
    for (u = 0; u < this._nsdfBuffer.length && s > 0; u++)
      this._nsdfBuffer[u] = 2 * this._nsdfBuffer[u] / s, s -= r[u] ** 2 + r[r.length - u - 1] ** 2;
    for (; u < this._nsdfBuffer.length; u++)
      this._nsdfBuffer[u] = 0;
  }
}
function gp(a) {
  return a--, a |= a >> 1, a |= a >> 2, a |= a >> 4, a |= a >> 8, a |= a >> 16, a++, a;
}
function yp(a) {
  const r = a * 0.17;
  let s = 2048;
  for (; s < r && s < 32768; ) s *= 2;
  return s;
}
const kp = 0.05, wp = 1.5;
class xp {
  constructor(r, s = {}) {
    this.mic = r, this.opts = s;
    const u = r.context, c = yp(u.sampleRate), d = Math.max(1, Math.min(2, r.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), r.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? d : 1); p++) {
      const m = u.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, p) : r.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * kp))), this.detector = ji.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Sp();
  onset = new gf();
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
      minClarity: s = 0.9,
      minRms: u = 0.01,
      stabilityMs: c = 240,
      centsTolerance: d = 35,
      minFreq: p = 70,
      maxFreq: m = 1450,
      onFrame: g,
      onStableNote: k
    } = this.opts, j = this.analysers.map((de, b) => (de.getFloatTimeDomainData(this.buffers[b]), Xc(this.buffers[b], this.buffers[b].length - this.shortLength))), w = j.indexOf(Math.max(...j));
    w !== this.channel && j[w] > (j[this.channel] ?? 0) * wp && (this.channel = w);
    const _ = this.buffers[this.channel], M = j[this.channel], L = jp(_, _.length - this.shortLength), C = { rms: M, peak: L, channel: this.channel, levels: j }, P = M < u, D = this.onset.feed(M, r, u);
    if (P && Xc(_, 0) < u) {
      this.gate.feed(null, r, c, !0, !1), g?.({ ...C, status: "silent" });
      return;
    }
    const [B, W] = this.detector.findPitch(_, this.mic.context.sampleRate);
    if (!isFinite(B) || W < s) {
      this.gate.feed(null, r, c, P, D), g?.({ ...C, status: P ? "silent" : "unclear", clarity: isFinite(W) ? W : 0 });
      return;
    }
    if (B < p || B > m) {
      this.gate.feed(null, r, c, P, D), g?.({ ...C, status: "out-of-range", frequency: B, clarity: W });
      return;
    }
    const { midi: te, cents: fe } = ep(B);
    if (Math.abs(fe) > d) {
      this.gate.feed(null, r, c, P, D), g?.({ ...C, status: "off-pitch", frequency: B, clarity: W, midi: te, cents: fe });
      return;
    }
    g?.({ ...C, status: "pitch", frequency: B, clarity: W, midi: te, cents: fe });
    const Ee = this.gate.feed(te, r, c, P, D);
    Ee !== null && k?.({ midi: te, frequency: B, cents: fe, clarity: W, timestamp: r, heldMs: Ee.heldMs });
  }
}
class Sp {
  constructor(r = 120, s = 80) {
    this.releaseMs = r, this.gapMs = s;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(r, s, u, c, d) {
    if (c ? (this.quietSince ??= s, s - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), r === null)
      return this.current && s - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== r) && (this.current = { midi: r, since: s, seen: s }), this.current.seen = s;
    const p = s - this.current.since;
    return p < u ? null : (this.armed = !1, this.current = null, { midi: r, heldMs: p });
  }
}
class gf {
  constructor(r = 2, s = 300, u = 150) {
    this.ratio = r, this.windowMs = s, this.refractoryMs = u;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(r, s, u) {
    if (s - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: s, rms: r }], !1;
    for (; this.history.length && s - this.history[0].time > this.windowMs; ) this.history.shift();
    const c = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : r;
    return this.history.push({ time: s, rms: r }), r < u * 1.5 || r < c * this.ratio ? !1 : (this.lastOnset = s, this.history = [{ time: s, rms: r }], !0);
  }
}
function Xc(a, r = 0) {
  const s = Math.max(0, r);
  let u = 0;
  for (let c = s; c < a.length; c++) u += a[c] * a[c];
  return Math.sqrt(u / Math.max(1, a.length - s));
}
function jp(a, r = 0) {
  let s = 0;
  for (let u = Math.max(0, r); u < a.length; u++) {
    const c = Math.abs(a[u]);
    c > s && (s = c);
  }
  return s;
}
const Bs = (a) => a > 0 ? Math.max(-90, 20 * Math.log10(a)) : -90;
let Mr;
function yf() {
  return (!Mr || Mr.state === "closed") && (Mr = new AudioContext()), Mr;
}
function Ep() {
  const a = Mr;
  Mr = void 0, a?.close().catch(() => {
  });
}
const kf = (a) => a instanceof Error ? a.name : "";
function Np(a) {
  const r = kf(a);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(r) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : r === "NotFoundError" || r === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : r === "NotReadableError" || r === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : r === "MicSetupError" ? a.message : pf(a) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class _p {
  constructor(r = (s) => up(s, yf)) {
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
  async start(r, s, u) {
    this.stop();
    const c = this.generation;
    let d, p = !1;
    try {
      d = await this.opener(r || void 0);
    } catch (m) {
      if (!r || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(kf(m))) throw m;
      d = await this.opener(void 0), p = !0;
    }
    if (c !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new xp(d, { ...s });
      const m = () => {
        this.mic === d && (this.stop(), u());
      }, g = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((k) => k.addEventListener("ended", m, { once: !0, signal: g.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && m();
      }, { signal: g.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: p };
    } catch (m) {
      throw this.stop(), m;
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
function Tp(a) {
  const r = [...a].sort((u, c) => u - c), s = r[Math.min(r.length - 1, Math.floor(r.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, s * 3)), noise: s, loud: s > 0.04 };
}
async function Ha(a) {
  const r = () => a.state === "running";
  if (r()) return;
  let s;
  try {
    await Promise.race([
      a.resume(),
      new Promise((u, c) => {
        s = setTimeout(() => c(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    s !== void 0 && clearTimeout(s);
  }
  if (!r()) throw new Error("reference-audio-not-running");
}
function wf(a) {
  const r = a instanceof Error ? a.message : "";
  return r === "reference-audio-resume-timeout" || r === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : a instanceof Error && a.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Jc {
  constructor(r = yf) {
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
  async play(r, s) {
    this.stop();
    const u = this.token, c = this.provide();
    if (await Ha(c), u !== this.token) return !1;
    const d = c.createGain();
    d.connect(c.destination), this.master = d;
    const p = Array.from({ length: 12 }, (k, j) => 1 / (j + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return r.forEach((k, j) => {
      const w = c.createOscillator(), _ = c.createGain(), M = c.currentTime + 0.05 + j * 0.8;
      m ? w.setPeriodicWave(m) : w.type = "triangle", w.frequency.value = Ba(k), _.gain.setValueAtTime(0, M), _.gain.linearRampToValueAtTime(0.22, M + 0.012), _.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), w.connect(_), _.connect(d), w.start(M), w.stop(M + 0.72), s && this.noteTimers.push(setTimeout(() => {
        u === this.token && s(j);
      }, 50 + j * 800));
    }), !await new Promise((k) => {
      this.settle = k, this.timer = setTimeout(() => k(!0), r.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], d.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(r, s, u, c) {
    if (this.stop(), !r.length) return !1;
    const d = this.token, p = this.provide();
    if (await Ha(p), d !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, s)), g = p.createGain();
    g.connect(p.destination), this.master = g;
    const k = Array.from({ length: 12 }, (L, C) => 1 / (C + 1) ** 1.3), j = p.createPeriodicWave?.(
      new Float32Array([0, ...k.map(() => 0)]),
      new Float32Array([0, ...k])
    ), w = p.currentTime + 0.05;
    let _ = 0;
    return r.forEach((L, C) => {
      if (!Number.isFinite(L.beat) || L.beat < 0 || !Number.isFinite(L.duration) || L.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const P = w + L.beat * m, D = L.duration * m, B = P + Math.max(0.08, D * 0.94), W = p.createOscillator(), te = p.createGain();
      j ? W.setPeriodicWave(j) : W.type = "triangle", W.frequency.value = Ba(L.midi), te.gain.setValueAtTime(0, P), te.gain.linearRampToValueAtTime(0.22, P + 0.012), te.gain.exponentialRampToValueAtTime(1e-3, B - 0.01), W.connect(te), te.connect(g), W.start(P), W.stop(B), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(C);
      }, 50 + L.beat * m * 1e3));
      const fe = r[C + 1]?.beat ?? 1 / 0;
      c && fe > L.beat + L.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + L.beat * m * 1e3 + D * 1e3)), _ = Math.max(_, L.beat + L.duration);
    }), !await new Promise((L) => {
      this.settle = L, this.timer = setTimeout(() => L(!0), 50 + _ * m * 1e3 + 150);
    }) || d !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], g.disconnect(), this.master = void 0, !0);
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
  async loop(r, s, u = 75) {
    if (this.stop(), !r.length) return !1;
    const c = this.token, d = this.provide();
    if (await Ha(d), c !== this.token) return !1;
    const p = d.createGain();
    p.connect(d.destination), this.master = p;
    const m = Array.from({ length: 12 }, (C, P) => 1 / (P + 1) ** 1.3), g = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let k = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (C) => {
      c === this.token && Number.isFinite(C) && (k = 60 / Math.max(40, Math.min(140, C)));
    };
    const j = 1.6;
    let w = d.currentTime + 0.05, _ = 0;
    const M = [], L = () => {
      if (c === this.token) {
        if (w < d.currentTime - 0.02) {
          const C = Math.ceil((d.currentTime - w) / k);
          w += C * k, _ = (_ + C) % r.length, M.length = 0;
        }
        for (; w < d.currentTime + j; ) {
          const C = r[_], P = _, D = w, B = d.createOscillator(), W = d.createGain();
          g ? B.setPeriodicWave(g) : B.type = "triangle", B.frequency.value = Ba(C), W.gain.setValueAtTime(0, D), W.gain.linearRampToValueAtTime(0.22, D + 0.012), W.gain.exponentialRampToValueAtTime(1e-3, D + k * 0.975), B.connect(W), W.connect(p), B.start(D), B.stop(D + k * 0.985), M.push({ at: D, index: P }), w += k, _ = (_ + 1) % r.length;
        }
        for (; M.length && M[0].at <= d.currentTime + 0.01; ) {
          const C = M.shift();
          s?.(C.index);
        }
      }
    };
    return L(), this.loopTick = setInterval(L, 25), new Promise((C) => {
      this.settle = C;
    });
  }
}
const Pp = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), Mp = 0.25;
class Zc {
  constructor(r) {
    this.opts = r;
  }
  opts;
  onset = new gf();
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
  setMinRms(r) {
    this.opts = { ...this.opts, minRms: r };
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
  feed(r, s) {
    const { minRms: u, stabilityMs: c, releaseMs: d = 120, gapMs: p = 80 } = this.opts, m = r.rms < u, g = this.onset.feed(r.rms, s, u);
    if (m ? (this.quietSince ??= s, s - this.quietSince >= d && this.arm("quiet")) : (this.quietSince = null, g && this.arm("onset")), this.notePeak = Math.max(this.notePeak, r.rms), r.status !== "pitch" || r.midi === void 0)
      return this.current && s - this.current.seen > p && (this.current = null), this.reason = r.status === "pitch" ? "unclear" : r.status, null;
    const k = r.midi;
    let j = this.armedBy;
    if (!this.armed) {
      const M = this.previous;
      if (!M || k === M.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (Pp.has(Math.abs(k - M.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (r.rms < M.peak * Mp)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      j = "pitch-change";
    }
    (!this.current || this.current.midi !== k) && (this.current = { midi: k, since: s, seen: s, armedBy: j }, j === "pitch-change" && (this.notePeak = r.rms)), this.current.seen = s;
    const w = s - this.current.since;
    if (w < c)
      return this.reason = "stabilizing", null;
    const _ = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: k, peak: this.notePeak }, this.last = { midi: k, at: s, armedBy: _ }, this.count++, this.reason = null, { midi: k, frequency: r.frequency ?? 0, cents: r.cents ?? 0, clarity: r.clarity ?? 0, timestamp: s, heldMs: w, armedBy: _ };
  }
  arm(r) {
    this.armed = !0, this.armedBy = r, this.current = null, this.notePeak = 0;
  }
}
const er = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function Cp(a, r, s) {
  return (u) => {
    const c = r.feed(u, s());
    a.onFrame(u, r.state()), c && a.onStable(c);
  };
}
class xf {
  mic = new _p();
  player = new Jc();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new Jc();
  minRms = er.minRms;
  detector = new Zc({ minRms: er.minRms, stabilityMs: er.stabilityMs });
  async openMic(r, s) {
    this.detector = new Zc({ minRms: this.minRms, stabilityMs: er.stabilityMs });
    const u = Cp(r, this.detector, () => performance.now());
    return this.mic.start(s, { ...er, minRms: this.minRms, onFrame: u }, r.onEnded);
  }
  async listDevices() {
    return (await fp()).filter((s) => s.deviceId !== "default" && s.deviceId !== "communications").map((s, u) => ({ id: s.deviceId, label: s.label || `Äänitulo ${u + 1}` }));
  }
  setMinRms(r) {
    this.minRms = r, this.mic.setOptions({ minRms: r }), this.detector.setMinRms(r);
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
  playModel(r, s) {
    return this.player.play(r, s);
  }
  stopModel() {
    this.player.stop(), this.strings.stop();
  }
  stopReference() {
    this.player.stop();
  }
  // Uusi painallus katkaisee edellisen sävelen: sama sävel kahdesti kuuluu kahtena näppäyksenä.
  pluck(r) {
    this.strings.play([r]).catch(() => {
    });
  }
}
const ke = (a) => ip(a, !1, !0), Rp = [64, 59, 55, 50, 45, 40], Sf = [0, 1, 2, 3, 4, 5], Lp = 0, Ap = 5, Tr = {
  guided: { autoplay: !0, showNotes: !0, memoryHints: !0, label: "Opastettu" },
  memory: { autoplay: !0, showNotes: !1, memoryHints: !0, label: "Muistista" },
  challenge: { autoplay: !0, showNotes: !1, memoryHints: !1, label: "Haaste" }
}, Jn = (a, r, s, u) => ({
  id: a,
  title: r,
  tip: u,
  spots: s.map(([c, d]) => ({ string: c, fret: d })),
  midi: s.map(([c, d]) => Rp[c] + d)
}), Zn = (a, r) => r.map((s) => [a, s]), ki = 1, Fs = 2, Ks = 59, wi = Jn("opastus", "Opastus: kaksi säveltä", Zn(ki, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), De = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [ki], instruction: "Soita riffi B-kieleltä.", guidance: "guided", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Jn("b-kaari", "Ensimmäinen kaiku", Zn(ki, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Jn("b-vaihto", "Edestakaisin", Zn(ki, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Jn("b-takaisin", "Kaari takaisin", Zn(ki, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [Fs], instruction: "Soita riffi G-kieleltä.", guidance: "guided", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Jn("g-nousu", "G-kielen kaari", Zn(Fs, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Jn("g-toisto", "Kaksi samaa", Zn(Fs, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Jn("g-hyppy", "Hyppy alas", Zn(Fs, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
], bt = De.flatMap((a) => a.riffs), jf = (a) => De.find((r) => r.riffs.some((s) => s.id === a));
function Ef(a) {
  const r = jf(a), s = r?.riffs.find((u) => u.id === a);
  return r && s ? { level: r, riff: s, number: r.riffs.indexOf(s) + 1 } : void 0;
}
const to = (a) => `${bs[a.string]}-kieli, ${a.fret === 0 ? "vapaa kieli" : `${a.fret}. nauha`}`;
class Ka {
  constructor(r, s, u) {
    if (this.round = s, this.input = u, !r.length || r.some((c) => !Number.isInteger(c))) throw new Error("Säveljonossa pitää olla vähintään yksi kokonaislukuinen MIDI-sävel.");
    this.expected = [...r], this.slots = this.expected.map(() => "pending");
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
    return this.complete && this.slots.every((r) => r === "green");
  }
  useHint() {
    this.hint = !0;
  }
  feed(r) {
    if (r.round !== this.round) return { type: "ignored", reason: "stale-round" };
    if (r.input !== this.input) return { type: "ignored", reason: "wrong-input" };
    if (this.complete) return { type: "ignored", reason: "complete" };
    const s = this.position, u = this.expected[s], c = r.midi;
    if (c === u) {
      const p = this.slots[s] === "red" ? "yellow" : "green";
      return this.slots[s] = p, this.position++, { type: "accepted", index: s, midi: c, complete: this.complete, mark: p };
    }
    const d = ((c - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, d && this.octaves++, this.slots[s] = "red", { type: "wrong", index: s, expected: u, played: c, octave: d };
  }
}
const Ip = 3;
class Op {
  constructor(r, s) {
    this.input = s, this.expected = [...r], this.known = this.expected.map(() => !1);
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
    return this.failed >= Ip;
  }
  /** Paikkakohtaiset muistivihjeet: MIDI-korkeus näytettäväksi tai null. Tyhjä ennen kolmatta epäonnistumista. */
  get memory() {
    return this.expected.map((r, s) => this.memoryActive && this.known[s] ? r : null);
  }
  get attempt() {
    return this.current;
  }
  /** Uusi yritys: edellisen yrityksen vihreät paikat muistetaan (myös kesken jääneestä). */
  start(r) {
    return this.absorb(), this.current = new Ka(this.expected, r, this.input), this.current;
  }
  /** Loppuun soitettu yritys: palauttaa läpäisyn. Epäonnistunut kasvattaa laskuria kerran. */
  finish() {
    const r = this.current;
    return r?.complete ? (this.absorb(), this.current = null, r.flawless || this.failed++, r.flawless) : !1;
  }
  absorb() {
    this.current?.marks.forEach((r, s) => {
      r === "green" && (this.known[s] = !0);
    });
  }
}
class Fp {
  constructor(r = 250, s = 150, u = 1500) {
    this.minMs = r, this.quietMs = s, this.maxMs = u;
  }
  minMs;
  quietMs;
  maxMs;
  startedAt = null;
  quietSince = null;
  start(r) {
    this.startedAt = r, this.quietSince = null;
  }
  get active() {
    return this.startedAt !== null;
  }
  /** Palauttaa 'ready', kun kuuntelun saa aloittaa, ja syyn: hiljaisuus tai aikaraja. */
  feed(r, s) {
    if (this.startedAt === null) return "settling";
    r ? this.quietSince ??= s : this.quietSince = null;
    const u = s - this.startedAt;
    return u >= this.minMs && this.quietSince !== null && s - this.quietSince >= this.quietMs ? (this.startedAt = null, "ready-quiet") : u >= this.maxMs ? (this.startedAt = null, "ready-timeout") : "settling";
  }
  cancel() {
    this.startedAt = null, this.quietSince = null;
  }
}
const Wa = ["practice", "success", "retry"], $s = (a) => a.midi.map(() => "pending"), ft = "board";
class $p {
  constructor(r, s, u = () => performance.now()) {
    this.audio = r, this.store = s, this.clock = u;
    const c = this.position();
    this.state = {
      phase: "home",
      ...c,
      guidance: c.level.guidance,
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
    const r = this.store.level(ft);
    if (!this.store.data.tutorialDone) return { riff: wi, tutorial: !0, level: De[0], riffNumber: 1, marks: $s(wi) };
    const s = this.store.currentRiff(ft) ?? r.riffs[r.riffs.length - 1];
    return { riff: s, tutorial: !1, level: r, riffNumber: r.riffs.indexOf(s) + 1, marks: $s(s) };
  }
  progressPatch() {
    return { completedLevels: this.store.completedLevels(ft), unlockedLevels: this.store.unlockedLevels(ft), passedInRun: [...this.store.run(ft).passed] };
  }
  // ---- tilaus (React: useSyncExternalStore) ----
  subscribe = (r) => (this.listeners.add(r), () => {
    this.listeners.delete(r);
  });
  getState = () => this.state;
  set(r) {
    this.state = { ...this.state, ...r }, this.listeners.forEach((s) => s());
  }
  /** Yhden riffin saavutukset virtuaalikitaralla. */
  record(r) {
    return Nf(this.store, r);
  }
  // ---- aloitus ja kotitreenit ----
  /** Pelaa: opastus, kesken oleva kotitreeni tai sen onnittelunäkymä. Malli soi heti. */
  play() {
    this.beginRiff();
  }
  /** Pelin aloitusnäkymä: kotitreenit ja eteneminen. Kaikki pysähtyy; edistyminen on jo tallennettu. */
  home() {
    this.silence(), this.series = null;
    const r = this.position();
    this.set({
      phase: "home",
      ...r,
      guidance: r.level.guidance,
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
  chooseLevel(r, s = !1) {
    !["home", "level-complete"].includes(this.state.phase) || !this.store.unlockedLevels(ft).includes(r) || ((s || r !== this.store.run(ft).level) && this.store.startLevel(ft, r), this.store.finishTutorial(), this.beginRiff());
  }
  // ---- riffi: harjoittelu ----
  /** Kaikki ääni pois (riffin vaihto, valikko, sivulta poistuminen). Myöhässä palaava malli ohitetaan. */
  silence() {
    ++this.modelOp, this.audio.stopModel(), (this.state.modelPlaying || this.state.playing !== null) && this.set({ modelPlaying: !1, playing: null });
  }
  /** Avaa tallennetun kohdan riffin harjoitteluun ja soittaa mallin heti (opastustason mukaan). */
  beginRiff() {
    this.silence();
    const r = this.position();
    if (!r.tutorial && this.store.currentRiff(ft) === null) {
      this.showLevelComplete();
      return;
    }
    const s = r.tutorial ? wi : r.riff;
    (this.seriesRiff !== s.id || !this.series) && this.newSeries(s), this.listens = 0;
    const u = r.level.guidance;
    this.set({
      ...r,
      riff: s,
      guidance: u,
      riffNumber: r.tutorial ? 1 : r.level.riffs.indexOf(s) + 1,
      index: 0,
      marks: $s(s),
      memory: this.memory(u, s),
      failedAttempts: this.series.failedAttempts,
      hint: !1,
      notesShown: Tr[u].showNotes,
      feedback: null,
      audioError: "",
      achievement: null,
      ...this.progressPatch()
    }), this.enterPractice(Tr[u].autoplay);
  }
  newSeries(r) {
    this.series = new Op(r.midi, ft), this.seriesRiff = r.id;
  }
  /** Muistivihjeet vain, jos opastustaso sallii automaattiset muistivihjeet. */
  memory(r = this.state.guidance, s = this.state.riff) {
    return Tr[r].memoryHints && this.series ? this.series.memory : s.midi.map(() => null);
  }
  enterPractice(r) {
    this.set({ phase: "practice", hint: !1 }), r && this.playModel(!0);
  }
  /**
   * Harjoittele vielä / Harjoittele lisää: takaisin vapaaseen harjoitteluun.
   * Kesken olevaa ottoa ei kirjata (ei tulosta, ei epäonnistunutta yritystä). Tuloksen jälkeen malli
   * soi heti uudelleen; kesken oton palatessa ei, koska pelaaja haluaa yleensä kokeilla säveliä.
   */
  practiceMore() {
    const r = this.state.phase;
    ["take", "success", "retry"].includes(r) && (this.set({ index: 0, marks: $s(this.state.riff), feedback: null, achievement: null, notesShown: Tr[this.state.guidance].showNotes }), this.enterPractice(r !== "take"));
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
    Wa.includes(this.state.phase) && this.playModel(!1);
  }
  stopListening() {
    this.state.modelPlaying && (++this.modelOp, this.audio.stopReference(), this.set({ modelPlaying: !1, playing: null }));
  }
  async playModel(r) {
    const s = ++this.modelOp;
    !r && this.state.phase === "practice" && this.listens++, this.audio.stopReference(), this.set({ modelPlaying: !0, playing: null, audioError: "" });
    let u;
    try {
      u = await this.audio.playModel(this.state.riff.midi, (c) => {
        s === this.modelOp && this.set({ playing: c });
      });
    } catch (c) {
      if (s !== this.modelOp) return;
      this.set({ modelPlaying: !1, playing: null, audioError: wf(c) + (r ? " Selain ei ehkä salli automaattista toistoa: paina Kuuntele riffi." : "") + " Voit harjoitella myös sävelvihjeiden avulla." });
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
    if (!Wa.includes(this.state.phase)) return;
    this.state.modelPlaying && (++this.modelOp, this.audio.stopReference()), this.series || this.newSeries(this.state.riff);
    const r = this.series.start(++this.round);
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
      marks: r.marks,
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
  tap(r) {
    const s = this.state.phase;
    return s !== "take" && !Wa.includes(s) ? null : (this.audio.pluck(r), s === "take" ? this.answer(r) : "free");
  }
  answer(r) {
    const s = this.checker;
    if (!s) return "free";
    const u = s.feed({ midi: r, round: this.round, input: ft }), c = s.expected.length;
    return u.type === "accepted" ? (this.set({ index: u.index + 1, marks: s.marks, feedback: { tone: "good", text: u.mark === "yellow" ? `${ke(r)} löytyi (${u.index + 1}/${c}). Kohta korjattiin, joten pallukka on keltainen.` : `${ke(r)} oikein (${u.index + 1}/${c}).` } }), u.complete && this.finish(s), "right") : u.type === "wrong" ? (this.set({ marks: s.marks, feedback: { tone: "bad", text: "Väärä sävel. Kokeile uudelleen." } }), "wrong") : "free";
  }
  /** Otto soitettu loppuun. Kirjataan kerran. */
  finish(r) {
    const s = this.state.riff, u = this.series.finish(), c = this.series.failedAttempts, d = this.round;
    this.store.record({
      riff: s.id,
      input: ft,
      hint: r.hintUsed,
      passed: u,
      wrong: r.wrongCount,
      octave: r.octaveCount,
      replays: this.takeListens,
      ms: Math.max(0, Math.round(this.clock() - (this.takeStart ?? this.clock()))),
      at: Date.now()
    }, (p) => {
      this.round === d && this.state.phase === "take" && this.showResult(s, r, u, c, p);
    });
  }
  showResult(r, s, u, c, d) {
    if (this.set({ ...this.progressPatch(), failedAttempts: c }), r.id === wi.id) {
      u && (this.series = null), this.set({ phase: u ? "success" : "retry", feedback: { tone: u ? "good" : "info", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${De[0].name}: kolme riffiä ${De[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Soitit opastuksen loppuun. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä – yritä uudelleen tai harjoittele lisää." } });
      return;
    }
    const p = { flawless: u, wrong: s.wrongCount, firstPass: d.firstPass, firstStar: d.firstStar, newBest: d.newBest };
    if (!u) {
      const g = Tr[this.state.guidance].memoryHints && this.series.memoryActive;
      this.set({ phase: "retry", achievement: p, feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä – suoraan uudella otolla tai harjoittelemalla ensin lisää." + (d.newBest ? ` Uusi ennätys: ${Dp(s.wrongCount)}.` : "") + (g ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa otossa." : "") } });
      return;
    }
    this.newSeries(r);
    const m = this.record(r.id);
    this.set({ phase: "success", achievement: p, feedback: { tone: "good", text: s.hintUsed ? `Virheetön, vihjeen kanssa! Riffi läpäisty.${m.star ? "" : " Soita uudelleen ilman otossa pyydettyä vihjettä, niin saat tähden."}` : `Virheetön! Kaikki pallukat vihreinä – riffi läpäisty.${d.firstStar ? " Sait tähden." : ""}` } });
  }
  showLevelComplete() {
    const r = this.store.level(ft);
    this.set({ phase: "level-complete", level: r, guidance: r.guidance, ...this.progressPatch(), feedback: null, hint: !1, achievement: null, audioError: "" });
  }
  // ---- sivutoiminnot ----
  /** Arvioitavan oton Vihje: sävelet ja paikat näkyviin. Kirjataan tulokseen (ei tähteä). */
  toggleHint() {
    if (this.state.phase !== "take") return;
    const r = !this.state.hint;
    r && this.checker?.useHint(), this.set({ hint: r });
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
    const r = this.state.level.number + 1;
    De.some((s) => s.number === r) && (this.store.startLevel(ft, r), this.beginRiff());
  }
  /** Onnittelunäkymästä: sama kotitreeni alusta. */
  repeatLevel(r = this.state.level.number) {
    this.state.phase === "level-complete" && (this.store.startLevel(ft, r), this.beginRiff());
  }
  /** Sivulta poistuttaessa: kaikki ääni pysähtyy, myöhässä palaavat tapahtumat ohitetaan. */
  dispose() {
    this.silence();
  }
}
function Nf(a, r) {
  const s = a.data.stats.board[r];
  return { passed: (s?.passed ?? 0) > 0, star: (s?.solo ?? 0) > 0, best: s?.best ?? null, done: s?.done ?? 0 };
}
function zp(a) {
  const r = De.flatMap((s) => s.riffs).map((s) => Nf(a, s.id));
  return {
    level: a.run(ft).level,
    completed: a.completedLevels(ft),
    passed: r.filter((s) => s.passed).length,
    stars: r.filter((s) => s.star).length,
    total: r.length,
    started: a.data.tutorialDone || r.some((s) => s.done > 0)
  };
}
const Dp = (a) => a === 1 ? "vain yksi väärä sävel" : `vain ${a} väärää säveltä`, Ga = "writes", _f = "writeRevision", Tf = "writeId", nr = 2e3, Bp = 5e3, Pf = 2e3;
let Yn;
function Ni() {
  if (Yn) return Yn;
  const a = new Promise((r, s) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(p);
    }, d = (g) => {
      c(), s(new Error(g));
    }, p = setTimeout(() => d("Selaintietokanta ei vastannut."), nr), m = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const g = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      g.onupgradeneeded = (k) => {
        u ? k.oldVersion === 0 && g.result.createObjectStore(Ga) : g.transaction?.abort();
      }, g.onsuccess = () => {
        const k = g.result;
        if (!u) {
          k.close();
          return;
        }
        c(), k.onversionchange = k.onclose = () => {
          k.close(), Yn === a && (Yn = void 0);
        }, r(k);
      }, g.onerror = g.onblocked = m;
    } catch {
      m();
    }
  });
  return Yn = a, a.catch(() => {
    Yn === a && (Yn = void 0);
  }), a;
}
const Up = new Uint32Array([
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
function On(a) {
  const r = new TextEncoder().encode(a), s = r.length + 9 + 63 >>> 6, u = new Uint32Array(s * 16);
  for (let m = 0; m < r.length; m++) u[m >>> 2] |= r[m] << 24 - (m & 3) * 8;
  u[r.length >>> 2] |= 128 << 24 - (r.length & 3) * 8;
  const c = r.length * 8;
  u[s * 16 - 1] = c >>> 0, u[s * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), p = new Uint32Array(64);
  for (let m = 0; m < s; m++) {
    for (let P = 0; P < 16; P++) p[P] = u[m * 16 + P];
    for (let P = 16; P < 64; P++) {
      const D = p[P - 15], B = p[P - 2];
      p[P] = p[P - 16] + ((D >>> 7 | D << 25) ^ (D >>> 18 | D << 14) ^ D >>> 3) + p[P - 7] + ((B >>> 17 | B << 15) ^ (B >>> 19 | B << 13) ^ B >>> 10);
    }
    let g = d[0], k = d[1], j = d[2], w = d[3], _ = d[4], M = d[5], L = d[6], C = d[7];
    for (let P = 0; P < 64; P++) {
      const D = C + ((_ >>> 6 | _ << 26) ^ (_ >>> 11 | _ << 21) ^ (_ >>> 25 | _ << 7)) + (_ & M ^ ~_ & L) + Up[P] + p[P] | 0, B = ((g >>> 2 | g << 30) ^ (g >>> 13 | g << 19) ^ (g >>> 22 | g << 10)) + (g & k ^ g & j ^ k & j) | 0;
      C = L, L = M, M = _, _ = w + D | 0, w = j, j = k, k = g, g = D + B | 0;
    }
    d[0] += g, d[1] += k, d[2] += j, d[3] += w, d[4] += _, d[5] += M, d[6] += L, d[7] += C;
  }
  return Array.from(d, (m) => m.toString(16).padStart(8, "0")).join("");
}
function Rr(a) {
  try {
    const r = JSON.parse(a ?? "null"), s = r?.[_f];
    return {
      version: r?.version,
      id: r?.[Tf],
      revision: Number.isSafeInteger(s) && s > 0 ? s : void 0
    };
  } catch {
    return {};
  }
}
function zs(a, r, s) {
  return r === void 0 ? a : { ...a, [_f]: r, [Tf]: s };
}
function Vp(a) {
  return a ? "revision" in a ? { last: { ...a, version: Rr(a.raw ?? null).version } } : a : {};
}
function Us(a, r) {
  return a.revision === r.revision && a.id === r.id;
}
function pn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function qs(a, r, s, u) {
  return new Promise((c, d) => {
    const p = s - Date.now();
    if (p <= 0) {
      d(pn());
      return;
    }
    const m = a.transaction(Ga, "readwrite", { durability: "strict" });
    let g = !0, k;
    const j = () => {
      g = !1, clearTimeout(_);
    }, w = (M) => {
      if (g) {
        j();
        try {
          m.abort();
        } catch {
        }
        d(M);
      }
    }, _ = setTimeout(() => w(pn()), p);
    m.oncomplete = () => {
      g && (j(), c(k));
    }, m.onabort = () => {
      g && (j(), d(m.error ?? pn()));
    };
    try {
      const M = m.objectStore(Ga), L = M.get(r);
      L.onsuccess = () => {
        if (g) {
          if (Date.now() >= s) {
            w(pn());
            return;
          }
          try {
            k = u(Vp(L.result), M);
          } catch (C) {
            w(C);
          }
        }
      };
    } catch (M) {
      w(M);
    }
  });
}
function no(a, r) {
  if (a === null) return "tyhja";
  let s;
  try {
    s = JSON.parse(a);
  } catch {
    return "rikkinainen";
  }
  return !s || typeof s != "object" || Array.isArray(s) ? "rikkinainen" : r ? r.includes(s.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function Hp(a, r) {
  const s = new Set((a.known ?? []).map((c) => c.digest)), u = a.confirmed?.predecessor;
  return u && s.add(u), r !== void 0 && s.add(On(r)), s;
}
function Qa(a, r, s, u, c) {
  if (s === r) return { kind: "ajantasainen" };
  if (s === null) return { kind: "puuttuu" };
  const d = On(s);
  if (Hp(a, c).has(d)) return { kind: "vanhempi", digest: d };
  const p = a.kept?.find((g) => g.digest === d);
  if (p) return { kind: p.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const m = no(s, u);
  return { kind: m === "tunnettu" ? "eriava" : m === "tyhja" ? "puuttuu" : m, digest: d };
}
const qa = (a) => a === "eriava" || a === "tuntematon" || a === "rikkinainen";
function Vs(a, r, s, u, c) {
  const d = a ?? [];
  return d.some((p) => p.digest === s) ? d : [...d, { digest: s, raw: r, reason: u, at: Date.now(), revision: c }].slice(-3);
}
function ef(a, ...r) {
  let s = a ?? [];
  for (const u of r)
    u && !s.some((c) => c.digest === u.digest) && (s = [...s, u]);
  return s.slice(-16);
}
function Pr(a, r, s, u) {
  const c = {
    raw: s,
    mirrored: r === "ajantasainen",
    mirror: r,
    kept: (a.kept ?? []).map(({ digest: d, reason: p, at: m, raw: g }) => ({ digest: d, reason: p, at: m, bytes: g.length }))
  };
  return a.ambiguous && (c.ambiguous = a.ambiguous), u && (c.unknown = u), c;
}
function tr(a) {
  const r = {};
  for (const [s, u] of Object.entries(a))
    u !== void 0 && !(Array.isArray(u) && !u.length) && (r[s] = u);
  return r;
}
function Mf(a, r, s) {
  const u = Rr(r), c = a.intent;
  let d = a.ambiguous;
  const p = Math.max(a.last?.revision ?? 0, c?.revision ?? 0, u.revision ?? 0), m = Date.now() - s >= Pf;
  if (c && Us(c, u)) return { raw: r, floor: p, ambiguous: d };
  if (c) {
    if (!m) return { raw: r, floor: p, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: r === null ? null : On(r), at: Date.now() };
  }
  const g = a.last;
  return !g || Us(g, u) ? { raw: r, floor: p, ambiguous: d } : g.raw !== void 0 && Us(g, Rr(g.raw)) ? { raw: g.raw, floor: p, ambiguous: d, predecessor: g.predecessor, authoritative: !0 } : m ? (d ??= { kind: "kuittaus", revision: g.revision, id: g.id, mirror: r === null ? null : On(r), at: Date.now() }, { raw: r, floor: p, ambiguous: d }) : { raw: r, floor: p, ambiguous: d, wait: !0 };
}
const Cf = /* @__PURE__ */ Symbol("näkyvyysraja");
function Rf(a, r) {
  try {
    return a.getItem(r);
  } catch {
    return;
  }
}
function Wp(a, r, s, u, c, d, p, m) {
  const g = Rf(u, s), k = a.confirmed;
  let { kept: j, known: w, ambiguous: _ } = a, M, L;
  if (k) {
    if (M = k.raw, L = k.revision, g !== void 0) {
      const W = Qa(a, k.raw, g, m.versions);
      qa(W.kind) && (j = Vs(j, g, W.digest, W.kind, k.revision));
    }
    w = ef(
      w,
      { revision: k.revision, digest: k.digest ?? On(k.raw) },
      k.predecessor ? { revision: 0, digest: k.predecessor } : void 0
    );
  } else {
    if (g === void 0) throw pn();
    const W = Mf(a, g, p);
    if (W.wait) return Cf;
    if ({ raw: M, floor: L, ambiguous: _ } = W, W.authoritative) {
      const te = Qa(a, M, g, m.versions, W.predecessor);
      qa(te.kind) && (j = Vs(j, g, te.digest, te.kind, L));
    }
  }
  const C = M === null ? null : k?.digest ?? On(M);
  !k && C && (w = ef(w, { revision: Rr(M).revision ?? 0, digest: C }));
  const P = no(M, m.versions);
  if (m.replace !== void 0 ? m.replace !== C : P === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const D = Math.max(L, Rr(M).revision ?? 0, _?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(D)) throw pn();
  const B = c(M, D, d);
  if (B === void 0) {
    const W = tr(k ? { ...a, kept: j, known: a.known } : { ...a, intent: _ && a.intent ? void 0 : a.intent, ambiguous: _, kept: j });
    return JSON.stringify(W) !== JSON.stringify(tr(a)) && r.put(W, s), { raw: M };
  }
  if (!Us({ revision: D, id: d }, Rr(B))) throw pn();
  return M !== null && (P === "tuntematon" || P === "rikkinainen") && (j = Vs(j, M, C, P, L)), m.forget && (j = void 0, _ = void 0), r.put(tr({
    confirmed: { revision: D, id: d, raw: B, predecessor: C, mirrored: !1, digest: On(B) },
    known: w,
    kept: j,
    ambiguous: _
  }), s), { raw: B };
}
const Lf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function bp(a, r, s, u, c, d) {
  const p = a.confirmed, m = Rf(u, s);
  if (!p) {
    if (m === void 0) throw pn();
    const w = Mf(a, m, d), M = no(w.raw, c.versions) === "tuntematon" && w.raw !== null ? { digest: On(w.raw), where: "tallenne" } : void 0;
    return Pr(
      { ...a, ambiguous: w.wait ? a.ambiguous : w.ambiguous },
      w.raw === m ? "ajantasainen" : "odottaa",
      w.raw,
      M
    );
  }
  if (m === void 0) return Pr(a, "lukuvirhe", p.raw);
  const g = Qa(a, p.raw, m, c.versions), k = c.forget && (g.kind === "eriava" || g.kind === "rikkinainen");
  if (qa(g.kind) && !k && !a.kept?.some((w) => w.digest === g.digest))
    return r.put(tr({ ...a, kept: Vs(a.kept, m, g.digest, g.kind, p.revision) }), s), Lf;
  if (g.kind === "tuntematon" && c.replace !== g.digest)
    return Pr(a, "tuntematon", p.raw, { digest: g.digest, where: "peili" });
  if (g.kind !== "ajantasainen")
    try {
      u.setItem(s, p.raw);
    } catch {
      return Pr(a, "odottaa", p.raw);
    }
  const j = p.mirrored ? a : { ...a, confirmed: { ...p, mirrored: !0 } };
  return j !== a && r.put(tr(j), s), Pr(j, "ajantasainen", p.raw);
}
async function Ys(a, r, s, u, c = {}) {
  const d = Date.now();
  for (let p = 0; p < 3; p++) {
    const m = await qs(a, r, u, (g, k) => bp(g, k, r, s, c, d));
    if (m !== Lf) return m;
  }
  throw pn();
}
const Kp = (a) => new Promise((r) => setTimeout(r, a));
function tf(a, r, s, u = {}) {
  return _i(a, async () => {
    const c = await Ni();
    return Ys(c, a, r, Date.now() + nr, { versions: u.versions });
  }, s);
}
function Ds(a, r, s, u, c = {}) {
  return _i(a, async () => {
    const d = await Ni(), p = Date.now();
    let m = p + nr;
    const g = crypto.randomUUID();
    let k;
    for (; !k; ) {
      const j = await qs(
        d,
        a,
        m,
        (w, _) => Wp(w, _, a, r, s, g, p, c)
      );
      j !== Cf ? k = j : (m = Math.max(m, p + Pf + nr), await Kp(25));
    }
    try {
      return await Ys(d, a, r, Math.max(m, Date.now() + 500), c);
    } catch {
      return { ...Pr({}, "odottaa", k.raw), unread: !0 };
    }
  }, u);
}
function Gp(a, r) {
  return _i(a, async () => {
    const s = await Ni();
    return qs(s, a, Date.now() + nr, (u) => ({ copies: u.kept ?? [], ambiguous: u.ambiguous }));
  }, r);
}
function Qp(a, r, s, u = {}) {
  return _i(a, async () => {
    const c = await Ni(), d = Date.now() + nr;
    return await qs(c, a, d, (p, m) => {
      (p.kept || p.ambiguous) && m.put(tr({ ...p, kept: void 0, ambiguous: void 0 }), a);
    }), Ys(c, a, r, d, { versions: u.versions });
  }, s);
}
function qp(a, r, s, u, c = {}) {
  return _i(a, async () => {
    const d = await Ni();
    return Ys(d, a, r, Date.now() + nr, { versions: c.versions, replace: s });
  }, u);
}
async function _i(a, r, s) {
  if (!s) return r();
  const u = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((p, m) => {
      d = setTimeout(() => {
        m(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, Bp), s.request(a, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return c = !0, clearTimeout(d), r().then(p, m);
      }).catch(m);
    });
  } catch (p) {
    if (clearTimeout(d), c || u.signal.aborted) throw p;
    return r();
  }
}
const Yp = 4e3, nf = 12, Xp = 1500;
function Jp(a, r) {
  const s = a.left + a.stickyLeft, u = a.right;
  let c = 0;
  if (r.left < s ? c = r.left - s - nf : r.right > u && (c = r.right - u + nf), c === 0) return null;
  const d = Math.max(0, Math.min(a.maxScroll, a.scrollLeft + c));
  return Math.abs(d - a.scrollLeft) < 1 ? null : d;
}
function Zp(a, r) {
  return r.right <= a.left + a.stickyLeft || r.left >= a.right;
}
function em(a, r, s, { stickySelector: u, enabled: c = !0, playback: d } = {}) {
  const p = ee.useRef(0), m = ee.useRef(!1), g = ee.useRef(""), k = ee.useRef(0), j = ee.useRef(d);
  ee.useEffect(() => {
    const w = a.current;
    if (!w || !c) return;
    const _ = () => {
      p.current = Date.now() + Yp;
    }, M = () => {
      m.current = !0, _();
    }, L = () => {
      m.current && (m.current = !1, _());
    }, C = (P) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(P.key) && _();
    };
    return w.addEventListener("pointerdown", M, { passive: !0 }), w.addEventListener("touchstart", M, { passive: !0 }), w.addEventListener("wheel", _, { passive: !0 }), w.addEventListener("keydown", C), window.addEventListener("pointerup", L, { passive: !0 }), window.addEventListener("pointercancel", L, { passive: !0 }), window.addEventListener("touchend", L, { passive: !0 }), window.addEventListener("touchcancel", L, { passive: !0 }), () => {
      w.removeEventListener("pointerdown", M), w.removeEventListener("touchstart", M), w.removeEventListener("wheel", _), w.removeEventListener("keydown", C), window.removeEventListener("pointerup", L), window.removeEventListener("pointercancel", L), window.removeEventListener("touchend", L), window.removeEventListener("touchcancel", L);
    };
  }, [a, c]), ee.useLayoutEffect(() => {
    const w = d !== void 0 && !!d && d !== j.current;
    j.current = d, w && !m.current && (p.current = 0);
  }, [d]), ee.useLayoutEffect(() => {
    d === void 0 && g.current === "" && s !== "" && Date.now() - k.current > Xp && !m.current && (p.current = 0), g.current !== "" && s === "" && (k.current = Date.now()), g.current = s;
    const w = a.current;
    if (!w || !c || !s || m.current || Date.now() < p.current) return;
    const _ = w.querySelector(r);
    if (!_ || u && _.closest(u)) return;
    const M = w.getBoundingClientRect(), L = _.getBoundingClientRect(), C = u ? w.querySelector(u) : null, P = C && getComputedStyle(C).position === "sticky" ? C.getBoundingClientRect().width : 0, D = {
      left: M.left,
      right: M.left + w.clientWidth,
      scrollLeft: w.scrollLeft,
      maxScroll: w.scrollWidth - w.clientWidth,
      stickyLeft: P
    }, B = Jp(D, L);
    if (B === null) return;
    const te = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Zp(D, L);
    typeof w.scrollTo == "function" ? w.scrollTo({ left: B, behavior: te ? "auto" : "smooth" }) : w.scrollLeft = B;
  }, [a, r, s, u, c, d]);
}
const tm = new Set(Cr.neckStyle.markers), nm = Cr.STRING_NAMES;
function rf({ string: a }) {
  return /* @__PURE__ */ f.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ f.jsxs("span", { children: [
      a + 1,
      " · ",
      /* @__PURE__ */ f.jsx("strong", { children: nm[a] })
    ] }),
    a === 0 ? /* @__PURE__ */ f.jsx("small", { children: "ohuin" }) : a === 5 ? /* @__PURE__ */ f.jsx("small", { children: "paksuin" }) : null
  ] });
}
const rm = (a) => ({ "--string-thickness": 1.25 + a * 0.45 + "px" }), im = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function sm({ min: a, max: r }) {
  return /* @__PURE__ */ f.jsx("thead", { children: /* @__PURE__ */ f.jsxs("tr", { children: [
    /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: r - a + 1 }, (s, u) => {
      const c = a + u;
      return /* @__PURE__ */ f.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ f.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : tm.has(c) ? /* @__PURE__ */ f.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function lm({ area: a, marks: r = [], mutedStrings: s = [], disabled: u = !1, onAnswer: c, caption: d = "Otelauta", follow: p = "hints", playback: m }) {
  const { strings: g, min: k, max: j } = a, w = Math.max(1, k), _ = Math.max(0, j - w + 1), M = ee.useMemo(() => {
    if (!_) return "";
    const b = 46, le = Cr.neckStyle.rail + (w - 1) * b, we = Cr.neckSurface({ count: j, cell: b, row: b, firstY: b / 2 }), Pe = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${le} 0 ${_ * b} ${6 * b}" preserveAspectRatio="none">${we}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(Pe)}")`;
  }, [w, _, j]), L = { "--cols": _, "--neck-surface": M }, [C, P] = ee.useState({ string: Math.min(...g), fret: k }), D = ee.useRef(null), B = new Map(r.map((b) => [yi(b), b])), W = r.map((b) => `${yi(b)}${b.kind}`).join(",");
  ee.useEffect(() => {
    if (p !== "hints") return;
    const b = D.current, le = b?.querySelector(".target, .anchor");
    b && le && !le.matches("th.open-fret") && (b.scrollLeft += le.getBoundingClientRect().left - b.getBoundingClientRect().left - b.clientWidth / 2 + le.clientWidth / 2);
  }, [W, p]), ee.useEffect(() => {
    p === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [p, k, j]);
  const te = r.find((b) => b.kind === "playing");
  em(D, ".playing", te ? yi(te) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: m });
  const [fe, Ee] = ee.useState({ left: !1, right: !1 });
  ee.useEffect(() => {
    const b = D.current;
    if (!b) return;
    const le = () => {
      const Pe = b.scrollLeft > 2, Be = b.scrollLeft + b.clientWidth < b.scrollWidth - 2;
      Ee(($e) => $e.left === Pe && $e.right === Be ? $e : { left: Pe, right: Be });
    };
    le(), b.addEventListener("scroll", le, { passive: !0 });
    const we = typeof ResizeObserver > "u" ? null : new ResizeObserver(le);
    return we?.observe(b), () => {
      b.removeEventListener("scroll", le), we?.disconnect();
    };
  }, [W, k, j]);
  const de = g.includes(C.string) && C.fret >= k && C.fret <= j ? C : { string: Math.min(...g), fret: k };
  return /* @__PURE__ */ f.jsxs("div", { className: "fret-wrap" + (fe.left ? " more-left" : "") + (fe.right ? " more-right" : ""), children: [
    (fe.left || fe.right) && /* @__PURE__ */ f.jsxs("p", { className: "fret-scroll-hint", children: [
      fe.left && /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      fe.left && fe.right ? "molemmilla puolilla" : fe.right ? "oikealla" : "vasemmalla",
      fe.right && /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ f.jsx("div", { ref: D, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ f.jsxs("table", { className: "practice-board note-board", style: L, children: [
      /* @__PURE__ */ f.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ f.jsx(sm, { min: w, max: j }),
      /* @__PURE__ */ f.jsx("tbody", { children: Cr.OPEN_PITCHES.map((b, le) => /* @__PURE__ */ f.jsxs("tr", { className: g.includes(le) ? "" : "unused", style: rm(le), children: [
        k > 0 && /* @__PURE__ */ f.jsxs("th", { scope: "row", "aria-label": `${le + 1}. kieli: ${bs[le]}${s.includes(le) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ f.jsx(rf, { string: le }),
          s.includes(le) && /* @__PURE__ */ f.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        ap([le], k, j).map((we) => {
          const Pe = B.get(yi(we)), Be = `${bs[le]}-kieli, ${sp(we.fret)}`, $e = we.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ f.jsx($e, { scope: we.fret === 0 ? "row" : void 0, className: `${we.fret === 0 ? "open-fret " : ""}${Pe ? Pe.kind === "answer" ? "target" : Pe.kind : ""}`, children: /* @__PURE__ */ f.jsxs(
            "button",
            {
              type: "button",
              "data-string": le,
              "data-fret": we.fret,
              tabIndex: de.string === le && de.fret === we.fret ? 0 : -1,
              onFocus: () => P(we),
              onKeyDown: (Ae) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(Ae.key)) return;
                Ae.preventDefault();
                const We = [...g].sort((J, U) => J - U), Ue = We.indexOf(le), Te = Ae.key === "ArrowUp" ? We[Math.max(0, Ue - 1)] : Ae.key === "ArrowDown" ? We[Math.min(We.length - 1, Ue + 1)] : le, $ = Ae.key === "Home" ? k : Ae.key === "End" ? j : Math.max(k, Math.min(j, we.fret + (Ae.key === "ArrowRight" ? 1 : Ae.key === "ArrowLeft" ? -1 : 0)));
                Ae.currentTarget.closest("table")?.querySelector(`button[data-string="${Te}"][data-fret="${$}"]`)?.focus();
              },
              disabled: u || !g.includes(le),
              "aria-label": Be + (Pe ? `, ${im[Pe.kind]}${Pe.label ? " " + Pe.label : ""}` : ""),
              onClick: () => c?.(we),
              children: [
                we.fret === 0 && /* @__PURE__ */ f.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ f.jsx(rf, { string: le }),
                  s.includes(le) && " ×"
                ] }),
                Pe ? /* @__PURE__ */ f.jsx("span", { className: "dot", children: Pe.label || "●" }) : null
              ]
            }
          ) }, we.fret);
        })
      ] }, le)) })
    ] }) })
  ] });
}
const Lr = {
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
}, am = "kitaraharjoittelija.html?polku=otelauta";
function om(a) {
  const r = new URLSearchParams(a).get("tila");
  return r === "harjoitus" || r === "peli" ? r : null;
}
function Xs(a) {
  const r = typeof location > "u" ? void 0 : location, s = new URLSearchParams(), u = new URLSearchParams(r?.search).get("aihe");
  a && s.set("tila", a), u && s.set("aihe", u);
  const c = s.toString(), d = r?.pathname.split("/").pop() || "riffikaiku.html", p = a ? "" : "./" + d;
  return c ? p + "?" + c : p;
}
const um = (a) => `${a ? Lr[a].title + " · " : ""}Riffikaiku (beta) – Musiikin kartta`, cm = { strings: Sf, min: Lp, max: Ap, fixed: "" };
function Ti({ mode: a }) {
  return /* @__PURE__ */ f.jsxs("nav", { className: "riff-crumbs", "aria-label": "Sijainti", children: [
    /* @__PURE__ */ f.jsxs("a", { className: "riff-back", href: am, children: [
      /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "←" }),
      " Takaisin harjoitusvalikkoon"
    ] }),
    a && /* @__PURE__ */ f.jsxs("ol", { children: [
      /* @__PURE__ */ f.jsx("li", { children: /* @__PURE__ */ f.jsx("a", { href: Xs(null), children: "Riffikaiku" }) }),
      /* @__PURE__ */ f.jsx("li", { "aria-current": "page", children: Lr[a].tag })
    ] })
  ] });
}
function Ir({ mode: a }) {
  return /* @__PURE__ */ f.jsx("p", { className: `riff-mode-tag ${a}`, "data-testid": "mode-tag", children: Lr[a].title });
}
function Af({ slots: a, label: r }) {
  return /* @__PURE__ */ f.jsx("ol", { className: "riff-slots", "aria-label": r, "data-testid": "slots", children: a.map((s, u) => /* @__PURE__ */ f.jsxs("li", { className: s.cls, "data-mark": s.mark, "aria-label": s.label, children: [
    /* @__PURE__ */ f.jsx("span", { className: "slot-note", "aria-hidden": "true", children: s.content }),
    s.symbol && /* @__PURE__ */ f.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: s.symbol })
  ] }, u)) });
}
function Ya(a, r, s = () => !0, u = (c) => String(c + 1)) {
  const c = /* @__PURE__ */ new Map();
  return a.spots.forEach((d, p) => {
    if (!s(p)) return;
    const m = { ...d, midi: a.midi[p] }, g = yi(m), k = c.get(g);
    c.set(g, { ...m, kind: r === p ? "playing" : k?.kind ?? "answer", label: k ? `${k.label}·${u(p)}` : u(p) });
  }), [...c.values()];
}
const fm = ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"];
function If({ focus: a, marks: r, disabled: s, onAnswer: u, caption: c }) {
  const d = a.length < Sf.length;
  return /* @__PURE__ */ f.jsxs("div", { className: `riff-board ${d ? "has-focus" : ""} ${a.map((p) => `focus-s${p}`).join(" ")}`, "data-testid": "board", children: [
    d && /* @__PURE__ */ f.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
      /* @__PURE__ */ f.jsx("span", { className: "swatch", "aria-hidden": "true" }),
      " Harjoituskieli: ",
      a.map((p) => `${bs[p]}-kieli`).join(" ja "),
      a.length === 1 ? ` (${fm[a[0]]})` : ""
    ] }),
    /* @__PURE__ */ f.jsx(lm, { area: cm, marks: r, disabled: s, onAnswer: u, caption: c })
  ] });
}
const dm = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, sf = { pending: "", red: "✗", green: "✓", yellow: "↻" }, hm = {
  practice: { title: "Harjoittele", text: "Kuuntele riffi ja etsi sen sävelet otelaudalta omaan tahtiin. Mitään ei vielä arvioida." },
  take: { title: "Sinun vuorosi!", text: "Soita riffi muistista. Painalluksesi tarkistetaan." },
  success: { title: "Riffi läpäisty!", text: "" },
  retry: { title: "Riffi soitettu loppuun", text: "" }
};
function pm(a) {
  return a.riff.midi.map((r, s) => {
    const u = a.modelPlaying && a.playing === s;
    if (a.phase === "practice") {
      const g = a.notesShown;
      return {
        cls: `${g ? "shown" : "pending"}${u ? " model" : ""}`,
        mark: "pending",
        content: u ? "♪" : g ? ke(r) : "",
        label: `${s + 1}. sävel${g ? `: ${ke(r)}` : ""}${u ? ", soi nyt" : ""}`
      };
    }
    const c = a.marks[s] ?? "pending", d = (c === "pending" || c === "red") && s === a.index && a.phase === "take", p = c === "pending" && a.memory[s] != null, m = c === "green" || c === "yellow";
    return {
      cls: `${c}${d ? " current" : ""}${u ? " model" : ""}${p ? " memory" : ""}`,
      mark: c,
      content: m ? ke(r) : u ? "♪" : p ? ke(a.memory[s]) : sf[c] || (d ? "?" : ""),
      symbol: m ? sf[c] : void 0,
      label: `${s + 1}. sävel: ${dm[c]}${p ? `, muistivihje ${ke(a.memory[s])}` : ""}${d ? ", vuorossa" : ""}`
    };
  });
}
function mm({ game: a, s: r }) {
  return r.tutorial ? null : /* @__PURE__ */ f.jsx("ol", { className: "riff-run", "aria-label": `${r.level.name}: läpäisty ${r.passedInRun.length}/${r.level.riffs.length} riffiä`, "data-testid": "run-progress", children: r.level.riffs.map((s, u) => {
    const c = r.passedInRun.includes(s.id), d = a.record(s.id).star, p = s.id === r.riff.id;
    return /* @__PURE__ */ f.jsx(
      "li",
      {
        className: `${c ? "passed" : ""}${p ? " current" : ""}`,
        "aria-label": `Riffi ${u + 1}: ${s.title}${c ? ", läpäisty" : ""}${d ? ", tähti" : ""}${p ? ", nyt" : ""}`,
        children: /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: c ? d ? "★" : "✓" : u + 1 })
      },
      s.id
    );
  }) });
}
function vm({ s: a }) {
  const r = a.achievement;
  return !r || !(r.firstStar || r.newBest || r.flawless && r.firstPass) ? null : /* @__PURE__ */ f.jsxs("p", { className: "riff-achievement", "data-testid": "achievement", children: [
    r.firstStar ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "★ " }),
      "Tähti! Virheetön ilman vihjettä."
    ] }) : r.flawless && r.firstPass ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "✓ " }),
      "Ensimmäinen läpäisy!"
    ] }) : null,
    r.newBest && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      " Uusi ennätys: ",
      r.wrong === 0 ? "ei yhtään väärää säveltä" : r.wrong === 1 ? "vain yksi väärä sävel" : `vain ${r.wrong} väärää säveltä`,
      "."
    ] })
  ] });
}
function gm({ game: a, s: r, titleRef: s, onHome: u }) {
  const [c, d] = ee.useState(null), p = ee.useRef(), m = ee.useRef(null), g = ee.useRef(r.phase);
  ee.useEffect(() => () => clearTimeout(p.current), []), ee.useEffect(() => {
    g.current !== r.phase && m.current?.focus(), g.current = r.phase, d(null);
  }, [r.phase, r.riff.id]);
  function k(te) {
    const fe = a.tap(te.midi);
    fe && (clearTimeout(p.current), d((Ee) => ({ p: te, result: fe, n: (Ee?.n ?? 0) + 1 })), p.current = setTimeout(() => d(null), 600));
  }
  const j = r.riff.midi.length, w = hm[r.phase] ?? { title: "", text: "" }, _ = r.phase === "practice", M = r.phase === "take", L = r.phase === "success" || r.phase === "retry", C = _ && r.notesShown || M && r.hint, P = c ? [{
    ...c.p,
    kind: c.result === "right" ? "answer" : c.result === "wrong" ? "wrong" : "playing",
    label: c.result === "wrong" ? "✗" : ke(c.p.midi)
  }] : [], D = [...C ? Ya(r.riff, r.playing) : [], ...P], B = (te = !1) => /* @__PURE__ */ f.jsx("button", { type: "button", className: te ? "primary" : "", onClick: () => a.listen(), "aria-pressed": r.modelPlaying, "data-testid": "listen", children: r.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi" }), W = Tr[r.guidance];
  return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-phase": r.phase, "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ f.jsx(Ti, { mode: "peli" }),
    /* @__PURE__ */ f.jsxs("div", { className: `riff-panel riff-play stage-${r.phase}`, children: [
      /* @__PURE__ */ f.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ f.jsx(Ir, { mode: "peli" }),
        /* @__PURE__ */ f.jsx("h1", { id: "riff-title", ref: s, tabIndex: -1, "data-testid": "level-heading", children: r.tutorial ? `${De[0].name} · Opastus` : `${r.level.name} · Riffi ${r.riffNumber}/${r.level.riffs.length}` }),
        /* @__PURE__ */ f.jsx("p", { className: "riff-name", children: r.tutorial ? "Kaksi säveltä" : r.riff.title }),
        /* @__PURE__ */ f.jsx(mm, { game: a, s: r })
      ] }),
      /* @__PURE__ */ f.jsxs("ol", { className: "riff-flow", "aria-label": "Riffin vaiheet", children: [
        /* @__PURE__ */ f.jsx("li", { "aria-current": _ ? "step" : void 0, children: "Kuuntele ja harjoittele" }),
        /* @__PURE__ */ f.jsx("li", { "aria-current": M ? "step" : void 0, children: "Soita muistista" }),
        /* @__PURE__ */ f.jsx("li", { "aria-current": L ? "step" : void 0, children: "Tulos" })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ f.jsx("h2", { className: `riff-status ${M ? "turn" : r.phase === "success" ? "good" : ""}`, tabIndex: -1, ref: m, "data-testid": "riff-status", children: w.title }),
        w.text && /* @__PURE__ */ f.jsx("p", { className: "riff-stage-text", "data-testid": "stage-text", children: w.text }),
        !L && /* @__PURE__ */ f.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: r.level.instruction })
      ] }),
      /* @__PURE__ */ f.jsx(Af, { slots: pm(r), label: _ ? `Riffissä on ${j} säveltä` : `Ratkaistu ${r.index} / ${j} säveltä` }),
      !_ && /* @__PURE__ */ f.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        r.index,
        "/",
        j,
        M && r.memory.some((te) => te !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      L && /* @__PURE__ */ f.jsx(vm, { s: r }),
      r.feedback && !_ && /* @__PURE__ */ f.jsx("p", { className: `riff-feedback ${r.feedback.tone}`, role: "status", "data-testid": "feedback", children: r.feedback.text }),
      r.audioError && /* @__PURE__ */ f.jsx("p", { className: "riff-feedback bad", role: "alert", "data-testid": "audio-error", children: r.audioError }),
      _ && /* @__PURE__ */ f.jsxs("div", { className: "riff-actions riff-practice-actions", children: [
        B(),
        /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": r.notesShown, onClick: () => a.toggleNotes(), "data-testid": "toggle-notes", children: r.notesShown ? "Piilota sävelet" : "Näytä sävelet" })
      ] }),
      C && /* @__PURE__ */ f.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ f.jsxs("p", { children: [
          /* @__PURE__ */ f.jsx("strong", { children: "Sävelet:" }),
          " ",
          r.riff.midi.map(ke).join(" – ")
        ] }),
        /* @__PURE__ */ f.jsx("p", { children: r.riff.tip }),
        M && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Otossa pyydetty vihje kirjataan: riffi voi silti mennä läpi, mutta tähteä ei tule." })
      ] }),
      /* @__PURE__ */ f.jsx(
        If,
        {
          focus: r.level.strings,
          marks: D,
          disabled: !1,
          onAnswer: k,
          caption: M ? "Virtuaalikitara: soita riffi muistista – painallukset tarkistetaan" : "Virtuaalikitara: kokeile säveliä vapaasti (ei arvioida)"
        }
      ),
      _ && /* @__PURE__ */ f.jsxs("div", { className: "riff-go", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary riff-go-button", onClick: () => a.startTake(), "aria-describedby": "riff-go-text", children: "Nyt riffataan!" }),
        /* @__PURE__ */ f.jsx("p", { id: "riff-go-text", className: "riff-help", children: "Nyt soitat riffin muistista. Painalluksesi tarkistetaan." }),
        W.showNotes === !1 && !r.notesShown && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Tällä tasolla sävelet ovat piilossa, kunnes avaat ne. Harjoittelun apu ei vaikuta tähtiin." })
      ] }),
      M && /* @__PURE__ */ f.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": r.hint, onClick: () => a.toggleHint(), children: r.hint ? "Piilota vihje" : "Vihje" }),
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => a.practiceMore(), children: "Harjoittele vielä" })
      ] }),
      L && /* @__PURE__ */ f.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        r.phase === "success" && /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary", onClick: () => a.next(), children: r.tutorial ? `Aloita ${De[0].name}` : "Seuraava riffi" }),
        !(r.phase === "success" && r.tutorial) && /* @__PURE__ */ f.jsx("button", { type: "button", className: r.phase === "retry" ? "primary" : "", onClick: () => a.retry(), children: "Yritä uudelleen" }),
        !(r.phase === "success" && r.tutorial) && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => a.practiceMore(), children: "Harjoittele lisää" }),
        B()
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ f.jsx("button", { type: "button", onClick: u, children: "Lopeta peli" }) })
    ] })
  ] });
}
const ym = ["practice", "take", "success", "retry"], lf = (a) => `${De[a - 1]?.name ?? `Kotitreeni ${a}`} – ${De[a - 1]?.title ?? ""}`;
function km({ game: a, s: r, titleRef: s }) {
  const u = De.flatMap((w) => w.riffs).map((w) => a.record(w.id)), c = u.filter((w) => w.passed).length, d = u.filter((w) => w.star).length, p = De.find((w) => w.number === r.level.number) ?? De[0], m = !r.tutorial && r.passedInRun.length >= p.riffs.length, g = m ? De.find((w) => w.number === p.number + 1 && r.unlockedLevels.includes(w.number)) : void 0, k = r.tutorial ? "Aloita peli: lyhyt opastus" : g ? `Aloita: ${g.name} – ${g.title}` : m ? "Kaikki kotitreenit suoritettu – valitse uusinta" : `${c > 0 || r.passedInRun.length > 0 ? "Jatka" : "Aloita"}: ${p.name} · Riffi ${r.passedInRun.length + 1}/${p.riffs.length}`, j = () => g ? a.chooseLevel(g.number) : a.play();
  return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-phase": "home", "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ f.jsx(Ti, { mode: "peli" }),
    /* @__PURE__ */ f.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ f.jsx(Ir, { mode: "peli" }),
      /* @__PURE__ */ f.jsx("h1", { id: "riff-title", ref: s, tabIndex: -1, children: "Kuuntele ja toista" }),
      /* @__PURE__ */ f.jsx("p", { children: "Kuuntele riffi, harjoittele sen sävelet otelaudalla ja soita se sitten muistista. Riffi läpäistään, kun kaikki pallukat ovat vihreitä. Ei aikarajaa eikä elämiä – harjoitteluun pääsee aina takaisin." })
    ] }),
    /* @__PURE__ */ f.jsxs("dl", { className: "riff-score", "data-testid": "game-score", children: [
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("dt", { children: "Läpäistyt riffit" }),
        /* @__PURE__ */ f.jsxs("dd", { children: [
          c,
          "/",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("dt", { children: [
          "Tähdet ",
          /* @__PURE__ */ f.jsx("small", { children: "(ilman vihjettä)" })
        ] }),
        /* @__PURE__ */ f.jsxs("dd", { children: [
          /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "★ " }),
          d,
          "/",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("dt", { children: "Kotitreenit" }),
        /* @__PURE__ */ f.jsxs("dd", { children: [
          r.completedLevels.length,
          "/",
          De.length
        ] })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary riff-play-button", onClick: j, children: k }) }),
    /* @__PURE__ */ f.jsx("h2", { children: "Kotitreenit" }),
    /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu, kun edellisen kaikki kolme riffiä on läpäisty." }),
    /* @__PURE__ */ f.jsx("ol", { className: "riff-levels", "data-testid": "levels", children: De.map((w) => {
      const _ = r.completedLevels.includes(w.number), M = r.unlockedLevels.includes(w.number), L = r.level.number === w.number && !r.tutorial && !m;
      return /* @__PURE__ */ f.jsxs("li", { className: _ ? "done" : M ? "open" : "locked", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("strong", { children: [
            w.name,
            " – ",
            w.title
          ] }),
          /* @__PURE__ */ f.jsx("span", { children: _ ? "suoritettu" : L ? "kesken" : M ? "avattu" : "lukittu – läpäise ensin edellinen kotitreeni" }),
          /* @__PURE__ */ f.jsx("span", { className: "riff-level-riffs", children: w.riffs.map((C) => {
            const P = a.record(C.id);
            return /* @__PURE__ */ f.jsxs("span", { className: P.star ? "star" : P.passed ? "passed" : "", children: [
              /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: P.star ? "★" : P.passed ? "✓" : "○" }),
              " ",
              C.title,
              /* @__PURE__ */ f.jsx("span", { className: "sr-only", children: P.star ? ", läpäisty ilman vihjettä" : P.passed ? ", läpäisty" : ", ei vielä läpäisty" })
            ] }, C.id);
          }) })
        ] }),
        M && /* @__PURE__ */ f.jsx("button", { type: "button", className: L ? "primary" : "", onClick: () => a.chooseLevel(w.number, _ && !L), children: L ? "Jatka" : _ ? "Pelaa uudelleen" : "Aloita" })
      ] }, w.number);
    }) }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", children: [
      "Muiden kielten kotitreenit tulevat myöhemmin. Haluatko soittaa oikealla kitaralla? ",
      /* @__PURE__ */ f.jsx("a", { href: Xs("harjoitus"), children: "Riffiharjoitus – oikea kitara" }),
      "."
    ] })
  ] });
}
function wm({ game: a }) {
  const r = ee.useSyncExternalStore(a.subscribe, a.getState), s = ym.includes(r.phase) ? "play" : r.phase, u = ee.useRef(null), c = ee.useRef(null), d = ee.useRef(s);
  ee.useEffect(() => {
    d.current !== s && (s === "level-complete" ? c.current?.focus() : u.current?.focus()), d.current = s;
  }, [s]);
  const p = ee.useRef(r.riff.id);
  if (ee.useEffect(() => {
    p.current !== r.riff.id && s === "play" && u.current?.focus(), p.current = r.riff.id;
  }, [r.riff.id, s]), ee.useEffect(() => {
    const g = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, k = () => a.dispose();
    return document.addEventListener("visibilitychange", g), window.addEventListener("pagehide", k), () => {
      document.removeEventListener("visibilitychange", g), window.removeEventListener("pagehide", k);
    };
  }, [a]), r.phase === "home") return /* @__PURE__ */ f.jsx(km, { game: a, s: r, titleRef: u });
  const m = () => a.home();
  if (r.phase === "level-complete") {
    const g = r.level.riffs.filter((k) => a.record(k.id).star).length;
    return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-phase": r.phase, "data-mode": "peli", "aria-labelledby": "riff-cleared-title", children: [
      /* @__PURE__ */ f.jsx(Ti, { mode: "peli" }),
      /* @__PURE__ */ f.jsx(Ir, { mode: "peli" }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
        /* @__PURE__ */ f.jsx("p", { className: "riff-cleared-badge", "aria-hidden": "true", children: "★".repeat(g) + "☆".repeat(r.level.riffs.length - g) }),
        /* @__PURE__ */ f.jsx("h2", { id: "riff-cleared-title", tabIndex: -1, ref: c, children: "Onneksi olkoon!" }),
        /* @__PURE__ */ f.jsxs("p", { className: "riff-cleared-big", children: [
          lf(r.level.number),
          " suoritettu!"
        ] }),
        /* @__PURE__ */ f.jsxs("p", { children: [
          "Läpäisit kaikki kolme riffiä virheettömästi. Tähtiä ",
          g,
          "/",
          r.level.riffs.length,
          g < r.level.riffs.length ? " – tähden saa, kun riffi menee virheettä ilman otossa pyydettyä vihjettä." : " – kaikki ilman vihjettä!"
        ] }),
        r.level.number < De.length ? /* @__PURE__ */ f.jsxs("p", { children: [
          "Seuraava kotitreeni on auki: ",
          lf(r.level.number + 1),
          "."
        ] }) : /* @__PURE__ */ f.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
        /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
          r.level.number < De.length && /* @__PURE__ */ f.jsxs("button", { type: "button", className: "primary", onClick: () => a.continueLevel(), children: [
            "Jatka: ",
            De[r.level.number].name
          ] }),
          /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => a.repeatLevel(), children: "Pelaa uudelleen" }),
          /* @__PURE__ */ f.jsx("button", { type: "button", onClick: m, children: "Pelin valikko" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ f.jsx(gm, { game: a, s: r, titleRef: u, onHome: m });
}
const Of = 440, Xa = (a) => Of * 2 ** ((a - 69) / 12), Gs = (a, r) => 1200 * Math.log2(a / r), Hs = 5, xm = 100, Qs = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], Sm = (a) => {
  const r = [...a].sort((u, c) => u - c), s = r.length >> 1;
  return r.length % 2 ? r[s] : (r[s - 1] + r[s]) / 2;
}, jm = (a) => Qs.reduce((r, s) => Math.abs(Gs(a, Xa(s.midi))) < Math.abs(Gs(a, Xa(r.midi))) ? s : r);
class Em {
  constructor(r = 160, s = 5, u = 25, c = 0.35) {
    this.windowMs = r, this.minSamples = s, this.maxSpreadCents = u, this.smoothing = c;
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
  setTarget(r) {
    this.target = r === null ? null : Qs.find((s) => s.midi === r) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(r, s) {
    const u = (r.status === "pitch" || r.status === "off-pitch") && r.frequency !== void 0 && r.frequency > 0;
    u && (this.samples.push({ at: s, frequency: r.frequency }), this.lastAt = s), this.samples = this.samples.filter((M) => s - M.at <= this.windowMs), !u && s - this.lastAt > this.windowMs && (this.smoothed = null);
    const c = this.target ?? Qs[0];
    if (!this.samples.length)
      return { status: r.status === "silent" ? "no-signal" : "unreliable", target: c, auto: !this.target };
    const d = Sm(this.samples.map((M) => M.frequency)), p = Gs(Math.max(...this.samples.map((M) => M.frequency)), Math.min(...this.samples.map((M) => M.frequency))), m = this.samples[this.samples.length - 1].at - this.samples[0].at, g = this.target ?? jm(d), k = Math.round(69 + 12 * Math.log2(d / Of));
    if (this.samples.length < this.minSamples || m < 100 || p > this.maxSpreadCents)
      return { status: "unreliable", target: g, auto: !this.target, frequency: d, heardMidi: k };
    const j = Gs(d, Xa(g.midi));
    if (Math.abs(j) > xm)
      return this.smoothed = null, { status: "far", target: g, auto: !this.target, frequency: d, cents: j, heardMidi: k };
    this.smoothed = this.smoothed === null ? j : this.smoothed + this.smoothing * (j - this.smoothed);
    const w = this.smoothed;
    return { status: Math.abs(w) <= Hs ? "in-tune" : w < 0 ? "flat" : "sharp", target: g, auto: !this.target, frequency: d, cents: w, heardMidi: k };
  }
}
const Nm = 1e3, _m = 80;
class Tm {
  constructor(r, s, u = () => performance.now()) {
    this.audio = r, this.store = s, this.clock = u, this.state = {
      status: "off",
      error: "",
      closed: null,
      device: s.data.device,
      devices: [],
      micInfo: null,
      minRms: er.minRms,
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
  settler = new Fp();
  settleTimer;
  tunerEngine = new Em();
  lastView = -1 / 0;
  routed = { count: 0, last: null };
  /** Harjoitus asettaa: käyttikö se näppäilyn. */
  onPluck = () => !1;
  /** Harjoitus asettaa: jokainen analyysikehys (epävarman tunnistuksen ja toistuvan sävelen ohjeet). */
  onFrame = () => {
  };
  subscribe = (r) => (this.listeners.add(r), () => {
    this.listeners.delete(r);
  });
  getState = () => this.state;
  get isOn() {
    return this.open && this.state.status === "on";
  }
  /** Voiko harjoitus juuri nyt arvioida näppäilyjä. */
  get listening() {
    return this.isOn && !this.state.calibrating && this.state.muted === null;
  }
  set(r) {
    this.state = { ...this.state, ...r }, this.listeners.forEach((s) => s());
  }
  /**
   * Avaa mikrofonin (lupa pyydetään tästä kutsusta, eli vain käyttäjän valinnasta) ja mittaa taustakohinan.
   * Palauttaa true, kun mikrofoni on auki.
   */
  async start() {
    this.closeStream(), this.cancelSettle();
    const r = ++this.session;
    this.set({ status: "permission", error: "", closed: null, heard: null, muted: null, notice: null });
    const s = {
      onFrame: (u, c) => {
        r === this.session && this.frame(u, c);
      },
      onStable: (u) => {
        r === this.session && this.stable(u);
      },
      onEnded: () => {
        r === this.session && this.stop("mic-lost");
      }
    };
    try {
      const u = await this.audio.openMic(s, this.state.device);
      return r !== this.session || !u ? !1 : (this.open = !0, this.set({ status: "on", micInfo: u, check: "waiting", tuner: null }), this.tunerEngine.reset(), this.startCalibration(), this.refreshDevices(), !0);
    } catch (u) {
      return r !== this.session || (this.open = !1, this.set({ status: "error", error: Np(u), micInfo: null })), !1;
    }
  }
  /** Sulkee mikrofonin. Syy näytetään käyttäjälle (taustavälilehti, irrotettu laite). */
  stop(r = "user") {
    const s = this.open || this.state.status === "permission";
    this.session++, this.closeStream(), this.cancelSettle(), this.calibration = null, this.set({
      status: "off",
      error: "",
      closed: s ? r : this.state.closed,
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
  setDevice(r) {
    this.store.setDevice(r), this.set({ device: r }), (this.open || this.state.status === "permission") && this.start();
  }
  /** Mihin näkymään mikrofoni on kytketty. Viritin ja diagnostiikka eivät koskaan anna vastauksia. */
  setView(r) {
    r !== this.state.view && (r === "tuner" && (this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget)), this.open && this.audio.rearm(), this.set({ view: r, tuner: null, ...r === "check" && this.state.check === "waiting" && !this.state.calibrating ? { notice: af() } : {} }));
  }
  setTunerTarget(r) {
    this.tunerEngine.setTarget(r), this.set({ tunerTarget: r });
  }
  /** Taustakohinan mittaus: äänikynnys mitatun kohinan mukaan (sama menetelmä kuin Kitaraharjoittelijassa). */
  calibrate() {
    this.isOn && this.startCalibration();
  }
  startCalibration() {
    this.calibration = { start: this.clock(), samples: [] }, this.set({ calibrating: !0, notice: { tone: "info", text: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" } });
  }
  finishCalibration(r) {
    this.calibration = null;
    const s = Tp(r), u = s.loud ? er.minRms : s.threshold;
    this.audio.setMinRms(u), this.audio.rearm(), this.set({ calibrating: !1, minRms: u, noise: s, notice: s.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : this.state.view === "check" && this.state.check === "waiting" ? af() : null });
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
    const r = this.session;
    this.settleTimer = setTimeout(() => {
      r === this.session && this.state.muted === "settling" && this.endSettle();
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
  frame(r, s) {
    const u = this.clock(), c = { status: r.status, midi: r.status === "pitch" || r.status === "off-pitch" ? r.midi : void 0 }, d = this.state.heard;
    (!d || d.status !== c.status || d.midi !== c.midi) && this.set({ heard: c }), this.calibration && (this.calibration.samples.push(r.rms), u - this.calibration.start >= Nm && this.finishCalibration(this.calibration.samples)), this.state.muted === "settling" && this.settler.feed(r.status === "silent", u) !== "settling" && this.endSettle();
    const p = this.state.view, m = p === "tuner" ? this.tunerEngine.feed(r, u) : null, g = p === "diagnostics" || p === "check";
    (m || g) && u - this.lastView >= _m && (this.lastView = u, this.set({ ...m ? { tuner: m } : {}, ...g ? { diag: { frame: r, pluck: s, minRms: this.state.minRms, routed: this.routed } } : {} })), p === "practice" && this.listening && this.onFrame(r, s, u);
  }
  route(r, s) {
    this.routed = { count: this.routed.count + 1, last: { midi: r.midi, at: r.timestamp, route: s } }, this.state.diag && this.set({ diag: { ...this.state.diag, routed: this.routed } });
  }
  stable(r) {
    if (this.state.calibrating || this.state.muted !== null) {
      this.route(r, "not-routed");
      return;
    }
    if (this.state.view === "check") {
      this.route(r, "check");
      const s = r.midi === Ks;
      this.set({ check: s ? "ok" : "other", notice: s ? { tone: "good", text: `Kuulin ${ke(r.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${ke(r.midi)}. Mikrofoni toimii, mutta testisävel on ${ke(Ks)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (this.state.view !== "practice") {
      this.route(r, "not-routed");
      return;
    }
    this.route(r, this.onPluck(r) ? "practice" : "not-routed");
  }
}
const af = () => ({ tone: "info", text: `Soita vapaa B-kieli (${ke(Ks)}) ja anna sen soida hetki.` }), Pm = 450, Mm = 700;
class Cm {
  constructor(r, s, u) {
    this.audio = r, this.mic = s, this.store = u;
    const c = De[0].riffs[0];
    this.checker = new Ka(c.midi, this.round, "mic"), this.state = {
      view: "home",
      level: De[0],
      riff: c,
      riffNumber: 1,
      step: "listen",
      panel: null,
      modelPlaying: !1,
      playing: null,
      modelError: "",
      ...this.freshAttempt(c),
      progress: this.progressCopy()
    }, s.onPluck = (d) => this.pluck(d), s.onFrame = (d, p, m) => this.frame(d, p, m);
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
  subscribe = (r) => (this.listeners.add(r), () => {
    this.listeners.delete(r);
  });
  getState = () => this.state;
  refreshProgress = () => {
    this.set({ progress: this.progressCopy() });
  };
  set(r) {
    this.state = { ...this.state, ...r }, this.listeners.forEach((s) => s());
  }
  progressCopy() {
    const r = this.store.data.practice;
    return { marked: { ...r.marked }, heard: { ...r.heard }, last: r.last && { ...r.last } };
  }
  /** Vanhan mikrofonipelin läpäistyt riffit: näytetään erikseen, ei harjoituskuittauksina. */
  legacyMicPasses() {
    return Object.values(this.store.data.stats.mic).filter((r) => (r.passed ?? 0) > 0).length;
  }
  // ---- navigointi ----
  /** Harjoitusten valikko. Malli pysähtyy; mikrofoni saa jäädä auki. */
  home() {
    this.stopModel(), this.mic.setView("practice"), this.set({ view: "home", panel: null, progress: this.progressCopy() });
  }
  /** Avaa riffin. Uusi riffi aloittaa uuden muistista-kierroksen; saman riffin avaus säilyttää sen. */
  openRiff(r, s = "listen") {
    const u = Ef(r);
    if (!u) return;
    this.stopModel();
    const c = u.riff.id === this.state.riff.id;
    c || this.newAttempt(u.riff), this.store.setPracticeLast(u.riff.id, s), this.mic.setView("practice"), this.mic.rearm(), this.set({
      view: "riff",
      level: u.level,
      riff: u.riff,
      riffNumber: u.number,
      step: s,
      panel: null,
      modelError: "",
      ...c ? {} : this.freshAttempt(u.riff),
      progress: this.progressCopy()
    });
  }
  /** Jatka viimeksi harjoiteltua, tai aloita ensimmäisestä. */
  continueLast() {
    const r = this.store.data.practice.last;
    this.openRiff(r?.riff ?? bt[0].id, r?.step ?? "listen");
  }
  /** Siirry riffijärjestyksessä eteen- tai taaksepäin (kotitreenien yli). Ei vaadi läpäisyä. */
  moveRiff(r) {
    const s = bt.findIndex((u) => u.id === this.state.riff.id) + r;
    s >= 0 && s < bt.length && this.openRiff(bt[s].id, "listen");
  }
  /** Vaihe vaihtuu vapaasti. Muistista-kierroksen eteneminen ja kuitattu tila säilyvät. */
  setStep(r) {
    r !== this.state.step && (this.mic.rearm(), this.store.setPracticeLast(this.state.riff.id, r), this.unsure = null, this.set({ step: r, last: null, feedback: r === "recall" ? this.state.feedback : null }));
  }
  // ---- mikrofoni ja työkalut ----
  /** Avaa paneelin. Mikrofonin lupa pyydetään vasta tästä valinnasta. */
  openPanel(r) {
    this.stopModel(), this.set({ panel: r }), this.mic.setView(r === "mic" ? "check" : r), !this.mic.isOn && this.mic.getState().status !== "permission" && this.mic.start();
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
    const r = ++this.op;
    this.audio.stopModel(), this.mic.muteForOutput(), this.set({ modelPlaying: !0, playing: null, modelError: "" });
    try {
      const s = await this.audio.playModel(this.state.riff.midi, (u) => {
        r === this.op && this.set({ playing: u });
      });
      if (r !== this.op || !s) return;
    } catch (s) {
      if (r !== this.op) return;
      this.set({ modelError: wf(s) });
    }
    this.set({ modelPlaying: !1, playing: null }), this.mic.unmuteAfterOutput();
  }
  stopModel() {
    this.state.modelPlaying && (++this.op, this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null }), this.mic.unmuteAfterOutput());
  }
  /** Otelaudan painallus Kuuntele- ja Opettele-vaiheissa: soittaa sävelen. Ei koskaan arvioida. */
  tap(r) {
    return this.state.view !== "riff" || this.state.step === "recall" || this.state.modelPlaying ? !1 : (this.audio.pluck(r), !0);
  }
  // ---- Kokeile muistista ----
  /** Aloita alusta: uusi kierros samalla riffillä. */
  restartRecall() {
    this.newAttempt(this.state.riff), this.mic.rearm(), this.set({ ...this.freshAttempt(this.state.riff), feedback: { tone: "info", text: "Uusi kierros: soita riffi alusta." } });
  }
  /** Vihje pyynnöstä: seuraava odotettu sävel ja sen ehdotettu paikka. Ei rangaistusta. */
  showNextHint() {
    const r = this.state.index;
    if (this.state.step !== "recall" || this.state.complete) return;
    const s = this.state.riff.spots[r];
    this.set({ nextHint: !0, feedback: { tone: "hint", text: `Seuraava sävel (${r + 1}/${this.state.riff.midi.length}): ${ke(this.state.riff.midi[r])} – ${to(s)}.` } });
  }
  /** Ilman mikrofonia: näytä tai piilota riffin sävelet oman soiton tarkistamiseksi. */
  toggleReveal() {
    this.state.step === "recall" && this.set({ revealed: !this.state.revealed });
  }
  newAttempt(r) {
    this.checker = new Ka(r.midi, ++this.round, "mic"), this.unsure = null, this.repeatSince = null, this.repeatShown = -1;
  }
  freshAttempt(r) {
    return { found: r.midi.map(() => !1), index: 0, complete: !1, nextHint: !1, revealed: !1, last: null, feedback: null };
  }
  /** Itse kuittaus: riffi on harjoiteltu. Ei vaadi mikrofonia eikä virheetöntä soittoa. Voi perua. */
  toggleMarked() {
    const r = this.state.riff.id;
    this.store.setMarked(r, !(r in this.store.data.practice.marked)), this.set({ progress: this.progressCopy() });
  }
  /** Välilehti taustalle: malli pysähtyy ja mikrofoni suljetaan. Harjoituksen tila säilyy. */
  hidden() {
    (this.mic.isOn || this.mic.getState().status === "permission") && this.mic.stop("background"), this.stopModel();
  }
  dispose() {
    ++this.op, this.audio.stopModel(), this.mic.stop("user");
  }
  // ---- mikrofonin tapahtumat ----
  pluck(r) {
    const s = this.state;
    if (s.view !== "riff" || s.panel !== null || s.modelPlaying) return !1;
    if (this.unsure = null, s.step !== "recall" || s.complete)
      return this.set({ last: { midi: r.midi, verdict: "free" } }), !0;
    const u = this.checker.feed({ midi: r.midi, round: this.checker.round, input: "mic" }), c = s.riff.midi.length;
    if (u.type === "accepted") {
      const d = s.found.map((p, m) => p || m === u.index);
      return u.complete ? (this.store.addHeard(s.riff.id), this.set({
        found: d,
        index: u.index + 1,
        complete: !0,
        nextHint: !1,
        last: { midi: r.midi, verdict: "right" },
        progress: this.progressCopy(),
        feedback: { tone: "done", text: `Mikrofoni kuuli koko riffin oikeassa järjestyksessä: ${s.riff.midi.map(ke).join(" – ")}. Voit soittaa uudelleen, kuitata riffin harjoitelluksi tai siirtyä seuraavaan.` }
      })) : this.set({
        found: d,
        index: u.index + 1,
        nextHint: !1,
        last: { midi: r.midi, verdict: "right" },
        feedback: { tone: "good", text: `${ke(r.midi)} – oikea sävel oikeassa kohdassa (${u.index + 1}/${c}).` }
      }), !0;
    }
    return u.type === "wrong" ? (this.set({ last: { midi: r.midi, verdict: u.octave ? "octave" : "wrong" }, feedback: u.octave ? { tone: "near", text: `Kuulin ${ke(r.midi)}: sävelnimi on oikea, mutta korkeus on eri oktaavissa. Kokeile toista nauhaa tai kieltä. Mikrofoni voi myös kuulla ylä-äänen – jos soitit mielestäsi oikein, näppää uudelleen.` } : { tone: "info", text: `Kuulin ${ke(r.midi)}. Tähän kohtaan (${u.index + 1}/${c}) kuuluu toinen sävel. Kokeile uudelleen, kuuntele malli tai pyydä vihje.` } }), !0) : !1;
  }
  /**
   * Analyysikehykset: epävarma tunnistus ja toistuva sama sävel. Kumpikaan ei ole virhe; ne kertovat,
   * miksi soitto ei (vielä) tunnistunut.
   */
  frame(r, s, u) {
    const c = this.state;
    if (c.view !== "riff" || c.panel !== null || c.modelPlaying || c.step === "listen") return;
    const d = r.rms >= this.mic.getState().minRms;
    d && (r.status === "unclear" || r.status === "off-pitch") ? (this.unsure ??= { since: u, shown: !1 }, !this.unsure.shown && u - this.unsure.since >= Pm && (this.unsure.shown = !0, this.set({ feedback: { tone: "uncertain", text: r.status === "off-pitch" && r.midi !== void 0 ? `Epävarma tunnistus: lähin sävel on ${ke(r.midi)}, mutta vire on yli 35 senttiä sivussa. Tätä ei arvioida – tarkista viritys virittimellä.` : "Epävarma tunnistus: kuulen ääntä, mutta selvää säveltä ei löydy. Syynä voi olla useampi soiva kieli, taustamelu tai hiljainen soitto. Tätä ei lasketa virheeksi – soita yksi kieli kerrallaan ja anna sen soida hetki." } }))) : (!d || r.status === "pitch") && (this.unsure = null);
    const p = this.checker.next;
    if (!(c.step === "recall" && !c.complete && p !== null && s.reason === "waiting-new-pluck" && s.last?.midi === p && c.index > 0 && c.riff.midi[c.index - 1] === p)) {
      this.repeatSince = null;
      return;
    }
    this.repeatSince ??= u, this.repeatShown !== c.index && u - this.repeatSince >= Mm && (this.repeatShown = c.index, this.set({ feedback: { tone: "hint", text: "Sama sävel soi yhä. Toistuvaa säveltä varten vaimenna kieli hetkeksi kämmenellä tai sormella ja näppää sitten uudelleen." } }));
  }
}
const Ar = (a, r = 1) => a.toFixed(r).replace(".", ","), _r = (a) => {
  const r = Math.round(Bs(a));
  return `${r < 0 ? "−" : ""}${Math.abs(r)} dB`;
}, Ff = (a) => (a > 0 ? "+" : a < 0 ? "−" : "±") + Ar(Math.abs(a), 0);
function Rm({ s: a, mic: r }) {
  const s = a.devices.some((u) => u.id === a.device);
  return /* @__PURE__ */ f.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ f.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ f.jsxs("select", { id: "riff-device", value: s || !a.device ? a.device : "", onChange: (u) => r.setDevice(u.target.value), children: [
      /* @__PURE__ */ f.jsx("option", { value: "", children: "Järjestelmän oletus" }),
      a.devices.map((u) => /* @__PURE__ */ f.jsx("option", { value: u.id, children: u.label }, u.id))
    ] }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", "data-testid": "mic-device", children: [
      a.micInfo ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        "Käytössä: ",
        /* @__PURE__ */ f.jsx("strong", { children: a.micInfo.label || "nimetön äänitulo" }),
        " · ",
        a.micInfo.channels,
        " ",
        a.micInfo.channels === 1 ? "kanava" : "kanavaa",
        " · ",
        Ar(a.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      a.micInfo?.fallback && /* @__PURE__ */ f.jsx(f.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !a.devices.length && a.micInfo && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const Lm = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, of = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, uf = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, Am = { practice: "harjoitukseen", check: "mikrofonitestiin", "not-routed": "ei välitetty (ei kuunteluvuoroa)" };
function Im({ s: a }) {
  const r = a.diag;
  if (!r) return /* @__PURE__ */ f.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const s = r.frame, u = r.pluck, c = s.rms >= r.minRms, d = Math.max(0, Math.min(100, (Bs(s.rms) + 60) / 60 * 100)), p = Math.max(0, Math.min(100, (Bs(r.minRms) + 60) / 60 * 100)), m = (g, k, j, w) => /* @__PURE__ */ f.jsxs("li", { className: g ? "ok" : "no", "data-testid": `diag-${w}`, children: [
    /* @__PURE__ */ f.jsxs("strong", { children: [
      /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: g ? "●" : "○" }),
      " ",
      k
    ] }),
    /* @__PURE__ */ f.jsx("span", { children: j })
  ] });
  return /* @__PURE__ */ f.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Bs(s.rms)), children: [
      /* @__PURE__ */ f.jsx("span", { className: "fill", style: { width: d + "%" } }),
      /* @__PURE__ */ f.jsx("span", { className: "threshold", style: { left: p + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ f.jsxs("ol", { className: "riff-stages", children: [
      m(c, "1. Ääntä mikrofonista", /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        _r(s.rms),
        " (kynnys ",
        _r(r.minRms),
        ")",
        s.levels.length > 1 ? ` · kanavat ${s.levels.map(_r).join(" / ")}, analysoidaan kanavaa ${s.channel + 1}` : "",
        s.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      m(s.status === "pitch" || s.status === "off-pitch", "2. Sävelkorkeus", s.frequency ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        Ar(s.frequency),
        " Hz · ",
        s.midi !== void 0 ? `${ke(s.midi)} (MIDI ${s.midi})` : "–",
        " · ",
        s.cents !== void 0 ? `${Ff(s.cents)} snt` : "",
        " · selkeys ",
        Math.round((s.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        Lm[s.status],
        s.clarity ? ` Selkeys ${Math.round(s.clarity * 100)} %.` : ""
      ] }), "pitch"),
      m(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          ke(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? of[u.reason] : "–",
        "stable"
      ),
      m(u.armed, "4. Uusi näppäily", /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${uf[u.armedBy]}).` : u.reason ? of[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ f.jsx("strong", { children: ke(u.last.midi) }),
          " (",
          uf[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      m(r.routed.last?.route === "practice" || r.routed.last?.route === "check", "5. Välitetty harjoitukselle", r.routed.last ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        ke(r.routed.last.midi),
        " → ",
        Am[r.routed.last.route],
        " · yhteensä ",
        r.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      a.noise ? `${_r(a.noise.noise)} → äänikynnys ${_r(a.minRms)}` : `ei mitattu, oletuskynnys ${_r(a.minRms)}`,
      ". Diagnostiikka ei lähetä mitään harjoitukseen."
    ] })
  ] });
}
const Om = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function Fm({ s: a, mic: r }) {
  const s = a.tuner, u = s?.cents ?? 0, c = s && ["flat", "in-tune", "sharp"].includes(s.status), d = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ f.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ f.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ f.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": a.tunerTarget === null, onClick: () => r.setTunerTarget(null), children: "Auto" }),
      Qs.map((p) => /* @__PURE__ */ f.jsxs("button", { type: "button", "aria-pressed": a.tunerTarget === p.midi, onClick: () => r.setTunerTarget(p.midi), children: [
        /* @__PURE__ */ f.jsx("strong", { children: p.name }),
        /* @__PURE__ */ f.jsxs("small", { children: [
          p.number,
          ". kieli"
        ] })
      ] }, p.midi))
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: `riff-tuner-readout ${s?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": s?.status ?? "no-signal", children: [
      /* @__PURE__ */ f.jsx("p", { className: "target", children: s ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ f.jsx("strong", { children: s.target.name }),
        " (",
        Ar(440 * 2 ** ((s.target.midi - 69) / 12), 2),
        " Hz)",
        s.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ f.jsx("p", { className: "value", "data-testid": "tuner-cents", children: c ? `${Ff(u)} senttiä` : "–" }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ f.jsx("span", { className: "zone", style: { left: `${50 - Hs}%`, width: `${Hs * 2}%` } }),
        c && /* @__PURE__ */ f.jsx("span", { className: "needle", style: { left: d + "%" } }),
        /* @__PURE__ */ f.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ f.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ f.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ f.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: s?.status === "far" && s.heardMidi !== void 0 ? `Kuulen ${ke(s.heardMidi)} (${Ar(s.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${s.target.name}. Tarkista, että soitat oikeaa kieltä.` : Om[s?.status ?? "no-signal"] }),
      s?.frequency && s.status !== "far" && /* @__PURE__ */ f.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        Ar(s.frequency, 2),
        " Hz",
        s.heardMidi !== void 0 ? ` · lähin sävel ${ke(s.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      Hs,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin harjoitus, mutta sen lukemat eivät koskaan mene harjoitukseen."
    ] })
  ] });
}
const $f = {
  user: "",
  background: "Mikrofoni suljettiin, koska välilehti siirtyi taustalle.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite."
};
function zf(a) {
  if (a.calibrating) return "mittaa taustakohinaa";
  if (a.muted === "model") return "tauolla mallin ajan";
  if (a.muted === "settling") return "odottaa, että malli hiljenee";
  const r = a.heard;
  return r ? r.status === "silent" ? "alle äänikynnyksen" : r.status === "pitch" && r.midi !== void 0 ? ke(r.midi) : r.status === "off-pitch" && r.midi !== void 0 ? `${ke(r.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function Df({ m: a, practice: r }) {
  const s = a.closed ? $f[a.closed] : "";
  return /* @__PURE__ */ f.jsxs("div", { className: `riff-micbar ${a.status}`, "data-testid": "mic-bar", children: [
    a.status === "on" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Mikrofoni käytössä" }),
        " · ",
        a.micInfo?.label || "äänitulo"
      ] }),
      /* @__PURE__ */ f.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ f.jsx("strong", { "data-testid": "heard", children: zf(a) })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.openPanel("mic"), children: "Mikrofoni ja viritys" }),
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.closeMic(), children: "Sulje mikrofoni" })
      ] })
    ] }),
    a.status === "permission" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa…" }),
      /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Salli mikrofoni selaimen kysymyksestä. Voit myös harjoitella ilman mikrofonia." }),
      /* @__PURE__ */ f.jsx("div", { className: "riff-actions compact", children: /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.closeMic(), children: "Jatka ilman mikrofonia" }) })
    ] }),
    a.status === "error" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: a.error }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.openPanel("mic"), children: "Yritä mikrofonia uudelleen" }),
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.closeMic(), children: "Jatka ilman mikrofonia" })
      ] })
    ] }),
    a.status === "off" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      s && /* @__PURE__ */ f.jsx("p", { className: "riff-status bad", role: "status", "data-testid": "mic-closed", children: s }),
      /* @__PURE__ */ f.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Mikrofoni ei ole käytössä." }),
        " Voit harjoitella ilman sitä: kuuntele, opettele ja tarkista soittosi korvalla."
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.openPanel("mic"), children: a.closed ? "Ota mikrofoni uudelleen käyttöön" : "Ota mikrofoni käyttöön" }),
        /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.openPanel("tuner"), children: "Viritin" })
      ] })
    ] })
  ] });
}
const $m = { mic: "Mikrofonin valmistelu", tuner: "Viritin", diagnostics: "Mikrofonin diagnostiikka" };
function zm({ m: a, mic: r, practice: s, panel: u, headingRef: c }) {
  return /* @__PURE__ */ f.jsxs("div", { className: "riff-panel", "data-testid": u === "mic" ? "mic-setup" : "tools", children: [
    /* @__PURE__ */ f.jsx("h2", { tabIndex: -1, ref: c, children: $m[u] }),
    /* @__PURE__ */ f.jsx("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: ["mic", "tuner", "diagnostics"].map((d) => /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": u === d, onClick: () => s.openPanel(d), children: d === "mic" ? "Valmistelu" : d === "tuner" ? "Viritin" : "Diagnostiikka" }, d)) }),
    a.status === "permission" && /* @__PURE__ */ f.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa… Salli mikrofoni selaimen kysymyksestä." }),
    a.status === "error" && /* @__PURE__ */ f.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: a.error }),
    a.status === "off" && /* @__PURE__ */ f.jsxs("p", { className: "riff-status", role: "status", children: [
      a.closed && a.closed !== "user" ? $f[a.closed] + " " : "",
      "Mikrofoni ei ole auki."
    ] }),
    (a.status === "error" || a.status === "off") && /* @__PURE__ */ f.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary", onClick: () => {
      r.start();
    }, children: "Avaa mikrofoni" }) }),
    /* @__PURE__ */ f.jsx(Rm, { s: a, mic: r }),
    a.calibrating && /* @__PURE__ */ f.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
    u === "mic" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("h3", { children: "Mikrofonin testi" }),
      !a.calibrating && /* @__PURE__ */ f.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ f.jsxs("strong", { children: [
          "vapaa B-kieli (",
          ke(Ks),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki. Testi on vapaaehtoinen."
      ] }),
      /* @__PURE__ */ f.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ f.jsx("strong", { "data-testid": "heard", children: a.status === "on" ? zf(a) : "mikrofoni ei ole auki" })
      ] }),
      a.notice && !a.calibrating && /* @__PURE__ */ f.jsx("p", { className: `riff-feedback ${a.notice.tone}`, role: "status", "data-testid": "feedback", children: a.notice.text })
    ] }),
    u !== "mic" && a.notice && !a.calibrating && a.notice.tone === "bad" && /* @__PURE__ */ f.jsx("p", { className: "riff-feedback bad", role: "status", children: a.notice.text }),
    u === "tuner" && /* @__PURE__ */ f.jsx(Fm, { s: a, mic: r }),
    u === "diagnostics" && /* @__PURE__ */ f.jsx(Im, { s: a }),
    /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary", onClick: () => s.closePanel(), children: a.status === "on" ? "Valmis – takaisin harjoitukseen" : "Takaisin harjoitukseen" }),
      a.status === "on" && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => r.calibrate(), disabled: a.calibrating, children: "Mittaa taustakohina uudelleen" }),
      a.status === "on" && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => s.closeMic(), children: "Sulje mikrofoni" })
    ] }),
    /* @__PURE__ */ f.jsxs("details", { className: "riff-limits", children: [
      /* @__PURE__ */ f.jsx("summary", { children: "Mitä mikrofoni tunnistaa – ja mitä ei" }),
      /* @__PURE__ */ f.jsxs("ul", { children: [
        /* @__PURE__ */ f.jsxs("li", { children: [
          "Mikrofoni kuulee vain ",
          /* @__PURE__ */ f.jsx("strong", { children: "sävelkorkeuden" }),
          ". Se ei tunnista, miltä kieleltä tai millä sormella soitat."
        ] }),
        /* @__PURE__ */ f.jsx("li", { children: "Soita yksi kieli kerrallaan. Yhtä aikaa soivat kielet ja pitkään soimaan jäävät kielet sotkevat tunnistusta – vaimenna tarvittaessa." }),
        /* @__PURE__ */ f.jsx("li", { children: "Sama sävel kahdesti: vaimenna kieli hetkeksi välissä, jotta toinen näppäys erottuu." }),
        /* @__PURE__ */ f.jsx("li", { children: "Matalat kielet ja ylä-äänet voivat näkyä oktaavin eri sävelenä. Siitä kerrotaan erikseen, eikä sitä lasketa virheeksi." }),
        /* @__PURE__ */ f.jsx("li", { children: "Hiljainen soitto, taustamelu, kannettavan sisäinen mikrofoni ja vahvistamaton sähkökitara heikentävät tunnistusta. Äänikortin soitintulo tai lähellä oleva mikrofoni toimii parhaiten." }),
        /* @__PURE__ */ f.jsx("li", { children: "Mallin ääni kaiuttimesta ei vastaa puolestasi: kuuntelu on tauolla mallin ajan. Kuulokkeet auttavat silti." }),
        /* @__PURE__ */ f.jsx("li", { children: "Ääntä ei tallenneta eikä lähetetä mihinkään. Analyysi tehdään vain tässä selaimessa." })
      ] })
    ] })
  ] });
}
const Bf = { listen: "Kuuntele", learn: "Opettele", recall: "Kokeile muistista" };
function Dm({ s: a, practice: r }) {
  return /* @__PURE__ */ f.jsx("nav", { className: "riff-steps", "aria-label": "Harjoittelun vaiheet", children: /* @__PURE__ */ f.jsx("ol", { children: ["listen", "learn", "recall"].map((s, u) => /* @__PURE__ */ f.jsx("li", { children: /* @__PURE__ */ f.jsxs("button", { type: "button", "aria-current": a.step === s ? "step" : void 0, onClick: () => r.setStep(s), children: [
    /* @__PURE__ */ f.jsx("span", { className: "riff-step-number", "aria-hidden": "true", children: u + 1 }),
    " ",
    Bf[s],
    s === "recall" && a.index > 0 && /* @__PURE__ */ f.jsxs("span", { className: "riff-step-progress", children: [
      " · ",
      a.index,
      "/",
      a.riff.midi.length
    ] })
  ] }) }, s)) }) });
}
function Bm(a, r) {
  return a.riff.midi.map((s, u) => {
    const c = a.modelPlaying && a.playing === u;
    if (a.step === "listen") return { cls: `pending${c ? " model" : ""}`, content: c ? "♪" : "", label: `${u + 1}. sävel${c ? ", soi nyt" : ""}` };
    if (!r && a.step === "recall") return {
      cls: `${a.revealed ? "shown" : "pending"}${c ? " model" : ""}`,
      content: a.revealed ? ke(s) : c ? "♪" : "",
      label: `${u + 1}. sävel${a.revealed ? `: ${ke(s)}` : ""}`
    };
    if (a.step === "learn") return { cls: `shown${c ? " model" : ""}`, content: ke(s), label: `${u + 1}. sävel: ${ke(s)}, ${to(a.riff.spots[u])}` };
    const d = a.found[u], p = !a.complete && u === a.index, m = p && a.nextHint;
    return {
      cls: `${d ? "found" : "pending"}${p ? " current" : ""}${c ? " model" : ""}${m ? " memory" : ""}`,
      mark: d ? "found" : "pending",
      content: d ? ke(s) : c ? "♪" : m ? ke(s) : p ? "?" : "",
      symbol: d ? "✓" : void 0,
      label: `${u + 1}. sävel: ${d ? `${ke(s)}, tunnistettu oikeassa kohdassa` : m ? `vihje ${ke(s)}` : "ei vielä soitettu"}${p ? ", vuorossa" : ""}`
    };
  });
}
const Um = (a) => a.modelPlaying ? "Pysäytä malli" : "Kuuntele malli";
function Vm({ s: a, m: r, practice: s, headingRef: u }) {
  const c = a.riff.midi.length, d = r.status === "on", p = /* @__PURE__ */ f.jsx(Af, { slots: Bm(a, d), label: a.step === "recall" && d ? `Kokeile muistista: tunnistettu ${a.index}/${c} säveltä` : `Riffissä on ${c} säveltä` }), m = (k) => /* @__PURE__ */ f.jsx("button", { type: "button", className: k ? "primary" : "", onClick: () => s.listen(), "aria-pressed": a.modelPlaying, "data-testid": "listen", children: Um(a) }), g = a.modelError && /* @__PURE__ */ f.jsx("p", { className: "riff-feedback bad", role: "status", children: a.modelError });
  return a.step === "listen" ? /* @__PURE__ */ f.jsxs("section", { className: "riff-step", "data-testid": "step-listen", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ f.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "1. Kuuntele" }),
    /* @__PURE__ */ f.jsx("p", { children: "Kuuntele malliriffi rauhassa niin monta kertaa kuin haluat. Montako säveltä siinä on? Nouseeko vai laskeeko melodia? Toistuuko jokin sävel?" }),
    p,
    g,
    /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      m(!0),
      /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => s.setStep("learn"), children: [
        "Seuraavaksi: Opettele ",
        /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : a.step === "learn" ? /* @__PURE__ */ f.jsxs("section", { className: "riff-step", "data-testid": "step-learn", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ f.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "2. Opettele" }),
    /* @__PURE__ */ f.jsx("p", { children: "Näin riffin voi soittaa. Soita sitä omaan tahtiin – tässä vaiheessa mitään ei arvioida." }),
    p,
    /* @__PURE__ */ f.jsx("ol", { className: "riff-notes", "data-testid": "learn-notes", children: a.riff.midi.map((k, j) => /* @__PURE__ */ f.jsxs("li", { children: [
      /* @__PURE__ */ f.jsx("strong", { children: ke(k) }),
      " – ",
      to(a.riff.spots[j])
    ] }, j)) }),
    /* @__PURE__ */ f.jsx("p", { className: "riff-tip", children: a.riff.tip }),
    d && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Mikrofoni näyttää kuulemansa sävelen ja sen paikan otelaudalla, jos sävel kuuluu riffiin. Se ei tunnista kieltä – sama sävel löytyy usein muualtakin." }),
    g,
    /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      m(!1),
      /* @__PURE__ */ f.jsxs("button", { type: "button", className: "primary", onClick: () => s.setStep("recall"), children: [
        "Seuraavaksi: Kokeile muistista ",
        /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : /* @__PURE__ */ f.jsxs("section", { className: "riff-step", "data-testid": "step-recall", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ f.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "3. Kokeile muistista" }),
    /* @__PURE__ */ f.jsx("p", { children: "Sävelet ja otelautapaikat ovat piilossa. Soita riffi kuulemasi perusteella. Ei aikarajaa eikä virhepisteitä." }),
    p,
    d && /* @__PURE__ */ f.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
      "Tunnistettu ",
      a.index,
      "/",
      c
    ] }),
    d ? /* @__PURE__ */ f.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni kertoo, mitkä sävelet se tunnisti oikeassa järjestyksessä. Väärä sävel ei ole virhe: kohta vain odottaa oikeaa säveltä." }) : /* @__PURE__ */ f.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni ei ole käytössä, joten soittoa ei arvioida automaattisesti. Soita riffi ja vertaa sitä malliin kuuntelemalla – tai ota mikrofoni käyttöön yläpuolelta." }),
    a.feedback && /* @__PURE__ */ f.jsx("p", { className: `riff-feedback ${a.feedback.tone}`, role: "status", "data-testid": "feedback", children: a.feedback.text }),
    g,
    d ? /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      m(!1),
      !a.complete && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => s.showNextHint(), disabled: a.nextHint, children: "Näytä seuraava sävel" }),
      /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => s.restartRecall(), className: a.complete ? "primary" : "", children: a.complete ? "Soita uudelleen" : "Aloita alusta" })
    ] }) : /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      m(!1),
      /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": a.revealed, onClick: () => s.toggleReveal(), children: a.revealed ? "Piilota sävelet" : "Näytä sävelet tarkistukseen" })
    ] })
  ] });
}
function cf(a, r) {
  const s = ee.useRef(a);
  ee.useEffect(() => {
    s.current !== a && r.current?.focus(), s.current = a;
  }, [a, r]);
}
function Uf(a, r) {
  const s = r in a.progress.marked, u = a.progress.heard[r] ?? 0;
  return { marked: s, heard: u, text: [s ? "harjoiteltu (itse kuitattu)" : "", u ? `mikrofoni kuuli kokonaan ${u} ${u === 1 ? "kerran" : "kertaa"}` : ""].filter(Boolean).join(" · ") };
}
function Hm({ s: a, m: r, practice: s, titleRef: u }) {
  const c = a.progress.last && Ef(a.progress.last.riff), d = bt.filter((m) => m.id in a.progress.marked).length, p = s.legacyMicPasses();
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ f.jsx(Ir, { mode: "harjoitus" }),
      /* @__PURE__ */ f.jsx("h1", { id: "riff-title", ref: u, tabIndex: -1, children: "Opettele riffit omaan tahtiin" }),
      /* @__PURE__ */ f.jsx("p", { children: "Harjoittele lyhyitä riffejä omalla kitaralla. Mikrofoni voi kertoa, mitkä sävelet se tunnisti, mutta harjoitella voi myös ilman sitä. Ei aikarajoja eikä virhepisteitä – siirry seuraavaan, kun olet valmis." })
    ] }),
    /* @__PURE__ */ f.jsxs("ol", { className: "riff-process", "aria-label": "Näin harjoittelet", children: [
      /* @__PURE__ */ f.jsxs("li", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Valitse riffi" }),
        " alta."
      ] }),
      /* @__PURE__ */ f.jsxs("li", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Valmistele mikrofoni" }),
        " ja tarkista viritys, jos haluat palautetta (vapaaehtoinen)."
      ] }),
      /* @__PURE__ */ f.jsxs("li", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Kuuntele" }),
        " malli, ",
        /* @__PURE__ */ f.jsx("strong", { children: "opettele" }),
        " sävelet ja otelautapaikat ja ",
        /* @__PURE__ */ f.jsx("strong", { children: "kokeile muistista" }),
        "."
      ] }),
      /* @__PURE__ */ f.jsxs("li", { children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Kuittaa riffi harjoitelluksi" }),
        ", kun se tuntuu sujuvan. Saman riffin voi harjoitella uudelleen milloin vain."
      ] })
    ] }),
    c && /* @__PURE__ */ f.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ f.jsxs("button", { type: "button", className: "primary", onClick: () => s.continueLast(), "data-testid": "continue-practice", children: [
      "Jatka: ",
      c.level.name,
      " · ",
      c.riff.title,
      " (",
      Bf[a.progress.last.step],
      ")"
    ] }) }),
    /* @__PURE__ */ f.jsx(Df, { m: r, practice: s }),
    /* @__PURE__ */ f.jsx("h2", { children: "Harjoitukset" }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", "data-testid": "practice-summary", children: [
      "Harjoiteltu ",
      d,
      "/",
      bt.length,
      " riffiä. Kaikki harjoitukset ovat auki: järjestystä ei tarvitse noudattaa."
    ] }),
    De.map((m) => {
      const g = m.riffs.filter((k) => k.id in a.progress.marked).length;
      return /* @__PURE__ */ f.jsxs("section", { className: "riff-set", "aria-labelledby": `riff-set-${m.number}`, children: [
        /* @__PURE__ */ f.jsxs("h3", { id: `riff-set-${m.number}`, children: [
          m.name,
          " – ",
          m.title,
          " ",
          /* @__PURE__ */ f.jsxs("span", { className: "riff-set-count", children: [
            "Harjoiteltu ",
            g,
            "/",
            m.riffs.length
          ] })
        ] }),
        /* @__PURE__ */ f.jsx("ol", { className: "riff-set-list", children: m.riffs.map((k, j) => {
          const w = Uf(a, k.id);
          return /* @__PURE__ */ f.jsx("li", { children: /* @__PURE__ */ f.jsxs("button", { type: "button", className: `riff-set-item${w.marked ? " marked" : ""}`, onClick: () => s.openRiff(k.id), children: [
            /* @__PURE__ */ f.jsx("span", { className: "riff-set-mark", "aria-hidden": "true", children: w.marked ? "✓" : j + 1 }),
            /* @__PURE__ */ f.jsxs("span", { children: [
              /* @__PURE__ */ f.jsx("strong", { children: k.title }),
              w.text && /* @__PURE__ */ f.jsx("small", { children: w.text })
            ] })
          ] }) }, k.id);
        }) })
      ] }, m.number);
    }),
    p > 0 && /* @__PURE__ */ f.jsxs("p", { className: "riff-help", "data-testid": "legacy-mic", children: [
      "Aiemman version mikrofonipelin tulokset ovat tallessa (",
      p,
      " läpäistyä riffiä). Niitä ei lasketa tämän harjoituksen kuittauksiksi."
    ] }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", children: [
      "Haluatko pelata ilman kitaraa? ",
      /* @__PURE__ */ f.jsx("a", { href: Xs("peli"), children: "Riffikaiku-peli – virtuaalikitara" }),
      "."
    ] })
  ] });
}
function Wm({ s: a, m: r, practice: s, titleRef: u, stepRef: c }) {
  const [d, p] = ee.useState(null), m = ee.useRef();
  ee.useEffect(() => () => clearTimeout(m.current), []), ee.useEffect(() => {
    p(null);
  }, [a.step, a.riff.id]);
  const g = bt.findIndex((P) => P.id === a.riff.id), k = Uf(a, a.riff.id), j = r.status === "on" && r.muted === null && !r.calibrating && r.heard?.status === "pitch" ? r.heard.midi : void 0, w = a.step !== "recall";
  function _(P) {
    s.tap(P.midi) && (clearTimeout(m.current), p((D) => ({ p: P, n: (D?.n ?? 0) + 1 })), m.current = setTimeout(() => p(null), 600));
  }
  const M = r.status === "on", L = a.step === "learn" || a.step === "recall" && !M && a.revealed ? Ya(a.riff, a.playing) : a.step === "recall" && M ? Ya(a.riff, a.playing, (P) => a.complete || a.found[P] || a.nextHint && P === a.index, (P) => a.found[P] || a.complete ? String(P + 1) : "?") : [], C = j !== void 0 && a.step === "learn" ? a.riff.spots[a.riff.midi.indexOf(j)] : void 0;
  return C && L.push({ ...C, midi: j, kind: "playing", label: ke(j) }), d && w && L.push({ ...d.p, kind: "playing", label: ke(d.p.midi) }), /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("header", { className: "riff-round-heading", children: [
      /* @__PURE__ */ f.jsx(Ir, { mode: "harjoitus" }),
      /* @__PURE__ */ f.jsxs("h1", { id: "riff-title", ref: u, tabIndex: -1, "data-testid": "level-heading", children: [
        a.level.name,
        " · Riffi ",
        a.riffNumber,
        "/",
        a.level.riffs.length
      ] }),
      /* @__PURE__ */ f.jsxs("p", { className: "riff-name", children: [
        a.riff.title,
        k.marked && /* @__PURE__ */ f.jsx("span", { className: "riff-marked-badge", children: " · ✓ harjoiteltu" })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx(Dm, { s: a, practice: s }),
    /* @__PURE__ */ f.jsx(Df, { m: r, practice: s }),
    /* @__PURE__ */ f.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ f.jsx(Vm, { s: a, m: r, practice: s, headingRef: c }),
      a.step === "learn" && r.status === "on" && /* @__PURE__ */ f.jsxs("p", { className: "riff-heard", "data-testid": "learn-heard", children: [
        "Kuulen nyt: ",
        /* @__PURE__ */ f.jsx("strong", { children: j !== void 0 ? ke(j) : "–" }),
        j !== void 0 && !a.riff.midi.includes(j) ? " (ei kuulu tähän riffiin)" : ""
      ] }),
      /* @__PURE__ */ f.jsx(
        If,
        {
          focus: a.level.strings,
          marks: L,
          disabled: !w || a.modelPlaying,
          onAnswer: _,
          caption: w ? "Otelauta: painamalla kuulet sävelen (ei arvioida)" : "Otelauta: soita oikealla kitaralla – mikrofoni kuulee vain sävelkorkeuden, ei kieltä"
        }
      ),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-actions riff-practice-footer", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": k.marked, onClick: () => s.toggleMarked(), "data-testid": "mark-practiced", className: k.marked ? "marked" : "", children: k.marked ? "✓ Harjoiteltu – poista kuittaus" : "Kuittaa harjoitelluksi" }),
        g > 0 && /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => s.moveRiff(-1), children: [
          /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "←" }),
          " Edellinen riffi"
        ] }),
        g < bt.length - 1 && /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => s.moveRiff(1), children: [
          "Seuraava riffi ",
          /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => s.home(), children: "Kaikki harjoitukset" }) })
    ] })
  ] });
}
function bm({ practice: a }) {
  const r = ee.useSyncExternalStore(a.subscribe, a.getState), s = ee.useSyncExternalStore(a.mic.subscribe, a.mic.getState), u = ee.useRef(null), c = ee.useRef(null), d = ee.useRef(null);
  return cf(r.panel ? "panel" : `${r.view}:${r.riff.id}`, r.panel ? d : u), cf(r.step, c), ee.useEffect(() => {
    const p = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, m = () => a.dispose(), g = () => {
      a.mic.refreshDevices();
    };
    return document.addEventListener("visibilitychange", p), window.addEventListener("pagehide", m), navigator.mediaDevices?.addEventListener?.("devicechange", g), () => {
      document.removeEventListener("visibilitychange", p), window.removeEventListener("pagehide", m), navigator.mediaDevices?.removeEventListener?.("devicechange", g);
    };
  }, [a]), /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-mode": "harjoitus", "data-view": r.panel ? "panel" : r.view, "aria-labelledby": r.panel ? void 0 : "riff-title", "aria-label": r.panel ? "Riffiharjoitus – oikea kitara" : void 0, children: [
    /* @__PURE__ */ f.jsx(Ti, { mode: "harjoitus" }),
    r.panel ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx(Ir, { mode: "harjoitus" }),
      /* @__PURE__ */ f.jsx(zm, { m: s, mic: a.mic, practice: a, panel: r.panel, headingRef: d })
    ] }) : r.view === "home" ? /* @__PURE__ */ f.jsx(Hm, { s: r, m: s, practice: a, titleRef: u }) : /* @__PURE__ */ f.jsx(Wm, { s: r, m: s, practice: a, titleRef: u, stepRef: c })
  ] });
}
function Km({ store: a }) {
  const r = zp(a), s = ee.useSyncExternalStore(a.subscribePractice, a.getPractice), u = bt.filter((d) => d.id in s.marked).length, c = {
    harjoitus: u ? `Harjoiteltu ${u}/${bt.length} riffiä (itse kuitattu)` : "Mikrofoni on vapaaehtoinen: harjoitella voi myös ilman sitä.",
    peli: r.started ? `Läpäisty ${r.passed}/${r.total} riffiä · tähdet ${r.stars}/${r.total}` : "Aloita lyhyellä kahden sävelen opastuksella."
  };
  return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-view": "start", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ f.jsx(Ti, { mode: null }),
    /* @__PURE__ */ f.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ f.jsx("h1", { id: "riff-title", tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ f.jsx("p", { children: "Lyhyitä, neljän sävelen kitarariffejä kuunneltavaksi ja soitettavaksi. Valitse, harjoitteletko omalla kitaralla vai pelaatko virtuaalikitaralla." })
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "learning-grid riff-modes", children: ["harjoitus", "peli"].map((d, p) => /* @__PURE__ */ f.jsxs("a", { className: `learning-card riff-mode-card ${d}`, href: Xs(d), "data-testid": `mode-${d}`, children: [
      /* @__PURE__ */ f.jsx("span", { className: "learning-number", "aria-hidden": "true", children: String(p + 1).padStart(2, "0") }),
      /* @__PURE__ */ f.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ f.jsx("strong", { children: Lr[d].card }),
        /* @__PURE__ */ f.jsx("span", { children: Lr[d].description }),
        /* @__PURE__ */ f.jsx("span", { className: "riff-card-progress", children: c[d] }),
        /* @__PURE__ */ f.jsx("small", { children: Lr[d].action })
      ] }),
      /* @__PURE__ */ f.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, d)) }),
    /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Mikrofonin lupaa kysytään vasta, kun otat sen käyttöön harjoituksessa. Ääntä ei tallenneta eikä lähetetä mihinkään. Pelin ja harjoituksen edistyminen tallennetaan erikseen tämän selaimen tietokantaan ja LocalStorage-kopioksi. Pelin asetuksiin voi kuulua valitun äänitulon selaintunniste. Sivustotietojen tyhjentäminen poistaa molemmat tallenteet." })
  ] });
}
const dn = "musiikin-kartta:riffikaiku:v1", Wt = "musiikin-kartta:riffikaiku:harjoitus:v1", In = [1], Gm = { game: dn, practice: Wt }, Qm = {
  game: "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.",
  practice: "Riffiharjoitus on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä."
}, qm = ["mic", "board"], Ym = ["listen", "learn", "recall"], Vf = "kotitreenit", Ja = () => ({
  version: 1,
  structure: Vf,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] },
  practice: { marked: {}, heard: {}, last: null }
}), hn = (a) => typeof a == "number" && Number.isFinite(a) && a >= 0, Hf = (a) => a === "mic" || a === "board", Za = (a) => Number.isInteger(a) && De.some((r) => r.number === a), Xm = (a) => {
  const r = a;
  return !!r && typeof r == "object" && hn(r.done) && hn(r.solo) && hn(r.lastAt) && r.solo <= r.done && (r.passed === void 0 || hn(r.passed) && r.passed <= r.done && r.solo <= r.passed) && (r.best === void 0 || hn(r.best));
}, Ei = (a) => bt.some((r) => r.id === a), xi = (a) => a && typeof a == "object" && !Array.isArray(a) ? a : null;
function Xn(a) {
  try {
    return xi(JSON.parse(a ?? "null"));
  } catch {
    return null;
  }
}
function Wf(a) {
  const r = { marked: {}, heard: {}, last: null }, s = a;
  if (!s || typeof s != "object") return r;
  for (const c of ["marked", "heard"]) {
    const d = s[c];
    if (d && typeof d == "object")
      for (const [p, m] of Object.entries(d)) Ei(p) && hn(m) && (r[c][p] = m);
  }
  const u = s.last;
  return u && typeof u == "object" && typeof u.riff == "string" && Ei(u.riff) && Ym.includes(u.step) && (r.last = { riff: u.riff, step: u.step }), r;
}
const Jm = (a) => {
  const r = a;
  return !!r && typeof r == "object" && typeof r.riff == "string" && Hf(r.input) && typeof r.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((s) => hn(r[s])) && (r.passed === void 0 || typeof r.passed == "boolean") && (r.level === void 0 || Number.isInteger(r.level) && r.level > 0);
};
function Zm(a) {
  const r = Ja();
  if (!a) return r;
  let s;
  try {
    s = JSON.parse(a);
  } catch {
    return r;
  }
  const u = s;
  if (!u || u.version !== 1) return r;
  r.tutorialDone = u.tutorialDone === !0, r.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (r.device = u.device.slice(0, 256)), Hf(u.input) && (r.input = u.input);
  const c = u.structure !== Vf;
  for (const d of qm) {
    const p = u.stats?.[d];
    if (p && typeof p == "object")
      for (const [k, j] of Object.entries(p)) Xm(j) && (r.stats[d][k] = { ...j });
    const m = u.run?.[d];
    if (c) {
      m && m.level === 1 && Array.isArray(m.passed) && (r.run[d] = { level: 1, passed: De[0].riffs.map((k) => k.id).filter((k) => m.passed.includes(k)) });
      continue;
    }
    if (m && Za(m.level) && Array.isArray(m.passed)) {
      const k = De.find((j) => j.number === m.level).riffs.map((j) => j.id);
      r.run[d] = { level: m.level, passed: k.filter((j) => m.passed.includes(j)) };
    }
    const g = u.levels?.[d];
    Array.isArray(g) && (r.levels[d] = [...new Set(g.filter(Za))].sort((k, j) => k - j));
  }
  return r.practice = Wf(u.practice), Array.isArray(u.results) && (r.results = u.results.filter(Jm).slice(-300).map((d) => c && !d.legacy ? { ...d, legacy: !0 } : d)), r;
}
class ev {
  /** Synkroninen alustus palvelee myös selaintallennuksetonta peliä ja muistissa ajettavia harjoituksia. */
  constructor(r, s) {
    this.storage = r, this.locks = s, this.data = Ja(), this.data = this.read().data;
    const u = this.practiceSnapshot();
    this.showPractice(u.value), !u.writable && this.storage && this.warnPractice(), !this.ordered && u.writable && (u.migrate ? this.changePractice(() => !1, { migrationOnly: !0 }) : this.removeEmbeddedPractice());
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
  initialization;
  gameQueue = Promise.resolve();
  practiceQueue = Promise.resolve();
  unsavedGame = /* @__PURE__ */ new Set();
  unsavedPractice = [];
  separatedPractice = !1;
  /** UUSI-01.4: talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio kummallekin tallenteelle. */
  evidence = { game: { mirror: "ajantasainen", kept: [] }, practice: { mirror: "ajantasainen", kept: [] } };
  stored = { game: null, practice: null };
  getGameEvidence = () => this.evidence.game;
  getPracticeEvidence = () => this.evidence.practice;
  getWarning = () => [this.gameWarning, this.practiceWarning].filter(Boolean).join(" ");
  get unconfirmed() {
    return { game: [...this.unsavedGame], practice: this.unsavedPractice };
  }
  getUnconfirmedCount = () => this.unsavedGame.size + this.unsavedPractice.length;
  initialize() {
    return this.initialization ??= this.recover();
  }
  async recover() {
    if (!this.storage || !this.ordered) return;
    let r = null;
    try {
      const s = await tf(dn, this.storage, this.locks, { versions: In });
      this.remember("game", s), r = s.raw;
      const u = this.read(r);
      u.fields ? (this.pendingWrites || (this.data = u.data), this.gameWarning = this.mirrorWarning("game", s)) : this.warnGame();
    } catch {
      this.warnGame();
    }
    try {
      const s = await tf(Wt, this.storage, this.locks, { versions: In });
      this.remember("practice", s);
      const u = this.practiceSnapshot(s.raw, r);
      if (!u.writable) {
        this.warnPractice();
        return;
      }
      this.separatedPractice = s.raw !== null && s.mirrored, this.showPractice(u.value), this.practiceWarning = this.mirrorWarning("practice", s), u.migrate ? await this.changePractice(() => !1, { migrationOnly: !0, game: r }) : this.separatedPractice && s.mirrored && await this.removeEmbeddedPractice();
    } catch {
      this.warnPractice();
    } finally {
      this.practiceListeners.forEach((s) => s());
    }
  }
  remember(r, s) {
    const { mirror: u, kept: c, ambiguous: d, unknown: p } = s;
    this.evidence[r] = s.unread ? { ...this.evidence[r], mirror: u } : { mirror: u, kept: c, ambiguous: d, unknown: p }, this.stored[r] = s.raw;
  }
  mirrorWarning(r, s) {
    return s.mirror === "ajantasainen" || s.mirror === "tuntematon" ? "" : Qm[r];
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne vientitiedostoksi. */
  async evidenceExport(r) {
    const s = Gm[r], { copies: u, ambiguous: c } = await Gp(s, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: s,
      exportedAt: Date.now(),
      copies: u.map(({ reason: d, at: p, revision: m, digest: g, raw: k }) => ({ reason: d, at: p, revision: m, digest: g, raw: k })),
      ambiguous: c ?? null,
      current: this.evidence[r].unknown?.where === "tallenne" ? this.stored[r] : null
    };
  }
  async evidenceAction(r, s) {
    const u = this.storage;
    if (!(!u || !this.ordered)) {
      if (r === "game") {
        await (this.gameQueue = this.gameQueue.then(async () => {
          try {
            const c = await s(u, dn);
            this.remember("game", c);
            const d = this.read(c.raw);
            if (!d.fields) {
              this.warnGame();
              return;
            }
            this.pendingWrites || (this.data = d.data), this.memoryOnly = !1, this.gameWarning = this.mirrorWarning("game", c);
          } catch {
            this.warnGame();
          } finally {
            this.practiceListeners.forEach((c) => c());
          }
        }));
        return;
      }
      await (this.practiceQueue = this.practiceQueue.then(async () => {
        try {
          const c = await s(u, Wt);
          this.remember("practice", c);
          const d = this.practiceSnapshot(c.raw);
          if (!d.writable) {
            this.warnPractice();
            return;
          }
          this.practiceInMemory = !1, this.separatedPractice = c.raw !== null && c.mirrored, this.showPractice(d.value), this.practiceWarning = this.mirrorWarning("practice", c);
        } catch {
          this.warnPractice();
        } finally {
          this.practiceListeners.forEach((c) => c());
        }
      }));
    }
  }
  forgetEvidence(r) {
    return this.evidenceAction(r, (s, u) => Qp(u, s, this.locks, { versions: In }));
  }
  /** Erikseen vahvistettu korvaus. Tuntematon alkuperäinen jää talteen eriävien kopioiden joukkoon. */
  replaceUnknown(r) {
    const s = this.evidence[r].unknown;
    if (!s) return Promise.resolve();
    if (s.where === "peili")
      return this.evidenceAction(r, (c, d) => qp(d, c, s.digest, this.locks, { versions: In }));
    const u = () => {
      if (r === "practice") return { marked: {}, heard: {}, last: null, version: 1 };
      const c = Ja();
      return delete c.practice, c;
    };
    return this.evidenceAction(r, (c, d) => Ds(
      d,
      c,
      (p, m, g) => JSON.stringify(zs(u(), m, g)),
      this.locks,
      { versions: In, replace: s.digest }
    ));
  }
  current() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(dn);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(r = this.current()) {
    if (!this.storage) return { data: this.data, fields: null };
    try {
      const s = r === null ? {} : JSON.parse(r);
      if (s && typeof s == "object" && (r === null || s.version === 1))
        return { data: { ...Zm(r), practice: this.data.practice }, fields: s };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(r, s) {
    const u = this.pendingWrites || this.memoryOnly ? null : this.read();
    u && (this.data = u.data);
    const c = r(this.data);
    if (c === void 0 && !this.ordered) return;
    if (!this.ordered || !this.storage) {
      const m = u?.fields && this.gameRaw(u.fields, this.data);
      let g = !1;
      if (m && this.storage)
        try {
          this.storage.setItem(dn, m), g = !0;
        } catch {
          this.warnGame();
        }
      else (this.storage || this.ordered) && this.warnGame();
      return c !== void 0 && s?.(c, g), c;
    }
    const d = this.storage;
    this.pendingWrites++;
    let p = c;
    return this.gameQueue = this.gameQueue.then(async () => {
      try {
        const m = await Ds(dn, d, (g, k, j) => {
          const w = this.read(g);
          if (!w.fields) throw new Error("Pelin tallenne on tuntematon.");
          const _ = r(w.data);
          if (_ !== void 0)
            return p = _, this.gameRaw(w.fields, w.data, k, j);
        }, this.locks, { versions: In });
        this.memoryOnly = !1, this.remember("game", m), this.gameWarning = this.mirrorWarning("game", m), this.pendingWrites === 1 && (this.data = this.read(m.raw).data), p !== void 0 && s?.(p, !0);
      } catch {
        this.warnGame(), p !== void 0 && s?.(p, !1);
      } finally {
        this.pendingWrites--, this.practiceListeners.forEach((m) => m());
      }
    }), c;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.gameWarning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tuloksia voi ladata erikseen.", this.practiceListeners.forEach((r) => r());
  }
  gameRaw(r, s, u, c) {
    const d = { ...s };
    delete d.practice;
    const p = { ...r, ...d };
    return Object.hasOwn(p, "practice") && (this.separatedPractice || !this.ordered && Xn(this.storage?.getItem(Wt) ?? null)?.version === 1) && delete p.practice, JSON.stringify(zs(p, u, c));
  }
  removeEmbeddedPractice() {
    const r = this.current(), s = Xn(r);
    if (s?.version !== 1 || !Object.hasOwn(s, "practice") || !this.storage) return;
    const u = (c, d, p) => {
      const m = Xn(c);
      if (!(m?.version !== 1 || !Object.hasOwn(m, "practice")))
        return delete m.practice, JSON.stringify(zs(m, d, p));
    };
    if (!this.ordered) {
      try {
        if (Xn(this.storage.getItem(Wt))?.version !== 1) return;
        const c = u(r);
        c !== void 0 && this.storage.setItem(dn, c);
      } catch {
        this.warnGame();
      }
      return;
    }
    return Ds(dn, this.storage, u, this.locks, { versions: In }).then((c) => {
      this.remember("game", c);
      const d = this.mirrorWarning("game", c);
      d && (this.gameWarning = d);
    }).catch(() => this.warnGame());
  }
  changeSetting(r, s) {
    this.change((u) => {
      if (u[r] !== s)
        return u[r] = s, !0;
    });
  }
  setInput(r) {
    this.changeSetting("input", r);
  }
  setFullBoard(r) {
    this.changeSetting("fullBoard", r);
  }
  setDevice(r) {
    this.changeSetting("device", r);
  }
  /** Tasot, jotka voi valita tasovalikosta: läpäistyt, nykyinen ja seuraava läpäisemätön. */
  unlockedLevels(r) {
    const s = Math.max(this.data.run[r].level, ...this.data.levels[r].map((u) => u + 1));
    return De.map((u) => u.number).filter((u) => u <= s);
  }
  finishTutorial() {
    this.change((r) => {
      if (!r.tutorialDone)
        return r.tutorialDone = !0, !0;
    });
  }
  run(r) {
    return this.data.run[r];
  }
  completedLevels(r) {
    return this.data.levels[r];
  }
  level(r) {
    return De.find((s) => s.number === this.data.run[r].level);
  }
  /** Tasokierroksen seuraava läpäisemätön riffi, tai null kun kaikki kolme on läpäisty. */
  currentRiff(r) {
    const s = this.data.run[r];
    return this.level(r).riffs.find((u) => !s.passed.includes(u.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(r, s) {
    Za(s) && this.change((u) => (u.run[r] = { level: s, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(r, s) {
    return this.change((u) => {
      if (r.riff === wi.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: c } = r, d = r.passed === !0, p = u.stats[c], m = p[r.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, g = d && !r.hint, k = d && (m.passed ?? 0) === 0, j = g && m.solo === 0, w = m.best !== void 0 && r.wrong < m.best, _ = m.best === void 0 ? r.wrong : Math.min(m.best, r.wrong);
      p[r.riff] = {
        ...m,
        done: m.done + 1,
        passed: (m.passed ?? 0) + (d ? 1 : 0),
        solo: m.solo + (g ? 1 : 0),
        lastAt: r.at,
        best: _
      }, u.results = [...u.results, { ...r, level: r.level ?? jf(r.riff)?.number }].slice(-300);
      let M = !1;
      const L = u.run[c], C = De.find((P) => P.number === L.level);
      return d && C.riffs.some((P) => P.id === r.riff) && !L.passed.includes(r.riff) && (L.passed = C.riffs.map((P) => P.id).filter((P) => P === r.riff || L.passed.includes(P)), L.passed.length === C.riffs.length && (M = !0, u.levels[c].includes(C.number) || (u.levels[c] = [...u.levels[c], C.number].sort((P, D) => P - D)))), { levelComplete: M, firstPass: k, firstStar: j, newBest: w };
    }, (u, c) => {
      !c && this.ordered && (this.unsavedGame.add(r), this.practiceListeners.forEach((d) => d())), s?.(u);
    });
  }
  practiceSnapshot(r = this.currentPractice(), s = this.current()) {
    if (!this.storage) return { value: this.practiceFields, migrate: !1, writable: !1 };
    try {
      if (r !== null) {
        const d = Xn(r);
        return d?.version !== 1 ? { value: {}, migrate: !1, writable: !1 } : { value: d, migrate: !1, writable: !0 };
      }
      const u = Xn(s), c = u?.version === 1 ? xi(u.practice) : null;
      return { value: c ?? {}, migrate: c !== null, writable: !0 };
    } catch {
      return { value: this.practiceFields, migrate: !1, writable: !1 };
    }
  }
  currentPractice() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(Wt);
    } catch {
      return this.warnPractice(), null;
    }
  }
  warnPractice() {
    this.practiceInMemory = !0, this.practiceWarning = "Selain ei voinut tallentaa riffiharjoitusta. Tämän sivun muutoksia voi ladata erikseen.", this.practiceListeners.forEach((r) => r());
  }
  showPractice(r) {
    this.practiceFields = r, this.data.practice = Wf(r), this.practiceListeners.forEach((s) => s());
  }
  getPractice = () => this.data.practice;
  subscribePractice = (r) => (this.practiceListeners.add(r), () => {
    this.practiceListeners.delete(r);
  });
  refreshPractice(r = !1) {
    if (this.ordered && this.storage && r) {
      this.recover();
      return;
    }
    if (r && this.storage) {
      try {
        if (this.storage.getItem(Wt) !== null) return;
      } catch {
        this.warnPractice();
        return;
      }
      this.practiceWarning = "", this.practiceInMemory = !1, this.showPractice({});
      return;
    }
    this.practiceInMemory || this.showPractice(this.practiceSnapshot().value);
  }
  changePractice(r, { migrationOnly: s = !1, game: u, draft: c } = {}) {
    let d = !1;
    const p = (k, j, w) => {
      const _ = this.practiceSnapshot(k, u);
      if (!_.writable) throw new Error("Riffiharjoituksen tallenne on tuntematon.");
      const M = { ..._.value }, L = r(M);
      if (!(!_.migrate && (s || !L)))
        return d = _.migrate, JSON.stringify(zs({ marked: {}, heard: {}, last: null, ...M, version: 1 }, j, w));
    }, m = () => {
      const k = { ...this.practiceFields };
      r(k) && (c && this.unsavedPractice.push(c), this.showPractice(k)), this.warnPractice();
    };
    if (!this.ordered || !this.storage) {
      if (!this.storage) {
        m();
        return;
      }
      try {
        const k = p(this.currentPractice());
        k !== void 0 && (this.storage.setItem(Wt, k), this.showPractice(Xn(k) ?? {})), d && this.removeEmbeddedPractice();
      } catch {
        m();
      }
      return;
    }
    const g = this.storage;
    return this.practiceQueue = this.practiceQueue.then(async () => {
      try {
        const k = await Ds(Wt, g, p, this.locks, { versions: In });
        this.practiceInMemory = !1, this.remember("practice", k), this.practiceWarning = this.mirrorWarning("practice", k), this.separatedPractice = k.raw !== null && k.mirrored, this.showPractice(this.practiceSnapshot(k.raw, u).value), d && k.mirrored && await this.removeEmbeddedPractice();
      } catch {
        m();
      }
    }), this.practiceQueue;
  }
  // ---- oikean kitaran riffiharjoitus ----
  /** Itse kuitattu (true) tai kuittaus poistettu (false). */
  setMarked(r, s, u = Date.now()) {
    Ei(r) && this.changePractice((c) => {
      const d = { ...xi(c.marked) };
      return (s ? hn(d[r]) : !Object.hasOwn(d, r)) ? !1 : (s ? d[r] = u : delete d[r], c.marked = d, !0);
    }, { draft: { kind: "mark", riff: r, markedAt: s ? u : null } });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(r) {
    Ei(r) && this.changePractice((s) => {
      const u = xi(s.heard), c = u?.[r];
      return s.heard = { ...u, [r]: (hn(c) ? c : 0) + 1 }, !0;
    }, { draft: { kind: "heard", riff: r } });
  }
  setPracticeLast(r, s) {
    Ei(r) && this.changePractice((u) => {
      const c = xi(u.last);
      return c?.riff === r && c.step === s ? !1 : (u.last = { ...c, riff: r, step: s }, !0);
    }, { draft: { kind: "last", riff: r, step: s } });
  }
}
function tv(a, r) {
  const s = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), u = URL.createObjectURL(s), c = document.createElement("a");
  c.href = u, c.download = a, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function ff({ notice: a, label: r, file: s, actions: u, disabled: c = !1, changed: d }) {
  const { kept: p, ambiguous: m, unknown: g } = a, k = p.filter((M) => M.reason !== "tuntematon").length;
  if (!p.length && !m && !g) return null;
  const j = async () => tv(s, await u.exportEvidence()), w = async () => {
    window.confirm(`Poistetaanko tallessa olevat eriävät kopiot (${r})? Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await u.forget(), d?.());
  }, _ = async () => {
    const M = g?.where === "peili" ? "yhteensopivuuskopion" : "tallenteen";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${M} (${r})? Alkuperäinen jää ladattavaksi eriävien kopioiden joukkoon. Lataa se ensin talteen.`) && (await u.replace?.(), d?.());
  };
  return /* @__PURE__ */ f.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    g && /* @__PURE__ */ f.jsxs("p", { children: [
      g.where === "peili" ? `${r}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${r}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    k > 0 && /* @__PURE__ */ f.jsxs("p", { children: [
      r,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      k,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    m && /* @__PURE__ */ f.jsxs("p", { children: [
      r,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      m.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => {
        j();
      }, children: "Lataa eriävät kopiot" }),
      g && u.replace && /* @__PURE__ */ f.jsx("button", { type: "button", disabled: c, onClick: () => {
        _();
      }, children: g.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (k > 0 || m) && /* @__PURE__ */ f.jsx("button", { type: "button", disabled: c, onClick: () => {
        w();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
function df() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function nv({ store: a }) {
  const [r] = ee.useState(() => new $p(new xf(), a));
  return ee.useEffect(() => () => {
    r.dispose();
  }, [r]), /* @__PURE__ */ f.jsx(wm, { game: r });
}
function rv({ store: a }) {
  const [r] = ee.useState(() => {
    const s = new xf();
    return new Cm(s, new Tm(s, a), a);
  });
  return ee.useEffect(() => (r.refreshProgress(), a.subscribePractice(r.refreshProgress)), [r, a]), ee.useEffect(() => () => {
    r.dispose();
  }, [r]), /* @__PURE__ */ f.jsx(bm, { practice: r });
}
function iv({ mode: a }) {
  const [r] = ee.useState(() => new ev(df(), navigator.locks)), [s, u] = ee.useState(!0);
  ee.useEffect(() => {
    let k = !0;
    return r.initialize().then(() => {
      k && u(!1);
    }), () => {
      k = !1;
    };
  }, [r]), ee.useEffect(() => {
    document.title = um(a);
  }, [a]), ee.useEffect(() => {
    const k = df();
    if (!k) return;
    const j = (_) => {
      _.storageArea !== k || ![Wt, dn, null].includes(_.key) || r.refreshPractice(_.key === null || _.key === Wt && _.newValue === null);
    }, w = (_) => {
      _.persisted && r.refreshPractice();
    };
    return window.addEventListener("storage", j), window.addEventListener("pageshow", w), () => {
      window.removeEventListener("storage", j), window.removeEventListener("pageshow", w);
    };
  }, [r]);
  const c = ee.useSyncExternalStore(r.subscribePractice, r.getWarning), d = ee.useSyncExternalStore(r.subscribePractice, r.getUnconfirmedCount), p = ee.useSyncExternalStore(r.subscribePractice, r.getGameEvidence), m = ee.useSyncExternalStore(r.subscribePractice, r.getPracticeEvidence);
  function g() {
    const k = new Blob([JSON.stringify({ type: "riffikaiku-vahvistamattomat", ...r.unconfirmed }, null, 2)], { type: "application/json" }), j = URL.createObjectURL(k), w = document.createElement("a");
    w.href = j, w.download = "riffikaiku-vahvistamattomat.json", w.click(), setTimeout(() => URL.revokeObjectURL(j), 1e3);
  }
  return s ? /* @__PURE__ */ f.jsx("p", { role: "status", children: "Tarkistetaan selaintallennus…" }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    c && /* @__PURE__ */ f.jsx("p", { role: "status", className: "riff-help", children: c }),
    d > 0 && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: g, children: "Lataa vahvistamattomat riffitulokset" }),
    /* @__PURE__ */ f.jsx(
      ff,
      {
        notice: p,
        label: "Riffikaiku-peli",
        file: "riffikaiku-eriavat-kopiot.json",
        actions: { exportEvidence: () => r.evidenceExport("game"), forget: () => r.forgetEvidence("game"), replace: () => r.replaceUnknown("game") }
      }
    ),
    /* @__PURE__ */ f.jsx(
      ff,
      {
        notice: m,
        label: "Riffiharjoitus",
        file: "riffiharjoitus-eriavat-kopiot.json",
        actions: { exportEvidence: () => r.evidenceExport("practice"), forget: () => r.forgetEvidence("practice"), replace: () => r.replaceUnknown("practice") }
      }
    ),
    a === "harjoitus" ? /* @__PURE__ */ f.jsx(rv, { store: r }) : a === "peli" ? /* @__PURE__ */ f.jsx(nv, { store: r }) : /* @__PURE__ */ f.jsx(Km, { store: r })
  ] });
}
window.addEventListener("pagehide", () => Ep());
const hf = document.getElementById("riffikaiku");
hf && Qh.createRoot(hf).render(/* @__PURE__ */ f.jsx(ee.StrictMode, { children: /* @__PURE__ */ f.jsx(iv, { mode: om(location.search) }) }));
//# sourceMappingURL=app.js.map
