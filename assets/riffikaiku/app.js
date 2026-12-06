function Ph(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var Ea = { exports: {} }, di = {}, Na = { exports: {} }, je = {};
var Cc;
function Mh() {
  if (Cc) return je;
  Cc = 1;
  var a = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), v = /* @__PURE__ */ Symbol.for("react.context"), p = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.memo"), N = /* @__PURE__ */ Symbol.for("react.lazy"), S = Symbol.iterator;
  function T(w) {
    return w === null || typeof w != "object" ? null : (w = S && w[S] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, I = Object.assign, C = {};
  function P(w, R, ae) {
    this.props = w, this.context = R, this.refs = C, this.updater = ae || M;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(w, R) {
    if (typeof w != "object" && typeof w != "function" && w != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, w, R, "setState");
  }, P.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function K() {
  }
  K.prototype = P.prototype;
  function G(w, R, ae) {
    this.props = w, this.context = R, this.refs = C, this.updater = ae || M;
  }
  var Z = G.prototype = new K();
  Z.constructor = G, I(Z, P.prototype), Z.isPureReactComponent = !0;
  var ne = Array.isArray, fe = Object.prototype.hasOwnProperty, Ee = { current: null }, de = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(w, R, ae) {
    var ce, ge = {}, ye = null, Ne = null;
    if (R != null) for (ce in R.ref !== void 0 && (Ne = R.ref), R.key !== void 0 && (ye = "" + R.key), R) fe.call(R, ce) && !de.hasOwnProperty(ce) && (ge[ce] = R[ce]);
    var xe = arguments.length - 2;
    if (xe === 1) ge.children = ae;
    else if (1 < xe) {
      for (var Ce = Array(xe), $ = 0; $ < xe; $++) Ce[$] = arguments[$ + 2];
      ge.children = Ce;
    }
    if (w && w.defaultProps) for (ce in xe = w.defaultProps, xe) ge[ce] === void 0 && (ge[ce] = xe[ce]);
    return { $$typeof: a, type: w, key: ye, ref: Ne, props: ge, _owner: Ee.current };
  }
  function le(w, R) {
    return { $$typeof: a, type: w.type, key: R, ref: w.ref, props: w.props, _owner: w._owner };
  }
  function we(w) {
    return typeof w == "object" && w !== null && w.$$typeof === a;
  }
  function Pe(w) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(ae) {
      return R[ae];
    });
  }
  var Be = /\/+/g;
  function ze(w, R) {
    return typeof w == "object" && w !== null && w.key != null ? Pe("" + w.key) : R.toString(36);
  }
  function Ae(w, R, ae, ce, ge) {
    var ye = typeof w;
    (ye === "undefined" || ye === "boolean") && (w = null);
    var Ne = !1;
    if (w === null) Ne = !0;
    else switch (ye) {
      case "string":
      case "number":
        Ne = !0;
        break;
      case "object":
        switch (w.$$typeof) {
          case a:
          case i:
            Ne = !0;
        }
    }
    if (Ne) return Ne = w, ge = ge(Ne), w = ce === "" ? "." + ze(Ne, 0) : ce, ne(ge) ? (ae = "", w != null && (ae = w.replace(Be, "$&/") + "/"), Ae(ge, R, ae, "", function($) {
      return $;
    })) : ge != null && (we(ge) && (ge = le(ge, ae + (!ge.key || Ne && Ne.key === ge.key ? "" : ("" + ge.key).replace(Be, "$&/") + "/") + w)), R.push(ge)), 1;
    if (Ne = 0, ce = ce === "" ? "." : ce + ":", ne(w)) for (var xe = 0; xe < w.length; xe++) {
      ye = w[xe];
      var Ce = ce + ze(ye, xe);
      Ne += Ae(ye, R, ae, Ce, ge);
    }
    else if (Ce = T(w), typeof Ce == "function") for (w = Ce.call(w), xe = 0; !(ye = w.next()).done; ) ye = ye.value, Ce = ce + ze(ye, xe++), Ne += Ae(ye, R, ae, Ce, ge);
    else if (ye === "object") throw R = String(w), Error("Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead.");
    return Ne;
  }
  function We(w, R, ae) {
    if (w == null) return w;
    var ce = [], ge = 0;
    return Ae(w, ce, "", "", function(ye) {
      return R.call(ae, ye, ge++);
    }), ce;
  }
  function Ue(w) {
    if (w._status === -1) {
      var R = w._result;
      R = R(), R.then(function(ae) {
        (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ae);
      }, function(ae) {
        (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ae);
      }), w._status === -1 && (w._status = 0, w._result = R);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var Te = { current: null }, z = { transition: null }, X = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: z, ReactCurrentOwner: Ee };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return je.Children = { map: We, forEach: function(w, R, ae) {
    We(w, function() {
      R.apply(this, arguments);
    }, ae);
  }, count: function(w) {
    var R = 0;
    return We(w, function() {
      R++;
    }), R;
  }, toArray: function(w) {
    return We(w, function(R) {
      return R;
    }) || [];
  }, only: function(w) {
    if (!we(w)) throw Error("React.Children.only expected to receive a single React element child.");
    return w;
  } }, je.Component = P, je.Fragment = s, je.Profiler = d, je.PureComponent = G, je.StrictMode = u, je.Suspense = k, je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = X, je.act = D, je.cloneElement = function(w, R, ae) {
    if (w == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + w + ".");
    var ce = I({}, w.props), ge = w.key, ye = w.ref, Ne = w._owner;
    if (R != null) {
      if (R.ref !== void 0 && (ye = R.ref, Ne = Ee.current), R.key !== void 0 && (ge = "" + R.key), w.type && w.type.defaultProps) var xe = w.type.defaultProps;
      for (Ce in R) fe.call(R, Ce) && !de.hasOwnProperty(Ce) && (ce[Ce] = R[Ce] === void 0 && xe !== void 0 ? xe[Ce] : R[Ce]);
    }
    var Ce = arguments.length - 2;
    if (Ce === 1) ce.children = ae;
    else if (1 < Ce) {
      xe = Array(Ce);
      for (var $ = 0; $ < Ce; $++) xe[$] = arguments[$ + 2];
      ce.children = xe;
    }
    return { $$typeof: a, type: w.type, key: ge, ref: ye, props: ce, _owner: Ne };
  }, je.createContext = function(w) {
    return w = { $$typeof: v, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, w.Provider = { $$typeof: h, _context: w }, w.Consumer = w;
  }, je.createElement = V, je.createFactory = function(w) {
    var R = V.bind(null, w);
    return R.type = w, R;
  }, je.createRef = function() {
    return { current: null };
  }, je.forwardRef = function(w) {
    return { $$typeof: p, render: w };
  }, je.isValidElement = we, je.lazy = function(w) {
    return { $$typeof: N, _payload: { _status: -1, _result: w }, _init: Ue };
  }, je.memo = function(w, R) {
    return { $$typeof: x, type: w, compare: R === void 0 ? null : R };
  }, je.startTransition = function(w) {
    var R = z.transition;
    z.transition = {};
    try {
      w();
    } finally {
      z.transition = R;
    }
  }, je.unstable_act = D, je.useCallback = function(w, R) {
    return Te.current.useCallback(w, R);
  }, je.useContext = function(w) {
    return Te.current.useContext(w);
  }, je.useDebugValue = function() {
  }, je.useDeferredValue = function(w) {
    return Te.current.useDeferredValue(w);
  }, je.useEffect = function(w, R) {
    return Te.current.useEffect(w, R);
  }, je.useId = function() {
    return Te.current.useId();
  }, je.useImperativeHandle = function(w, R, ae) {
    return Te.current.useImperativeHandle(w, R, ae);
  }, je.useInsertionEffect = function(w, R) {
    return Te.current.useInsertionEffect(w, R);
  }, je.useLayoutEffect = function(w, R) {
    return Te.current.useLayoutEffect(w, R);
  }, je.useMemo = function(w, R) {
    return Te.current.useMemo(w, R);
  }, je.useReducer = function(w, R, ae) {
    return Te.current.useReducer(w, R, ae);
  }, je.useRef = function(w) {
    return Te.current.useRef(w);
  }, je.useState = function(w) {
    return Te.current.useState(w);
  }, je.useSyncExternalStore = function(w, R, ae) {
    return Te.current.useSyncExternalStore(w, R, ae);
  }, je.useTransition = function() {
    return Te.current.useTransition();
  }, je.version = "18.3.1", je;
}
var Rc;
function Wa() {
  return Rc || (Rc = 1, Na.exports = Mh()), Na.exports;
}
var Lc;
function Ch() {
  if (Lc) return di;
  Lc = 1;
  var a = Wa(), i = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function v(p, k, x) {
    var N, S = {}, T = null, M = null;
    x !== void 0 && (T = "" + x), k.key !== void 0 && (T = "" + k.key), k.ref !== void 0 && (M = k.ref);
    for (N in k) u.call(k, N) && !h.hasOwnProperty(N) && (S[N] = k[N]);
    if (p && p.defaultProps) for (N in k = p.defaultProps, k) S[N] === void 0 && (S[N] = k[N]);
    return { $$typeof: i, type: p, key: T, ref: M, props: S, _owner: d.current };
  }
  return di.Fragment = s, di.jsx = v, di.jsxs = v, di;
}
var Ac;
function Rh() {
  return Ac || (Ac = 1, Ea.exports = Ch()), Ea.exports;
}
var c = Rh(), te = Wa(), Ms = {}, _a = { exports: {} }, Et = {}, Ta = { exports: {} }, Pa = {};
var Ic;
function Lh() {
  return Ic || (Ic = 1, (function(a) {
    function i(z, X) {
      var D = z.length;
      z.push(X);
      e: for (; 0 < D; ) {
        var w = D - 1 >>> 1, R = z[w];
        if (0 < d(R, X)) z[w] = X, z[D] = R, D = w;
        else break e;
      }
    }
    function s(z) {
      return z.length === 0 ? null : z[0];
    }
    function u(z) {
      if (z.length === 0) return null;
      var X = z[0], D = z.pop();
      if (D !== X) {
        z[0] = D;
        e: for (var w = 0, R = z.length, ae = R >>> 1; w < ae; ) {
          var ce = 2 * (w + 1) - 1, ge = z[ce], ye = ce + 1, Ne = z[ye];
          if (0 > d(ge, D)) ye < R && 0 > d(Ne, ge) ? (z[w] = Ne, z[ye] = D, w = ye) : (z[w] = ge, z[ce] = D, w = ce);
          else if (ye < R && 0 > d(Ne, D)) z[w] = Ne, z[ye] = D, w = ye;
          else break e;
        }
      }
      return X;
    }
    function d(z, X) {
      var D = z.sortIndex - X.sortIndex;
      return D !== 0 ? D : z.id - X.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      a.unstable_now = function() {
        return h.now();
      };
    } else {
      var v = Date, p = v.now();
      a.unstable_now = function() {
        return v.now() - p;
      };
    }
    var k = [], x = [], N = 1, S = null, T = 3, M = !1, I = !1, C = !1, P = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Z(z) {
      for (var X = s(x); X !== null; ) {
        if (X.callback === null) u(x);
        else if (X.startTime <= z) u(x), X.sortIndex = X.expirationTime, i(k, X);
        else break;
        X = s(x);
      }
    }
    function ne(z) {
      if (C = !1, Z(z), !I) if (s(k) !== null) I = !0, Ue(fe);
      else {
        var X = s(x);
        X !== null && Te(ne, X.startTime - z);
      }
    }
    function fe(z, X) {
      I = !1, C && (C = !1, K(V), V = -1), M = !0;
      var D = T;
      try {
        for (Z(X), S = s(k); S !== null && (!(S.expirationTime > X) || z && !Pe()); ) {
          var w = S.callback;
          if (typeof w == "function") {
            S.callback = null, T = S.priorityLevel;
            var R = w(S.expirationTime <= X);
            X = a.unstable_now(), typeof R == "function" ? S.callback = R : S === s(k) && u(k), Z(X);
          } else u(k);
          S = s(k);
        }
        if (S !== null) var ae = !0;
        else {
          var ce = s(x);
          ce !== null && Te(ne, ce.startTime - X), ae = !1;
        }
        return ae;
      } finally {
        S = null, T = D, M = !1;
      }
    }
    var Ee = !1, de = null, V = -1, le = 5, we = -1;
    function Pe() {
      return !(a.unstable_now() - we < le);
    }
    function Be() {
      if (de !== null) {
        var z = a.unstable_now();
        we = z;
        var X = !0;
        try {
          X = de(!0, z);
        } finally {
          X ? ze() : (Ee = !1, de = null);
        }
      } else Ee = !1;
    }
    var ze;
    if (typeof G == "function") ze = function() {
      G(Be);
    };
    else if (typeof MessageChannel < "u") {
      var Ae = new MessageChannel(), We = Ae.port2;
      Ae.port1.onmessage = Be, ze = function() {
        We.postMessage(null);
      };
    } else ze = function() {
      P(Be, 0);
    };
    function Ue(z) {
      de = z, Ee || (Ee = !0, ze());
    }
    function Te(z, X) {
      V = P(function() {
        z(a.unstable_now());
      }, X);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, a.unstable_continueExecution = function() {
      I || M || (I = !0, Ue(fe));
    }, a.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : le = 0 < z ? Math.floor(1e3 / z) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return T;
    }, a.unstable_getFirstCallbackNode = function() {
      return s(k);
    }, a.unstable_next = function(z) {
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
        return z();
      } finally {
        T = D;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function(z, X) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var D = T;
      T = z;
      try {
        return X();
      } finally {
        T = D;
      }
    }, a.unstable_scheduleCallback = function(z, X, D) {
      var w = a.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? w + D : w) : D = w, z) {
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
      return R = D + R, z = { id: N++, callback: X, priorityLevel: z, startTime: D, expirationTime: R, sortIndex: -1 }, D > w ? (z.sortIndex = D, i(x, z), s(k) === null && z === s(x) && (C ? (K(V), V = -1) : C = !0, Te(ne, D - w))) : (z.sortIndex = R, i(k, z), I || M || (I = !0, Ue(fe))), z;
    }, a.unstable_shouldYield = Pe, a.unstable_wrapCallback = function(z) {
      var X = T;
      return function() {
        var D = T;
        T = X;
        try {
          return z.apply(this, arguments);
        } finally {
          T = D;
        }
      };
    };
  })(Pa)), Pa;
}
var Oc;
function Ah() {
  return Oc || (Oc = 1, Ta.exports = Lh()), Ta.exports;
}
var Fc;
function Ih() {
  if (Fc) return Et;
  Fc = 1;
  var a = Wa(), i = Ah();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), d = {};
  function h(e, t) {
    v(e, t), v(e + "Capture", t);
  }
  function v(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var p = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, x = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, N = {}, S = {};
  function T(e) {
    return k.call(S, e) ? !0 : k.call(N, e) ? !1 : x.test(e) ? S[e] = !0 : (N[e] = !0, !1);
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
  var K = /[\-:]([a-z])/g;
  function G(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      K,
      G
    );
    P[t] = new C(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(K, G);
    P[t] = new C(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(K, G);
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
  var ne = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, fe = /* @__PURE__ */ Symbol.for("react.element"), Ee = /* @__PURE__ */ Symbol.for("react.portal"), de = /* @__PURE__ */ Symbol.for("react.fragment"), V = /* @__PURE__ */ Symbol.for("react.strict_mode"), le = /* @__PURE__ */ Symbol.for("react.profiler"), we = /* @__PURE__ */ Symbol.for("react.provider"), Pe = /* @__PURE__ */ Symbol.for("react.context"), Be = /* @__PURE__ */ Symbol.for("react.forward_ref"), ze = /* @__PURE__ */ Symbol.for("react.suspense"), Ae = /* @__PURE__ */ Symbol.for("react.suspense_list"), We = /* @__PURE__ */ Symbol.for("react.memo"), Ue = /* @__PURE__ */ Symbol.for("react.lazy"), Te = /* @__PURE__ */ Symbol.for("react.offscreen"), z = Symbol.iterator;
  function X(e) {
    return e === null || typeof e != "object" ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var D = Object.assign, w;
  function R(e) {
    if (w === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      w = t && t[1] || "";
    }
    return `
` + w + e;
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
        } catch (_) {
          var r = _;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (_) {
          r = _;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (_) {
          r = _;
        }
        e();
      }
    } catch (_) {
      if (_ && r && typeof _.stack == "string") {
        for (var l = _.stack.split(`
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
      case V:
        return "StrictMode";
      case ze:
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
  function $(e) {
    var t = Ce(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
    e._valueTracker || (e._valueTracker = $(e));
  }
  function B(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Ce(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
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
  function Q(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = xe(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function se(e, t) {
    t = t.checked, t != null && Z(e, "checked", t, !1);
  }
  function q(e, t) {
    se(e, t);
    var n = xe(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && pe(e, t.type, xe(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
      for (n = "" + xe(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function _e(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return D({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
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
    var n = xe(t.value), r = xe(t.defaultValue);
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
  var Ye, Mt = (function(e) {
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
  function Ct(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ln = null, bt = null, Gt = null;
  function Zn(e) {
    if (e = Xr(e)) {
      if (typeof Ln != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = Wi(t), Ln(e.stateNode, e.type, t));
    }
  }
  function Ga(e) {
    bt ? Gt ? Gt.push(e) : Gt = [e] : bt = e;
  }
  function Qa() {
    if (bt) {
      var e = bt, t = Gt;
      if (Gt = bt = null, Zn(e), t) for (e = 0; e < t.length; e++) Zn(t[e]);
    }
  }
  function qa(e, t) {
    return e(t);
  }
  function Ya() {
  }
  var Us = !1;
  function Xa(e, t, n) {
    if (Us) return e(t, n);
    Us = !0;
    try {
      return qa(e, t, n);
    } finally {
      Us = !1, (bt !== null || Gt !== null) && (Ya(), Qa());
    }
  }
  function Cr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Wi(n);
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
  var Vs = !1;
  if (p) try {
    var Rr = {};
    Object.defineProperty(Rr, "passive", { get: function() {
      Vs = !0;
    } }), window.addEventListener("test", Rr, Rr), window.removeEventListener("test", Rr, Rr);
  } catch {
    Vs = !1;
  }
  function If(e, t, n, r, l, o, f, m, g) {
    var _ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, _);
    } catch (A) {
      this.onError(A);
    }
  }
  var Lr = !1, Si = null, ji = !1, Hs = null, Of = { onError: function(e) {
    Lr = !0, Si = e;
  } };
  function Ff(e, t, n, r, l, o, f, m, g) {
    Lr = !1, Si = null, If.apply(Of, arguments);
  }
  function zf(e, t, n, r, l, o, f, m, g) {
    if (Ff.apply(this, arguments), Lr) {
      if (Lr) {
        var _ = Si;
        Lr = !1, Si = null;
      } else throw Error(s(198));
      ji || (ji = !0, Hs = _);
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
  function Ja(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Za(e) {
    if (An(e) !== e) throw Error(s(188));
  }
  function $f(e) {
    var t = e.alternate;
    if (!t) {
      if (t = An(e), t === null) throw Error(s(188));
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
          if (o === n) return Za(l), e;
          if (o === r) return Za(l), t;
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
  function eo(e) {
    return e = $f(e), e !== null ? to(e) : null;
  }
  function to(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = to(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var no = i.unstable_scheduleCallback, ro = i.unstable_cancelCallback, Df = i.unstable_shouldYield, Bf = i.unstable_requestPaint, Je = i.unstable_now, Uf = i.unstable_getCurrentPriorityLevel, Ws = i.unstable_ImmediatePriority, io = i.unstable_UserBlockingPriority, Ei = i.unstable_NormalPriority, Vf = i.unstable_LowPriority, so = i.unstable_IdlePriority, Ni = null, Qt = null;
  function Hf(e) {
    if (Qt && typeof Qt.onCommitFiberRoot == "function") try {
      Qt.onCommitFiberRoot(Ni, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var zt = Math.clz32 ? Math.clz32 : bf, Wf = Math.log, Kf = Math.LN2;
  function bf(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Wf(e) / Kf | 0) | 0;
  }
  var _i = 64, Ti = 4194304;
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
  function Pi(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, f = n & 268435455;
    if (f !== 0) {
      var m = f & ~l;
      m !== 0 ? r = Ar(m) : (o &= f, o !== 0 && (r = Ar(o)));
    } else f = n & ~l, f !== 0 ? r = Ar(f) : o !== 0 && (r = Ar(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - zt(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Gf(e, t) {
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
  function Qf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var f = 31 - zt(o), m = 1 << f, g = l[f];
      g === -1 ? ((m & n) === 0 || (m & r) !== 0) && (l[f] = Gf(m, t)) : g <= t && (e.expiredLanes |= m), o &= ~m;
    }
  }
  function Ks(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function lo() {
    var e = _i;
    return _i <<= 1, (_i & 4194240) === 0 && (_i = 64), e;
  }
  function bs(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ir(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - zt(t), e[t] = n;
  }
  function qf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - zt(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function Gs(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - zt(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var $e = 0;
  function ao(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var oo, Qs, uo, co, fo, qs = !1, Mi = [], hn = null, pn = null, mn = null, Or = /* @__PURE__ */ new Map(), Fr = /* @__PURE__ */ new Map(), vn = [], Yf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ho(e, t) {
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
  function zr(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Xr(t), t !== null && Qs(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Xf(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return hn = zr(hn, e, t, n, r, l), !0;
      case "dragenter":
        return pn = zr(pn, e, t, n, r, l), !0;
      case "mouseover":
        return mn = zr(mn, e, t, n, r, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Or.set(o, zr(Or.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Fr.set(o, zr(Fr.get(o) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function po(e) {
    var t = In(e.target);
    if (t !== null) {
      var n = An(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Ja(n), t !== null) {
            e.blockedOn = t, fo(e.priority, function() {
              uo(n);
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
      var n = Xs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        tn = r, n.target.dispatchEvent(r), tn = null;
      } else return t = Xr(n), t !== null && Qs(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function mo(e, t, n) {
    Ci(e) && n.delete(t);
  }
  function Jf() {
    qs = !1, hn !== null && Ci(hn) && (hn = null), pn !== null && Ci(pn) && (pn = null), mn !== null && Ci(mn) && (mn = null), Or.forEach(mo), Fr.forEach(mo);
  }
  function $r(e, t) {
    e.blockedOn === t && (e.blockedOn = null, qs || (qs = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Jf)));
  }
  function Dr(e) {
    function t(l) {
      return $r(l, e);
    }
    if (0 < Mi.length) {
      $r(Mi[0], e);
      for (var n = 1; n < Mi.length; n++) {
        var r = Mi[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (hn !== null && $r(hn, e), pn !== null && $r(pn, e), mn !== null && $r(mn, e), Or.forEach(t), Fr.forEach(t), n = 0; n < vn.length; n++) r = vn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < vn.length && (n = vn[0], n.blockedOn === null); ) po(n), n.blockedOn === null && vn.shift();
  }
  var er = ne.ReactCurrentBatchConfig, Ri = !0;
  function Zf(e, t, n, r) {
    var l = $e, o = er.transition;
    er.transition = null;
    try {
      $e = 1, Ys(e, t, n, r);
    } finally {
      $e = l, er.transition = o;
    }
  }
  function ed(e, t, n, r) {
    var l = $e, o = er.transition;
    er.transition = null;
    try {
      $e = 4, Ys(e, t, n, r);
    } finally {
      $e = l, er.transition = o;
    }
  }
  function Ys(e, t, n, r) {
    if (Ri) {
      var l = Xs(e, t, n, r);
      if (l === null) pl(e, t, r, Li, n), ho(e, r);
      else if (Xf(l, e, t, n, r)) r.stopPropagation();
      else if (ho(e, r), t & 4 && -1 < Yf.indexOf(e)) {
        for (; l !== null; ) {
          var o = Xr(l);
          if (o !== null && oo(o), o = Xs(e, t, n, r), o === null && pl(e, t, r, Li, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else pl(e, t, r, null, n);
    }
  }
  var Li = null;
  function Xs(e, t, n, r) {
    if (Li = null, e = Ct(r), e = In(e), e !== null) if (t = An(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Ja(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Li = e, null;
  }
  function vo(e) {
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
        switch (Uf()) {
          case Ws:
            return 1;
          case io:
            return 4;
          case Ei:
          case Vf:
            return 16;
          case so:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var gn = null, Js = null, Ai = null;
  function go() {
    if (Ai) return Ai;
    var e, t = Js, n = t.length, r, l = "value" in gn ? gn.value : gn.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var f = n - e;
    for (r = 1; r <= f && t[n - r] === l[o - r]; r++) ;
    return Ai = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ii(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Oi() {
    return !0;
  }
  function yo() {
    return !1;
  }
  function Nt(e) {
    function t(n, r, l, o, f) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = f, this.currentTarget = null;
      for (var m in e) e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(o) : o[m]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Oi : yo, this.isPropagationStopped = yo, this;
    }
    return D(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Oi);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Oi);
    }, persist: function() {
    }, isPersistent: Oi }), t;
  }
  var tr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Zs = Nt(tr), Br = D({}, tr, { view: 0, detail: 0 }), td = Nt(Br), el, tl, Ur, Fi = D({}, Br, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: rl, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ur && (Ur && e.type === "mousemove" ? (el = e.screenX - Ur.screenX, tl = e.screenY - Ur.screenY) : tl = el = 0, Ur = e), el);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : tl;
  } }), ko = Nt(Fi), nd = D({}, Fi, { dataTransfer: 0 }), rd = Nt(nd), id = D({}, Br, { relatedTarget: 0 }), nl = Nt(id), sd = D({}, tr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), ld = Nt(sd), ad = D({}, tr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), od = Nt(ad), ud = D({}, tr, { data: 0 }), wo = Nt(ud), cd = {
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
  }, fd = {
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
  }, dd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function hd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = dd[e]) ? !!t[e] : !1;
  }
  function rl() {
    return hd;
  }
  var pd = D({}, Br, { key: function(e) {
    if (e.key) {
      var t = cd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ii(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? fd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: rl, charCode: function(e) {
    return e.type === "keypress" ? Ii(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ii(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), md = Nt(pd), vd = D({}, Fi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), xo = Nt(vd), gd = D({}, Br, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: rl }), yd = Nt(gd), kd = D({}, tr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), wd = Nt(kd), xd = D({}, Fi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Sd = Nt(xd), jd = [9, 13, 27, 32], il = p && "CompositionEvent" in window, Vr = null;
  p && "documentMode" in document && (Vr = document.documentMode);
  var Ed = p && "TextEvent" in window && !Vr, So = p && (!il || Vr && 8 < Vr && 11 >= Vr), jo = " ", Eo = !1;
  function No(e, t) {
    switch (e) {
      case "keyup":
        return jd.indexOf(t.keyCode) !== -1;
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
  function _o(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var nr = !1;
  function Nd(e, t) {
    switch (e) {
      case "compositionend":
        return _o(t);
      case "keypress":
        return t.which !== 32 ? null : (Eo = !0, jo);
      case "textInput":
        return e = t.data, e === jo && Eo ? null : e;
      default:
        return null;
    }
  }
  function _d(e, t) {
    if (nr) return e === "compositionend" || !il && No(e, t) ? (e = go(), Ai = Js = gn = null, nr = !1, e) : null;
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
        return So && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Td = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function To(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Td[e.type] : t === "textarea";
  }
  function Po(e, t, n, r) {
    Ga(r), t = Ui(t, "onChange"), 0 < t.length && (n = new Zs("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Hr = null, Wr = null;
  function Pd(e) {
    bo(e, 0);
  }
  function zi(e) {
    var t = ar(e);
    if (B(t)) return e;
  }
  function Md(e, t) {
    if (e === "change") return t;
  }
  var Mo = !1;
  if (p) {
    var sl;
    if (p) {
      var ll = "oninput" in document;
      if (!ll) {
        var Co = document.createElement("div");
        Co.setAttribute("oninput", "return;"), ll = typeof Co.oninput == "function";
      }
      sl = ll;
    } else sl = !1;
    Mo = sl && (!document.documentMode || 9 < document.documentMode);
  }
  function Ro() {
    Hr && (Hr.detachEvent("onpropertychange", Lo), Wr = Hr = null);
  }
  function Lo(e) {
    if (e.propertyName === "value" && zi(Wr)) {
      var t = [];
      Po(t, Wr, e, Ct(e)), Xa(Pd, t);
    }
  }
  function Cd(e, t, n) {
    e === "focusin" ? (Ro(), Hr = t, Wr = n, Hr.attachEvent("onpropertychange", Lo)) : e === "focusout" && Ro();
  }
  function Rd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return zi(Wr);
  }
  function Ld(e, t) {
    if (e === "click") return zi(t);
  }
  function Ad(e, t) {
    if (e === "input" || e === "change") return zi(t);
  }
  function Id(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var $t = typeof Object.is == "function" ? Object.is : Id;
  function Kr(e, t) {
    if ($t(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!k.call(t, l) || !$t(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Ao(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Io(e, t) {
    var n = Ao(e);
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
      n = Ao(n);
    }
  }
  function Oo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Oo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Fo() {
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
  function al(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Od(e) {
    var t = Fo(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Oo(n.ownerDocument.documentElement, n)) {
      if (r !== null && al(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Io(n, o);
          var f = Io(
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
  var Fd = p && "documentMode" in document && 11 >= document.documentMode, rr = null, ol = null, br = null, ul = !1;
  function zo(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ul || rr == null || rr !== ee(r) || (r = rr, "selectionStart" in r && al(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), br && Kr(br, r) || (br = r, r = Ui(ol, "onSelect"), 0 < r.length && (t = new Zs("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = rr)));
  }
  function $i(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var ir = { animationend: $i("Animation", "AnimationEnd"), animationiteration: $i("Animation", "AnimationIteration"), animationstart: $i("Animation", "AnimationStart"), transitionend: $i("Transition", "TransitionEnd") }, cl = {}, $o = {};
  p && ($o = document.createElement("div").style, "AnimationEvent" in window || (delete ir.animationend.animation, delete ir.animationiteration.animation, delete ir.animationstart.animation), "TransitionEvent" in window || delete ir.transitionend.transition);
  function Di(e) {
    if (cl[e]) return cl[e];
    if (!ir[e]) return e;
    var t = ir[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in $o) return cl[e] = t[n];
    return e;
  }
  var Do = Di("animationend"), Bo = Di("animationiteration"), Uo = Di("animationstart"), Vo = Di("transitionend"), Ho = /* @__PURE__ */ new Map(), Wo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function yn(e, t) {
    Ho.set(e, t), h(t, [e]);
  }
  for (var fl = 0; fl < Wo.length; fl++) {
    var dl = Wo[fl], zd = dl.toLowerCase(), $d = dl[0].toUpperCase() + dl.slice(1);
    yn(zd, "on" + $d);
  }
  yn(Do, "onAnimationEnd"), yn(Bo, "onAnimationIteration"), yn(Uo, "onAnimationStart"), yn("dblclick", "onDoubleClick"), yn("focusin", "onFocus"), yn("focusout", "onBlur"), yn(Vo, "onTransitionEnd"), v("onMouseEnter", ["mouseout", "mouseover"]), v("onMouseLeave", ["mouseout", "mouseover"]), v("onPointerEnter", ["pointerout", "pointerover"]), v("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Gr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Dd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Gr));
  function Ko(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, zf(r, t, void 0, e), e.currentTarget = null;
  }
  function bo(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var f = r.length - 1; 0 <= f; f--) {
          var m = r[f], g = m.instance, _ = m.currentTarget;
          if (m = m.listener, g !== o && l.isPropagationStopped()) break e;
          Ko(l, m, _), o = g;
        }
        else for (f = 0; f < r.length; f++) {
          if (m = r[f], g = m.instance, _ = m.currentTarget, m = m.listener, g !== o && l.isPropagationStopped()) break e;
          Ko(l, m, _), o = g;
        }
      }
    }
    if (ji) throw e = Hs, ji = !1, Hs = null, e;
  }
  function Ke(e, t) {
    var n = t[wl];
    n === void 0 && (n = t[wl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Go(t, e, 2, !1), n.add(r));
  }
  function hl(e, t, n) {
    var r = 0;
    t && (r |= 4), Go(n, e, r, t);
  }
  var Bi = "_reactListening" + Math.random().toString(36).slice(2);
  function Qr(e) {
    if (!e[Bi]) {
      e[Bi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Dd.has(n) || hl(n, !1, e), hl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Bi] || (t[Bi] = !0, hl("selectionchange", !1, t));
    }
  }
  function Go(e, t, n, r) {
    switch (vo(t)) {
      case 1:
        var l = Zf;
        break;
      case 4:
        l = ed;
        break;
      default:
        l = Ys;
    }
    n = l.bind(null, t, n, e), l = void 0, !Vs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function pl(e, t, n, r, l) {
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
          if (f = In(m), f === null) return;
          if (g = f.tag, g === 5 || g === 6) {
            r = o = f;
            continue e;
          }
          m = m.parentNode;
        }
      }
      r = r.return;
    }
    Xa(function() {
      var _ = o, A = Ct(n), O = [];
      e: {
        var L = Ho.get(e);
        if (L !== void 0) {
          var U = Zs, W = e;
          switch (e) {
            case "keypress":
              if (Ii(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = md;
              break;
            case "focusin":
              W = "focus", U = nl;
              break;
            case "focusout":
              W = "blur", U = nl;
              break;
            case "beforeblur":
            case "afterblur":
              U = nl;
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
              U = ko;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = rd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = yd;
              break;
            case Do:
            case Bo:
            case Uo:
              U = ld;
              break;
            case Vo:
              U = wd;
              break;
            case "scroll":
              U = td;
              break;
            case "wheel":
              U = Sd;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = od;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = xo;
          }
          var b = (t & 4) !== 0, Ze = !b && e === "scroll", j = b ? L !== null ? L + "Capture" : null : L;
          b = [];
          for (var y = _, E; y !== null; ) {
            E = y;
            var F = E.stateNode;
            if (E.tag === 5 && F !== null && (E = F, j !== null && (F = Cr(y, j), F != null && b.push(qr(y, F, E)))), Ze) break;
            y = y.return;
          }
          0 < b.length && (L = new U(L, W, null, n, A), O.push({ event: L, listeners: b }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (L = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", L && n !== tn && (W = n.relatedTarget || n.fromElement) && (In(W) || W[nn])) break e;
          if ((U || L) && (L = A.window === A ? A : (L = A.ownerDocument) ? L.defaultView || L.parentWindow : window, U ? (W = n.relatedTarget || n.toElement, U = _, W = W ? In(W) : null, W !== null && (Ze = An(W), W !== Ze || W.tag !== 5 && W.tag !== 6) && (W = null)) : (U = null, W = _), U !== W)) {
            if (b = ko, F = "onMouseLeave", j = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (b = xo, F = "onPointerLeave", j = "onPointerEnter", y = "pointer"), Ze = U == null ? L : ar(U), E = W == null ? L : ar(W), L = new b(F, y + "leave", U, n, A), L.target = Ze, L.relatedTarget = E, F = null, In(A) === _ && (b = new b(j, y + "enter", W, n, A), b.target = E, b.relatedTarget = Ze, F = b), Ze = F, U && W) t: {
              for (b = U, j = W, y = 0, E = b; E; E = sr(E)) y++;
              for (E = 0, F = j; F; F = sr(F)) E++;
              for (; 0 < y - E; ) b = sr(b), y--;
              for (; 0 < E - y; ) j = sr(j), E--;
              for (; y--; ) {
                if (b === j || j !== null && b === j.alternate) break t;
                b = sr(b), j = sr(j);
              }
              b = null;
            }
            else b = null;
            U !== null && Qo(O, L, U, b, !1), W !== null && Ze !== null && Qo(O, Ze, W, b, !0);
          }
        }
        e: {
          if (L = _ ? ar(_) : window, U = L.nodeName && L.nodeName.toLowerCase(), U === "select" || U === "input" && L.type === "file") var Y = Md;
          else if (To(L)) if (Mo) Y = Ad;
          else {
            Y = Rd;
            var re = Cd;
          }
          else (U = L.nodeName) && U.toLowerCase() === "input" && (L.type === "checkbox" || L.type === "radio") && (Y = Ld);
          if (Y && (Y = Y(e, _))) {
            Po(O, Y, n, A);
            break e;
          }
          re && re(e, L, _), e === "focusout" && (re = L._wrapperState) && re.controlled && L.type === "number" && pe(L, "number", L.value);
        }
        switch (re = _ ? ar(_) : window, e) {
          case "focusin":
            (To(re) || re.contentEditable === "true") && (rr = re, ol = _, br = null);
            break;
          case "focusout":
            br = ol = rr = null;
            break;
          case "mousedown":
            ul = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ul = !1, zo(O, n, A);
            break;
          case "selectionchange":
            if (Fd) break;
          case "keydown":
          case "keyup":
            zo(O, n, A);
        }
        var ie;
        if (il) e: {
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
        else nr ? No(e, n) && (oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (oe = "onCompositionStart");
        oe && (So && n.locale !== "ko" && (nr || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && nr && (ie = go()) : (gn = A, Js = "value" in gn ? gn.value : gn.textContent, nr = !0)), re = Ui(_, oe), 0 < re.length && (oe = new wo(oe, e, null, n, A), O.push({ event: oe, listeners: re }), ie ? oe.data = ie : (ie = _o(n), ie !== null && (oe.data = ie)))), (ie = Ed ? Nd(e, n) : _d(e, n)) && (_ = Ui(_, "onBeforeInput"), 0 < _.length && (A = new wo("onBeforeInput", "beforeinput", null, n, A), O.push({ event: A, listeners: _ }), A.data = ie));
      }
      bo(O, t);
    });
  }
  function qr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ui(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Cr(e, n), o != null && r.unshift(qr(e, o, l)), o = Cr(e, t), o != null && r.push(qr(e, o, l))), e = e.return;
    }
    return r;
  }
  function sr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Qo(e, t, n, r, l) {
    for (var o = t._reactName, f = []; n !== null && n !== r; ) {
      var m = n, g = m.alternate, _ = m.stateNode;
      if (g !== null && g === r) break;
      m.tag === 5 && _ !== null && (m = _, l ? (g = Cr(n, o), g != null && f.unshift(qr(n, g, m))) : l || (g = Cr(n, o), g != null && f.push(qr(n, g, m)))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Bd = /\r\n?/g, Ud = /\u0000|\uFFFD/g;
  function qo(e) {
    return (typeof e == "string" ? e : "" + e).replace(Bd, `
`).replace(Ud, "");
  }
  function Vi(e, t, n) {
    if (t = qo(t), qo(e) !== t && n) throw Error(s(425));
  }
  function Hi() {
  }
  var ml = null, vl = null;
  function gl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var yl = typeof setTimeout == "function" ? setTimeout : void 0, Vd = typeof clearTimeout == "function" ? clearTimeout : void 0, Yo = typeof Promise == "function" ? Promise : void 0, Hd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Yo < "u" ? function(e) {
    return Yo.resolve(null).then(e).catch(Wd);
  } : yl;
  function Wd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function kl(e, t) {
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
  function Xo(e) {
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
  var lr = Math.random().toString(36).slice(2), qt = "__reactFiber$" + lr, Yr = "__reactProps$" + lr, nn = "__reactContainer$" + lr, wl = "__reactEvents$" + lr, Kd = "__reactListeners$" + lr, bd = "__reactHandles$" + lr;
  function In(e) {
    var t = e[qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[nn] || n[qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Xo(e); e !== null; ) {
          if (n = e[qt]) return n;
          e = Xo(e);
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
  function ar(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Wi(e) {
    return e[Yr] || null;
  }
  var xl = [], or = -1;
  function wn(e) {
    return { current: e };
  }
  function be(e) {
    0 > or || (e.current = xl[or], xl[or] = null, or--);
  }
  function He(e, t) {
    or++, xl[or] = e.current, e.current = t;
  }
  var xn = {}, dt = wn(xn), kt = wn(!1), On = xn;
  function ur(e, t) {
    var n = e.type.contextTypes;
    if (!n) return xn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ki() {
    be(kt), be(dt);
  }
  function Jo(e, t, n) {
    if (dt.current !== xn) throw Error(s(168));
    He(dt, t), He(kt, n);
  }
  function Zo(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, Ne(e) || "Unknown", l));
    return D({}, n, r);
  }
  function bi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || xn, On = dt.current, He(dt, e), He(kt, kt.current), !0;
  }
  function eu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Zo(e, t, On), r.__reactInternalMemoizedMergedChildContext = e, be(kt), be(dt), He(dt, e)) : be(kt), He(kt, n);
  }
  var rn = null, Gi = !1, Sl = !1;
  function tu(e) {
    rn === null ? rn = [e] : rn.push(e);
  }
  function Gd(e) {
    Gi = !0, tu(e);
  }
  function Sn() {
    if (!Sl && rn !== null) {
      Sl = !0;
      var e = 0, t = $e;
      try {
        var n = rn;
        for ($e = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        rn = null, Gi = !1;
      } catch (l) {
        throw rn !== null && (rn = rn.slice(e + 1)), no(Ws, Sn), l;
      } finally {
        $e = t, Sl = !1;
      }
    }
    return null;
  }
  var cr = [], fr = 0, Qi = null, qi = 0, Rt = [], Lt = 0, Fn = null, sn = 1, ln = "";
  function zn(e, t) {
    cr[fr++] = qi, cr[fr++] = Qi, Qi = e, qi = t;
  }
  function nu(e, t, n) {
    Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = Fn, Fn = e;
    var r = sn;
    e = ln;
    var l = 32 - zt(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - zt(t) + l;
    if (30 < o) {
      var f = l - l % 5;
      o = (r & (1 << f) - 1).toString(32), r >>= f, l -= f, sn = 1 << 32 - zt(t) + l | n << l | r, ln = o + e;
    } else sn = 1 << o | n << l | r, ln = e;
  }
  function jl(e) {
    e.return !== null && (zn(e, 1), nu(e, 1, 0));
  }
  function El(e) {
    for (; e === Qi; ) Qi = cr[--fr], cr[fr] = null, qi = cr[--fr], cr[fr] = null;
    for (; e === Fn; ) Fn = Rt[--Lt], Rt[Lt] = null, ln = Rt[--Lt], Rt[Lt] = null, sn = Rt[--Lt], Rt[Lt] = null;
  }
  var _t = null, Tt = null, Ge = !1, Dt = null;
  function ru(e, t) {
    var n = Ft(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function iu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = kn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Fn !== null ? { id: sn, overflow: ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, _t = e, Tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Nl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function _l(e) {
    if (Ge) {
      var t = Tt;
      if (t) {
        var n = t;
        if (!iu(e, t)) {
          if (Nl(e)) throw Error(s(418));
          t = kn(n.nextSibling);
          var r = _t;
          t && iu(e, t) ? ru(r, n) : (e.flags = e.flags & -4097 | 2, Ge = !1, _t = e);
        }
      } else {
        if (Nl(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Ge = !1, _t = e;
      }
    }
  }
  function su(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    _t = e;
  }
  function Yi(e) {
    if (e !== _t) return !1;
    if (!Ge) return su(e), Ge = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !gl(e.type, e.memoizedProps)), t && (t = Tt)) {
      if (Nl(e)) throw lu(), Error(s(418));
      for (; t; ) ru(e, t), t = kn(t.nextSibling);
    }
    if (su(e), e.tag === 13) {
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
    } else Tt = _t ? kn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function lu() {
    for (var e = Tt; e; ) e = kn(e.nextSibling);
  }
  function dr() {
    Tt = _t = null, Ge = !1;
  }
  function Tl(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  var Qd = ne.ReactCurrentBatchConfig;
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
  function Xi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function au(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ou(e) {
    function t(j, y) {
      if (e) {
        var E = j.deletions;
        E === null ? (j.deletions = [y], j.flags |= 16) : E.push(y);
      }
    }
    function n(j, y) {
      if (!e) return null;
      for (; y !== null; ) t(j, y), y = y.sibling;
      return null;
    }
    function r(j, y) {
      for (j = /* @__PURE__ */ new Map(); y !== null; ) y.key !== null ? j.set(y.key, y) : j.set(y.index, y), y = y.sibling;
      return j;
    }
    function l(j, y) {
      return j = Cn(j, y), j.index = 0, j.sibling = null, j;
    }
    function o(j, y, E) {
      return j.index = E, e ? (E = j.alternate, E !== null ? (E = E.index, E < y ? (j.flags |= 2, y) : E) : (j.flags |= 2, y)) : (j.flags |= 1048576, y);
    }
    function f(j) {
      return e && j.alternate === null && (j.flags |= 2), j;
    }
    function m(j, y, E, F) {
      return y === null || y.tag !== 6 ? (y = ya(E, j.mode, F), y.return = j, y) : (y = l(y, E), y.return = j, y);
    }
    function g(j, y, E, F) {
      var Y = E.type;
      return Y === de ? A(j, y, E.props.children, F, E.key) : y !== null && (y.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === Ue && au(Y) === y.type) ? (F = l(y, E.props), F.ref = Jr(j, y, E), F.return = j, F) : (F = xs(E.type, E.key, E.props, null, j.mode, F), F.ref = Jr(j, y, E), F.return = j, F);
    }
    function _(j, y, E, F) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== E.containerInfo || y.stateNode.implementation !== E.implementation ? (y = ka(E, j.mode, F), y.return = j, y) : (y = l(y, E.children || []), y.return = j, y);
    }
    function A(j, y, E, F, Y) {
      return y === null || y.tag !== 7 ? (y = Kn(E, j.mode, F, Y), y.return = j, y) : (y = l(y, E), y.return = j, y);
    }
    function O(j, y, E) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = ya("" + y, j.mode, E), y.return = j, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case fe:
            return E = xs(y.type, y.key, y.props, null, j.mode, E), E.ref = Jr(j, null, y), E.return = j, E;
          case Ee:
            return y = ka(y, j.mode, E), y.return = j, y;
          case Ue:
            var F = y._init;
            return O(j, F(y._payload), E);
        }
        if (Se(y) || X(y)) return y = Kn(y, j.mode, E, null), y.return = j, y;
        Xi(j, y);
      }
      return null;
    }
    function L(j, y, E, F) {
      var Y = y !== null ? y.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return Y !== null ? null : m(j, y, "" + E, F);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case fe:
            return E.key === Y ? g(j, y, E, F) : null;
          case Ee:
            return E.key === Y ? _(j, y, E, F) : null;
          case Ue:
            return Y = E._init, L(
              j,
              y,
              Y(E._payload),
              F
            );
        }
        if (Se(E) || X(E)) return Y !== null ? null : A(j, y, E, F, null);
        Xi(j, E);
      }
      return null;
    }
    function U(j, y, E, F, Y) {
      if (typeof F == "string" && F !== "" || typeof F == "number") return j = j.get(E) || null, m(y, j, "" + F, Y);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case fe:
            return j = j.get(F.key === null ? E : F.key) || null, g(y, j, F, Y);
          case Ee:
            return j = j.get(F.key === null ? E : F.key) || null, _(y, j, F, Y);
          case Ue:
            var re = F._init;
            return U(j, y, E, re(F._payload), Y);
        }
        if (Se(F) || X(F)) return j = j.get(E) || null, A(y, j, F, Y, null);
        Xi(y, F);
      }
      return null;
    }
    function W(j, y, E, F) {
      for (var Y = null, re = null, ie = y, oe = y = 0, at = null; ie !== null && oe < E.length; oe++) {
        ie.index > oe ? (at = ie, ie = null) : at = ie.sibling;
        var Le = L(j, ie, E[oe], F);
        if (Le === null) {
          ie === null && (ie = at);
          break;
        }
        e && ie && Le.alternate === null && t(j, ie), y = o(Le, y, oe), re === null ? Y = Le : re.sibling = Le, re = Le, ie = at;
      }
      if (oe === E.length) return n(j, ie), Ge && zn(j, oe), Y;
      if (ie === null) {
        for (; oe < E.length; oe++) ie = O(j, E[oe], F), ie !== null && (y = o(ie, y, oe), re === null ? Y = ie : re.sibling = ie, re = ie);
        return Ge && zn(j, oe), Y;
      }
      for (ie = r(j, ie); oe < E.length; oe++) at = U(ie, j, oe, E[oe], F), at !== null && (e && at.alternate !== null && ie.delete(at.key === null ? oe : at.key), y = o(at, y, oe), re === null ? Y = at : re.sibling = at, re = at);
      return e && ie.forEach(function(Rn) {
        return t(j, Rn);
      }), Ge && zn(j, oe), Y;
    }
    function b(j, y, E, F) {
      var Y = X(E);
      if (typeof Y != "function") throw Error(s(150));
      if (E = Y.call(E), E == null) throw Error(s(151));
      for (var re = Y = null, ie = y, oe = y = 0, at = null, Le = E.next(); ie !== null && !Le.done; oe++, Le = E.next()) {
        ie.index > oe ? (at = ie, ie = null) : at = ie.sibling;
        var Rn = L(j, ie, Le.value, F);
        if (Rn === null) {
          ie === null && (ie = at);
          break;
        }
        e && ie && Rn.alternate === null && t(j, ie), y = o(Rn, y, oe), re === null ? Y = Rn : re.sibling = Rn, re = Rn, ie = at;
      }
      if (Le.done) return n(
        j,
        ie
      ), Ge && zn(j, oe), Y;
      if (ie === null) {
        for (; !Le.done; oe++, Le = E.next()) Le = O(j, Le.value, F), Le !== null && (y = o(Le, y, oe), re === null ? Y = Le : re.sibling = Le, re = Le);
        return Ge && zn(j, oe), Y;
      }
      for (ie = r(j, ie); !Le.done; oe++, Le = E.next()) Le = U(ie, j, oe, Le.value, F), Le !== null && (e && Le.alternate !== null && ie.delete(Le.key === null ? oe : Le.key), y = o(Le, y, oe), re === null ? Y = Le : re.sibling = Le, re = Le);
      return e && ie.forEach(function(Th) {
        return t(j, Th);
      }), Ge && zn(j, oe), Y;
    }
    function Ze(j, y, E, F) {
      if (typeof E == "object" && E !== null && E.type === de && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case fe:
            e: {
              for (var Y = E.key, re = y; re !== null; ) {
                if (re.key === Y) {
                  if (Y = E.type, Y === de) {
                    if (re.tag === 7) {
                      n(j, re.sibling), y = l(re, E.props.children), y.return = j, j = y;
                      break e;
                    }
                  } else if (re.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === Ue && au(Y) === re.type) {
                    n(j, re.sibling), y = l(re, E.props), y.ref = Jr(j, re, E), y.return = j, j = y;
                    break e;
                  }
                  n(j, re);
                  break;
                } else t(j, re);
                re = re.sibling;
              }
              E.type === de ? (y = Kn(E.props.children, j.mode, F, E.key), y.return = j, j = y) : (F = xs(E.type, E.key, E.props, null, j.mode, F), F.ref = Jr(j, y, E), F.return = j, j = F);
            }
            return f(j);
          case Ee:
            e: {
              for (re = E.key; y !== null; ) {
                if (y.key === re) if (y.tag === 4 && y.stateNode.containerInfo === E.containerInfo && y.stateNode.implementation === E.implementation) {
                  n(j, y.sibling), y = l(y, E.children || []), y.return = j, j = y;
                  break e;
                } else {
                  n(j, y);
                  break;
                }
                else t(j, y);
                y = y.sibling;
              }
              y = ka(E, j.mode, F), y.return = j, j = y;
            }
            return f(j);
          case Ue:
            return re = E._init, Ze(j, y, re(E._payload), F);
        }
        if (Se(E)) return W(j, y, E, F);
        if (X(E)) return b(j, y, E, F);
        Xi(j, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, y !== null && y.tag === 6 ? (n(j, y.sibling), y = l(y, E), y.return = j, j = y) : (n(j, y), y = ya(E, j.mode, F), y.return = j, j = y), f(j)) : n(j, y);
    }
    return Ze;
  }
  var hr = ou(!0), uu = ou(!1), Ji = wn(null), Zi = null, pr = null, Pl = null;
  function Ml() {
    Pl = pr = Zi = null;
  }
  function Cl(e) {
    var t = Ji.current;
    be(Ji), e._currentValue = t;
  }
  function Rl(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function mr(e, t) {
    Zi = e, Pl = pr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (xt = !0), e.firstContext = null);
  }
  function At(e) {
    var t = e._currentValue;
    if (Pl !== e) if (e = { context: e, memoizedValue: t, next: null }, pr === null) {
      if (Zi === null) throw Error(s(308));
      pr = e, Zi.dependencies = { lanes: 0, firstContext: e };
    } else pr = pr.next = e;
    return t;
  }
  var $n = null;
  function Ll(e) {
    $n === null ? $n = [e] : $n.push(e);
  }
  function cu(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Ll(t)) : (n.next = l.next, l.next = n), t.interleaved = n, an(e, r);
  }
  function an(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var jn = !1;
  function Al(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function fu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function on(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function En(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Me & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, an(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Ll(r)) : (t.next = l.next, l.next = t), r.interleaved = t, an(e, n);
  }
  function es(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Gs(e, n);
    }
  }
  function du(e, t) {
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
  function ts(e, t, n, r) {
    var l = e.updateQueue;
    jn = !1;
    var o = l.firstBaseUpdate, f = l.lastBaseUpdate, m = l.shared.pending;
    if (m !== null) {
      l.shared.pending = null;
      var g = m, _ = g.next;
      g.next = null, f === null ? o = _ : f.next = _, f = g;
      var A = e.alternate;
      A !== null && (A = A.updateQueue, m = A.lastBaseUpdate, m !== f && (m === null ? A.firstBaseUpdate = _ : m.next = _, A.lastBaseUpdate = g));
    }
    if (o !== null) {
      var O = l.baseState;
      f = 0, A = _ = g = null, m = o;
      do {
        var L = m.lane, U = m.eventTime;
        if ((r & L) === L) {
          A !== null && (A = A.next = {
            eventTime: U,
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          });
          e: {
            var W = e, b = m;
            switch (L = t, U = n, b.tag) {
              case 1:
                if (W = b.payload, typeof W == "function") {
                  O = W.call(U, O, L);
                  break e;
                }
                O = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = b.payload, L = typeof W == "function" ? W.call(U, O, L) : W, L == null) break e;
                O = D({}, O, L);
                break e;
              case 2:
                jn = !0;
            }
          }
          m.callback !== null && m.lane !== 0 && (e.flags |= 64, L = l.effects, L === null ? l.effects = [m] : L.push(m));
        } else U = { eventTime: U, lane: L, tag: m.tag, payload: m.payload, callback: m.callback, next: null }, A === null ? (_ = A = U, g = O) : A = A.next = U, f |= L;
        if (m = m.next, m === null) {
          if (m = l.shared.pending, m === null) break;
          L = m, m = L.next, L.next = null, l.lastBaseUpdate = L, l.shared.pending = null;
        }
      } while (!0);
      if (A === null && (g = O), l.baseState = g, l.firstBaseUpdate = _, l.lastBaseUpdate = A, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          f |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      Un |= f, e.lanes = f, e.memoizedState = O;
    }
  }
  function hu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(s(191, l));
        l.call(r);
      }
    }
  }
  var Zr = {}, Yt = wn(Zr), ei = wn(Zr), ti = wn(Zr);
  function Dn(e) {
    if (e === Zr) throw Error(s(174));
    return e;
  }
  function Il(e, t) {
    switch (He(ti, t), He(ei, e), He(Yt, Zr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ie(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ie(t, e);
    }
    be(Yt), He(Yt, t);
  }
  function vr() {
    be(Yt), be(ei), be(ti);
  }
  function pu(e) {
    Dn(ti.current);
    var t = Dn(Yt.current), n = Ie(t, e.type);
    t !== n && (He(ei, e), He(Yt, n));
  }
  function Ol(e) {
    ei.current === e && (be(Yt), be(ei));
  }
  var Qe = wn(0);
  function ns(e) {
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
  var Fl = [];
  function zl() {
    for (var e = 0; e < Fl.length; e++) Fl[e]._workInProgressVersionPrimary = null;
    Fl.length = 0;
  }
  var rs = ne.ReactCurrentDispatcher, $l = ne.ReactCurrentBatchConfig, Bn = 0, qe = null, tt = null, st = null, is = !1, ni = !1, ri = 0, qd = 0;
  function ht() {
    throw Error(s(321));
  }
  function Dl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!$t(e[n], t[n])) return !1;
    return !0;
  }
  function Bl(e, t, n, r, l, o) {
    if (Bn = o, qe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, rs.current = e === null || e.memoizedState === null ? Zd : eh, e = n(r, l), ni) {
      o = 0;
      do {
        if (ni = !1, ri = 0, 25 <= o) throw Error(s(301));
        o += 1, st = tt = null, t.updateQueue = null, rs.current = th, e = n(r, l);
      } while (ni);
    }
    if (rs.current = as, t = tt !== null && tt.next !== null, Bn = 0, st = tt = qe = null, is = !1, t) throw Error(s(300));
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
  function Vl(e) {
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
      var m = f = null, g = null, _ = o;
      do {
        var A = _.lane;
        if ((Bn & A) === A) g !== null && (g = g.next = { lane: 0, action: _.action, hasEagerState: _.hasEagerState, eagerState: _.eagerState, next: null }), r = _.hasEagerState ? _.eagerState : e(r, _.action);
        else {
          var O = {
            lane: A,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null
          };
          g === null ? (m = g = O, f = r) : g = g.next = O, qe.lanes |= A, Un |= A;
        }
        _ = _.next;
      } while (_ !== null && _ !== o);
      g === null ? f = r : g.next = m, $t(r, t.memoizedState) || (xt = !0), t.memoizedState = r, t.baseState = f, t.baseQueue = g, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, qe.lanes |= o, Un |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Hl(e) {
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
      $t(o, t.memoizedState) || (xt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function mu() {
  }
  function vu(e, t) {
    var n = qe, r = It(), l = t(), o = !$t(r.memoizedState, l);
    if (o && (r.memoizedState = l, xt = !0), r = r.queue, Wl(ku.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || st !== null && st.memoizedState.tag & 1) {
      if (n.flags |= 2048, si(9, yu.bind(null, n, r, l, t), void 0, null), lt === null) throw Error(s(349));
      (Bn & 30) !== 0 || gu(n, t, l);
    }
    return l;
  }
  function gu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function yu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, wu(t) && xu(e);
  }
  function ku(e, t, n) {
    return n(function() {
      wu(t) && xu(e);
    });
  }
  function wu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !$t(e, n);
    } catch {
      return !0;
    }
  }
  function xu(e) {
    var t = an(e, 1);
    t !== null && Ht(t, e, 1, -1);
  }
  function Su(e) {
    var t = Xt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ii, lastRenderedState: e }, t.queue = e, e = e.dispatch = Jd.bind(null, qe, e), [t.memoizedState, e];
  }
  function si(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function ju() {
    return It().memoizedState;
  }
  function ss(e, t, n, r) {
    var l = Xt();
    qe.flags |= e, l.memoizedState = si(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ls(e, t, n, r) {
    var l = It();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (tt !== null) {
      var f = tt.memoizedState;
      if (o = f.destroy, r !== null && Dl(r, f.deps)) {
        l.memoizedState = si(t, n, o, r);
        return;
      }
    }
    qe.flags |= e, l.memoizedState = si(1 | t, n, o, r);
  }
  function Eu(e, t) {
    return ss(8390656, 8, e, t);
  }
  function Wl(e, t) {
    return ls(2048, 8, e, t);
  }
  function Nu(e, t) {
    return ls(4, 2, e, t);
  }
  function _u(e, t) {
    return ls(4, 4, e, t);
  }
  function Tu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Pu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ls(4, 4, Tu.bind(null, t, e), n);
  }
  function Kl() {
  }
  function Mu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Dl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Cu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Dl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ru(e, t, n) {
    return (Bn & 21) === 0 ? (e.baseState && (e.baseState = !1, xt = !0), e.memoizedState = n) : ($t(n, t) || (n = lo(), qe.lanes |= n, Un |= n, e.baseState = !0), t);
  }
  function Yd(e, t) {
    var n = $e;
    $e = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = $l.transition;
    $l.transition = {};
    try {
      e(!1), t();
    } finally {
      $e = n, $l.transition = r;
    }
  }
  function Lu() {
    return It().memoizedState;
  }
  function Xd(e, t, n) {
    var r = Pn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Au(e)) Iu(t, n);
    else if (n = cu(e, t, n, r), n !== null) {
      var l = yt();
      Ht(n, e, r, l), Ou(n, t, r);
    }
  }
  function Jd(e, t, n) {
    var r = Pn(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Au(e)) Iu(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var f = t.lastRenderedState, m = o(f, n);
        if (l.hasEagerState = !0, l.eagerState = m, $t(m, f)) {
          var g = t.interleaved;
          g === null ? (l.next = l, Ll(t)) : (l.next = g.next, g.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = cu(e, t, l, r), n !== null && (l = yt(), Ht(n, e, r, l), Ou(n, t, r));
    }
  }
  function Au(e) {
    var t = e.alternate;
    return e === qe || t !== null && t === qe;
  }
  function Iu(e, t) {
    ni = is = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ou(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Gs(e, n);
    }
  }
  var as = { readContext: At, useCallback: ht, useContext: ht, useEffect: ht, useImperativeHandle: ht, useInsertionEffect: ht, useLayoutEffect: ht, useMemo: ht, useReducer: ht, useRef: ht, useState: ht, useDebugValue: ht, useDeferredValue: ht, useTransition: ht, useMutableSource: ht, useSyncExternalStore: ht, useId: ht, unstable_isNewReconciler: !1 }, Zd = { readContext: At, useCallback: function(e, t) {
    return Xt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: At, useEffect: Eu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ss(
      4194308,
      4,
      Tu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ss(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ss(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Xt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Xt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Xd.bind(null, qe, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Xt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Su, useDebugValue: Kl, useDeferredValue: function(e) {
    return Xt().memoizedState = e;
  }, useTransition: function() {
    var e = Su(!1), t = e[0];
    return e = Yd.bind(null, e[1]), Xt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = qe, l = Xt();
    if (Ge) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(s(349));
      (Bn & 30) !== 0 || gu(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, Eu(ku.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, si(9, yu.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Xt(), t = lt.identifierPrefix;
    if (Ge) {
      var n = ln, r = sn;
      n = (r & ~(1 << 32 - zt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ri++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = qd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, eh = {
    readContext: At,
    useCallback: Mu,
    useContext: At,
    useEffect: Wl,
    useImperativeHandle: Pu,
    useInsertionEffect: Nu,
    useLayoutEffect: _u,
    useMemo: Cu,
    useReducer: Vl,
    useRef: ju,
    useState: function() {
      return Vl(ii);
    },
    useDebugValue: Kl,
    useDeferredValue: function(e) {
      var t = It();
      return Ru(t, tt.memoizedState, e);
    },
    useTransition: function() {
      var e = Vl(ii)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: mu,
    useSyncExternalStore: vu,
    useId: Lu,
    unstable_isNewReconciler: !1
  }, th = { readContext: At, useCallback: Mu, useContext: At, useEffect: Wl, useImperativeHandle: Pu, useInsertionEffect: Nu, useLayoutEffect: _u, useMemo: Cu, useReducer: Hl, useRef: ju, useState: function() {
    return Hl(ii);
  }, useDebugValue: Kl, useDeferredValue: function(e) {
    var t = It();
    return tt === null ? t.memoizedState = e : Ru(t, tt.memoizedState, e);
  }, useTransition: function() {
    var e = Hl(ii)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: mu, useSyncExternalStore: vu, useId: Lu, unstable_isNewReconciler: !1 };
  function Bt(e, t) {
    if (e && e.defaultProps) {
      t = D({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function bl(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : D({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var os = { isMounted: function(e) {
    return (e = e._reactInternals) ? An(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), l = Pn(e), o = on(r, l);
    o.payload = t, n != null && (o.callback = n), t = En(e, o, l), t !== null && (Ht(t, e, l, r), es(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = yt(), l = Pn(e), o = on(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = En(e, o, l), t !== null && (Ht(t, e, l, r), es(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = yt(), r = Pn(e), l = on(n, r);
    l.tag = 2, t != null && (l.callback = t), t = En(e, l, r), t !== null && (Ht(t, e, r, n), es(t, e, r));
  } };
  function Fu(e, t, n, r, l, o, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, f) : t.prototype && t.prototype.isPureReactComponent ? !Kr(n, r) || !Kr(l, o) : !0;
  }
  function zu(e, t, n) {
    var r = !1, l = xn, o = t.contextType;
    return typeof o == "object" && o !== null ? o = At(o) : (l = wt(t) ? On : dt.current, r = t.contextTypes, o = (r = r != null) ? ur(e, l) : xn), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = os, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function $u(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && os.enqueueReplaceState(t, t.state, null);
  }
  function Gl(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Al(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = At(o) : (o = wt(t) ? On : dt.current, l.context = ur(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (bl(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && os.enqueueReplaceState(l, l.state, null), ts(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function gr(e, t) {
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
  function Ql(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function ql(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var nh = typeof WeakMap == "function" ? WeakMap : Map;
  function Du(e, t, n) {
    n = on(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ms || (ms = !0, ca = r), ql(e, t);
    }, n;
  }
  function Bu(e, t, n) {
    n = on(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        ql(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      ql(e, t), typeof r != "function" && (_n === null ? _n = /* @__PURE__ */ new Set([this]) : _n.add(this));
      var f = t.stack;
      this.componentDidCatch(t.value, { componentStack: f !== null ? f : "" });
    }), n;
  }
  function Uu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new nh();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = vh.bind(null, e, t, n), t.then(e, e));
  }
  function Vu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Hu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = on(-1, 1), t.tag = 2, En(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var rh = ne.ReactCurrentOwner, xt = !1;
  function gt(e, t, n, r) {
    t.child = e === null ? uu(t, null, n, r) : hr(t, e.child, n, r);
  }
  function Wu(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return mr(t, l), r = Bl(e, t, n, r, o, l), n = Ul(), e !== null && !xt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Ge && n && jl(t), t.flags |= 1, gt(e, t, r, l), t.child);
  }
  function Ku(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !ga(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, bu(e, t, o, r, l)) : (e = xs(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var f = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Kr, n(f, r) && e.ref === t.ref) return un(e, t, l);
    }
    return t.flags |= 1, e = Cn(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function bu(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Kr(o, r) && e.ref === t.ref) if (xt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (xt = !0);
      else return t.lanes = e.lanes, un(e, t, l);
    }
    return Yl(e, t, n, r, l);
  }
  function Gu(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, He(kr, Pt), Pt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, He(kr, Pt), Pt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, He(kr, Pt), Pt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, He(kr, Pt), Pt |= r;
    return gt(e, t, l, n), t.child;
  }
  function Qu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Yl(e, t, n, r, l) {
    var o = wt(n) ? On : dt.current;
    return o = ur(t, o), mr(t, l), n = Bl(e, t, n, r, o, l), r = Ul(), e !== null && !xt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, un(e, t, l)) : (Ge && r && jl(t), t.flags |= 1, gt(e, t, n, l), t.child);
  }
  function qu(e, t, n, r, l) {
    if (wt(n)) {
      var o = !0;
      bi(t);
    } else o = !1;
    if (mr(t, l), t.stateNode === null) cs(e, t), zu(t, n, r), Gl(t, n, r, l), r = !0;
    else if (e === null) {
      var f = t.stateNode, m = t.memoizedProps;
      f.props = m;
      var g = f.context, _ = n.contextType;
      typeof _ == "object" && _ !== null ? _ = At(_) : (_ = wt(n) ? On : dt.current, _ = ur(t, _));
      var A = n.getDerivedStateFromProps, O = typeof A == "function" || typeof f.getSnapshotBeforeUpdate == "function";
      O || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (m !== r || g !== _) && $u(t, f, r, _), jn = !1;
      var L = t.memoizedState;
      f.state = L, ts(t, r, f, l), g = t.memoizedState, m !== r || L !== g || kt.current || jn ? (typeof A == "function" && (bl(t, n, A, r), g = t.memoizedState), (m = jn || Fu(t, n, m, r, L, g, _)) ? (O || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = g), f.props = r, f.state = g, f.context = _, r = m) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      f = t.stateNode, fu(e, t), m = t.memoizedProps, _ = t.type === t.elementType ? m : Bt(t.type, m), f.props = _, O = t.pendingProps, L = f.context, g = n.contextType, typeof g == "object" && g !== null ? g = At(g) : (g = wt(n) ? On : dt.current, g = ur(t, g));
      var U = n.getDerivedStateFromProps;
      (A = typeof U == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (m !== O || L !== g) && $u(t, f, r, g), jn = !1, L = t.memoizedState, f.state = L, ts(t, r, f, l);
      var W = t.memoizedState;
      m !== O || L !== W || kt.current || jn ? (typeof U == "function" && (bl(t, n, U, r), W = t.memoizedState), (_ = jn || Fu(t, n, _, r, L, W, g) || !1) ? (A || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(r, W, g), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(r, W, g)), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = W), f.props = r, f.state = W, f.context = g, r = _) : (typeof f.componentDidUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Xl(e, t, n, r, o, l);
  }
  function Xl(e, t, n, r, l, o) {
    Qu(e, t);
    var f = (t.flags & 128) !== 0;
    if (!r && !f) return l && eu(t, n, !1), un(e, t, o);
    r = t.stateNode, rh.current = t;
    var m = f && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && f ? (t.child = hr(t, e.child, null, o), t.child = hr(t, null, m, o)) : gt(e, t, m, o), t.memoizedState = r.state, l && eu(t, n, !0), t.child;
  }
  function Yu(e) {
    var t = e.stateNode;
    t.pendingContext ? Jo(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Jo(e, t.context, !1), Il(e, t.containerInfo);
  }
  function Xu(e, t, n, r, l) {
    return dr(), Tl(l), t.flags |= 256, gt(e, t, n, r), t.child;
  }
  var Jl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Zl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Ju(e, t, n) {
    var r = t.pendingProps, l = Qe.current, o = !1, f = (t.flags & 128) !== 0, m;
    if ((m = f) || (m = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), m ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), He(Qe, l & 1), e === null)
      return _l(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (f = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, f = { mode: "hidden", children: f }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = f) : o = Ss(f, r, 0, null), e = Kn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Zl(n), t.memoizedState = Jl, e) : ea(t, f));
    if (l = e.memoizedState, l !== null && (m = l.dehydrated, m !== null)) return ih(e, t, f, r, m, l, n);
    if (o) {
      o = r.fallback, f = t.mode, l = e.child, m = l.sibling;
      var g = { mode: "hidden", children: r.children };
      return (f & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = g, t.deletions = null) : (r = Cn(l, g), r.subtreeFlags = l.subtreeFlags & 14680064), m !== null ? o = Cn(m, o) : (o = Kn(o, f, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, f = e.child.memoizedState, f = f === null ? Zl(n) : { baseLanes: f.baseLanes | n, cachePool: null, transitions: f.transitions }, o.memoizedState = f, o.childLanes = e.childLanes & ~n, t.memoizedState = Jl, r;
    }
    return o = e.child, e = o.sibling, r = Cn(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function ea(e, t) {
    return t = Ss({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function us(e, t, n, r) {
    return r !== null && Tl(r), hr(t, e.child, null, n), e = ea(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function ih(e, t, n, r, l, o, f) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ql(Error(s(422))), us(e, t, f, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Ss({ mode: "visible", children: r.children }, l, 0, null), o = Kn(o, l, f, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && hr(t, e.child, null, f), t.child.memoizedState = Zl(f), t.memoizedState = Jl, o);
    if ((t.mode & 1) === 0) return us(e, t, f, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var m = r.dgst;
      return r = m, o = Error(s(419)), r = Ql(o, r, void 0), us(e, t, f, r);
    }
    if (m = (f & e.childLanes) !== 0, xt || m) {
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
      return va(), r = Ql(Error(s(421))), us(e, t, f, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = gh.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Tt = kn(l.nextSibling), _t = t, Ge = !0, Dt = null, e !== null && (Rt[Lt++] = sn, Rt[Lt++] = ln, Rt[Lt++] = Fn, sn = e.id, ln = e.overflow, Fn = t), t = ea(t, r.children), t.flags |= 4096, t);
  }
  function Zu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Rl(e.return, t, n);
  }
  function ta(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function ec(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if (gt(e, t, r.children, n), r = Qe.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Zu(e, n, t);
        else if (e.tag === 19) Zu(e, n, t);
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
    if (He(Qe, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ns(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ta(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ns(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        ta(t, !0, n, null, o);
        break;
      case "together":
        ta(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function cs(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function un(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Un |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = Cn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Cn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function sh(e, t, n) {
    switch (t.tag) {
      case 3:
        Yu(t), dr();
        break;
      case 5:
        pu(t);
        break;
      case 1:
        wt(t.type) && bi(t);
        break;
      case 4:
        Il(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        He(Ji, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (He(Qe, Qe.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ju(e, t, n) : (He(Qe, Qe.current & 1), e = un(e, t, n), e !== null ? e.sibling : null);
        He(Qe, Qe.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return ec(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), He(Qe, Qe.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Gu(e, t, n);
    }
    return un(e, t, n);
  }
  var tc, na, nc, rc;
  tc = function(e, t) {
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
  }, na = function() {
  }, nc = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Dn(Yt.current);
      var o = null;
      switch (n) {
        case "input":
          l = ue(e, l), r = ue(e, r), o = [];
          break;
        case "select":
          l = D({}, l, { value: void 0 }), r = D({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = _e(e, l), r = _e(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Hi);
      }
      it(n, r);
      var f;
      n = null;
      for (_ in l) if (!r.hasOwnProperty(_) && l.hasOwnProperty(_) && l[_] != null) if (_ === "style") {
        var m = l[_];
        for (f in m) m.hasOwnProperty(f) && (n || (n = {}), n[f] = "");
      } else _ !== "dangerouslySetInnerHTML" && _ !== "children" && _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && _ !== "autoFocus" && (d.hasOwnProperty(_) ? o || (o = []) : (o = o || []).push(_, null));
      for (_ in r) {
        var g = r[_];
        if (m = l?.[_], r.hasOwnProperty(_) && g !== m && (g != null || m != null)) if (_ === "style") if (m) {
          for (f in m) !m.hasOwnProperty(f) || g && g.hasOwnProperty(f) || (n || (n = {}), n[f] = "");
          for (f in g) g.hasOwnProperty(f) && m[f] !== g[f] && (n || (n = {}), n[f] = g[f]);
        } else n || (o || (o = []), o.push(
          _,
          n
        )), n = g;
        else _ === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, m = m ? m.__html : void 0, g != null && m !== g && (o = o || []).push(_, g)) : _ === "children" ? typeof g != "string" && typeof g != "number" || (o = o || []).push(_, "" + g) : _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && (d.hasOwnProperty(_) ? (g != null && _ === "onScroll" && Ke("scroll", e), o || m === g || (o = [])) : (o = o || []).push(_, g));
      }
      n && (o = o || []).push("style", n);
      var _ = o;
      (t.updateQueue = _) && (t.flags |= 4);
    }
  }, rc = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function li(e, t) {
    if (!Ge) switch (e.tailMode) {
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
  function lh(e, t, n) {
    var r = t.pendingProps;
    switch (El(t), t.tag) {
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
        return wt(t.type) && Ki(), pt(t), null;
      case 3:
        return r = t.stateNode, vr(), be(kt), be(dt), zl(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Yi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Dt !== null && (ha(Dt), Dt = null))), na(e, t), pt(t), null;
      case 5:
        Ol(t);
        var l = Dn(ti.current);
        if (n = t.type, e !== null && t.stateNode != null) nc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return pt(t), null;
          }
          if (e = Dn(Yt.current), Yi(t)) {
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
                for (l = 0; l < Gr.length; l++) Ke(Gr[l], r);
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
                Q(r, o), Ke("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, Ke("invalid", r);
                break;
              case "textarea":
                Ve(r, o), Ke("invalid", r);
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
                typeof o.onClick == "function" && (r.onclick = Hi);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            f = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = f.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = f.createElement(n, { is: r.is }) : (e = f.createElement(n), n === "select" && (f = e, r.multiple ? f.multiple = !0 : r.size && (f.size = r.size))) : e = f.createElementNS(e, n), e[qt] = t, e[Yr] = r, tc(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < Gr.length; l++) Ke(Gr[l], e);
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
                  Q(e, r), l = ue(e, r), Ke("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = D({}, r, { value: void 0 }), Ke("invalid", e);
                  break;
                case "textarea":
                  Ve(e, r), l = _e(e, r), Ke("invalid", e);
                  break;
                default:
                  l = r;
              }
              it(n, l), m = l;
              for (o in m) if (m.hasOwnProperty(o)) {
                var g = m[o];
                o === "style" ? ve(e, g) : o === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, g != null && Mt(e, g)) : o === "children" ? typeof g == "string" ? (n !== "textarea" || g !== "") && Kt(e, g) : typeof g == "number" && Kt(e, "" + g) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (d.hasOwnProperty(o) ? g != null && o === "onScroll" && Ke("scroll", e) : g != null && Z(e, o, g, f));
              }
              switch (n) {
                case "input":
                  J(e), he(e, r, !1);
                  break;
                case "textarea":
                  J(e), Zt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + xe(r.value));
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
                  typeof l.onClick == "function" && (e.onclick = Hi);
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
        if (e && t.stateNode != null) rc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = Dn(ti.current), Dn(Yt.current), Yi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[qt] = t, (o = r.nodeValue !== n) && (e = _t, e !== null)) switch (e.tag) {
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
        if (be(Qe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ge && Tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) lu(), dr(), t.flags |= 98560, o = !1;
          else if (o = Yi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(s(317));
              o[qt] = t;
            } else dr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            pt(t), o = !1;
          } else Dt !== null && (ha(Dt), Dt = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Qe.current & 1) !== 0 ? nt === 0 && (nt = 3) : va())), t.updateQueue !== null && (t.flags |= 4), pt(t), null);
      case 4:
        return vr(), na(e, t), e === null && Qr(t.stateNode.containerInfo), pt(t), null;
      case 10:
        return Cl(t.type._context), pt(t), null;
      case 17:
        return wt(t.type) && Ki(), pt(t), null;
      case 19:
        if (be(Qe), o = t.memoizedState, o === null) return pt(t), null;
        if (r = (t.flags & 128) !== 0, f = o.rendering, f === null) if (r) li(o, !1);
        else {
          if (nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (f = ns(e), f !== null) {
              for (t.flags |= 128, li(o, !1), r = f.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, f = o.alternate, f === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = f.childLanes, o.lanes = f.lanes, o.child = f.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = f.memoizedProps, o.memoizedState = f.memoizedState, o.updateQueue = f.updateQueue, o.type = f.type, e = f.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return He(Qe, Qe.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Je() > wr && (t.flags |= 128, r = !0, li(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ns(f), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), li(o, !0), o.tail === null && o.tailMode === "hidden" && !f.alternate && !Ge) return pt(t), null;
          } else 2 * Je() - o.renderingStartTime > wr && n !== 1073741824 && (t.flags |= 128, r = !0, li(o, !1), t.lanes = 4194304);
          o.isBackwards ? (f.sibling = t.child, t.child = f) : (n = o.last, n !== null ? n.sibling = f : t.child = f, o.last = f);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Je(), t.sibling = null, n = Qe.current, He(Qe, r ? n & 1 | 2 : n & 1), t) : (pt(t), null);
      case 22:
      case 23:
        return ma(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Pt & 1073741824) !== 0 && (pt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function ah(e, t) {
    switch (El(t), t.tag) {
      case 1:
        return wt(t.type) && Ki(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return vr(), be(kt), be(dt), zl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ol(t), null;
      case 13:
        if (be(Qe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          dr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return be(Qe), null;
      case 4:
        return vr(), null;
      case 10:
        return Cl(t.type._context), null;
      case 22:
      case 23:
        return ma(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var fs = !1, mt = !1, oh = typeof WeakSet == "function" ? WeakSet : Set, H = null;
  function yr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Xe(e, t, r);
    }
    else n.current = null;
  }
  function ra(e, t, n) {
    try {
      n();
    } catch (r) {
      Xe(e, t, r);
    }
  }
  var ic = !1;
  function uh(e, t) {
    if (ml = Ri, e = Fo(), al(e)) {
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
          var f = 0, m = -1, g = -1, _ = 0, A = 0, O = e, L = null;
          t: for (; ; ) {
            for (var U; O !== n || l !== 0 && O.nodeType !== 3 || (m = f + l), O !== o || r !== 0 && O.nodeType !== 3 || (g = f + r), O.nodeType === 3 && (f += O.nodeValue.length), (U = O.firstChild) !== null; )
              L = O, O = U;
            for (; ; ) {
              if (O === e) break t;
              if (L === n && ++_ === l && (m = f), L === o && ++A === r && (g = f), (U = O.nextSibling) !== null) break;
              O = L, L = O.parentNode;
            }
            O = U;
          }
          n = m === -1 || g === -1 ? null : { start: m, end: g };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (vl = { focusedElem: e, selectionRange: n }, Ri = !1, H = t; H !== null; ) if (t = H, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, H = e;
    else for (; H !== null; ) {
      t = H;
      try {
        var W = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (W !== null) {
              var b = W.memoizedProps, Ze = W.memoizedState, j = t.stateNode, y = j.getSnapshotBeforeUpdate(t.elementType === t.type ? b : Bt(t.type, b), Ze);
              j.__reactInternalSnapshotBeforeUpdate = y;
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
        e.return = t.return, H = e;
        break;
      }
      H = t.return;
    }
    return W = ic, ic = !1, W;
  }
  function ai(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && ra(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function ds(e, t) {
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
  function ia(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function sc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, sc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[qt], delete t[Yr], delete t[wl], delete t[Kd], delete t[bd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function lc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ac(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || lc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function sa(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Hi));
    else if (r !== 4 && (e = e.child, e !== null)) for (sa(e, t, n), e = e.sibling; e !== null; ) sa(e, t, n), e = e.sibling;
  }
  function la(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (la(e, t, n), e = e.sibling; e !== null; ) la(e, t, n), e = e.sibling;
  }
  var ut = null, Ut = !1;
  function Nn(e, t, n) {
    for (n = n.child; n !== null; ) oc(e, t, n), n = n.sibling;
  }
  function oc(e, t, n) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function") try {
      Qt.onCommitFiberUnmount(Ni, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || yr(n, t);
      case 6:
        var r = ut, l = Ut;
        ut = null, Nn(e, t, n), ut = r, Ut = l, ut !== null && (Ut ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && (Ut ? (e = ut, n = n.stateNode, e.nodeType === 8 ? kl(e.parentNode, n) : e.nodeType === 1 && kl(e, n), Dr(e)) : kl(ut, n.stateNode));
        break;
      case 4:
        r = ut, l = Ut, ut = n.stateNode.containerInfo, Ut = !0, Nn(e, t, n), ut = r, Ut = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!mt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, f = o.destroy;
            o = o.tag, f !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && ra(n, t, f), l = l.next;
          } while (l !== r);
        }
        Nn(e, t, n);
        break;
      case 1:
        if (!mt && (yr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (m) {
          Xe(n, t, m);
        }
        Nn(e, t, n);
        break;
      case 21:
        Nn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (mt = (r = mt) || n.memoizedState !== null, Nn(e, t, n), mt = r) : Nn(e, t, n);
        break;
      default:
        Nn(e, t, n);
    }
  }
  function uc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new oh()), t.forEach(function(r) {
        var l = yh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Vt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, f = t, m = f;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 5:
              ut = m.stateNode, Ut = !1;
              break e;
            case 3:
              ut = m.stateNode.containerInfo, Ut = !0;
              break e;
            case 4:
              ut = m.stateNode.containerInfo, Ut = !0;
              break e;
          }
          m = m.return;
        }
        if (ut === null) throw Error(s(160));
        oc(o, f, l), ut = null, Ut = !1;
        var g = l.alternate;
        g !== null && (g.return = null), l.return = null;
      } catch (_) {
        Xe(l, t, _);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) cc(t, e), t = t.sibling;
  }
  function cc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Vt(t, e), Jt(e), r & 4) {
          try {
            ai(3, e, e.return), ds(3, e);
          } catch (b) {
            Xe(e, e.return, b);
          }
          try {
            ai(5, e, e.return);
          } catch (b) {
            Xe(e, e.return, b);
          }
        }
        break;
      case 1:
        Vt(t, e), Jt(e), r & 512 && n !== null && yr(n, n.return);
        break;
      case 5:
        if (Vt(t, e), Jt(e), r & 512 && n !== null && yr(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Kt(l, "");
          } catch (b) {
            Xe(e, e.return, b);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, f = n !== null ? n.memoizedProps : o, m = e.type, g = e.updateQueue;
          if (e.updateQueue = null, g !== null) try {
            m === "input" && o.type === "radio" && o.name != null && se(l, o), ot(m, f);
            var _ = ot(m, o);
            for (f = 0; f < g.length; f += 2) {
              var A = g[f], O = g[f + 1];
              A === "style" ? ve(l, O) : A === "dangerouslySetInnerHTML" ? Mt(l, O) : A === "children" ? Kt(l, O) : Z(l, A, O, _);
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
                var U = o.value;
                U != null ? Re(l, !!o.multiple, U, !1) : L !== !!o.multiple && (o.defaultValue != null ? Re(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : Re(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[Yr] = o;
          } catch (b) {
            Xe(e, e.return, b);
          }
        }
        break;
      case 6:
        if (Vt(t, e), Jt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (b) {
            Xe(e, e.return, b);
          }
        }
        break;
      case 3:
        if (Vt(t, e), Jt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Dr(t.containerInfo);
        } catch (b) {
          Xe(e, e.return, b);
        }
        break;
      case 4:
        Vt(t, e), Jt(e);
        break;
      case 13:
        Vt(t, e), Jt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ua = Je())), r & 4 && uc(e);
        break;
      case 22:
        if (A = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (_ = mt) || A, Vt(t, e), mt = _) : Vt(t, e), Jt(e), r & 8192) {
          if (_ = e.memoizedState !== null, (e.stateNode.isHidden = _) && !A && (e.mode & 1) !== 0) for (H = e, A = e.child; A !== null; ) {
            for (O = H = A; H !== null; ) {
              switch (L = H, U = L.child, L.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ai(4, L, L.return);
                  break;
                case 1:
                  yr(L, L.return);
                  var W = L.stateNode;
                  if (typeof W.componentWillUnmount == "function") {
                    r = L, n = L.return;
                    try {
                      t = r, W.props = t.memoizedProps, W.state = t.memoizedState, W.componentWillUnmount();
                    } catch (b) {
                      Xe(r, n, b);
                    }
                  }
                  break;
                case 5:
                  yr(L, L.return);
                  break;
                case 22:
                  if (L.memoizedState !== null) {
                    hc(O);
                    continue;
                  }
              }
              U !== null ? (U.return = L, H = U) : hc(O);
            }
            A = A.sibling;
          }
          e: for (A = null, O = e; ; ) {
            if (O.tag === 5) {
              if (A === null) {
                A = O;
                try {
                  l = O.stateNode, _ ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (m = O.stateNode, g = O.memoizedProps.style, f = g != null && g.hasOwnProperty("display") ? g.display : null, m.style.display = Fe("display", f));
                } catch (b) {
                  Xe(e, e.return, b);
                }
              }
            } else if (O.tag === 6) {
              if (A === null) try {
                O.stateNode.nodeValue = _ ? "" : O.memoizedProps;
              } catch (b) {
                Xe(e, e.return, b);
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
        Vt(t, e), Jt(e), r & 4 && uc(e);
        break;
      case 21:
        break;
      default:
        Vt(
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
            if (lc(n)) {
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
            var o = ac(e);
            la(e, o, l);
            break;
          case 3:
          case 4:
            var f = r.stateNode.containerInfo, m = ac(e);
            sa(e, m, f);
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
  function ch(e, t, n) {
    H = e, fc(e);
  }
  function fc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; H !== null; ) {
      var l = H, o = l.child;
      if (l.tag === 22 && r) {
        var f = l.memoizedState !== null || fs;
        if (!f) {
          var m = l.alternate, g = m !== null && m.memoizedState !== null || mt;
          m = fs;
          var _ = mt;
          if (fs = f, (mt = g) && !_) for (H = l; H !== null; ) f = H, g = f.child, f.tag === 22 && f.memoizedState !== null ? pc(l) : g !== null ? (g.return = f, H = g) : pc(l);
          for (; o !== null; ) H = o, fc(o), o = o.sibling;
          H = l, fs = m, mt = _;
        }
        dc(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, H = o) : dc(e);
    }
  }
  function dc(e) {
    for (; H !== null; ) {
      var t = H;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              mt || ds(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !mt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && hu(t, o, r);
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
                hu(t, f, n);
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
                var _ = t.alternate;
                if (_ !== null) {
                  var A = _.memoizedState;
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
          mt || t.flags & 512 && ia(t);
        } catch (L) {
          Xe(t, t.return, L);
        }
      }
      if (t === e) {
        H = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, H = n;
        break;
      }
      H = t.return;
    }
  }
  function hc(e) {
    for (; H !== null; ) {
      var t = H;
      if (t === e) {
        H = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, H = n;
        break;
      }
      H = t.return;
    }
  }
  function pc(e) {
    for (; H !== null; ) {
      var t = H;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ds(4, t);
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
              ia(t);
            } catch (g) {
              Xe(t, o, g);
            }
            break;
          case 5:
            var f = t.return;
            try {
              ia(t);
            } catch (g) {
              Xe(t, f, g);
            }
        }
      } catch (g) {
        Xe(t, t.return, g);
      }
      if (t === e) {
        H = null;
        break;
      }
      var m = t.sibling;
      if (m !== null) {
        m.return = t.return, H = m;
        break;
      }
      H = t.return;
    }
  }
  var fh = Math.ceil, hs = ne.ReactCurrentDispatcher, aa = ne.ReactCurrentOwner, Ot = ne.ReactCurrentBatchConfig, Me = 0, lt = null, et = null, ct = 0, Pt = 0, kr = wn(0), nt = 0, oi = null, Un = 0, ps = 0, oa = 0, ui = null, St = null, ua = 0, wr = 1 / 0, cn = null, ms = !1, ca = null, _n = null, vs = !1, Tn = null, gs = 0, ci = 0, fa = null, ys = -1, ks = 0;
  function yt() {
    return (Me & 6) !== 0 ? Je() : ys !== -1 ? ys : ys = Je();
  }
  function Pn(e) {
    return (e.mode & 1) === 0 ? 1 : (Me & 2) !== 0 && ct !== 0 ? ct & -ct : Qd.transition !== null ? (ks === 0 && (ks = lo()), ks) : (e = $e, e !== 0 || (e = window.event, e = e === void 0 ? 16 : vo(e.type)), e);
  }
  function Ht(e, t, n, r) {
    if (50 < ci) throw ci = 0, fa = null, Error(s(185));
    Ir(e, n, r), ((Me & 2) === 0 || e !== lt) && (e === lt && ((Me & 2) === 0 && (ps |= n), nt === 4 && Mn(e, ct)), jt(e, r), n === 1 && Me === 0 && (t.mode & 1) === 0 && (wr = Je() + 500, Gi && Sn()));
  }
  function jt(e, t) {
    var n = e.callbackNode;
    Qf(e, t);
    var r = Pi(e, e === lt ? ct : 0);
    if (r === 0) n !== null && ro(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && ro(n), t === 1) e.tag === 0 ? Gd(vc.bind(null, e)) : tu(vc.bind(null, e)), Hd(function() {
        (Me & 6) === 0 && Sn();
      }), n = null;
      else {
        switch (ao(r)) {
          case 1:
            n = Ws;
            break;
          case 4:
            n = io;
            break;
          case 16:
            n = Ei;
            break;
          case 536870912:
            n = so;
            break;
          default:
            n = Ei;
        }
        n = Ec(n, mc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function mc(e, t) {
    if (ys = -1, ks = 0, (Me & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (xr() && e.callbackNode !== n) return null;
    var r = Pi(e, e === lt ? ct : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ws(e, r);
    else {
      t = r;
      var l = Me;
      Me |= 2;
      var o = yc();
      (lt !== e || ct !== t) && (cn = null, wr = Je() + 500, Hn(e, t));
      do
        try {
          ph();
          break;
        } catch (m) {
          gc(e, m);
        }
      while (!0);
      Ml(), hs.current = o, Me = l, et !== null ? t = 0 : (lt = null, ct = 0, t = nt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ks(e), l !== 0 && (r = l, t = da(e, l))), t === 1) throw n = oi, Hn(e, 0), Mn(e, r), jt(e, Je()), n;
      if (t === 6) Mn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !dh(l) && (t = ws(e, r), t === 2 && (o = Ks(e), o !== 0 && (r = o, t = da(e, o))), t === 1)) throw n = oi, Hn(e, 0), Mn(e, r), jt(e, Je()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            Wn(e, St, cn);
            break;
          case 3:
            if (Mn(e, r), (r & 130023424) === r && (t = ua + 500 - Je(), 10 < t)) {
              if (Pi(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                yt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = yl(Wn.bind(null, e, St, cn), t);
              break;
            }
            Wn(e, St, cn);
            break;
          case 4:
            if (Mn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var f = 31 - zt(r);
              o = 1 << f, f = t[f], f > l && (l = f), r &= ~o;
            }
            if (r = l, r = Je() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * fh(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = yl(Wn.bind(null, e, St, cn), r);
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
    return jt(e, Je()), e.callbackNode === n ? mc.bind(null, e) : null;
  }
  function da(e, t) {
    var n = ui;
    return e.current.memoizedState.isDehydrated && (Hn(e, t).flags |= 256), e = ws(e, t), e !== 2 && (t = St, St = n, t !== null && ha(t)), e;
  }
  function ha(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function dh(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!$t(o(), l)) return !1;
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
    for (t &= ~oa, t &= ~ps, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - zt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function vc(e) {
    if ((Me & 6) !== 0) throw Error(s(327));
    xr();
    var t = Pi(e, 0);
    if ((t & 1) === 0) return jt(e, Je()), null;
    var n = ws(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Ks(e);
      r !== 0 && (t = r, n = da(e, r));
    }
    if (n === 1) throw n = oi, Hn(e, 0), Mn(e, t), jt(e, Je()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Wn(e, St, cn), jt(e, Je()), null;
  }
  function pa(e, t) {
    var n = Me;
    Me |= 1;
    try {
      return e(t);
    } finally {
      Me = n, Me === 0 && (wr = Je() + 500, Gi && Sn());
    }
  }
  function Vn(e) {
    Tn !== null && Tn.tag === 0 && (Me & 6) === 0 && xr();
    var t = Me;
    Me |= 1;
    var n = Ot.transition, r = $e;
    try {
      if (Ot.transition = null, $e = 1, e) return e();
    } finally {
      $e = r, Ot.transition = n, Me = t, (Me & 6) === 0 && Sn();
    }
  }
  function ma() {
    Pt = kr.current, be(kr);
  }
  function Hn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Vd(n)), et !== null) for (n = et.return; n !== null; ) {
      var r = n;
      switch (El(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Ki();
          break;
        case 3:
          vr(), be(kt), be(dt), zl();
          break;
        case 5:
          Ol(r);
          break;
        case 4:
          vr();
          break;
        case 13:
          be(Qe);
          break;
        case 19:
          be(Qe);
          break;
        case 10:
          Cl(r.type._context);
          break;
        case 22:
        case 23:
          ma();
      }
      n = n.return;
    }
    if (lt = e, et = e = Cn(e.current, null), ct = Pt = t, nt = 0, oi = null, oa = ps = Un = 0, St = ui = null, $n !== null) {
      for (t = 0; t < $n.length; t++) if (n = $n[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var f = o.next;
          o.next = l, r.next = f;
        }
        n.pending = r;
      }
      $n = null;
    }
    return e;
  }
  function gc(e, t) {
    do {
      var n = et;
      try {
        if (Ml(), rs.current = as, is) {
          for (var r = qe.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          is = !1;
        }
        if (Bn = 0, st = tt = qe = null, ni = !1, ri = 0, aa.current = null, n === null || n.return === null) {
          nt = 1, oi = t, et = null;
          break;
        }
        e: {
          var o = e, f = n.return, m = n, g = t;
          if (t = ct, m.flags |= 32768, g !== null && typeof g == "object" && typeof g.then == "function") {
            var _ = g, A = m, O = A.tag;
            if ((A.mode & 1) === 0 && (O === 0 || O === 11 || O === 15)) {
              var L = A.alternate;
              L ? (A.updateQueue = L.updateQueue, A.memoizedState = L.memoizedState, A.lanes = L.lanes) : (A.updateQueue = null, A.memoizedState = null);
            }
            var U = Vu(f);
            if (U !== null) {
              U.flags &= -257, Hu(U, f, m, o, t), U.mode & 1 && Uu(o, _, t), t = U, g = _;
              var W = t.updateQueue;
              if (W === null) {
                var b = /* @__PURE__ */ new Set();
                b.add(g), t.updateQueue = b;
              } else W.add(g);
              break e;
            } else {
              if ((t & 1) === 0) {
                Uu(o, _, t), va();
                break e;
              }
              g = Error(s(426));
            }
          } else if (Ge && m.mode & 1) {
            var Ze = Vu(f);
            if (Ze !== null) {
              (Ze.flags & 65536) === 0 && (Ze.flags |= 256), Hu(Ze, f, m, o, t), Tl(gr(g, m));
              break e;
            }
          }
          o = g = gr(g, m), nt !== 4 && (nt = 2), ui === null ? ui = [o] : ui.push(o), o = f;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var j = Du(o, g, t);
                du(o, j);
                break e;
              case 1:
                m = g;
                var y = o.type, E = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (_n === null || !_n.has(E)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var F = Bu(o, m, t);
                  du(o, F);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        wc(n);
      } catch (Y) {
        t = Y, et === n && n !== null && (et = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function yc() {
    var e = hs.current;
    return hs.current = as, e === null ? as : e;
  }
  function va() {
    (nt === 0 || nt === 3 || nt === 2) && (nt = 4), lt === null || (Un & 268435455) === 0 && (ps & 268435455) === 0 || Mn(lt, ct);
  }
  function ws(e, t) {
    var n = Me;
    Me |= 2;
    var r = yc();
    (lt !== e || ct !== t) && (cn = null, Hn(e, t));
    do
      try {
        hh();
        break;
      } catch (l) {
        gc(e, l);
      }
    while (!0);
    if (Ml(), Me = n, hs.current = r, et !== null) throw Error(s(261));
    return lt = null, ct = 0, nt;
  }
  function hh() {
    for (; et !== null; ) kc(et);
  }
  function ph() {
    for (; et !== null && !Df(); ) kc(et);
  }
  function kc(e) {
    var t = jc(e.alternate, e, Pt);
    e.memoizedProps = e.pendingProps, t === null ? wc(e) : et = t, aa.current = null;
  }
  function wc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = lh(n, t, Pt), n !== null) {
          et = n;
          return;
        }
      } else {
        if (n = ah(n, t), n !== null) {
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
    var r = $e, l = Ot.transition;
    try {
      Ot.transition = null, $e = 1, mh(e, t, n, r);
    } finally {
      Ot.transition = l, $e = r;
    }
    return null;
  }
  function mh(e, t, n, r) {
    do
      xr();
    while (Tn !== null);
    if ((Me & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (qf(e, o), e === lt && (et = lt = null, ct = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || vs || (vs = !0, Ec(Ei, function() {
      return xr(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = Ot.transition, Ot.transition = null;
      var f = $e;
      $e = 1;
      var m = Me;
      Me |= 4, aa.current = null, uh(e, n), cc(n, e), Od(vl), Ri = !!ml, vl = ml = null, e.current = n, ch(n), Bf(), Me = m, $e = f, Ot.transition = o;
    } else e.current = n;
    if (vs && (vs = !1, Tn = e, gs = l), o = e.pendingLanes, o === 0 && (_n = null), Hf(n.stateNode), jt(e, Je()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (ms) throw ms = !1, e = ca, ca = null, e;
    return (gs & 1) !== 0 && e.tag !== 0 && xr(), o = e.pendingLanes, (o & 1) !== 0 ? e === fa ? ci++ : (ci = 0, fa = e) : ci = 0, Sn(), null;
  }
  function xr() {
    if (Tn !== null) {
      var e = ao(gs), t = Ot.transition, n = $e;
      try {
        if (Ot.transition = null, $e = 16 > e ? 16 : e, Tn === null) var r = !1;
        else {
          if (e = Tn, Tn = null, gs = 0, (Me & 6) !== 0) throw Error(s(331));
          var l = Me;
          for (Me |= 4, H = e.current; H !== null; ) {
            var o = H, f = o.child;
            if ((H.flags & 16) !== 0) {
              var m = o.deletions;
              if (m !== null) {
                for (var g = 0; g < m.length; g++) {
                  var _ = m[g];
                  for (H = _; H !== null; ) {
                    var A = H;
                    switch (A.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ai(8, A, o);
                    }
                    var O = A.child;
                    if (O !== null) O.return = A, H = O;
                    else for (; H !== null; ) {
                      A = H;
                      var L = A.sibling, U = A.return;
                      if (sc(A), A === _) {
                        H = null;
                        break;
                      }
                      if (L !== null) {
                        L.return = U, H = L;
                        break;
                      }
                      H = U;
                    }
                  }
                }
                var W = o.alternate;
                if (W !== null) {
                  var b = W.child;
                  if (b !== null) {
                    W.child = null;
                    do {
                      var Ze = b.sibling;
                      b.sibling = null, b = Ze;
                    } while (b !== null);
                  }
                }
                H = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && f !== null) f.return = o, H = f;
            else e: for (; H !== null; ) {
              if (o = H, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  ai(9, o, o.return);
              }
              var j = o.sibling;
              if (j !== null) {
                j.return = o.return, H = j;
                break e;
              }
              H = o.return;
            }
          }
          var y = e.current;
          for (H = y; H !== null; ) {
            f = H;
            var E = f.child;
            if ((f.subtreeFlags & 2064) !== 0 && E !== null) E.return = f, H = E;
            else e: for (f = y; H !== null; ) {
              if (m = H, (m.flags & 2048) !== 0) try {
                switch (m.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ds(9, m);
                }
              } catch (Y) {
                Xe(m, m.return, Y);
              }
              if (m === f) {
                H = null;
                break e;
              }
              var F = m.sibling;
              if (F !== null) {
                F.return = m.return, H = F;
                break e;
              }
              H = m.return;
            }
          }
          if (Me = l, Sn(), Qt && typeof Qt.onPostCommitFiberRoot == "function") try {
            Qt.onPostCommitFiberRoot(Ni, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        $e = n, Ot.transition = t;
      }
    }
    return !1;
  }
  function xc(e, t, n) {
    t = gr(n, t), t = Du(e, t, 1), e = En(e, t, 1), t = yt(), e !== null && (Ir(e, 1, t), jt(e, t));
  }
  function Xe(e, t, n) {
    if (e.tag === 3) xc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        xc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (_n === null || !_n.has(r))) {
          e = gr(n, e), e = Bu(t, e, 1), t = En(t, e, 1), e = yt(), t !== null && (Ir(t, 1, e), jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function vh(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = yt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ct & n) === n && (nt === 4 || nt === 3 && (ct & 130023424) === ct && 500 > Je() - ua ? Hn(e, 0) : oa |= n), jt(e, t);
  }
  function Sc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ti, Ti <<= 1, (Ti & 130023424) === 0 && (Ti = 4194304)));
    var n = yt();
    e = an(e, t), e !== null && (Ir(e, t, n), jt(e, n));
  }
  function gh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Sc(e, n);
  }
  function yh(e, t) {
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
    r !== null && r.delete(t), Sc(e, n);
  }
  var jc;
  jc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kt.current) xt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return xt = !1, sh(e, t, n);
      xt = (e.flags & 131072) !== 0;
    }
    else xt = !1, Ge && (t.flags & 1048576) !== 0 && nu(t, qi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        cs(e, t), e = t.pendingProps;
        var l = ur(t, dt.current);
        mr(t, n), l = Bl(null, t, r, e, l, n);
        var o = Ul();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, wt(r) ? (o = !0, bi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Al(t), l.updater = os, t.stateNode = l, l._reactInternals = t, Gl(t, r, e, n), t = Xl(null, t, r, !0, o, n)) : (t.tag = 0, Ge && o && jl(t), gt(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (cs(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = wh(r), e = Bt(r, e), l) {
            case 0:
              t = Yl(null, t, r, e, n);
              break e;
            case 1:
              t = qu(null, t, r, e, n);
              break e;
            case 11:
              t = Wu(null, t, r, e, n);
              break e;
            case 14:
              t = Ku(null, t, r, Bt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Yl(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), qu(e, t, r, l, n);
      case 3:
        e: {
          if (Yu(t), e === null) throw Error(s(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, fu(e, t), ts(t, r, null, n);
          var f = t.memoizedState;
          if (r = f.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: f.cache, pendingSuspenseBoundaries: f.pendingSuspenseBoundaries, transitions: f.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = gr(Error(s(423)), t), t = Xu(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = gr(Error(s(424)), t), t = Xu(e, t, r, n, l);
            break e;
          } else for (Tt = kn(t.stateNode.containerInfo.firstChild), _t = t, Ge = !0, Dt = null, n = uu(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (dr(), r === l) {
              t = un(e, t, n);
              break e;
            }
            gt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return pu(t), e === null && _l(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, f = l.children, gl(r, l) ? f = null : o !== null && gl(r, o) && (t.flags |= 32), Qu(e, t), gt(e, t, f, n), t.child;
      case 6:
        return e === null && _l(t), null;
      case 13:
        return Ju(e, t, n);
      case 4:
        return Il(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = hr(t, null, r, n) : gt(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), Wu(e, t, r, l, n);
      case 7:
        return gt(e, t, t.pendingProps, n), t.child;
      case 8:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, f = l.value, He(Ji, r._currentValue), r._currentValue = f, o !== null) if ($t(o.value, f)) {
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
                    var _ = o.updateQueue;
                    if (_ !== null) {
                      _ = _.shared;
                      var A = _.pending;
                      A === null ? g.next = g : (g.next = A.next, A.next = g), _.pending = g;
                    }
                  }
                  o.lanes |= n, g = o.alternate, g !== null && (g.lanes |= n), Rl(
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
              f.lanes |= n, m = f.alternate, m !== null && (m.lanes |= n), Rl(f, n, t), f = o.sibling;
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
        return l = t.type, r = t.pendingProps.children, mr(t, n), l = At(l), r = r(l), t.flags |= 1, gt(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Bt(r, t.pendingProps), l = Bt(r.type, l), Ku(e, t, r, l, n);
      case 15:
        return bu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Bt(r, l), cs(e, t), t.tag = 1, wt(r) ? (e = !0, bi(t)) : e = !1, mr(t, n), zu(t, r, l), Gl(t, r, l, n), Xl(null, t, r, !0, e, n);
      case 19:
        return ec(e, t, n);
      case 22:
        return Gu(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Ec(e, t) {
    return no(e, t);
  }
  function kh(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(e, t, n, r) {
    return new kh(e, t, n, r);
  }
  function ga(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function wh(e) {
    if (typeof e == "function") return ga(e) ? 1 : 0;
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
  function xs(e, t, n, r, l, o) {
    var f = 2;
    if (r = e, typeof e == "function") ga(e) && (f = 1);
    else if (typeof e == "string") f = 5;
    else e: switch (e) {
      case de:
        return Kn(n.children, l, o, t);
      case V:
        f = 8, l |= 8;
        break;
      case le:
        return e = Ft(12, n, t, l | 2), e.elementType = le, e.lanes = o, e;
      case ze:
        return e = Ft(13, n, t, l), e.elementType = ze, e.lanes = o, e;
      case Ae:
        return e = Ft(19, n, t, l), e.elementType = Ae, e.lanes = o, e;
      case Te:
        return Ss(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case we:
            f = 10;
            break e;
          case Pe:
            f = 9;
            break e;
          case Be:
            f = 11;
            break e;
          case We:
            f = 14;
            break e;
          case Ue:
            f = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = Ft(f, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function Kn(e, t, n, r) {
    return e = Ft(7, e, r, t), e.lanes = n, e;
  }
  function Ss(e, t, n, r) {
    return e = Ft(22, e, r, t), e.elementType = Te, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ya(e, t, n) {
    return e = Ft(6, e, null, t), e.lanes = n, e;
  }
  function ka(e, t, n) {
    return t = Ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function xh(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = bs(0), this.expirationTimes = bs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bs(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function wa(e, t, n, r, l, o, f, m, g) {
    return e = new xh(e, t, n, m, g), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ft(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Al(o), e;
  }
  function Sh(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ee, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Nc(e) {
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
      if (wt(n)) return Zo(e, n, t);
    }
    return t;
  }
  function _c(e, t, n, r, l, o, f, m, g) {
    return e = wa(n, r, !0, e, l, o, f, m, g), e.context = Nc(null), n = e.current, r = yt(), l = Pn(n), o = on(r, l), o.callback = t ?? null, En(n, o, l), e.current.lanes = l, Ir(e, l, r), jt(e, r), e;
  }
  function js(e, t, n, r) {
    var l = t.current, o = yt(), f = Pn(l);
    return n = Nc(n), t.context === null ? t.context = n : t.pendingContext = n, t = on(o, f), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = En(l, t, f), e !== null && (Ht(e, l, f, o), es(e, l, f)), f;
  }
  function Es(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Tc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function xa(e, t) {
    Tc(e, t), (e = e.alternate) && Tc(e, t);
  }
  function jh() {
    return null;
  }
  var Pc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Sa(e) {
    this._internalRoot = e;
  }
  Ns.prototype.render = Sa.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    js(e, t, null, null);
  }, Ns.prototype.unmount = Sa.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Vn(function() {
        js(null, e, null, null);
      }), t[nn] = null;
    }
  };
  function Ns(e) {
    this._internalRoot = e;
  }
  Ns.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = co();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < vn.length && t !== 0 && t < vn[n].priority; n++) ;
      vn.splice(n, 0, e), n === 0 && po(e);
    }
  };
  function ja(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function _s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Mc() {
  }
  function Eh(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var _ = Es(f);
          o.call(_);
        };
      }
      var f = _c(t, r, e, 0, null, !1, !1, "", Mc);
      return e._reactRootContainer = f, e[nn] = f.current, Qr(e.nodeType === 8 ? e.parentNode : e), Vn(), f;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var m = r;
      r = function() {
        var _ = Es(g);
        m.call(_);
      };
    }
    var g = wa(e, 0, !1, null, null, !1, !1, "", Mc);
    return e._reactRootContainer = g, e[nn] = g.current, Qr(e.nodeType === 8 ? e.parentNode : e), Vn(function() {
      js(t, g, n, r);
    }), g;
  }
  function Ts(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var f = o;
      if (typeof l == "function") {
        var m = l;
        l = function() {
          var g = Es(f);
          m.call(g);
        };
      }
      js(t, f, e, l);
    } else f = Eh(n, t, e, l, r);
    return Es(f);
  }
  oo = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Ar(t.pendingLanes);
          n !== 0 && (Gs(t, n | 1), jt(t, Je()), (Me & 6) === 0 && (wr = Je() + 500, Sn()));
        }
        break;
      case 13:
        Vn(function() {
          var r = an(e, 1);
          if (r !== null) {
            var l = yt();
            Ht(r, e, 1, l);
          }
        }), xa(e, 1);
    }
  }, Qs = function(e) {
    if (e.tag === 13) {
      var t = an(e, 134217728);
      if (t !== null) {
        var n = yt();
        Ht(t, e, 134217728, n);
      }
      xa(e, 134217728);
    }
  }, uo = function(e) {
    if (e.tag === 13) {
      var t = Pn(e), n = an(e, t);
      if (n !== null) {
        var r = yt();
        Ht(n, e, t, r);
      }
      xa(e, t);
    }
  }, co = function() {
    return $e;
  }, fo = function(e, t) {
    var n = $e;
    try {
      return $e = e, t();
    } finally {
      $e = n;
    }
  }, Ln = function(e, t, n) {
    switch (t) {
      case "input":
        if (q(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Wi(r);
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
  }, qa = pa, Ya = Vn;
  var Nh = { usingClientEntryPoint: !1, Events: [Xr, ar, Wi, Ga, Qa, pa] }, fi = { findFiberByHostInstance: In, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, _h = { bundleType: fi.bundleType, version: fi.version, rendererPackageName: fi.rendererPackageName, rendererConfig: fi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ne.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = eo(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: fi.findFiberByHostInstance || jh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ps = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ps.isDisabled && Ps.supportsFiber) try {
      Ni = Ps.inject(_h), Qt = Ps;
    } catch {
    }
  }
  return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Nh, Et.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ja(t)) throw Error(s(200));
    return Sh(e, t, null, n);
  }, Et.createRoot = function(e, t) {
    if (!ja(e)) throw Error(s(299));
    var n = !1, r = "", l = Pc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = wa(e, 1, !1, null, null, n, !1, r, l), e[nn] = t.current, Qr(e.nodeType === 8 ? e.parentNode : e), new Sa(t);
  }, Et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = eo(t), e = e === null ? null : e.stateNode, e;
  }, Et.flushSync = function(e) {
    return Vn(e);
  }, Et.hydrate = function(e, t, n) {
    if (!_s(t)) throw Error(s(200));
    return Ts(null, e, t, !0, n);
  }, Et.hydrateRoot = function(e, t, n) {
    if (!ja(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, o = "", f = Pc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (f = n.onRecoverableError)), t = _c(t, null, e, 1, n ?? null, l, !1, o, f), e[nn] = t.current, Qr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ns(t);
  }, Et.render = function(e, t, n) {
    if (!_s(t)) throw Error(s(200));
    return Ts(null, e, t, !1, n);
  }, Et.unmountComponentAtNode = function(e) {
    if (!_s(e)) throw Error(s(40));
    return e._reactRootContainer ? (Vn(function() {
      Ts(null, null, e, !1, function() {
        e._reactRootContainer = null, e[nn] = null;
      });
    }), !0) : !1;
  }, Et.unstable_batchedUpdates = pa, Et.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!_s(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return Ts(e, t, n, !1, r);
  }, Et.version = "18.3.1-next-f1338f8080-20240426", Et;
}
var zc;
function Oh() {
  if (zc) return _a.exports;
  zc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), _a.exports = Ih(), _a.exports;
}
var $c;
function Fh() {
  if ($c) return Ms;
  $c = 1;
  var a = Oh();
  return Ms.createRoot = a.createRoot, Ms.hydrateRoot = a.hydrateRoot, Ms;
}
var zh = Fh();
const $h = /audio\s*session|category/i, Dh = /fully active|not active|inactive|focus|detached/i;
function tf(a, i = globalThis.navigator) {
  const s = a;
  if (s?.name !== "InvalidStateError" || !nf(i)) return !1;
  const u = typeof s.message == "string" ? s.message : "";
  return $h.test(u) ? !0 : !Dh.test(u);
}
function nf(a) {
  return a?.audioSession;
}
function Fa(a, i) {
  try {
    return a.type = i, !0;
  } catch {
    return !1;
  }
}
function rf(a) {
  try {
    return a.type;
  } catch {
    return "";
  }
}
let Os = null;
function Dc(a) {
  a.ended || (a.ended = !0, Os === a && (Os = null), a.page?.removeEventListener?.("pagehide", a.leave), rf(a.session) === a.expected && Fa(a.session, !a.previous || a.previous === "play-and-record" ? "auto" : a.previous));
}
function Bh(a = globalThis.navigator, i = globalThis) {
  const s = nf(a);
  if (!s) {
    let v = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      v = !0;
    }, get released() {
      return v;
    } };
  }
  let u = Os;
  if (!u || u.ended || u.session !== s) {
    const v = { session: s, page: i, previous: rf(s), expected: "", holders: 0, ended: !1, leave: () => Dc(v) };
    i?.addEventListener?.("pagehide", v.leave), u = Os = v;
  }
  const d = u;
  d.holders++, Fa(s, "auto") && (d.expected = "auto");
  let h = !1;
  return {
    retryWithPlayAndRecord: () => h || d.ended || !Fa(s, "play-and-record") ? !1 : (d.expected = "play-and-record", !0),
    release: () => {
      h || (h = !0, !d.ended && --d.holders <= 0 && Dc(d));
    },
    get released() {
      return h || d.ended;
    }
  };
}
const Uh = (() => {
  const a = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, v = 7, p = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], x = ["ohut e", "B", "G", "D", "A", "paksu E"], N = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], S = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], T = {
    mp: {
      name: "mollipentatoninen",
      base: N,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: N,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: N,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: N,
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
  }, M = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, I = 0, C = M.rail, P = 42, K = 54, G = 34, Z = 11, ne = (I + C) / 2, fe = P + (u.length - 1) * G + 30, Ee = ($) => C + $ * K, de = ($) => $ === 0 ? ne : Ee($) - K / 2, V = ($) => P + $ * G;
  let le = 0;
  function we({ count: $, cell: J, row: B, firstY: ee, dimmed: ue = [] }) {
    const Q = M.rail, se = Q + $ * J, q = ee - B * 0.46, he = ee + B * 5.46, pe = (_e) => Q + (_e - 0.5) * J, Se = "neck-" + ++le;
    let Re = `<defs><linearGradient id="${Se}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${M.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Se}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${M.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${Q}" y="${q}" width="${$ * J}" height="${he - q}" rx="3" fill="url(#${Se}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let _e = 1; _e <= $; _e++) {
      const Ve = Q + _e * J, rt = _e % 12 === 0;
      Re += `<text x="${pe(_e)}" y="${q - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${_e}</text>
        <line x1="${Ve}" y1="${q}" x2="${Ve}" y2="${he}" stroke="${M.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Re += `<rect x="${Q}" y="${q}" width="4" height="${he - q}" rx="1.5" fill="url(#${Se}-nut)"/>`;
    for (const _e of M.markers.filter((Ve) => Ve <= $))
      for (const Ve of _e % 12 ? [2.5] : [1.5, 3.5])
        Re += `<circle cx="${pe(_e)}" cy="${ee + Ve * B}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((_e, Ve) => {
      const rt = ee + Ve * B;
      Re += `<line x1="${Q}" x2="${se}" y1="${rt}" y2="${rt}" stroke="${M.string}" stroke-width="${1 + Ve * 0.32}" opacity="${ue[Ve] ? ".35" : 0.49 + Ve * 0.06}"/>`;
    }), Re;
  }
  function Pe($, J, B) {
    const ee = i.indexOf(a[$][0]) + Number(B.slice(-1)) - 1, ue = ee % i.length, Q = s[ue] + 12 * Math.floor(ee / i.length), se = $ + J - Q;
    return i[ue] + (se < 0 ? "♭" : "♯").repeat(Math.abs(se));
  }
  function Be($) {
    return [...$.base, ...$.add].sort((J, B) => J[0] - B[0]);
  }
  function ze($, J, B) {
    const ee = J + (B ? 1 : 0), ue = p[ee % p.length], Q = Math.min(...ue.map(([Se]) => Se)), se = Math.max(...ue.map(([, Se]) => Se));
    let pe = ($ - d % 12 + 12) % 12 - (B ? 8 : 5) + 12 * Math.floor(ee / p.length);
    return Q + pe < 0 && (pe += 12), se + pe > h.pentatonic && (pe -= 12), {
      strings: ue.map((Se) => Se.map((Re) => Re + pe)),
      start: Q + pe,
      end: se + pe
    };
  }
  function Ae($, J, B) {
    const ee = B[J], ue = ($ + ee - d % 12 + 12) % 12, Q = d + ue - ee, se = u.map((q, he) => {
      const pe = J + (u.length - 1 - he) * 3;
      return [pe, pe + 1, pe + 2].map((Se) => {
        const Re = Math.floor(Se / B.length), _e = B[Se % B.length];
        return Q + _e + 12 * Re - q;
      });
    });
    return {
      strings: se,
      start: Math.min(...se.map((q) => q[0])),
      end: Math.max(...se.map((q) => q.at(-1)))
    };
  }
  function We($, J) {
    const B = [], ee = Math.ceil(-$.end / 12) * 12;
    for (let Q = ee; $.start + Q <= J; Q += 12) {
      const se = $.strings.map((he) => he.map((pe) => pe + Q).filter((pe) => pe >= 0 && pe <= J)), q = se.flat();
      B.push({
        strings: se,
        start: Math.min(...q),
        end: Math.max(...q),
        partial: $.start + Q < 0 || $.end + Q > J
      });
    }
    const ue = B.filter((Q) => !Q.partial);
    return ue.length ? ue : B;
  }
  function Ue($) {
    return Be($).length === v;
  }
  function Te($, J, B) {
    const ee = Ue(J);
    $.querySelector('[value="3nps"]').disabled = !ee, $.value = ee ? B ?? "3nps" : "pentatonic";
  }
  function z($, J, B, ee, ue) {
    const Q = Be(J).map(([se]) => se);
    return ee.map((se) => {
      const q = se - 1, he = B === "3nps" ? Ae($, q, Q) : ze($, q, J.base === S), pe = ue === void 0 ? [he] : We(he, ue);
      return { number: se, positions: pe };
    });
  }
  function X($, J) {
    const B = $.getBoundingClientRect(), ee = $.querySelectorAll(J);
    let ue = 1 / 0;
    ee.forEach((Q) => {
      const se = Q.getBoundingClientRect();
      let q = 0;
      se.left < B.left ? q = se.left - B.left - 8 : se.right > B.right && (q = se.right - B.right + 8), Math.abs(q) < Math.abs(ue) && (ue = q);
    }), Number.isFinite(ue) && ($.scrollLeft += ue);
  }
  function D($, J = !1) {
    const B = $ === "3nps" ? v : p.length;
    return Array.from({ length: B }, (ee, ue) => {
      const Q = ue + 1;
      return '<label class="box-toggle" data-box="' + Q + '"><input type="checkbox" value="' + Q + '"' + (J && ue === 0 ? " checked" : "") + "> Boksi " + Q + "</label>";
    }).join("");
  }
  function w($, J) {
    const B = Be(J), ee = new Map(B.map(([Q, se]) => [Q, Pe($, Q, se)])), ue = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return B.flatMap(([Q, se]) => ue.flatMap(({ suffix: q, base: he }) => {
      const pe = he.map(([Se]) => ee.get((Q + Se) % 12));
      return pe.every(Boolean) ? {
        root: ($ + Q) % 12,
        degree: Number(String(se).replace(/\D/g, "")),
        name: pe[0] + q,
        notes: pe,
        base: he,
        add: []
      } : [];
    }));
  }
  function R($, J) {
    const B = $.base.map(([Q]) => ($.root + Q) % 12), ee = u.map((Q) => {
      const se = [];
      for (let q = 0; q <= J; q++) {
        const he = (Q + q) % 12;
        B.includes(he) && se.push({ fret: q, pitch: he });
      }
      return se;
    }), ue = [];
    for (let Q = 0; Q <= ee.length - 3; Q++)
      for (const se of ee[Q])
        for (const q of ee[Q + 1])
          if (se.pitch !== q.pitch)
            for (const he of ee[Q + 2]) {
              if (he.pitch === se.pitch || he.pitch === q.pitch) continue;
              const pe = [se.fret, q.fret, he.fret], Se = Math.min(...pe), Re = Math.max(...pe);
              if (Re - Se > 3) continue;
              const _e = Array(u.length).fill(null);
              _e.splice(Q, 3, ...pe), ue.push({ strings: _e, low: Se, high: Re });
            }
    return ue.sort((Q, se) => Q.high - se.high || Q.low - se.low);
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
  function ge($, J) {
    const B = ae[$ + ":" + J];
    if (B) return { frets: B, barre: null };
    let ee = null;
    return ce.forEach(({ string: ue, openPC: Q, shapes: se }) => {
      const q = se[J];
      if (!q) return;
      let he = ($ - Q + 12) % 12;
      if (he + Math.min(...q.filter((Re) => Re !== null)) < 0 && (he += 12), ee && ee.fret <= he) return;
      const pe = q.map((Re) => Re === null ? null : he + Re), Se = he > 0 && q.at(-1) === 0 ? { fret: he, from: ue, to: q.length - 1 } : null;
      ee = { fret: he, frets: pe, barre: Se };
    }), ee && { frets: ee.frets, barre: ee.barre };
  }
  function ye($, { frets: J, barre: B }, ee) {
    const pe = [...u].reverse(), Se = J.filter((Ie) => Ie > 0), _e = !Se.length || Math.max(...Se) <= 4 && (J.includes(0) || Math.min(...Se) === 1) ? 1 : Math.min(...Se), Ve = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - _e) * 18 + 18 / 2, Zt = 102;
    let vt = '<svg class="chord-svg" viewBox="0 0 108 ' + (Zt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ee + "-ote paksusta kielestä ohueen: " + J.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      vt += '<line class="' + (Ie === 0 && _e === 1 ? "nut" : "fret") + '" x1="' + Ve(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + Ve(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return J.forEach((Ie, Ye) => {
      vt += '<line class="string" x1="' + Ve(Ye) + '" y1="30" x2="' + Ve(Ye) + '" y2="' + Zt + '"/>';
    }), _e > 1 && (vt += '<text class="fret-label" x="15" y="' + (rt(_e) + 4) + '">' + _e + "</text>"), B && (vt += '<rect class="barre" x="' + (Ve(B.from) - 6.5) + '" y="' + (rt(B.fret) - 6.5) + '" width="' + ((B.to - B.from) * 14 + 13) + '" height="13" rx="6.5"/>'), J.forEach((Ie, Ye) => {
      if (Ie === null) {
        vt += '<text class="marker" x="' + Ve(Ye) + '" y="22">×</text>';
        return;
      }
      const Mt = (pe[Ye] + Ie) % 12 === $;
      if (Ie === 0) {
        vt += '<circle class="open' + (Mt ? " root-open" : "") + '" cx="' + Ve(Ye) + '" cy="18" r="4.5"/>';
        return;
      }
      B && Ie === B.fret && Ye >= B.from && Ye <= B.to && !Mt || (vt += '<circle class="' + (Mt ? "root" : "tone") + '" cx="' + Ve(Ye) + '" cy="' + rt(Ie) + '" r="6.5"/>');
    }), vt + "</svg>";
  }
  function Ne($, J) {
    const B = new URLSearchParams(location.search), ee = a.indexOf(B.get("toonikka")), ue = B.get("asteikko");
    return {
      rootPC: ee === -1 ? $ : ee,
      scaleId: Object.hasOwn(T, ue) ? ue : J
    };
  }
  function xe($, J, B) {
    return $ + "?" + new URLSearchParams({ toonikka: a[J], asteikko: B });
  }
  function Ce($, J, B, {
    boxes: ee = [],
    onlyBoxNotes: ue = !1,
    automatic: Q = !0,
    focusDegree: se = "",
    grip: q = null,
    barre: he = null,
    label: pe = a[$] + " " + J.name,
    notes: Se = null,
    targets: Re = !1,
    muteFret: _e = null
  } = {}) {
    const rt = Ee(B) + 2, Zt = Q ? 680 : Math.ceil(rt * 0.64), vt = ee.flatMap((Fe) => Fe.positions), Ie = {};
    J.base.forEach(([Fe, ve]) => Ie[($ + Fe) % 12] = { deg: ve, added: !1 }), J.add.forEach(([Fe, ve]) => Ie[($ + Fe) % 12] = { deg: ve, added: !0 });
    const Ye = u.map((Fe, ve) => !!q && q[ve] === null), Mt = !!q && _e !== null, Kt = x.filter((Fe, ve) => Ye[ve]).reverse(), en = pe + ". " + B + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Kt.length ? " Soittamatta jäävät kielet: " + Kt.join(", ") + "." : "");
    let Oe = '<svg viewBox="0 0 ' + rt + " " + fe + '" style="min-width:' + Zt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Re ? "group" : "img") + '" aria-label="' + en + '">';
    if (Oe += we({
      count: B,
      cell: K,
      row: G,
      firstY: P,
      dimmed: Ye.map((Fe) => Fe && !Mt)
    }), ee.forEach(({ number: Fe, positions: ve }) => {
      ve.forEach((me) => {
        const it = me.partial ? "box-highlight box-partial" : "box-highlight";
        Oe += '<g class="' + it + '" data-box="' + Fe + '" aria-hidden="true">';
        const ot = me.strings.find((Ct) => Ct.length), tn = (de(ot[0]) + de(ot.at(-1))) / 2;
        Oe += '<text class="box-number" x="' + tn + '" y="' + (fe - 2) + '">' + Fe + "</text>", me.strings.forEach((Ct, Ln) => {
          if (!Ct.length) return;
          const bt = de(Ct[0]) - 16, Gt = de(Ct.at(-1)) - de(Ct[0]) + 32;
          Oe += '<rect class="box-band" x="' + bt + '" y="' + (V(Ln) - 14) + '" width="' + Gt + '" height="28" rx="14"/>';
        }), Oe += "</g>";
      });
    }), u.forEach((Fe, ve) => {
      const me = V(ve);
      Ye[ve] && !Mt ? Oe += '<text class="muted-mark" x="' + ne + '" y="' + (me + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[ve] && _e === 0 || (Oe += '<line x1="' + (I + 4) + '" y1="' + me + '" x2="' + (C - 4) + '" y2="' + me + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Oe += '<text x="7" y="' + (me + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[ve] + "</text>";
    }), q && he && he.fret >= 1 && he.fret <= B) {
      const Fe = V(he.from), ve = V(he.to), me = Math.min(Fe, ve) - 6, it = Math.max(Fe, ve) + 6;
      Oe += '<rect class="barre-indicator" x="' + (de(he.fret) - 7) + '" y="' + me + '" width="14" height="' + (it - me) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Re && (Oe += '<g class="fret-targets">', u.forEach((Fe, ve) => {
      for (let me = 0; me <= B; me++) {
        const it = me ? x[ve] + "-kieli, " + me + ". nauha" : "vapaa " + x[ve] + "-kieli", ot = me ? K : C;
        Oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ve + '" data-fret="' + me + '" data-midi="' + (Fe + me) + '" aria-label="' + it + '" x="' + (de(me) - ot / 2) + '" y="' + (V(ve) - G / 2) + '" width="' + ot + '" height="' + G + '" fill="transparent"/>';
      }
    }), Oe += "</g>"), (Se ?? []).forEach(({ string: Fe, fret: ve, label: me, kind: it }) => {
      Oe += '<g class="octave-note octave-' + it + '">', Oe += '<circle cx="' + de(ve) + '" cy="' + V(Fe) + '" r="' + Z + '"/>', Oe += '<text x="' + de(ve) + '" y="' + (V(Fe) + 3.5) + '" font-size="' + (me.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + me + "</text>", Oe += "</g>";
    }), q && (Oe += '<g class="grip-notes">'), (Se ? [] : u).forEach((Fe, ve) => {
      for (let me = 0; me <= B; me++) {
        const it = (Fe + me) % 12;
        if (!(it in Ie) || q && q[ve] !== me || ue && !vt.some(({ strings: Gt }) => {
          const Zn = Gt[ve];
          return Zn.length > 0 && me >= Zn[0] && me <= Zn.at(-1);
        })) continue;
        const ot = Ie[it], tn = ot.deg === "1", Ct = ot.added ? "#f0a13c" : tn ? "#4b2fd6" : "#6d4aff", Ln = ot.added ? "#1a1430" : "#fff";
        ot.deg === se && (Oe += '<circle class="focus-note" cx="' + de(me) + '" cy="' + V(ve) + '" r="14.5"/>');
        const bt = q ? ' data-string="' + (ve + 1) + '" data-fret="' + me + '" data-degree="' + ot.deg + '"' : "";
        Oe += "<circle" + bt + ' cx="' + de(me) + '" cy="' + V(ve) + '" r="' + Z + '" fill="' + Ct + '" stroke="' + (tn ? "#fff" : "#1a1430") + '" stroke-width="' + (tn ? 2.5 : 1) + '"/>', Oe += '<text x="' + de(me) + '" y="' + (V(ve) + 3.5) + '" font-size="' + (ot.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Ln + '" text-anchor="middle">' + ot.deg + "</text>";
      }
    }), q && (Oe += "</g>"), Mt && Ye.forEach((Fe, ve) => {
      if (!Fe) return;
      const me = de(_e), it = V(ve);
      Oe += '<g class="muted-mark grip-mute" data-string="' + (ve + 1) + '" data-fret="' + _e + '">', Oe += '<circle cx="' + me + '" cy="' + it + '" r="9" fill="' + (_e === 0 ? "#2a2338" : "#231a12") + '"/>', Oe += '<text x="' + me + '" y="' + (it + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Oe += "</g>";
    }), Oe += "</svg>", Oe;
  }
  return {
    neckStyle: M,
    neckSurface: we,
    STRING_NAMES: k,
    CHROM: a,
    OPEN_PITCHES: u,
    PENT_MAJ: S,
    SCALES: T,
    noteName: Pe,
    scaleNotes: Be,
    scaleTriads: w,
    triadGrips: R,
    chordGrip: ge,
    renderChordDiagram: ye,
    selectionFromURL: Ne,
    selectionHref: xe,
    renderBoard: Ce,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: Ue,
    syncBoxSystem: Te,
    fingeringBoxes: z,
    boxOptions: D,
    revealPositions: X
  };
})();
globalThis.MusicMapFretboard = Uh;
function Ma(a) {
  return 440 * Math.pow(2, (a - 69) / 12);
}
function Vh(a) {
  return 69 + 12 * Math.log2(a / 440);
}
function Hh(a) {
  const i = Vh(a), s = Math.round(i), u = (i - s) * 100;
  return { midi: s, cents: u };
}
const Nr = globalThis.MusicMapFretboard, Wh = (a) => (a % 12 + 12) % 12, Kh = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], bh = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Gh = (a, i = !1, s = !1) => (i ? bh : Kh)[Wh(a)] + (s ? Math.floor(a / 12) - 1 : ""), Fs = ["ohut E", "B", "G", "D", "A", "paksu E"], Qh = (a) => a === 0 ? "vapaa kieli" : `${a}. nauha`, qh = (a, i) => ({ string: a, fret: i, midi: Nr.OPEN_PITCHES[a] + i });
function Yh(a, i, s) {
  return [...a].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, s - i + 1) }, (d, h) => qh(u, i + h)));
}
const hi = (a) => `${a.string}:${a.fret}`, Xh = 4e3;
class Ca extends Error {
  name = "MicSetupError";
}
async function Jh(a, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Ca("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = Bh();
  let d;
  try {
    d = await Zh(s, u);
  } catch (v) {
    throw u.release(), v;
  }
  if (u.released)
    throw d.getTracks().forEach((v) => v.stop()), new Ca("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let h;
  try {
    if (h = i ? i() : new AudioContext(), h.state !== "running") {
      let N;
      await Promise.race([
        h.resume(),
        new Promise((S, T) => {
          N = setTimeout(() => T(new Ca("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Xh);
        })
      ]).finally(() => clearTimeout(N));
    }
    const v = h.createMediaStreamSource(d), p = h, k = d.getAudioTracks?.()[0] ?? d.getTracks()[0], x = k?.getSettings?.() ?? {};
    return {
      context: h,
      source: v,
      stream: d,
      label: k?.label ?? "",
      deviceId: x.deviceId ?? "",
      channelCount: x.channelCount ?? 1,
      stop: () => {
        d.getTracks().forEach((N) => N.stop()), v.disconnect(), i || p.close().catch(() => {
        }), u.release();
      }
    };
  } catch (v) {
    throw d.getTracks().forEach((p) => p.stop()), i || await h?.close().catch(() => {
    }), u.release(), v;
  }
}
async function Zh(a, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(a);
  } catch (s) {
    if (!tf(s) || !i.retryWithPlayAndRecord()) throw s;
    return navigator.mediaDevices.getUserMedia(a);
  }
}
async function ep() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ra, Bc;
function tp() {
  if (Bc) return Ra;
  Bc = 1;
  function a(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var s = new Array(this.size * 2), u = 0; u < s.length; u += 2) {
      const x = Math.PI * u / this.size;
      s[u] = Math.cos(x), s[u + 1] = -Math.sin(x);
    }
    this.table = s;
    for (var d = 0, h = 1; this.size > h; h <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var v = 0; v < this._bitrev.length; v++) {
      this._bitrev[v] = 0;
      for (var p = 0; p < this._width; p += 2) {
        var k = this._width - p - 2;
        this._bitrev[v] |= (v >>> p & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Ra = a, a.prototype.fromComplexArray = function(s, u) {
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
    var s = this._out, u = this._csize, d = this._width, h = 1 << d, v = u / h << 1, p, k, x = this._bitrev;
    if (v === 4)
      for (p = 0, k = 0; p < u; p += v, k++) {
        const P = x[k];
        this._singleTransform2(p, P, h);
      }
    else
      for (p = 0, k = 0; p < u; p += v, k++) {
        const P = x[k];
        this._singleTransform4(p, P, h);
      }
    var N = this._inv ? -1 : 1, S = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      v = u / h << 1;
      var T = v >>> 2;
      for (p = 0; p < u; p += v)
        for (var M = p + T, I = p, C = 0; I < M; I += 2, C += h) {
          const P = I, K = P + T, G = K + T, Z = G + T, ne = s[P], fe = s[P + 1], Ee = s[K], de = s[K + 1], V = s[G], le = s[G + 1], we = s[Z], Pe = s[Z + 1], Be = ne, ze = fe, Ae = S[C], We = N * S[C + 1], Ue = Ee * Ae - de * We, Te = Ee * We + de * Ae, z = S[2 * C], X = N * S[2 * C + 1], D = V * z - le * X, w = V * X + le * z, R = S[3 * C], ae = N * S[3 * C + 1], ce = we * R - Pe * ae, ge = we * ae + Pe * R, ye = Be + D, Ne = ze + w, xe = Be - D, Ce = ze - w, $ = Ue + ce, J = Te + ge, B = N * (Ue - ce), ee = N * (Te - ge), ue = ye + $, Q = Ne + J, se = ye - $, q = Ne - J, he = xe + ee, pe = Ce - B, Se = xe - ee, Re = Ce + B;
          s[P] = ue, s[P + 1] = Q, s[K] = he, s[K + 1] = pe, s[G] = se, s[G + 1] = q, s[Z] = Se, s[Z + 1] = Re;
        }
    }
  }, a.prototype._singleTransform2 = function(s, u, d) {
    const h = this._out, v = this._data, p = v[u], k = v[u + 1], x = v[u + d], N = v[u + d + 1], S = p + x, T = k + N, M = p - x, I = k - N;
    h[s] = S, h[s + 1] = T, h[s + 2] = M, h[s + 3] = I;
  }, a.prototype._singleTransform4 = function(s, u, d) {
    const h = this._out, v = this._data, p = this._inv ? -1 : 1, k = d * 2, x = d * 3, N = v[u], S = v[u + 1], T = v[u + d], M = v[u + d + 1], I = v[u + k], C = v[u + k + 1], P = v[u + x], K = v[u + x + 1], G = N + I, Z = S + C, ne = N - I, fe = S - C, Ee = T + P, de = M + K, V = p * (T - P), le = p * (M - K), we = G + Ee, Pe = Z + de, Be = ne + le, ze = fe - V, Ae = G - Ee, We = Z - de, Ue = ne - le, Te = fe + V;
    h[s] = we, h[s + 1] = Pe, h[s + 2] = Be, h[s + 3] = ze, h[s + 4] = Ae, h[s + 5] = We, h[s + 6] = Ue, h[s + 7] = Te;
  }, a.prototype._realTransform4 = function() {
    var s = this._out, u = this._csize, d = this._width, h = 1 << d, v = u / h << 1, p, k, x = this._bitrev;
    if (v === 4)
      for (p = 0, k = 0; p < u; p += v, k++) {
        const me = x[k];
        this._singleRealTransform2(p, me >>> 1, h >>> 1);
      }
    else
      for (p = 0, k = 0; p < u; p += v, k++) {
        const me = x[k];
        this._singleRealTransform4(p, me >>> 1, h >>> 1);
      }
    var N = this._inv ? -1 : 1, S = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      v = u / h << 1;
      var T = v >>> 1, M = T >>> 1, I = M >>> 1;
      for (p = 0; p < u; p += v)
        for (var C = 0, P = 0; C <= I; C += 2, P += h) {
          var K = p + C, G = K + M, Z = G + M, ne = Z + M, fe = s[K], Ee = s[K + 1], de = s[G], V = s[G + 1], le = s[Z], we = s[Z + 1], Pe = s[ne], Be = s[ne + 1], ze = fe, Ae = Ee, We = S[P], Ue = N * S[P + 1], Te = de * We - V * Ue, z = de * Ue + V * We, X = S[2 * P], D = N * S[2 * P + 1], w = le * X - we * D, R = le * D + we * X, ae = S[3 * P], ce = N * S[3 * P + 1], ge = Pe * ae - Be * ce, ye = Pe * ce + Be * ae, Ne = ze + w, xe = Ae + R, Ce = ze - w, $ = Ae - R, J = Te + ge, B = z + ye, ee = N * (Te - ge), ue = N * (z - ye), Q = Ne + J, se = xe + B, q = Ce + ue, he = $ - ee;
          if (s[K] = Q, s[K + 1] = se, s[G] = q, s[G + 1] = he, C === 0) {
            var pe = Ne - J, Se = xe - B;
            s[Z] = pe, s[Z + 1] = Se;
            continue;
          }
          if (C !== I) {
            var Re = Ce, _e = -$, Ve = Ne, rt = -xe, Zt = -N * ue, vt = -N * ee, Ie = -N * B, Ye = -N * J, Mt = Re + Zt, Kt = _e + vt, en = Ve + Ye, Oe = rt - Ie, Fe = p + M - C, ve = p + T - C;
            s[Fe] = Mt, s[Fe + 1] = Kt, s[ve] = en, s[ve + 1] = Oe;
          }
        }
    }
  }, a.prototype._singleRealTransform2 = function(s, u, d) {
    const h = this._out, v = this._data, p = v[u], k = v[u + d], x = p + k, N = p - k;
    h[s] = x, h[s + 1] = 0, h[s + 2] = N, h[s + 3] = 0;
  }, a.prototype._singleRealTransform4 = function(s, u, d) {
    const h = this._out, v = this._data, p = this._inv ? -1 : 1, k = d * 2, x = d * 3, N = v[u], S = v[u + d], T = v[u + k], M = v[u + x], I = N + T, C = N - T, P = S + M, K = p * (S - M), G = I + P, Z = C, ne = -K, fe = I - P, Ee = C, de = K;
    h[s] = G, h[s + 1] = 0, h[s + 2] = Z, h[s + 3] = ne, h[s + 4] = fe, h[s + 5] = 0, h[s + 6] = Ee, h[s + 7] = de;
  }, Ra;
}
var np = tp();
const rp = /* @__PURE__ */ Ph(np);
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
    this._inputLength = i, this._fft = new rp(lp(2 * i)), this._bufferSupplier = s, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function ip(a) {
  const i = [];
  let s = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < a.length - 1; h++)
    a[h - 1] <= 0 && a[h] > 0 ? (s = !0, d = h, u = a[h]) : a[h - 1] > 0 && a[h] <= 0 ? (s = !1, d !== -1 && i.push(d)) : s && a[h] > u && (u = a[h], d = h);
  return i;
}
function sp(a, i) {
  const [s, u, d] = [a - 1, a, a + 1], [h, v, p] = [i[s], i[u], i[d]], k = h / 2 - v + p / 2, x = -(h / 2) * (u + d) + v * (s + d) - p / 2 * (s + u), N = h * u * d / 2 - v * s * d + p * s * u / 2, S = -x / (2 * k), T = k * S * S + x * S + N;
  return [S, T];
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
    const u = ip(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [v, p] = sp(
      // @ts-expect-error resultIndex is guaranteed to be defined
      h,
      this._nsdfBuffer
    );
    return [s / v, Math.min(p, 1)];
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
function lp(a) {
  return a--, a |= a >> 1, a |= a >> 2, a |= a >> 4, a |= a >> 8, a |= a >> 16, a++, a;
}
function ap(a) {
  const i = a * 0.17;
  let s = 2048;
  for (; s < i && s < 32768; ) s *= 2;
  return s;
}
const op = 0.05, up = 1.5;
class cp {
  constructor(i, s = {}) {
    this.mic = i, this.opts = s;
    const u = i.context, d = ap(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let v = 0; v < (this.splitter ? h : 1); v++) {
      const p = u.createAnalyser();
      p.fftSize = d, p.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(p, v) : i.source.connect(p), this.analysers.push(p), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * op))), this.detector = yi.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new fp();
  onset = new sf();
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
      minFreq: v = 70,
      maxFreq: p = 1450,
      onFrame: k,
      onStableNote: x
    } = this.opts, N = this.analysers.map((de, V) => (de.getFloatTimeDomainData(this.buffers[V]), Uc(this.buffers[V], this.buffers[V].length - this.shortLength))), S = N.indexOf(Math.max(...N));
    S !== this.channel && N[S] > (N[this.channel] ?? 0) * up && (this.channel = S);
    const T = this.buffers[this.channel], M = N[this.channel], I = dp(T, T.length - this.shortLength), C = { rms: M, peak: I, channel: this.channel, levels: N }, P = M < u, K = this.onset.feed(M, i, u);
    if (P && Uc(T, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), k?.({ ...C, status: "silent" });
      return;
    }
    const [G, Z] = this.detector.findPitch(T, this.mic.context.sampleRate);
    if (!isFinite(G) || Z < s) {
      this.gate.feed(null, i, d, P, K), k?.({ ...C, status: P ? "silent" : "unclear", clarity: isFinite(Z) ? Z : 0 });
      return;
    }
    if (G < v || G > p) {
      this.gate.feed(null, i, d, P, K), k?.({ ...C, status: "out-of-range", frequency: G, clarity: Z });
      return;
    }
    const { midi: ne, cents: fe } = Hh(G);
    if (Math.abs(fe) > h) {
      this.gate.feed(null, i, d, P, K), k?.({ ...C, status: "off-pitch", frequency: G, clarity: Z, midi: ne, cents: fe });
      return;
    }
    k?.({ ...C, status: "pitch", frequency: G, clarity: Z, midi: ne, cents: fe });
    const Ee = this.gate.feed(ne, i, d, P, K);
    Ee !== null && x?.({ midi: ne, frequency: G, cents: fe, clarity: Z, timestamp: i, heldMs: Ee.heldMs });
  }
}
class fp {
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
    const v = s - this.current.since;
    return v < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: v });
  }
}
class sf {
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
function Uc(a, i = 0) {
  const s = Math.max(0, i);
  let u = 0;
  for (let d = s; d < a.length; d++) u += a[d] * a[d];
  return Math.sqrt(u / Math.max(1, a.length - s));
}
function dp(a, i = 0) {
  let s = 0;
  for (let u = Math.max(0, i); u < a.length; u++) {
    const d = Math.abs(a[u]);
    d > s && (s = d);
  }
  return s;
}
const Ls = (a) => a > 0 ? Math.max(-90, 20 * Math.log10(a)) : -90;
let Er;
function lf() {
  return (!Er || Er.state === "closed") && (Er = new AudioContext()), Er;
}
function hp() {
  const a = Er;
  Er = void 0, a?.close().catch(() => {
  });
}
const af = (a) => a instanceof Error ? a.name : "";
function pp(a) {
  const i = af(a);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? a.message : tf(a) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class mp {
  constructor(i = (s) => Jh(s, lf)) {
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
    let h, v = !1;
    try {
      h = await this.opener(i || void 0);
    } catch (p) {
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(af(p))) throw p;
      h = await this.opener(void 0), v = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new cp(h, { ...s });
      const p = () => {
        this.mic === h && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((x) => x.addEventListener("ended", p, { once: !0, signal: k.signal })), h.context.addEventListener?.("statechange", () => {
        h.context.state !== "running" && p();
      }, { signal: k.signal }), this.loop.start(), { label: h.label, deviceId: h.deviceId, channels: h.channelCount, sampleRate: h.context.sampleRate, fallback: v };
    } catch (p) {
      throw this.stop(), p;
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
function vp(a) {
  const i = [...a].sort((u, d) => u - d), s = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, s * 3)), noise: s, loud: s > 0.04 };
}
async function La(a) {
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
function of(a) {
  const i = a instanceof Error ? a.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : a instanceof Error && a.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Vc {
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
  async play(i, s) {
    this.stop();
    const u = this.token, d = this.provide();
    if (await La(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const v = Array.from({ length: 12 }, (x, N) => 1 / (N + 1) ** 1.3), p = d.createPeriodicWave?.(new Float32Array([0, ...v.map(() => 0)]), new Float32Array([0, ...v]));
    return i.forEach((x, N) => {
      const S = d.createOscillator(), T = d.createGain(), M = d.currentTime + 0.05 + N * 0.8;
      p ? S.setPeriodicWave(p) : S.type = "triangle", S.frequency.value = Ma(x), T.gain.setValueAtTime(0, M), T.gain.linearRampToValueAtTime(0.22, M + 0.012), T.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), S.connect(T), T.connect(h), S.start(M), S.stop(M + 0.72), s && this.noteTimers.push(setTimeout(() => {
        u === this.token && s(N);
      }, 50 + N * 800));
    }), !await new Promise((x) => {
      this.settle = x, this.timer = setTimeout(() => x(!0), i.length * 800 + 350);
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
    const h = this.token, v = this.provide();
    if (await La(v), h !== this.token) return !1;
    const p = 60 / Math.max(40, Math.min(140, s)), k = v.createGain();
    k.connect(v.destination), this.master = k;
    const x = Array.from({ length: 12 }, (I, C) => 1 / (C + 1) ** 1.3), N = v.createPeriodicWave?.(
      new Float32Array([0, ...x.map(() => 0)]),
      new Float32Array([0, ...x])
    ), S = v.currentTime + 0.05;
    let T = 0;
    return i.forEach((I, C) => {
      if (!Number.isFinite(I.beat) || I.beat < 0 || !Number.isFinite(I.duration) || I.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const P = S + I.beat * p, K = I.duration * p, G = P + Math.max(0.08, K * 0.94), Z = v.createOscillator(), ne = v.createGain();
      N ? Z.setPeriodicWave(N) : Z.type = "triangle", Z.frequency.value = Ma(I.midi), ne.gain.setValueAtTime(0, P), ne.gain.linearRampToValueAtTime(0.22, P + 0.012), ne.gain.exponentialRampToValueAtTime(1e-3, G - 0.01), Z.connect(ne), ne.connect(k), Z.start(P), Z.stop(G), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(C);
      }, 50 + I.beat * p * 1e3));
      const fe = i[C + 1]?.beat ?? 1 / 0;
      d && fe > I.beat + I.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
      }, 50 + I.beat * p * 1e3 + K * 1e3)), T = Math.max(T, I.beat + I.duration);
    }), !await new Promise((I) => {
      this.settle = I, this.timer = setTimeout(() => I(!0), 50 + T * p * 1e3 + 150);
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
    if (await La(h), d !== this.token) return !1;
    const v = h.createGain();
    v.connect(h.destination), this.master = v;
    const p = Array.from({ length: 12 }, (C, P) => 1 / (P + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    let x = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (C) => {
      d === this.token && Number.isFinite(C) && (x = 60 / Math.max(40, Math.min(140, C)));
    };
    const N = 1.6;
    let S = h.currentTime + 0.05, T = 0;
    const M = [], I = () => {
      if (d === this.token) {
        if (S < h.currentTime - 0.02) {
          const C = Math.ceil((h.currentTime - S) / x);
          S += C * x, T = (T + C) % i.length, M.length = 0;
        }
        for (; S < h.currentTime + N; ) {
          const C = i[T], P = T, K = S, G = h.createOscillator(), Z = h.createGain();
          k ? G.setPeriodicWave(k) : G.type = "triangle", G.frequency.value = Ma(C), Z.gain.setValueAtTime(0, K), Z.gain.linearRampToValueAtTime(0.22, K + 0.012), Z.gain.exponentialRampToValueAtTime(1e-3, K + x * 0.975), G.connect(Z), Z.connect(v), G.start(K), G.stop(K + x * 0.985), M.push({ at: K, index: P }), S += x, T = (T + 1) % i.length;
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
const gp = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), yp = 0.25;
class Hc {
  constructor(i) {
    this.opts = i;
  }
  opts;
  onset = new sf();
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
    const { minRms: u, stabilityMs: d, releaseMs: h = 120, gapMs: v = 80 } = this.opts, p = i.rms < u, k = this.onset.feed(i.rms, s, u);
    if (p ? (this.quietSince ??= s, s - this.quietSince >= h && this.arm("quiet")) : (this.quietSince = null, k && this.arm("onset")), this.notePeak = Math.max(this.notePeak, i.rms), i.status !== "pitch" || i.midi === void 0)
      return this.current && s - this.current.seen > v && (this.current = null), this.reason = i.status === "pitch" ? "unclear" : i.status, null;
    const x = i.midi;
    let N = this.armedBy;
    if (!this.armed) {
      const M = this.previous;
      if (!M || x === M.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (gp.has(Math.abs(x - M.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (i.rms < M.peak * yp)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      N = "pitch-change";
    }
    (!this.current || this.current.midi !== x) && (this.current = { midi: x, since: s, seen: s, armedBy: N }, N === "pitch-change" && (this.notePeak = i.rms)), this.current.seen = s;
    const S = s - this.current.since;
    if (S < d)
      return this.reason = "stabilizing", null;
    const T = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: x, peak: this.notePeak }, this.last = { midi: x, at: s, armedBy: T }, this.count++, this.reason = null, { midi: x, frequency: i.frequency ?? 0, cents: i.cents ?? 0, clarity: i.clarity ?? 0, timestamp: s, heldMs: S, armedBy: T };
  }
  arm(i) {
    this.armed = !0, this.armedBy = i, this.current = null, this.notePeak = 0;
  }
}
const Xn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function kp(a, i, s) {
  return (u) => {
    const d = i.feed(u, s());
    a.onFrame(u, i.state()), d && a.onStable(d);
  };
}
class uf {
  mic = new mp();
  player = new Vc();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new Vc();
  minRms = Xn.minRms;
  detector = new Hc({ minRms: Xn.minRms, stabilityMs: Xn.stabilityMs });
  async openMic(i, s) {
    this.detector = new Hc({ minRms: this.minRms, stabilityMs: Xn.stabilityMs });
    const u = kp(i, this.detector, () => performance.now());
    return this.mic.start(s, { ...Xn, minRms: this.minRms, onFrame: u }, i.onEnded);
  }
  async listDevices() {
    return (await ep()).filter((s) => s.deviceId !== "default" && s.deviceId !== "communications").map((s, u) => ({ id: s.deviceId, label: s.label || `Äänitulo ${u + 1}` }));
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
const ke = (a) => Gh(a, !1, !0), wp = [64, 59, 55, 50, 45, 40], cf = [0, 1, 2, 3, 4, 5], xp = 0, Sp = 5, jr = {
  guided: { autoplay: !0, showNotes: !0, memoryHints: !0, label: "Opastettu" },
  memory: { autoplay: !0, showNotes: !1, memoryHints: !0, label: "Muistista" },
  challenge: { autoplay: !0, showNotes: !1, memoryHints: !1, label: "Haaste" }
}, Qn = (a, i, s, u) => ({
  id: a,
  title: i,
  tip: u,
  spots: s.map(([d, h]) => ({ string: d, fret: h })),
  midi: s.map(([d, h]) => wp[d] + h)
}), qn = (a, i) => i.map((s) => [a, s]), pi = 1, Cs = 2, zs = 59, mi = Qn("opastus", "Opastus: kaksi säveltä", qn(pi, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), De = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [pi], instruction: "Soita riffi B-kieleltä.", guidance: "guided", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Qn("b-kaari", "Ensimmäinen kaiku", qn(pi, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Qn("b-vaihto", "Edestakaisin", qn(pi, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Qn("b-takaisin", "Kaari takaisin", qn(pi, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [Cs], instruction: "Soita riffi G-kieleltä.", guidance: "guided", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Qn("g-nousu", "G-kielen kaari", qn(Cs, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Qn("g-toisto", "Kaksi samaa", qn(Cs, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Qn("g-hyppy", "Hyppy alas", qn(Cs, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
], Wt = De.flatMap((a) => a.riffs), ff = (a) => De.find((i) => i.riffs.some((s) => s.id === a));
function df(a) {
  const i = ff(a), s = i?.riffs.find((u) => u.id === a);
  return i && s ? { level: i, riff: s, number: i.riffs.indexOf(s) + 1 } : void 0;
}
const Ka = (a) => `${Fs[a.string]}-kieli, ${a.fret === 0 ? "vapaa kieli" : `${a.fret}. nauha`}`;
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
      const v = this.slots[s] === "red" ? "yellow" : "green";
      return this.slots[s] = v, this.position++, { type: "accepted", index: s, midi: d, complete: this.complete, mark: v };
    }
    const h = ((d - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, h && this.octaves++, this.slots[s] = "red", { type: "wrong", index: s, expected: u, played: d, octave: h };
  }
}
const jp = 3;
class Ep {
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
    return this.failed >= jp;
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
class Np {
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
const Aa = ["practice", "success", "retry"], Rs = (a) => a.midi.map(() => "pending"), ft = "board";
class _p {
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
    if (!this.store.data.tutorialDone) return { riff: mi, tutorial: !0, level: De[0], riffNumber: 1, marks: Rs(mi) };
    const s = this.store.currentRiff(ft) ?? i.riffs[i.riffs.length - 1];
    return { riff: s, tutorial: !1, level: i, riffNumber: i.riffs.indexOf(s) + 1, marks: Rs(s) };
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
    return hf(this.store, i);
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
      marks: Rs(s),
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
    this.series = new Ep(i.midi, ft), this.seriesRiff = i.id;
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
    ["take", "success", "retry"].includes(i) && (this.set({ index: 0, marks: Rs(this.state.riff), feedback: null, achievement: null, notesShown: jr[this.state.guidance].showNotes }), this.enterPractice(i !== "take"));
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
    Aa.includes(this.state.phase) && this.playModel(!1);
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
      this.set({ modelPlaying: !1, playing: null, audioError: of(d) + (i ? " Selain ei ehkä salli automaattista toistoa: paina Kuuntele riffi." : "") + " Voit harjoitella myös sävelvihjeiden avulla." });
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
    if (!Aa.includes(this.state.phase)) return;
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
    return s !== "take" && !Aa.includes(s) ? null : (this.audio.pluck(i), s === "take" ? this.answer(i) : "free");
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
    }, (v) => {
      this.round === h && this.state.phase === "take" && this.showResult(s, i, u, d, v);
    });
  }
  showResult(i, s, u, d, h) {
    if (this.set({ ...this.progressPatch(), failedAttempts: d }), i.id === mi.id) {
      u && (this.series = null), this.set({ phase: u ? "success" : "retry", feedback: { tone: u ? "good" : "info", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${De[0].name}: kolme riffiä ${De[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Soitit opastuksen loppuun. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä – yritä uudelleen tai harjoittele lisää." } });
      return;
    }
    const v = { flawless: u, wrong: s.wrongCount, firstPass: h.firstPass, firstStar: h.firstStar, newBest: h.newBest };
    if (!u) {
      const k = jr[this.state.guidance].memoryHints && this.series.memoryActive;
      this.set({ phase: "retry", achievement: v, feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä – suoraan uudella otolla tai harjoittelemalla ensin lisää." + (h.newBest ? ` Uusi ennätys: ${Pp(s.wrongCount)}.` : "") + (k ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa otossa." : "") } });
      return;
    }
    this.newSeries(i);
    const p = this.record(i.id);
    this.set({ phase: "success", achievement: v, feedback: { tone: "good", text: s.hintUsed ? `Virheetön, vihjeen kanssa! Riffi läpäisty.${p.star ? "" : " Soita uudelleen ilman otossa pyydettyä vihjettä, niin saat tähden."}` : `Virheetön! Kaikki pallukat vihreinä – riffi läpäisty.${h.firstStar ? " Sait tähden." : ""}` } });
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
function hf(a, i) {
  const s = a.data.stats.board[i];
  return { passed: (s?.passed ?? 0) > 0, star: (s?.solo ?? 0) > 0, best: s?.best ?? null, done: s?.done ?? 0 };
}
function Tp(a) {
  const i = De.flatMap((s) => s.riffs).map((s) => hf(a, s.id));
  return {
    level: a.run(ft).level,
    completed: a.completedLevels(ft),
    passed: i.filter((s) => s.passed).length,
    stars: i.filter((s) => s.star).length,
    total: i.length,
    started: a.data.tutorialDone || i.some((s) => s.done > 0)
  };
}
const Pp = (a) => a === 1 ? "vain yksi väärä sävel" : `vain ${a} väärää säveltä`, $a = "writes", pf = "writeRevision", mf = "writeId", ba = 2e3, Mp = 5e3;
let bn;
function vf() {
  if (bn) return bn;
  const a = new Promise((i, s) => {
    let u = !0;
    const d = () => {
      u = !1, clearTimeout(v);
    }, h = (k) => {
      d(), s(new Error(k));
    }, v = setTimeout(() => h("Selaintietokanta ei vastannut."), ba), p = () => h("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (x) => {
        u ? x.oldVersion === 0 && k.result.createObjectStore($a) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const x = k.result;
        if (!u) {
          x.close();
          return;
        }
        d(), x.onversionchange = x.onclose = () => {
          x.close(), bn === a && (bn = void 0);
        }, i(x);
      }, k.onerror = k.onblocked = p;
    } catch {
      p();
    }
  });
  return bn = a, a.catch(() => {
    bn === a && (bn = void 0);
  }), a;
}
function wi(a) {
  try {
    const i = JSON.parse(a ?? "null"), s = i?.[pf];
    return {
      version: i?.version,
      id: i?.[mf],
      revision: Number.isSafeInteger(s) && s > 0 ? s : void 0
    };
  } catch {
    return {};
  }
}
function Ia(a, i, s) {
  return i === void 0 ? a : { ...a, [pf]: i, [mf]: s };
}
function Cp(a) {
  return a ? "revision" in a ? { last: { ...a, version: wi(a.raw ?? null).version } } : a : {};
}
function As(a, i) {
  return a.revision === i.revision && a.id === i.id;
}
function Jn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function gf(a, i, s, u) {
  return new Promise((d, h) => {
    const v = s - Date.now();
    if (v <= 0) {
      h(Jn());
      return;
    }
    const p = a.transaction($a, "readwrite", { durability: "strict" });
    let k = !0, x;
    const N = () => {
      k = !1, clearTimeout(T);
    }, S = (M) => {
      if (k) {
        N();
        try {
          p.abort();
        } catch {
        }
        h(M);
      }
    }, T = setTimeout(() => S(Jn()), v);
    p.oncomplete = () => {
      k && (N(), d(x));
    }, p.onabort = () => {
      k && (N(), h(p.error ?? Jn()));
    };
    try {
      const M = p.objectStore($a), I = M.get(i);
      I.onsuccess = () => {
        if (k) {
          if (Date.now() >= s) {
            S(Jn());
            return;
          }
          try {
            x = u(Cp(I.result), M);
          } catch (C) {
            S(C);
          }
        }
      };
    } catch (M) {
      S(M);
    }
  });
}
class Pr extends Error {
}
async function yf(a, i) {
  const s = a.getItem(i);
  if (s === null) return { raw: s, digest: null };
  const u = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)), d = Array.from(new Uint8Array(u), (h) => h.toString(16).padStart(2, "0")).join("");
  return { raw: s, digest: d };
}
function kf(a, i) {
  const s = wi(i);
  if (a.intent) {
    if (As(a.intent, s)) return i;
    throw new Pr();
  }
  const u = a.last;
  if (!u || As(u, s)) return i;
  if (u.raw !== void 0 && As(u, wi(u.raw)) && i === u.predecessor) return u.raw;
  throw new Pr();
}
function Rp(a, i, s) {
  return i === a.raw || i === null || s === a.predecessor;
}
async function Da(a, i) {
  for (; ; )
    try {
      return await i();
    } catch (s) {
      if (!(s instanceof Pr)) throw s;
      if (Date.now() + 25 >= a)
        throw new Error("Selaintallennuksen tilaa ei voitu varmistaa. Eriävää kopiota ei korvattu.");
      await new Promise((u) => setTimeout(u, 25));
    }
}
async function Ba(a, i, s, u) {
  const d = await yf(s, i).catch(() => {
  });
  return gf(a, i, u, (h, v) => {
    const p = h.confirmed;
    if (!p) {
      if (!d) throw Jn();
      const N = s.getItem(i), S = kf(h, N);
      return { raw: S, mirrored: S === N };
    }
    const k = { raw: p.raw, mirrored: !1 };
    if (!d) return k;
    const x = s.getItem(i);
    if (x !== p.raw) {
      if (x !== d.raw) throw new Pr();
      if (!Rp(p, x, d.digest)) return k;
      try {
        s.setItem(i, p.raw);
      } catch {
        return k;
      }
    }
    return p.mirrored || v.put({ confirmed: { ...p, mirrored: !0 } }, i), { ...k, mirrored: !0 };
  });
}
function Wc(a, i, s) {
  return wf(a, async () => {
    const u = await vf(), d = Date.now() + ba;
    return Da(d, () => Ba(u, a, i, d));
  }, s);
}
function Oa(a, i, s, u) {
  return wf(a, async () => {
    const d = await vf(), h = Date.now() + ba, v = crypto.randomUUID(), p = await Da(h, async () => {
      const k = await yf(i, a), x = await gf(d, a, h, (N, S) => {
        const T = i.getItem(a);
        if (T !== k.raw) throw new Pr();
        const M = N.confirmed;
        if (M && T !== M.raw) return;
        const I = M ? M.raw : kf(N, T), C = Math.max(M?.revision ?? 0, N.last?.revision ?? 0, wi(I).revision ?? 0) + 1;
        if (!Number.isSafeInteger(C)) throw Jn();
        const P = s(I, C, v);
        if (P === void 0) return { raw: I };
        if (!As({ revision: C, id: v }, wi(P))) throw Jn();
        return S.put({ confirmed: { revision: C, id: v, raw: P, predecessor: k.digest, mirrored: !1 } }, a), { raw: P };
      });
      if (x) return x.raw;
      throw await Ba(d, a, i, h), new Pr();
    });
    try {
      return await Da(h, () => Ba(d, a, i, h));
    } catch {
      return { raw: p, mirrored: !1 };
    }
  }, u);
}
async function wf(a, i, s) {
  if (!s) return i();
  const u = new AbortController();
  let d = !1, h;
  try {
    return await new Promise((v, p) => {
      h = setTimeout(() => {
        p(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, Mp), s.request(a, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return d = !0, clearTimeout(h), i().then(v, p);
      }).catch(p);
    });
  } catch (v) {
    if (clearTimeout(h), d || u.signal.aborted) throw v;
    return i();
  }
}
const Lp = 4e3, Kc = 12, Ap = 1500;
function Ip(a, i) {
  const s = a.left + a.stickyLeft, u = a.right;
  let d = 0;
  if (i.left < s ? d = i.left - s - Kc : i.right > u && (d = i.right - u + Kc), d === 0) return null;
  const h = Math.max(0, Math.min(a.maxScroll, a.scrollLeft + d));
  return Math.abs(h - a.scrollLeft) < 1 ? null : h;
}
function Op(a, i) {
  return i.right <= a.left + a.stickyLeft || i.left >= a.right;
}
function Fp(a, i, s, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const v = te.useRef(0), p = te.useRef(!1), k = te.useRef(""), x = te.useRef(0), N = te.useRef(h);
  te.useEffect(() => {
    const S = a.current;
    if (!S || !d) return;
    const T = () => {
      v.current = Date.now() + Lp;
    }, M = () => {
      p.current = !0, T();
    }, I = () => {
      p.current && (p.current = !1, T());
    }, C = (P) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(P.key) && T();
    };
    return S.addEventListener("pointerdown", M, { passive: !0 }), S.addEventListener("touchstart", M, { passive: !0 }), S.addEventListener("wheel", T, { passive: !0 }), S.addEventListener("keydown", C), window.addEventListener("pointerup", I, { passive: !0 }), window.addEventListener("pointercancel", I, { passive: !0 }), window.addEventListener("touchend", I, { passive: !0 }), window.addEventListener("touchcancel", I, { passive: !0 }), () => {
      S.removeEventListener("pointerdown", M), S.removeEventListener("touchstart", M), S.removeEventListener("wheel", T), S.removeEventListener("keydown", C), window.removeEventListener("pointerup", I), window.removeEventListener("pointercancel", I), window.removeEventListener("touchend", I), window.removeEventListener("touchcancel", I);
    };
  }, [a, d]), te.useLayoutEffect(() => {
    const S = h !== void 0 && !!h && h !== N.current;
    N.current = h, S && !p.current && (v.current = 0);
  }, [h]), te.useLayoutEffect(() => {
    h === void 0 && k.current === "" && s !== "" && Date.now() - x.current > Ap && !p.current && (v.current = 0), k.current !== "" && s === "" && (x.current = Date.now()), k.current = s;
    const S = a.current;
    if (!S || !d || !s || p.current || Date.now() < v.current) return;
    const T = S.querySelector(i);
    if (!T || u && T.closest(u)) return;
    const M = S.getBoundingClientRect(), I = T.getBoundingClientRect(), C = u ? S.querySelector(u) : null, P = C && getComputedStyle(C).position === "sticky" ? C.getBoundingClientRect().width : 0, K = {
      left: M.left,
      right: M.left + S.clientWidth,
      scrollLeft: S.scrollLeft,
      maxScroll: S.scrollWidth - S.clientWidth,
      stickyLeft: P
    }, G = Ip(K, I);
    if (G === null) return;
    const ne = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Op(K, I);
    typeof S.scrollTo == "function" ? S.scrollTo({ left: G, behavior: ne ? "auto" : "smooth" }) : S.scrollLeft = G;
  }, [a, i, s, u, d, h]);
}
const zp = new Set(Nr.neckStyle.markers), $p = Nr.STRING_NAMES;
function bc({ string: a }) {
  return /* @__PURE__ */ c.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ c.jsxs("span", { children: [
      a + 1,
      " · ",
      /* @__PURE__ */ c.jsx("strong", { children: $p[a] })
    ] }),
    a === 0 ? /* @__PURE__ */ c.jsx("small", { children: "ohuin" }) : a === 5 ? /* @__PURE__ */ c.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Dp = (a) => ({ "--string-thickness": 1.25 + a * 0.45 + "px" }), Bp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Up({ min: a, max: i }) {
  return /* @__PURE__ */ c.jsx("thead", { children: /* @__PURE__ */ c.jsxs("tr", { children: [
    /* @__PURE__ */ c.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - a + 1 }, (s, u) => {
      const d = a + u;
      return /* @__PURE__ */ c.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : zp.has(d) ? /* @__PURE__ */ c.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function Vp({ area: a, marks: i = [], mutedStrings: s = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: v = "hints", playback: p }) {
  const { strings: k, min: x, max: N } = a, S = Math.max(1, x), T = Math.max(0, N - S + 1), M = te.useMemo(() => {
    if (!T) return "";
    const V = 46, le = Nr.neckStyle.rail + (S - 1) * V, we = Nr.neckSurface({ count: N, cell: V, row: V, firstY: V / 2 }), Pe = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${le} 0 ${T * V} ${6 * V}" preserveAspectRatio="none">${we}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(Pe)}")`;
  }, [S, T, N]), I = { "--cols": T, "--neck-surface": M }, [C, P] = te.useState({ string: Math.min(...k), fret: x }), K = te.useRef(null), G = new Map(i.map((V) => [hi(V), V])), Z = i.map((V) => `${hi(V)}${V.kind}`).join(",");
  te.useEffect(() => {
    if (v !== "hints") return;
    const V = K.current, le = V?.querySelector(".target, .anchor");
    V && le && !le.matches("th.open-fret") && (V.scrollLeft += le.getBoundingClientRect().left - V.getBoundingClientRect().left - V.clientWidth / 2 + le.clientWidth / 2);
  }, [Z, v]), te.useEffect(() => {
    v === "playing" && K.current && (K.current.scrollLeft = 0);
  }, [v, x, N]);
  const ne = i.find((V) => V.kind === "playing");
  Fp(K, ".playing", ne ? hi(ne) : "", { stickySelector: "tbody th", enabled: v === "playing", playback: p });
  const [fe, Ee] = te.useState({ left: !1, right: !1 });
  te.useEffect(() => {
    const V = K.current;
    if (!V) return;
    const le = () => {
      const Pe = V.scrollLeft > 2, Be = V.scrollLeft + V.clientWidth < V.scrollWidth - 2;
      Ee((ze) => ze.left === Pe && ze.right === Be ? ze : { left: Pe, right: Be });
    };
    le(), V.addEventListener("scroll", le, { passive: !0 });
    const we = typeof ResizeObserver > "u" ? null : new ResizeObserver(le);
    return we?.observe(V), () => {
      V.removeEventListener("scroll", le), we?.disconnect();
    };
  }, [Z, x, N]);
  const de = k.includes(C.string) && C.fret >= x && C.fret <= N ? C : { string: Math.min(...k), fret: x };
  return /* @__PURE__ */ c.jsxs("div", { className: "fret-wrap" + (fe.left ? " more-left" : "") + (fe.right ? " more-right" : ""), children: [
    (fe.left || fe.right) && /* @__PURE__ */ c.jsxs("p", { className: "fret-scroll-hint", children: [
      fe.left && /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      fe.left && fe.right ? "molemmilla puolilla" : fe.right ? "oikealla" : "vasemmalla",
      fe.right && /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ c.jsx("div", { ref: K, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ c.jsxs("table", { className: "practice-board note-board", style: I, children: [
      /* @__PURE__ */ c.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ c.jsx(Up, { min: S, max: N }),
      /* @__PURE__ */ c.jsx("tbody", { children: Nr.OPEN_PITCHES.map((V, le) => /* @__PURE__ */ c.jsxs("tr", { className: k.includes(le) ? "" : "unused", style: Dp(le), children: [
        x > 0 && /* @__PURE__ */ c.jsxs("th", { scope: "row", "aria-label": `${le + 1}. kieli: ${Fs[le]}${s.includes(le) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ c.jsx(bc, { string: le }),
          s.includes(le) && /* @__PURE__ */ c.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        Yh([le], x, N).map((we) => {
          const Pe = G.get(hi(we)), Be = `${Fs[le]}-kieli, ${Qh(we.fret)}`, ze = we.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ c.jsx(ze, { scope: we.fret === 0 ? "row" : void 0, className: `${we.fret === 0 ? "open-fret " : ""}${Pe ? Pe.kind === "answer" ? "target" : Pe.kind : ""}`, children: /* @__PURE__ */ c.jsxs(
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
                const We = [...k].sort((X, D) => X - D), Ue = We.indexOf(le), Te = Ae.key === "ArrowUp" ? We[Math.max(0, Ue - 1)] : Ae.key === "ArrowDown" ? We[Math.min(We.length - 1, Ue + 1)] : le, z = Ae.key === "Home" ? x : Ae.key === "End" ? N : Math.max(x, Math.min(N, we.fret + (Ae.key === "ArrowRight" ? 1 : Ae.key === "ArrowLeft" ? -1 : 0)));
                Ae.currentTarget.closest("table")?.querySelector(`button[data-string="${Te}"][data-fret="${z}"]`)?.focus();
              },
              disabled: u || !k.includes(le),
              "aria-label": Be + (Pe ? `, ${Bp[Pe.kind]}${Pe.label ? " " + Pe.label : ""}` : ""),
              onClick: () => d?.(we),
              children: [
                we.fret === 0 && /* @__PURE__ */ c.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ c.jsx(bc, { string: le }),
                  s.includes(le) && " ×"
                ] }),
                Pe ? /* @__PURE__ */ c.jsx("span", { className: "dot", children: Pe.label || "●" }) : null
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
}, Hp = "kitaraharjoittelija.html?polku=otelauta";
function Wp(a) {
  const i = new URLSearchParams(a).get("tila");
  return i === "harjoitus" || i === "peli" ? i : null;
}
function Bs(a) {
  const i = typeof location > "u" ? void 0 : location, s = new URLSearchParams(), u = new URLSearchParams(i?.search).get("aihe");
  a && s.set("tila", a), u && s.set("aihe", u);
  const d = s.toString(), h = i?.pathname.split("/").pop() || "riffikaiku.html", v = a ? "" : "./" + h;
  return d ? v + "?" + d : v;
}
const Kp = (a) => `${a ? _r[a].title + " · " : ""}Riffikaiku (beta) – Musiikin kartta`, bp = { strings: cf, min: xp, max: Sp, fixed: "" };
function xi({ mode: a }) {
  return /* @__PURE__ */ c.jsxs("nav", { className: "riff-crumbs", "aria-label": "Sijainti", children: [
    /* @__PURE__ */ c.jsxs("a", { className: "riff-back", href: Hp, children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "←" }),
      " Takaisin harjoitusvalikkoon"
    ] }),
    a && /* @__PURE__ */ c.jsxs("ol", { children: [
      /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsx("a", { href: Bs(null), children: "Riffikaiku" }) }),
      /* @__PURE__ */ c.jsx("li", { "aria-current": "page", children: _r[a].tag })
    ] })
  ] });
}
function Mr({ mode: a }) {
  return /* @__PURE__ */ c.jsx("p", { className: `riff-mode-tag ${a}`, "data-testid": "mode-tag", children: _r[a].title });
}
function xf({ slots: a, label: i }) {
  return /* @__PURE__ */ c.jsx("ol", { className: "riff-slots", "aria-label": i, "data-testid": "slots", children: a.map((s, u) => /* @__PURE__ */ c.jsxs("li", { className: s.cls, "data-mark": s.mark, "aria-label": s.label, children: [
    /* @__PURE__ */ c.jsx("span", { className: "slot-note", "aria-hidden": "true", children: s.content }),
    s.symbol && /* @__PURE__ */ c.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: s.symbol })
  ] }, u)) });
}
function Ua(a, i, s = () => !0, u = (d) => String(d + 1)) {
  const d = /* @__PURE__ */ new Map();
  return a.spots.forEach((h, v) => {
    if (!s(v)) return;
    const p = { ...h, midi: a.midi[v] }, k = hi(p), x = d.get(k);
    d.set(k, { ...p, kind: i === v ? "playing" : x?.kind ?? "answer", label: x ? `${x.label}·${u(v)}` : u(v) });
  }), [...d.values()];
}
const Gp = ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"];
function Sf({ focus: a, marks: i, disabled: s, onAnswer: u, caption: d }) {
  const h = a.length < cf.length;
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-board ${h ? "has-focus" : ""} ${a.map((v) => `focus-s${v}`).join(" ")}`, "data-testid": "board", children: [
    h && /* @__PURE__ */ c.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
      /* @__PURE__ */ c.jsx("span", { className: "swatch", "aria-hidden": "true" }),
      " Harjoituskieli: ",
      a.map((v) => `${Fs[v]}-kieli`).join(" ja "),
      a.length === 1 ? ` (${Gp[a[0]]})` : ""
    ] }),
    /* @__PURE__ */ c.jsx(Vp, { area: bp, marks: i, disabled: s, onAnswer: u, caption: d })
  ] });
}
const Qp = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, Gc = { pending: "", red: "✗", green: "✓", yellow: "↻" }, qp = {
  practice: { title: "Harjoittele", text: "Kuuntele riffi ja etsi sen sävelet otelaudalta omaan tahtiin. Mitään ei vielä arvioida." },
  take: { title: "Sinun vuorosi!", text: "Soita riffi muistista. Painalluksesi tarkistetaan." },
  success: { title: "Riffi läpäisty!", text: "" },
  retry: { title: "Riffi soitettu loppuun", text: "" }
};
function Yp(a) {
  return a.riff.midi.map((i, s) => {
    const u = a.modelPlaying && a.playing === s;
    if (a.phase === "practice") {
      const k = a.notesShown;
      return {
        cls: `${k ? "shown" : "pending"}${u ? " model" : ""}`,
        mark: "pending",
        content: u ? "♪" : k ? ke(i) : "",
        label: `${s + 1}. sävel${k ? `: ${ke(i)}` : ""}${u ? ", soi nyt" : ""}`
      };
    }
    const d = a.marks[s] ?? "pending", h = (d === "pending" || d === "red") && s === a.index && a.phase === "take", v = d === "pending" && a.memory[s] != null, p = d === "green" || d === "yellow";
    return {
      cls: `${d}${h ? " current" : ""}${u ? " model" : ""}${v ? " memory" : ""}`,
      mark: d,
      content: p ? ke(i) : u ? "♪" : v ? ke(a.memory[s]) : Gc[d] || (h ? "?" : ""),
      symbol: p ? Gc[d] : void 0,
      label: `${s + 1}. sävel: ${Qp[d]}${v ? `, muistivihje ${ke(a.memory[s])}` : ""}${h ? ", vuorossa" : ""}`
    };
  });
}
function Xp({ game: a, s: i }) {
  return i.tutorial ? null : /* @__PURE__ */ c.jsx("ol", { className: "riff-run", "aria-label": `${i.level.name}: läpäisty ${i.passedInRun.length}/${i.level.riffs.length} riffiä`, "data-testid": "run-progress", children: i.level.riffs.map((s, u) => {
    const d = i.passedInRun.includes(s.id), h = a.record(s.id).star, v = s.id === i.riff.id;
    return /* @__PURE__ */ c.jsx(
      "li",
      {
        className: `${d ? "passed" : ""}${v ? " current" : ""}`,
        "aria-label": `Riffi ${u + 1}: ${s.title}${d ? ", läpäisty" : ""}${h ? ", tähti" : ""}${v ? ", nyt" : ""}`,
        children: /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: d ? h ? "★" : "✓" : u + 1 })
      },
      s.id
    );
  }) });
}
function Jp({ s: a }) {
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
function Zp({ game: a, s: i, titleRef: s, onHome: u }) {
  const [d, h] = te.useState(null), v = te.useRef(), p = te.useRef(null), k = te.useRef(i.phase);
  te.useEffect(() => () => clearTimeout(v.current), []), te.useEffect(() => {
    k.current !== i.phase && p.current?.focus(), k.current = i.phase, h(null);
  }, [i.phase, i.riff.id]);
  function x(ne) {
    const fe = a.tap(ne.midi);
    fe && (clearTimeout(v.current), h((Ee) => ({ p: ne, result: fe, n: (Ee?.n ?? 0) + 1 })), v.current = setTimeout(() => h(null), 600));
  }
  const N = i.riff.midi.length, S = qp[i.phase] ?? { title: "", text: "" }, T = i.phase === "practice", M = i.phase === "take", I = i.phase === "success" || i.phase === "retry", C = T && i.notesShown || M && i.hint, P = d ? [{
    ...d.p,
    kind: d.result === "right" ? "answer" : d.result === "wrong" ? "wrong" : "playing",
    label: d.result === "wrong" ? "✗" : ke(d.p.midi)
  }] : [], K = [...C ? Ua(i.riff, i.playing) : [], ...P], G = (ne = !1) => /* @__PURE__ */ c.jsx("button", { type: "button", className: ne ? "primary" : "", onClick: () => a.listen(), "aria-pressed": i.modelPlaying, "data-testid": "listen", children: i.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi" }), Z = jr[i.guidance];
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(xi, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: `riff-panel riff-play stage-${i.phase}`, children: [
      /* @__PURE__ */ c.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ c.jsx(Mr, { mode: "peli" }),
        /* @__PURE__ */ c.jsx("h1", { id: "riff-title", ref: s, tabIndex: -1, "data-testid": "level-heading", children: i.tutorial ? `${De[0].name} · Opastus` : `${i.level.name} · Riffi ${i.riffNumber}/${i.level.riffs.length}` }),
        /* @__PURE__ */ c.jsx("p", { className: "riff-name", children: i.tutorial ? "Kaksi säveltä" : i.riff.title }),
        /* @__PURE__ */ c.jsx(Xp, { game: a, s: i })
      ] }),
      /* @__PURE__ */ c.jsxs("ol", { className: "riff-flow", "aria-label": "Riffin vaiheet", children: [
        /* @__PURE__ */ c.jsx("li", { "aria-current": T ? "step" : void 0, children: "Kuuntele ja harjoittele" }),
        /* @__PURE__ */ c.jsx("li", { "aria-current": M ? "step" : void 0, children: "Soita muistista" }),
        /* @__PURE__ */ c.jsx("li", { "aria-current": I ? "step" : void 0, children: "Tulos" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ c.jsx("h2", { className: `riff-status ${M ? "turn" : i.phase === "success" ? "good" : ""}`, tabIndex: -1, ref: p, "data-testid": "riff-status", children: S.title }),
        S.text && /* @__PURE__ */ c.jsx("p", { className: "riff-stage-text", "data-testid": "stage-text", children: S.text }),
        !I && /* @__PURE__ */ c.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: i.level.instruction })
      ] }),
      /* @__PURE__ */ c.jsx(xf, { slots: Yp(i), label: T ? `Riffissä on ${N} säveltä` : `Ratkaistu ${i.index} / ${N} säveltä` }),
      !T && /* @__PURE__ */ c.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        i.index,
        "/",
        N,
        M && i.memory.some((ne) => ne !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      I && /* @__PURE__ */ c.jsx(Jp, { s: i }),
      i.feedback && !T && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      i.audioError && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "alert", "data-testid": "audio-error", children: i.audioError }),
      T && /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-practice-actions", children: [
        G(),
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
        Sf,
        {
          focus: i.level.strings,
          marks: K,
          disabled: !1,
          onAnswer: x,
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
        G()
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", onClick: u, children: "Lopeta peli" }) })
    ] })
  ] });
}
const em = ["practice", "take", "success", "retry"], Qc = (a) => `${De[a - 1]?.name ?? `Kotitreeni ${a}`} – ${De[a - 1]?.title ?? ""}`;
function tm({ game: a, s: i, titleRef: s }) {
  const u = De.flatMap((S) => S.riffs).map((S) => a.record(S.id)), d = u.filter((S) => S.passed).length, h = u.filter((S) => S.star).length, v = De.find((S) => S.number === i.level.number) ?? De[0], p = !i.tutorial && i.passedInRun.length >= v.riffs.length, k = p ? De.find((S) => S.number === v.number + 1 && i.unlockedLevels.includes(S.number)) : void 0, x = i.tutorial ? "Aloita peli: lyhyt opastus" : k ? `Aloita: ${k.name} – ${k.title}` : p ? "Kaikki kotitreenit suoritettu – valitse uusinta" : `${d > 0 || i.passedInRun.length > 0 ? "Jatka" : "Aloita"}: ${v.name} · Riffi ${i.passedInRun.length + 1}/${v.riffs.length}`, N = () => k ? a.chooseLevel(k.number) : a.play();
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": "home", "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(xi, { mode: "peli" }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx(Mr, { mode: "peli" }),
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
    /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary riff-play-button", onClick: N, children: x }) }),
    /* @__PURE__ */ c.jsx("h2", { children: "Kotitreenit" }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu, kun edellisen kaikki kolme riffiä on läpäisty." }),
    /* @__PURE__ */ c.jsx("ol", { className: "riff-levels", "data-testid": "levels", children: De.map((S) => {
      const T = i.completedLevels.includes(S.number), M = i.unlockedLevels.includes(S.number), I = i.level.number === S.number && !i.tutorial && !p;
      return /* @__PURE__ */ c.jsxs("li", { className: T ? "done" : M ? "open" : "locked", children: [
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsxs("strong", { children: [
            S.name,
            " – ",
            S.title
          ] }),
          /* @__PURE__ */ c.jsx("span", { children: T ? "suoritettu" : I ? "kesken" : M ? "avattu" : "lukittu – läpäise ensin edellinen kotitreeni" }),
          /* @__PURE__ */ c.jsx("span", { className: "riff-level-riffs", children: S.riffs.map((C) => {
            const P = a.record(C.id);
            return /* @__PURE__ */ c.jsxs("span", { className: P.star ? "star" : P.passed ? "passed" : "", children: [
              /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: P.star ? "★" : P.passed ? "✓" : "○" }),
              " ",
              C.title,
              /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: P.star ? ", läpäisty ilman vihjettä" : P.passed ? ", läpäisty" : ", ei vielä läpäisty" })
            ] }, C.id);
          }) })
        ] }),
        M && /* @__PURE__ */ c.jsx("button", { type: "button", className: I ? "primary" : "", onClick: () => a.chooseLevel(S.number, T && !I), children: I ? "Jatka" : T ? "Pelaa uudelleen" : "Aloita" })
      ] }, S.number);
    }) }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Muiden kielten kotitreenit tulevat myöhemmin. Haluatko soittaa oikealla kitaralla? ",
      /* @__PURE__ */ c.jsx("a", { href: Bs("harjoitus"), children: "Riffiharjoitus – oikea kitara" }),
      "."
    ] })
  ] });
}
function nm({ game: a }) {
  const i = te.useSyncExternalStore(a.subscribe, a.getState), s = em.includes(i.phase) ? "play" : i.phase, u = te.useRef(null), d = te.useRef(null), h = te.useRef(s);
  te.useEffect(() => {
    h.current !== s && (s === "level-complete" ? d.current?.focus() : u.current?.focus()), h.current = s;
  }, [s]);
  const v = te.useRef(i.riff.id);
  if (te.useEffect(() => {
    v.current !== i.riff.id && s === "play" && u.current?.focus(), v.current = i.riff.id;
  }, [i.riff.id, s]), te.useEffect(() => {
    const k = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, x = () => a.dispose();
    return document.addEventListener("visibilitychange", k), window.addEventListener("pagehide", x), () => {
      document.removeEventListener("visibilitychange", k), window.removeEventListener("pagehide", x);
    };
  }, [a]), i.phase === "home") return /* @__PURE__ */ c.jsx(tm, { game: a, s: i, titleRef: u });
  const p = () => a.home();
  if (i.phase === "level-complete") {
    const k = i.level.riffs.filter((x) => a.record(x.id).star).length;
    return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-mode": "peli", "aria-labelledby": "riff-cleared-title", children: [
      /* @__PURE__ */ c.jsx(xi, { mode: "peli" }),
      /* @__PURE__ */ c.jsx(Mr, { mode: "peli" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
        /* @__PURE__ */ c.jsx("p", { className: "riff-cleared-badge", "aria-hidden": "true", children: "★".repeat(k) + "☆".repeat(i.level.riffs.length - k) }),
        /* @__PURE__ */ c.jsx("h2", { id: "riff-cleared-title", tabIndex: -1, ref: d, children: "Onneksi olkoon!" }),
        /* @__PURE__ */ c.jsxs("p", { className: "riff-cleared-big", children: [
          Qc(i.level.number),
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
          Qc(i.level.number + 1),
          "."
        ] }) : /* @__PURE__ */ c.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
        /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
          i.level.number < De.length && /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => a.continueLevel(), children: [
            "Jatka: ",
            De[i.level.number].name
          ] }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => a.repeatLevel(), children: "Pelaa uudelleen" }),
          /* @__PURE__ */ c.jsx("button", { type: "button", onClick: p, children: "Pelin valikko" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ c.jsx(Zp, { game: a, s: i, titleRef: u, onHome: p });
}
const jf = 440, Va = (a) => jf * 2 ** ((a - 69) / 12), $s = (a, i) => 1200 * Math.log2(a / i), Is = 5, rm = 100, Ds = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], im = (a) => {
  const i = [...a].sort((u, d) => u - d), s = i.length >> 1;
  return i.length % 2 ? i[s] : (i[s - 1] + i[s]) / 2;
}, sm = (a) => Ds.reduce((i, s) => Math.abs($s(a, Va(s.midi))) < Math.abs($s(a, Va(i.midi))) ? s : i);
class lm {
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
    this.target = i === null ? null : Ds.find((s) => s.midi === i) ?? null, this.smoothed = null;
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
    const d = this.target ?? Ds[0];
    if (!this.samples.length)
      return { status: i.status === "silent" ? "no-signal" : "unreliable", target: d, auto: !this.target };
    const h = im(this.samples.map((M) => M.frequency)), v = $s(Math.max(...this.samples.map((M) => M.frequency)), Math.min(...this.samples.map((M) => M.frequency))), p = this.samples[this.samples.length - 1].at - this.samples[0].at, k = this.target ?? sm(h), x = Math.round(69 + 12 * Math.log2(h / jf));
    if (this.samples.length < this.minSamples || p < 100 || v > this.maxSpreadCents)
      return { status: "unreliable", target: k, auto: !this.target, frequency: h, heardMidi: x };
    const N = $s(h, Va(k.midi));
    if (Math.abs(N) > rm)
      return this.smoothed = null, { status: "far", target: k, auto: !this.target, frequency: h, cents: N, heardMidi: x };
    this.smoothed = this.smoothed === null ? N : this.smoothed + this.smoothing * (N - this.smoothed);
    const S = this.smoothed;
    return { status: Math.abs(S) <= Is ? "in-tune" : S < 0 ? "flat" : "sharp", target: k, auto: !this.target, frequency: h, cents: S, heardMidi: x };
  }
}
const am = 1e3, om = 80;
class um {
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
  settler = new Np();
  settleTimer;
  tunerEngine = new lm();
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
      return i !== this.session || (this.open = !1, this.set({ status: "error", error: pp(u), micInfo: null })), !1;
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
    i !== this.state.view && (i === "tuner" && (this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget)), this.open && this.audio.rearm(), this.set({ view: i, tuner: null, ...i === "check" && this.state.check === "waiting" && !this.state.calibrating ? { notice: qc() } : {} }));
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
    const s = vp(i), u = s.loud ? Xn.minRms : s.threshold;
    this.audio.setMinRms(u), this.audio.rearm(), this.set({ calibrating: !1, minRms: u, noise: s, notice: s.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : this.state.view === "check" && this.state.check === "waiting" ? qc() : null });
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
    (!h || h.status !== d.status || h.midi !== d.midi) && this.set({ heard: d }), this.calibration && (this.calibration.samples.push(i.rms), u - this.calibration.start >= am && this.finishCalibration(this.calibration.samples)), this.state.muted === "settling" && this.settler.feed(i.status === "silent", u) !== "settling" && this.endSettle();
    const v = this.state.view, p = v === "tuner" ? this.tunerEngine.feed(i, u) : null, k = v === "diagnostics" || v === "check";
    (p || k) && u - this.lastView >= om && (this.lastView = u, this.set({ ...p ? { tuner: p } : {}, ...k ? { diag: { frame: i, pluck: s, minRms: this.state.minRms, routed: this.routed } } : {} })), v === "practice" && this.listening && this.onFrame(i, s, u);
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
      const s = i.midi === zs;
      this.set({ check: s ? "ok" : "other", notice: s ? { tone: "good", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${ke(i.midi)}. Mikrofoni toimii, mutta testisävel on ${ke(zs)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (this.state.view !== "practice") {
      this.route(i, "not-routed");
      return;
    }
    this.route(i, this.onPluck(i) ? "practice" : "not-routed");
  }
}
const qc = () => ({ tone: "info", text: `Soita vapaa B-kieli (${ke(zs)}) ja anna sen soida hetki.` }), cm = 450, fm = 700;
class dm {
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
    }, s.onPluck = (h) => this.pluck(h), s.onFrame = (h, v, p) => this.frame(h, v, p);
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
    const u = df(i);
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
      this.set({ modelError: of(s) });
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
    this.set({ nextHint: !0, feedback: { tone: "hint", text: `Seuraava sävel (${i + 1}/${this.state.riff.midi.length}): ${ke(this.state.riff.midi[i])} – ${Ka(s)}.` } });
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
      const h = s.found.map((v, p) => v || p === u.index);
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
    h && (i.status === "unclear" || i.status === "off-pitch") ? (this.unsure ??= { since: u, shown: !1 }, !this.unsure.shown && u - this.unsure.since >= cm && (this.unsure.shown = !0, this.set({ feedback: { tone: "uncertain", text: i.status === "off-pitch" && i.midi !== void 0 ? `Epävarma tunnistus: lähin sävel on ${ke(i.midi)}, mutta vire on yli 35 senttiä sivussa. Tätä ei arvioida – tarkista viritys virittimellä.` : "Epävarma tunnistus: kuulen ääntä, mutta selvää säveltä ei löydy. Syynä voi olla useampi soiva kieli, taustamelu tai hiljainen soitto. Tätä ei lasketa virheeksi – soita yksi kieli kerrallaan ja anna sen soida hetki." } }))) : (!h || i.status === "pitch") && (this.unsure = null);
    const v = this.checker.next;
    if (!(d.step === "recall" && !d.complete && v !== null && s.reason === "waiting-new-pluck" && s.last?.midi === v && d.index > 0 && d.riff.midi[d.index - 1] === v)) {
      this.repeatSince = null;
      return;
    }
    this.repeatSince ??= u, this.repeatShown !== d.index && u - this.repeatSince >= fm && (this.repeatShown = d.index, this.set({ feedback: { tone: "hint", text: "Sama sävel soi yhä. Toistuvaa säveltä varten vaimenna kieli hetkeksi kämmenellä tai sormella ja näppää sitten uudelleen." } }));
  }
}
const Tr = (a, i = 1) => a.toFixed(i).replace(".", ","), Sr = (a) => {
  const i = Math.round(Ls(a));
  return `${i < 0 ? "−" : ""}${Math.abs(i)} dB`;
}, Ef = (a) => (a > 0 ? "+" : a < 0 ? "−" : "±") + Tr(Math.abs(a), 0);
function hm({ s: a, mic: i }) {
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
        Tr(a.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      a.micInfo?.fallback && /* @__PURE__ */ c.jsx(c.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !a.devices.length && a.micInfo && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const pm = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, Yc = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, Xc = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, mm = { practice: "harjoitukseen", check: "mikrofonitestiin", "not-routed": "ei välitetty (ei kuunteluvuoroa)" };
function vm({ s: a }) {
  const i = a.diag;
  if (!i) return /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const s = i.frame, u = i.pluck, d = s.rms >= i.minRms, h = Math.max(0, Math.min(100, (Ls(s.rms) + 60) / 60 * 100)), v = Math.max(0, Math.min(100, (Ls(i.minRms) + 60) / 60 * 100)), p = (k, x, N, S) => /* @__PURE__ */ c.jsxs("li", { className: k ? "ok" : "no", "data-testid": `diag-${S}`, children: [
    /* @__PURE__ */ c.jsxs("strong", { children: [
      /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: k ? "●" : "○" }),
      " ",
      x
    ] }),
    /* @__PURE__ */ c.jsx("span", { children: N })
  ] });
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Ls(s.rms)), children: [
      /* @__PURE__ */ c.jsx("span", { className: "fill", style: { width: h + "%" } }),
      /* @__PURE__ */ c.jsx("span", { className: "threshold", style: { left: v + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ c.jsxs("ol", { className: "riff-stages", children: [
      p(d, "1. Ääntä mikrofonista", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        Sr(s.rms),
        " (kynnys ",
        Sr(i.minRms),
        ")",
        s.levels.length > 1 ? ` · kanavat ${s.levels.map(Sr).join(" / ")}, analysoidaan kanavaa ${s.channel + 1}` : "",
        s.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      p(s.status === "pitch" || s.status === "off-pitch", "2. Sävelkorkeus", s.frequency ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        Tr(s.frequency),
        " Hz · ",
        s.midi !== void 0 ? `${ke(s.midi)} (MIDI ${s.midi})` : "–",
        " · ",
        s.cents !== void 0 ? `${Ef(s.cents)} snt` : "",
        " · selkeys ",
        Math.round((s.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        pm[s.status],
        s.clarity ? ` Selkeys ${Math.round(s.clarity * 100)} %.` : ""
      ] }), "pitch"),
      p(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          ke(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? Yc[u.reason] : "–",
        "stable"
      ),
      p(u.armed, "4. Uusi näppäily", /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${Xc[u.armedBy]}).` : u.reason ? Yc[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ c.jsx("strong", { children: ke(u.last.midi) }),
          " (",
          Xc[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      p(i.routed.last?.route === "practice" || i.routed.last?.route === "check", "5. Välitetty harjoitukselle", i.routed.last ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        ke(i.routed.last.midi),
        " → ",
        mm[i.routed.last.route],
        " · yhteensä ",
        i.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      a.noise ? `${Sr(a.noise.noise)} → äänikynnys ${Sr(a.minRms)}` : `ei mitattu, oletuskynnys ${Sr(a.minRms)}`,
      ". Diagnostiikka ei lähetä mitään harjoitukseen."
    ] })
  ] });
}
const gm = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function ym({ s: a, mic: i }) {
  const s = a.tuner, u = s?.cents ?? 0, d = s && ["flat", "in-tune", "sharp"].includes(s.status), h = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ c.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ c.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": a.tunerTarget === null, onClick: () => i.setTunerTarget(null), children: "Auto" }),
      Ds.map((v) => /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-pressed": a.tunerTarget === v.midi, onClick: () => i.setTunerTarget(v.midi), children: [
        /* @__PURE__ */ c.jsx("strong", { children: v.name }),
        /* @__PURE__ */ c.jsxs("small", { children: [
          v.number,
          ". kieli"
        ] })
      ] }, v.midi))
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: `riff-tuner-readout ${s?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": s?.status ?? "no-signal", children: [
      /* @__PURE__ */ c.jsx("p", { className: "target", children: s ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ c.jsx("strong", { children: s.target.name }),
        " (",
        Tr(440 * 2 ** ((s.target.midi - 69) / 12), 2),
        " Hz)",
        s.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ c.jsx("p", { className: "value", "data-testid": "tuner-cents", children: d ? `${Ef(u)} senttiä` : "–" }),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ c.jsx("span", { className: "zone", style: { left: `${50 - Is}%`, width: `${Is * 2}%` } }),
        d && /* @__PURE__ */ c.jsx("span", { className: "needle", style: { left: h + "%" } }),
        /* @__PURE__ */ c.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ c.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ c.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ c.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: s?.status === "far" && s.heardMidi !== void 0 ? `Kuulen ${ke(s.heardMidi)} (${Tr(s.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${s.target.name}. Tarkista, että soitat oikeaa kieltä.` : gm[s?.status ?? "no-signal"] }),
      s?.frequency && s.status !== "far" && /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        Tr(s.frequency, 2),
        " Hz",
        s.heardMidi !== void 0 ? ` · lähin sävel ${ke(s.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      Is,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin harjoitus, mutta sen lukemat eivät koskaan mene harjoitukseen."
    ] })
  ] });
}
const Nf = {
  user: "",
  background: "Mikrofoni suljettiin, koska välilehti siirtyi taustalle.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite."
};
function _f(a) {
  if (a.calibrating) return "mittaa taustakohinaa";
  if (a.muted === "model") return "tauolla mallin ajan";
  if (a.muted === "settling") return "odottaa, että malli hiljenee";
  const i = a.heard;
  return i ? i.status === "silent" ? "alle äänikynnyksen" : i.status === "pitch" && i.midi !== void 0 ? ke(i.midi) : i.status === "off-pitch" && i.midi !== void 0 ? `${ke(i.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function Tf({ m: a, practice: i }) {
  const s = a.closed ? Nf[a.closed] : "";
  return /* @__PURE__ */ c.jsxs("div", { className: `riff-micbar ${a.status}`, "data-testid": "mic-bar", children: [
    a.status === "on" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ c.jsx("strong", { children: "Mikrofoni käytössä" }),
        " · ",
        a.micInfo?.label || "äänitulo"
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: _f(a) })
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
const km = { mic: "Mikrofonin valmistelu", tuner: "Viritin", diagnostics: "Mikrofonin diagnostiikka" };
function wm({ m: a, mic: i, practice: s, panel: u, headingRef: d }) {
  return /* @__PURE__ */ c.jsxs("div", { className: "riff-panel", "data-testid": u === "mic" ? "mic-setup" : "tools", children: [
    /* @__PURE__ */ c.jsx("h2", { tabIndex: -1, ref: d, children: km[u] }),
    /* @__PURE__ */ c.jsx("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: ["mic", "tuner", "diagnostics"].map((h) => /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": u === h, onClick: () => s.openPanel(h), children: h === "mic" ? "Valmistelu" : h === "tuner" ? "Viritin" : "Diagnostiikka" }, h)) }),
    a.status === "permission" && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa… Salli mikrofoni selaimen kysymyksestä." }),
    a.status === "error" && /* @__PURE__ */ c.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: a.error }),
    a.status === "off" && /* @__PURE__ */ c.jsxs("p", { className: "riff-status", role: "status", children: [
      a.closed && a.closed !== "user" ? Nf[a.closed] + " " : "",
      "Mikrofoni ei ole auki."
    ] }),
    (a.status === "error" || a.status === "off") && /* @__PURE__ */ c.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ c.jsx("button", { type: "button", className: "primary", onClick: () => {
      i.start();
    }, children: "Avaa mikrofoni" }) }),
    /* @__PURE__ */ c.jsx(hm, { s: a, mic: i }),
    a.calibrating && /* @__PURE__ */ c.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
    u === "mic" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx("h3", { children: "Mikrofonin testi" }),
      !a.calibrating && /* @__PURE__ */ c.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ c.jsxs("strong", { children: [
          "vapaa B-kieli (",
          ke(zs),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki. Testi on vapaaehtoinen."
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ c.jsx("strong", { "data-testid": "heard", children: a.status === "on" ? _f(a) : "mikrofoni ei ole auki" })
      ] }),
      a.notice && !a.calibrating && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${a.notice.tone}`, role: "status", "data-testid": "feedback", children: a.notice.text })
    ] }),
    u !== "mic" && a.notice && !a.calibrating && a.notice.tone === "bad" && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: a.notice.text }),
    u === "tuner" && /* @__PURE__ */ c.jsx(ym, { s: a, mic: i }),
    u === "diagnostics" && /* @__PURE__ */ c.jsx(vm, { s: a }),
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
const Pf = { listen: "Kuuntele", learn: "Opettele", recall: "Kokeile muistista" };
function xm({ s: a, practice: i }) {
  return /* @__PURE__ */ c.jsx("nav", { className: "riff-steps", "aria-label": "Harjoittelun vaiheet", children: /* @__PURE__ */ c.jsx("ol", { children: ["listen", "learn", "recall"].map((s, u) => /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", "aria-current": a.step === s ? "step" : void 0, onClick: () => i.setStep(s), children: [
    /* @__PURE__ */ c.jsx("span", { className: "riff-step-number", "aria-hidden": "true", children: u + 1 }),
    " ",
    Pf[s],
    s === "recall" && a.index > 0 && /* @__PURE__ */ c.jsxs("span", { className: "riff-step-progress", children: [
      " · ",
      a.index,
      "/",
      a.riff.midi.length
    ] })
  ] }) }, s)) }) });
}
function Sm(a, i) {
  return a.riff.midi.map((s, u) => {
    const d = a.modelPlaying && a.playing === u;
    if (a.step === "listen") return { cls: `pending${d ? " model" : ""}`, content: d ? "♪" : "", label: `${u + 1}. sävel${d ? ", soi nyt" : ""}` };
    if (!i && a.step === "recall") return {
      cls: `${a.revealed ? "shown" : "pending"}${d ? " model" : ""}`,
      content: a.revealed ? ke(s) : d ? "♪" : "",
      label: `${u + 1}. sävel${a.revealed ? `: ${ke(s)}` : ""}`
    };
    if (a.step === "learn") return { cls: `shown${d ? " model" : ""}`, content: ke(s), label: `${u + 1}. sävel: ${ke(s)}, ${Ka(a.riff.spots[u])}` };
    const h = a.found[u], v = !a.complete && u === a.index, p = v && a.nextHint;
    return {
      cls: `${h ? "found" : "pending"}${v ? " current" : ""}${d ? " model" : ""}${p ? " memory" : ""}`,
      mark: h ? "found" : "pending",
      content: h ? ke(s) : d ? "♪" : p ? ke(s) : v ? "?" : "",
      symbol: h ? "✓" : void 0,
      label: `${u + 1}. sävel: ${h ? `${ke(s)}, tunnistettu oikeassa kohdassa` : p ? `vihje ${ke(s)}` : "ei vielä soitettu"}${v ? ", vuorossa" : ""}`
    };
  });
}
const jm = (a) => a.modelPlaying ? "Pysäytä malli" : "Kuuntele malli";
function Em({ s: a, m: i, practice: s, headingRef: u }) {
  const d = a.riff.midi.length, h = i.status === "on", v = /* @__PURE__ */ c.jsx(xf, { slots: Sm(a, h), label: a.step === "recall" && h ? `Kokeile muistista: tunnistettu ${a.index}/${d} säveltä` : `Riffissä on ${d} säveltä` }), p = (x) => /* @__PURE__ */ c.jsx("button", { type: "button", className: x ? "primary" : "", onClick: () => s.listen(), "aria-pressed": a.modelPlaying, "data-testid": "listen", children: jm(a) }), k = a.modelError && /* @__PURE__ */ c.jsx("p", { className: "riff-feedback bad", role: "status", children: a.modelError });
  return a.step === "listen" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-listen", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "1. Kuuntele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Kuuntele malliriffi rauhassa niin monta kertaa kuin haluat. Montako säveltä siinä on? Nouseeko vai laskeeko melodia? Toistuuko jokin sävel?" }),
    v,
    k,
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      p(!0),
      /* @__PURE__ */ c.jsxs("button", { type: "button", onClick: () => s.setStep("learn"), children: [
        "Seuraavaksi: Opettele ",
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : a.step === "learn" ? /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-learn", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "2. Opettele" }),
    /* @__PURE__ */ c.jsx("p", { children: "Näin riffin voi soittaa. Soita sitä omaan tahtiin – tässä vaiheessa mitään ei arvioida." }),
    v,
    /* @__PURE__ */ c.jsx("ol", { className: "riff-notes", "data-testid": "learn-notes", children: a.riff.midi.map((x, N) => /* @__PURE__ */ c.jsxs("li", { children: [
      /* @__PURE__ */ c.jsx("strong", { children: ke(x) }),
      " – ",
      Ka(a.riff.spots[N])
    ] }, N)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-tip", children: a.riff.tip }),
    h && /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofoni näyttää kuulemansa sävelen ja sen paikan otelaudalla, jos sävel kuuluu riffiin. Se ei tunnista kieltä – sama sävel löytyy usein muualtakin." }),
    k,
    /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      p(!1),
      /* @__PURE__ */ c.jsxs("button", { type: "button", className: "primary", onClick: () => s.setStep("recall"), children: [
        "Seuraavaksi: Kokeile muistista ",
        /* @__PURE__ */ c.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : /* @__PURE__ */ c.jsxs("section", { className: "riff-step", "data-testid": "step-recall", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ c.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "3. Kokeile muistista" }),
    /* @__PURE__ */ c.jsx("p", { children: "Sävelet ja otelautapaikat ovat piilossa. Soita riffi kuulemasi perusteella. Ei aikarajaa eikä virhepisteitä." }),
    v,
    h && /* @__PURE__ */ c.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
      "Tunnistettu ",
      a.index,
      "/",
      d
    ] }),
    h ? /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni kertoo, mitkä sävelet se tunnisti oikeassa järjestyksessä. Väärä sävel ei ole virhe: kohta vain odottaa oikeaa säveltä." }) : /* @__PURE__ */ c.jsx("p", { className: "riff-help", "data-testid": "recall-mode", children: "Mikrofoni ei ole käytössä, joten soittoa ei arvioida automaattisesti. Soita riffi ja vertaa sitä malliin kuuntelemalla – tai ota mikrofoni käyttöön yläpuolelta." }),
    a.feedback && /* @__PURE__ */ c.jsx("p", { className: `riff-feedback ${a.feedback.tone}`, role: "status", "data-testid": "feedback", children: a.feedback.text }),
    k,
    h ? /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      p(!1),
      !a.complete && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.showNextHint(), disabled: a.nextHint, children: "Näytä seuraava sävel" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => s.restartRecall(), className: a.complete ? "primary" : "", children: a.complete ? "Soita uudelleen" : "Aloita alusta" })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "riff-actions", children: [
      p(!1),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": a.revealed, onClick: () => s.toggleReveal(), children: a.revealed ? "Piilota sävelet" : "Näytä sävelet tarkistukseen" })
    ] })
  ] });
}
function Jc(a, i) {
  const s = te.useRef(a);
  te.useEffect(() => {
    s.current !== a && i.current?.focus(), s.current = a;
  }, [a, i]);
}
function Mf(a, i) {
  const s = i in a.progress.marked, u = a.progress.heard[i] ?? 0;
  return { marked: s, heard: u, text: [s ? "harjoiteltu (itse kuitattu)" : "", u ? `mikrofoni kuuli kokonaan ${u} ${u === 1 ? "kerran" : "kertaa"}` : ""].filter(Boolean).join(" · ") };
}
function Nm({ s: a, m: i, practice: s, titleRef: u }) {
  const d = a.progress.last && df(a.progress.last.riff), h = Wt.filter((p) => p.id in a.progress.marked).length, v = s.legacyMicPasses();
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx(Mr, { mode: "harjoitus" }),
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
      Pf[a.progress.last.step],
      ")"
    ] }) }),
    /* @__PURE__ */ c.jsx(Tf, { m: i, practice: s }),
    /* @__PURE__ */ c.jsx("h2", { children: "Harjoitukset" }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "practice-summary", children: [
      "Harjoiteltu ",
      h,
      "/",
      Wt.length,
      " riffiä. Kaikki harjoitukset ovat auki: järjestystä ei tarvitse noudattaa."
    ] }),
    De.map((p) => {
      const k = p.riffs.filter((x) => x.id in a.progress.marked).length;
      return /* @__PURE__ */ c.jsxs("section", { className: "riff-set", "aria-labelledby": `riff-set-${p.number}`, children: [
        /* @__PURE__ */ c.jsxs("h3", { id: `riff-set-${p.number}`, children: [
          p.name,
          " – ",
          p.title,
          " ",
          /* @__PURE__ */ c.jsxs("span", { className: "riff-set-count", children: [
            "Harjoiteltu ",
            k,
            "/",
            p.riffs.length
          ] })
        ] }),
        /* @__PURE__ */ c.jsx("ol", { className: "riff-set-list", children: p.riffs.map((x, N) => {
          const S = Mf(a, x.id);
          return /* @__PURE__ */ c.jsx("li", { children: /* @__PURE__ */ c.jsxs("button", { type: "button", className: `riff-set-item${S.marked ? " marked" : ""}`, onClick: () => s.openRiff(x.id), children: [
            /* @__PURE__ */ c.jsx("span", { className: "riff-set-mark", "aria-hidden": "true", children: S.marked ? "✓" : N + 1 }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              /* @__PURE__ */ c.jsx("strong", { children: x.title }),
              S.text && /* @__PURE__ */ c.jsx("small", { children: S.text })
            ] })
          ] }) }, x.id);
        }) })
      ] }, p.number);
    }),
    v > 0 && /* @__PURE__ */ c.jsxs("p", { className: "riff-help", "data-testid": "legacy-mic", children: [
      "Aiemman version mikrofonipelin tulokset ovat tallessa (",
      v,
      " läpäistyä riffiä). Niitä ei lasketa tämän harjoituksen kuittauksiksi."
    ] }),
    /* @__PURE__ */ c.jsxs("p", { className: "riff-help", children: [
      "Haluatko pelata ilman kitaraa? ",
      /* @__PURE__ */ c.jsx("a", { href: Bs("peli"), children: "Riffikaiku-peli – virtuaalikitara" }),
      "."
    ] })
  ] });
}
function _m({ s: a, m: i, practice: s, titleRef: u, stepRef: d }) {
  const [h, v] = te.useState(null), p = te.useRef();
  te.useEffect(() => () => clearTimeout(p.current), []), te.useEffect(() => {
    v(null);
  }, [a.step, a.riff.id]);
  const k = Wt.findIndex((P) => P.id === a.riff.id), x = Mf(a, a.riff.id), N = i.status === "on" && i.muted === null && !i.calibrating && i.heard?.status === "pitch" ? i.heard.midi : void 0, S = a.step !== "recall";
  function T(P) {
    s.tap(P.midi) && (clearTimeout(p.current), v((K) => ({ p: P, n: (K?.n ?? 0) + 1 })), p.current = setTimeout(() => v(null), 600));
  }
  const M = i.status === "on", I = a.step === "learn" || a.step === "recall" && !M && a.revealed ? Ua(a.riff, a.playing) : a.step === "recall" && M ? Ua(a.riff, a.playing, (P) => a.complete || a.found[P] || a.nextHint && P === a.index, (P) => a.found[P] || a.complete ? String(P + 1) : "?") : [], C = N !== void 0 && a.step === "learn" ? a.riff.spots[a.riff.midi.indexOf(N)] : void 0;
  return C && I.push({ ...C, midi: N, kind: "playing", label: ke(N) }), h && S && I.push({ ...h.p, kind: "playing", label: ke(h.p.midi) }), /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs("header", { className: "riff-round-heading", children: [
      /* @__PURE__ */ c.jsx(Mr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsxs("h1", { id: "riff-title", ref: u, tabIndex: -1, "data-testid": "level-heading", children: [
        a.level.name,
        " · Riffi ",
        a.riffNumber,
        "/",
        a.level.riffs.length
      ] }),
      /* @__PURE__ */ c.jsxs("p", { className: "riff-name", children: [
        a.riff.title,
        x.marked && /* @__PURE__ */ c.jsx("span", { className: "riff-marked-badge", children: " · ✓ harjoiteltu" })
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(xm, { s: a, practice: s }),
    /* @__PURE__ */ c.jsx(Tf, { m: i, practice: s }),
    /* @__PURE__ */ c.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ c.jsx(Em, { s: a, m: i, practice: s, headingRef: d }),
      a.step === "learn" && i.status === "on" && /* @__PURE__ */ c.jsxs("p", { className: "riff-heard", "data-testid": "learn-heard", children: [
        "Kuulen nyt: ",
        /* @__PURE__ */ c.jsx("strong", { children: N !== void 0 ? ke(N) : "–" }),
        N !== void 0 && !a.riff.midi.includes(N) ? " (ei kuulu tähän riffiin)" : ""
      ] }),
      /* @__PURE__ */ c.jsx(
        Sf,
        {
          focus: a.level.strings,
          marks: I,
          disabled: !S || a.modelPlaying,
          onAnswer: T,
          caption: S ? "Otelauta: painamalla kuulet sävelen (ei arvioida)" : "Otelauta: soita oikealla kitaralla – mikrofoni kuulee vain sävelkorkeuden, ei kieltä"
        }
      ),
      /* @__PURE__ */ c.jsxs("div", { className: "riff-actions riff-practice-footer", children: [
        /* @__PURE__ */ c.jsx("button", { type: "button", "aria-pressed": x.marked, onClick: () => s.toggleMarked(), "data-testid": "mark-practiced", className: x.marked ? "marked" : "", children: x.marked ? "✓ Harjoiteltu – poista kuittaus" : "Kuittaa harjoitelluksi" }),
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
function Tm({ practice: a }) {
  const i = te.useSyncExternalStore(a.subscribe, a.getState), s = te.useSyncExternalStore(a.mic.subscribe, a.mic.getState), u = te.useRef(null), d = te.useRef(null), h = te.useRef(null);
  return Jc(i.panel ? "panel" : `${i.view}:${i.riff.id}`, i.panel ? h : u), Jc(i.step, d), te.useEffect(() => {
    const v = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, p = () => a.dispose(), k = () => {
      a.mic.refreshDevices();
    };
    return document.addEventListener("visibilitychange", v), window.addEventListener("pagehide", p), navigator.mediaDevices?.addEventListener?.("devicechange", k), () => {
      document.removeEventListener("visibilitychange", v), window.removeEventListener("pagehide", p), navigator.mediaDevices?.removeEventListener?.("devicechange", k);
    };
  }, [a]), /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-mode": "harjoitus", "data-view": i.panel ? "panel" : i.view, "aria-labelledby": i.panel ? void 0 : "riff-title", "aria-label": i.panel ? "Riffiharjoitus – oikea kitara" : void 0, children: [
    /* @__PURE__ */ c.jsx(xi, { mode: "harjoitus" }),
    i.panel ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(Mr, { mode: "harjoitus" }),
      /* @__PURE__ */ c.jsx(wm, { m: s, mic: a.mic, practice: a, panel: i.panel, headingRef: h })
    ] }) : i.view === "home" ? /* @__PURE__ */ c.jsx(Nm, { s: i, m: s, practice: a, titleRef: u }) : /* @__PURE__ */ c.jsx(_m, { s: i, m: s, practice: a, titleRef: u, stepRef: d })
  ] });
}
function Pm({ store: a }) {
  const i = Tp(a), s = te.useSyncExternalStore(a.subscribePractice, a.getPractice), u = Wt.filter((h) => h.id in s.marked).length, d = {
    harjoitus: u ? `Harjoiteltu ${u}/${Wt.length} riffiä (itse kuitattu)` : "Mikrofoni on vapaaehtoinen: harjoitella voi myös ilman sitä.",
    peli: i.started ? `Läpäisty ${i.passed}/${i.total} riffiä · tähdet ${i.stars}/${i.total}` : "Aloita lyhyellä kahden sävelen opastuksella."
  };
  return /* @__PURE__ */ c.jsxs("section", { className: "riff-game", "data-view": "start", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ c.jsx(xi, { mode: null }),
    /* @__PURE__ */ c.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ c.jsx("h1", { id: "riff-title", tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ c.jsx("p", { children: "Lyhyitä, neljän sävelen kitarariffejä kuunneltavaksi ja soitettavaksi. Valitse, harjoitteletko omalla kitaralla vai pelaatko virtuaalikitaralla." })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "learning-grid riff-modes", children: ["harjoitus", "peli"].map((h, v) => /* @__PURE__ */ c.jsxs("a", { className: `learning-card riff-mode-card ${h}`, href: Bs(h), "data-testid": `mode-${h}`, children: [
      /* @__PURE__ */ c.jsx("span", { className: "learning-number", "aria-hidden": "true", children: String(v + 1).padStart(2, "0") }),
      /* @__PURE__ */ c.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ c.jsx("strong", { children: _r[h].card }),
        /* @__PURE__ */ c.jsx("span", { children: _r[h].description }),
        /* @__PURE__ */ c.jsx("span", { className: "riff-card-progress", children: d[h] }),
        /* @__PURE__ */ c.jsx("small", { children: _r[h].action })
      ] }),
      /* @__PURE__ */ c.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, h)) }),
    /* @__PURE__ */ c.jsx("p", { className: "riff-help", children: "Mikrofonin lupaa kysytään vasta, kun otat sen käyttöön harjoituksessa. Ääntä ei tallenneta eikä lähetetä mihinkään. Pelin ja harjoituksen edistyminen tallennetaan erikseen tämän selaimen tietokantaan ja LocalStorage-kopioksi. Pelin asetuksiin voi kuulua valitun äänitulon selaintunniste. Sivustotietojen tyhjentäminen poistaa molemmat tallenteet." })
  ] });
}
const Yn = "musiikin-kartta:riffikaiku:v1", fn = "musiikin-kartta:riffikaiku:harjoitus:v1", Mm = ["mic", "board"], Cm = ["listen", "learn", "recall"], Cf = "kotitreenit", Rf = () => ({
  version: 1,
  structure: Cf,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] },
  practice: { marked: {}, heard: {}, last: null }
}), dn = (a) => typeof a == "number" && Number.isFinite(a) && a >= 0, Lf = (a) => a === "mic" || a === "board", Ha = (a) => Number.isInteger(a) && De.some((i) => i.number === a), Rm = (a) => {
  const i = a;
  return !!i && typeof i == "object" && dn(i.done) && dn(i.solo) && dn(i.lastAt) && i.solo <= i.done && (i.passed === void 0 || dn(i.passed) && i.passed <= i.done && i.solo <= i.passed) && (i.best === void 0 || dn(i.best));
}, ki = (a) => Wt.some((i) => i.id === a), vi = (a) => a && typeof a == "object" && !Array.isArray(a) ? a : null;
function Gn(a) {
  try {
    return vi(JSON.parse(a ?? "null"));
  } catch {
    return null;
  }
}
function Af(a) {
  const i = { marked: {}, heard: {}, last: null }, s = a;
  if (!s || typeof s != "object") return i;
  for (const d of ["marked", "heard"]) {
    const h = s[d];
    if (h && typeof h == "object")
      for (const [v, p] of Object.entries(h)) ki(v) && dn(p) && (i[d][v] = p);
  }
  const u = s.last;
  return u && typeof u == "object" && typeof u.riff == "string" && ki(u.riff) && Cm.includes(u.step) && (i.last = { riff: u.riff, step: u.step }), i;
}
const Lm = (a) => {
  const i = a;
  return !!i && typeof i == "object" && typeof i.riff == "string" && Lf(i.input) && typeof i.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((s) => dn(i[s])) && (i.passed === void 0 || typeof i.passed == "boolean") && (i.level === void 0 || Number.isInteger(i.level) && i.level > 0);
};
function Am(a) {
  const i = Rf();
  if (!a) return i;
  let s;
  try {
    s = JSON.parse(a);
  } catch {
    return i;
  }
  const u = s;
  if (!u || u.version !== 1) return i;
  i.tutorialDone = u.tutorialDone === !0, i.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (i.device = u.device.slice(0, 256)), Lf(u.input) && (i.input = u.input);
  const d = u.structure !== Cf;
  for (const h of Mm) {
    const v = u.stats?.[h];
    if (v && typeof v == "object")
      for (const [x, N] of Object.entries(v)) Rm(N) && (i.stats[h][x] = { ...N });
    const p = u.run?.[h];
    if (d) {
      p && p.level === 1 && Array.isArray(p.passed) && (i.run[h] = { level: 1, passed: De[0].riffs.map((x) => x.id).filter((x) => p.passed.includes(x)) });
      continue;
    }
    if (p && Ha(p.level) && Array.isArray(p.passed)) {
      const x = De.find((N) => N.number === p.level).riffs.map((N) => N.id);
      i.run[h] = { level: p.level, passed: x.filter((N) => p.passed.includes(N)) };
    }
    const k = u.levels?.[h];
    Array.isArray(k) && (i.levels[h] = [...new Set(k.filter(Ha))].sort((x, N) => x - N));
  }
  return i.practice = Af(u.practice), Array.isArray(u.results) && (i.results = u.results.filter(Lm).slice(-300).map((h) => d && !h.legacy ? { ...h, legacy: !0 } : h)), i;
}
class Im {
  /** Synkroninen alustus palvelee myös selaintallennuksetonta peliä ja muistissa ajettavia harjoituksia. */
  constructor(i, s) {
    this.storage = i, this.locks = s, this.data = Rf(), this.data = this.read().data;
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
    let i = null;
    try {
      const s = await Wc(Yn, this.storage, this.locks);
      i = s.raw;
      const u = this.read(i);
      u.fields ? (this.pendingWrites || (this.data = u.data), this.gameWarning = s.mirrored ? "" : "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.") : this.warnGame();
    } catch {
      this.warnGame();
    }
    try {
      const s = await Wc(fn, this.storage, this.locks), u = this.practiceSnapshot(s.raw, i);
      if (!u.writable) {
        this.warnPractice();
        return;
      }
      this.separatedPractice = s.raw !== null && s.mirrored, this.showPractice(u.value), this.practiceWarning = s.mirrored ? "" : "Riffiharjoitus on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.", u.migrate ? await this.changePractice(() => !1, { migrationOnly: !0, game: i }) : this.separatedPractice && s.mirrored && await this.removeEmbeddedPractice();
    } catch {
      this.warnPractice();
    } finally {
      this.practiceListeners.forEach((s) => s());
    }
  }
  current() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(Yn);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(i = this.current()) {
    if (!this.storage) return { data: this.data, fields: null };
    try {
      const s = i === null ? {} : JSON.parse(i);
      if (s && typeof s == "object" && (i === null || s.version === 1))
        return { data: { ...Am(i), practice: this.data.practice }, fields: s };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(i, s) {
    const u = this.pendingWrites || this.memoryOnly ? null : this.read();
    u && (this.data = u.data);
    const d = i(this.data);
    if (d === void 0 && !this.ordered) return;
    if (!this.ordered || !this.storage) {
      const p = u?.fields && this.gameRaw(u.fields, this.data);
      let k = !1;
      if (p && this.storage)
        try {
          this.storage.setItem(Yn, p), k = !0;
        } catch {
          this.warnGame();
        }
      else (this.storage || this.ordered) && this.warnGame();
      return d !== void 0 && s?.(d, k), d;
    }
    const h = this.storage;
    this.pendingWrites++;
    let v = d;
    return this.gameQueue = this.gameQueue.then(async () => {
      try {
        const p = await Oa(Yn, h, (k, x, N) => {
          const S = this.read(k);
          if (!S.fields) throw new Error("Pelin tallenne on tuntematon.");
          const T = i(S.data);
          if (T !== void 0)
            return v = T, this.gameRaw(S.fields, S.data, x, N);
        }, this.locks);
        this.memoryOnly = !1, this.gameWarning = p.mirrored ? "" : "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.", this.pendingWrites === 1 && (this.data = this.read(p.raw).data), v !== void 0 && s?.(v, !0);
      } catch {
        this.warnGame(), v !== void 0 && s?.(v, !1);
      } finally {
        this.pendingWrites--, this.practiceListeners.forEach((p) => p());
      }
    }), d;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.gameWarning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tuloksia voi ladata erikseen.", this.practiceListeners.forEach((i) => i());
  }
  gameRaw(i, s, u, d) {
    const h = { ...s };
    delete h.practice;
    const v = { ...i, ...h };
    return Object.hasOwn(v, "practice") && (this.separatedPractice || !this.ordered && Gn(this.storage?.getItem(fn) ?? null)?.version === 1) && delete v.practice, JSON.stringify(Ia(v, u, d));
  }
  removeEmbeddedPractice() {
    const i = this.current(), s = Gn(i);
    if (s?.version !== 1 || !Object.hasOwn(s, "practice") || !this.storage) return;
    const u = (d, h, v) => {
      const p = Gn(d);
      if (!(p?.version !== 1 || !Object.hasOwn(p, "practice")))
        return delete p.practice, JSON.stringify(Ia(p, h, v));
    };
    if (!this.ordered) {
      try {
        if (Gn(this.storage.getItem(fn))?.version !== 1) return;
        const d = u(i);
        d !== void 0 && this.storage.setItem(Yn, d);
      } catch {
        this.warnGame();
      }
      return;
    }
    return Oa(Yn, this.storage, u, this.locks).then((d) => {
      d.mirrored || (this.gameWarning = "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.");
    }).catch(() => this.warnGame());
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
    Ha(s) && this.change((u) => (u.run[i] = { level: s, passed: [] }, !0));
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
      const { input: d } = i, h = i.passed === !0, v = u.stats[d], p = v[i.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, k = h && !i.hint, x = h && (p.passed ?? 0) === 0, N = k && p.solo === 0, S = p.best !== void 0 && i.wrong < p.best, T = p.best === void 0 ? i.wrong : Math.min(p.best, i.wrong);
      v[i.riff] = {
        ...p,
        done: p.done + 1,
        passed: (p.passed ?? 0) + (h ? 1 : 0),
        solo: p.solo + (k ? 1 : 0),
        lastAt: i.at,
        best: T
      }, u.results = [...u.results, { ...i, level: i.level ?? ff(i.riff)?.number }].slice(-300);
      let M = !1;
      const I = u.run[d], C = De.find((P) => P.number === I.level);
      return h && C.riffs.some((P) => P.id === i.riff) && !I.passed.includes(i.riff) && (I.passed = C.riffs.map((P) => P.id).filter((P) => P === i.riff || I.passed.includes(P)), I.passed.length === C.riffs.length && (M = !0, u.levels[d].includes(C.number) || (u.levels[d] = [...u.levels[d], C.number].sort((P, K) => P - K)))), { levelComplete: M, firstPass: x, firstStar: N, newBest: S };
    }, (u, d) => {
      !d && this.ordered && (this.unsavedGame.add(i), this.practiceListeners.forEach((h) => h())), s?.(u);
    });
  }
  practiceSnapshot(i = this.currentPractice(), s = this.current()) {
    if (!this.storage) return { value: this.practiceFields, migrate: !1, writable: !1 };
    try {
      if (i !== null) {
        const h = Gn(i);
        return h?.version !== 1 ? { value: {}, migrate: !1, writable: !1 } : { value: h, migrate: !1, writable: !0 };
      }
      const u = Gn(s), d = u?.version === 1 ? vi(u.practice) : null;
      return { value: d ?? {}, migrate: d !== null, writable: !0 };
    } catch {
      return { value: this.practiceFields, migrate: !1, writable: !1 };
    }
  }
  currentPractice() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(fn);
    } catch {
      return this.warnPractice(), null;
    }
  }
  warnPractice() {
    this.practiceInMemory = !0, this.practiceWarning = "Selain ei voinut tallentaa riffiharjoitusta. Tämän sivun muutoksia voi ladata erikseen.", this.practiceListeners.forEach((i) => i());
  }
  showPractice(i) {
    this.practiceFields = i, this.data.practice = Af(i), this.practiceListeners.forEach((s) => s());
  }
  getPractice = () => this.data.practice;
  subscribePractice = (i) => (this.practiceListeners.add(i), () => {
    this.practiceListeners.delete(i);
  });
  refreshPractice(i = !1) {
    if (this.ordered && this.storage && i) {
      this.recover();
      return;
    }
    if (i && this.storage) {
      try {
        if (this.storage.getItem(fn) !== null) return;
      } catch {
        this.warnPractice();
        return;
      }
      this.practiceWarning = "", this.practiceInMemory = !1, this.showPractice({});
      return;
    }
    this.practiceInMemory || this.showPractice(this.practiceSnapshot().value);
  }
  changePractice(i, { migrationOnly: s = !1, game: u, draft: d } = {}) {
    let h = !1;
    const v = (x, N, S) => {
      const T = this.practiceSnapshot(x, u);
      if (!T.writable) throw new Error("Riffiharjoituksen tallenne on tuntematon.");
      const M = { ...T.value }, I = i(M);
      if (!(!T.migrate && (s || !I)))
        return h = T.migrate, JSON.stringify(Ia({ marked: {}, heard: {}, last: null, ...M, version: 1 }, N, S));
    }, p = () => {
      const x = { ...this.practiceFields };
      i(x) && (d && this.unsavedPractice.push(d), this.showPractice(x)), this.warnPractice();
    };
    if (!this.ordered || !this.storage) {
      if (!this.storage) {
        p();
        return;
      }
      try {
        const x = v(this.currentPractice());
        x !== void 0 && (this.storage.setItem(fn, x), this.showPractice(Gn(x) ?? {})), h && this.removeEmbeddedPractice();
      } catch {
        p();
      }
      return;
    }
    const k = this.storage;
    return this.practiceQueue = this.practiceQueue.then(async () => {
      try {
        const x = await Oa(fn, k, v, this.locks);
        this.practiceInMemory = !1, this.practiceWarning = x.mirrored ? "" : "Riffiharjoitus on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.", this.separatedPractice = x.raw !== null && x.mirrored, this.showPractice(this.practiceSnapshot(x.raw, u).value), h && x.mirrored && await this.removeEmbeddedPractice();
      } catch {
        p();
      }
    }), this.practiceQueue;
  }
  // ---- oikean kitaran riffiharjoitus ----
  /** Itse kuitattu (true) tai kuittaus poistettu (false). */
  setMarked(i, s, u = Date.now()) {
    ki(i) && this.changePractice((d) => {
      const h = { ...vi(d.marked) };
      return (s ? dn(h[i]) : !Object.hasOwn(h, i)) ? !1 : (s ? h[i] = u : delete h[i], d.marked = h, !0);
    }, { draft: { kind: "mark", riff: i, markedAt: s ? u : null } });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(i) {
    ki(i) && this.changePractice((s) => {
      const u = vi(s.heard), d = u?.[i];
      return s.heard = { ...u, [i]: (dn(d) ? d : 0) + 1 }, !0;
    }, { draft: { kind: "heard", riff: i } });
  }
  setPracticeLast(i, s) {
    ki(i) && this.changePractice((u) => {
      const d = vi(u.last);
      return d?.riff === i && d.step === s ? !1 : (u.last = { ...d, riff: i, step: s }, !0);
    }, { draft: { kind: "last", riff: i, step: s } });
  }
}
function Zc() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
function Om({ store: a }) {
  const [i] = te.useState(() => new _p(new uf(), a));
  return te.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(nm, { game: i });
}
function Fm({ store: a }) {
  const [i] = te.useState(() => {
    const s = new uf();
    return new dm(s, new um(s, a), a);
  });
  return te.useEffect(() => (i.refreshProgress(), a.subscribePractice(i.refreshProgress)), [i, a]), te.useEffect(() => () => {
    i.dispose();
  }, [i]), /* @__PURE__ */ c.jsx(Tm, { practice: i });
}
function zm({ mode: a }) {
  const [i] = te.useState(() => new Im(Zc(), navigator.locks)), [s, u] = te.useState(!0);
  te.useEffect(() => {
    let p = !0;
    return i.initialize().then(() => {
      p && u(!1);
    }), () => {
      p = !1;
    };
  }, [i]), te.useEffect(() => {
    document.title = Kp(a);
  }, [a]), te.useEffect(() => {
    const p = Zc();
    if (!p) return;
    const k = (N) => {
      N.storageArea !== p || ![fn, Yn, null].includes(N.key) || i.refreshPractice(N.key === null || N.key === fn && N.newValue === null);
    }, x = (N) => {
      N.persisted && i.refreshPractice();
    };
    return window.addEventListener("storage", k), window.addEventListener("pageshow", x), () => {
      window.removeEventListener("storage", k), window.removeEventListener("pageshow", x);
    };
  }, [i]);
  const d = te.useSyncExternalStore(i.subscribePractice, i.getWarning), h = te.useSyncExternalStore(i.subscribePractice, i.getUnconfirmedCount);
  function v() {
    const p = new Blob([JSON.stringify({ type: "riffikaiku-vahvistamattomat", ...i.unconfirmed }, null, 2)], { type: "application/json" }), k = URL.createObjectURL(p), x = document.createElement("a");
    x.href = k, x.download = "riffikaiku-vahvistamattomat.json", x.click(), setTimeout(() => URL.revokeObjectURL(k), 1e3);
  }
  return s ? /* @__PURE__ */ c.jsx("p", { role: "status", children: "Tarkistetaan selaintallennus…" }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    d && /* @__PURE__ */ c.jsx("p", { role: "status", className: "riff-help", children: d }),
    h > 0 && /* @__PURE__ */ c.jsx("button", { type: "button", onClick: v, children: "Lataa vahvistamattomat riffitulokset" }),
    a === "harjoitus" ? /* @__PURE__ */ c.jsx(Fm, { store: i }) : a === "peli" ? /* @__PURE__ */ c.jsx(Om, { store: i }) : /* @__PURE__ */ c.jsx(Pm, { store: i })
  ] });
}
window.addEventListener("pagehide", () => hp());
const ef = document.getElementById("riffikaiku");
ef && zh.createRoot(ef).render(/* @__PURE__ */ c.jsx(te.StrictMode, { children: /* @__PURE__ */ c.jsx(zm, { mode: Wp(location.search) }) }));
//# sourceMappingURL=app.js.map
