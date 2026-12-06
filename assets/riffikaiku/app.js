function Sh(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var _a = { exports: {} }, di = {}, Na = { exports: {} }, je = {};
var Mc;
function jh() {
  if (Mc) return je;
  Mc = 1;
  var a = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), y = /* @__PURE__ */ Symbol.for("react.suspense"), j = /* @__PURE__ */ Symbol.for("react.memo"), _ = /* @__PURE__ */ Symbol.for("react.lazy"), w = Symbol.iterator;
  function T(x) {
    return x === null || typeof x != "object" ? null : (x = w && x[w] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, I = Object.assign, C = {};
  function P(x, R, ae) {
    this.props = x, this.context = R, this.refs = C, this.updater = ae || M;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(x, R) {
    if (typeof x != "object" && typeof x != "function" && x != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, x, R, "setState");
  }, P.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function H() {
  }
  H.prototype = P.prototype;
  function Q(x, R, ae) {
    this.props = x, this.context = R, this.refs = C, this.updater = ae || M;
  }
  var Z = Q.prototype = new H();
  Z.constructor = Q, I(Z, P.prototype), Z.isPureReactComponent = !0;
  var te = Array.isArray, fe = Object.prototype.hasOwnProperty, Ee = { current: null }, de = { key: !0, ref: !0, __self: !0, __source: !0 };
  function U(x, R, ae) {
    var ce, ge = {}, ye = null, _e = null;
    if (R != null) for (ce in R.ref !== void 0 && (_e = R.ref), R.key !== void 0 && (ye = "" + R.key), R) fe.call(R, ce) && !de.hasOwnProperty(ce) && (ge[ce] = R[ce]);
    var we = arguments.length - 2;
    if (we === 1) ge.children = ae;
    else if (1 < we) {
      for (var Pe = Array(we), z = 0; z < we; z++) Pe[z] = arguments[z + 2];
      ge.children = Pe;
    }
    if (x && x.defaultProps) for (ce in we = x.defaultProps, we) ge[ce] === void 0 && (ge[ce] = we[ce]);
    return { $$typeof: a, type: x, key: ye, ref: _e, props: ge, _owner: Ee.current };
  }
  function le(x, R) {
    return { $$typeof: a, type: x.type, key: R, ref: x.ref, props: x.props, _owner: x._owner };
  }
  function xe(x) {
    return typeof x == "object" && x !== null && x.$$typeof === a;
  }
  function Me(x) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(ae) {
      return R[ae];
    });
  }
  var Be = /\/+/g;
  function $e(x, R) {
    return typeof x == "object" && x !== null && x.key != null ? Me("" + x.key) : R.toString(36);
  }
  function Ae(x, R, ae, ce, ge) {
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
          case a:
          case i:
            _e = !0;
        }
    }
    if (_e) return _e = x, ge = ge(_e), x = ce === "" ? "." + $e(_e, 0) : ce, te(ge) ? (ae = "", x != null && (ae = x.replace(Be, "$&/") + "/"), Ae(ge, R, ae, "", function(z) {
      return z;
    })) : ge != null && (xe(ge) && (ge = le(ge, ae + (!ge.key || _e && _e.key === ge.key ? "" : ("" + ge.key).replace(Be, "$&/") + "/") + x)), R.push(ge)), 1;
    if (_e = 0, ce = ce === "" ? "." : ce + ":", te(x)) for (var we = 0; we < x.length; we++) {
      ye = x[we];
      var Pe = ce + $e(ye, we);
      _e += Ae(ye, R, ae, Pe, ge);
    }
    else if (Pe = T(x), typeof Pe == "function") for (x = Pe.call(x), we = 0; !(ye = x.next()).done; ) ye = ye.value, Pe = ce + $e(ye, we++), _e += Ae(ye, R, ae, Pe, ge);
    else if (ye === "object") throw R = String(x), Error("Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead.");
    return _e;
  }
  function We(x, R, ae) {
    if (x == null) return x;
    var ce = [], ge = 0;
    return Ae(x, ce, "", "", function(ye) {
      return R.call(ae, ye, ge++);
    }), ce;
  }
  function Ve(x) {
    if (x._status === -1) {
      var R = x._result;
      R = R(), R.then(function(ae) {
        (x._status === 0 || x._status === -1) && (x._status = 1, x._result = ae);
      }, function(ae) {
        (x._status === 0 || x._status === -1) && (x._status = 2, x._result = ae);
      }), x._status === -1 && (x._status = 0, x._result = R);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var Te = { current: null }, $ = { transition: null }, X = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: $, ReactCurrentOwner: Ee };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return je.Children = { map: We, forEach: function(x, R, ae) {
    We(x, function() {
      R.apply(this, arguments);
    }, ae);
  }, count: function(x) {
    var R = 0;
    return We(x, function() {
      R++;
    }), R;
  }, toArray: function(x) {
    return We(x, function(R) {
      return R;
    }) || [];
  }, only: function(x) {
    if (!xe(x)) throw Error("React.Children.only expected to receive a single React element child.");
    return x;
  } }, je.Component = P, je.Fragment = s, je.Profiler = d, je.PureComponent = Q, je.StrictMode = u, je.Suspense = y, je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = X, je.act = D, je.cloneElement = function(x, R, ae) {
    if (x == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + x + ".");
    var ce = I({}, x.props), ge = x.key, ye = x.ref, _e = x._owner;
    if (R != null) {
      if (R.ref !== void 0 && (ye = R.ref, _e = Ee.current), R.key !== void 0 && (ge = "" + R.key), x.type && x.type.defaultProps) var we = x.type.defaultProps;
      for (Pe in R) fe.call(R, Pe) && !de.hasOwnProperty(Pe) && (ce[Pe] = R[Pe] === void 0 && we !== void 0 ? we[Pe] : R[Pe]);
    }
    var Pe = arguments.length - 2;
    if (Pe === 1) ce.children = ae;
    else if (1 < Pe) {
      we = Array(Pe);
      for (var z = 0; z < Pe; z++) we[z] = arguments[z + 2];
      ce.children = we;
    }
    return { $$typeof: a, type: x.type, key: ge, ref: ye, props: ce, _owner: _e };
  }, je.createContext = function(x) {
    return x = { $$typeof: p, _currentValue: x, _currentValue2: x, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, x.Provider = { $$typeof: h, _context: x }, x.Consumer = x;
  }, je.createElement = U, je.createFactory = function(x) {
    var R = U.bind(null, x);
    return R.type = x, R;
  }, je.createRef = function() {
    return { current: null };
  }, je.forwardRef = function(x) {
    return { $$typeof: v, render: x };
  }, je.isValidElement = xe, je.lazy = function(x) {
    return { $$typeof: _, _payload: { _status: -1, _result: x }, _init: Ve };
  }, je.memo = function(x, R) {
    return { $$typeof: j, type: x, compare: R === void 0 ? null : R };
  }, je.startTransition = function(x) {
    var R = $.transition;
    $.transition = {};
    try {
      x();
    } finally {
      $.transition = R;
    }
  }, je.unstable_act = D, je.useCallback = function(x, R) {
    return Te.current.useCallback(x, R);
  }, je.useContext = function(x) {
    return Te.current.useContext(x);
  }, je.useDebugValue = function() {
  }, je.useDeferredValue = function(x) {
    return Te.current.useDeferredValue(x);
  }, je.useEffect = function(x, R) {
    return Te.current.useEffect(x, R);
  }, je.useId = function() {
    return Te.current.useId();
  }, je.useImperativeHandle = function(x, R, ae) {
    return Te.current.useImperativeHandle(x, R, ae);
  }, je.useInsertionEffect = function(x, R) {
    return Te.current.useInsertionEffect(x, R);
  }, je.useLayoutEffect = function(x, R) {
    return Te.current.useLayoutEffect(x, R);
  }, je.useMemo = function(x, R) {
    return Te.current.useMemo(x, R);
  }, je.useReducer = function(x, R, ae) {
    return Te.current.useReducer(x, R, ae);
  }, je.useRef = function(x) {
    return Te.current.useRef(x);
  }, je.useState = function(x) {
    return Te.current.useState(x);
  }, je.useSyncExternalStore = function(x, R, ae) {
    return Te.current.useSyncExternalStore(x, R, ae);
  }, je.useTransition = function() {
    return Te.current.useTransition();
  }, je.version = "18.3.1", je;
}
var Cc;
function Ha() {
  return Cc || (Cc = 1, Na.exports = jh()), Na.exports;
}
var Pc;
function Eh() {
  if (Pc) return di;
  Pc = 1;
  var a = Ha(), i = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(v, y, j) {
    var _, w = {}, T = null, M = null;
    j !== void 0 && (T = "" + j), y.key !== void 0 && (T = "" + y.key), y.ref !== void 0 && (M = y.ref);
    for (_ in y) u.call(y, _) && !h.hasOwnProperty(_) && (w[_] = y[_]);
    if (v && v.defaultProps) for (_ in y = v.defaultProps, y) w[_] === void 0 && (w[_] = y[_]);
    return { $$typeof: i, type: v, key: T, ref: M, props: w, _owner: d.current };
  }
  return di.Fragment = s, di.jsx = p, di.jsxs = p, di;
}
var Rc;
function _h() {
  return Rc || (Rc = 1, _a.exports = Eh()), _a.exports;
}
var c = _h(), ie = Ha(), Ms = {}, Ta = { exports: {} }, Et = {}, Ma = { exports: {} }, Ca = {};
var Lc;
function Nh() {
  return Lc || (Lc = 1, (function(a) {
    function i($, X) {
      var D = $.length;
      $.push(X);
      e: for (; 0 < D; ) {
        var x = D - 1 >>> 1, R = $[x];
        if (0 < d(R, X)) $[x] = X, $[D] = R, D = x;
        else break e;
      }
    }
    function s($) {
      return $.length === 0 ? null : $[0];
    }
    function u($) {
      if ($.length === 0) return null;
      var X = $[0], D = $.pop();
      if (D !== X) {
        $[0] = D;
        e: for (var x = 0, R = $.length, ae = R >>> 1; x < ae; ) {
          var ce = 2 * (x + 1) - 1, ge = $[ce], ye = ce + 1, _e = $[ye];
          if (0 > d(ge, D)) ye < R && 0 > d(_e, ge) ? ($[x] = _e, $[ye] = D, x = ye) : ($[x] = ge, $[ce] = D, x = ce);
          else if (ye < R && 0 > d(_e, D)) $[x] = _e, $[ye] = D, x = ye;
          else break e;
        }
      }
      return X;
    }
    function d($, X) {
      var D = $.sortIndex - X.sortIndex;
      return D !== 0 ? D : $.id - X.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      a.unstable_now = function() {
        return h.now();
      };
    } else {
      var p = Date, v = p.now();
      a.unstable_now = function() {
        return p.now() - v;
      };
    }
    var y = [], j = [], _ = 1, w = null, T = 3, M = !1, I = !1, C = !1, P = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, Q = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Z($) {
      for (var X = s(j); X !== null; ) {
        if (X.callback === null) u(j);
        else if (X.startTime <= $) u(j), X.sortIndex = X.expirationTime, i(y, X);
        else break;
        X = s(j);
      }
    }
    function te($) {
      if (C = !1, Z($), !I) if (s(y) !== null) I = !0, Ve(fe);
      else {
        var X = s(j);
        X !== null && Te(te, X.startTime - $);
      }
    }
    function fe($, X) {
      I = !1, C && (C = !1, H(U), U = -1), M = !0;
      var D = T;
      try {
        for (Z(X), w = s(y); w !== null && (!(w.expirationTime > X) || $ && !Me()); ) {
          var x = w.callback;
          if (typeof x == "function") {
            w.callback = null, T = w.priorityLevel;
            var R = x(w.expirationTime <= X);
            X = a.unstable_now(), typeof R == "function" ? w.callback = R : w === s(y) && u(y), Z(X);
          } else u(y);
          w = s(y);
        }
        if (w !== null) var ae = !0;
        else {
          var ce = s(j);
          ce !== null && Te(te, ce.startTime - X), ae = !1;
        }
        return ae;
      } finally {
        w = null, T = D, M = !1;
      }
    }
    var Ee = !1, de = null, U = -1, le = 5, xe = -1;
    function Me() {
      return !(a.unstable_now() - xe < le);
    }
    function Be() {
      if (de !== null) {
        var $ = a.unstable_now();
        xe = $;
        var X = !0;
        try {
          X = de(!0, $);
        } finally {
          X ? $e() : (Ee = !1, de = null);
        }
      } else Ee = !1;
    }
    var $e;
    if (typeof Q == "function") $e = function() {
      Q(Be);
    };
    else if (typeof MessageChannel < "u") {
      var Ae = new MessageChannel(), We = Ae.port2;
      Ae.port1.onmessage = Be, $e = function() {
        We.postMessage(null);
      };
    } else $e = function() {
      P(Be, 0);
    };
    function Ve($) {
      de = $, Ee || (Ee = !0, $e());
    }
    function Te($, X) {
      U = P(function() {
        $(a.unstable_now());
      }, X);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function($) {
      $.callback = null;
    }, a.unstable_continueExecution = function() {
      I || M || (I = !0, Ve(fe));
    }, a.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : le = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, a.unstable_getFirstCallbackNode = function() {
      return s(y);
    }, a.unstable_next = function($) {
      switch (T) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = T;
      }
      var D = T;
      T = X;
      try {
        return $();
      } finally {
        T = D;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function($, X) {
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
      var D = T;
      T = $;
      try {
        return X();
      } finally {
        T = D;
      }
    }, a.unstable_scheduleCallback = function($, X, D) {
      var x = a.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? x + D : x) : D = x, $) {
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
      return R = D + R, $ = { id: _++, callback: X, priorityLevel: $, startTime: D, expirationTime: R, sortIndex: -1 }, D > x ? ($.sortIndex = D, i(j, $), s(y) === null && $ === s(j) && (C ? (H(U), U = -1) : C = !0, Te(te, D - x))) : ($.sortIndex = R, i(y, $), I || M || (I = !0, Ve(fe))), $;
    }, a.unstable_shouldYield = Me, a.unstable_wrapCallback = function($) {
      var X = T;
      return function() {
        var D = T;
        T = X;
        try {
          return $.apply(this, arguments);
        } finally {
          T = D;
        }
      };
    };
  })(Ca)), Ca;
}
var Ac;
function Th() {
  return Ac || (Ac = 1, Ma.exports = Nh()), Ma.exports;
}
var Ic;
function Mh() {
  if (Ic) return Et;
  Ic = 1;
  var a = Ha(), i = Th();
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
  var v = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), y = Object.prototype.hasOwnProperty, j = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, _ = {}, w = {};
  function T(e) {
    return y.call(w, e) ? !0 : y.call(_, e) ? !1 : j.test(e) ? w[e] = !0 : (_[e] = !0, !1);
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
  function I(e, t, n, r) {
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
  function C(e, t, n, r, l, o, f) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = f;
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
  var H = /[\-:]([a-z])/g;
  function Q(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      H,
      Q
    );
    P[t] = new C(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(H, Q);
    P[t] = new C(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(H, Q);
    P[t] = new C(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    P[e] = new C(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), P.xlinkHref = new C("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    P[e] = new C(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Z(e, t, n, r) {
    var l = P.hasOwnProperty(t) ? P[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (I(t, n, l, r) && (n = null), r || l === null ? T(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var te = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, fe = /* @__PURE__ */ Symbol.for("react.element"), Ee = /* @__PURE__ */ Symbol.for("react.portal"), de = /* @__PURE__ */ Symbol.for("react.fragment"), U = /* @__PURE__ */ Symbol.for("react.strict_mode"), le = /* @__PURE__ */ Symbol.for("react.profiler"), xe = /* @__PURE__ */ Symbol.for("react.provider"), Me = /* @__PURE__ */ Symbol.for("react.context"), Be = /* @__PURE__ */ Symbol.for("react.forward_ref"), $e = /* @__PURE__ */ Symbol.for("react.suspense"), Ae = /* @__PURE__ */ Symbol.for("react.suspense_list"), We = /* @__PURE__ */ Symbol.for("react.memo"), Ve = /* @__PURE__ */ Symbol.for("react.lazy"), Te = /* @__PURE__ */ Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function X(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var D = Object.assign, x;
  function R(e) {
    if (x === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      x = t && t[1] || "";
    }
    return `
` + x + e;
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
`), o = r.stack.split(`
`), f = l.length - 1, m = o.length - 1; 1 <= f && 0 <= m && l[f] !== o[m]; ) m--;
        for (; 1 <= f && 0 <= m; f--, m--) if (l[f] !== o[m]) {
          if (f !== 1 || m !== 1)
            do
              if (f--, m--, 0 > m || l[f] !== o[m]) {
                var g = `
` + l[f].replace(" at new ", " at ");
                return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
              }
            while (1 <= f && 0 <= m);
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
      case U:
        return "StrictMode";
      case $e:
        return "Suspense";
      case Ae:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Me:
        return (e.displayName || "Context") + ".Consumer";
      case xe:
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
        return t === U ? "StrictMode" : "Mode";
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
  function we(e) {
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
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(f) {
        r = "" + f, o.call(this, f);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(f) {
        r = "" + f;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function J(e) {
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
  function ue(e, t) {
    var n = t.checked;
    return D({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function b(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = we(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function se(e, t) {
    t = t.checked, t != null && Z(e, "checked", t, !1);
  }
  function q(e, t) {
    se(e, t);
    var n = we(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && pe(e, t.type, we(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
  var Se = Array.isArray;
  function Re(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + we(n), t = null, l = 0; l < e.length; l++) {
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
        if (Se(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: we(n) };
  }
  function rt(e, t) {
    var n = we(t.value), r = we(t.defaultValue);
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
  var An = null, Gt = null, Qt = null;
  function Jn(e) {
    if (e = Xr(e)) {
      if (typeof An != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = Hi(t), An(e.stateNode, e.type, t));
    }
  }
  function Ka(e) {
    Gt ? Qt ? Qt.push(e) : Qt = [e] : Gt = e;
  }
  function Ga() {
    if (Gt) {
      var e = Gt, t = Qt;
      if (Qt = Gt = null, Jn(e), t) for (e = 0; e < t.length; e++) Jn(t[e]);
    }
  }
  function Qa(e, t) {
    return e(t);
  }
  function ba() {
  }
  var Us = !1;
  function qa(e, t, n) {
    if (Us) return e(t, n);
    Us = !0;
    try {
      return Qa(e, t, n);
    } finally {
      Us = !1, (Gt !== null || Qt !== null) && (ba(), Ga());
    }
  }
  function Pr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Hi(n);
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
  var Hs = !1;
  if (v) try {
    var Rr = {};
    Object.defineProperty(Rr, "passive", { get: function() {
      Hs = !0;
    } }), window.addEventListener("test", Rr, Rr), window.removeEventListener("test", Rr, Rr);
  } catch {
    Hs = !1;
  }
  function Mf(e, t, n, r, l, o, f, m, g) {
    var N = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, N);
    } catch (A) {
      this.onError(A);
    }
  }
  var Lr = !1, wi = null, Si = !1, Ws = null, Cf = { onError: function(e) {
    Lr = !0, wi = e;
  } };
  function Pf(e, t, n, r, l, o, f, m, g) {
    Lr = !1, wi = null, Mf.apply(Cf, arguments);
  }
  function Rf(e, t, n, r, l, o, f, m, g) {
    if (Pf.apply(this, arguments), Lr) {
      if (Lr) {
        var N = wi;
        Lr = !1, wi = null;
      } else throw Error(s(198));
      Si || (Si = !0, Ws = N);
    }
  }
  function In(e) {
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
  function Ya(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Xa(e) {
    if (In(e) !== e) throw Error(s(188));
  }
  function Lf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = In(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return Xa(l), e;
          if (o === r) return Xa(l), t;
          o = o.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = l, r = o;
      else {
        for (var f = !1, m = l.child; m; ) {
          if (m === n) {
            f = !0, n = l, r = o;
            break;
          }
          if (m === r) {
            f = !0, r = l, n = o;
            break;
          }
          m = m.sibling;
        }
        if (!f) {
          for (m = o.child; m; ) {
            if (m === n) {
              f = !0, n = o, r = l;
              break;
            }
            if (m === r) {
              f = !0, r = o, n = l;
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
  function Ja(e) {
    return e = Lf(e), e !== null ? Za(e) : null;
  }
  function Za(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Za(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var eo = i.unstable_scheduleCallback, to = i.unstable_cancelCallback, Af = i.unstable_shouldYield, If = i.unstable_requestPaint, Je = i.unstable_now, Of = i.unstable_getCurrentPriorityLevel, Ks = i.unstable_ImmediatePriority, no = i.unstable_UserBlockingPriority, ji = i.unstable_NormalPriority, Ff = i.unstable_LowPriority, ro = i.unstable_IdlePriority, Ei = null, bt = null;
  function $f(e) {
    if (bt && typeof bt.onCommitFiberRoot == "function") try {
      bt.onCommitFiberRoot(Ei, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var $t = Math.clz32 ? Math.clz32 : Bf, zf = Math.log, Df = Math.LN2;
  function Bf(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (zf(e) / Df | 0) | 0;
  }
  var _i = 64, Ni = 4194304;
  function Ar(e) {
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
  function Ti(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, f = n & 268435455;
    if (f !== 0) {
      var m = f & ~l;
      m !== 0 ? r = Ar(m) : (o &= f, o !== 0 && (r = Ar(o)));
    } else f = n & ~l, f !== 0 ? r = Ar(f) : o !== 0 && (r = Ar(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - $t(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Vf(e, t) {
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
  function Uf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var f = 31 - $t(o), m = 1 << f, g = l[f];
      g === -1 ? ((m & n) === 0 || (m & r) !== 0) && (l[f] = Vf(m, t)) : g <= t && (e.expiredLanes |= m), o &= ~m;
    }
  }
  function Gs(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function io() {
    var e = _i;
    return _i <<= 1, (_i & 4194240) === 0 && (_i = 64), e;
  }
  function Qs(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ir(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - $t(t), e[t] = n;
  }
  function Hf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - $t(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function bs(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - $t(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var ze = 0;
  function so(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var lo, qs, ao, oo, uo, Ys = !1, Mi = [], hn = null, pn = null, mn = null, Or = /* @__PURE__ */ new Map(), Fr = /* @__PURE__ */ new Map(), vn = [], Wf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function co(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        hn = null;
        break;
      case "dragenter":
      case "dragleave":
        pn = null;
        break;
      case "mouseover":
      case "mouseout":
        mn = null;
        break;
      case "pointerover":
      case "pointerout":
        Or.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fr.delete(t.pointerId);
    }
  }
  function $r(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Xr(t), t !== null && qs(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Kf(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return hn = $r(hn, e, t, n, r, l), !0;
      case "dragenter":
        return pn = $r(pn, e, t, n, r, l), !0;
      case "mouseover":
        return mn = $r(mn, e, t, n, r, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Or.set(o, $r(Or.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Fr.set(o, $r(Fr.get(o) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function fo(e) {
    var t = On(e.target);
    if (t !== null) {
      var n = In(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Ya(n), t !== null) {
            e.blockedOn = t, uo(e.priority, function() {
              ao(n);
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
  function Ci(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Js(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        tn = r, n.target.dispatchEvent(r), tn = null;
      } else return t = Xr(n), t !== null && qs(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function ho(e, t, n) {
    Ci(e) && n.delete(t);
  }
  function Gf() {
    Ys = !1, hn !== null && Ci(hn) && (hn = null), pn !== null && Ci(pn) && (pn = null), mn !== null && Ci(mn) && (mn = null), Or.forEach(ho), Fr.forEach(ho);
  }
  function zr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ys || (Ys = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Gf)));
  }
  function Dr(e) {
    function t(l) {
      return zr(l, e);
    }
    if (0 < Mi.length) {
      zr(Mi[0], e);
      for (var n = 1; n < Mi.length; n++) {
        var r = Mi[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (hn !== null && zr(hn, e), pn !== null && zr(pn, e), mn !== null && zr(mn, e), Or.forEach(t), Fr.forEach(t), n = 0; n < vn.length; n++) r = vn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < vn.length && (n = vn[0], n.blockedOn === null); ) fo(n), n.blockedOn === null && vn.shift();
  }
  var Zn = te.ReactCurrentBatchConfig, Pi = !0;
  function Qf(e, t, n, r) {
    var l = ze, o = Zn.transition;
    Zn.transition = null;
    try {
      ze = 1, Xs(e, t, n, r);
    } finally {
      ze = l, Zn.transition = o;
    }
  }
  function bf(e, t, n, r) {
    var l = ze, o = Zn.transition;
    Zn.transition = null;
    try {
      ze = 4, Xs(e, t, n, r);
    } finally {
      ze = l, Zn.transition = o;
    }
  }
  function Xs(e, t, n, r) {
    if (Pi) {
      var l = Js(e, t, n, r);
      if (l === null) ml(e, t, r, Ri, n), co(e, r);
      else if (Kf(l, e, t, n, r)) r.stopPropagation();
      else if (co(e, r), t & 4 && -1 < Wf.indexOf(e)) {
        for (; l !== null; ) {
          var o = Xr(l);
          if (o !== null && lo(o), o = Js(e, t, n, r), o === null && ml(e, t, r, Ri, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else ml(e, t, r, null, n);
    }
  }
  var Ri = null;
  function Js(e, t, n, r) {
    if (Ri = null, e = Pt(r), e = On(e), e !== null) if (t = In(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Ya(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ri = e, null;
  }
  function po(e) {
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
        switch (Of()) {
          case Ks:
            return 1;
          case no:
            return 4;
          case ji:
          case Ff:
            return 16;
          case ro:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var gn = null, Zs = null, Li = null;
  function mo() {
    if (Li) return Li;
    var e, t = Zs, n = t.length, r, l = "value" in gn ? gn.value : gn.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var f = n - e;
    for (r = 1; r <= f && t[n - r] === l[o - r]; r++) ;
    return Li = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ai(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ii() {
    return !0;
  }
  function vo() {
    return !1;
  }
  function _t(e) {
    function t(n, r, l, o, f) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = f, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(o) : o[m]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ii : vo, this.isPropagationStopped = vo, this;
    }
    return D(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ii);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ii);
    }, persist: function() {
    }, isPersistent: Ii }), t;
  }
  var er = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, el = _t(er), Br = D({}, er, { view: 0, detail: 0 }), qf = _t(Br), tl, nl, Vr, Oi = D({}, Br, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: il, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Vr && (Vr && e.type === "mousemove" ? (tl = e.screenX - Vr.screenX, nl = e.screenY - Vr.screenY) : nl = tl = 0, Vr = e), tl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : nl;
  } }), go = _t(Oi), Yf = D({}, Oi, { dataTransfer: 0 }), Xf = _t(Yf), Jf = D({}, Br, { relatedTarget: 0 }), rl = _t(Jf), Zf = D({}, er, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), ed = _t(Zf), td = D({}, er, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), nd = _t(td), rd = D({}, er, { data: 0 }), yo = _t(rd), id = {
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
  }, sd = {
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
  }, ld = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function ad(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = ld[e]) ? !!t[e] : !1;
  }
  function il() {
    return ad;
  }
  var od = D({}, Br, { key: function(e) {
    if (e.key) {
      var t = id[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ai(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? sd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: il, charCode: function(e) {
    return e.type === "keypress" ? Ai(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ai(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), ud = _t(od), cd = D({}, Oi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ko = _t(cd), fd = D({}, Br, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: il }), dd = _t(fd), hd = D({}, er, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), pd = _t(hd), md = D({}, Oi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), vd = _t(md), gd = [9, 13, 27, 32], sl = v && "CompositionEvent" in window, Ur = null;
  v && "documentMode" in document && (Ur = document.documentMode);
  var yd = v && "TextEvent" in window && !Ur, xo = v && (!sl || Ur && 8 < Ur && 11 >= Ur), wo = " ", So = !1;
  function jo(e, t) {
    switch (e) {
      case "keyup":
        return gd.indexOf(t.keyCode) !== -1;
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
  function Eo(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var tr = !1;
  function kd(e, t) {
    switch (e) {
      case "compositionend":
        return Eo(t);
      case "keypress":
        return t.which !== 32 ? null : (So = !0, wo);
      case "textInput":
        return e = t.data, e === wo && So ? null : e;
      default:
        return null;
    }
  }
  function xd(e, t) {
    if (tr) return e === "compositionend" || !sl && jo(e, t) ? (e = mo(), Li = Zs = gn = null, tr = !1, e) : null;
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
        return xo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var wd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function _o(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!wd[e.type] : t === "textarea";
  }
  function No(e, t, n, r) {
    Ka(r), t = Bi(t, "onChange"), 0 < t.length && (n = new el("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Hr = null, Wr = null;
  function Sd(e) {
    Wo(e, 0);
  }
  function Fi(e) {
    var t = lr(e);
    if (B(t)) return e;
  }
  function jd(e, t) {
    if (e === "change") return t;
  }
  var To = !1;
  if (v) {
    var ll;
    if (v) {
      var al = "oninput" in document;
      if (!al) {
        var Mo = document.createElement("div");
        Mo.setAttribute("oninput", "return;"), al = typeof Mo.oninput == "function";
      }
      ll = al;
    } else ll = !1;
    To = ll && (!document.documentMode || 9 < document.documentMode);
  }
  function Co() {
    Hr && (Hr.detachEvent("onpropertychange", Po), Wr = Hr = null);
  }
  function Po(e) {
    if (e.propertyName === "value" && Fi(Wr)) {
      var t = [];
      No(t, Wr, e, Pt(e)), qa(Sd, t);
    }
  }
  function Ed(e, t, n) {
    e === "focusin" ? (Co(), Hr = t, Wr = n, Hr.attachEvent("onpropertychange", Po)) : e === "focusout" && Co();
  }
  function _d(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Fi(Wr);
  }
  function Nd(e, t) {
    if (e === "click") return Fi(t);
  }
  function Td(e, t) {
    if (e === "input" || e === "change") return Fi(t);
  }
  function Md(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : Md;
  function Kr(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!y.call(t, l) || !zt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Ro(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Lo(e, t) {
    var n = Ro(e);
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
      n = Ro(n);
    }
  }
  function Ao(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ao(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Io() {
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
  function ol(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Cd(e) {
    var t = Io(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ao(n.ownerDocument.documentElement, n)) {
      if (r !== null && ol(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Lo(n, o);
          var f = Lo(
            n,
            r
          );
          l && f && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== f.node || e.focusOffset !== f.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(f.node, f.offset)) : (t.setEnd(f.node, f.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Pd = v && "documentMode" in document && 11 >= document.documentMode, nr = null, ul = null, Gr = null, cl = !1;
  function Oo(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    cl || nr == null || nr !== ee(r) || (r = nr, "selectionStart" in r && ol(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Gr && Kr(Gr, r) || (Gr = r, r = Bi(ul, "onSelect"), 0 < r.length && (t = new el("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = nr)));
  }
  function $i(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var rr = { animationend: $i("Animation", "AnimationEnd"), animationiteration: $i("Animation", "AnimationIteration"), animationstart: $i("Animation", "AnimationStart"), transitionend: $i("Transition", "TransitionEnd") }, fl = {}, Fo = {};
  v && (Fo = document.createElement("div").style, "AnimationEvent" in window || (delete rr.animationend.animation, delete rr.animationiteration.animation, delete rr.animationstart.animation), "TransitionEvent" in window || delete rr.transitionend.transition);
  function zi(e) {
    if (fl[e]) return fl[e];
    if (!rr[e]) return e;
    var t = rr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Fo) return fl[e] = t[n];
    return e;
  }
  var $o = zi("animationend"), zo = zi("animationiteration"), Do = zi("animationstart"), Bo = zi("transitionend"), Vo = /* @__PURE__ */ new Map(), Uo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function yn(e, t) {
    Vo.set(e, t), h(t, [e]);
  }
  for (var dl = 0; dl < Uo.length; dl++) {
    var hl = Uo[dl], Rd = hl.toLowerCase(), Ld = hl[0].toUpperCase() + hl.slice(1);
    yn(Rd, "on" + Ld);
  }
  yn($o, "onAnimationEnd"), yn(zo, "onAnimationIteration"), yn(Do, "onAnimationStart"), yn("dblclick", "onDoubleClick"), yn("focusin", "onFocus"), yn("focusout", "onBlur"), yn(Bo, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Qr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Ad = new Set("cancel close invalid load scroll toggle".split(" ").concat(Qr));
  function Ho(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Rf(r, t, void 0, e), e.currentTarget = null;
  }
  function Wo(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var f = r.length - 1; 0 <= f; f--) {
          var m = r[f], g = m.instance, N = m.currentTarget;
          if (m = m.listener, g !== o && l.isPropagationStopped()) break e;
          Ho(l, m, N), o = g;
        }
        else for (f = 0; f < r.length; f++) {
          if (m = r[f], g = m.instance, N = m.currentTarget, m = m.listener, g !== o && l.isPropagationStopped()) break e;
          Ho(l, m, N), o = g;
        }
      }
    }
    if (Si) throw e = Ws, Si = !1, Ws = null, e;
  }
  function Ke(e, t) {
    var n = t[wl];
    n === void 0 && (n = t[wl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ko(t, e, 2, !1), n.add(r));
  }
  function pl(e, t, n) {
    var r = 0;
    t && (r |= 4), Ko(n, e, r, t);
  }
  var Di = "_reactListening" + Math.random().toString(36).slice(2);
  function br(e) {
    if (!e[Di]) {
      e[Di] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Ad.has(n) || pl(n, !1, e), pl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Di] || (t[Di] = !0, pl("selectionchange", !1, t));
    }
  }
  function Ko(e, t, n, r) {
    switch (po(t)) {
      case 1:
        var l = Qf;
        break;
      case 4:
        l = bf;
        break;
      default:
        l = Xs;
    }
    n = l.bind(null, t, n, e), l = void 0, !Hs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function ml(e, t, n, r, l) {
    var o = r;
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
          if (f = On(m), f === null) return;
          if (g = f.tag, g === 5 || g === 6) {
            r = o = f;
            continue e;
          }
          m = m.parentNode;
        }
      }
      r = r.return;
    }
    qa(function() {
      var N = o, A = Pt(n), O = [];
      e: {
        var L = Vo.get(e);
        if (L !== void 0) {
          var V = el, K = e;
          switch (e) {
            case "keypress":
              if (Ai(n) === 0) break e;
            case "keydown":
            case "keyup":
              V = ud;
              break;
            case "focusin":
              K = "focus", V = rl;
              break;
            case "focusout":
              K = "blur", V = rl;
              break;
            case "beforeblur":
            case "afterblur":
              V = rl;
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
              V = go;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = Xf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = dd;
              break;
            case $o:
            case zo:
            case Do:
              V = ed;
              break;
            case Bo:
              V = pd;
              break;
            case "scroll":
              V = qf;
              break;
            case "wheel":
              V = vd;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = nd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = ko;
          }
          var G = (t & 4) !== 0, Ze = !G && e === "scroll", S = G ? L !== null ? L + "Capture" : null : L;
          G = [];
          for (var k = N, E; k !== null; ) {
            E = k;
            var F = E.stateNode;
            if (E.tag === 5 && F !== null && (E = F, S !== null && (F = Pr(k, S), F != null && G.push(qr(k, F, E)))), Ze) break;
            k = k.return;
          }
          0 < G.length && (L = new V(L, K, null, n, A), O.push({ event: L, listeners: G }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (L = e === "mouseover" || e === "pointerover", V = e === "mouseout" || e === "pointerout", L && n !== tn && (K = n.relatedTarget || n.fromElement) && (On(K) || K[nn])) break e;
          if ((V || L) && (L = A.window === A ? A : (L = A.ownerDocument) ? L.defaultView || L.parentWindow : window, V ? (K = n.relatedTarget || n.toElement, V = N, K = K ? On(K) : null, K !== null && (Ze = In(K), K !== Ze || K.tag !== 5 && K.tag !== 6) && (K = null)) : (V = null, K = N), V !== K)) {
            if (G = go, F = "onMouseLeave", S = "onMouseEnter", k = "mouse", (e === "pointerout" || e === "pointerover") && (G = ko, F = "onPointerLeave", S = "onPointerEnter", k = "pointer"), Ze = V == null ? L : lr(V), E = K == null ? L : lr(K), L = new G(F, k + "leave", V, n, A), L.target = Ze, L.relatedTarget = E, F = null, On(A) === N && (G = new G(S, k + "enter", K, n, A), G.target = E, G.relatedTarget = Ze, F = G), Ze = F, V && K) t: {
              for (G = V, S = K, k = 0, E = G; E; E = ir(E)) k++;
              for (E = 0, F = S; F; F = ir(F)) E++;
              for (; 0 < k - E; ) G = ir(G), k--;
              for (; 0 < E - k; ) S = ir(S), E--;
              for (; k--; ) {
                if (G === S || S !== null && G === S.alternate) break t;
                G = ir(G), S = ir(S);
              }
              G = null;
            }
            else G = null;
            V !== null && Go(O, L, V, G, !1), K !== null && Ze !== null && Go(O, Ze, K, G, !0);
          }
        }
        e: {
          if (L = N ? lr(N) : window, V = L.nodeName && L.nodeName.toLowerCase(), V === "select" || V === "input" && L.type === "file") var Y = jd;
          else if (_o(L)) if (To) Y = Td;
          else {
            Y = _d;
            var ne = Ed;
          }
          else (V = L.nodeName) && V.toLowerCase() === "input" && (L.type === "checkbox" || L.type === "radio") && (Y = Nd);
          if (Y && (Y = Y(e, N))) {
            No(O, Y, n, A);
            break e;
          }
          ne && ne(e, L, N), e === "focusout" && (ne = L._wrapperState) && ne.controlled && L.type === "number" && pe(L, "number", L.value);
        }
        switch (ne = N ? lr(N) : window, e) {
          case "focusin":
            (_o(ne) || ne.contentEditable === "true") && (nr = ne, ul = N, Gr = null);
            break;
          case "focusout":
            Gr = ul = nr = null;
            break;
          case "mousedown":
            cl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            cl = !1, Oo(O, n, A);
            break;
          case "selectionchange":
            if (Pd) break;
          case "keydown":
          case "keyup":
            Oo(O, n, A);
        }
        var re;
        if (sl) e: {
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
        else tr ? jo(e, n) && (oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (oe = "onCompositionStart");
        oe && (xo && n.locale !== "ko" && (tr || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && tr && (re = mo()) : (gn = A, Zs = "value" in gn ? gn.value : gn.textContent, tr = !0)), ne = Bi(N, oe), 0 < ne.length && (oe = new yo(oe, e, null, n, A), O.push({ event: oe, listeners: ne }), re ? oe.data = re : (re = Eo(n), re !== null && (oe.data = re)))), (re = yd ? kd(e, n) : xd(e, n)) && (N = Bi(N, "onBeforeInput"), 0 < N.length && (A = new yo("onBeforeInput", "beforeinput", null, n, A), O.push({ event: A, listeners: N }), A.data = re));
      }
      Wo(O, t);
    });
  }
  function qr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Bi(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Pr(e, n), o != null && r.unshift(qr(e, o, l)), o = Pr(e, t), o != null && r.push(qr(e, o, l))), e = e.return;
    }
    return r;
  }
  function ir(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Go(e, t, n, r, l) {
    for (var o = t._reactName, f = []; n !== null && n !== r; ) {
      var m = n, g = m.alternate, N = m.stateNode;
      if (g !== null && g === r) break;
      m.tag === 5 && N !== null && (m = N, l ? (g = Pr(n, o), g != null && f.unshift(qr(n, g, m))) : l || (g = Pr(n, o), g != null && f.push(qr(n, g, m)))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Id = /\r\n?/g, Od = /\u0000|\uFFFD/g;
  function Qo(e) {
    return (typeof e == "string" ? e : "" + e).replace(Id, `
`).replace(Od, "");
  }
  function Vi(e, t, n) {
    if (t = Qo(t), Qo(e) !== t && n) throw Error(s(425));
  }
  function Ui() {
  }
  var vl = null, gl = null;
  function yl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var kl = typeof setTimeout == "function" ? setTimeout : void 0, Fd = typeof clearTimeout == "function" ? clearTimeout : void 0, bo = typeof Promise == "function" ? Promise : void 0, $d = typeof queueMicrotask == "function" ? queueMicrotask : typeof bo < "u" ? function(e) {
    return bo.resolve(null).then(e).catch(zd);
  } : kl;
  function zd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function xl(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Dr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Dr(t);
  }
  function kn(e) {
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
  function qo(e) {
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
  var sr = Math.random().toString(36).slice(2), qt = "__reactFiber$" + sr, Yr = "__reactProps$" + sr, nn = "__reactContainer$" + sr, wl = "__reactEvents$" + sr, Dd = "__reactListeners$" + sr, Bd = "__reactHandles$" + sr;
  function On(e) {
    var t = e[qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[nn] || n[qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = qo(e); e !== null; ) {
          if (n = e[qt]) return n;
          e = qo(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Xr(e) {
    return e = e[qt] || e[nn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function lr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Hi(e) {
    return e[Yr] || null;
  }
  var Sl = [], ar = -1;
  function xn(e) {
    return { current: e };
  }
  function Ge(e) {
    0 > ar || (e.current = Sl[ar], Sl[ar] = null, ar--);
  }
  function He(e, t) {
    ar++, Sl[ar] = e.current, e.current = t;
  }
  var wn = {}, dt = xn(wn), kt = xn(!1), Fn = wn;
  function or(e, t) {
    var n = e.type.contextTypes;
    if (!n) return wn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function xt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Wi() {
    Ge(kt), Ge(dt);
  }
  function Yo(e, t, n) {
    if (dt.current !== wn) throw Error(s(168));
    He(dt, t), He(kt, n);
  }
  function Xo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, _e(e) || "Unknown", l));
    return D({}, n, r);
  }
  function Ki(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || wn, Fn = dt.current, He(dt, e), He(kt, kt.current), !0;
  }
  function Jo(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Xo(e, t, Fn), r.__reactInternalMemoizedMergedChildContext = e, Ge(kt), Ge(dt), He(dt, e)) : Ge(kt), He(kt, n);
  }
  var rn = null, Gi = !1, jl = !1;
  function Zo(e) {
    rn === null ? rn = [e] : rn.push(e);
  }
  function Vd(e) {
    Gi = !0, Zo(e);
  }
  function Sn() {
    if (!jl && rn !== null) {
      jl = !0;
      var e = 0, t = ze;
      try {
        var n = rn;
        for (ze = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        rn = null, Gi = !1;
      } catch (l) {
        throw rn !== null && (rn = rn.slice(e + 1)), eo(Ks, Sn), l;
      } finally {
        ze = t, jl = !1;
      }
    }
    return null;
  }
  var ur = [], cr = 0, Qi = null, bi = 0, Rt = [], Lt = 0, $n = null, sn = 1, ln = "";
  function zn(e, t) {
    ur[cr++] = bi, ur[cr++] = Qi, Qi = e, bi = t;
  }
  function eu(e, t, n) {
    Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = $n, $n = e;
    var r = sn;
    e = ln;
    var l = 32 - $t(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - $t(t) + l;
    if (30 < o) {
      var f = l - l % 5;
      o = (r & (1 << f) - 1).toString(32), r >>= f, l -= f, sn = 1 << 32 - $t(t) + l | n << l | r, ln = o + e;
    } else sn = 1 << o | n << l | r, ln = e;
  }
  function El(e) {
    e.return !== null && (zn(e, 1), eu(e, 1, 0));
  }
  function _l(e) {
    for (; e === Qi; ) Qi = ur[--cr], ur[cr] = null, bi = ur[--cr], ur[cr] = null;
    for (; e === $n; ) $n = Rt[--Lt], Rt[Lt] = null, ln = Rt[--Lt], Rt[Lt] = null, sn = Rt[--Lt], Rt[Lt] = null;
  }
  var Nt = null, Tt = null, Qe = !1, Dt = null;
  function tu(e, t) {
    var n = Ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function nu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Nt = e, Tt = kn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Nt = e, Tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = $n !== null ? { id: sn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Nt = e, Tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Nl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Tl(e) {
    if (Qe) {
      var t = Tt;
      if (t) {
        var n = t;
        if (!nu(e, t)) {
          if (Nl(e)) throw Error(s(418));
          t = kn(n.nextSibling);
          var r = Nt;
          t && nu(e, t) ? tu(r, n) : (e.flags = e.flags & -4097 | 2, Qe = !1, Nt = e);
        }
      } else {
        if (Nl(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Qe = !1, Nt = e;
      }
    }
  }
  function ru(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Nt = e;
  }
  function qi(e) {
    if (e !== Nt) return !1;
    if (!Qe) return ru(e), Qe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !yl(e.type, e.memoizedProps)), t && (t = Tt)) {
      if (Nl(e)) throw iu(), Error(s(418));
      for (; t; ) tu(e, t), t = kn(t.nextSibling);
    }
    if (ru(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Tt = kn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Tt = null;
      }
    } else Tt = Nt ? kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function iu() {
    for (var e = Tt; e; ) e = kn(e.nextSibling);
  }
  function fr() {
    Tt = Nt = null, Qe = !1;
  }
  function Ml(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  var Ud = te.ReactCurrentBatchConfig;
  function Jr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var l = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(f) {
          var m = l.refs;
          f === null ? delete m[o] : m[o] = f;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function Yi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function su(e) {
    var t = e._init;
    return t(e._payload);
  }
  function lu(e) {
    function t(S, k) {
      if (e) {
        var E = S.deletions;
        E === null ? (S.deletions = [k], S.flags |= 16) : E.push(k);
      }
    }
    function n(S, k) {
      if (!e) return null;
      for (; k !== null; ) t(S, k), k = k.sibling;
      return null;
    }
    function r(S, k) {
      for (S = /* @__PURE__ */ new Map(); k !== null; ) k.key !== null ? S.set(k.key, k) : S.set(k.index, k), k = k.sibling;
      return S;
    }
    function l(S, k) {
      return S = Pn(S, k), S.index = 0, S.sibling = null, S;
    }
    function o(S, k, E) {
      return S.index = E, e ? (E = S.alternate, E !== null ? (E = E.index, E < k ? (S.flags |= 2, k) : E) : (S.flags |= 2, k)) : (S.flags |= 1048576, k);
    }
    function f(S) {
      return e && S.alternate === null && (S.flags |= 2), S;
    }
    function m(S, k, E, F) {
      return k === null || k.tag !== 6 ? (k = ka(E, S.mode, F), k.return = S, k) : (k = l(k, E), k.return = S, k);
    }
    function g(S, k, E, F) {
      var Y = E.type;
      return Y === de ? A(S, k, E.props.children, F, E.key) : k !== null && (k.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === Ve && su(Y) === k.type) ? (F = l(k, E.props), F.ref = Jr(S, k, E), F.return = S, F) : (F = xs(E.type, E.key, E.props, null, S.mode, F), F.ref = Jr(S, k, E), F.return = S, F);
    }
    function N(S, k, E, F) {
      return k === null || k.tag !== 4 || k.stateNode.containerInfo !== E.containerInfo || k.stateNode.implementation !== E.implementation ? (k = xa(E, S.mode, F), k.return = S, k) : (k = l(k, E.children || []), k.return = S, k);
    }
    function A(S, k, E, F, Y) {
      return k === null || k.tag !== 7 ? (k = Gn(E, S.mode, F, Y), k.return = S, k) : (k = l(k, E), k.return = S, k);
    }
    function O(S, k, E) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return k = ka("" + k, S.mode, E), k.return = S, k;
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case fe:
            return E = xs(k.type, k.key, k.props, null, S.mode, E), E.ref = Jr(S, null, k), E.return = S, E;
          case Ee:
            return k = xa(k, S.mode, E), k.return = S, k;
          case Ve:
            var F = k._init;
            return O(S, F(k._payload), E);
        }
        if (Se(k) || X(k)) return k = Gn(k, S.mode, E, null), k.return = S, k;
        Yi(S, k);
      }
      return null;
    }
    function L(S, k, E, F) {
      var Y = k !== null ? k.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return Y !== null ? null : m(S, k, "" + E, F);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case fe:
            return E.key === Y ? g(S, k, E, F) : null;
          case Ee:
            return E.key === Y ? N(S, k, E, F) : null;
          case Ve:
            return Y = E._init, L(
              S,
              k,
              Y(E._payload),
              F
            );
        }
        if (Se(E) || X(E)) return Y !== null ? null : A(S, k, E, F, null);
        Yi(S, E);
      }
      return null;
    }
    function V(S, k, E, F, Y) {
      if (typeof F == "string" && F !== "" || typeof F == "number") return S = S.get(E) || null, m(k, S, "" + F, Y);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case fe:
            return S = S.get(F.key === null ? E : F.key) || null, g(k, S, F, Y);
          case Ee:
            return S = S.get(F.key === null ? E : F.key) || null, N(k, S, F, Y);
          case Ve:
            var ne = F._init;
            return V(S, k, E, ne(F._payload), Y);
        }
        if (Se(F) || X(F)) return S = S.get(E) || null, A(k, S, F, Y, null);
        Yi(k, F);
      }
      return null;
    }
    function K(S, k, E, F) {
      for (var Y = null, ne = null, re = k, oe = k = 0, at = null; re !== null && oe < E.length; oe++) {
        re.index > oe ? (at = re, re = null) : at = re.sibling;
        var Le = L(S, re, E[oe], F);
        if (Le === null) {
          re === null && (re = at);
          break;
        }
        e && re && Le.alternate === null && t(S, re), k = o(Le, k, oe), ne === null ? Y = Le : ne.sibling = Le, ne = Le, re = at;
      }
      if (oe === E.length) return n(S, re), Qe && zn(S, oe), Y;
      if (re === null) {
        for (; oe < E.length; oe++) re = O(S, E[oe], F), re !== null && (k = o(re, k, oe), ne === null ? Y = re : ne.sibling = re, ne = re);
        return Qe && zn(S, oe), Y;
      }
      for (re = r(S, re); oe < E.length; oe++) at = V(re, S, oe, E[oe], F), at !== null && (e && at.alternate !== null && re.delete(at.key === null ? oe : at.key), k = o(at, k, oe), ne === null ? Y = at : ne.sibling = at, ne = at);
      return e && re.forEach(function(Rn) {
        return t(S, Rn);
      }), Qe && zn(S, oe), Y;
    }
    function G(S, k, E, F) {
      var Y = X(E);
      if (typeof Y != "function") throw Error(s(150));
      if (E = Y.call(E), E == null) throw Error(s(151));
      for (var ne = Y = null, re = k, oe = k = 0, at = null, Le = E.next(); re !== null && !Le.done; oe++, Le = E.next()) {
        re.index > oe ? (at = re, re = null) : at = re.sibling;
        var Rn = L(S, re, Le.value, F);
        if (Rn === null) {
          re === null && (re = at);
          break;
        }
        e && re && Rn.alternate === null && t(S, re), k = o(Rn, k, oe), ne === null ? Y = Rn : ne.sibling = Rn, ne = Rn, re = at;
      }
      if (Le.done) return n(
        S,
        re
      ), Qe && zn(S, oe), Y;
      if (re === null) {
        for (; !Le.done; oe++, Le = E.next()) Le = O(S, Le.value, F), Le !== null && (k = o(Le, k, oe), ne === null ? Y = Le : ne.sibling = Le, ne = Le);
        return Qe && zn(S, oe), Y;
      }
      for (re = r(S, re); !Le.done; oe++, Le = E.next()) Le = V(re, S, oe, Le.value, F), Le !== null && (e && Le.alternate !== null && re.delete(Le.key === null ? oe : Le.key), k = o(Le, k, oe), ne === null ? Y = Le : ne.sibling = Le, ne = Le);
      return e && re.forEach(function(wh) {
        return t(S, wh);
      }), Qe && zn(S, oe), Y;
    }
    function Ze(S, k, E, F) {
      if (typeof E == "object" && E !== null && E.type === de && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case fe:
            e: {
              for (var Y = E.key, ne = k; ne !== null; ) {
                if (ne.key === Y) {
                  if (Y = E.type, Y === de) {
                    if (ne.tag === 7) {
                      n(S, ne.sibling), k = l(ne, E.props.children), k.return = S, S = k;
                      break e;
                    }
                  } else if (ne.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === Ve && su(Y) === ne.type) {
                    n(S, ne.sibling), k = l(ne, E.props), k.ref = Jr(S, ne, E), k.return = S, S = k;
                    break e;
                  }
                  n(S, ne);
                  break;
                } else t(S, ne);
                ne = ne.sibling;
              }
              E.type === de ? (k = Gn(E.props.children, S.mode, F, E.key), k.return = S, S = k) : (F = xs(E.type, E.key, E.props, null, S.mode, F), F.ref = Jr(S, k, E), F.return = S, S = F);
            }
            return f(S);
          case Ee:
            e: {
              for (ne = E.key; k !== null; ) {
                if (k.key === ne) if (k.tag === 4 && k.stateNode.containerInfo === E.containerInfo && k.stateNode.implementation === E.implementation) {
                  n(S, k.sibling), k = l(k, E.children || []), k.return = S, S = k;
                  break e;
                } else {
                  n(S, k);
                  break;
                }
                else t(S, k);
                k = k.sibling;
              }
              k = xa(E, S.mode, F), k.return = S, S = k;
            }
            return f(S);
          case Ve:
            return ne = E._init, Ze(S, k, ne(E._payload), F);
        }
        if (Se(E)) return K(S, k, E, F);
        if (X(E)) return G(S, k, E, F);
        Yi(S, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, k !== null && k.tag === 6 ? (n(S, k.sibling), k = l(k, E), k.return = S, S = k) : (n(S, k), k = ka(E, S.mode, F), k.return = S, S = k), f(S)) : n(S, k);
    }
    return Ze;
  }
  var dr = lu(!0), au = lu(!1), Xi = xn(null), Ji = null, hr = null, Cl = null;
  function Pl() {
    Cl = hr = Ji = null;
  }
  function Rl(e) {
    var t = Xi.current;
    Ge(Xi), e._currentValue = t;
  }
  function Ll(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function pr(e, t) {
    Ji = e, Cl = hr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (wt = !0), e.firstContext = null);
  }
  function At(e) {
    var t = e._currentValue;
    if (Cl !== e) if (e = { context: e, memoizedValue: t, next: null }, hr === null) {
      if (Ji === null) throw Error(s(308));
      hr = e, Ji.dependencies = { lanes: 0, firstContext: e };
    } else hr = hr.next = e;
    return t;
  }
  var Dn = null;
  function Al(e) {
    Dn === null ? Dn = [e] : Dn.push(e);
  }
  function ou(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Al(t)) : (n.next = l.next, l.next = n), t.interleaved = n, an(e, r);
  }
  function an(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var jn = !1;
  function Il(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function uu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function on(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function En(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Ce & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, an(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Al(r)) : (t.next = l.next, l.next = t), r.interleaved = t, an(e, n);
  }
  function Zi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, bs(e, n);
    }
  }
  function cu(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = f : o = o.next = f, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function es(e, t, n, r) {
    var l = e.updateQueue;
    jn = !1;
    var o = l.firstBaseUpdate, f = l.lastBaseUpdate, m = l.shared.pending;
    if (m !== null) {
      l.shared.pending = null;
      var g = m, N = g.next;
      g.next = null, f === null ? o = N : f.next = N, f = g;
      var A = e.alternate;
      A !== null && (A = A.updateQueue, m = A.lastBaseUpdate, m !== f && (m === null ? A.firstBaseUpdate = N : m.next = N, A.lastBaseUpdate = g));
    }
    if (o !== null) {
      var O = l.baseState;
      f = 0, A = N = g = null, m = o;
      do {
        var L = m.lane, V = m.eventTime;
        if ((r & L) === L) {
          A !== null && (A = A.next = {
            eventTime: V,
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          });
          e: {
            var K = e, G = m;
            switch (L = t, V = n, G.tag) {
              case 1:
                if (K = G.payload, typeof K == "function") {
                  O = K.call(V, O, L);
                  break e;
                }
                O = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = G.payload, L = typeof K == "function" ? K.call(V, O, L) : K, L == null) break e;
                O = D({}, O, L);
                break e;
              case 2:
                jn = !0;
            }
          }
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, L = l.effects, L === null ? l.effects = [m] : L.push(m));
        } else V = { eventTime: V, lane: L, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, A === null ? (N = A = V, g = O) : A = A.next = V, f |= L;
        if (m = m.next, m === null) {
          if (m = l.shared.pending, m === null) break;
          L = m, m = L.next, L.next = null, l.lastBaseUpdate = L, l.shared.pending = null;
        }
      } while (!0);
      if (A === null && (g = O), l.baseState = g, l.firstBaseUpdate = N, l.lastBaseUpdate = A, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          f |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      Un |= f, e.lanes = f, e.memoizedState = O;
    }
  }
  function fu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(s(191, l));
        l.call(r);
      }
    }
  }
  var Zr = {}, Yt = xn(Zr), ei = xn(Zr), ti = xn(Zr);
  function Bn(e) {
    if (e === Zr) throw Error(s(174));
    return e;
  }
  function Ol(e, t) {
    switch (He(ti, t), He(ei, e), He(Yt, Zr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ie(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ie(t, e);
    }
    Ge(Yt), He(Yt, t);
  }
  function mr() {
    Ge(Yt), Ge(ei), Ge(ti);
  }
  function du(e) {
    Bn(ti.current);
    var t = Bn(Yt.current), n = Ie(t, e.type);
    t !== n && (He(ei, e), He(Yt, n));
  }
  function Fl(e) {
    ei.current === e && (Ge(Yt), Ge(ei));
  }
  var be = xn(0);
  function ts(e) {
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
  var $l = [];
  function zl() {
    for (var e = 0; e < $l.length; e++) $l[e]._workInProgressVersionPrimary = null;
    $l.length = 0;
  }
  var ns = te.ReactCurrentDispatcher, Dl = te.ReactCurrentBatchConfig, Vn = 0, qe = null, tt = null, st = null, rs = !1, ni = !1, ri = 0, Hd = 0;
  function ht() {
    throw Error(s(321));
  }
  function Bl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function Vl(e, t, n, r, l, o) {
    if (Vn = o, qe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ns.current = e === null || e.memoizedState === null ? Qd : bd, e = n(r, l), ni) {
      o = 0;
      do {
        if (ni = !1, ri = 0, 25 <= o) throw Error(s(301));
        o += 1, st = tt = null, t.updateQueue = null, ns.current = qd, e = n(r, l);
      } while (ni);
    }
    if (ns.current = ls, t = tt !== null && tt.next !== null, Vn = 0, st = tt = qe = null, rs = !1, t) throw Error(s(300));
    return e;
  }
  function Ul() {
    var e = ri !== 0;
    return ri = 0, e;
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
  function ii(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Hl(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = tt, l = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var f = l.next;
        l.next = o.next, o.next = f;
      }
      r.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, r = r.baseState;
      var m = f = null, g = null, N = o;
      do {
        var A = N.lane;
        if ((Vn & A) === A) g !== null && (g = g.next = { lane: 0, action: N.action, hasEagerState: N.hasEagerState, eagerState: N.eagerState, next: null }), r = N.hasEagerState ? N.eagerState : e(r, N.action);
        else {
          var O = {
            lane: A,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          };
          g === null ? (m = g = O, f = r) : g = g.next = O, qe.lanes |= A, Un |= A;
        }
        N = N.next;
      } while (N !== null && N !== o);
      g === null ? f = r : g.next = m, zt(r, t.memoizedState) || (wt = !0), t.memoizedState = r, t.baseState = f, t.baseQueue = g, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, qe.lanes |= o, Un |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Wl(e) {
    var t = It(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var f = l = l.next;
      do
        o = e(o, f.action), f = f.next;
      while (f !== l);
      zt(o, t.memoizedState) || (wt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function hu() {
  }
  function pu(e, t) {
    var n = qe, r = It(), l = t(), o = !zt(r.memoizedState, l);
    if (o && (r.memoizedState = l, wt = !0), r = r.queue, Kl(gu.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || st !== null && st.memoizedState.tag & 1) {
      if (n.flags |= 2048, si(9, vu.bind(null, n, r, l, t), void 0, null), lt === null) throw Error(s(349));
      (Vn & 30) !== 0 || mu(n, t, l);
    }
    return l;
  }
  function mu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function vu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, yu(t) && ku(e);
  }
  function gu(e, t, n) {
    return n(function() {
      yu(t) && ku(e);
    });
  }
  function yu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function ku(e) {
    var t = an(e, 1);
    t !== null && Ht(t, e, 1, -1);
  }
  function xu(e) {
    var t = Xt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ii, lastRenderedState: e }, t.queue = e, e = e.dispatch = Gd.bind(null, qe, e), [t.memoizedState, e];
  }
  function si(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function wu() {
    return It().memoizedState;
  }
  function is(e, t, n, r) {
    var l = Xt();
    qe.flags |= e, l.memoizedState = si(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ss(e, t, n, r) {
    var l = It();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (tt !== null) {
      var f = tt.memoizedState;
      if (o = f.destroy, r !== null && Bl(r, f.deps)) {
        l.memoizedState = si(t, n, o, r);
        return;
      }
    }
    qe.flags |= e, l.memoizedState = si(1 | t, n, o, r);
  }
  function Su(e, t) {
    return is(8390656, 8, e, t);
  }
  function Kl(e, t) {
    return ss(2048, 8, e, t);
  }
  function ju(e, t) {
    return ss(4, 2, e, t);
  }
  function Eu(e, t) {
    return ss(4, 4, e, t);
  }
  function _u(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Nu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ss(4, 4, _u.bind(null, t, e), n);
  }
  function Gl() {
  }
  function Tu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Mu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Cu(e, t, n) {
    return (Vn & 21) === 0 ? (e.baseState && (e.baseState = !1, wt = !0), e.memoizedState = n) : (zt(n, t) || (n = io(), qe.lanes |= n, Un |= n, e.baseState = !0), t);
  }
  function Wd(e, t) {
    var n = ze;
    ze = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Dl.transition;
    Dl.transition = {};
    try {
      e(!1), t();
    } finally {
      ze = n, Dl.transition = r;
    }
  }
  function Pu() {
    return It().memoizedState;
  }
  function Kd(e, t, n) {
    var r = Mn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ru(e)) Lu(t, n);
    else if (n = ou(e, t, n, r), n !== null) {
      var l = yt();
      Ht(n, e, r, l), Au(n, t, r);
    }
  }
  function Gd(e, t, n) {
    var r = Mn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Ru(e)) Lu(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var f = t.lastRenderedState, m = o(f, n);
        if (l.hasEagerState = !0, l.eagerState = m, zt(m, f)) {
          var g = t.interleaved;
          g === null ? (l.next = l, Al(t)) : (l.next = g.next, g.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = ou(e, t, l, r), n !== null && (l = yt(), Ht(n, e, r, l), Au(n, t, r));
    }
  }
  function Ru(e) {
    var t = e.alternate;
    return e === qe || t !== null && t === qe;
  }
  function Lu(e, t) {
    ni = rs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Au(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, bs(e, n);
    }
  }
  var ls = { readContext: At, useCallback: ht, useContext: ht, useEffect: ht, useImperativeHandle: ht, useInsertionEffect: ht, useLayoutEffect: ht, useMemo: ht, useReducer: ht, useRef: ht, useState: ht, useDebugValue: ht, useDeferredValue: ht, useTransition: ht, useMutableSource: ht, useSyncExternalStore: ht, useId: ht, unstable_isNewReconciler: !1 }, Qd = { readContext: At, useCallback: function(e, t) {
    return Xt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: At, useEffect: Su, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, is(
      4194308,
      4,
      _u.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return is(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return is(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Xt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Xt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Kd.bind(null, qe, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Xt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: xu, useDebugValue: Gl, useDeferredValue: function(e) {
    return Xt().memoizedState = e;
  }, useTransition: function() {
    var e = xu(!1), t = e[0];
    return e = Wd.bind(null, e[1]), Xt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = qe, l = Xt();
    if (Qe) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(s(349));
      (Vn & 30) !== 0 || mu(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, Su(gu.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, si(9, vu.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Xt(), t = lt.identifierPrefix;
    if (Qe) {
      var n = ln, r = sn;
      n = (r & ~(1 << 32 - $t(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ri++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Hd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, bd = {
    readContext: At,
    useCallback: Tu,
    useContext: At,
    useEffect: Kl,
    useImperativeHandle: Nu,
    useInsertionEffect: ju,
    useLayoutEffect: Eu,
    useMemo: Mu,
    useReducer: Hl,
    useRef: wu,
    useState: function() {
      return Hl(ii);
    },
    useDebugValue: Gl,
    useDeferredValue: function(e) {
      var t = It();
      return Cu(t, tt.memoizedState, e);
    },
    useTransition: function() {
      var e = Hl(ii)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: hu,
    useSyncExternalStore: pu,
    useId: Pu,
    unstable_isNewReconciler: !1
  }, qd = { readContext: At, useCallback: Tu, useContext: At, useEffect: Kl, useImperativeHandle: Nu, useInsertionEffect: ju, useLayoutEffect: Eu, useMemo: Mu, useReducer: Wl, useRef: wu, useState: function() {
    return Wl(ii);
  }, useDebugValue: Gl, useDeferredValue: function(e) {
    var t = It();
    return tt === null ? t.memoizedState = e : Cu(t, tt.memoizedState, e);
  }, useTransition: function() {
    var e = Wl(ii)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: hu, useSyncExternalStore: pu, useId: Pu, unstable_isNewReconciler: !1 };
  function Bt(e, t) {
    if (e && e.defaultProps) {
      t = D({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ql(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var as = { isMounted: function(e) {
    return (e = e._reactInternals) ? In(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), l = Mn(e), o = on(r, l);
    o.payload = t, n != null && (o.callback = n), t = En(e, o, l), t !== null && (Ht(t, e, l, r), Zi(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), l = Mn(e), o = on(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = En(e, o, l), t !== null && (Ht(t, e, l, r), Zi(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = yt(), r = Mn(e), l = on(n, r);
    l.tag = 2, t != null && (l.callback = t), t = En(e, l, r), t !== null && (Ht(t, e, r, n), Zi(t, e, r));
  } };
  function Iu(e, t, n, r, l, o, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, f) : t.prototype && t.prototype.isPureReactComponent ? !Kr(n, r) || !Kr(l, o) : !0;
  }
  function Ou(e, t, n) {
    var r = !1, l = wn, o = t.contextType;
    return typeof o == "object" && o !== null ? o = At(o) : (l = xt(t) ? Fn : dt.current, r = t.contextTypes, o = (r = r != null) ? or(e, l) : wn), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = as, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Fu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && as.enqueueReplaceState(t, t.state, null);
  }
  function bl(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Il(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = At(o) : (o = xt(t) ? Fn : dt.current, l.context = or(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ql(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && as.enqueueReplaceState(l, l.state, null), es(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function vr(e, t) {
    try {
      var n = "", r = t;
      do
        n += ge(r), r = r.return;
      while (r);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function ql(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Yl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Yd = typeof WeakMap == "function" ? WeakMap : Map;
  function $u(e, t, n) {
    n = on(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ps || (ps = !0, fa = r), Yl(e, t);
    }, n;
  }
  function zu(e, t, n) {
    n = on(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        Yl(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      Yl(e, t), typeof r != "function" && (Nn === null ? Nn = /* @__PURE__ */ new Set([this]) : Nn.add(this));
      var f = t.stack;
      this.componentDidCatch(t.value, { componentStack: f !== null ? f : "" });
    }), n;
  }
  function Du(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Yd();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = ch.bind(null, e, t, n), t.then(e, e));
  }
  function Bu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Vu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = on(-1, 1), t.tag = 2, En(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Xd = te.ReactCurrentOwner, wt = !1;
  function gt(e, t, n, r) {
    t.child = e === null ? au(t, null, n, r) : dr(t, e.child, n, r);
  }
  function Uu(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return pr(t, l), r = Vl(e, t, n, r, o, l), n = Ul(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Qe && n && El(t), t.flags |= 1, gt(e, t, r, l), t.child);
  }
  function Hu(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !ya(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Wu(e, t, o, r, l)) : (e = xs(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var f = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Kr, n(f, r) && e.ref === t.ref) return un(e, t, l);
    }
    return t.flags |= 1, e = Pn(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Wu(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Kr(o, r) && e.ref === t.ref) if (wt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (wt = !0);
      else return t.lanes = e.lanes, un(e, t, l);
    }
    return Xl(e, t, n, r, l);
  }
  function Ku(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, He(yr, Mt), Mt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, He(yr, Mt), Mt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, He(yr, Mt), Mt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, He(yr, Mt), Mt |= r;
    return gt(e, t, l, n), t.child;
  }
  function Gu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Xl(e, t, n, r, l) {
    var o = xt(n) ? Fn : dt.current;
    return o = or(t, o), pr(t, l), n = Vl(e, t, n, r, o, l), r = Ul(), e !== null && !wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Qe && r && El(t), t.flags |= 1, gt(e, t, n, l), t.child);
  }
  function Qu(e, t, n, r, l) {
    if (xt(n)) {
      var o = !0;
      Ki(t);
    } else o = !1;
    if (pr(t, l), t.stateNode === null) us(e, t), Ou(t, n, r), bl(t, n, r, l), r = !0;
    else if (e === null) {
      var f = t.stateNode, m = t.memoizedProps;
      f.props = m;
      var g = f.context, N = n.contextType;
      typeof N == "object" && N !== null ? N = At(N) : (N = xt(n) ? Fn : dt.current, N = or(t, N));
      var A = n.getDerivedStateFromProps, O = typeof A == "function" || typeof f.getSnapshotBeforeUpdate == "function";
      O || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (m !== r || g !== N) && Fu(t, f, r, N), jn = !1;
      var L = t.memoizedState;
      f.state = L, es(t, r, f, l), g = t.memoizedState, m !== r || L !== g || kt.current || jn ? (typeof A == "function" && (Ql(t, n, A, r), g = t.memoizedState), (m = jn || Iu(t, n, m, r, L, g, N)) ? (O || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = g), f.props = r, f.state = g, f.context = N, r = m) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      f = t.stateNode, uu(e, t), m = t.memoizedProps, N = t.type === t.elementType ? m : Bt(t.type, m), f.props = N, O = t.pendingProps, L = f.context, g = n.contextType, typeof g == "object" && g !== null ? g = At(g) : (g = xt(n) ? Fn : dt.current, g = or(t, g));
      var V = n.getDerivedStateFromProps;
      (A = typeof V == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (m !== O || L !== g) && Fu(t, f, r, g), jn = !1, L = t.memoizedState, f.state = L, es(t, r, f, l);
      var K = t.memoizedState;
      m !== O || L !== K || kt.current || jn ? (typeof V == "function" && (Ql(t, n, V, r), K = t.memoizedState), (N = jn || Iu(t, n, N, r, L, K, g) || !1) ? (A || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(r, K, g), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(r, K, g)), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = K), f.props = r, f.state = K, f.context = g, r = N) : (typeof f.componentDidUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Jl(e, t, n, r, o, l);
  }
  function Jl(e, t, n, r, l, o) {
    Gu(e, t);
    var f = (t.flags & 128) !== 0;
    if (!r && !f) return l && Jo(t, n, !1), un(e, t, o);
    r = t.stateNode, Xd.current = t;
    var m = f && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && f ? (t.child = dr(t, e.child, null, o), t.child = dr(t, null, m, o)) : gt(e, t, m, o), t.memoizedState = r.state, l && Jo(t, n, !0), t.child;
  }
  function bu(e) {
    var t = e.stateNode;
    t.pendingContext ? Yo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Yo(e, t.context, !1), Ol(e, t.containerInfo);
  }
  function qu(e, t, n, r, l) {
    return fr(), Ml(l), t.flags |= 256, gt(e, t, n, r), t.child;
  }
  var Zl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ea(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Yu(e, t, n) {
    var r = t.pendingProps, l = be.current, o = !1, f = (t.flags & 128) !== 0, m;
    if ((m = f) || (m = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), m ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), He(be, l & 1), e === null)
      return Tl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (f = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, f = { mode: "hidden", children: f }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = f) : o = ws(f, r, 0, null), e = Gn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ea(n), t.memoizedState = Zl, e) : ta(t, f));
    if (l = e.memoizedState, l !== null && (m = l.dehydrated, m !== null)) return Jd(e, t, f, r, m, l, n);
    if (o) {
      o = r.fallback, f = t.mode, l = e.child, m = l.sibling;
      var g = { mode: "hidden", children: r.children };
      return (f & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = g, t.deletions = null) : (r = Pn(l, g), r.subtreeFlags = l.subtreeFlags & 14680064), m !== null ? o = Pn(m, o) : (o = Gn(o, f, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, f = e.child.memoizedState, f = f === null ? ea(n) : { baseLanes: f.baseLanes | n, cachePool: null, transitions: f.transitions }, o.memoizedState = f, o.childLanes = e.childLanes & ~n, t.memoizedState = Zl, r;
    }
    return o = e.child, e = o.sibling, r = Pn(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ta(e, t) {
    return t = ws({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function os(e, t, n, r) {
    return r !== null && Ml(r), dr(t, e.child, null, n), e = ta(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Jd(e, t, n, r, l, o, f) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = ql(Error(s(422))), os(e, t, f, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = ws({ mode: "visible", children: r.children }, l, 0, null), o = Gn(o, l, f, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && dr(t, e.child, null, f), t.child.memoizedState = ea(f), t.memoizedState = Zl, o);
    if ((t.mode & 1) === 0) return os(e, t, f, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var m = r.dgst;
      return r = m, o = Error(s(419)), r = ql(o, r, void 0), os(e, t, f, r);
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
        l = (l & (r.suspendedLanes | f)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, an(e, l), Ht(r, e, l, -1));
      }
      return ga(), r = ql(Error(s(421))), os(e, t, f, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = fh.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Tt = kn(l.nextSibling), Nt = t, Qe = !0, Dt = null, e !== null && (Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = $n, sn = e.id, ln = e.overflow, $n = t), t = ta(t, r.children), t.flags |= 4096, t);
  }
  function Xu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ll(e.return, t, n);
  }
  function na(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function Ju(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if (gt(e, t, r.children, n), r = be.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Xu(e, n, t);
        else if (e.tag === 19) Xu(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ts(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), na(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ts(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        na(t, !0, n, null, o);
        break;
      case "together":
        na(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function us(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function un(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Un |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = Pn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Pn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Zd(e, t, n) {
    switch (t.tag) {
      case 3:
        bu(t), fr();
        break;
      case 5:
        du(t);
        break;
      case 1:
        xt(t.type) && Ki(t);
        break;
      case 4:
        Ol(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        He(Xi, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (He(be, be.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Yu(e, t, n) : (He(be, be.current & 1), e = un(e, t, n), e !== null ? e.sibling : null);
        He(be, be.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Ju(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), He(be, be.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Ku(e, t, n);
    }
    return un(e, t, n);
  }
  var Zu, ra, ec, tc;
  Zu = function(e, t) {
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
  }, ra = function() {
  }, ec = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Bn(Yt.current);
      var o = null;
      switch (n) {
        case "input":
          l = ue(e, l), r = ue(e, r), o = [];
          break;
        case "select":
          l = D({}, l, { value: void 0 }), r = D({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = Ne(e, l), r = Ne(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ui);
      }
      it(n, r);
      var f;
      n = null;
      for (N in l) if (!r.hasOwnProperty(N) && l.hasOwnProperty(N) && l[N] != null) if (N === "style") {
        var m = l[N];
        for (f in m) m.hasOwnProperty(f) && (n || (n = {}), n[f] = "");
      } else N !== "dangerouslySetInnerHTML" && N !== "children" && N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && N !== "autoFocus" && (d.hasOwnProperty(N) ? o || (o = []) : (o = o || []).push(N, null));
      for (N in r) {
        var g = r[N];
        if (m = l?.[N], r.hasOwnProperty(N) && g !== m && (g != null || m != null)) if (N === "style") if (m) {
          for (f in m) !m.hasOwnProperty(f) || g && g.hasOwnProperty(f) || (n || (n = {}), n[f] = "");
          for (f in g) g.hasOwnProperty(f) && m[f] !== g[f] && (n || (n = {}), n[f] = g[f]);
        } else n || (o || (o = []), o.push(
          N,
          n
        )), n = g;
        else N === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, m = m ? m.__html : void 0, g != null && m !== g && (o = o || []).push(N, g)) : N === "children" ? typeof g != "string" && typeof g != "number" || (o = o || []).push(N, "" + g) : N !== "suppressContentEditableWarning" && N !== "suppressHydrationWarning" && (d.hasOwnProperty(N) ? (g != null && N === "onScroll" && Ke("scroll", e), o || m === g || (o = [])) : (o = o || []).push(N, g));
      }
      n && (o = o || []).push("style", n);
      var N = o;
      (t.updateQueue = N) && (t.flags |= 4);
    }
  }, tc = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function li(e, t) {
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
  function eh(e, t, n) {
    var r = t.pendingProps;
    switch (_l(t), t.tag) {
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
        return xt(t.type) && Wi(), pt(t), null;
      case 3:
        return r = t.stateNode, mr(), Ge(kt), Ge(dt), zl(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (qi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Dt !== null && (pa(Dt), Dt = null))), ra(e, t), pt(t), null;
      case 5:
        Fl(t);
        var l = Bn(ti.current);
        if (n = t.type, e !== null && t.stateNode != null) ec(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return pt(t), null;
          }
          if (e = Bn(Yt.current), qi(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[qt] = t, r[Yr] = o, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Qr.length; l++) Ke(Qr[l], r);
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
                b(r, o), Ke("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, Ke("invalid", r);
                break;
              case "textarea":
                Ue(r, o), Ke("invalid", r);
            }
            it(n, o), l = null;
            for (var f in o) if (o.hasOwnProperty(f)) {
              var m = o[f];
              f === "children" ? typeof m == "string" ? r.textContent !== m && (o.suppressHydrationWarning !== !0 && Vi(r.textContent, m, e), l = ["children", m]) : typeof m == "number" && r.textContent !== "" + m && (o.suppressHydrationWarning !== !0 && Vi(
                r.textContent,
                m,
                e
              ), l = ["children", "" + m]) : d.hasOwnProperty(f) && m != null && f === "onScroll" && Ke("scroll", r);
            }
            switch (n) {
              case "input":
                J(r), he(r, o, !0);
                break;
              case "textarea":
                J(r), Zt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Ui);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            f = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = f.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = f.createElement(n, { is: r.is }) : (e = f.createElement(n), n === "select" && (f = e, r.multiple ? f.multiple = !0 : r.size && (f.size = r.size))) : e = f.createElementNS(e, n), e[qt] = t, e[Yr] = r, Zu(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < Qr.length; l++) Ke(Qr[l], e);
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
                  b(e, r), l = ue(e, r), Ke("invalid", e);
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
              for (o in m) if (m.hasOwnProperty(o)) {
                var g = m[o];
                o === "style" ? ve(e, g) : o === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, g != null && Ct(e, g)) : o === "children" ? typeof g == "string" ? (n !== "textarea" || g !== "") && Kt(e, g) : typeof g == "number" && Kt(e, "" + g) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (d.hasOwnProperty(o) ? g != null && o === "onScroll" && Ke("scroll", e) : g != null && Z(e, o, g, f));
              }
              switch (n) {
                case "input":
                  J(e), he(e, r, !1);
                  break;
                case "textarea":
                  J(e), Zt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + we(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? Re(e, !!r.multiple, o, !1) : r.defaultValue != null && Re(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Ui);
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
        if (e && t.stateNode != null) tc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = Bn(ti.current), Bn(Yt.current), qi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[qt] = t, (o = r.nodeValue !== n) && (e = Nt, e !== null)) switch (e.tag) {
              case 3:
                Vi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Vi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[qt] = t, t.stateNode = r;
        }
        return pt(t), null;
      case 13:
        if (Ge(be), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Qe && Tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) iu(), fr(), t.flags |= 98560, o = !1;
          else if (o = qi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(s(317));
              o[qt] = t;
            } else fr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            pt(t), o = !1;
          } else Dt !== null && (pa(Dt), Dt = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (be.current & 1) !== 0 ? nt === 0 && (nt = 3) : ga())), t.updateQueue !== null && (t.flags |= 4), pt(t), null);
      case 4:
        return mr(), ra(e, t), e === null && br(t.stateNode.containerInfo), pt(t), null;
      case 10:
        return Rl(t.type._context), pt(t), null;
      case 17:
        return xt(t.type) && Wi(), pt(t), null;
      case 19:
        if (Ge(be), o = t.memoizedState, o === null) return pt(t), null;
        if (r = (t.flags & 128) !== 0, f = o.rendering, f === null) if (r) li(o, !1);
        else {
          if (nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (f = ts(e), f !== null) {
              for (t.flags |= 128, li(o, !1), r = f.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, f = o.alternate, f === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = f.childLanes, o.lanes = f.lanes, o.child = f.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = f.memoizedProps, o.memoizedState = f.memoizedState, o.updateQueue = f.updateQueue, o.type = f.type, e = f.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return He(be, be.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Je() > kr && (t.flags |= 128, r = !0, li(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ts(f), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), li(o, !0), o.tail === null && o.tailMode === "hidden" && !f.alternate && !Qe) return pt(t), null;
          } else 2 * Je() - o.renderingStartTime > kr && n !== 1073741824 && (t.flags |= 128, r = !0, li(o, !1), t.lanes = 4194304);
          o.isBackwards ? (f.sibling = t.child, t.child = f) : (n = o.last, n !== null ? n.sibling = f : t.child = f, o.last = f);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Je(), t.sibling = null, n = be.current, He(be, r ? n & 1 | 2 : n & 1), t) : (pt(t), null);
      case 22:
      case 23:
        return va(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Mt & 1073741824) !== 0 && (pt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function th(e, t) {
    switch (_l(t), t.tag) {
      case 1:
        return xt(t.type) && Wi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return mr(), Ge(kt), Ge(dt), zl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Fl(t), null;
      case 13:
        if (Ge(be), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          fr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ge(be), null;
      case 4:
        return mr(), null;
      case 10:
        return Rl(t.type._context), null;
      case 22:
      case 23:
        return va(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var cs = !1, mt = !1, nh = typeof WeakSet == "function" ? WeakSet : Set, W = null;
  function gr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Xe(e, t, r);
    }
    else n.current = null;
  }
  function ia(e, t, n) {
    try {
      n();
    } catch (r) {
      Xe(e, t, r);
    }
  }
  var nc = !1;
  function rh(e, t) {
    if (vl = Pi, e = Io(), ol(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var f = 0, m = -1, g = -1, N = 0, A = 0, O = e, L = null;
          t: for (; ; ) {
            for (var V; O !== n || l !== 0 && O.nodeType !== 3 || (m = f + l), O !== o || r !== 0 && O.nodeType !== 3 || (g = f + r), O.nodeType === 3 && (f += O.nodeValue.length), (V = O.firstChild) !== null; )
              L = O, O = V;
            for (; ; ) {
              if (O === e) break t;
              if (L === n && ++N === l && (m = f), L === o && ++A === r && (g = f), (V = O.nextSibling) !== null) break;
              O = L, L = O.parentNode;
            }
            O = V;
          }
          n = m === -1 || g === -1 ? null : { start: m, end: g };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (gl = { focusedElem: e, selectionRange: n }, Pi = !1, W = t; W !== null; ) if (t = W, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, W = e;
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
              var G = K.memoizedProps, Ze = K.memoizedState, S = t.stateNode, k = S.getSnapshotBeforeUpdate(t.elementType === t.type ? G : Bt(t.type, G), Ze);
              S.__reactInternalSnapshotBeforeUpdate = k;
            }
            break;
          case 3:
            var E = t.stateNode.containerInfo;
            E.nodeType === 1 ? E.textContent = "" : E.nodeType === 9 && E.documentElement && E.removeChild(E.documentElement);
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
    return K = nc, nc = !1, K;
  }
  function ai(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && ia(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function fs(e, t) {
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
  function sa(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function rc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, rc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[qt], delete t[Yr], delete t[wl], delete t[Dd], delete t[Bd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ic(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function sc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ic(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function la(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ui));
    else if (r !== 4 && (e = e.child, e !== null)) for (la(e, t, n), e = e.sibling; e !== null; ) la(e, t, n), e = e.sibling;
  }
  function aa(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (aa(e, t, n), e = e.sibling; e !== null; ) aa(e, t, n), e = e.sibling;
  }
  var ut = null, Vt = !1;
  function _n(e, t, n) {
    for (n = n.child; n !== null; ) lc(e, t, n), n = n.sibling;
  }
  function lc(e, t, n) {
    if (bt && typeof bt.onCommitFiberUnmount == "function") try {
      bt.onCommitFiberUnmount(Ei, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || gr(n, t);
      case 6:
        var r = ut, l = Vt;
        ut = null, _n(e, t, n), ut = r, Vt = l, ut !== null && (Vt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && (Vt ? (e = ut, n = n.stateNode, e.nodeType === 8 ? xl(e.parentNode, n) : e.nodeType === 1 && xl(e, n), Dr(e)) : xl(ut, n.stateNode));
        break;
      case 4:
        r = ut, l = Vt, ut = n.stateNode.containerInfo, Vt = !0, _n(e, t, n), ut = r, Vt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, f = o.destroy;
            o = o.tag, f !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && ia(n, t, f), l = l.next;
          } while (l !== r);
        }
        _n(e, t, n);
        break;
      case 1:
        if (!mt && (gr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (m) {
          Xe(n, t, m);
        }
        _n(e, t, n);
        break;
      case 21:
        _n(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (mt = (r = mt) || n.memoizedState !== null, _n(e, t, n), mt = r) : _n(e, t, n);
        break;
      default:
        _n(e, t, n);
    }
  }
  function ac(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new nh()), t.forEach(function(r) {
        var l = dh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Ut(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, f = t, m = f;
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
        lc(o, f, l), ut = null, Vt = !1;
        var g = l.alternate;
        g !== null && (g.return = null), l.return = null;
      } catch (N) {
        Xe(l, t, N);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) oc(t, e), t = t.sibling;
  }
  function oc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Ut(t, e), Jt(e), r & 4) {
          try {
            ai(3, e, e.return), fs(3, e);
          } catch (G) {
            Xe(e, e.return, G);
          }
          try {
            ai(5, e, e.return);
          } catch (G) {
            Xe(e, e.return, G);
          }
        }
        break;
      case 1:
        Ut(t, e), Jt(e), r & 512 && n !== null && gr(n, n.return);
        break;
      case 5:
        if (Ut(t, e), Jt(e), r & 512 && n !== null && gr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Kt(l, "");
          } catch (G) {
            Xe(e, e.return, G);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, f = n !== null ? n.memoizedProps : o, m = e.type, g = e.updateQueue;
          if (e.updateQueue = null, g !== null) try {
            m === "input" && o.type === "radio" && o.name != null && se(l, o), ot(m, f);
            var N = ot(m, o);
            for (f = 0; f < g.length; f += 2) {
              var A = g[f], O = g[f + 1];
              A === "style" ? ve(l, O) : A === "dangerouslySetInnerHTML" ? Ct(l, O) : A === "children" ? Kt(l, O) : Z(l, A, O, N);
            }
            switch (m) {
              case "input":
                q(l, o);
                break;
              case "textarea":
                rt(l, o);
                break;
              case "select":
                var L = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var V = o.value;
                V != null ? Re(l, !!o.multiple, V, !1) : L !== !!o.multiple && (o.defaultValue != null ? Re(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : Re(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[Yr] = o;
          } catch (G) {
            Xe(e, e.return, G);
          }
        }
        break;
      case 6:
        if (Ut(t, e), Jt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (G) {
            Xe(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Ut(t, e), Jt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Dr(t.containerInfo);
        } catch (G) {
          Xe(e, e.return, G);
        }
        break;
      case 4:
        Ut(t, e), Jt(e);
        break;
      case 13:
        Ut(t, e), Jt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ca = Je())), r & 4 && ac(e);
        break;
      case 22:
        if (A = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (N = mt) || A, Ut(t, e), mt = N) : Ut(t, e), Jt(e), r & 8192) {
          if (N = e.memoizedState !== null, (e.stateNode.isHidden = N) && !A && (e.mode & 1) !== 0) for (W = e, A = e.child; A !== null; ) {
            for (O = W = A; W !== null; ) {
              switch (L = W, V = L.child, L.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ai(4, L, L.return);
                  break;
                case 1:
                  gr(L, L.return);
                  var K = L.stateNode;
                  if (typeof K.componentWillUnmount == "function") {
                    r = L, n = L.return;
                    try {
                      t = r, K.props = t.memoizedProps, K.state = t.memoizedState, K.componentWillUnmount();
                    } catch (G) {
                      Xe(r, n, G);
                    }
                  }
                  break;
                case 5:
                  gr(L, L.return);
                  break;
                case 22:
                  if (L.memoizedState !== null) {
                    fc(O);
                    continue;
                  }
              }
              V !== null ? (V.return = L, W = V) : fc(O);
            }
            A = A.sibling;
          }
          e: for (A = null, O = e; ; ) {
            if (O.tag === 5) {
              if (A === null) {
                A = O;
                try {
                  l = O.stateNode, N ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (m = O.stateNode, g = O.memoizedProps.style, f = g != null && g.hasOwnProperty("display") ? g.display : null, m.style.display = Fe("display", f));
                } catch (G) {
                  Xe(e, e.return, G);
                }
              }
            } else if (O.tag === 6) {
              if (A === null) try {
                O.stateNode.nodeValue = N ? "" : O.memoizedProps;
              } catch (G) {
                Xe(e, e.return, G);
              }
            } else if ((O.tag !== 22 && O.tag !== 23 || O.memoizedState === null || O === e) && O.child !== null) {
              O.child.return = O, O = O.child;
              continue;
            }
            if (O === e) break e;
            for (; O.sibling === null; ) {
              if (O.return === null || O.return === e) break e;
              A === O && (A = null), O = O.return;
            }
            A === O && (A = null), O.sibling.return = O.return, O = O.sibling;
          }
        }
        break;
      case 19:
        Ut(t, e), Jt(e), r & 4 && ac(e);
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
            if (ic(n)) {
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
            var o = sc(e);
            aa(e, o, l);
            break;
          case 3:
          case 4:
            var f = r.stateNode.containerInfo, m = sc(e);
            la(e, m, f);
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
  function ih(e, t, n) {
    W = e, uc(e);
  }
  function uc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; W !== null; ) {
      var l = W, o = l.child;
      if (l.tag === 22 && r) {
        var f = l.memoizedState !== null || cs;
        if (!f) {
          var m = l.alternate, g = m !== null && m.memoizedState !== null || mt;
          m = cs;
          var N = mt;
          if (cs = f, (mt = g) && !N) for (W = l; W !== null; ) f = W, g = f.child, f.tag === 22 && f.memoizedState !== null ? dc(l) : g !== null ? (g.return = f, W = g) : dc(l);
          for (; o !== null; ) W = o, uc(o), o = o.sibling;
          W = l, cs = m, mt = N;
        }
        cc(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, W = o) : cc(e);
    }
  }
  function cc(e) {
    for (; W !== null; ) {
      var t = W;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              mt || fs(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !mt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && fu(t, o, r);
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
                fu(t, f, n);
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
                    var O = A.dehydrated;
                    O !== null && Dr(O);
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
          mt || t.flags & 512 && sa(t);
        } catch (L) {
          Xe(t, t.return, L);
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
  function fc(e) {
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
  function dc(e) {
    for (; W !== null; ) {
      var t = W;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              fs(4, t);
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
            var o = t.return;
            try {
              sa(t);
            } catch (g) {
              Xe(t, o, g);
            }
            break;
          case 5:
            var f = t.return;
            try {
              sa(t);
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
  var sh = Math.ceil, ds = te.ReactCurrentDispatcher, oa = te.ReactCurrentOwner, Ot = te.ReactCurrentBatchConfig, Ce = 0, lt = null, et = null, ct = 0, Mt = 0, yr = xn(0), nt = 0, oi = null, Un = 0, hs = 0, ua = 0, ui = null, St = null, ca = 0, kr = 1 / 0, cn = null, ps = !1, fa = null, Nn = null, ms = !1, Tn = null, vs = 0, ci = 0, da = null, gs = -1, ys = 0;
  function yt() {
    return (Ce & 6) !== 0 ? Je() : gs !== -1 ? gs : gs = Je();
  }
  function Mn(e) {
    return (e.mode & 1) === 0 ? 1 : (Ce & 2) !== 0 && ct !== 0 ? ct & -ct : Ud.transition !== null ? (ys === 0 && (ys = io()), ys) : (e = ze, e !== 0 || (e = window.event, e = e === void 0 ? 16 : po(e.type)), e);
  }
  function Ht(e, t, n, r) {
    if (50 < ci) throw ci = 0, da = null, Error(s(185));
    Ir(e, n, r), ((Ce & 2) === 0 || e !== lt) && (e === lt && ((Ce & 2) === 0 && (hs |= n), nt === 4 && Cn(e, ct)), jt(e, r), n === 1 && Ce === 0 && (t.mode & 1) === 0 && (kr = Je() + 500, Gi && Sn()));
  }
  function jt(e, t) {
    var n = e.callbackNode;
    Uf(e, t);
    var r = Ti(e, e === lt ? ct : 0);
    if (r === 0) n !== null && to(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && to(n), t === 1) e.tag === 0 ? Vd(pc.bind(null, e)) : Zo(pc.bind(null, e)), $d(function() {
        (Ce & 6) === 0 && Sn();
      }), n = null;
      else {
        switch (so(r)) {
          case 1:
            n = Ks;
            break;
          case 4:
            n = no;
            break;
          case 16:
            n = ji;
            break;
          case 536870912:
            n = ro;
            break;
          default:
            n = ji;
        }
        n = Sc(n, hc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function hc(e, t) {
    if (gs = -1, ys = 0, (Ce & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (xr() && e.callbackNode !== n) return null;
    var r = Ti(e, e === lt ? ct : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ks(e, r);
    else {
      t = r;
      var l = Ce;
      Ce |= 2;
      var o = vc();
      (lt !== e || ct !== t) && (cn = null, kr = Je() + 500, Wn(e, t));
      do
        try {
          oh();
          break;
        } catch (m) {
          mc(e, m);
        }
      while (!0);
      Pl(), ds.current = o, Ce = l, et !== null ? t = 0 : (lt = null, ct = 0, t = nt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Gs(e), l !== 0 && (r = l, t = ha(e, l))), t === 1) throw n = oi, Wn(e, 0), Cn(e, r), jt(e, Je()), n;
      if (t === 6) Cn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !lh(l) && (t = ks(e, r), t === 2 && (o = Gs(e), o !== 0 && (r = o, t = ha(e, o))), t === 1)) throw n = oi, Wn(e, 0), Cn(e, r), jt(e, Je()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            Kn(e, St, cn);
            break;
          case 3:
            if (Cn(e, r), (r & 130023424) === r && (t = ca + 500 - Je(), 10 < t)) {
              if (Ti(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                yt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = kl(Kn.bind(null, e, St, cn), t);
              break;
            }
            Kn(e, St, cn);
            break;
          case 4:
            if (Cn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var f = 31 - $t(r);
              o = 1 << f, f = t[f], f > l && (l = f), r &= ~o;
            }
            if (r = l, r = Je() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * sh(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = kl(Kn.bind(null, e, St, cn), r);
              break;
            }
            Kn(e, St, cn);
            break;
          case 5:
            Kn(e, St, cn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return jt(e, Je()), e.callbackNode === n ? hc.bind(null, e) : null;
  }
  function ha(e, t) {
    var n = ui;
    return e.current.memoizedState.isDehydrated && (Wn(e, t).flags |= 256), e = ks(e, t), e !== 2 && (t = St, St = n, t !== null && pa(t)), e;
  }
  function pa(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function lh(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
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
  function Cn(e, t) {
    for (t &= ~ua, t &= ~hs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - $t(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function pc(e) {
    if ((Ce & 6) !== 0) throw Error(s(327));
    xr();
    var t = Ti(e, 0);
    if ((t & 1) === 0) return jt(e, Je()), null;
    var n = ks(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Gs(e);
      r !== 0 && (t = r, n = ha(e, r));
    }
    if (n === 1) throw n = oi, Wn(e, 0), Cn(e, t), jt(e, Je()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Kn(e, St, cn), jt(e, Je()), null;
  }
  function ma(e, t) {
    var n = Ce;
    Ce |= 1;
    try {
      return e(t);
    } finally {
      Ce = n, Ce === 0 && (kr = Je() + 500, Gi && Sn());
    }
  }
  function Hn(e) {
    Tn !== null && Tn.tag === 0 && (Ce & 6) === 0 && xr();
    var t = Ce;
    Ce |= 1;
    var n = Ot.transition, r = ze;
    try {
      if (Ot.transition = null, ze = 1, e) return e();
    } finally {
      ze = r, Ot.transition = n, Ce = t, (Ce & 6) === 0 && Sn();
    }
  }
  function va() {
    Mt = yr.current, Ge(yr);
  }
  function Wn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Fd(n)), et !== null) for (n = et.return; n !== null; ) {
      var r = n;
      switch (_l(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Wi();
          break;
        case 3:
          mr(), Ge(kt), Ge(dt), zl();
          break;
        case 5:
          Fl(r);
          break;
        case 4:
          mr();
          break;
        case 13:
          Ge(be);
          break;
        case 19:
          Ge(be);
          break;
        case 10:
          Rl(r.type._context);
          break;
        case 22:
        case 23:
          va();
      }
      n = n.return;
    }
    if (lt = e, et = e = Pn(e.current, null), ct = Mt = t, nt = 0, oi = null, ua = hs = Un = 0, St = ui = null, Dn !== null) {
      for (t = 0; t < Dn.length; t++) if (n = Dn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var f = o.next;
          o.next = l, r.next = f;
        }
        n.pending = r;
      }
      Dn = null;
    }
    return e;
  }
  function mc(e, t) {
    do {
      var n = et;
      try {
        if (Pl(), ns.current = ls, rs) {
          for (var r = qe.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          rs = !1;
        }
        if (Vn = 0, st = tt = qe = null, ni = !1, ri = 0, oa.current = null, n === null || n.return === null) {
          nt = 1, oi = t, et = null;
          break;
        }
        e: {
          var o = e, f = n.return, m = n, g = t;
          if (t = ct, m.flags |= 32768, g !== null && typeof g == "object" && typeof g.then == "function") {
            var N = g, A = m, O = A.tag;
            if ((A.mode & 1) === 0 && (O === 0 || O === 11 || O === 15)) {
              var L = A.alternate;
              L ? (A.updateQueue = L.updateQueue, A.memoizedState = L.memoizedState, A.lanes = L.lanes) : (A.updateQueue = null, A.memoizedState = null);
            }
            var V = Bu(f);
            if (V !== null) {
              V.flags &= -257, Vu(V, f, m, o, t), V.mode & 1 && Du(o, N, t), t = V, g = N;
              var K = t.updateQueue;
              if (K === null) {
                var G = /* @__PURE__ */ new Set();
                G.add(g), t.updateQueue = G;
              } else K.add(g);
              break e;
            } else {
              if ((t & 1) === 0) {
                Du(o, N, t), ga();
                break e;
              }
              g = Error(s(426));
            }
          } else if (Qe && m.mode & 1) {
            var Ze = Bu(f);
            if (Ze !== null) {
              (Ze.flags & 65536) === 0 && (Ze.flags |= 256), Vu(Ze, f, m, o, t), Ml(vr(g, m));
              break e;
            }
          }
          o = g = vr(g, m), nt !== 4 && (nt = 2), ui === null ? ui = [o] : ui.push(o), o = f;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var S = $u(o, g, t);
                cu(o, S);
                break e;
              case 1:
                m = g;
                var k = o.type, E = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof k.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (Nn === null || !Nn.has(E)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var F = zu(o, m, t);
                  cu(o, F);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        yc(n);
      } catch (Y) {
        t = Y, et === n && n !== null && (et = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function vc() {
    var e = ds.current;
    return ds.current = ls, e === null ? ls : e;
  }
  function ga() {
    (nt === 0 || nt === 3 || nt === 2) && (nt = 4), lt === null || (Un & 268435455) === 0 && (hs & 268435455) === 0 || Cn(lt, ct);
  }
  function ks(e, t) {
    var n = Ce;
    Ce |= 2;
    var r = vc();
    (lt !== e || ct !== t) && (cn = null, Wn(e, t));
    do
      try {
        ah();
        break;
      } catch (l) {
        mc(e, l);
      }
    while (!0);
    if (Pl(), Ce = n, ds.current = r, et !== null) throw Error(s(261));
    return lt = null, ct = 0, nt;
  }
  function ah() {
    for (; et !== null; ) gc(et);
  }
  function oh() {
    for (; et !== null && !Af(); ) gc(et);
  }
  function gc(e) {
    var t = wc(e.alternate, e, Mt);
    e.memoizedProps = e.pendingProps, t === null ? yc(e) : et = t, oa.current = null;
  }
  function yc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = eh(n, t, Mt), n !== null) {
          et = n;
          return;
        }
      } else {
        if (n = th(n, t), n !== null) {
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
  function Kn(e, t, n) {
    var r = ze, l = Ot.transition;
    try {
      Ot.transition = null, ze = 1, uh(e, t, n, r);
    } finally {
      Ot.transition = l, ze = r;
    }
    return null;
  }
  function uh(e, t, n, r) {
    do
      xr();
    while (Tn !== null);
    if ((Ce & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (Hf(e, o), e === lt && (et = lt = null, ct = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ms || (ms = !0, Sc(ji, function() {
      return xr(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = Ot.transition, Ot.transition = null;
      var f = ze;
      ze = 1;
      var m = Ce;
      Ce |= 4, oa.current = null, rh(e, n), oc(n, e), Cd(gl), Pi = !!vl, gl = vl = null, e.current = n, ih(n), If(), Ce = m, ze = f, Ot.transition = o;
    } else e.current = n;
    if (ms && (ms = !1, Tn = e, vs = l), o = e.pendingLanes, o === 0 && (Nn = null), $f(n.stateNode), jt(e, Je()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (ps) throw ps = !1, e = fa, fa = null, e;
    return (vs & 1) !== 0 && e.tag !== 0 && xr(), o = e.pendingLanes, (o & 1) !== 0 ? e === da ? ci++ : (ci = 0, da = e) : ci = 0, Sn(), null;
  }
  function xr() {
    if (Tn !== null) {
      var e = so(vs), t = Ot.transition, n = ze;
      try {
        if (Ot.transition = null, ze = 16 > e ? 16 : e, Tn === null) var r = !1;
        else {
          if (e = Tn, Tn = null, vs = 0, (Ce & 6) !== 0) throw Error(s(331));
          var l = Ce;
          for (Ce |= 4, W = e.current; W !== null; ) {
            var o = W, f = o.child;
            if ((W.flags & 16) !== 0) {
              var m = o.deletions;
              if (m !== null) {
                for (var g = 0; g < m.length; g++) {
                  var N = m[g];
                  for (W = N; W !== null; ) {
                    var A = W;
                    switch (A.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ai(8, A, o);
                    }
                    var O = A.child;
                    if (O !== null) O.return = A, W = O;
                    else for (; W !== null; ) {
                      A = W;
                      var L = A.sibling, V = A.return;
                      if (rc(A), A === N) {
                        W = null;
                        break;
                      }
                      if (L !== null) {
                        L.return = V, W = L;
                        break;
                      }
                      W = V;
                    }
                  }
                }
                var K = o.alternate;
                if (K !== null) {
                  var G = K.child;
                  if (G !== null) {
                    K.child = null;
                    do {
                      var Ze = G.sibling;
                      G.sibling = null, G = Ze;
                    } while (G !== null);
                  }
                }
                W = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && f !== null) f.return = o, W = f;
            else e: for (; W !== null; ) {
              if (o = W, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  ai(9, o, o.return);
              }
              var S = o.sibling;
              if (S !== null) {
                S.return = o.return, W = S;
                break e;
              }
              W = o.return;
            }
          }
          var k = e.current;
          for (W = k; W !== null; ) {
            f = W;
            var E = f.child;
            if ((f.subtreeFlags & 2064) !== 0 && E !== null) E.return = f, W = E;
            else e: for (f = k; W !== null; ) {
              if (m = W, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    fs(9, m);
                }
              } catch (Y) {
                Xe(m, m.return, Y);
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
          if (Ce = l, Sn(), bt && typeof bt.onPostCommitFiberRoot == "function") try {
            bt.onPostCommitFiberRoot(Ei, e);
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
  function kc(e, t, n) {
    t = vr(n, t), t = $u(e, t, 1), e = En(e, t, 1), t = yt(), e !== null && (Ir(e, 1, t), jt(e, t));
  }
  function Xe(e, t, n) {
    if (e.tag === 3) kc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        kc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Nn === null || !Nn.has(r))) {
          e = vr(n, e), e = zu(t, e, 1), t = En(t, e, 1), e = yt(), t !== null && (Ir(t, 1, e), jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function ch(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = yt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ct & n) === n && (nt === 4 || nt === 3 && (ct & 130023424) === ct && 500 > Je() - ca ? Wn(e, 0) : ua |= n), jt(e, t);
  }
  function xc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ni, Ni <<= 1, (Ni & 130023424) === 0 && (Ni = 4194304)));
    var n = yt();
    e = an(e, t), e !== null && (Ir(e, t, n), jt(e, n));
  }
  function fh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), xc(e, n);
  }
  function dh(e, t) {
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
    r !== null && r.delete(t), xc(e, n);
  }
  var wc;
  wc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kt.current) wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return wt = !1, Zd(e, t, n);
      wt = (e.flags & 131072) !== 0;
    }
    else wt = !1, Qe && (t.flags & 1048576) !== 0 && eu(t, bi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        us(e, t), e = t.pendingProps;
        var l = or(t, dt.current);
        pr(t, n), l = Vl(null, t, r, e, l, n);
        var o = Ul();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, xt(r) ? (o = !0, Ki(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Il(t), l.updater = as, t.stateNode = l, l._reactInternals = t, bl(t, r, e, n), t = Jl(null, t, r, !0, o, n)) : (t.tag = 0, Qe && o && El(t), gt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (us(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = ph(r), e = Bt(r, e), l) {
            case 0:
              t = Xl(null, t, r, e, n);
              break e;
            case 1:
              t = Qu(null, t, r, e, n);
              break e;
            case 11:
              t = Uu(null, t, r, e, n);
              break e;
            case 14:
              t = Hu(null, t, r, Bt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Xl(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Qu(e, t, r, l, n);
      case 3:
        e: {
          if (bu(t), e === null) throw Error(s(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, uu(e, t), es(t, r, null, n);
          var f = t.memoizedState;
          if (r = f.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: f.cache, pendingSuspenseBoundaries: f.pendingSuspenseBoundaries, transitions: f.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = vr(Error(s(423)), t), t = qu(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = vr(Error(s(424)), t), t = qu(e, t, r, n, l);
            break e;
          } else for (Tt = kn(t.stateNode.containerInfo.firstChild), Nt = t, Qe = !0, Dt = null, n = au(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (fr(), r === l) {
              t = un(e, t, n);
              break e;
            }
            gt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return du(t), e === null && Tl(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, f = l.children, yl(r, l) ? f = null : o !== null && yl(r, o) && (t.flags |= 32), Gu(e, t), gt(e, t, f, n), t.child;
      case 6:
        return e === null && Tl(t), null;
      case 13:
        return Yu(e, t, n);
      case 4:
        return Ol(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = dr(t, null, r, n) : gt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Uu(e, t, r, l, n);
      case 7:
        return gt(e, t, t.pendingProps, n), t.child;
      case 8:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, f = l.value, He(Xi, r._currentValue), r._currentValue = f, o !== null) if (zt(o.value, f)) {
            if (o.children === l.children && !kt.current) {
              t = un(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var m = o.dependencies;
            if (m !== null) {
              f = o.child;
              for (var g = m.firstContext; g !== null; ) {
                if (g.context === r) {
                  if (o.tag === 1) {
                    g = on(-1, n & -n), g.tag = 2;
                    var N = o.updateQueue;
                    if (N !== null) {
                      N = N.shared;
                      var A = N.pending;
                      A === null ? g.next = g : (g.next = A.next, A.next = g), N.pending = g;
                    }
                  }
                  o.lanes |= n, g = o.alternate, g !== null && (g.lanes |= n), Ll(
                    o.return,
                    n,
                    t
                  ), m.lanes |= n;
                  break;
                }
                g = g.next;
              }
            } else if (o.tag === 10) f = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (f = o.return, f === null) throw Error(s(341));
              f.lanes |= n, m = f.alternate, m !== null && (m.lanes |= n), Ll(f, n, t), f = o.sibling;
            } else f = o.child;
            if (f !== null) f.return = o;
            else for (f = o; f !== null; ) {
              if (f === t) {
                f = null;
                break;
              }
              if (o = f.sibling, o !== null) {
                o.return = f.return, f = o;
                break;
              }
              f = f.return;
            }
            o = f;
          }
          gt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, pr(t, n), l = At(l), r = r(l), t.flags |= 1, gt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Bt(r, t.pendingProps), l = Bt(r.type, l), Hu(e, t, r, l, n);
      case 15:
        return Wu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), us(e, t), t.tag = 1, xt(r) ? (e = !0, Ki(t)) : e = !1, pr(t, n), Ou(t, r, l), bl(t, r, l, n), Jl(null, t, r, !0, e, n);
      case 19:
        return Ju(e, t, n);
      case 22:
        return Ku(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Sc(e, t) {
    return eo(e, t);
  }
  function hh(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(e, t, n, r) {
    return new hh(e, t, n, r);
  }
  function ya(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ph(e) {
    if (typeof e == "function") return ya(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Be) return 11;
      if (e === We) return 14;
    }
    return 2;
  }
  function Pn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Ft(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function xs(e, t, n, r, l, o) {
    var f = 2;
    if (r = e, typeof e == "function") ya(e) && (f = 1);
    else if (typeof e == "string") f = 5;
    else e: switch (e) {
      case de:
        return Gn(n.children, l, o, t);
      case U:
        f = 8, l |= 8;
        break;
      case le:
        return e = Ft(12, n, t, l | 2), e.elementType = le, e.lanes = o, e;
      case $e:
        return e = Ft(13, n, t, l), e.elementType = $e, e.lanes = o, e;
      case Ae:
        return e = Ft(19, n, t, l), e.elementType = Ae, e.lanes = o, e;
      case Te:
        return ws(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case xe:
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
    return t = Ft(f, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function Gn(e, t, n, r) {
    return e = Ft(7, e, r, t), e.lanes = n, e;
  }
  function ws(e, t, n, r) {
    return e = Ft(22, e, r, t), e.elementType = Te, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ka(e, t, n) {
    return e = Ft(6, e, null, t), e.lanes = n, e;
  }
  function xa(e, t, n) {
    return t = Ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function mh(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Qs(0), this.expirationTimes = Qs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Qs(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function wa(e, t, n, r, l, o, f, m, g) {
    return e = new mh(e, t, n, m, g), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ft(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Il(o), e;
  }
  function vh(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ee, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function jc(e) {
    if (!e) return wn;
    e = e._reactInternals;
    e: {
      if (In(e) !== e || e.tag !== 1) throw Error(s(170));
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
      if (xt(n)) return Xo(e, n, t);
    }
    return t;
  }
  function Ec(e, t, n, r, l, o, f, m, g) {
    return e = wa(n, r, !0, e, l, o, f, m, g), e.context = jc(null), n = e.current, r = yt(), l = Mn(n), o = on(r, l), o.callback = t ?? null, En(n, o, l), e.current.lanes = l, Ir(e, l, r), jt(e, r), e;
  }
  function Ss(e, t, n, r) {
    var l = t.current, o = yt(), f = Mn(l);
    return n = jc(n), t.context === null ? t.context = n : t.pendingContext = n, t = on(o, f), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = En(l, t, f), e !== null && (Ht(e, l, f, o), Zi(e, l, f)), f;
  }
  function js(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function _c(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Sa(e, t) {
    _c(e, t), (e = e.alternate) && _c(e, t);
  }
  function gh() {
    return null;
  }
  var Nc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ja(e) {
    this._internalRoot = e;
  }
  Es.prototype.render = ja.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Ss(e, t, null, null);
  }, Es.prototype.unmount = ja.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Hn(function() {
        Ss(null, e, null, null);
      }), t[nn] = null;
    }
  };
  function Es(e) {
    this._internalRoot = e;
  }
  Es.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = oo();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < vn.length && t !== 0 && t < vn[n].priority; n++) ;
      vn.splice(n, 0, e), n === 0 && fo(e);
    }
  };
  function Ea(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function _s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Tc() {
  }
  function yh(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var N = js(f);
          o.call(N);
        };
      }
      var f = Ec(t, r, e, 0, null, !1, !1, "", Tc);
      return e._reactRootContainer = f, e[nn] = f.current, br(e.nodeType === 8 ? e.parentNode : e), Hn(), f;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var m = r;
      r = function() {
        var N = js(g);
        m.call(N);
      };
    }
    var g = wa(e, 0, !1, null, null, !1, !1, "", Tc);
    return e._reactRootContainer = g, e[nn] = g.current, br(e.nodeType === 8 ? e.parentNode : e), Hn(function() {
      Ss(t, g, n, r);
    }), g;
  }
  function Ns(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var f = o;
      if (typeof l == "function") {
        var m = l;
        l = function() {
          var g = js(f);
          m.call(g);
        };
      }
      Ss(t, f, e, l);
    } else f = yh(n, t, e, l, r);
    return js(f);
  }
  lo = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Ar(t.pendingLanes);
          n !== 0 && (bs(t, n | 1), jt(t, Je()), (Ce & 6) === 0 && (kr = Je() + 500, Sn()));
        }
        break;
      case 13:
        Hn(function() {
          var r = an(e, 1);
          if (r !== null) {
            var l = yt();
            Ht(r, e, 1, l);
          }
        }), Sa(e, 1);
    }
  }, qs = function(e) {
    if (e.tag === 13) {
      var t = an(e, 134217728);
      if (t !== null) {
        var n = yt();
        Ht(t, e, 134217728, n);
      }
      Sa(e, 134217728);
    }
  }, ao = function(e) {
    if (e.tag === 13) {
      var t = Mn(e), n = an(e, t);
      if (n !== null) {
        var r = yt();
        Ht(n, e, t, r);
      }
      Sa(e, t);
    }
  }, oo = function() {
    return ze;
  }, uo = function(e, t) {
    var n = ze;
    try {
      return ze = e, t();
    } finally {
      ze = n;
    }
  }, An = function(e, t, n) {
    switch (t) {
      case "input":
        if (q(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Hi(r);
              if (!l) throw Error(s(90));
              B(r), q(r, l);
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
  }, Qa = ma, ba = Hn;
  var kh = { usingClientEntryPoint: !1, Events: [Xr, lr, Hi, Ka, Ga, ma] }, fi = { findFiberByHostInstance: On, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, xh = { bundleType: fi.bundleType, version: fi.version, rendererPackageName: fi.rendererPackageName, rendererConfig: fi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: te.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ja(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: fi.findFiberByHostInstance || gh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ts = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ts.isDisabled && Ts.supportsFiber) try {
      Ei = Ts.inject(xh), bt = Ts;
    } catch {
    }
  }
  return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = kh, Et.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ea(t)) throw Error(s(200));
    return vh(e, t, null, n);
  }, Et.createRoot = function(e, t) {
    if (!Ea(e)) throw Error(s(299));
    var n = !1, r = "", l = Nc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = wa(e, 1, !1, null, null, n, !1, r, l), e[nn] = t.current, br(e.nodeType === 8 ? e.parentNode : e), new ja(t);
  }, Et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = Ja(t), e = e === null ? null : e.stateNode, e;
  }, Et.flushSync = function(e) {
    return Hn(e);
  }, Et.hydrate = function(e, t, n) {
    if (!_s(t)) throw Error(s(200));
    return Ns(null, e, t, !0, n);
  }, Et.hydrateRoot = function(e, t, n) {
    if (!Ea(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, o = "", f = Nc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (f = n.onRecoverableError)), t = Ec(t, null, e, 1, n ?? null, l, !1, o, f), e[nn] = t.current, br(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Es(t);
  }, Et.render = function(e, t, n) {
    if (!_s(t)) throw Error(s(200));
    return Ns(null, e, t, !1, n);
  }, Et.unmountComponentAtNode = function(e) {
    if (!_s(e)) throw Error(s(40));
    return e._reactRootContainer ? (Hn(function() {
      Ns(null, null, e, !1, function() {
        e._reactRootContainer = null, e[nn] = null;
      });
    }), !0) : !1;
  }, Et.unstable_batchedUpdates = ma, Et.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!_s(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return Ns(e, t, n, !1, r);
  }, Et.version = "18.3.1-next-f1338f8080-20240426", Et;
}
var Oc;
function Ch() {
  if (Oc) return Ta.exports;
  Oc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), Ta.exports = Mh(), Ta.exports;
}
var Fc;
function Ph() {
  if (Fc) return Ms;
  Fc = 1;
  var a = Ch();
  return Ms.createRoot = a.createRoot, Ms.hydrateRoot = a.hydrateRoot, Ms;
}
var Rh = Ph();
const Lh = /audio\s*session|category/i, Ah = /fully active|not active|inactive|focus|detached/i;
function Zc(a, i = globalThis.navigator) {
  const s = a;
  if (s?.name !== "InvalidStateError" || !ef(i)) return !1;
  const u = typeof s.message == "string" ? s.message : "";
  return Lh.test(u) ? !0 : !Ah.test(u);
}
function ef(a) {
  return a?.audioSession;
}
function $a(a, i) {
  try {
    return a.type = i, !0;
  } catch {
    return !1;
  }
}
function tf(a) {
  try {
    return a.type;
  } catch {
    return "";
  }
}
let Is = null;
function $c(a) {
  a.ended || (a.ended = !0, Is === a && (Is = null), a.page?.removeEventListener?.("pagehide", a.leave), tf(a.session) === a.expected && $a(a.session, !a.previous || a.previous === "play-and-record" ? "auto" : a.previous));
}
function Ih(a = globalThis.navigator, i = globalThis) {
  const s = ef(a);
  if (!s) {
    let p = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      p = !0;
    }, get released() {
      return p;
    } };
  }
  let u = Is;
  if (!u || u.ended || u.session !== s) {
    const p = { session: s, page: i, previous: tf(s), expected: "", holders: 0, ended: !1, leave: () => $c(p) };
    i?.addEventListener?.("pagehide", p.leave), u = Is = p;
  }
  const d = u;
  d.holders++, $a(s, "auto") && (d.expected = "auto");
  let h = !1;
  return {
    retryWithPlayAndRecord: () => h || d.ended || !$a(s, "play-and-record") ? !1 : (d.expected = "play-and-record", !0),
    release: () => {
      h || (h = !0, !d.ended && --d.holders <= 0 && $c(d));
    },
    get released() {
      return h || d.ended;
    }
  };
}
const Oh = (() => {
  const a = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, p = 7, v = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], y = ["e", "B", "G", "D", "A", "E"], j = ["ohut e", "B", "G", "D", "A", "paksu E"], _ = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], w = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], T = {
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
  }, I = 0, C = M.rail, P = 42, H = 54, Q = 34, Z = 11, te = (I + C) / 2, fe = P + (u.length - 1) * Q + 30, Ee = (z) => C + z * H, de = (z) => z === 0 ? te : Ee(z) - H / 2, U = (z) => P + z * Q;
  let le = 0;
  function xe({ count: z, cell: J, row: B, firstY: ee, dimmed: ue = [] }) {
    const b = M.rail, se = b + z * J, q = ee - B * 0.46, he = ee + B * 5.46, pe = (Ne) => b + (Ne - 0.5) * J, Se = "neck-" + ++le;
    let Re = `<defs><linearGradient id="${Se}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${M.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Se}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${M.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${b}" y="${q}" width="${z * J}" height="${he - q}" rx="3" fill="url(#${Se}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Ne = 1; Ne <= z; Ne++) {
      const Ue = b + Ne * J, rt = Ne % 12 === 0;
      Re += `<text x="${pe(Ne)}" y="${q - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${Ne}</text>
        <line x1="${Ue}" y1="${q}" x2="${Ue}" y2="${he}" stroke="${M.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Re += `<rect x="${b}" y="${q}" width="4" height="${he - q}" rx="1.5" fill="url(#${Se}-nut)"/>`;
    for (const Ne of M.markers.filter((Ue) => Ue <= z))
      for (const Ue of Ne % 12 ? [2.5] : [1.5, 3.5])
        Re += `<circle cx="${pe(Ne)}" cy="${ee + Ue * B}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return y.forEach((Ne, Ue) => {
      const rt = ee + Ue * B;
      Re += `<line x1="${b}" x2="${se}" y1="${rt}" y2="${rt}" stroke="${M.string}" stroke-width="${1 + Ue * 0.32}" opacity="${ue[Ue] ? ".35" : 0.49 + Ue * 0.06}"/>`;
    }), Re;
  }
  function Me(z, J, B) {
    const ee = i.indexOf(a[z][0]) + Number(B.slice(-1)) - 1, ue = ee % i.length, b = s[ue] + 12 * Math.floor(ee / i.length), se = z + J - b;
    return i[ue] + (se < 0 ? "♭" : "♯").repeat(Math.abs(se));
  }
  function Be(z) {
    return [...z.base, ...z.add].sort((J, B) => J[0] - B[0]);
  }
  function $e(z, J, B) {
    const ee = J + (B ? 1 : 0), ue = v[ee % v.length], b = Math.min(...ue.map(([Se]) => Se)), se = Math.max(...ue.map(([, Se]) => Se));
    let pe = (z - d % 12 + 12) % 12 - (B ? 8 : 5) + 12 * Math.floor(ee / v.length);
    return b + pe < 0 && (pe += 12), se + pe > h.pentatonic && (pe -= 12), {
      strings: ue.map((Se) => Se.map((Re) => Re + pe)),
      start: b + pe,
      end: se + pe
    };
  }
  function Ae(z, J, B) {
    const ee = B[J], ue = (z + ee - d % 12 + 12) % 12, b = d + ue - ee, se = u.map((q, he) => {
      const pe = J + (u.length - 1 - he) * 3;
      return [pe, pe + 1, pe + 2].map((Se) => {
        const Re = Math.floor(Se / B.length), Ne = B[Se % B.length];
        return b + Ne + 12 * Re - q;
      });
    });
    return {
      strings: se,
      start: Math.min(...se.map((q) => q[0])),
      end: Math.max(...se.map((q) => q.at(-1)))
    };
  }
  function We(z, J) {
    const B = [], ee = Math.ceil(-z.end / 12) * 12;
    for (let b = ee; z.start + b <= J; b += 12) {
      const se = z.strings.map((he) => he.map((pe) => pe + b).filter((pe) => pe >= 0 && pe <= J)), q = se.flat();
      B.push({
        strings: se,
        start: Math.min(...q),
        end: Math.max(...q),
        partial: z.start + b < 0 || z.end + b > J
      });
    }
    const ue = B.filter((b) => !b.partial);
    return ue.length ? ue : B;
  }
  function Ve(z) {
    return Be(z).length === p;
  }
  function Te(z, J, B) {
    const ee = Ve(J);
    z.querySelector('[value="3nps"]').disabled = !ee, z.value = ee ? B ?? "3nps" : "pentatonic";
  }
  function $(z, J, B, ee, ue) {
    const b = Be(J).map(([se]) => se);
    return ee.map((se) => {
      const q = se - 1, he = B === "3nps" ? Ae(z, q, b) : $e(z, q, J.base === w), pe = ue === void 0 ? [he] : We(he, ue);
      return { number: se, positions: pe };
    });
  }
  function X(z, J) {
    const B = z.getBoundingClientRect(), ee = z.querySelectorAll(J);
    let ue = 1 / 0;
    ee.forEach((b) => {
      const se = b.getBoundingClientRect();
      let q = 0;
      se.left < B.left ? q = se.left - B.left - 8 : se.right > B.right && (q = se.right - B.right + 8), Math.abs(q) < Math.abs(ue) && (ue = q);
    }), Number.isFinite(ue) && (z.scrollLeft += ue);
  }
  function D(z, J = !1) {
    const B = z === "3nps" ? p : v.length;
    return Array.from({ length: B }, (ee, ue) => {
      const b = ue + 1;
      return '<label class="box-toggle" data-box="' + b + '"><input type="checkbox" value="' + b + '"' + (J && ue === 0 ? " checked" : "") + "> Boksi " + b + "</label>";
    }).join("");
  }
  function x(z, J) {
    const B = Be(J), ee = new Map(B.map(([b, se]) => [b, Me(z, b, se)])), ue = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return B.flatMap(([b, se]) => ue.flatMap(({ suffix: q, base: he }) => {
      const pe = he.map(([Se]) => ee.get((b + Se) % 12));
      return pe.every(Boolean) ? {
        root: (z + b) % 12,
        degree: Number(String(se).replace(/\D/g, "")),
        name: pe[0] + q,
        notes: pe,
        base: he,
        add: []
      } : [];
    }));
  }
  function R(z, J) {
    const B = z.base.map(([b]) => (z.root + b) % 12), ee = u.map((b) => {
      const se = [];
      for (let q = 0; q <= J; q++) {
        const he = (b + q) % 12;
        B.includes(he) && se.push({ fret: q, pitch: he });
      }
      return se;
    }), ue = [];
    for (let b = 0; b <= ee.length - 3; b++)
      for (const se of ee[b])
        for (const q of ee[b + 1])
          if (se.pitch !== q.pitch)
            for (const he of ee[b + 2]) {
              if (he.pitch === se.pitch || he.pitch === q.pitch) continue;
              const pe = [se.fret, q.fret, he.fret], Se = Math.min(...pe), Re = Math.max(...pe);
              if (Re - Se > 3) continue;
              const Ne = Array(u.length).fill(null);
              Ne.splice(b, 3, ...pe), ue.push({ strings: Ne, low: Se, high: Re });
            }
    return ue.sort((b, se) => b.high - se.high || b.low - se.low);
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
  function ge(z, J) {
    const B = ae[z + ":" + J];
    if (B) return { frets: B, barre: null };
    let ee = null;
    return ce.forEach(({ string: ue, openPC: b, shapes: se }) => {
      const q = se[J];
      if (!q) return;
      let he = (z - b + 12) % 12;
      if (he + Math.min(...q.filter((Re) => Re !== null)) < 0 && (he += 12), ee && ee.fret <= he) return;
      const pe = q.map((Re) => Re === null ? null : he + Re), Se = he > 0 && q.at(-1) === 0 ? { fret: he, from: ue, to: q.length - 1 } : null;
      ee = { fret: he, frets: pe, barre: Se };
    }), ee && { frets: ee.frets, barre: ee.barre };
  }
  function ye(z, { frets: J, barre: B }, ee) {
    const pe = [...u].reverse(), Se = J.filter((Ie) => Ie > 0), Ne = !Se.length || Math.max(...Se) <= 4 && (J.includes(0) || Math.min(...Se) === 1) ? 1 : Math.min(...Se), Ue = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - Ne) * 18 + 18 / 2, Zt = 102;
    let vt = '<svg class="chord-svg" viewBox="0 0 108 ' + (Zt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ee + "-ote paksusta kielestä ohueen: " + J.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      vt += '<line class="' + (Ie === 0 && Ne === 1 ? "nut" : "fret") + '" x1="' + Ue(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + Ue(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return J.forEach((Ie, Ye) => {
      vt += '<line class="string" x1="' + Ue(Ye) + '" y1="30" x2="' + Ue(Ye) + '" y2="' + Zt + '"/>';
    }), Ne > 1 && (vt += '<text class="fret-label" x="15" y="' + (rt(Ne) + 4) + '">' + Ne + "</text>"), B && (vt += '<rect class="barre" x="' + (Ue(B.from) - 6.5) + '" y="' + (rt(B.fret) - 6.5) + '" width="' + ((B.to - B.from) * 14 + 13) + '" height="13" rx="6.5"/>'), J.forEach((Ie, Ye) => {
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
  function _e(z, J) {
    const B = new URLSearchParams(location.search), ee = a.indexOf(B.get("toonikka")), ue = B.get("asteikko");
    return {
      rootPC: ee === -1 ? z : ee,
      scaleId: Object.hasOwn(T, ue) ? ue : J
    };
  }
  function we(z, J, B) {
    return z + "?" + new URLSearchParams({ toonikka: a[J], asteikko: B });
  }
  function Pe(z, J, B, {
    boxes: ee = [],
    onlyBoxNotes: ue = !1,
    automatic: b = !0,
    focusDegree: se = "",
    grip: q = null,
    barre: he = null,
    label: pe = a[z] + " " + J.name,
    notes: Se = null,
    targets: Re = !1,
    muteFret: Ne = null
  } = {}) {
    const rt = Ee(B) + 2, Zt = b ? 680 : Math.ceil(rt * 0.64), vt = ee.flatMap((Fe) => Fe.positions), Ie = {};
    J.base.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !1 }), J.add.forEach(([Fe, ve]) => Ie[(z + Fe) % 12] = { deg: ve, added: !0 });
    const Ye = u.map((Fe, ve) => !!q && q[ve] === null), Ct = !!q && Ne !== null, Kt = j.filter((Fe, ve) => Ye[ve]).reverse(), en = pe + ". " + B + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Kt.length ? " Soittamatta jäävät kielet: " + Kt.join(", ") + "." : "");
    let Oe = '<svg viewBox="0 0 ' + rt + " " + fe + '" style="min-width:' + Zt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Re ? "group" : "img") + '" aria-label="' + en + '">';
    if (Oe += xe({
      count: B,
      cell: H,
      row: Q,
      firstY: P,
      dimmed: Ye.map((Fe) => Fe && !Ct)
    }), ee.forEach(({ number: Fe, positions: ve }) => {
      ve.forEach((me) => {
        const it = me.partial ? "box-highlight box-partial" : "box-highlight";
        Oe += '<g class="' + it + '" data-box="' + Fe + '" aria-hidden="true">';
        const ot = me.strings.find((Pt) => Pt.length), tn = (de(ot[0]) + de(ot.at(-1))) / 2;
        Oe += '<text class="box-number" x="' + tn + '" y="' + (fe - 2) + '">' + Fe + "</text>", me.strings.forEach((Pt, An) => {
          if (!Pt.length) return;
          const Gt = de(Pt[0]) - 16, Qt = de(Pt.at(-1)) - de(Pt[0]) + 32;
          Oe += '<rect class="box-band" x="' + Gt + '" y="' + (U(An) - 14) + '" width="' + Qt + '" height="28" rx="14"/>';
        }), Oe += "</g>";
      });
    }), u.forEach((Fe, ve) => {
      const me = U(ve);
      Ye[ve] && !Ct ? Oe += '<text class="muted-mark" x="' + te + '" y="' + (me + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[ve] && Ne === 0 || (Oe += '<line x1="' + (I + 4) + '" y1="' + me + '" x2="' + (C - 4) + '" y2="' + me + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Oe += '<text x="7" y="' + (me + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + y[ve] + "</text>";
    }), q && he && he.fret >= 1 && he.fret <= B) {
      const Fe = U(he.from), ve = U(he.to), me = Math.min(Fe, ve) - 6, it = Math.max(Fe, ve) + 6;
      Oe += '<rect class="barre-indicator" x="' + (de(he.fret) - 7) + '" y="' + me + '" width="14" height="' + (it - me) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Re && (Oe += '<g class="fret-targets">', u.forEach((Fe, ve) => {
      for (let me = 0; me <= B; me++) {
        const it = me ? j[ve] + "-kieli, " + me + ". nauha" : "vapaa " + j[ve] + "-kieli", ot = me ? H : C;
        Oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ve + '" data-fret="' + me + '" data-midi="' + (Fe + me) + '" aria-label="' + it + '" x="' + (de(me) - ot / 2) + '" y="' + (U(ve) - Q / 2) + '" width="' + ot + '" height="' + Q + '" fill="transparent"/>';
      }
    }), Oe += "</g>"), (Se ?? []).forEach(({ string: Fe, fret: ve, label: me, kind: it }) => {
      Oe += '<g class="octave-note octave-' + it + '">', Oe += '<circle cx="' + de(ve) + '" cy="' + U(Fe) + '" r="' + Z + '"/>', Oe += '<text x="' + de(ve) + '" y="' + (U(Fe) + 3.5) + '" font-size="' + (me.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + me + "</text>", Oe += "</g>";
    }), q && (Oe += '<g class="grip-notes">'), (Se ? [] : u).forEach((Fe, ve) => {
      for (let me = 0; me <= B; me++) {
        const it = (Fe + me) % 12;
        if (!(it in Ie) || q && q[ve] !== me || ue && !vt.some(({ strings: Qt }) => {
          const Jn = Qt[ve];
          return Jn.length > 0 && me >= Jn[0] && me <= Jn.at(-1);
        })) continue;
        const ot = Ie[it], tn = ot.deg === "1", Pt = ot.added ? "#f0a13c" : tn ? "#4b2fd6" : "#6d4aff", An = ot.added ? "#1a1430" : "#fff";
        ot.deg === se && (Oe += '<circle class="focus-note" cx="' + de(me) + '" cy="' + U(ve) + '" r="14.5"/>');
        const Gt = q ? ' data-string="' + (ve + 1) + '" data-fret="' + me + '" data-degree="' + ot.deg + '"' : "";
        Oe += "<circle" + Gt + ' cx="' + de(me) + '" cy="' + U(ve) + '" r="' + Z + '" fill="' + Pt + '" stroke="' + (tn ? "#fff" : "#1a1430") + '" stroke-width="' + (tn ? 2.5 : 1) + '"/>', Oe += '<text x="' + de(me) + '" y="' + (U(ve) + 3.5) + '" font-size="' + (ot.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + An + '" text-anchor="middle">' + ot.deg + "</text>";
      }
    }), q && (Oe += "</g>"), Ct && Ye.forEach((Fe, ve) => {
      if (!Fe) return;
      const me = de(Ne), it = U(ve);
      Oe += '<g class="muted-mark grip-mute" data-string="' + (ve + 1) + '" data-fret="' + Ne + '">', Oe += '<circle cx="' + me + '" cy="' + it + '" r="9" fill="' + (Ne === 0 ? "#2a2338" : "#231a12") + '"/>', Oe += '<text x="' + me + '" y="' + (it + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Oe += "</g>";
    }), Oe += "</svg>", Oe;
  }
  return {
    neckStyle: M,
    neckSurface: xe,
    STRING_NAMES: y,
    CHROM: a,
    OPEN_PITCHES: u,
    PENT_MAJ: w,
    SCALES: T,
    noteName: Me,
    scaleNotes: Be,
    scaleTriads: x,
    triadGrips: R,
    chordGrip: ge,
    renderChordDiagram: ye,
    selectionFromURL: _e,
    selectionHref: we,
    renderBoard: Pe,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: Ve,
    syncBoxSystem: Te,
    fingeringBoxes: $,
    boxOptions: D,
    revealPositions: X
  };
})();
globalThis.MusicMapFretboard = Oh;
function Pa(a) {
  return 440 * Math.pow(2, (a - 69) / 12);
}
function Fh(a) {
  return 69 + 12 * Math.log2(a / 440);
}
function $h(a) {
  const i = Fh(a), s = Math.round(i), u = (i - s) * 100;
  return { midi: s, cents: u };
}
const Nr = globalThis.MusicMapFretboard, zh = (a) => (a % 12 + 12) % 12, Dh = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Bh = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Vh = (a, i = !1, s = !1) => (i ? Bh : Dh)[zh(a)] + (s ? Math.floor(a / 12) - 1 : ""), Os = ["ohut E", "B", "G", "D", "A", "paksu E"], Uh = (a) => a === 0 ? "vapaa kieli" : `${a}. nauha`, Hh = (a, i) => ({ string: a, fret: i, midi: Nr.OPEN_PITCHES[a] + i });
function Wh(a, i, s) {
  return [...a].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, s - i + 1) }, (d, h) => Hh(u, i + h)));
}
const hi = (a) => `${a.string}:${a.fret}`, Kh = 4e3;
class Ra extends Error {
  name = "MicSetupError";
}
async function Gh(a, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Ra("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = Ih();
  let d;
  try {
    d = await Qh(s, u);
  } catch (p) {
    throw u.release(), p;
  }
  if (u.released)
    throw d.getTracks().forEach((p) => p.stop()), new Ra("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let h;
  try {
    if (h = i ? i() : new AudioContext(), h.state !== "running") {
      let _;
      await Promise.race([
        h.resume(),
        new Promise((w, T) => {
          _ = setTimeout(() => T(new Ra("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Kh);
        })
      ]).finally(() => clearTimeout(_));
    }
    const p = h.createMediaStreamSource(d), v = h, y = d.getAudioTracks?.()[0] ?? d.getTracks()[0], j = y?.getSettings?.() ?? {};
    return {
      context: h,
      source: p,
      stream: d,
      label: y?.label ?? "",
      deviceId: j.deviceId ?? "",
      channelCount: j.channelCount ?? 1,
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
async function Qh(a, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(a);
  } catch (s) {
    if (!Zc(s) || !i.retryWithPlayAndRecord()) throw s;
    return navigator.mediaDevices.getUserMedia(a);
  }
}
async function bh() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var La, zc;
function qh() {
  if (zc) return La;
  zc = 1;
  function a(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var s = new Array(this.size * 2), u = 0; u < s.length; u += 2) {
      const j = Math.PI * u / this.size;
      s[u] = Math.cos(j), s[u + 1] = -Math.sin(j);
    }
    this.table = s;
    for (var d = 0, h = 1; this.size > h; h <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var p = 0; p < this._bitrev.length; p++) {
      this._bitrev[p] = 0;
      for (var v = 0; v < this._width; v += 2) {
        var y = this._width - v - 2;
        this._bitrev[p] |= (p >>> v & 3) << y;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return La = a, a.prototype.fromComplexArray = function(s, u) {
    for (var d = u || new Array(s.length >>> 1), h = 0; h < s.length; h += 2)
      d[h >>> 1] = s[h];
    return d;
  }, a.prototype.createComplexArray = function() {
    const s = new Array(this._csize);
    for (var u = 0; u < s.length; u++)
      s[u] = 0;
    return s;
  }, a.prototype.toComplexArray = function(s, u) {
    for (var d = u || this.createComplexArray(), h = 0; h < d.length; h += 2)
      d[h] = s[h >>> 1], d[h + 1] = 0;
    return d;
  }, a.prototype.completeSpectrum = function(s) {
    for (var u = this._csize, d = u >>> 1, h = 2; h < d; h += 2)
      s[u - h] = s[h], s[u - h + 1] = -s[h + 1];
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
    for (var d = 0; d < s.length; d++)
      s[d] /= this.size;
    this._out = null, this._data = null;
  }, a.prototype._transform4 = function() {
    var s = this._out, u = this._csize, d = this._width, h = 1 << d, p = u / h << 1, v, y, j = this._bitrev;
    if (p === 4)
      for (v = 0, y = 0; v < u; v += p, y++) {
        const P = j[y];
        this._singleTransform2(v, P, h);
      }
    else
      for (v = 0, y = 0; v < u; v += p, y++) {
        const P = j[y];
        this._singleTransform4(v, P, h);
      }
    var _ = this._inv ? -1 : 1, w = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      p = u / h << 1;
      var T = p >>> 2;
      for (v = 0; v < u; v += p)
        for (var M = v + T, I = v, C = 0; I < M; I += 2, C += h) {
          const P = I, H = P + T, Q = H + T, Z = Q + T, te = s[P], fe = s[P + 1], Ee = s[H], de = s[H + 1], U = s[Q], le = s[Q + 1], xe = s[Z], Me = s[Z + 1], Be = te, $e = fe, Ae = w[C], We = _ * w[C + 1], Ve = Ee * Ae - de * We, Te = Ee * We + de * Ae, $ = w[2 * C], X = _ * w[2 * C + 1], D = U * $ - le * X, x = U * X + le * $, R = w[3 * C], ae = _ * w[3 * C + 1], ce = xe * R - Me * ae, ge = xe * ae + Me * R, ye = Be + D, _e = $e + x, we = Be - D, Pe = $e - x, z = Ve + ce, J = Te + ge, B = _ * (Ve - ce), ee = _ * (Te - ge), ue = ye + z, b = _e + J, se = ye - z, q = _e - J, he = we + ee, pe = Pe - B, Se = we - ee, Re = Pe + B;
          s[P] = ue, s[P + 1] = b, s[H] = he, s[H + 1] = pe, s[Q] = se, s[Q + 1] = q, s[Z] = Se, s[Z + 1] = Re;
        }
    }
  }, a.prototype._singleTransform2 = function(s, u, d) {
    const h = this._out, p = this._data, v = p[u], y = p[u + 1], j = p[u + d], _ = p[u + d + 1], w = v + j, T = y + _, M = v - j, I = y - _;
    h[s] = w, h[s + 1] = T, h[s + 2] = M, h[s + 3] = I;
  }, a.prototype._singleTransform4 = function(s, u, d) {
    const h = this._out, p = this._data, v = this._inv ? -1 : 1, y = d * 2, j = d * 3, _ = p[u], w = p[u + 1], T = p[u + d], M = p[u + d + 1], I = p[u + y], C = p[u + y + 1], P = p[u + j], H = p[u + j + 1], Q = _ + I, Z = w + C, te = _ - I, fe = w - C, Ee = T + P, de = M + H, U = v * (T - P), le = v * (M - H), xe = Q + Ee, Me = Z + de, Be = te + le, $e = fe - U, Ae = Q - Ee, We = Z - de, Ve = te - le, Te = fe + U;
    h[s] = xe, h[s + 1] = Me, h[s + 2] = Be, h[s + 3] = $e, h[s + 4] = Ae, h[s + 5] = We, h[s + 6] = Ve, h[s + 7] = Te;
  }, a.prototype._realTransform4 = function() {
    var s = this._out, u = this._csize, d = this._width, h = 1 << d, p = u / h << 1, v, y, j = this._bitrev;
    if (p === 4)
      for (v = 0, y = 0; v < u; v += p, y++) {
        const me = j[y];
        this._singleRealTransform2(v, me >>> 1, h >>> 1);
      }
    else
      for (v = 0, y = 0; v < u; v += p, y++) {
        const me = j[y];
        this._singleRealTransform4(v, me >>> 1, h >>> 1);
      }
    var _ = this._inv ? -1 : 1, w = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      p = u / h << 1;
      var T = p >>> 1, M = T >>> 1, I = M >>> 1;
      for (v = 0; v < u; v += p)
        for (var C = 0, P = 0; C <= I; C += 2, P += h) {
          var H = v + C, Q = H + M, Z = Q + M, te = Z + M, fe = s[H], Ee = s[H + 1], de = s[Q], U = s[Q + 1], le = s[Z], xe = s[Z + 1], Me = s[te], Be = s[te + 1], $e = fe, Ae = Ee, We = w[P], Ve = _ * w[P + 1], Te = de * We - U * Ve, $ = de * Ve + U * We, X = w[2 * P], D = _ * w[2 * P + 1], x = le * X - xe * D, R = le * D + xe * X, ae = w[3 * P], ce = _ * w[3 * P + 1], ge = Me * ae - Be * ce, ye = Me * ce + Be * ae, _e = $e + x, we = Ae + R, Pe = $e - x, z = Ae - R, J = Te + ge, B = $ + ye, ee = _ * (Te - ge), ue = _ * ($ - ye), b = _e + J, se = we + B, q = Pe + ue, he = z - ee;
          if (s[H] = b, s[H + 1] = se, s[Q] = q, s[Q + 1] = he, C === 0) {
            var pe = _e - J, Se = we - B;
            s[Z] = pe, s[Z + 1] = Se;
            continue;
          }
          if (C !== I) {
            var Re = Pe, Ne = -z, Ue = _e, rt = -we, Zt = -_ * ue, vt = -_ * ee, Ie = -_ * B, Ye = -_ * J, Ct = Re + Zt, Kt = Ne + vt, en = Ue + Ye, Oe = rt - Ie, Fe = v + M - C, ve = v + T - C;
            s[Fe] = Ct, s[Fe + 1] = Kt, s[ve] = en, s[ve + 1] = Oe;
          }
        }
    }
  }, a.prototype._singleRealTransform2 = function(s, u, d) {
    const h = this._out, p = this._data, v = p[u], y = p[u + d], j = v + y, _ = v - y;
    h[s] = j, h[s + 1] = 0, h[s + 2] = _, h[s + 3] = 0;
  }, a.prototype._singleRealTransform4 = function(s, u, d) {
    const h = this._out, p = this._data, v = this._inv ? -1 : 1, y = d * 2, j = d * 3, _ = p[u], w = p[u + d], T = p[u + y], M = p[u + j], I = _ + T, C = _ - T, P = w + M, H = v * (w - M), Q = I + P, Z = C, te = -H, fe = I - P, Ee = C, de = H;
    h[s] = Q, h[s + 1] = 0, h[s + 2] = Z, h[s + 3] = te, h[s + 4] = fe, h[s + 5] = 0, h[s + 6] = Ee, h[s + 7] = de;
  }, La;
}
var Yh = qh();
const Xh = /* @__PURE__ */ Sh(Yh);
class gi {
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
    return new gi(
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
    return new gi(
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
    return new gi(i, (s) => Array(s));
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
    this._inputLength = i, this._fft = new Xh(ep(2 * i)), this._bufferSupplier = s, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Jh(a) {
  const i = [];
  let s = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < a.length - 1; h++)
    a[h - 1] <= 0 && a[h] > 0 ? (s = !0, d = h, u = a[h]) : a[h - 1] > 0 && a[h] <= 0 ? (s = !1, d !== -1 && i.push(d)) : s && a[h] > u && (u = a[h], d = h);
  return i;
}
function Zh(a, i) {
  const [s, u, d] = [a - 1, a, a + 1], [h, p, v] = [i[s], i[u], i[d]], y = h / 2 - p + v / 2, j = -(h / 2) * (u + d) + p * (s + d) - v / 2 * (s + u), _ = h * u * d / 2 - p * s * d + v * s * u / 2, w = -j / (2 * y), T = y * w * w + j * w + _;
  return [w, T];
}
class yi {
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
    return new yi(i, (s) => new Float32Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new yi(i, (s) => new Float64Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new yi(i, (s) => Array(s));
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
    this._autocorrelator = new gi(i, s), this._nsdfBuffer = s(i);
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
    const u = Jh(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((y) => this._nsdfBuffer[y])), h = u.find(
      (y) => this._nsdfBuffer[y] >= this._clarityThreshold * d
    ), [p, v] = Zh(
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
function ep(a) {
  return a--, a |= a >> 1, a |= a >> 2, a |= a >> 4, a |= a >> 8, a |= a >> 16, a++, a;
}
function tp(a) {
  const i = a * 0.17;
  let s = 2048;
  for (; s < i && s < 32768; ) s *= 2;
  return s;
}
const np = 0.05, rp = 1.5;
class ip {
  constructor(i, s = {}) {
    this.mic = i, this.opts = s;
    const u = i.context, d = tp(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? h : 1); p++) {
      const v = u.createAnalyser();
      v.fftSize = d, v.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(v, p) : i.source.connect(v), this.analysers.push(v), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * np))), this.detector = yi.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new sp();
  onset = new nf();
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
      onFrame: y,
      onStableNote: j
    } = this.opts, _ = this.analysers.map((de, U) => (de.getFloatTimeDomainData(this.buffers[U]), Dc(this.buffers[U], this.buffers[U].length - this.shortLength))), w = _.indexOf(Math.max(..._));
    w !== this.channel && _[w] > (_[this.channel] ?? 0) * rp && (this.channel = w);
    const T = this.buffers[this.channel], M = _[this.channel], I = lp(T, T.length - this.shortLength), C = { rms: M, peak: I, channel: this.channel, levels: _ }, P = M < u, H = this.onset.feed(M, i, u);
    if (P && Dc(T, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), y?.({ ...C, status: "silent" });
      return;
    }
    const [Q, Z] = this.detector.findPitch(T, this.mic.context.sampleRate);
    if (!isFinite(Q) || Z < s) {
      this.gate.feed(null, i, d, P, H), y?.({ ...C, status: P ? "silent" : "unclear", clarity: isFinite(Z) ? Z : 0 });
      return;
    }
    if (Q < p || Q > v) {
      this.gate.feed(null, i, d, P, H), y?.({ ...C, status: "out-of-range", frequency: Q, clarity: Z });
      return;
    }
    const { midi: te, cents: fe } = $h(Q);
    if (Math.abs(fe) > h) {
      this.gate.feed(null, i, d, P, H), y?.({ ...C, status: "off-pitch", frequency: Q, clarity: Z, midi: te, cents: fe });
      return;
    }
    y?.({ ...C, status: "pitch", frequency: Q, clarity: Z, midi: te, cents: fe });
    const Ee = this.gate.feed(te, i, d, P, H);
    Ee !== null && j?.({ midi: te, frequency: Q, cents: fe, clarity: Z, timestamp: i, heldMs: Ee.heldMs });
  }
}
class sp {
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
class nf {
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
function Dc(a, i = 0) {
  const s = Math.max(0, i);
  let u = 0;
  for (let d = s; d < a.length; d++) u += a[d] * a[d];
  return Math.sqrt(u / Math.max(1, a.length - s));
}
function lp(a, i = 0) {
  let s = 0;
  for (let u = Math.max(0, i); u < a.length; u++) {
    const d = Math.abs(a[u]);
    d > s && (s = d);
  }
  return s;
}
const Rs = (a) => a > 0 ? Math.max(-90, 20 * Math.log10(a)) : -90;
let Er;
function rf() {
  return (!Er || Er.state === "closed") && (Er = new AudioContext()), Er;
}
function ap() {
  const a = Er;
  Er = void 0, a?.close().catch(() => {
  });
}
const sf = (a) => a instanceof Error ? a.name : "";
function op(a) {
  const i = sf(a);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? a.message : Zc(a) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class up {
  constructor(i = (s) => Gh(s, rf)) {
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
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(sf(v))) throw v;
      h = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new ip(h, { ...s });
      const v = () => {
        this.mic === h && (this.stop(), u());
      }, y = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((j) => j.addEventListener("ended", v, { once: !0, signal: y.signal })), h.context.addEventListener?.("statechange", () => {
        h.context.state !== "running" && v();
      }, { signal: y.signal }), this.loop.start(), { label: h.label, deviceId: h.deviceId, channels: h.channelCount, sampleRate: h.context.sampleRate, fallback: p };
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
function cp(a) {
  const i = [...a].sort((u, d) => u - d), s = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, s * 3)), noise: s, loud: s > 0.04 };
}
async function Aa(a) {
  const i = () => a.state === "running";
  if (i()) return;
  let s;
  try {
    await Promise.race([
      a.resume(),
      new Promise((u, d) => {
        s = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    s !== void 0 && clearTimeout(s);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function lf(a) {
  const i = a instanceof Error ? a.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : a instanceof Error && a.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Bc {
  constructor(i = rf) {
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
    if (await Aa(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const p = Array.from({ length: 12 }, (j, _) => 1 / (_ + 1) ** 1.3), v = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return i.forEach((j, _) => {
      const w = d.createOscillator(), T = d.createGain(), M = d.currentTime + 0.05 + _ * 0.8;
      v ? w.setPeriodicWave(v) : w.type = "triangle", w.frequency.value = Pa(j), T.gain.setValueAtTime(0, M), T.gain.linearRampToValueAtTime(0.22, M + 0.012), T.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), w.connect(T), T.connect(h), w.start(M), w.stop(M + 0.72), s && this.noteTimers.push(setTimeout(() => {
        u === this.token && s(_);
      }, 50 + _ * 800));
    }), !await new Promise((j) => {
      this.settle = j, this.timer = setTimeout(() => j(!0), i.length * 800 + 350);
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
    if (await Aa(p), h !== this.token) return !1;
    const v = 60 / Math.max(40, Math.min(140, s)), y = p.createGain();
    y.connect(p.destination), this.master = y;
    const j = Array.from({ length: 12 }, (I, C) => 1 / (C + 1) ** 1.3), _ = p.createPeriodicWave?.(
      new Float32Array([0, ...j.map(() => 0)]),
      new Float32Array([0, ...j])
    ), w = p.currentTime + 0.05;
    let T = 0;
    return i.forEach((I, C) => {
      if (!Number.isFinite(I.beat) || I.beat < 0 || !Number.isFinite(I.duration) || I.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const P = w + I.beat * v, H = I.duration * v, Q = P + Math.max(0.08, H * 0.94), Z = p.createOscillator(), te = p.createGain();
      _ ? Z.setPeriodicWave(_) : Z.type = "triangle", Z.frequency.value = Pa(I.midi), te.gain.setValueAtTime(0, P), te.gain.linearRampToValueAtTime(0.22, P + 0.012), te.gain.exponentialRampToValueAtTime(1e-3, Q - 0.01), Z.connect(te), te.connect(y), Z.start(P), Z.stop(Q), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(C);
      }, 50 + I.beat * v * 1e3));
      const fe = i[C + 1]?.beat ?? 1 / 0;
      d && fe > I.beat + I.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
      }, 50 + I.beat * v * 1e3 + H * 1e3)), T = Math.max(T, I.beat + I.duration);
    }), !await new Promise((I) => {
      this.settle = I, this.timer = setTimeout(() => I(!0), 50 + T * v * 1e3 + 150);
    }) || h !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], y.disconnect(), this.master = void 0, !0);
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
    if (await Aa(h), d !== this.token) return !1;
    const p = h.createGain();
    p.connect(h.destination), this.master = p;
    const v = Array.from({ length: 12 }, (C, P) => 1 / (P + 1) ** 1.3), y = h.createPeriodicWave?.(new Float32Array([0, ...v.map(() => 0)]), new Float32Array([0, ...v]));
    let j = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (C) => {
      d === this.token && Number.isFinite(C) && (j = 60 / Math.max(40, Math.min(140, C)));
    };
    const _ = 1.6;
    let w = h.currentTime + 0.05, T = 0;
    const M = [], I = () => {
      if (d === this.token) {
        if (w < h.currentTime - 0.02) {
          const C = Math.ceil((h.currentTime - w) / j);
          w += C * j, T = (T + C) % i.length, M.length = 0;
        }
        for (; w < h.currentTime + _; ) {
          const C = i[T], P = T, H = w, Q = h.createOscillator(), Z = h.createGain();
          y ? Q.setPeriodicWave(y) : Q.type = "triangle", Q.frequency.value = Pa(C), Z.gain.setValueAtTime(0, H), Z.gain.linearRampToValueAtTime(0.22, H + 0.012), Z.gain.exponentialRampToValueAtTime(1e-3, H + j * 0.975), Q.connect(Z), Z.connect(p), Q.start(H), Q.stop(H + j * 0.985), M.push({ at: H, index: P }), w += j, T = (T + 1) % i.length;
        }
        for (; M.length && M[0].at <= h.currentTime + 0.01; ) {
          const C = M.shift();
          s?.(C.index);
        }
      }
    };
    return I(), this.loopTick = setInterval(I, 25), new Promise((C) => {
      this.settle = C;
    });
  }
}
const fp = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), dp = 0.25;
class Vc {
  constructor(i) {
    this.opts = i;
  }
  opts;
  onset = new nf();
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
    const { minRms: u, stabilityMs: d, releaseMs: h = 120, gapMs: p = 80 } = this.opts, v = i.rms < u, y = this.onset.feed(i.rms, s, u);
    if (v ? (this.quietSince ??= s, s - this.quietSince >= h && this.arm("quiet")) : (this.quietSince = null, y && this.arm("onset")), this.notePeak = Math.max(this.notePeak, i.rms), i.status !== "pitch" || i.midi === void 0)
      return this.current && s - this.current.seen > p && (this.current = null), this.reason = i.status === "pitch" ? "unclear" : i.status, null;
    const j = i.midi;
    let _ = this.armedBy;
    if (!this.armed) {
      const M = this.previous;
      if (!M || j === M.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (fp.has(Math.abs(j - M.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (i.rms < M.peak * dp)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      _ = "pitch-change";
    }
    (!this.current || this.current.midi !== j) && (this.current = { midi: j, since: s, seen: s, armedBy: _ }, _ === "pitch-change" && (this.notePeak = i.rms)), this.current.seen = s;
    const w = s - this.current.since;
    if (w < d)
      return this.reason = "stabilizing", null;
    const T = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: j, peak: this.notePeak }, this.last = { midi: j, at: s, armedBy: T }, this.count++, this.reason = null, { midi: j, frequency: i.frequency ?? 0, cents: i.cents ?? 0, clarity: i.clarity ?? 0, timestamp: s, heldMs: w, armedBy: T };
  }
  arm(i) {
    this.armed = !0, this.armedBy = i, this.current = null, this.notePeak = 0;
  }
}
const Xn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function hp(a, i, s) {
  return (u) => {
    const d = i.feed(u, s());
    a.onFrame(u, i.state()), d && a.onStable(d);
  };
}
class af {
  mic = new up();
  player = new Bc();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new Bc();
  minRms = Xn.minRms;
  detector = new Vc({ minRms: Xn.minRms, stabilityMs: Xn.stabilityMs });
  async openMic(i, s) {
    this.detector = new Vc({ minRms: this.minRms, stabilityMs: Xn.stabilityMs });
    const u = hp(i, this.detector, () => performance.now());
    return this.mic.start(s, { ...Xn, minRms: this.minRms, onFrame: u }, i.onEnded);
  }
  async listDevices() {
    return (await bh()).filter((s) => s.deviceId !== "default" && s.deviceId !== "communications").map((s, u) => ({ id: s.deviceId, label: s.label || `Äänitulo ${u + 1}` }));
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
const ke = (a) => Vh(a, !1, !0), pp = [64, 59, 55, 50, 45, 40], of = [0, 1, 2, 3, 4, 5], mp = 0, vp = 5, jr = {
  guided: { autoplay: !0, showNotes: !0, memoryHints: !0, label: "Opastettu" },
  memory: { autoplay: !0, showNotes: !1, memoryHints: !0, label: "Muistista" },
  challenge: { autoplay: !0, showNotes: !1, memoryHints: !1, label: "Haaste" }
}, bn = (a, i, s, u) => ({
  id: a,
  title: i,
  tip: u,
  spots: s.map(([d, h]) => ({ string: d, fret: h })),
  midi: s.map(([d, h]) => pp[d] + h)
}), qn = (a, i) => i.map((s) => [a, s]), pi = 1, Cs = 2, Fs = 59, mi = bn("opastus", "Opastus: kaksi säveltä", qn(pi, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), De = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [pi], instruction: "Soita riffi B-kieleltä.", guidance: "guided", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    bn("b-kaari", "Ensimmäinen kaiku", qn(pi, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    bn("b-vaihto", "Edestakaisin", qn(pi, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    bn("b-takaisin", "Kaari takaisin", qn(pi, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [Cs], instruction: "Soita riffi G-kieleltä.", guidance: "guided", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    bn("g-nousu", "G-kielen kaari", qn(Cs, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    bn("g-toisto", "Kaksi samaa", qn(Cs, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    bn("g-hyppy", "Hyppy alas", qn(Cs, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
], Wt = De.flatMap((a) => a.riffs), uf = (a) => De.find((i) => i.riffs.some((s) => s.id === a));
function cf(a) {
  const i = uf(a), s = i?.riffs.find((u) => u.id === a);
  return i && s ? { level: i, riff: s, number: i.riffs.indexOf(s) + 1 } : void 0;
}
const Wa = (a) => `${Os[a.string]}-kieli, ${a.fret === 0 ? "vapaa kieli" : `${a.fret}. nauha`}`;
class za {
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
const gp = 3;
class yp {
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
    return this.failed >= gp;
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
    return this.absorb(), this.current = new za(this.expected, i, this.input), this.current;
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
class kp {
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
const Ia = ["practice", "success", "retry"], Ps = (a) => a.midi.map(() => "pending"), ft = "board";
class xp {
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
    if (!this.store.data.tutorialDone) return { riff: mi, tutorial: !0, level: De[0], riffNumber: 1, marks: Ps(mi) };
    const s = this.store.currentRiff(ft) ?? i.riffs[i.riffs.length - 1];
    return { riff: s, tutorial: !1, level: i, riffNumber: i.riffs.indexOf(s) + 1, marks: Ps(s) };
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
    return ff(this.store, i);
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
    const s = i.tutorial ? mi : i.riff;
    (this.seriesRiff !== s.id || !this.series) && this.newSeries(s), this.listens = 0;
    const u = i.level.guidance;
    this.set({
      ...i,
      riff: s,
      guidance: u,
      riffNumber: i.tutorial ? 1 : i.level.riffs.indexOf(s) + 1,
      index: 0,
      marks: Ps(s),
      memory: this.memory(u, s),
      failedAttempts: this.series.failedAttempts,
      hint: !1,
      notesShown: jr[u].showNotes,
      feedback: null,
      audioError: "",
      achievement: null,
      ...this.progressPatch()
    }), this.enterPractice(jr[u].autoplay);
  }
  newSeries(i) {
    this.series = new yp(i.midi, ft), this.seriesRiff = i.id;
  }
  /** Muistivihjeet vain, jos opastustaso sallii automaattiset muistivihjeet. */
  memory(i = this.state.guidance, s = this.state.riff) {
    return jr[i].memoryHints && this.series ? this.series.memory : s.midi.map(() => null);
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
    ["take", "success", "retry"].includes(i) && (this.set({ index: 0, marks: Ps(this.state.riff), feedback: null, achievement: null, notesShown: jr[this.state.guidance].showNotes }), this.enterPractice(i !== "take"));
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
    Ia.includes(this.state.phase) && this.playModel(!1);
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
      this.set({ modelPlaying: !1, playing: null, audioError: lf(d) + (i ? " Selain ei ehkä salli automaattista toistoa: paina Kuuntele riffi." : "") + " Voit harjoitella myös sävelvihjeiden avulla." });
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
    if (!Ia.includes(this.state.phase)) return;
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
    return s !== "take" && !Ia.includes(s) ? null : (this.audio.pluck(i), s === "take" ? this.answer(i) : "free");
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
    if (this.set({ ...this.progressPatch(), failedAttempts: d }), i.id === mi.id) {
      u && (this.series = null), this.set({ phase: u ? "success" : "retry", feedback: { tone: u ? "good" : "info", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${De[0].name}: kolme riffiä ${De[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Soitit opastuksen loppuun. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä – yritä uudelleen tai harjoittele lisää." } });
      return;
    }
    const p = { flawless: u, wrong: s.wrongCount, firstPass: h.firstPass, firstStar: h.firstStar, newBest: h.newBest };
    if (!u) {
      const y = jr[this.state.guidance].memoryHints && this.series.memoryActive;
      this.set({ phase: "retry", achievement: p, feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä – suoraan uudella otolla tai harjoittelemalla ensin lisää." + (h.newBest ? ` Uusi ennätys: ${Sp(s.wrongCount)}.` : "") + (y ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa otossa." : "") } });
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
function ff(a, i) {
  const s = a.data.stats.board[i];
  return { passed: (s?.passed ?? 0) > 0, star: (s?.solo ?? 0) > 0, best: s?.best ?? null, done: s?.done ?? 0 };
}
function wp(a) {
  const i = De.flatMap((s) => s.riffs).map((s) => ff(a, s.id));
  return {
    level: a.run(ft).level,
    completed: a.completedLevels(ft),
    passed: i.filter((s) => s.passed).length,
    stars: i.filter((s) => s.star).length,
    total: i.length,
    started: a.data.tutorialDone || i.some((s) => s.done > 0)
  };
}
const Sp = (a) => a === 1 ? "vain yksi väärä sävel" : `vain ${a} väärää säveltä`, Da = "writes", df = "writeRevision", hf = "writeId", pf = 2e3, $s = 2e3, jp = 5e3;
let Qn;
function Ep() {
  if (Qn) return Qn;
  const a = new Promise((i, s) => {
    let u = !0;
    const d = () => {
      u = !1, clearTimeout(p);
    }, h = (y) => {
      d(), s(new Error(y));
    }, p = setTimeout(() => h("Selaintietokanta ei vastannut."), $s), v = () => h("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const y = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      y.onupgradeneeded = () => {
        u ? y.result.createObjectStore(Da) : y.transaction?.abort();
      }, y.onsuccess = () => {
        const j = y.result;
        if (!u) {
          j.close();
          return;
        }
        d(), j.onversionchange = j.onclose = () => {
          j.close(), Qn === a && (Qn = void 0);
        }, i(j);
      }, y.onerror = y.onblocked = v;
    } catch {
      v();
    }
  });
  return Qn = a, a.catch(() => {
    Qn === a && (Qn = void 0);
  }), a;
}
function _r(a) {
  try {
    const i = JSON.parse(a ?? "null"), s = i?.[df];
    return {
      version: i?.version,
      id: i?.[hf],
      revision: Number.isSafeInteger(s) && s > 0 ? s : void 0
    };
  } catch {
    return {};
  }
}
function Oa(a, i, s) {
  return i === void 0 ? a : { ...a, [df]: i, [hf]: s };
}
function _p(a) {
  return a ? "revision" in a ? { last: { ...a, version: _r(a.raw ?? null).version } } : a : {};
}
function zs(a, i) {
  return a.revision === i.revision && a.id === i.id;
}
function fn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Ls(a, i, s, u) {
  return new Promise((d, h) => {
    const p = s - Date.now();
    if (p <= 0) {
      h(fn());
      return;
    }
    const v = a.transaction(Da, "readwrite", { durability: "strict" });
    let y = !0, j;
    const _ = () => {
      y = !1, clearTimeout(T);
    }, w = (M) => {
      if (y) {
        _();
        try {
          v.abort();
        } catch {
        }
        h(M);
      }
    }, T = setTimeout(() => w(fn()), p);
    v.oncomplete = () => {
      y && (_(), d(j));
    }, v.onabort = () => {
      y && (_(), h(v.error ?? fn()));
    };
    try {
      const M = v.objectStore(Da), I = M.get(i);
      I.onsuccess = () => {
        if (y) {
          if (Date.now() >= s) {
            w(fn());
            return;
          }
          try {
            j = u(_p(I.result), M);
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
function Np(a) {
  return { revision: a.revision, id: a.id, version: a.version, writtenAt: a.writtenAt };
}
function Tp(a, i, s) {
  setTimeout(() => {
    Ls(a, i, Date.now() + $s, (u, d) => {
      u.last && zs(u.last, s) && d.put({ ...u, last: Np(u.last) }, i);
    }).catch(() => {
    });
  }, pf);
}
function Uc(a, i) {
  if (!i) return a;
  if (a === null) return;
  const s = _r(a);
  if (!(s.revision === void 0 ? a === i.predecessor : s.revision < i.revision || s.revision === i.revision && !zs(i, s))) return a;
  if (s.version !== i.version) return;
  const d = Date.now() - i.writtenAt;
  if (i.raw !== void 0 && d >= 0 && d <= pf) return i.raw;
}
async function Mp(a, i, s, u) {
  const d = Date.now() + $s, h = crypto.randomUUID();
  let p;
  for (; !p; )
    p = await Ls(a, i, d, (y, j) => {
      const _ = s(), w = _r(_);
      let T = y.last;
      if (y.intent) {
        if (!zs(y.intent, w)) return;
        T = { ...y.intent, version: w.version, writtenAt: Date.now() };
      }
      const M = Uc(_, T);
      if (M === void 0) return;
      const I = Math.max(T?.revision ?? 0, _r(M).revision ?? 0) + 1;
      if (!Number.isSafeInteger(I)) throw fn();
      const C = { revision: I, id: h };
      return j.put({ last: T, intent: C }, i), C;
    }), p || await new Promise((y) => setTimeout(y, 25));
  let v = !1;
  try {
    const y = await Ls(a, i, d, (j, _) => {
      if (j.intent?.id !== p.id) throw fn();
      const w = s(), T = Uc(w, j.last);
      if (T === void 0) throw fn();
      const M = _r(T);
      if ((M.revision ?? 0) >= p.revision) throw fn();
      v = !0;
      const I = u(T, p.revision, p.id);
      if (I === void 0) {
        _.put({ last: j.last }, i);
        return;
      }
      const C = _r(I);
      if (!zs(p, C)) throw fn();
      const P = T !== w ? j.last?.predecessor : M.revision === void 0 ? w ?? void 0 : void 0, H = { ...p, raw: I, predecessor: P, version: C.version, writtenAt: Date.now() };
      return _.put({ last: H }, i), H;
    });
    y && Tp(a, i, y);
  } catch (y) {
    throw v || Ls(a, i, Date.now() + $s, (j, _) => {
      j.intent?.id === p.id && _.put({ last: j.last }, i);
    }).catch(() => {
    }), y;
  }
}
async function Fa(a, i, s, u) {
  async function d() {
    await Mp(await Ep(), a, i, s);
  }
  if (!u) return d();
  const h = new AbortController();
  let p = !1, v;
  try {
    await new Promise((y, j) => {
      v = setTimeout(() => {
        j(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), h.abort();
      }, jp), u.request(a, { signal: h.signal }, () => {
        if (!h.signal.aborted)
          return p = !0, clearTimeout(v), d().then(y, j);
      }).catch(j);
    });
  } catch (y) {
    if (clearTimeout(v), p || h.signal.aborted) throw y;
    await d();
  }
}
const Cp = 4e3, Hc = 12, Pp = 1500;
function Rp(a, i) {
  const s = a.left + a.stickyLeft, u = a.right;
  let d = 0;
  if (i.left < s ? d = i.left - s - Hc : i.right > u && (d = i.right - u + Hc), d === 0) return null;
  const h = Math.max(0, Math.min(a.maxScroll, a.scrollLeft + d));
  return Math.abs(h - a.scrollLeft) < 1 ? null : h;
}
function Lp(a, i) {
  return i.right <= a.left + a.stickyLeft || i.left >= a.right;
}
function Ap(a, i, s, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const p = ie.useRef(0), v = ie.useRef(!1), y = ie.useRef(""), j = ie.useRef(0), _ = ie.useRef(h);
  ie.useEffect(() => {
    const w = a.current;
    if (!w || !d) return;
    const T = () => {
      p.current = Date.now() + Cp;
    }, M = () => {
      v.current = !0, T();
    }, I = () => {
      v.current && (v.current = !1, T());
    }, C = (P) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(P.key) && T();
    };
    return w.addEventListener("pointerdown", M, { passive: !0 }), w.addEventListener("touchstart", M, { passive: !0 }), w.addEventListener("wheel", T, { passive: !0 }), w.addEventListener("keydown", C), window.addEventListener("pointerup", I, { passive: !0 }), window.addEventListener("pointercancel", I, { passive: !0 }), window.addEventListener("touchend", I, { passive: !0 }), window.addEventListener("touchcancel", I, { passive: !0 }), () => {
      w.removeEventListener("pointerdown", M), w.removeEventListener("touchstart", M), w.removeEventListener("wheel", T), w.removeEventListener("keydown", C), window.removeEventListener("pointerup", I), window.removeEventListener("pointercancel", I), window.removeEventListener("touchend", I), window.removeEventListener("touchcancel", I);
    };
  }, [a, d]), ie.useLayoutEffect(() => {
    const w = h !== void 0 && !!h && h !== _.current;
    _.current = h, w && !v.current && (p.current = 0);
  }, [h]), ie.useLayoutEffect(() => {
    h === void 0 && y.current === "" && s !== "" && Date.now() - j.current > Pp && !v.current && (p.current = 0), y.current !== "" && s === "" && (j.current = Date.now()), y.current = s;
    const w = a.current;
    if (!w || !d || !s || v.current || Date.now() < p.current) return;
    const T = w.querySelector(i);
    if (!T || u && T.closest(u)) return;
    const M = w.getBoundingClientRect(), I = T.getBoundingClientRect(), C = u ? w.querySelector(u) : null, P = C && getComputedStyle(C).position === "sticky" ? C.getBoundingClientRect().width : 0, H = {
      left: M.left,
      right: M.left + w.clientWidth,
      scrollLeft: w.scrollLeft,
      maxScroll: w.scrollWidth - w.clientWidth,
      stickyLeft: P
    }, Q = Rp(H, I);
    if (Q === null) return;
    const te = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Lp(H, I);
    typeof w.scrollTo == "function" ? w.scrollTo({ left: Q, behavior: te ? "auto" : "smooth" }) : w.scrollLeft = Q;
  }, [a, i, s, u, d, h]);
}
const Ip = new Set(Nr.neckStyle.markers), Op = Nr.STRING_NAMES;
function Wc({ string: a }) {
  return /* @__PURE__ */ c.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ c.jsxs("span", { children: [
      a + 1,
      " · ",
      /* @__PURE__ */ c.jsx("strong", { children: Op[a] })
    ] }),
    a === 0 ? /* @__PURE__ */ c.jsx("small", { children: "ohuin" }) : a === 5 ? /* @__PURE__ */ c.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Fp = (a) => ({ "--string-thickness": 1.25 + a * 0.45 + "px" }), $p = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function zp({ min: a, max: i }) {
  return /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
    /* @__PURE__ */ c.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - a + 1 }, (s, u) => {
      const d = a + u;
      return /* @__PURE__ */ c.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Ip.has(d) ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function Dp({ area: a, marks: i = [], mutedStrings: s = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: p = "hints", playback: v }) {
  const { strings: y, min: j, max: _ } = a, w = Math.max(1, j), T = Math.max(0, _ - w + 1), M = ie.useMemo(() => {
    if (!T) return "";
    const U = 46, le = Nr.neckStyle.rail + (w - 1) * U, xe = Nr.neckSurface({ count: _, cell: U, row: U, firstY: U / 2 }), Me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${le} 0 ${T * U} ${6 * U}" preserveAspectRatio="none">${xe}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(Me)}")`;
  }, [w, T, _]), I = { "--cols": T, "--neck-surface": M }, [C, P] = ie.useState({ string: Math.min(...y), fret: j }), H = ie.useRef(null), Q = new Map(i.map((U) => [hi(U), U])), Z = i.map((U) => `${hi(U)}${U.kind}`).join(",");
  ie.useEffect(() => {
    if (p !== "hints") return;
    const U = H.current, le = U?.querySelector(".target, .anchor");
    U && le && !le.matches("th.open-fret") && (U.scrollLeft += le.getBoundingClientRect().left - U.getBoundingClientRect().left - U.clientWidth / 2 + le.clientWidth / 2);
  }, [Z, p]), ie.useEffect(() => {
    p === "playing" && H.current && (H.current.scrollLeft = 0);
  }, [p, j, _]);
  const te = i.find((U) => U.kind === "playing");
  Ap(H, ".playing", te ? hi(te) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: v });
  const [fe, Ee] = ie.useState({ left: !1, right: !1 });
  ie.useEffect(() => {
    const U = H.current;
    if (!U) return;
    const le = () => {
      const Me = U.scrollLeft > 2, Be = U.scrollLeft + U.clientWidth < U.scrollWidth - 2;
      Ee(($e) => $e.left === Me && $e.right === Be ? $e : { left: Me, right: Be });
    };
    le(), U.addEventListener("scroll", le, { passive: !0 });
    const xe = typeof ResizeObserver > "u" ? null : new ResizeObserver(le);
    return xe?.observe(U), () => {
      U.removeEventListener("scroll", le), xe?.disconnect();
    };
  }, [Z, j, _]);
  const de = y.includes(C.string) && C.fret >= j && C.fret <= _ ? C : { string: Math.min(...y), fret: j };
  return /* @__PURE__ */ c.jsxs("div", { className: "fret-wrap" + (fe.left ? " more-left" : "") + (fe.right ? " more-right" : ""), children: [
    (fe.left || fe.right) && /* @__PURE__ */ c.jsxs("p", { className: "fret-scroll-hint", children: [
      fe.left && /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      fe.left && fe.right ? "molemmilla puolilla" : fe.right ? "oikealla" : "vasemmalla",
      fe.right && /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: H, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ c.jsxs("table", { className: "practice-board note-board", style: I, children: [
      /* @__PURE__ */ c.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ c.jsx(zp, { min: w, max: _ }),
      /* @__PURE__ */ c.jsx("tbody", { children: Nr.OPEN_PITCHES.map((U, le) => /* @__PURE__ */ c.jsxs("tr", { className: y.includes(le) ? "" : "unused", style: Fp(le), children: [
        j > 0 && /* @__PURE__ */ c.jsxs("th", { scope: "row", "aria-label": `${le + 1}. kieli: ${Os[le]}${s.includes(le) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ c.jsx(Wc, { string: le }),
          s.includes(le) && /* @__PURE__ */ c.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        Wh([le], j, _).map((xe) => {
          const Me = Q.get(hi(xe)), Be = `${Os[le]}-kieli, ${Uh(xe.fret)}`, $e = xe.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ c.jsx($e, { scope: xe.fret === 0 ? "row" : void 0, className: `${xe.fret === 0 ? "open-fret " : ""}${Me ? Me.kind === "answer" ? "target" : Me.kind : ""}`, children: /* @__PURE__ */ c.jsxs(
            "button",
            {
              type: "button",
              "data-string": le,
              "data-fret": xe.fret,
              tabIndex: de.string === le && de.fret === xe.fret ? 0 : -1,
              onFocus: () => P(xe),
              onKeyDown: (Ae) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(Ae.key)) return;
                Ae.preventDefault();
                const We = [...y].sort((X, D) => X - D), Ve = We.indexOf(le), Te = Ae.key === "ArrowUp" ? We[Math.max(0, Ve - 1)] : Ae.key === "ArrowDown" ? We[Math.min(We.length - 1, Ve + 1)] : le, $ = Ae.key === "Home" ? j : Ae.key === "End" ? _ : Math.max(j, Math.min(_, xe.fret + (Ae.key === "ArrowRight" ? 1 : Ae.key === "ArrowLeft" ? -1 : 0)));
                Ae.currentTarget.closest("table")?.querySelector(`button[data-string="${Te}"][data-fret="${$}"]`)?.focus();
              },
              disabled: u || !y.includes(le),
              "aria-label": Be + (Me ? `, ${$p[Me.kind]}${Me.label ? " " + Me.label : ""}` : ""),
              onClick: () => d?.(xe),
              children: [
                xe.fret === 0 && /* @__PURE__ */ c.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ c.jsx(Wc, { string: le }),
                  s.includes(le) && " ×"
                ] }),
                Me ? /* @__PURE__ */ c.jsx("span", { className: "dot", children: Me.label || "●" }) : null
              ]
            }
          ) }, xe.fret);
        })
      ] }, le)) })
    ] }) })
  ] });
}
const Tr = {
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
}, Bp = "kitaraharjoittelija.html?polku=otelauta";
function Vp(a) {
  const i = new URLSearchParams(a).get("tila");
  return i === "harjoitus" || i === "peli" ? i : null;
}
function Vs(a) {
  const i = typeof location > "u" ? void 0 : location, s = new URLSearchParams(), u = new URLSearchParams(i?.search).get("aihe");
  a && s.set("tila", a), u && s.set("aihe", u);
  const d = s.toString(), h = i?.pathname.split("/").pop() || "riffikaiku.html", p = a ? "" : "./" + h;
  return d ? p + "?" + d : p;
}
const Up = (a) => `${a ? Tr[a].title + " · " : ""}Riffikaiku (beta) – Musiikin kartta`, Hp = { strings: of, min: mp, max: vp, fixed: "" };
function xi({ mode: a }) {
  return /* @__PURE__ */ c.jsxs("nav", { className: "riff-crumbs", "aria-label": "Sijainti", children: [
    /* @__PURE__ */ c.jsxs("a", { className: "riff-back", href: Bp, children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "←" }),
      " Takaisin harjoitusvalikkoon"
    ] }),
    a && /* @__PURE__ */ c.jsxs("ol", { children: [
      /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsx("a", { href: Vs(null), children: "Riffikaiku" }) }),
      /* @__PURE__ */ c.jsx("li", { "aria-current": "page", children: Tr[a].tag })
    ] })
  ] });
}
function Cr({ mode: a }) {
  return /* @__PURE__ */ c.jsx("p", { className: `riff-mode-tag ${a}`, "data-testid": "mode-tag", children: Tr[a].title });
}
function mf({ slots: a, label: i }) {
  return /* @__PURE__ */ c.jsx("ol", { className: "riff-slots", "aria-label": i, "data-testid": "slots", children: a.map((s, u) => /* @__PURE__ */ c.jsxs("li", { className: s.cls, "data-mark": s.mark, "aria-label": s.label, children: [
    /* @__PURE__ */ c.jsx("span", { className: "slot-note", "aria-hidden": "true", children: s.content }),
    s.symbol && /* @__PURE__ */ c.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: s.symbol })
  ] }, u)) });
}
function Ba(a, i, s = () => !0, u = (d) => String(d + 1)) {
  const d = /* @__PURE__ */ new Map();
  return a.spots.forEach((h, p) => {
    if (!s(p)) return;
    const v = { ...h, midi: a.midi[p] }, y = hi(v), j = d.get(y);
    d.set(y, { ...v, kind: i === p ? "playing" : j?.kind ?? "answer", label: j ? `${j.label}·${u(p)}` : u(p) });
  }), [...d.values()];
}
const Wp = ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"];
function vf({ focus: a, marks: i, disabled: s, onAnswer: u, caption: d }) {
  const h = a.length < of.length;
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-board ${h ? "has-focus" : ""} ${a.map((p) => `focus-s${p}`).join(" ")}`, "data-testid": "board", children: [
    h && /* @__PURE__ */ c.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
      /* @__PURE__ */ c.jsx("span", { className: "swatch", "aria-hidden": "true" }),
      " Harjoituskieli: ",
      a.map((p) => `${Os[p]}-kieli`).join(" ja "),
      a.length === 1 ? ` (${Wp[a[0]]})` : ""
    ] }),
    /* @__PURE__ */ c.jsx(Dp, { area: Hp, marks: i, disabled: s, onAnswer: u, caption: d })
  ] });
}
const Kp = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, Kc = { pending: "", red: "✗", green: "✓", yellow: "↻" }, Gp = {
  practice: { title: "Harjoittele", text: "Kuuntele riffi ja etsi sen sävelet otelaudalta omaan tahtiin. Mitään ei vielä arvioida." },
  take: { title: "Sinun vuorosi!", text: "Soita riffi muistista. Painalluksesi tarkistetaan." },
  success: { title: "Riffi läpäisty!", text: "" },
  retry: { title: "Riffi soitettu loppuun", text: "" }
};
function Qp(a) {
  return a.riff.midi.map((i, s) => {
    const u = a.modelPlaying && a.playing === s;
    if (a.phase === "practice") {
      const y = a.notesShown;
      return {
        cls: `${y ? "shown" : "pending"}${u ? " model" : ""}`,
        mark: "pending",
        content: u ? "♪" : y ? ke(i) : "",
        label: `${s + 1}. sävel${y ? `: ${ke(i)}` : ""}${u ? ", soi nyt" : ""}`
      };
    }
    const d = a.marks[s] ?? "pending", h = (d === "pending" || d === "red") && s === a.index && a.phase === "take", p = d === "pending" && a.memory[s] != null, v = d === "green" || d === "yellow";
    return {
      cls: `${d}${h ? " current" : ""}${u ? " model" : ""}${p ? " memory" : ""}`,
      mark: d,
      content: v ? ke(i) : u ? "♪" : p ? ke(a.memory[s]) : Kc[d] || (h ? "?" : ""),
      symbol: v ? Kc[d] : void 0,
      label: `${s + 1}. sävel: ${Kp[d]}${p ? `, muistivihje ${ke(a.memory[s])}` : ""}${h ? ", vuorossa" : ""}`
    };
  });
}
function bp({ game: a, s: i }) {
  return i.tutorial ? null : /* @__PURE__ */ c.jsx("ol", { className: "riff-run", "aria-label": `${i.level.name}: läpäisty ${i.passedInRun.length}/${i.level.riffs.length} riffiä`, "data-testid": "run-progress", children: i.level.riffs.map((s, u) => {
    const d = i.passedInRun.includes(s.id), h = a.record(s.id).star, p = s.id === i.riff.id;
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
function qp({ s: a }) {
  const i = a.achievement;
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
function Yp({ game: a, s: i, titleRef: s, onHome: u }) {
  const [d, h] = ie.useState(null), p = ie.useRef(), v = ie.useRef(null), y = ie.useRef(i.phase);
  ie.useEffect(() => () => clearTimeout(p.current), []), ie.useEffect(() => {
    y.current !== i.phase && v.current?.focus(), y.current = i.phase, h(null);
  }, [i.phase, i.riff.id]);
  function j(te) {
    const fe = a.tap(te.midi);
    fe && (clearTimeout(p.current), h((Ee) => ({ p: te, result: fe, n: (Ee?.n ?? 0) + 1 })), p.current = setTimeout(() => h(null), 600));
  }
  const _ = i.riff.midi.length, w = Gp[i.phase] ?? { title: "", text: "" }, T = i.phase === "practice", M = i.phase === "take", I = i.phase === "success" || i.phase === "retry", C = T && i.notesShown || M && i.hint, P = d ? [{
    ...d.p,
    kind: d.result === "right" ? "answer" : d.result === "wrong" ? "wrong" : "playing",
    label: d.result === "wrong" ? "✗" : ke(d.p.midi)
  }] : [], H = [...C ? Ba(i.riff, i.playing) : [], ...P], Q = (te = !1) => /* @__PURE__ */ c.jsx("button", { type: "button", className: te ? "primary" : "", onClick: () => a.listen(), "aria-pressed": i.modelPlaying, "data-testid": "listen", children: i.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi" }), Z = jr[i.guidance];
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(xi, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: `riff-panel riff-play stage-${i.phase}`, children: [
      /* @__PURE__ */ c.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ c.jsx(Cr, { mode: "peli" }),
        /* @__PURE__ */ c.jsx("h1", { id: "riff-title", ref: s, tabIndex: -1, "data-testid": "level-heading", children: i.tutorial ? `${De[0].name} · Opastus` : `${i.level.name} · Riffi ${i.riffNumber}/${i.level.riffs.length}` }),
        /* @__PURE__ */ c.jsx("p", { className: "riff-name", children: i.tutorial ? "Kaksi säveltä" : i.riff.title }),
        /* @__PURE__ */ c.jsx(bp, { game: a, s: i })
      ] }),
      /* @__PURE__ */ c.jsxs("ol", { className: "riff-flow", "aria-label": "Riffin vaiheet", children: [
        /* @__PURE__ */ c.jsx("li", { "aria-current": T ? "step" : void 0, children: "Kuuntele ja harjoittele" }),
        /* @__PURE__ */ c.jsx("li", { "aria-current": M ? "step" : void 0, children: "Soita muistista" }),
        /* @__PURE__ */ c.jsx("li", { "aria-current": I ? "step" : void 0, children: "Tulos" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ c.jsx("h2", { className: `riff-status ${M ? "turn" : i.phase === "success" ? "good" : ""}`, tabIndex: -1, ref: v, "data-testid": "riff-status", children: w.title }),
        w.text && /* @__PURE__ */ c.jsx("p", { className: "riff-stage-text", "data-testid": "stage-text", children: w.text }),
        !I && /* @__PURE__ */ c.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: i.level.instruction })
      ] }),
      /* @__PURE__ */ c.jsx(mf, { slots: Qp(i), label: T ? `Riffissä on ${_} säveltä` : `Ratkaistu ${i.index} / ${_} säveltä` }),
      !T && /* @__PURE__ */ c.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        i.index,
        "/",
        _,
        M && i.memory.some((te) => te !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      I && /* @__PURE__ */ c.jsx(qp, { s: i }),
      i.feedback && !T && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      i.audioError && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "alert", "data-testid": "audio-error", children: i.audioError }),
      T && /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-practice-actions", children: [
        Q(),
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": i.notesShown, onClick: () => a.toggleNotes(), "data-testid": "toggle-notes", children: i.notesShown ? "Piilota sävelet" : "Näytä sävelet" })
      ] }),
      C && /* @__PURE__ */ c.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ c.jsxs("p", { children: [
          /* @__PURE__ */ c.jsx("strong", { children: "Sävelet:" }),
          " ",
          i.riff.midi.map(ke).join(" – ")
        ] }),
        /* @__PURE__ */ c.jsx("p", { children: i.riff.tip }),
        M && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Otossa pyydetty vihje kirjataan: riffi voi silti mennä läpi, mutta tähteä ei tule." })
      ] }),
      /* @__PURE__ */ c.jsx(
        vf,
        {
          focus: i.level.strings,
          marks: H,
          disabled: !1,
          onAnswer: j,
          caption: M ? "Virtuaalikitara: soita riffi muistista – painallukset tarkistetaan" : "Virtuaalikitara: kokeile säveliä vapaasti (ei arvioida)"
        }
      ),
      T && /* @__PURE__ */ c.jsxs("div", { className: "riff-go", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary riff-go-button", onClick: () => a.startTake(), "aria-describedby": "riff-go-text", children: "Nyt riffataan!" }),
        /* @__PURE__ */ c.jsx("p", { id: "riff-go-text", className: "riff-help", children: "Nyt soitat riffin muistista. Painalluksesi tarkistetaan." }),
        Z.showNotes === !1 && !i.notesShown && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Tällä tasolla sävelet ovat piilossa, kunnes avaat ne. Harjoittelun apu ei vaikuta tähtiin." })
      ] }),
      M && /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": i.hint, onClick: () => a.toggleHint(), children: i.hint ? "Piilota vihje" : "Vihje" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => a.practiceMore(), children: "Harjoittele vielä" })
      ] }),
      I && /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        i.phase === "success" && /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => a.next(), children: i.tutorial ? `Aloita ${De[0].name}` : "Seuraava riffi" }),
        !(i.phase === "success" && i.tutorial) && /* @__PURE__ */ c.jsx("button", { type: "button", className: i.phase === "retry" ? "primary" : "", onClick: () => a.retry(), children: "Yritä uudelleen" }),
        !(i.phase === "success" && i.tutorial) && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => a.practiceMore(), children: "Harjoittele lisää" }),
        Q()
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: u, children: "Lopeta peli" }) })
    ] })
  ] });
}
const Xp = ["practice", "take", "success", "retry"], Gc = (a) => `${De[a - 1]?.name ?? `Kotitreeni ${a}`} – ${De[a - 1]?.title ?? ""}`;
function Jp({ game: a, s: i, titleRef: s }) {
  const u = De.flatMap((w) => w.riffs).map((w) => a.record(w.id)), d = u.filter((w) => w.passed).length, h = u.filter((w) => w.star).length, p = De.find((w) => w.number === i.level.number) ?? De[0], v = !i.tutorial && i.passedInRun.length >= p.riffs.length, y = v ? De.find((w) => w.number === p.number + 1 && i.unlockedLevels.includes(w.number)) : void 0, j = i.tutorial ? "Aloita peli: lyhyt opastus" : y ? `Aloita: ${y.name} – ${y.title}` : v ? "Kaikki kotitreenit suoritettu – valitse uusinta" : `${d > 0 || i.passedInRun.length > 0 ? "Jatka" : "Aloita"}: ${p.name} · Riffi ${i.passedInRun.length + 1}/${p.riffs.length}`, _ = () => y ? a.chooseLevel(y.number) : a.play();
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": "home", "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(xi, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx(Cr, { mode: "peli" }),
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
    /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary riff-play-button", onClick: _, children: j }) }),
    /* @__PURE__ */ c.jsx("h2", { children: "Kotitreenit" }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu, kun edellisen kaikki kolme riffiä on läpäisty." }),
    /* @__PURE__ */ c.jsx("ol", { className: "riff-levels", "data-testid": "levels", children: De.map((w) => {
      const T = i.completedLevels.includes(w.number), M = i.unlockedLevels.includes(w.number), I = i.level.number === w.number && !i.tutorial && !v;
      return /* @__PURE__ */ c.jsxs("li", { className: T ? "done" : M ? "open" : "locked", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsxs("strong", { children: [
            w.name,
            " – ",
            w.title
          ] }),
          /* @__PURE__ */ c.jsx("span", { children: T ? "suoritettu" : I ? "kesken" : M ? "avattu" : "lukittu – läpäise ensin edellinen kotitreeni" }),
          /* @__PURE__ */ c.jsx("span", { className: "riff-level-riffs", children: w.riffs.map((C) => {
            const P = a.record(C.id);
            return /* @__PURE__ */ c.jsxs("span", { className: P.star ? "star" : P.passed ? "passed" : "", children: [
              /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: P.star ? "★" : P.passed ? "✓" : "○" }),
              " ",
              C.title,
              /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: P.star ? ", läpäisty ilman vihjettä" : P.passed ? ", läpäisty" : ", ei vielä läpäisty" })
            ] }, C.id);
          }) })
        ] }),
        M && /* @__PURE__ */ c.jsx("button", { type: "button", className: I ? "primary" : "", onClick: () => a.chooseLevel(w.number, T && !I), children: I ? "Jatka" : T ? "Pelaa uudelleen" : "Aloita" })
      ] }, w.number);
    }) }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Muiden kielten kotitreenit tulevat myöhemmin. Haluatko soittaa oikealla kitaralla? ",
      /* @__PURE__ */ c.jsx("a", { href: Vs("harjoitus"), children: "Riffiharjoitus – oikea kitara" }),
      "."
    ] })
  ] });
}
function Zp({ game: a }) {
  const i = ie.useSyncExternalStore(a.subscribe, a.getState), s = Xp.includes(i.phase) ? "play" : i.phase, u = ie.useRef(null), d = ie.useRef(null), h = ie.useRef(s);
  ie.useEffect(() => {
    h.current !== s && (s === "level-complete" ? d.current?.focus() : u.current?.focus()), h.current = s;
  }, [s]);
  const p = ie.useRef(i.riff.id);
  if (ie.useEffect(() => {
    p.current !== i.riff.id && s === "play" && u.current?.focus(), p.current = i.riff.id;
  }, [i.riff.id, s]), ie.useEffect(() => {
    const y = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, j = () => a.dispose();
    return document.addEventListener("visibilitychange", y), window.addEventListener("pagehide", j), () => {
      document.removeEventListener("visibilitychange", y), window.removeEventListener("pagehide", j);
    };
  }, [a]), i.phase === "home") return /* @__PURE__ */ c.jsx(Jp, { game: a, s: i, titleRef: u });
  const v = () => a.home();
  if (i.phase === "level-complete") {
    const y = i.level.riffs.filter((j) => a.record(j.id).star).length;
    return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-cleared-title", children: [
      /* @__PURE__ */ c.jsx(xi, { mode: "peli" }),
      /* @__PURE__ */ c.jsx(Cr, { mode: "peli" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
        /* @__PURE__ */ c.jsx("p", { className: "riff-cleared-badge", "aria-hidden": "true", children: "★".repeat(y) + "☆".repeat(i.level.riffs.length - y) }),
        /* @__PURE__ */ c.jsx("h2", { id: "riff-cleared-title", tabIndex: -1, ref: d, children: "Onneksi olkoon!" }),
        /* @__PURE__ */ c.jsxs("p", { className: "riff-cleared-big", children: [
          Gc(i.level.number),
          " suoritettu!"
        ] }),
        /* @__PURE__ */ c.jsxs("p", { children: [
          "Läpäisit kaikki kolme riffiä virheettömästi. Tähtiä ",
          y,
          "/",
          i.level.riffs.length,
          y < i.level.riffs.length ? " – tähden saa, kun riffi menee virheettä ilman otossa pyydettyä vihjettä." : " – kaikki ilman vihjettä!"
        ] }),
        i.level.number < De.length ? /* @__PURE__ */ c.jsxs("p", { children: [
          "Seuraava kotitreeni on auki: ",
          Gc(i.level.number + 1),
          "."
        ] }) : /* @__PURE__ */ c.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
        /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
          i.level.number < De.length && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => a.continueLevel(), children: [
            "Jatka: ",
            De[i.level.number].name
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => a.repeatLevel(), children: "Pelaa uudelleen" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: v, children: "Pelin valikko" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ c.jsx(Yp, { game: a, s: i, titleRef: u, onHome: v });
}
const gf = 440, Va = (a) => gf * 2 ** ((a - 69) / 12), Ds = (a, i) => 1200 * Math.log2(a / i), As = 5, em = 100, Bs = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], tm = (a) => {
  const i = [...a].sort((u, d) => u - d), s = i.length >> 1;
  return i.length % 2 ? i[s] : (i[s - 1] + i[s]) / 2;
}, nm = (a) => Bs.reduce((i, s) => Math.abs(Ds(a, Va(s.midi))) < Math.abs(Ds(a, Va(i.midi))) ? s : i);
class rm {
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
    this.target = i === null ? null : Bs.find((s) => s.midi === i) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(i, s) {
    const u = (i.status === "pitch" || i.status === "off-pitch") && i.frequency !== void 0 && i.frequency > 0;
    u && (this.samples.push({ at: s, frequency: i.frequency }), this.lastAt = s), this.samples = this.samples.filter((M) => s - M.at <= this.windowMs), !u && s - this.lastAt > this.windowMs && (this.smoothed = null);
    const d = this.target ?? Bs[0];
    if (!this.samples.length)
      return { status: i.status === "silent" ? "no-signal" : "unreliable", target: d, auto: !this.target };
    const h = tm(this.samples.map((M) => M.frequency)), p = Ds(Math.max(...this.samples.map((M) => M.frequency)), Math.min(...this.samples.map((M) => M.frequency))), v = this.samples[this.samples.length - 1].at - this.samples[0].at, y = this.target ?? nm(h), j = Math.round(69 + 12 * Math.log2(h / gf));
    if (this.samples.length < this.minSamples || v < 100 || p > this.maxSpreadCents)
      return { status: "unreliable", target: y, auto: !this.target, frequency: h, heardMidi: j };
    const _ = Ds(h, Va(y.midi));
    if (Math.abs(_) > em)
      return this.smoothed = null, { status: "far", target: y, auto: !this.target, frequency: h, cents: _, heardMidi: j };
    this.smoothed = this.smoothed === null ? _ : this.smoothed + this.smoothing * (_ - this.smoothed);
    const w = this.smoothed;
    return { status: Math.abs(w) <= As ? "in-tune" : w < 0 ? "flat" : "sharp", target: y, auto: !this.target, frequency: h, cents: w, heardMidi: j };
  }
}
const im = 1e3, sm = 80;
class lm {
  constructor(i, s, u = () => performance.now()) {
    this.audio = i, this.store = s, this.clock = u, this.state = {
      status: "off",
      error: "",
      closed: null,
      device: s.data.device,
      devices: [],
      micInfo: null,
      minRms: Xn.minRms,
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
  settler = new kp();
  settleTimer;
  tunerEngine = new rm();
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
      return i !== this.session || (this.open = !1, this.set({ status: "error", error: op(u), micInfo: null })), !1;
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
    i !== this.state.view && (i === "tuner" && (this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget)), this.open && this.audio.rearm(), this.set({ view: i, tuner: null, ...i === "check" && this.state.check === "waiting" && !this.state.calibrating ? { notice: Qc() } : {} }));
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
    const s = cp(i), u = s.loud ? Xn.minRms : s.threshold;
    this.audio.setMinRms(u), this.audio.rearm(), this.set({ calibrating: !1, minRms: u, noise: s, notice: s.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : this.state.view === "check" && this.state.check === "waiting" ? Qc() : null });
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
    (!h || h.status !== d.status || h.midi !== d.midi) && this.set({ heard: d }), this.calibration && (this.calibration.samples.push(i.rms), u - this.calibration.start >= im && this.finishCalibration(this.calibration.samples)), this.state.muted === "settling" && this.settler.feed(i.status === "silent", u) !== "settling" && this.endSettle();
    const p = this.state.view, v = p === "tuner" ? this.tunerEngine.feed(i, u) : null, y = p === "diagnostics" || p === "check";
    (v || y) && u - this.lastView >= sm && (this.lastView = u, this.set({ ...v ? { tuner: v } : {}, ...y ? { diag: { frame: i, pluck: s, minRms: this.state.minRms, routed: this.routed } } : {} })), p === "practice" && this.listening && this.onFrame(i, s, u);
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
      const s = i.midi === Fs;
      this.set({ check: s ? "ok" : "other", notice: s ? { tone: "good", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii, mutta testisävel on ${ke(Fs)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (this.state.view !== "practice") {
      this.route(i, "not-routed");
      return;
    }
    this.route(i, this.onPluck(i) ? "practice" : "not-routed");
  }
}
const Qc = () => ({ tone: "info", text: `Soita vapaa B-kieli (${ke(Fs)}) ja anna sen soida hetki.` }), am = 450, om = 700;
class um {
  constructor(i, s, u) {
    this.audio = i, this.mic = s, this.store = u;
    const d = De[0].riffs[0];
    this.checker = new za(d.midi, this.round, "mic"), this.state = {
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
    const u = cf(i);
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
      this.set({ modelError: lf(s) });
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
    this.set({ nextHint: !0, feedback: { tone: "hint", text: `Seuraava sävel (${i + 1}/${this.state.riff.midi.length}): ${ke(this.state.riff.midi[i])} – ${Wa(s)}.` } });
  }
  /** Ilman mikrofonia: näytä tai piilota riffin sävelet oman soiton tarkistamiseksi. */
  toggleReveal() {
    this.state.step === "recall" && this.set({ revealed: !this.state.revealed });
  }
  newAttempt(i) {
    this.checker = new za(i.midi, ++this.round, "mic"), this.unsure = null, this.repeatSince = null, this.repeatShown = -1;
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
    h && (i.status === "unclear" || i.status === "off-pitch") ? (this.unsure ??= { since: u, shown: !1 }, !this.unsure.shown && u - this.unsure.since >= am && (this.unsure.shown = !0, this.set({ feedback: { tone: "uncertain", text: i.status === "off-pitch" && i.midi !== void 0 ? `Epävarma tunnistus: lähin sävel on ${ke(i.midi)}, mutta vire on yli 35 senttiä sivussa. Tätä ei arvioida – tarkista viritys virittimellä.` : "Epävarma tunnistus: kuulen ääntä, mutta selvää säveltä ei löydy. Syynä voi olla useampi soiva kieli, taustamelu tai hiljainen soitto. Tätä ei lasketa virheeksi – soita yksi kieli kerrallaan ja anna sen soida hetki." } }))) : (!h || i.status === "pitch") && (this.unsure = null);
    const p = this.checker.next;
    if (!(d.step === "recall" && !d.complete && p !== null && s.reason === "waiting-new-pluck" && s.last?.midi === p && d.index > 0 && d.riff.midi[d.index - 1] === p)) {
      this.repeatSince = null;
      return;
    }
    this.repeatSince ??= u, this.repeatShown !== d.index && u - this.repeatSince >= om && (this.repeatShown = d.index, this.set({ feedback: { tone: "hint", text: "Sama sävel soi yhä. Toistuvaa säveltä varten vaimenna kieli hetkeksi kämmenellä tai sormella ja näppää sitten uudelleen." } }));
  }
}
const Mr = (a, i = 1) => a.toFixed(i).replace(".", ","), wr = (a) => {
  const i = Math.round(Rs(a));
  return `${i < 0 ? "−" : ""}${Math.abs(i)} dB`;
}, yf = (a) => (a > 0 ? "+" : a < 0 ? "−" : "±") + Mr(Math.abs(a), 0);
function cm({ s: a, mic: i }) {
  const s = a.devices.some((u) => u.id === a.device);
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ c.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ c.jsxs("select", { id: "riff-device", value: s || !a.device ? a.device : "", onChange: (u) => i.setDevice(u.target.value), children: [
      /* @__PURE__ */ c.jsx("option", { value: "", children: "Järjestelmän oletus" }),
      a.devices.map((u) => /* @__PURE__ */ c.jsx("option", { value: u.id, children: u.label }, u.id))
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "mic-device", children: [
      a.micInfo ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        "Käytössä: ",
        /* @__PURE__ */ c.jsx("strong", { children: a.micInfo.label || "nimetön äänitulo" }),
        " · ",
        a.micInfo.channels,
        " ",
        a.micInfo.channels === 1 ? "kanava" : "kanavaa",
        " · ",
        Mr(a.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      a.micInfo?.fallback && /* @__PURE__ */ c.jsx(c.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !a.devices.length && a.micInfo && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const fm = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, bc = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, qc = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, dm = { practice: "harjoitukseen", check: "mikrofonitestiin", "not-routed": "ei välitetty (ei kuunteluvuoroa)" };
function hm({ s: a }) {
  const i = a.diag;
  if (!i) return /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const s = i.frame, u = i.pluck, d = s.rms >= i.minRms, h = Math.max(0, Math.min(100, (Rs(s.rms) + 60) / 60 * 100)), p = Math.max(0, Math.min(100, (Rs(i.minRms) + 60) / 60 * 100)), v = (y, j, _, w) => /* @__PURE__ */ c.jsxs("li", { className: y ? "ok" : "no", "data-testid": `diag-${w}`, children: [
    /* @__PURE__ */ c.jsxs("strong", { children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: y ? "●" : "○" }),
      " ",
      j
    ] }),
    /* @__PURE__ */ c.jsx("span", { children: _ })
  ] });
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Rs(s.rms)), children: [
      /* @__PURE__ */ c.jsx("span", { className: "fill", style: { width: h + "%" } }),
      /* @__PURE__ */ c.jsx("span", { className: "threshold", style: { left: p + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ c.jsxs("ol", { className: "riff-stages", children: [
      v(d, "1. Ääntä mikrofonista", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        wr(s.rms),
        " (kynnys ",
        wr(i.minRms),
        ")",
        s.levels.length > 1 ? ` · kanavat ${s.levels.map(wr).join(" / ")}, analysoidaan kanavaa ${s.channel + 1}` : "",
        s.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      v(s.status === "pitch" || s.status === "off-pitch", "2. Sävelkorkeus", s.frequency ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        Mr(s.frequency),
        " Hz · ",
        s.midi !== void 0 ? `${ke(s.midi)} (MIDI ${s.midi})` : "–",
        " · ",
        s.cents !== void 0 ? `${yf(s.cents)} snt` : "",
        " · selkeys ",
        Math.round((s.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        fm[s.status],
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
        ] }) : u.reason ? bc[u.reason] : "–",
        "stable"
      ),
      v(u.armed, "4. Uusi näppäily", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${qc[u.armedBy]}).` : u.reason ? bc[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ c.jsx("strong", { children: ke(u.last.midi) }),
          " (",
          qc[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      v(i.routed.last?.route === "practice" || i.routed.last?.route === "check", "5. Välitetty harjoitukselle", i.routed.last ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        ke(i.routed.last.midi),
        " → ",
        dm[i.routed.last.route],
        " · yhteensä ",
        i.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      a.noise ? `${wr(a.noise.noise)} → äänikynnys ${wr(a.minRms)}` : `ei mitattu, oletuskynnys ${wr(a.minRms)}`,
      ". Diagnostiikka ei lähetä mitään harjoitukseen."
    ] })
  ] });
}
const pm = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function mm({ s: a, mic: i }) {
  const s = a.tuner, u = s?.cents ?? 0, d = s && ["flat", "in-tune", "sharp"].includes(s.status), h = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ c.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ c.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": a.tunerTarget === null, onClick: () => i.setTunerTarget(null), children: "Auto" }),
      Bs.map((p) => /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-pressed": a.tunerTarget === p.midi, onClick: () => i.setTunerTarget(p.midi), children: [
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
        Mr(440 * 2 ** ((s.target.midi - 69) / 12), 2),
        " Hz)",
        s.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ c.jsx("p", { className: "value", "data-testid": "tuner-cents", children: d ? `${yf(u)} senttiä` : "–" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ c.jsx("span", { className: "zone", style: { left: `${50 - As}%`, width: `${As * 2}%` } }),
        d && /* @__PURE__ */ c.jsx("span", { className: "needle", style: { left: h + "%" } }),
        /* @__PURE__ */ c.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ c.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ c.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: s?.status === "far" && s.heardMidi !== void 0 ? `Kuulen ${ke(s.heardMidi)} (${Mr(s.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${s.target.name}. Tarkista, että soitat oikeaa kieltä.` : pm[s?.status ?? "no-signal"] }),
      s?.frequency && s.status !== "far" && /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        Mr(s.frequency, 2),
        " Hz",
        s.heardMidi !== void 0 ? ` · lähin sävel ${ke(s.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      As,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin harjoitus, mutta sen lukemat eivät koskaan mene harjoitukseen."
    ] })
  ] });
}
const kf = {
  user: "",
  background: "Mikrofoni suljettiin, koska välilehti siirtyi taustalle.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite."
};
function xf(a) {
  if (a.calibrating) return "mittaa taustakohinaa";
  if (a.muted === "model") return "tauolla mallin ajan";
  if (a.muted === "settling") return "odottaa, että malli hiljenee";
  const i = a.heard;
  return i ? i.status === "silent" ? "alle äänikynnyksen" : i.status === "pitch" && i.midi !== void 0 ? ke(i.midi) : i.status === "off-pitch" && i.midi !== void 0 ? `${ke(i.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function wf({ m: a, practice: i }) {
  const s = a.closed ? kf[a.closed] : "";
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-micbar ${a.status}`, "data-testid": "mic-bar", children: [
    a.status === "on" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Mikrofoni käytössä" }),
        " · ",
        a.micInfo?.label || "äänitulo"
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: xf(a) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("mic"), children: "Mikrofoni ja viritys" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.closeMic(), children: "Sulje mikrofoni" })
      ] })
    ] }),
    a.status === "permission" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa…" }),
      /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Salli mikrofoni selaimen kysymyksestä. Voit myös harjoitella ilman mikrofonia." }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-actions compact", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.closeMic(), children: "Jatka ilman mikrofonia" }) })
    ] }),
    a.status === "error" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: a.error }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("mic"), children: "Yritä mikrofonia uudelleen" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.closeMic(), children: "Jatka ilman mikrofonia" })
      ] })
    ] }),
    a.status === "off" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      s && /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "status", "data-testid": "mic-closed", children: s }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Mikrofoni ei ole käytössä." }),
        " Voit harjoitella ilman sitä: kuuntele, opettele ja tarkista soittosi korvalla."
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions compact", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("mic"), children: a.closed ? "Ota mikrofoni uudelleen käyttöön" : "Ota mikrofoni käyttöön" }),
        /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.openPanel("tuner"), children: "Viritin" })
      ] })
    ] })
  ] });
}
const vm = { mic: "Mikrofonin valmistelu", tuner: "Viritin", diagnostics: "Mikrofonin diagnostiikka" };
function gm({ m: a, mic: i, practice: s, panel: u, headingRef: d }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-panel", "data-testid": u === "mic" ? "mic-setup" : "tools", children: [
    /* @__PURE__ */ c.jsx("h2", { tabIndex: -1, ref: d, children: vm[u] }),
    /* @__PURE__ */ c.jsx("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: ["mic", "tuner", "diagnostics"].map((h) => /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": u === h, onClick: () => s.openPanel(h), children: h === "mic" ? "Valmistelu" : h === "tuner" ? "Viritin" : "Diagnostiikka" }, h)) }),
    a.status === "permission" && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa… Salli mikrofoni selaimen kysymyksestä." }),
    a.status === "error" && /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: a.error }),
    a.status === "off" && /* @__PURE__ */ c.jsxs("p", { className: "riff-status", role: "status", children: [
      a.closed && a.closed !== "user" ? kf[a.closed] + " " : "",
      "Mikrofoni ei ole auki."
    ] }),
    (a.status === "error" || a.status === "off") && /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => {
      i.start();
    }, children: "Avaa mikrofoni" }) }),
    /* @__PURE__ */ c.jsx(cm, { s: a, mic: i }),
    a.calibrating && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
    u === "mic" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("h3", { children: "Mikrofonin testi" }),
      !a.calibrating && /* @__PURE__ */ c.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ c.jsxs("strong", { children: [
          "vapaa B-kieli (",
          ke(Fs),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki. Testi on vapaaehtoinen."
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: a.status === "on" ? xf(a) : "mikrofoni ei ole auki" })
      ] }),
      a.notice && !a.calibrating && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${a.notice.tone}`, role: "status", "data-testid": "feedback", children: a.notice.text })
    ] }),
    u !== "mic" && a.notice && !a.calibrating && a.notice.tone === "bad" && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: a.notice.text }),
    u === "tuner" && /* @__PURE__ */ c.jsx(mm, { s: a, mic: i }),
    u === "diagnostics" && /* @__PURE__ */ c.jsx(hm, { s: a }),
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => s.closePanel(), children: a.status === "on" ? "Valmis – takaisin harjoitukseen" : "Takaisin harjoitukseen" }),
      a.status === "on" && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i.calibrate(), disabled: a.calibrating, children: "Mittaa taustakohina uudelleen" }),
      a.status === "on" && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.closeMic(), children: "Sulje mikrofoni" })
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
const Sf = { listen: "Kuuntele", learn: "Opettele", recall: "Kokeile muistista" };
function ym({ s: a, practice: i }) {
  return /* @__PURE__ */ c.jsx("nav", { className: "riff-steps", "aria-label": "Harjoittelun vaiheet", children: /* @__PURE__ */ c.jsx("ol", { children: ["listen", "learn", "recall"].map((s, u) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-current": a.step === s ? "step" : void 0, onClick: () => i.setStep(s), children: [
    /* @__PURE__ */ c.jsx("span", { className: "riff-step-number", "aria-hidden": "true", children: u + 1 }),
    " ",
    Sf[s],
    s === "recall" && a.index > 0 && /* @__PURE__ */ c.jsxs("span", { className: "riff-step-progress", children: [
      " · ",
      a.index,
      "/",
      a.riff.midi.length
    ] })
  ] }) }, s)) }) });
}
function km(a, i) {
  return a.riff.midi.map((s, u) => {
    const d = a.modelPlaying && a.playing === u;
    if (a.step === "listen") return { cls: `pending${d ? " model" : ""}`, content: d ? "♪" : "", label: `${u + 1}. sävel${d ? ", soi nyt" : ""}` };
    if (!i && a.step === "recall") return {
      cls: `${a.revealed ? "shown" : "pending"}${d ? " model" : ""}`,
      content: a.revealed ? ke(s) : d ? "♪" : "",
      label: `${u + 1}. sävel${a.revealed ? `: ${ke(s)}` : ""}`
    };
    if (a.step === "learn") return { cls: `shown${d ? " model" : ""}`, content: ke(s), label: `${u + 1}. sävel: ${ke(s)}, ${Wa(a.riff.spots[u])}` };
    const h = a.found[u], p = !a.complete && u === a.index, v = p && a.nextHint;
    return {
      cls: `${h ? "found" : "pending"}${p ? " current" : ""}${d ? " model" : ""}${v ? " memory" : ""}`,
      mark: h ? "found" : "pending",
      content: h ? ke(s) : d ? "♪" : v ? ke(s) : p ? "?" : "",
      symbol: h ? "✓" : void 0,
      label: `${u + 1}. sävel: ${h ? `${ke(s)}, tunnistettu oikeassa kohdassa` : v ? `vihje ${ke(s)}` : "ei vielä soitettu"}${p ? ", vuorossa" : ""}`
    };
  });
}
const xm = (a) => a.modelPlaying ? "Pysäytä malli" : "Kuuntele malli";
function wm({ s: a, m: i, practice: s, headingRef: u }) {
  const d = a.riff.midi.length, h = i.status === "on", p = /* @__PURE__ */ c.jsx(mf, { slots: km(a, h), label: a.step === "recall" && h ? `Kokeile muistista: tunnistettu ${a.index}/${d} säveltä` : `Riffissä on ${d} säveltä` }), v = (j) => /* @__PURE__ */ c.jsx("button", { type: "button", className: j ? "primary" : "", onClick: () => s.listen(), "aria-pressed": a.modelPlaying, "data-testid": "listen", children: xm(a) }), y = a.modelError && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: a.modelError });
  return a.step === "listen" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-listen", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "1. Kuuntele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Kuuntele malliriffi rauhassa niin monta kertaa kuin haluat. Montako säveltä siinä on? Nouseeko vai laskeeko melodia? Toistuuko jokin sävel?" }),
    p,
    y,
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!0),
      /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => s.setStep("learn"), children: [
        "Seuraavaksi: Opettele ",
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : a.step === "learn" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-learn", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "2. Opettele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Näin riffin voi soittaa. Soita sitä omaan tahtiin – tässä vaiheessa mitään ei arvioida." }),
    p,
    /* @__PURE__ */ c.jsx("ol", { className: "riff-notes", "data-testid": "learn-notes", children: a.riff.midi.map((j, _) => /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("strong", { children: ke(j) }),
      " – ",
      Wa(a.riff.spots[_])
    ] }, _)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-tip", children: a.riff.tip }),
    h && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofoni näyttää kuulemansa sävelen ja sen paikan otelaudalla, jos sävel kuuluu riffiin. Se ei tunnista kieltä – sama sävel löytyy usein muualtakin." }),
    y,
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
      a.index,
      "/",
      d
    ] }),
    h ? /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni kertoo, mitkä sävelet se tunnisti oikeassa järjestyksessä. Väärä sävel ei ole virhe: kohta vain odottaa oikeaa säveltä." }) : /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni ei ole käytössä, joten soittoa ei arvioida automaattisesti. Soita riffi ja vertaa sitä malliin kuuntelemalla – tai ota mikrofoni käyttöön yläpuolelta." }),
    a.feedback && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${a.feedback.tone}`, role: "status", "data-testid": "feedback", children: a.feedback.text }),
    y,
    h ? /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      !a.complete && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.showNextHint(), disabled: a.nextHint, children: "Näytä seuraava sävel" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.restartRecall(), className: a.complete ? "primary" : "", children: a.complete ? "Soita uudelleen" : "Aloita alusta" })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      v(!1),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": a.revealed, onClick: () => s.toggleReveal(), children: a.revealed ? "Piilota sävelet" : "Näytä sävelet tarkistukseen" })
    ] })
  ] });
}
function Yc(a, i) {
  const s = ie.useRef(a);
  ie.useEffect(() => {
    s.current !== a && i.current?.focus(), s.current = a;
  }, [a, i]);
}
function jf(a, i) {
  const s = i in a.progress.marked, u = a.progress.heard[i] ?? 0;
  return { marked: s, heard: u, text: [s ? "harjoiteltu (itse kuitattu)" : "", u ? `mikrofoni kuuli kokonaan ${u} ${u === 1 ? "kerran" : "kertaa"}` : ""].filter(Boolean).join(" · ") };
}
function Sm({ s: a, m: i, practice: s, titleRef: u }) {
  const d = a.progress.last && cf(a.progress.last.riff), h = Wt.filter((v) => v.id in a.progress.marked).length, p = s.legacyMicPasses();
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx(Cr, { mode: "harjoitus" }),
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
      Sf[a.progress.last.step],
      ")"
    ] }) }),
    /* @__PURE__ */ c.jsx(wf, { m: i, practice: s }),
    /* @__PURE__ */ c.jsx("h2", { children: "Harjoitukset" }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "practice-summary", children: [
      "Harjoiteltu ",
      h,
      "/",
      Wt.length,
      " riffiä. Kaikki harjoitukset ovat auki: järjestystä ei tarvitse noudattaa."
    ] }),
    De.map((v) => {
      const y = v.riffs.filter((j) => j.id in a.progress.marked).length;
      return /* @__PURE__ */ c.jsxs("section", { className: "riff-set", "aria-labelledby": `riff-set-${v.number}`, children: [
        /* @__PURE__ */ c.jsxs("h3", { id: `riff-set-${v.number}`, children: [
          v.name,
          " – ",
          v.title,
          " ",
          /* @__PURE__ */ c.jsxs("span", { className: "riff-set-count", children: [
            "Harjoiteltu ",
            y,
            "/",
            v.riffs.length
          ] })
        ] }),
        /* @__PURE__ */ c.jsx("ol", { className: "riff-set-list", children: v.riffs.map((j, _) => {
          const w = jf(a, j.id);
          return /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: `riff-set-item${w.marked ? " marked" : ""}`, onClick: () => s.openRiff(j.id), children: [
            /* @__PURE__ */ c.jsx("span", { className: "riff-set-mark", "aria-hidden": "true", children: w.marked ? "✓" : _ + 1 }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { children: j.title }),
              w.text && /* @__PURE__ */ c.jsx("small", { children: w.text })
            ] })
          ] }) }, j.id);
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
      /* @__PURE__ */ c.jsx("a", { href: Vs("peli"), children: "Riffikaiku-peli – virtuaalikitara" }),
      "."
    ] })
  ] });
}
function jm({ s: a, m: i, practice: s, titleRef: u, stepRef: d }) {
  const [h, p] = ie.useState(null), v = ie.useRef();
  ie.useEffect(() => () => clearTimeout(v.current), []), ie.useEffect(() => {
    p(null);
  }, [a.step, a.riff.id]);
  const y = Wt.findIndex((P) => P.id === a.riff.id), j = jf(a, a.riff.id), _ = i.status === "on" && i.muted === null && !i.calibrating && i.heard?.status === "pitch" ? i.heard.midi : void 0, w = a.step !== "recall";
  function T(P) {
    s.tap(P.midi) && (clearTimeout(v.current), p((H) => ({ p: P, n: (H?.n ?? 0) + 1 })), v.current = setTimeout(() => p(null), 600));
  }
  const M = i.status === "on", I = a.step === "learn" || a.step === "recall" && !M && a.revealed ? Ba(a.riff, a.playing) : a.step === "recall" && M ? Ba(a.riff, a.playing, (P) => a.complete || a.found[P] || a.nextHint && P === a.index, (P) => a.found[P] || a.complete ? String(P + 1) : "?") : [], C = _ !== void 0 && a.step === "learn" ? a.riff.spots[a.riff.midi.indexOf(_)] : void 0;
  return C && I.push({ ...C, midi: _, kind: "playing", label: ke(_) }), h && w && I.push({ ...h.p, kind: "playing", label: ke(h.p.midi) }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("header", { className: "riff-round-heading", children: [
      /* @__PURE__ */ c.jsx(Cr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsxs("h1", { id: "riff-title", ref: u, tabIndex: -1, "data-testid": "level-heading", children: [
        a.level.name,
        " · Riffi ",
        a.riffNumber,
        "/",
        a.level.riffs.length
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-name", children: [
        a.riff.title,
        j.marked && /* @__PURE__ */ c.jsx("span", { className: "riff-marked-badge", children: " · ✓ harjoiteltu" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(ym, { s: a, practice: s }),
    /* @__PURE__ */ c.jsx(wf, { m: i, practice: s }),
    /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ c.jsx(wm, { s: a, m: i, practice: s, headingRef: d }),
      a.step === "learn" && i.status === "on" && /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", "data-testid": "learn-heard", children: [
        "Kuulen nyt: ",
        /* @__PURE__ */ c.jsx("strong", { children: _ !== void 0 ? ke(_) : "–" }),
        _ !== void 0 && !a.riff.midi.includes(_) ? " (ei kuulu tähän riffiin)" : ""
      ] }),
      /* @__PURE__ */ c.jsx(
        vf,
        {
          focus: a.level.strings,
          marks: I,
          disabled: !w || a.modelPlaying,
          onAnswer: T,
          caption: w ? "Otelauta: painamalla kuulet sävelen (ei arvioida)" : "Otelauta: soita oikealla kitaralla – mikrofoni kuulee vain sävelkorkeuden, ei kieltä"
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-practice-footer", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": j.marked, onClick: () => s.toggleMarked(), "data-testid": "mark-practiced", className: j.marked ? "marked" : "", children: j.marked ? "✓ Harjoiteltu – poista kuittaus" : "Kuittaa harjoitelluksi" }),
        y > 0 && /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => s.moveRiff(-1), children: [
          /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "←" }),
          " Edellinen riffi"
        ] }),
        y < Wt.length - 1 && /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => s.moveRiff(1), children: [
          "Seuraava riffi ",
          /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.home(), children: "Kaikki harjoitukset" }) })
    ] })
  ] });
}
function Em({ practice: a }) {
  const i = ie.useSyncExternalStore(a.subscribe, a.getState), s = ie.useSyncExternalStore(a.mic.subscribe, a.mic.getState), u = ie.useRef(null), d = ie.useRef(null), h = ie.useRef(null);
  return Yc(i.panel ? "panel" : `${i.view}:${i.riff.id}`, i.panel ? h : u), Yc(i.step, d), ie.useEffect(() => {
    const p = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, v = () => a.dispose(), y = () => {
      a.mic.refreshDevices();
    };
    return document.addEventListener("visibilitychange", p), window.addEventListener("pagehide", v), navigator.mediaDevices?.addEventListener?.("devicechange", y), () => {
      document.removeEventListener("visibilitychange", p), window.removeEventListener("pagehide", v), navigator.mediaDevices?.removeEventListener?.("devicechange", y);
    };
  }, [a]), /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-mode": "harjoitus", "data-view": i.panel ? "panel" : i.view, "aria-labelledby": i.panel ? void 0 : "riff-title", "aria-label": i.panel ? "Riffiharjoitus – oikea kitara" : void 0, children: [
    /* @__PURE__ */ c.jsx(xi, { mode: "harjoitus" }),
    i.panel ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(Cr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsx(gm, { m: s, mic: a.mic, practice: a, panel: i.panel, headingRef: h })
    ] }) : i.view === "home" ? /* @__PURE__ */ c.jsx(Sm, { s: i, m: s, practice: a, titleRef: u }) : /* @__PURE__ */ c.jsx(jm, { s: i, m: s, practice: a, titleRef: u, stepRef: d })
  ] });
}
function _m({ store: a }) {
  const i = wp(a), s = ie.useSyncExternalStore(a.subscribePractice, a.getPractice), u = Wt.filter((h) => h.id in s.marked).length, d = {
    harjoitus: u ? `Harjoiteltu ${u}/${Wt.length} riffiä (itse kuitattu)` : "Mikrofoni on vapaaehtoinen: harjoitella voi myös ilman sitä.",
    peli: i.started ? `Läpäisty ${i.passed}/${i.total} riffiä · tähdet ${i.stars}/${i.total}` : "Aloita lyhyellä kahden sävelen opastuksella."
  };
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-view": "start", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(xi, { mode: null }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx("h1", { id: "riff-title", tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ c.jsx("p", { children: "Lyhyitä, neljän sävelen kitarariffejä kuunneltavaksi ja soitettavaksi. Valitse, harjoitteletko omalla kitaralla vai pelaatko virtuaalikitaralla." })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "learning-grid riff-modes", children: ["harjoitus", "peli"].map((h, p) => /* @__PURE__ */ c.jsxs("a", { className: `learning-card riff-mode-card ${h}`, href: Vs(h), "data-testid": `mode-${h}`, children: [
      /* @__PURE__ */ c.jsx("span", { className: "learning-number", "aria-hidden": "true", children: String(p + 1).padStart(2, "0") }),
      /* @__PURE__ */ c.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ c.jsx("strong", { children: Tr[h].card }),
        /* @__PURE__ */ c.jsx("span", { children: Tr[h].description }),
        /* @__PURE__ */ c.jsx("span", { className: "riff-card-progress", children: d[h] }),
        /* @__PURE__ */ c.jsx("small", { children: Tr[h].action })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, h)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofonin lupaa kysytään vasta, kun otat sen käyttöön harjoituksessa. Ääntä ei tallenneta eikä lähetetä mihinkään. Edistyminen tallentuu vain tähän selaimeen, ja harjoituksen ja pelin tulokset pidetään erillään." })
  ] });
}
const Yn = "musiikin-kartta:riffikaiku:v1", Ln = "musiikin-kartta:riffikaiku:harjoitus:v1", Nm = ["mic", "board"], Tm = ["listen", "learn", "recall"], Ef = "kotitreenit", _f = () => ({
  version: 1,
  structure: Ef,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] },
  practice: { marked: {}, heard: {}, last: null }
}), dn = (a) => typeof a == "number" && Number.isFinite(a) && a >= 0, Nf = (a) => a === "mic" || a === "board", Ua = (a) => Number.isInteger(a) && De.some((i) => i.number === a), Mm = (a) => {
  const i = a;
  return !!i && typeof i == "object" && dn(i.done) && dn(i.solo) && dn(i.lastAt) && i.solo <= i.done && (i.passed === void 0 || dn(i.passed) && i.passed <= i.done && i.solo <= i.passed) && (i.best === void 0 || dn(i.best));
}, ki = (a) => Wt.some((i) => i.id === a), vi = (a) => a && typeof a == "object" && !Array.isArray(a) ? a : null;
function Sr(a) {
  try {
    return vi(JSON.parse(a ?? "null"));
  } catch {
    return null;
  }
}
function Tf(a) {
  const i = { marked: {}, heard: {}, last: null }, s = a;
  if (!s || typeof s != "object") return i;
  for (const d of ["marked", "heard"]) {
    const h = s[d];
    if (h && typeof h == "object")
      for (const [p, v] of Object.entries(h)) ki(p) && dn(v) && (i[d][p] = v);
  }
  const u = s.last;
  return u && typeof u == "object" && typeof u.riff == "string" && ki(u.riff) && Tm.includes(u.step) && (i.last = { riff: u.riff, step: u.step }), i;
}
const Cm = (a) => {
  const i = a;
  return !!i && typeof i == "object" && typeof i.riff == "string" && Nf(i.input) && typeof i.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((s) => dn(i[s])) && (i.passed === void 0 || typeof i.passed == "boolean") && (i.level === void 0 || Number.isInteger(i.level) && i.level > 0);
};
function Pm(a) {
  const i = _f();
  if (!a) return i;
  let s;
  try {
    s = JSON.parse(a);
  } catch {
    return i;
  }
  const u = s;
  if (!u || u.version !== 1) return i;
  i.tutorialDone = u.tutorialDone === !0, i.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (i.device = u.device.slice(0, 256)), Nf(u.input) && (i.input = u.input);
  const d = u.structure !== Ef;
  for (const h of Nm) {
    const p = u.stats?.[h];
    if (p && typeof p == "object")
      for (const [j, _] of Object.entries(p)) Mm(_) && (i.stats[h][j] = { ..._ });
    const v = u.run?.[h];
    if (d) {
      v && v.level === 1 && Array.isArray(v.passed) && (i.run[h] = { level: 1, passed: De[0].riffs.map((j) => j.id).filter((j) => v.passed.includes(j)) });
      continue;
    }
    if (v && Ua(v.level) && Array.isArray(v.passed)) {
      const j = De.find((_) => _.number === v.level).riffs.map((_) => _.id);
      i.run[h] = { level: v.level, passed: j.filter((_) => v.passed.includes(_)) };
    }
    const y = u.levels?.[h];
    Array.isArray(y) && (i.levels[h] = [...new Set(y.filter(Ua))].sort((j, _) => j - _));
  }
  return i.practice = Tf(u.practice), Array.isArray(u.results) && (i.results = u.results.filter(Cm).slice(-300).map((h) => d && !h.legacy ? { ...h, legacy: !0 } : h)), i;
}
class Rm {
  /** storage puuttuu tai heittää (yksityinen ikkuna, estetty tallennus): peli toimii ilman tallennusta. */
  constructor(i, s) {
    this.storage = i, this.locks = s, this.data = _f(), this.data = this.read().data;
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
      return this.storage.getItem(Yn);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(i = this.current()) {
    if (!this.storage || this.memoryOnly) return { data: this.data, fields: null };
    try {
      const s = i === null ? {} : JSON.parse(i);
      if (s && typeof s == "object" && (i === null || s.version === 1))
        return { data: { ...Pm(i), practice: this.data.practice }, fields: s };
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
    const v = (_, w, T) => {
      const M = this.read(_), I = M.fields ? i(M.data) : void 0;
      if (I === void 0) {
        M.fields ? p = M.data : this.warnGame();
        return;
      }
      h = I;
      const C = this.save(M.fields, M.data, w, T);
      return C !== void 0 && (p = M.data), C;
    }, y = () => Fa(Yn, () => this.current(), v, this.locks);
    return (this.migration ? this.migration.then(y) : y()).catch(() => this.warnGame()).then(() => {
      this.pendingWrites--, !this.pendingWrites && !this.memoryOnly && p && (this.data = { ...p, practice: this.data.practice }), s?.(h);
    }), d;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.gameWarning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tulokset voivat kadota, kun suljet sivun.", this.practiceListeners.forEach((i) => i());
  }
  save(i, s, u, d) {
    if (!i || !this.storage) {
      this.warnGame();
      return;
    }
    try {
      const h = { ...s };
      delete h.practice;
      const p = { ...i, ...h };
      if (Object.hasOwn(p, "practice")) {
        if (Sr(this.storage.getItem(Ln))?.version !== 1) {
          this.warnGame();
          return;
        }
        delete p.practice;
      }
      const v = JSON.stringify(Oa(p, u, d));
      return this.storage.setItem(Yn, v), v;
    } catch {
      this.warnGame();
    }
  }
  removeEmbeddedPractice() {
    const i = this.current(), s = Sr(i);
    if (s?.version !== 1 || !Object.hasOwn(s, "practice") || !this.storage) return;
    const u = (d, h, p) => {
      const v = Sr(d);
      if (!(v?.version !== 1 || !Object.hasOwn(v, "practice") || !this.storage))
        try {
          if (Sr(this.storage.getItem(Ln))?.version !== 1) return;
          delete v.practice;
          const y = JSON.stringify(Oa(v, h, p));
          return this.storage.setItem(Yn, y), y;
        } catch {
          this.warnGame();
        }
    };
    if (!this.ordered) {
      u(i);
      return;
    }
    return Fa(Yn, () => this.current(), u, this.locks).catch(() => this.warnGame());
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
    Ua(s) && this.change((u) => (u.run[i] = { level: s, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(i, s) {
    return this.change((u) => {
      if (i.riff === mi.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: d } = i, h = i.passed === !0, p = u.stats[d], v = p[i.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, y = h && !i.hint, j = h && (v.passed ?? 0) === 0, _ = y && v.solo === 0, w = v.best !== void 0 && i.wrong < v.best, T = v.best === void 0 ? i.wrong : Math.min(v.best, i.wrong);
      p[i.riff] = {
        ...v,
        done: v.done + 1,
        passed: (v.passed ?? 0) + (h ? 1 : 0),
        solo: v.solo + (y ? 1 : 0),
        lastAt: i.at,
        best: T
      }, u.results = [...u.results, { ...i, level: i.level ?? uf(i.riff)?.number }].slice(-300);
      let M = !1;
      const I = u.run[d], C = De.find((P) => P.number === I.level);
      return h && C.riffs.some((P) => P.id === i.riff) && !I.passed.includes(i.riff) && (I.passed = C.riffs.map((P) => P.id).filter((P) => P === i.riff || I.passed.includes(P)), I.passed.length === C.riffs.length && (M = !0, u.levels[d].includes(C.number) || (u.levels[d] = [...u.levels[d], C.number].sort((P, H) => P - H)))), { levelComplete: M, firstPass: j, firstStar: _, newBest: w };
    }, s);
  }
  practiceSnapshot(i = this.currentPractice()) {
    if (!this.storage || this.practiceInMemory) return { value: this.practiceFields, migrate: !1, writable: !1 };
    try {
      if (i !== null) {
        const d = Sr(i);
        return d?.version !== 1 ? { value: {}, migrate: !1, writable: !1 } : { value: d, migrate: !1, writable: !0 };
      }
      const s = Sr(this.storage.getItem(Yn)), u = s?.version === 1 ? vi(s.practice) : null;
      return { value: u ?? {}, migrate: u !== null, writable: !0 };
    } catch {
      return { value: this.practiceFields, migrate: !1, writable: !1 };
    }
  }
  currentPractice() {
    if (!this.storage || this.practiceInMemory) return null;
    try {
      return this.storage.getItem(Ln);
    } catch {
      return this.warnPractice(), null;
    }
  }
  warnPractice() {
    this.practiceInMemory = !0, this.practiceWarning = "Selain ei voinut tallentaa riffiharjoitusta. Tämän sivun muutokset voivat kadota, kun suljet sivun.", this.practiceListeners.forEach((i) => i());
  }
  showPractice(i) {
    this.practiceFields = i, this.data.practice = Tf(i), this.practiceListeners.forEach((s) => s());
  }
  getPractice = () => this.data.practice;
  subscribePractice = (i) => (this.practiceListeners.add(i), () => {
    this.practiceListeners.delete(i);
  });
  refreshPractice(i = !1) {
    if (i && this.storage) {
      try {
        if (this.storage.getItem(Ln) !== null) return;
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
    const d = (h, p, v) => {
      const y = this.practiceSnapshot(h), j = { ...y.value }, _ = i(j);
      if (!y.migrate && (s || !_)) {
        this.showPractice(j);
        return;
      }
      let w;
      if (y.writable && this.storage)
        try {
          w = JSON.stringify(Oa({ marked: {}, heard: {}, last: null, ...j, version: 1 }, p, v)), this.storage.setItem(Ln, w), u = y.migrate;
        } catch {
          w = void 0, this.warnPractice();
        }
      else
        this.warnPractice();
      return this.showPractice(j), w;
    };
    if (!this.ordered || !this.storage || this.practiceInMemory) {
      d(this.currentPractice()), u && this.removeEmbeddedPractice();
      return;
    }
    return Fa(Ln, () => this.currentPractice(), d, this.locks).then(() => {
      if (u) return this.removeEmbeddedPractice();
    }).catch(() => this.warnPractice());
  }
  // ---- oikean kitaran riffiharjoitus ----
  /** Itse kuitattu (true) tai kuittaus poistettu (false). */
  setMarked(i, s, u = Date.now()) {
    ki(i) && this.changePractice((d) => {
      const h = { ...vi(d.marked) };
      return (s ? dn(h[i]) : !Object.hasOwn(h, i)) ? !1 : (s ? h[i] = u : delete h[i], d.marked = h, !0);
    });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(i) {
    ki(i) && this.changePractice((s) => {
      const u = vi(s.heard), d = u?.[i];
      return s.heard = { ...u, [i]: (dn(d) ? d : 0) + 1 }, !0;
    });
  }
  setPracticeLast(i, s) {
    ki(i) && this.changePractice((u) => {
      const d = vi(u.last);
      return d?.riff === i && d.step === s ? !1 : (u.last = { ...d, riff: i, step: s }, !0);
    });
  }
}
function Xc() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function Lm({ store: a }) {
  const [i] = ie.useState(() => new xp(new af(), a));
  return ie.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(Zp, { game: i });
}
function Am({ store: a }) {
  const [i] = ie.useState(() => {
    const s = new af();
    return new um(s, new lm(s, a), a);
  });
  return ie.useEffect(() => (i.refreshProgress(), a.subscribePractice(i.refreshProgress)), [i, a]), ie.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(Em, { practice: i });
}
function Im({ mode: a }) {
  const [i] = ie.useState(() => new Rm(Xc(), navigator.locks));
  ie.useEffect(() => {
    document.title = Up(a);
  }, [a]), ie.useEffect(() => {
    const u = Xc();
    if (!u) return;
    const d = (p) => {
      p.storageArea !== u || ![Ln, Yn, null].includes(p.key) || i.refreshPractice(p.key === null || p.key === Ln && p.newValue === null);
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
    a === "harjoitus" ? /* @__PURE__ */ c.jsx(Am, { store: i }) : a === "peli" ? /* @__PURE__ */ c.jsx(Lm, { store: i }) : /* @__PURE__ */ c.jsx(_m, { store: i })
  ] });
}
window.addEventListener("pagehide", () => ap());
const Jc = document.getElementById("riffikaiku");
Jc && Rh.createRoot(Jc).render(/* @__PURE__ */ c.jsx(ie.StrictMode, { children: /* @__PURE__ */ c.jsx(Im, { mode: Vp(location.search) }) }));
//# sourceMappingURL=app.js.map
