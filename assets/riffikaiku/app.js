function Vh(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var Oa = { exports: {} }, vi = {}, $a = { exports: {} }, je = {};
var Hc;
function Hh() {
  if (Hc) return je;
  Hc = 1;
  var a = /* @__PURE__ */ Symbol.for("react.element"), r = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), m = /* @__PURE__ */ Symbol.for("react.context"), p = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), S = /* @__PURE__ */ Symbol.for("react.lazy"), w = Symbol.iterator;
  function _(j) {
    return j === null || typeof j != "object" ? null : (j = w && j[w] || j["@@iterator"], typeof j == "function" ? j : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, L = Object.assign, R = {};
  function P(j, C, ae) {
    this.props = j, this.context = C, this.refs = R, this.updater = ae || M;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(j, C) {
    if (typeof j != "object" && typeof j != "function" && j != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, j, C, "setState");
  }, P.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function D() {
  }
  D.prototype = P.prototype;
  function B(j, C, ae) {
    this.props = j, this.context = C, this.refs = R, this.updater = ae || M;
  }
  var V = B.prototype = new D();
  V.constructor = B, L(V, P.prototype), V.isPureReactComponent = !0;
  var Y = Array.isArray, fe = Object.prototype.hasOwnProperty, Ee = { current: null }, de = { key: !0, ref: !0, __self: !0, __source: !0 };
  function W(j, C, ae) {
    var ce, ge = {}, ye = null, Ne = null;
    if (C != null) for (ce in C.ref !== void 0 && (Ne = C.ref), C.key !== void 0 && (ye = "" + C.key), C) fe.call(C, ce) && !de.hasOwnProperty(ce) && (ge[ce] = C[ce]);
    var xe = arguments.length - 2;
    if (xe === 1) ge.children = ae;
    else if (1 < xe) {
      for (var Re = Array(xe), z = 0; z < xe; z++) Re[z] = arguments[z + 2];
      ge.children = Re;
    }
    if (j && j.defaultProps) for (ce in xe = j.defaultProps, xe) ge[ce] === void 0 && (ge[ce] = xe[ce]);
    return { $$typeof: a, type: j, key: ye, ref: Ne, props: ge, _owner: Ee.current };
  }
  function le(j, C) {
    return { $$typeof: a, type: j.type, key: C, ref: j.ref, props: j.props, _owner: j._owner };
  }
  function we(j) {
    return typeof j == "object" && j !== null && j.$$typeof === a;
  }
  function Pe(j) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(ae) {
      return C[ae];
    });
  }
  var Be = /\/+/g;
  function Fe(j, C) {
    return typeof j == "object" && j !== null && j.key != null ? Pe("" + j.key) : C.toString(36);
  }
  function Ae(j, C, ae, ce, ge) {
    var ye = typeof j;
    (ye === "undefined" || ye === "boolean") && (j = null);
    var Ne = !1;
    if (j === null) Ne = !0;
    else switch (ye) {
      case "string":
      case "number":
        Ne = !0;
        break;
      case "object":
        switch (j.$$typeof) {
          case a:
          case r:
            Ne = !0;
        }
    }
    if (Ne) return Ne = j, ge = ge(Ne), j = ce === "" ? "." + Fe(Ne, 0) : ce, Y(ge) ? (ae = "", j != null && (ae = j.replace(Be, "$&/") + "/"), Ae(ge, C, ae, "", function(z) {
      return z;
    })) : ge != null && (we(ge) && (ge = le(ge, ae + (!ge.key || Ne && Ne.key === ge.key ? "" : ("" + ge.key).replace(Be, "$&/") + "/") + j)), C.push(ge)), 1;
    if (Ne = 0, ce = ce === "" ? "." : ce + ":", Y(j)) for (var xe = 0; xe < j.length; xe++) {
      ye = j[xe];
      var Re = ce + Fe(ye, xe);
      Ne += Ae(ye, C, ae, Re, ge);
    }
    else if (Re = _(j), typeof Re == "function") for (j = Re.call(j), xe = 0; !(ye = j.next()).done; ) ye = ye.value, Re = ce + Fe(ye, xe++), Ne += Ae(ye, C, ae, Re, ge);
    else if (ye === "object") throw C = String(j), Error("Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead.");
    return Ne;
  }
  function be(j, C, ae) {
    if (j == null) return j;
    var ce = [], ge = 0;
    return Ae(j, ce, "", "", function(ye) {
      return C.call(ae, ye, ge++);
    }), ce;
  }
  function Ue(j) {
    if (j._status === -1) {
      var C = j._result;
      C = C(), C.then(function(ae) {
        (j._status === 0 || j._status === -1) && (j._status = 1, j._result = ae);
      }, function(ae) {
        (j._status === 0 || j._status === -1) && (j._status = 2, j._result = ae);
      }), j._status === -1 && (j._status = 0, j._result = C);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var Te = { current: null }, F = { transition: null }, Z = { ReactCurrentDispatcher: Te, ReactCurrentBatchConfig: F, ReactCurrentOwner: Ee };
  function U() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return je.Children = { map: be, forEach: function(j, C, ae) {
    be(j, function() {
      C.apply(this, arguments);
    }, ae);
  }, count: function(j) {
    var C = 0;
    return be(j, function() {
      C++;
    }), C;
  }, toArray: function(j) {
    return be(j, function(C) {
      return C;
    }) || [];
  }, only: function(j) {
    if (!we(j)) throw Error("React.Children.only expected to receive a single React element child.");
    return j;
  } }, je.Component = P, je.Fragment = s, je.Profiler = c, je.PureComponent = B, je.StrictMode = u, je.Suspense = g, je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Z, je.act = U, je.cloneElement = function(j, C, ae) {
    if (j == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + j + ".");
    var ce = L({}, j.props), ge = j.key, ye = j.ref, Ne = j._owner;
    if (C != null) {
      if (C.ref !== void 0 && (ye = C.ref, Ne = Ee.current), C.key !== void 0 && (ge = "" + C.key), j.type && j.type.defaultProps) var xe = j.type.defaultProps;
      for (Re in C) fe.call(C, Re) && !de.hasOwnProperty(Re) && (ce[Re] = C[Re] === void 0 && xe !== void 0 ? xe[Re] : C[Re]);
    }
    var Re = arguments.length - 2;
    if (Re === 1) ce.children = ae;
    else if (1 < Re) {
      xe = Array(Re);
      for (var z = 0; z < Re; z++) xe[z] = arguments[z + 2];
      ce.children = xe;
    }
    return { $$typeof: a, type: j.type, key: ge, ref: ye, props: ce, _owner: Ne };
  }, je.createContext = function(j) {
    return j = { $$typeof: m, _currentValue: j, _currentValue2: j, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, j.Provider = { $$typeof: d, _context: j }, j.Consumer = j;
  }, je.createElement = W, je.createFactory = function(j) {
    var C = W.bind(null, j);
    return C.type = j, C;
  }, je.createRef = function() {
    return { current: null };
  }, je.forwardRef = function(j) {
    return { $$typeof: p, render: j };
  }, je.isValidElement = we, je.lazy = function(j) {
    return { $$typeof: S, _payload: { _status: -1, _result: j }, _init: Ue };
  }, je.memo = function(j, C) {
    return { $$typeof: y, type: j, compare: C === void 0 ? null : C };
  }, je.startTransition = function(j) {
    var C = F.transition;
    F.transition = {};
    try {
      j();
    } finally {
      F.transition = C;
    }
  }, je.unstable_act = U, je.useCallback = function(j, C) {
    return Te.current.useCallback(j, C);
  }, je.useContext = function(j) {
    return Te.current.useContext(j);
  }, je.useDebugValue = function() {
  }, je.useDeferredValue = function(j) {
    return Te.current.useDeferredValue(j);
  }, je.useEffect = function(j, C) {
    return Te.current.useEffect(j, C);
  }, je.useId = function() {
    return Te.current.useId();
  }, je.useImperativeHandle = function(j, C, ae) {
    return Te.current.useImperativeHandle(j, C, ae);
  }, je.useInsertionEffect = function(j, C) {
    return Te.current.useInsertionEffect(j, C);
  }, je.useLayoutEffect = function(j, C) {
    return Te.current.useLayoutEffect(j, C);
  }, je.useMemo = function(j, C) {
    return Te.current.useMemo(j, C);
  }, je.useReducer = function(j, C, ae) {
    return Te.current.useReducer(j, C, ae);
  }, je.useRef = function(j) {
    return Te.current.useRef(j);
  }, je.useState = function(j) {
    return Te.current.useState(j);
  }, je.useSyncExternalStore = function(j, C, ae) {
    return Te.current.useSyncExternalStore(j, C, ae);
  }, je.useTransition = function() {
    return Te.current.useTransition();
  }, je.version = "18.3.1", je;
}
var bc;
function no() {
  return bc || (bc = 1, $a.exports = Hh()), $a.exports;
}
var Wc;
function bh() {
  if (Wc) return vi;
  Wc = 1;
  var a = no(), r = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(p, g, y) {
    var S, w = {}, _ = null, M = null;
    y !== void 0 && (_ = "" + y), g.key !== void 0 && (_ = "" + g.key), g.ref !== void 0 && (M = g.ref);
    for (S in g) u.call(g, S) && !d.hasOwnProperty(S) && (w[S] = g[S]);
    if (p && p.defaultProps) for (S in g = p.defaultProps, g) w[S] === void 0 && (w[S] = g[S]);
    return { $$typeof: r, type: p, key: _, ref: M, props: w, _owner: c.current };
  }
  return vi.Fragment = s, vi.jsx = m, vi.jsxs = m, vi;
}
var Kc;
function Wh() {
  return Kc || (Kc = 1, Oa.exports = bh()), Oa.exports;
}
var f = Wh(), te = no(), Is = {}, Fa = { exports: {} }, Et = {}, za = { exports: {} }, Da = {};
var Gc;
function Kh() {
  return Gc || (Gc = 1, (function(a) {
    function r(F, Z) {
      var U = F.length;
      F.push(Z);
      e: for (; 0 < U; ) {
        var j = U - 1 >>> 1, C = F[j];
        if (0 < c(C, Z)) F[j] = Z, F[U] = C, U = j;
        else break e;
      }
    }
    function s(F) {
      return F.length === 0 ? null : F[0];
    }
    function u(F) {
      if (F.length === 0) return null;
      var Z = F[0], U = F.pop();
      if (U !== Z) {
        F[0] = U;
        e: for (var j = 0, C = F.length, ae = C >>> 1; j < ae; ) {
          var ce = 2 * (j + 1) - 1, ge = F[ce], ye = ce + 1, Ne = F[ye];
          if (0 > c(ge, U)) ye < C && 0 > c(Ne, ge) ? (F[j] = Ne, F[ye] = U, j = ye) : (F[j] = ge, F[ce] = U, j = ce);
          else if (ye < C && 0 > c(Ne, U)) F[j] = Ne, F[ye] = U, j = ye;
          else break e;
        }
      }
      return Z;
    }
    function c(F, Z) {
      var U = F.sortIndex - Z.sortIndex;
      return U !== 0 ? U : F.id - Z.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      a.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, p = m.now();
      a.unstable_now = function() {
        return m.now() - p;
      };
    }
    var g = [], y = [], S = 1, w = null, _ = 3, M = !1, L = !1, R = !1, P = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, B = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function V(F) {
      for (var Z = s(y); Z !== null; ) {
        if (Z.callback === null) u(y);
        else if (Z.startTime <= F) u(y), Z.sortIndex = Z.expirationTime, r(g, Z);
        else break;
        Z = s(y);
      }
    }
    function Y(F) {
      if (R = !1, V(F), !L) if (s(g) !== null) L = !0, Ue(fe);
      else {
        var Z = s(y);
        Z !== null && Te(Y, Z.startTime - F);
      }
    }
    function fe(F, Z) {
      L = !1, R && (R = !1, D(W), W = -1), M = !0;
      var U = _;
      try {
        for (V(Z), w = s(g); w !== null && (!(w.expirationTime > Z) || F && !Pe()); ) {
          var j = w.callback;
          if (typeof j == "function") {
            w.callback = null, _ = w.priorityLevel;
            var C = j(w.expirationTime <= Z);
            Z = a.unstable_now(), typeof C == "function" ? w.callback = C : w === s(g) && u(g), V(Z);
          } else u(g);
          w = s(g);
        }
        if (w !== null) var ae = !0;
        else {
          var ce = s(y);
          ce !== null && Te(Y, ce.startTime - Z), ae = !1;
        }
        return ae;
      } finally {
        w = null, _ = U, M = !1;
      }
    }
    var Ee = !1, de = null, W = -1, le = 5, we = -1;
    function Pe() {
      return !(a.unstable_now() - we < le);
    }
    function Be() {
      if (de !== null) {
        var F = a.unstable_now();
        we = F;
        var Z = !0;
        try {
          Z = de(!0, F);
        } finally {
          Z ? Fe() : (Ee = !1, de = null);
        }
      } else Ee = !1;
    }
    var Fe;
    if (typeof B == "function") Fe = function() {
      B(Be);
    };
    else if (typeof MessageChannel < "u") {
      var Ae = new MessageChannel(), be = Ae.port2;
      Ae.port1.onmessage = Be, Fe = function() {
        be.postMessage(null);
      };
    } else Fe = function() {
      P(Be, 0);
    };
    function Ue(F) {
      de = F, Ee || (Ee = !0, Fe());
    }
    function Te(F, Z) {
      W = P(function() {
        F(a.unstable_now());
      }, Z);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, a.unstable_continueExecution = function() {
      L || M || (L = !0, Ue(fe));
    }, a.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : le = 0 < F ? Math.floor(1e3 / F) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, a.unstable_getFirstCallbackNode = function() {
      return s(g);
    }, a.unstable_next = function(F) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var Z = 3;
          break;
        default:
          Z = _;
      }
      var U = _;
      _ = Z;
      try {
        return F();
      } finally {
        _ = U;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function(F, Z) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var U = _;
      _ = F;
      try {
        return Z();
      } finally {
        _ = U;
      }
    }, a.unstable_scheduleCallback = function(F, Z, U) {
      var j = a.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? j + U : j) : U = j, F) {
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
      return C = U + C, F = { id: S++, callback: Z, priorityLevel: F, startTime: U, expirationTime: C, sortIndex: -1 }, U > j ? (F.sortIndex = U, r(y, F), s(g) === null && F === s(y) && (R ? (D(W), W = -1) : R = !0, Te(Y, U - j))) : (F.sortIndex = C, r(g, F), L || M || (L = !0, Ue(fe))), F;
    }, a.unstable_shouldYield = Pe, a.unstable_wrapCallback = function(F) {
      var Z = _;
      return function() {
        var U = _;
        _ = Z;
        try {
          return F.apply(this, arguments);
        } finally {
          _ = U;
        }
      };
    };
  })(Da)), Da;
}
var Qc;
function Gh() {
  return Qc || (Qc = 1, za.exports = Kh()), za.exports;
}
var qc;
function Qh() {
  if (qc) return Et;
  qc = 1;
  var a = no(), r = Gh();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function d(e, t) {
    m(e, t), m(e + "Capture", t);
  }
  function m(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var p = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, S = {}, w = {};
  function _(e) {
    return g.call(w, e) ? !0 : g.call(S, e) ? !1 : y.test(e) ? w[e] = !0 : (S[e] = !0, !1);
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
  function R(e, t, n, i, l, o, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = h;
  }
  var P = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    P[e] = new R(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    P[t] = new R(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    P[e] = new R(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    P[e] = new R(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    P[e] = new R(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    P[e] = new R(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    P[e] = new R(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    P[e] = new R(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    P[e] = new R(e, 5, !1, e.toLowerCase(), null, !1, !1);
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
    P[t] = new R(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, B);
    P[t] = new R(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, B);
    P[t] = new R(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    P[e] = new R(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), P.xlinkHref = new R("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    P[e] = new R(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function V(e, t, n, i) {
    var l = P.hasOwnProperty(t) ? P[t] : null;
    (l !== null ? l.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (L(t, n, l, i) && (n = null), i || l === null ? _(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, i = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var Y = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, fe = /* @__PURE__ */ Symbol.for("react.element"), Ee = /* @__PURE__ */ Symbol.for("react.portal"), de = /* @__PURE__ */ Symbol.for("react.fragment"), W = /* @__PURE__ */ Symbol.for("react.strict_mode"), le = /* @__PURE__ */ Symbol.for("react.profiler"), we = /* @__PURE__ */ Symbol.for("react.provider"), Pe = /* @__PURE__ */ Symbol.for("react.context"), Be = /* @__PURE__ */ Symbol.for("react.forward_ref"), Fe = /* @__PURE__ */ Symbol.for("react.suspense"), Ae = /* @__PURE__ */ Symbol.for("react.suspense_list"), be = /* @__PURE__ */ Symbol.for("react.memo"), Ue = /* @__PURE__ */ Symbol.for("react.lazy"), Te = /* @__PURE__ */ Symbol.for("react.offscreen"), F = Symbol.iterator;
  function Z(e) {
    return e === null || typeof e != "object" ? null : (e = F && e[F] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var U = Object.assign, j;
  function C(e) {
    if (j === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      j = t && t[1] || "";
    }
    return `
` + j + e;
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
                var k = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", e.displayName)), k;
              }
            while (1 <= h && 0 <= v);
          break;
        }
      }
    } finally {
      ae = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? C(e) : "";
  }
  function ge(e) {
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
      case W:
        return "StrictMode";
      case Fe:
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
      case be:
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
        return t === W ? "StrictMode" : "Mode";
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
  function Re(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function z(e) {
    var t = Re(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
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
  function ee(e) {
    e._valueTracker || (e._valueTracker = z(e));
  }
  function H(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = Re(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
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
    t = t.checked, t != null && V(e, "checked", t, !1);
  }
  function X(e, t) {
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
  function Ce(e, t, n, i) {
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
  function tn(e) {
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
  var nn = {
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
  Object.keys(nn).forEach(function(e) {
    Oe.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), nn[t] = nn[e];
    });
  });
  function $e(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || nn.hasOwnProperty(e) && nn[e] ? ("" + t).trim() : t + "px";
  }
  function ve(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, l = $e(n, t[n], i);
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
  var rn = null;
  function Rt(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Fn = null, Gt = null, Qt = null;
  function rr(e) {
    if (e = ti(e)) {
      if (typeof Fn != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = qi(t), Fn(e.stateNode, e.type, t));
    }
  }
  function lo(e) {
    Gt ? Qt ? Qt.push(e) : Qt = [e] : Gt = e;
  }
  function ao() {
    if (Gt) {
      var e = Gt, t = Qt;
      if (Qt = Gt = null, rr(e), t) for (e = 0; e < t.length; e++) rr(t[e]);
    }
  }
  function oo(e, t) {
    return e(t);
  }
  function uo() {
  }
  var Js = !1;
  function co(e, t, n) {
    if (Js) return e(t, n);
    Js = !0;
    try {
      return oo(e, t, n);
    } finally {
      Js = !1, (Gt !== null || Qt !== null) && (uo(), ao());
    }
  }
  function Ir(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = qi(n);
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
  if (p) try {
    var Or = {};
    Object.defineProperty(Or, "passive", { get: function() {
      Zs = !0;
    } }), window.addEventListener("test", Or, Or), window.removeEventListener("test", Or, Or);
  } catch {
    Zs = !1;
  }
  function Qf(e, t, n, i, l, o, h, v, k) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (I) {
      this.onError(I);
    }
  }
  var $r = !1, Ti = null, Pi = !1, el = null, qf = { onError: function(e) {
    $r = !0, Ti = e;
  } };
  function Yf(e, t, n, i, l, o, h, v, k) {
    $r = !1, Ti = null, Qf.apply(qf, arguments);
  }
  function Xf(e, t, n, i, l, o, h, v, k) {
    if (Yf.apply(this, arguments), $r) {
      if ($r) {
        var T = Ti;
        $r = !1, Ti = null;
      } else throw Error(s(198));
      Pi || (Pi = !0, el = T);
    }
  }
  function zn(e) {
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
  function fo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ho(e) {
    if (zn(e) !== e) throw Error(s(188));
  }
  function Jf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = zn(e), t === null) throw Error(s(188));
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
          if (o === n) return ho(l), e;
          if (o === i) return ho(l), t;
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
  function po(e) {
    return e = Jf(e), e !== null ? mo(e) : null;
  }
  function mo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = mo(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var vo = r.unstable_scheduleCallback, go = r.unstable_cancelCallback, Zf = r.unstable_shouldYield, ed = r.unstable_requestPaint, Je = r.unstable_now, td = r.unstable_getCurrentPriorityLevel, tl = r.unstable_ImmediatePriority, yo = r.unstable_UserBlockingPriority, Mi = r.unstable_NormalPriority, nd = r.unstable_LowPriority, ko = r.unstable_IdlePriority, Ri = null, qt = null;
  function rd(e) {
    if (qt && typeof qt.onCommitFiberRoot == "function") try {
      qt.onCommitFiberRoot(Ri, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ft = Math.clz32 ? Math.clz32 : ld, id = Math.log, sd = Math.LN2;
  function ld(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (id(e) / sd | 0) | 0;
  }
  var Ci = 64, Li = 4194304;
  function Fr(e) {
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
  function Ai(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, l = e.suspendedLanes, o = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var v = h & ~l;
      v !== 0 ? i = Fr(v) : (o &= h, o !== 0 && (i = Fr(o)));
    } else h = n & ~l, h !== 0 ? i = Fr(h) : o !== 0 && (i = Fr(o));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & l) === 0 && (l = i & -i, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - Ft(t), l = 1 << n, i |= e[n], t &= ~l;
    return i;
  }
  function ad(e, t) {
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
  function od(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var h = 31 - Ft(o), v = 1 << h, k = l[h];
      k === -1 ? ((v & n) === 0 || (v & i) !== 0) && (l[h] = ad(v, t)) : k <= t && (e.expiredLanes |= v), o &= ~v;
    }
  }
  function nl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function wo() {
    var e = Ci;
    return Ci <<= 1, (Ci & 4194240) === 0 && (Ci = 64), e;
  }
  function rl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function zr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ft(t), e[t] = n;
  }
  function ud(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Ft(n), o = 1 << l;
      t[l] = 0, i[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function il(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - Ft(n), l = 1 << i;
      l & t | e[i] & t && (e[i] |= t), n &= ~l;
    }
  }
  var ze = 0;
  function xo(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var So, sl, jo, Eo, No, ll = !1, Ii = [], vn = null, gn = null, yn = null, Dr = /* @__PURE__ */ new Map(), Br = /* @__PURE__ */ new Map(), kn = [], cd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function _o(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        vn = null;
        break;
      case "dragenter":
      case "dragleave":
        gn = null;
        break;
      case "mouseover":
      case "mouseout":
        yn = null;
        break;
      case "pointerover":
      case "pointerout":
        Dr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Br.delete(t.pointerId);
    }
  }
  function Ur(e, t, n, i, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: o, targetContainers: [l] }, t !== null && (t = ti(t), t !== null && sl(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function fd(e, t, n, i, l) {
    switch (t) {
      case "focusin":
        return vn = Ur(vn, e, t, n, i, l), !0;
      case "dragenter":
        return gn = Ur(gn, e, t, n, i, l), !0;
      case "mouseover":
        return yn = Ur(yn, e, t, n, i, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Dr.set(o, Ur(Dr.get(o) || null, e, t, n, i, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Br.set(o, Ur(Br.get(o) || null, e, t, n, i, l)), !0;
    }
    return !1;
  }
  function To(e) {
    var t = Dn(e.target);
    if (t !== null) {
      var n = zn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = fo(n), t !== null) {
            e.blockedOn = t, No(e.priority, function() {
              jo(n);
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
  function Oi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ol(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        rn = i, n.target.dispatchEvent(i), rn = null;
      } else return t = ti(n), t !== null && sl(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Po(e, t, n) {
    Oi(e) && n.delete(t);
  }
  function dd() {
    ll = !1, vn !== null && Oi(vn) && (vn = null), gn !== null && Oi(gn) && (gn = null), yn !== null && Oi(yn) && (yn = null), Dr.forEach(Po), Br.forEach(Po);
  }
  function Vr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ll || (ll = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, dd)));
  }
  function Hr(e) {
    function t(l) {
      return Vr(l, e);
    }
    if (0 < Ii.length) {
      Vr(Ii[0], e);
      for (var n = 1; n < Ii.length; n++) {
        var i = Ii[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (vn !== null && Vr(vn, e), gn !== null && Vr(gn, e), yn !== null && Vr(yn, e), Dr.forEach(t), Br.forEach(t), n = 0; n < kn.length; n++) i = kn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < kn.length && (n = kn[0], n.blockedOn === null); ) To(n), n.blockedOn === null && kn.shift();
  }
  var ir = Y.ReactCurrentBatchConfig, $i = !0;
  function hd(e, t, n, i) {
    var l = ze, o = ir.transition;
    ir.transition = null;
    try {
      ze = 1, al(e, t, n, i);
    } finally {
      ze = l, ir.transition = o;
    }
  }
  function pd(e, t, n, i) {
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
      if (l === null) Nl(e, t, i, Fi, n), _o(e, i);
      else if (fd(l, e, t, n, i)) i.stopPropagation();
      else if (_o(e, i), t & 4 && -1 < cd.indexOf(e)) {
        for (; l !== null; ) {
          var o = ti(l);
          if (o !== null && So(o), o = ol(e, t, n, i), o === null && Nl(e, t, i, Fi, n), o === l) break;
          l = o;
        }
        l !== null && i.stopPropagation();
      } else Nl(e, t, i, null, n);
    }
  }
  var Fi = null;
  function ol(e, t, n, i) {
    if (Fi = null, e = Rt(i), e = Dn(e), e !== null) if (t = zn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = fo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Fi = e, null;
  }
  function Mo(e) {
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
        switch (td()) {
          case tl:
            return 1;
          case yo:
            return 4;
          case Mi:
          case nd:
            return 16;
          case ko:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var wn = null, ul = null, zi = null;
  function Ro() {
    if (zi) return zi;
    var e, t = ul, n = t.length, i, l = "value" in wn ? wn.value : wn.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === l[o - i]; i++) ;
    return zi = l.slice(e, 1 < i ? 1 - i : void 0);
  }
  function Di(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Bi() {
    return !0;
  }
  function Co() {
    return !1;
  }
  function Nt(e) {
    function t(n, i, l, o, h) {
      this._reactName = n, this._targetInst = l, this.type = i, this.nativeEvent = o, this.target = h, this.currentTarget = null;
      for (var v in e) e.hasOwnProperty(v) && (n = e[v], this[v] = n ? n(o) : o[v]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Bi : Co, this.isPropagationStopped = Co, this;
    }
    return U(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Bi);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Bi);
    }, persist: function() {
    }, isPersistent: Bi }), t;
  }
  var sr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, cl = Nt(sr), br = U({}, sr, { view: 0, detail: 0 }), md = Nt(br), fl, dl, Wr, Ui = U({}, br, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: pl, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Wr && (Wr && e.type === "mousemove" ? (fl = e.screenX - Wr.screenX, dl = e.screenY - Wr.screenY) : dl = fl = 0, Wr = e), fl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : dl;
  } }), Lo = Nt(Ui), vd = U({}, Ui, { dataTransfer: 0 }), gd = Nt(vd), yd = U({}, br, { relatedTarget: 0 }), hl = Nt(yd), kd = U({}, sr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), wd = Nt(kd), xd = U({}, sr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Sd = Nt(xd), jd = U({}, sr, { data: 0 }), Ao = Nt(jd), Ed = {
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
  }, Nd = {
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
  }, _d = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Td(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = _d[e]) ? !!t[e] : !1;
  }
  function pl() {
    return Td;
  }
  var Pd = U({}, br, { key: function(e) {
    if (e.key) {
      var t = Ed[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Di(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Nd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: pl, charCode: function(e) {
    return e.type === "keypress" ? Di(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Md = Nt(Pd), Rd = U({}, Ui, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Io = Nt(Rd), Cd = U({}, br, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: pl }), Ld = Nt(Cd), Ad = U({}, sr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Id = Nt(Ad), Od = U({}, Ui, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $d = Nt(Od), Fd = [9, 13, 27, 32], ml = p && "CompositionEvent" in window, Kr = null;
  p && "documentMode" in document && (Kr = document.documentMode);
  var zd = p && "TextEvent" in window && !Kr, Oo = p && (!ml || Kr && 8 < Kr && 11 >= Kr), $o = " ", Fo = !1;
  function zo(e, t) {
    switch (e) {
      case "keyup":
        return Fd.indexOf(t.keyCode) !== -1;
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
  function Do(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var lr = !1;
  function Dd(e, t) {
    switch (e) {
      case "compositionend":
        return Do(t);
      case "keypress":
        return t.which !== 32 ? null : (Fo = !0, $o);
      case "textInput":
        return e = t.data, e === $o && Fo ? null : e;
      default:
        return null;
    }
  }
  function Bd(e, t) {
    if (lr) return e === "compositionend" || !ml && zo(e, t) ? (e = Ro(), zi = ul = wn = null, lr = !1, e) : null;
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
        return Oo && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ud = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Bo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ud[e.type] : t === "textarea";
  }
  function Uo(e, t, n, i) {
    lo(i), t = Ki(t, "onChange"), 0 < t.length && (n = new cl("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var Gr = null, Qr = null;
  function Vd(e) {
    su(e, 0);
  }
  function Vi(e) {
    var t = fr(e);
    if (H(t)) return e;
  }
  function Hd(e, t) {
    if (e === "change") return t;
  }
  var Vo = !1;
  if (p) {
    var vl;
    if (p) {
      var gl = "oninput" in document;
      if (!gl) {
        var Ho = document.createElement("div");
        Ho.setAttribute("oninput", "return;"), gl = typeof Ho.oninput == "function";
      }
      vl = gl;
    } else vl = !1;
    Vo = vl && (!document.documentMode || 9 < document.documentMode);
  }
  function bo() {
    Gr && (Gr.detachEvent("onpropertychange", Wo), Qr = Gr = null);
  }
  function Wo(e) {
    if (e.propertyName === "value" && Vi(Qr)) {
      var t = [];
      Uo(t, Qr, e, Rt(e)), co(Vd, t);
    }
  }
  function bd(e, t, n) {
    e === "focusin" ? (bo(), Gr = t, Qr = n, Gr.attachEvent("onpropertychange", Wo)) : e === "focusout" && bo();
  }
  function Wd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Vi(Qr);
  }
  function Kd(e, t) {
    if (e === "click") return Vi(t);
  }
  function Gd(e, t) {
    if (e === "input" || e === "change") return Vi(t);
  }
  function Qd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : Qd;
  function qr(e, t) {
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
  function Ko(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Go(e, t) {
    var n = Ko(e);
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
      n = Ko(n);
    }
  }
  function Qo(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Qo(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function qo() {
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
  function qd(e) {
    var t = qo(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Qo(n.ownerDocument.documentElement, n)) {
      if (i !== null && yl(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(i.start, l);
          i = i.end === void 0 ? o : Math.min(i.end, l), !e.extend && o > i && (l = i, i = o, o = l), l = Go(n, o);
          var h = Go(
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
  var Yd = p && "documentMode" in document && 11 >= document.documentMode, ar = null, kl = null, Yr = null, wl = !1;
  function Yo(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    wl || ar == null || ar !== ne(i) || (i = ar, "selectionStart" in i && yl(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), Yr && qr(Yr, i) || (Yr = i, i = Ki(kl, "onSelect"), 0 < i.length && (t = new cl("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = ar)));
  }
  function Hi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var or = { animationend: Hi("Animation", "AnimationEnd"), animationiteration: Hi("Animation", "AnimationIteration"), animationstart: Hi("Animation", "AnimationStart"), transitionend: Hi("Transition", "TransitionEnd") }, xl = {}, Xo = {};
  p && (Xo = document.createElement("div").style, "AnimationEvent" in window || (delete or.animationend.animation, delete or.animationiteration.animation, delete or.animationstart.animation), "TransitionEvent" in window || delete or.transitionend.transition);
  function bi(e) {
    if (xl[e]) return xl[e];
    if (!or[e]) return e;
    var t = or[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Xo) return xl[e] = t[n];
    return e;
  }
  var Jo = bi("animationend"), Zo = bi("animationiteration"), eu = bi("animationstart"), tu = bi("transitionend"), nu = /* @__PURE__ */ new Map(), ru = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function xn(e, t) {
    nu.set(e, t), d(t, [e]);
  }
  for (var Sl = 0; Sl < ru.length; Sl++) {
    var jl = ru[Sl], Xd = jl.toLowerCase(), Jd = jl[0].toUpperCase() + jl.slice(1);
    xn(Xd, "on" + Jd);
  }
  xn(Jo, "onAnimationEnd"), xn(Zo, "onAnimationIteration"), xn(eu, "onAnimationStart"), xn("dblclick", "onDoubleClick"), xn("focusin", "onFocus"), xn("focusout", "onBlur"), xn(tu, "onTransitionEnd"), m("onMouseEnter", ["mouseout", "mouseover"]), m("onMouseLeave", ["mouseout", "mouseover"]), m("onPointerEnter", ["pointerout", "pointerover"]), m("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Xr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Zd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xr));
  function iu(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, Xf(i, t, void 0, e), e.currentTarget = null;
  }
  function su(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], l = i.event;
      i = i.listeners;
      e: {
        var o = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var v = i[h], k = v.instance, T = v.currentTarget;
          if (v = v.listener, k !== o && l.isPropagationStopped()) break e;
          iu(l, v, T), o = k;
        }
        else for (h = 0; h < i.length; h++) {
          if (v = i[h], k = v.instance, T = v.currentTarget, v = v.listener, k !== o && l.isPropagationStopped()) break e;
          iu(l, v, T), o = k;
        }
      }
    }
    if (Pi) throw e = el, Pi = !1, el = null, e;
  }
  function We(e, t) {
    var n = t[Cl];
    n === void 0 && (n = t[Cl] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (lu(t, e, 2, !1), n.add(i));
  }
  function El(e, t, n) {
    var i = 0;
    t && (i |= 4), lu(n, e, i, t);
  }
  var Wi = "_reactListening" + Math.random().toString(36).slice(2);
  function Jr(e) {
    if (!e[Wi]) {
      e[Wi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Zd.has(n) || El(n, !1, e), El(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Wi] || (t[Wi] = !0, El("selectionchange", !1, t));
    }
  }
  function lu(e, t, n, i) {
    switch (Mo(t)) {
      case 1:
        var l = hd;
        break;
      case 4:
        l = pd;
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
          var k = h.tag;
          if ((k === 3 || k === 4) && (k = h.stateNode.containerInfo, k === l || k.nodeType === 8 && k.parentNode === l)) return;
          h = h.return;
        }
        for (; v !== null; ) {
          if (h = Dn(v), h === null) return;
          if (k = h.tag, k === 5 || k === 6) {
            i = o = h;
            continue e;
          }
          v = v.parentNode;
        }
      }
      i = i.return;
    }
    co(function() {
      var T = o, I = Rt(n), O = [];
      e: {
        var A = nu.get(e);
        if (A !== void 0) {
          var b = cl, G = e;
          switch (e) {
            case "keypress":
              if (Di(n) === 0) break e;
            case "keydown":
            case "keyup":
              b = Md;
              break;
            case "focusin":
              G = "focus", b = hl;
              break;
            case "focusout":
              G = "blur", b = hl;
              break;
            case "beforeblur":
            case "afterblur":
              b = hl;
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
              b = Lo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              b = gd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              b = Ld;
              break;
            case Jo:
            case Zo:
            case eu:
              b = wd;
              break;
            case tu:
              b = Id;
              break;
            case "scroll":
              b = md;
              break;
            case "wheel":
              b = $d;
              break;
            case "copy":
            case "cut":
            case "paste":
              b = Sd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              b = Io;
          }
          var Q = (t & 4) !== 0, Ze = !Q && e === "scroll", E = Q ? A !== null ? A + "Capture" : null : A;
          Q = [];
          for (var x = T, N; x !== null; ) {
            N = x;
            var $ = N.stateNode;
            if (N.tag === 5 && $ !== null && (N = $, E !== null && ($ = Ir(x, E), $ != null && Q.push(Zr(x, $, N)))), Ze) break;
            x = x.return;
          }
          0 < Q.length && (A = new b(A, G, null, n, I), O.push({ event: A, listeners: Q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (A = e === "mouseover" || e === "pointerover", b = e === "mouseout" || e === "pointerout", A && n !== rn && (G = n.relatedTarget || n.fromElement) && (Dn(G) || G[sn])) break e;
          if ((b || A) && (A = I.window === I ? I : (A = I.ownerDocument) ? A.defaultView || A.parentWindow : window, b ? (G = n.relatedTarget || n.toElement, b = T, G = G ? Dn(G) : null, G !== null && (Ze = zn(G), G !== Ze || G.tag !== 5 && G.tag !== 6) && (G = null)) : (b = null, G = T), b !== G)) {
            if (Q = Lo, $ = "onMouseLeave", E = "onMouseEnter", x = "mouse", (e === "pointerout" || e === "pointerover") && (Q = Io, $ = "onPointerLeave", E = "onPointerEnter", x = "pointer"), Ze = b == null ? A : fr(b), N = G == null ? A : fr(G), A = new Q($, x + "leave", b, n, I), A.target = Ze, A.relatedTarget = N, $ = null, Dn(I) === T && (Q = new Q(E, x + "enter", G, n, I), Q.target = N, Q.relatedTarget = Ze, $ = Q), Ze = $, b && G) t: {
              for (Q = b, E = G, x = 0, N = Q; N; N = ur(N)) x++;
              for (N = 0, $ = E; $; $ = ur($)) N++;
              for (; 0 < x - N; ) Q = ur(Q), x--;
              for (; 0 < N - x; ) E = ur(E), N--;
              for (; x--; ) {
                if (Q === E || E !== null && Q === E.alternate) break t;
                Q = ur(Q), E = ur(E);
              }
              Q = null;
            }
            else Q = null;
            b !== null && au(O, A, b, Q, !1), G !== null && Ze !== null && au(O, Ze, G, Q, !0);
          }
        }
        e: {
          if (A = T ? fr(T) : window, b = A.nodeName && A.nodeName.toLowerCase(), b === "select" || b === "input" && A.type === "file") var J = Hd;
          else if (Bo(A)) if (Vo) J = Gd;
          else {
            J = Wd;
            var re = bd;
          }
          else (b = A.nodeName) && b.toLowerCase() === "input" && (A.type === "checkbox" || A.type === "radio") && (J = Kd);
          if (J && (J = J(e, T))) {
            Uo(O, J, n, I);
            break e;
          }
          re && re(e, A, T), e === "focusout" && (re = A._wrapperState) && re.controlled && A.type === "number" && pe(A, "number", A.value);
        }
        switch (re = T ? fr(T) : window, e) {
          case "focusin":
            (Bo(re) || re.contentEditable === "true") && (ar = re, kl = T, Yr = null);
            break;
          case "focusout":
            Yr = kl = ar = null;
            break;
          case "mousedown":
            wl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            wl = !1, Yo(O, n, I);
            break;
          case "selectionchange":
            if (Yd) break;
          case "keydown":
          case "keyup":
            Yo(O, n, I);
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
        else lr ? zo(e, n) && (oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (oe = "onCompositionStart");
        oe && (Oo && n.locale !== "ko" && (lr || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && lr && (ie = Ro()) : (wn = I, ul = "value" in wn ? wn.value : wn.textContent, lr = !0)), re = Ki(T, oe), 0 < re.length && (oe = new Ao(oe, e, null, n, I), O.push({ event: oe, listeners: re }), ie ? oe.data = ie : (ie = Do(n), ie !== null && (oe.data = ie)))), (ie = zd ? Dd(e, n) : Bd(e, n)) && (T = Ki(T, "onBeforeInput"), 0 < T.length && (I = new Ao("onBeforeInput", "beforeinput", null, n, I), O.push({ event: I, listeners: T }), I.data = ie));
      }
      su(O, t);
    });
  }
  function Zr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ki(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Ir(e, n), o != null && i.unshift(Zr(e, o, l)), o = Ir(e, t), o != null && i.push(Zr(e, o, l))), e = e.return;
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
  function au(e, t, n, i, l) {
    for (var o = t._reactName, h = []; n !== null && n !== i; ) {
      var v = n, k = v.alternate, T = v.stateNode;
      if (k !== null && k === i) break;
      v.tag === 5 && T !== null && (v = T, l ? (k = Ir(n, o), k != null && h.unshift(Zr(n, k, v))) : l || (k = Ir(n, o), k != null && h.push(Zr(n, k, v)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var eh = /\r\n?/g, th = /\u0000|\uFFFD/g;
  function ou(e) {
    return (typeof e == "string" ? e : "" + e).replace(eh, `
`).replace(th, "");
  }
  function Gi(e, t, n) {
    if (t = ou(t), ou(e) !== t && n) throw Error(s(425));
  }
  function Qi() {
  }
  var _l = null, Tl = null;
  function Pl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ml = typeof setTimeout == "function" ? setTimeout : void 0, nh = typeof clearTimeout == "function" ? clearTimeout : void 0, uu = typeof Promise == "function" ? Promise : void 0, rh = typeof queueMicrotask == "function" ? queueMicrotask : typeof uu < "u" ? function(e) {
    return uu.resolve(null).then(e).catch(ih);
  } : Ml;
  function ih(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Rl(e, t) {
    var n = t, i = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (i === 0) {
          e.removeChild(l), Hr(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = l;
    } while (n);
    Hr(t);
  }
  function Sn(e) {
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
  function cu(e) {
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
  var cr = Math.random().toString(36).slice(2), Yt = "__reactFiber$" + cr, ei = "__reactProps$" + cr, sn = "__reactContainer$" + cr, Cl = "__reactEvents$" + cr, sh = "__reactListeners$" + cr, lh = "__reactHandles$" + cr;
  function Dn(e) {
    var t = e[Yt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[sn] || n[Yt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = cu(e); e !== null; ) {
          if (n = e[Yt]) return n;
          e = cu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ti(e) {
    return e = e[Yt] || e[sn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function fr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function qi(e) {
    return e[ei] || null;
  }
  var Ll = [], dr = -1;
  function jn(e) {
    return { current: e };
  }
  function Ke(e) {
    0 > dr || (e.current = Ll[dr], Ll[dr] = null, dr--);
  }
  function He(e, t) {
    dr++, Ll[dr] = e.current, e.current = t;
  }
  var En = {}, dt = jn(En), kt = jn(!1), Bn = En;
  function hr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return En;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function wt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Yi() {
    Ke(kt), Ke(dt);
  }
  function fu(e, t, n) {
    if (dt.current !== En) throw Error(s(168));
    He(dt, t), He(kt, n);
  }
  function du(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var l in i) if (!(l in t)) throw Error(s(108, Ne(e) || "Unknown", l));
    return U({}, n, i);
  }
  function Xi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || En, Bn = dt.current, He(dt, e), He(kt, kt.current), !0;
  }
  function hu(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(s(169));
    n ? (e = du(e, t, Bn), i.__reactInternalMemoizedMergedChildContext = e, Ke(kt), Ke(dt), He(dt, e)) : Ke(kt), He(kt, n);
  }
  var ln = null, Ji = !1, Al = !1;
  function pu(e) {
    ln === null ? ln = [e] : ln.push(e);
  }
  function ah(e) {
    Ji = !0, pu(e);
  }
  function Nn() {
    if (!Al && ln !== null) {
      Al = !0;
      var e = 0, t = ze;
      try {
        var n = ln;
        for (ze = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        ln = null, Ji = !1;
      } catch (l) {
        throw ln !== null && (ln = ln.slice(e + 1)), vo(tl, Nn), l;
      } finally {
        ze = t, Al = !1;
      }
    }
    return null;
  }
  var pr = [], mr = 0, Zi = null, es = 0, Ct = [], Lt = 0, Un = null, an = 1, on = "";
  function Vn(e, t) {
    pr[mr++] = es, pr[mr++] = Zi, Zi = e, es = t;
  }
  function mu(e, t, n) {
    Ct[Lt++] = an, Ct[Lt++] = on, Ct[Lt++] = Un, Un = e;
    var i = an;
    e = on;
    var l = 32 - Ft(i) - 1;
    i &= ~(1 << l), n += 1;
    var o = 32 - Ft(t) + l;
    if (30 < o) {
      var h = l - l % 5;
      o = (i & (1 << h) - 1).toString(32), i >>= h, l -= h, an = 1 << 32 - Ft(t) + l | n << l | i, on = o + e;
    } else an = 1 << o | n << l | i, on = e;
  }
  function Il(e) {
    e.return !== null && (Vn(e, 1), mu(e, 1, 0));
  }
  function Ol(e) {
    for (; e === Zi; ) Zi = pr[--mr], pr[mr] = null, es = pr[--mr], pr[mr] = null;
    for (; e === Un; ) Un = Ct[--Lt], Ct[Lt] = null, on = Ct[--Lt], Ct[Lt] = null, an = Ct[--Lt], Ct[Lt] = null;
  }
  var _t = null, Tt = null, Ge = !1, Dt = null;
  function vu(e, t) {
    var n = $t(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function gu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = Sn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, _t = e, Tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Un !== null ? { id: an, overflow: on } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = $t(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, _t = e, Tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function $l(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Fl(e) {
    if (Ge) {
      var t = Tt;
      if (t) {
        var n = t;
        if (!gu(e, t)) {
          if ($l(e)) throw Error(s(418));
          t = Sn(n.nextSibling);
          var i = _t;
          t && gu(e, t) ? vu(i, n) : (e.flags = e.flags & -4097 | 2, Ge = !1, _t = e);
        }
      } else {
        if ($l(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Ge = !1, _t = e;
      }
    }
  }
  function yu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    _t = e;
  }
  function ts(e) {
    if (e !== _t) return !1;
    if (!Ge) return yu(e), Ge = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Pl(e.type, e.memoizedProps)), t && (t = Tt)) {
      if ($l(e)) throw ku(), Error(s(418));
      for (; t; ) vu(e, t), t = Sn(t.nextSibling);
    }
    if (yu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Tt = Sn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Tt = null;
      }
    } else Tt = _t ? Sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ku() {
    for (var e = Tt; e; ) e = Sn(e.nextSibling);
  }
  function vr() {
    Tt = _t = null, Ge = !1;
  }
  function zl(e) {
    Dt === null ? Dt = [e] : Dt.push(e);
  }
  var oh = Y.ReactCurrentBatchConfig;
  function ni(e, t, n) {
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
  function ns(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function wu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function xu(e) {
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
      return E = An(E, x), E.index = 0, E.sibling = null, E;
    }
    function o(E, x, N) {
      return E.index = N, e ? (N = E.alternate, N !== null ? (N = N.index, N < x ? (E.flags |= 2, x) : N) : (E.flags |= 2, x)) : (E.flags |= 1048576, x);
    }
    function h(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function v(E, x, N, $) {
      return x === null || x.tag !== 6 ? (x = Ma(N, E.mode, $), x.return = E, x) : (x = l(x, N), x.return = E, x);
    }
    function k(E, x, N, $) {
      var J = N.type;
      return J === de ? I(E, x, N.props.children, $, N.key) : x !== null && (x.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Ue && wu(J) === x.type) ? ($ = l(x, N.props), $.ref = ni(E, x, N), $.return = E, $) : ($ = _s(N.type, N.key, N.props, null, E.mode, $), $.ref = ni(E, x, N), $.return = E, $);
    }
    function T(E, x, N, $) {
      return x === null || x.tag !== 4 || x.stateNode.containerInfo !== N.containerInfo || x.stateNode.implementation !== N.implementation ? (x = Ra(N, E.mode, $), x.return = E, x) : (x = l(x, N.children || []), x.return = E, x);
    }
    function I(E, x, N, $, J) {
      return x === null || x.tag !== 7 ? (x = Yn(N, E.mode, $, J), x.return = E, x) : (x = l(x, N), x.return = E, x);
    }
    function O(E, x, N) {
      if (typeof x == "string" && x !== "" || typeof x == "number") return x = Ma("" + x, E.mode, N), x.return = E, x;
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case fe:
            return N = _s(x.type, x.key, x.props, null, E.mode, N), N.ref = ni(E, null, x), N.return = E, N;
          case Ee:
            return x = Ra(x, E.mode, N), x.return = E, x;
          case Ue:
            var $ = x._init;
            return O(E, $(x._payload), N);
        }
        if (Se(x) || Z(x)) return x = Yn(x, E.mode, N, null), x.return = E, x;
        ns(E, x);
      }
      return null;
    }
    function A(E, x, N, $) {
      var J = x !== null ? x.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number") return J !== null ? null : v(E, x, "" + N, $);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case fe:
            return N.key === J ? k(E, x, N, $) : null;
          case Ee:
            return N.key === J ? T(E, x, N, $) : null;
          case Ue:
            return J = N._init, A(
              E,
              x,
              J(N._payload),
              $
            );
        }
        if (Se(N) || Z(N)) return J !== null ? null : I(E, x, N, $, null);
        ns(E, N);
      }
      return null;
    }
    function b(E, x, N, $, J) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return E = E.get(N) || null, v(x, E, "" + $, J);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case fe:
            return E = E.get($.key === null ? N : $.key) || null, k(x, E, $, J);
          case Ee:
            return E = E.get($.key === null ? N : $.key) || null, T(x, E, $, J);
          case Ue:
            var re = $._init;
            return b(E, x, N, re($._payload), J);
        }
        if (Se($) || Z($)) return E = E.get(N) || null, I(x, E, $, J, null);
        ns(x, $);
      }
      return null;
    }
    function G(E, x, N, $) {
      for (var J = null, re = null, ie = x, oe = x = 0, at = null; ie !== null && oe < N.length; oe++) {
        ie.index > oe ? (at = ie, ie = null) : at = ie.sibling;
        var Le = A(E, ie, N[oe], $);
        if (Le === null) {
          ie === null && (ie = at);
          break;
        }
        e && ie && Le.alternate === null && t(E, ie), x = o(Le, x, oe), re === null ? J = Le : re.sibling = Le, re = Le, ie = at;
      }
      if (oe === N.length) return n(E, ie), Ge && Vn(E, oe), J;
      if (ie === null) {
        for (; oe < N.length; oe++) ie = O(E, N[oe], $), ie !== null && (x = o(ie, x, oe), re === null ? J = ie : re.sibling = ie, re = ie);
        return Ge && Vn(E, oe), J;
      }
      for (ie = i(E, ie); oe < N.length; oe++) at = b(ie, E, oe, N[oe], $), at !== null && (e && at.alternate !== null && ie.delete(at.key === null ? oe : at.key), x = o(at, x, oe), re === null ? J = at : re.sibling = at, re = at);
      return e && ie.forEach(function(In) {
        return t(E, In);
      }), Ge && Vn(E, oe), J;
    }
    function Q(E, x, N, $) {
      var J = Z(N);
      if (typeof J != "function") throw Error(s(150));
      if (N = J.call(N), N == null) throw Error(s(151));
      for (var re = J = null, ie = x, oe = x = 0, at = null, Le = N.next(); ie !== null && !Le.done; oe++, Le = N.next()) {
        ie.index > oe ? (at = ie, ie = null) : at = ie.sibling;
        var In = A(E, ie, Le.value, $);
        if (In === null) {
          ie === null && (ie = at);
          break;
        }
        e && ie && In.alternate === null && t(E, ie), x = o(In, x, oe), re === null ? J = In : re.sibling = In, re = In, ie = at;
      }
      if (Le.done) return n(
        E,
        ie
      ), Ge && Vn(E, oe), J;
      if (ie === null) {
        for (; !Le.done; oe++, Le = N.next()) Le = O(E, Le.value, $), Le !== null && (x = o(Le, x, oe), re === null ? J = Le : re.sibling = Le, re = Le);
        return Ge && Vn(E, oe), J;
      }
      for (ie = i(E, ie); !Le.done; oe++, Le = N.next()) Le = b(ie, E, oe, Le.value, $), Le !== null && (e && Le.alternate !== null && ie.delete(Le.key === null ? oe : Le.key), x = o(Le, x, oe), re === null ? J = Le : re.sibling = Le, re = Le);
      return e && ie.forEach(function(Uh) {
        return t(E, Uh);
      }), Ge && Vn(E, oe), J;
    }
    function Ze(E, x, N, $) {
      if (typeof N == "object" && N !== null && N.type === de && N.key === null && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case fe:
            e: {
              for (var J = N.key, re = x; re !== null; ) {
                if (re.key === J) {
                  if (J = N.type, J === de) {
                    if (re.tag === 7) {
                      n(E, re.sibling), x = l(re, N.props.children), x.return = E, E = x;
                      break e;
                    }
                  } else if (re.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Ue && wu(J) === re.type) {
                    n(E, re.sibling), x = l(re, N.props), x.ref = ni(E, re, N), x.return = E, E = x;
                    break e;
                  }
                  n(E, re);
                  break;
                } else t(E, re);
                re = re.sibling;
              }
              N.type === de ? (x = Yn(N.props.children, E.mode, $, N.key), x.return = E, E = x) : ($ = _s(N.type, N.key, N.props, null, E.mode, $), $.ref = ni(E, x, N), $.return = E, E = $);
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
              x = Ra(N, E.mode, $), x.return = E, E = x;
            }
            return h(E);
          case Ue:
            return re = N._init, Ze(E, x, re(N._payload), $);
        }
        if (Se(N)) return G(E, x, N, $);
        if (Z(N)) return Q(E, x, N, $);
        ns(E, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" ? (N = "" + N, x !== null && x.tag === 6 ? (n(E, x.sibling), x = l(x, N), x.return = E, E = x) : (n(E, x), x = Ma(N, E.mode, $), x.return = E, E = x), h(E)) : n(E, x);
    }
    return Ze;
  }
  var gr = xu(!0), Su = xu(!1), rs = jn(null), is = null, yr = null, Dl = null;
  function Bl() {
    Dl = yr = is = null;
  }
  function Ul(e) {
    var t = rs.current;
    Ke(rs), e._currentValue = t;
  }
  function Vl(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function kr(e, t) {
    is = e, Dl = yr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (xt = !0), e.firstContext = null);
  }
  function At(e) {
    var t = e._currentValue;
    if (Dl !== e) if (e = { context: e, memoizedValue: t, next: null }, yr === null) {
      if (is === null) throw Error(s(308));
      yr = e, is.dependencies = { lanes: 0, firstContext: e };
    } else yr = yr.next = e;
    return t;
  }
  var Hn = null;
  function Hl(e) {
    Hn === null ? Hn = [e] : Hn.push(e);
  }
  function ju(e, t, n, i) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Hl(t)) : (n.next = l.next, l.next = n), t.interleaved = n, un(e, i);
  }
  function un(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var _n = !1;
  function bl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Eu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function cn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Tn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Me & 2) !== 0) {
      var l = i.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), i.pending = t, un(e, n);
    }
    return l = i.interleaved, l === null ? (t.next = t, Hl(i)) : (t.next = l.next, l.next = t), i.interleaved = t, un(e, n);
  }
  function ss(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, il(e, n);
    }
  }
  function Nu(e, t) {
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
  function ls(e, t, n, i) {
    var l = e.updateQueue;
    _n = !1;
    var o = l.firstBaseUpdate, h = l.lastBaseUpdate, v = l.shared.pending;
    if (v !== null) {
      l.shared.pending = null;
      var k = v, T = k.next;
      k.next = null, h === null ? o = T : h.next = T, h = k;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, v = I.lastBaseUpdate, v !== h && (v === null ? I.firstBaseUpdate = T : v.next = T, I.lastBaseUpdate = k));
    }
    if (o !== null) {
      var O = l.baseState;
      h = 0, I = T = k = null, v = o;
      do {
        var A = v.lane, b = v.eventTime;
        if ((i & A) === A) {
          I !== null && (I = I.next = {
            eventTime: b,
            lane: 0,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null
          });
          e: {
            var G = e, Q = v;
            switch (A = t, b = n, Q.tag) {
              case 1:
                if (G = Q.payload, typeof G == "function") {
                  O = G.call(b, O, A);
                  break e;
                }
                O = G;
                break e;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = Q.payload, A = typeof G == "function" ? G.call(b, O, A) : G, A == null) break e;
                O = U({}, O, A);
                break e;
              case 2:
                _n = !0;
            }
          }
          v.callback !== null && v.lane !== 0 && (e.flags |= 64, A = l.effects, A === null ? l.effects = [v] : A.push(v));
        } else b = { eventTime: b, lane: A, tag: v.tag, payload: v.payload, callback: v.callback, next: null }, I === null ? (T = I = b, k = O) : I = I.next = b, h |= A;
        if (v = v.next, v === null) {
          if (v = l.shared.pending, v === null) break;
          A = v, v = A.next, A.next = null, l.lastBaseUpdate = A, l.shared.pending = null;
        }
      } while (!0);
      if (I === null && (k = O), l.baseState = k, l.firstBaseUpdate = T, l.lastBaseUpdate = I, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      Kn |= h, e.lanes = h, e.memoizedState = O;
    }
  }
  function _u(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], l = i.callback;
      if (l !== null) {
        if (i.callback = null, i = n, typeof l != "function") throw Error(s(191, l));
        l.call(i);
      }
    }
  }
  var ri = {}, Xt = jn(ri), ii = jn(ri), si = jn(ri);
  function bn(e) {
    if (e === ri) throw Error(s(174));
    return e;
  }
  function Wl(e, t) {
    switch (He(si, t), He(ii, e), He(Xt, ri), e = t.nodeType, e) {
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
    Ke(Xt), Ke(ii), Ke(si);
  }
  function Tu(e) {
    bn(si.current);
    var t = bn(Xt.current), n = Ie(t, e.type);
    t !== n && (He(ii, e), He(Xt, n));
  }
  function Kl(e) {
    ii.current === e && (Ke(Xt), Ke(ii));
  }
  var Qe = jn(0);
  function as(e) {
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
  var os = Y.ReactCurrentDispatcher, ql = Y.ReactCurrentBatchConfig, Wn = 0, qe = null, tt = null, st = null, us = !1, li = !1, ai = 0, uh = 0;
  function ht() {
    throw Error(s(321));
  }
  function Yl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!zt(e[n], t[n])) return !1;
    return !0;
  }
  function Xl(e, t, n, i, l, o) {
    if (Wn = o, qe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, os.current = e === null || e.memoizedState === null ? hh : ph, e = n(i, l), li) {
      o = 0;
      do {
        if (li = !1, ai = 0, 25 <= o) throw Error(s(301));
        o += 1, st = tt = null, t.updateQueue = null, os.current = mh, e = n(i, l);
      } while (li);
    }
    if (os.current = ds, t = tt !== null && tt.next !== null, Wn = 0, st = tt = qe = null, us = !1, t) throw Error(s(300));
    return e;
  }
  function Jl() {
    var e = ai !== 0;
    return ai = 0, e;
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
  function oi(e, t) {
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
      var v = h = null, k = null, T = o;
      do {
        var I = T.lane;
        if ((Wn & I) === I) k !== null && (k = k.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), i = T.hasEagerState ? T.eagerState : e(i, T.action);
        else {
          var O = {
            lane: I,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          k === null ? (v = k = O, h = i) : k = k.next = O, qe.lanes |= I, Kn |= I;
        }
        T = T.next;
      } while (T !== null && T !== o);
      k === null ? h = i : k.next = v, zt(i, t.memoizedState) || (xt = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = k, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, qe.lanes |= o, Kn |= o, l = l.next;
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
  function Pu() {
  }
  function Mu(e, t) {
    var n = qe, i = It(), l = t(), o = !zt(i.memoizedState, l);
    if (o && (i.memoizedState = l, xt = !0), i = i.queue, ta(Lu.bind(null, n, i, e), [e]), i.getSnapshot !== t || o || st !== null && st.memoizedState.tag & 1) {
      if (n.flags |= 2048, ui(9, Cu.bind(null, n, i, l, t), void 0, null), lt === null) throw Error(s(349));
      (Wn & 30) !== 0 || Ru(n, t, l);
    }
    return l;
  }
  function Ru(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Cu(e, t, n, i) {
    t.value = n, t.getSnapshot = i, Au(t) && Iu(e);
  }
  function Lu(e, t, n) {
    return n(function() {
      Au(t) && Iu(e);
    });
  }
  function Au(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !zt(e, n);
    } catch {
      return !0;
    }
  }
  function Iu(e) {
    var t = un(e, 1);
    t !== null && Ht(t, e, 1, -1);
  }
  function Ou(e) {
    var t = Jt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: oi, lastRenderedState: e }, t.queue = e, e = e.dispatch = dh.bind(null, qe, e), [t.memoizedState, e];
  }
  function ui(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = qe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, qe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function $u() {
    return It().memoizedState;
  }
  function cs(e, t, n, i) {
    var l = Jt();
    qe.flags |= e, l.memoizedState = ui(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function fs(e, t, n, i) {
    var l = It();
    i = i === void 0 ? null : i;
    var o = void 0;
    if (tt !== null) {
      var h = tt.memoizedState;
      if (o = h.destroy, i !== null && Yl(i, h.deps)) {
        l.memoizedState = ui(t, n, o, i);
        return;
      }
    }
    qe.flags |= e, l.memoizedState = ui(1 | t, n, o, i);
  }
  function Fu(e, t) {
    return cs(8390656, 8, e, t);
  }
  function ta(e, t) {
    return fs(2048, 8, e, t);
  }
  function zu(e, t) {
    return fs(4, 2, e, t);
  }
  function Du(e, t) {
    return fs(4, 4, e, t);
  }
  function Bu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Uu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, fs(4, 4, Bu.bind(null, t, e), n);
  }
  function na() {
  }
  function Vu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Yl(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function Hu(e, t) {
    var n = It();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Yl(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function bu(e, t, n) {
    return (Wn & 21) === 0 ? (e.baseState && (e.baseState = !1, xt = !0), e.memoizedState = n) : (zt(n, t) || (n = wo(), qe.lanes |= n, Kn |= n, e.baseState = !0), t);
  }
  function ch(e, t) {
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
  function Wu() {
    return It().memoizedState;
  }
  function fh(e, t, n) {
    var i = Cn(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, Ku(e)) Gu(t, n);
    else if (n = ju(e, t, n, i), n !== null) {
      var l = yt();
      Ht(n, e, i, l), Qu(n, t, i);
    }
  }
  function dh(e, t, n) {
    var i = Cn(e), l = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Ku(e)) Gu(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var h = t.lastRenderedState, v = o(h, n);
        if (l.hasEagerState = !0, l.eagerState = v, zt(v, h)) {
          var k = t.interleaved;
          k === null ? (l.next = l, Hl(t)) : (l.next = k.next, k.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = ju(e, t, l, i), n !== null && (l = yt(), Ht(n, e, i, l), Qu(n, t, i));
    }
  }
  function Ku(e) {
    var t = e.alternate;
    return e === qe || t !== null && t === qe;
  }
  function Gu(e, t) {
    li = us = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Qu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, il(e, n);
    }
  }
  var ds = { readContext: At, useCallback: ht, useContext: ht, useEffect: ht, useImperativeHandle: ht, useInsertionEffect: ht, useLayoutEffect: ht, useMemo: ht, useReducer: ht, useRef: ht, useState: ht, useDebugValue: ht, useDeferredValue: ht, useTransition: ht, useMutableSource: ht, useSyncExternalStore: ht, useId: ht, unstable_isNewReconciler: !1 }, hh = { readContext: At, useCallback: function(e, t) {
    return Jt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: At, useEffect: Fu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, cs(
      4194308,
      4,
      Bu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return cs(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return cs(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Jt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = Jt();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = fh.bind(null, qe, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = Jt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ou, useDebugValue: na, useDeferredValue: function(e) {
    return Jt().memoizedState = e;
  }, useTransition: function() {
    var e = Ou(!1), t = e[0];
    return e = ch.bind(null, e[1]), Jt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = qe, l = Jt();
    if (Ge) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(s(349));
      (Wn & 30) !== 0 || Ru(i, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, Fu(Lu.bind(
      null,
      i,
      o,
      e
    ), [e]), i.flags |= 2048, ui(9, Cu.bind(null, i, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Jt(), t = lt.identifierPrefix;
    if (Ge) {
      var n = on, i = an;
      n = (i & ~(1 << 32 - Ft(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = ai++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = uh++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, ph = {
    readContext: At,
    useCallback: Vu,
    useContext: At,
    useEffect: ta,
    useImperativeHandle: Uu,
    useInsertionEffect: zu,
    useLayoutEffect: Du,
    useMemo: Hu,
    useReducer: Zl,
    useRef: $u,
    useState: function() {
      return Zl(oi);
    },
    useDebugValue: na,
    useDeferredValue: function(e) {
      var t = It();
      return bu(t, tt.memoizedState, e);
    },
    useTransition: function() {
      var e = Zl(oi)[0], t = It().memoizedState;
      return [e, t];
    },
    useMutableSource: Pu,
    useSyncExternalStore: Mu,
    useId: Wu,
    unstable_isNewReconciler: !1
  }, mh = { readContext: At, useCallback: Vu, useContext: At, useEffect: ta, useImperativeHandle: Uu, useInsertionEffect: zu, useLayoutEffect: Du, useMemo: Hu, useReducer: ea, useRef: $u, useState: function() {
    return ea(oi);
  }, useDebugValue: na, useDeferredValue: function(e) {
    var t = It();
    return tt === null ? t.memoizedState = e : bu(t, tt.memoizedState, e);
  }, useTransition: function() {
    var e = ea(oi)[0], t = It().memoizedState;
    return [e, t];
  }, useMutableSource: Pu, useSyncExternalStore: Mu, useId: Wu, unstable_isNewReconciler: !1 };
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
  var hs = { isMounted: function(e) {
    return (e = e._reactInternals) ? zn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = yt(), l = Cn(e), o = cn(i, l);
    o.payload = t, n != null && (o.callback = n), t = Tn(e, o, l), t !== null && (Ht(t, e, l, i), ss(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = yt(), l = Cn(e), o = cn(i, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Tn(e, o, l), t !== null && (Ht(t, e, l, i), ss(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = yt(), i = Cn(e), l = cn(n, i);
    l.tag = 2, t != null && (l.callback = t), t = Tn(e, l, i), t !== null && (Ht(t, e, i, n), ss(t, e, i));
  } };
  function qu(e, t, n, i, l, o, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, o, h) : t.prototype && t.prototype.isPureReactComponent ? !qr(n, i) || !qr(l, o) : !0;
  }
  function Yu(e, t, n) {
    var i = !1, l = En, o = t.contextType;
    return typeof o == "object" && o !== null ? o = At(o) : (l = wt(t) ? Bn : dt.current, i = t.contextTypes, o = (i = i != null) ? hr(e, l) : En), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = hs, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Xu(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && hs.enqueueReplaceState(t, t.state, null);
  }
  function ia(e, t, n, i) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, bl(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = At(o) : (o = wt(t) ? Bn : dt.current, l.context = hr(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (ra(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && hs.enqueueReplaceState(l, l.state, null), ls(e, n, l, i), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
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
  var vh = typeof WeakMap == "function" ? WeakMap : Map;
  function Ju(e, t, n) {
    n = cn(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      ws || (ws = !0, xa = i), la(e, t);
    }, n;
  }
  function Zu(e, t, n) {
    n = cn(-1, n), n.tag = 3;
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
      la(e, t), typeof i != "function" && (Mn === null ? Mn = /* @__PURE__ */ new Set([this]) : Mn.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function ec(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new vh();
      var l = /* @__PURE__ */ new Set();
      i.set(t, l);
    } else l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l));
    l.has(n) || (l.add(n), e = Rh.bind(null, e, t, n), t.then(e, e));
  }
  function tc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function nc(e, t, n, i, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = cn(-1, 1), t.tag = 2, Tn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var gh = Y.ReactCurrentOwner, xt = !1;
  function gt(e, t, n, i) {
    t.child = e === null ? Su(t, null, n, i) : gr(t, e.child, n, i);
  }
  function rc(e, t, n, i, l) {
    n = n.render;
    var o = t.ref;
    return kr(t, l), i = Xl(e, t, n, i, o, l), n = Jl(), e !== null && !xt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, fn(e, t, l)) : (Ge && n && Il(t), t.flags |= 1, gt(e, t, i, l), t.child);
  }
  function ic(e, t, n, i, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Pa(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, sc(e, t, o, i, l)) : (e = _s(n.type, null, i, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var h = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : qr, n(h, i) && e.ref === t.ref) return fn(e, t, l);
    }
    return t.flags |= 1, e = An(o, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function sc(e, t, n, i, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (qr(o, i) && e.ref === t.ref) if (xt = !1, t.pendingProps = i = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (xt = !0);
      else return t.lanes = e.lanes, fn(e, t, l);
    }
    return aa(e, t, n, i, l);
  }
  function lc(e, t, n) {
    var i = t.pendingProps, l = i.children, o = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, He(jr, Pt), Pt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, He(jr, Pt), Pt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = o !== null ? o.baseLanes : n, He(jr, Pt), Pt |= i;
    }
    else o !== null ? (i = o.baseLanes | n, t.memoizedState = null) : i = n, He(jr, Pt), Pt |= i;
    return gt(e, t, l, n), t.child;
  }
  function ac(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function aa(e, t, n, i, l) {
    var o = wt(n) ? Bn : dt.current;
    return o = hr(t, o), kr(t, l), n = Xl(e, t, n, i, o, l), i = Jl(), e !== null && !xt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, fn(e, t, l)) : (Ge && i && Il(t), t.flags |= 1, gt(e, t, n, l), t.child);
  }
  function oc(e, t, n, i, l) {
    if (wt(n)) {
      var o = !0;
      Xi(t);
    } else o = !1;
    if (kr(t, l), t.stateNode === null) ms(e, t), Yu(t, n, i), ia(t, n, i, l), i = !0;
    else if (e === null) {
      var h = t.stateNode, v = t.memoizedProps;
      h.props = v;
      var k = h.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = At(T) : (T = wt(n) ? Bn : dt.current, T = hr(t, T));
      var I = n.getDerivedStateFromProps, O = typeof I == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      O || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (v !== i || k !== T) && Xu(t, h, i, T), _n = !1;
      var A = t.memoizedState;
      h.state = A, ls(t, i, h, l), k = t.memoizedState, v !== i || A !== k || kt.current || _n ? (typeof I == "function" && (ra(t, n, I, i), k = t.memoizedState), (v = _n || qu(t, n, v, i, A, k, T)) ? (O || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = k), h.props = i, h.state = k, h.context = T, i = v) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, Eu(e, t), v = t.memoizedProps, T = t.type === t.elementType ? v : Bt(t.type, v), h.props = T, O = t.pendingProps, A = h.context, k = n.contextType, typeof k == "object" && k !== null ? k = At(k) : (k = wt(n) ? Bn : dt.current, k = hr(t, k));
      var b = n.getDerivedStateFromProps;
      (I = typeof b == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (v !== O || A !== k) && Xu(t, h, i, k), _n = !1, A = t.memoizedState, h.state = A, ls(t, i, h, l);
      var G = t.memoizedState;
      v !== O || A !== G || kt.current || _n ? (typeof b == "function" && (ra(t, n, b, i), G = t.memoizedState), (T = _n || qu(t, n, T, i, A, G, k) || !1) ? (I || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, G, k), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, G, k)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = G), h.props = i, h.state = G, h.context = k, i = T) : (typeof h.componentDidUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && A === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return oa(e, t, n, i, o, l);
  }
  function oa(e, t, n, i, l, o) {
    ac(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return l && hu(t, n, !1), fn(e, t, o);
    i = t.stateNode, gh.current = t;
    var v = h && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = gr(t, e.child, null, o), t.child = gr(t, null, v, o)) : gt(e, t, v, o), t.memoizedState = i.state, l && hu(t, n, !0), t.child;
  }
  function uc(e) {
    var t = e.stateNode;
    t.pendingContext ? fu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && fu(e, t.context, !1), Wl(e, t.containerInfo);
  }
  function cc(e, t, n, i, l) {
    return vr(), zl(l), t.flags |= 256, gt(e, t, n, i), t.child;
  }
  var ua = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ca(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function fc(e, t, n) {
    var i = t.pendingProps, l = Qe.current, o = !1, h = (t.flags & 128) !== 0, v;
    if ((v = h) || (v = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), v ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), He(Qe, l & 1), e === null)
      return Fl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, o ? (i = t.mode, o = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = h) : o = Ts(h, i, 0, null), e = Yn(e, i, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ca(n), t.memoizedState = ua, e) : fa(t, h));
    if (l = e.memoizedState, l !== null && (v = l.dehydrated, v !== null)) return yh(e, t, h, i, v, l, n);
    if (o) {
      o = i.fallback, h = t.mode, l = e.child, v = l.sibling;
      var k = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== l ? (i = t.child, i.childLanes = 0, i.pendingProps = k, t.deletions = null) : (i = An(l, k), i.subtreeFlags = l.subtreeFlags & 14680064), v !== null ? o = An(v, o) : (o = Yn(o, h, n, null), o.flags |= 2), o.return = t, i.return = t, i.sibling = o, t.child = i, i = o, o = t.child, h = e.child.memoizedState, h = h === null ? ca(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, o.memoizedState = h, o.childLanes = e.childLanes & ~n, t.memoizedState = ua, i;
    }
    return o = e.child, e = o.sibling, i = An(o, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function fa(e, t) {
    return t = Ts({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ps(e, t, n, i) {
    return i !== null && zl(i), gr(t, e.child, null, n), e = fa(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function yh(e, t, n, i, l, o, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = sa(Error(s(422))), ps(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = i.fallback, l = t.mode, i = Ts({ mode: "visible", children: i.children }, l, 0, null), o = Yn(o, l, h, null), o.flags |= 2, i.return = t, o.return = t, i.sibling = o, t.child = i, (t.mode & 1) !== 0 && gr(t, e.child, null, h), t.child.memoizedState = ca(h), t.memoizedState = ua, o);
    if ((t.mode & 1) === 0) return ps(e, t, h, null);
    if (l.data === "$!") {
      if (i = l.nextSibling && l.nextSibling.dataset, i) var v = i.dgst;
      return i = v, o = Error(s(419)), i = sa(o, i, void 0), ps(e, t, h, i);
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
        l = (l & (i.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, un(e, l), Ht(i, e, l, -1));
      }
      return Ta(), i = sa(Error(s(421))), ps(e, t, h, i);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ch.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Tt = Sn(l.nextSibling), _t = t, Ge = !0, Dt = null, e !== null && (Ct[Lt++] = an, Ct[Lt++] = on, Ct[Lt++] = Un, an = e.id, on = e.overflow, Un = t), t = fa(t, i.children), t.flags |= 4096, t);
  }
  function dc(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Vl(e.return, t, n);
  }
  function da(e, t, n, i, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = i, o.tail = n, o.tailMode = l);
  }
  function hc(e, t, n) {
    var i = t.pendingProps, l = i.revealOrder, o = i.tail;
    if (gt(e, t, i.children, n), i = Qe.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && dc(e, n, t);
        else if (e.tag === 19) dc(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && as(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), da(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && as(e) === null) {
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
  function ms(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function fn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Kn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = An(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = An(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function kh(e, t, n) {
    switch (t.tag) {
      case 3:
        uc(t), vr();
        break;
      case 5:
        Tu(t);
        break;
      case 1:
        wt(t.type) && Xi(t);
        break;
      case 4:
        Wl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, l = t.memoizedProps.value;
        He(rs, i._currentValue), i._currentValue = l;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (He(Qe, Qe.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? fc(e, t, n) : (He(Qe, Qe.current & 1), e = fn(e, t, n), e !== null ? e.sibling : null);
        He(Qe, Qe.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return hc(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), He(Qe, Qe.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, lc(e, t, n);
    }
    return fn(e, t, n);
  }
  var pc, ha, mc, vc;
  pc = function(e, t) {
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
  }, mc = function(e, t, n, i) {
    var l = e.memoizedProps;
    if (l !== i) {
      e = t.stateNode, bn(Xt.current);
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
          typeof l.onClick != "function" && typeof i.onClick == "function" && (e.onclick = Qi);
      }
      it(n, i);
      var h;
      n = null;
      for (T in l) if (!i.hasOwnProperty(T) && l.hasOwnProperty(T) && l[T] != null) if (T === "style") {
        var v = l[T];
        for (h in v) v.hasOwnProperty(h) && (n || (n = {}), n[h] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (c.hasOwnProperty(T) ? o || (o = []) : (o = o || []).push(T, null));
      for (T in i) {
        var k = i[T];
        if (v = l?.[T], i.hasOwnProperty(T) && k !== v && (k != null || v != null)) if (T === "style") if (v) {
          for (h in v) !v.hasOwnProperty(h) || k && k.hasOwnProperty(h) || (n || (n = {}), n[h] = "");
          for (h in k) k.hasOwnProperty(h) && v[h] !== k[h] && (n || (n = {}), n[h] = k[h]);
        } else n || (o || (o = []), o.push(
          T,
          n
        )), n = k;
        else T === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, v = v ? v.__html : void 0, k != null && v !== k && (o = o || []).push(T, k)) : T === "children" ? typeof k != "string" && typeof k != "number" || (o = o || []).push(T, "" + k) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (c.hasOwnProperty(T) ? (k != null && T === "onScroll" && We("scroll", e), o || v === k || (o = [])) : (o = o || []).push(T, k));
      }
      n && (o = o || []).push("style", n);
      var T = o;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, vc = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function ci(e, t) {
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
  function wh(e, t, n) {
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
        return wt(t.type) && Yi(), pt(t), null;
      case 3:
        return i = t.stateNode, wr(), Ke(kt), Ke(dt), Ql(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (ts(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Dt !== null && (Ea(Dt), Dt = null))), ha(e, t), pt(t), null;
      case 5:
        Kl(t);
        var l = bn(si.current);
        if (n = t.type, e !== null && t.stateNode != null) mc(e, t, n, i, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(s(166));
            return pt(t), null;
          }
          if (e = bn(Xt.current), ts(t)) {
            i = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (i[Yt] = t, i[ei] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                We("cancel", i), We("close", i);
                break;
              case "iframe":
              case "object":
              case "embed":
                We("load", i);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Xr.length; l++) We(Xr[l], i);
                break;
              case "source":
                We("error", i);
                break;
              case "img":
              case "image":
              case "link":
                We(
                  "error",
                  i
                ), We("load", i);
                break;
              case "details":
                We("toggle", i);
                break;
              case "input":
                q(i, o), We("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!o.multiple }, We("invalid", i);
                break;
              case "textarea":
                Ve(i, o), We("invalid", i);
            }
            it(n, o), l = null;
            for (var h in o) if (o.hasOwnProperty(h)) {
              var v = o[h];
              h === "children" ? typeof v == "string" ? i.textContent !== v && (o.suppressHydrationWarning !== !0 && Gi(i.textContent, v, e), l = ["children", v]) : typeof v == "number" && i.textContent !== "" + v && (o.suppressHydrationWarning !== !0 && Gi(
                i.textContent,
                v,
                e
              ), l = ["children", "" + v]) : c.hasOwnProperty(h) && v != null && h === "onScroll" && We("scroll", i);
            }
            switch (n) {
              case "input":
                ee(i), he(i, o, !0);
                break;
              case "textarea":
                ee(i), tn(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (i.onclick = Qi);
            }
            i = l, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(n, { is: i.is }) : (e = h.createElement(n), n === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, n), e[Yt] = t, e[ei] = i, pc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = ot(n, i), n) {
                case "dialog":
                  We("cancel", e), We("close", e), l = i;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  We("load", e), l = i;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Xr.length; l++) We(Xr[l], e);
                  l = i;
                  break;
                case "source":
                  We("error", e), l = i;
                  break;
                case "img":
                case "image":
                case "link":
                  We(
                    "error",
                    e
                  ), We("load", e), l = i;
                  break;
                case "details":
                  We("toggle", e), l = i;
                  break;
                case "input":
                  q(e, i), l = ue(e, i), We("invalid", e);
                  break;
                case "option":
                  l = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, l = U({}, i, { value: void 0 }), We("invalid", e);
                  break;
                case "textarea":
                  Ve(e, i), l = _e(e, i), We("invalid", e);
                  break;
                default:
                  l = i;
              }
              it(n, l), v = l;
              for (o in v) if (v.hasOwnProperty(o)) {
                var k = v[o];
                o === "style" ? ve(e, k) : o === "dangerouslySetInnerHTML" ? (k = k ? k.__html : void 0, k != null && Mt(e, k)) : o === "children" ? typeof k == "string" ? (n !== "textarea" || k !== "") && Kt(e, k) : typeof k == "number" && Kt(e, "" + k) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (c.hasOwnProperty(o) ? k != null && o === "onScroll" && We("scroll", e) : k != null && V(e, o, k, h));
              }
              switch (n) {
                case "input":
                  ee(e), he(e, i, !1);
                  break;
                case "textarea":
                  ee(e), tn(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + xe(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, o = i.value, o != null ? Ce(e, !!i.multiple, o, !1) : i.defaultValue != null && Ce(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Qi);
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
        if (e && t.stateNode != null) vc(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(s(166));
          if (n = bn(si.current), bn(Xt.current), ts(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[Yt] = t, (o = i.nodeValue !== n) && (e = _t, e !== null)) switch (e.tag) {
              case 3:
                Gi(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Gi(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[Yt] = t, t.stateNode = i;
        }
        return pt(t), null;
      case 13:
        if (Ke(Qe), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ge && Tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ku(), vr(), t.flags |= 98560, o = !1;
          else if (o = ts(t), i !== null && i.dehydrated !== null) {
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
        return wr(), ha(e, t), e === null && Jr(t.stateNode.containerInfo), pt(t), null;
      case 10:
        return Ul(t.type._context), pt(t), null;
      case 17:
        return wt(t.type) && Yi(), pt(t), null;
      case 19:
        if (Ke(Qe), o = t.memoizedState, o === null) return pt(t), null;
        if (i = (t.flags & 128) !== 0, h = o.rendering, h === null) if (i) ci(o, !1);
        else {
          if (nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = as(e), h !== null) {
              for (t.flags |= 128, ci(o, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) o = n, e = i, o.flags &= 14680066, h = o.alternate, h === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = h.childLanes, o.lanes = h.lanes, o.child = h.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = h.memoizedProps, o.memoizedState = h.memoizedState, o.updateQueue = h.updateQueue, o.type = h.type, e = h.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return He(Qe, Qe.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Je() > Er && (t.flags |= 128, i = !0, ci(o, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = as(h), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ci(o, !0), o.tail === null && o.tailMode === "hidden" && !h.alternate && !Ge) return pt(t), null;
          } else 2 * Je() - o.renderingStartTime > Er && n !== 1073741824 && (t.flags |= 128, i = !0, ci(o, !1), t.lanes = 4194304);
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
  function xh(e, t) {
    switch (Ol(t), t.tag) {
      case 1:
        return wt(t.type) && Yi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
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
  var vs = !1, mt = !1, Sh = typeof WeakSet == "function" ? WeakSet : Set, K = null;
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
  var gc = !1;
  function jh(e, t) {
    if (_l = $i, e = qo(), yl(e)) {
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
          var h = 0, v = -1, k = -1, T = 0, I = 0, O = e, A = null;
          t: for (; ; ) {
            for (var b; O !== n || l !== 0 && O.nodeType !== 3 || (v = h + l), O !== o || i !== 0 && O.nodeType !== 3 || (k = h + i), O.nodeType === 3 && (h += O.nodeValue.length), (b = O.firstChild) !== null; )
              A = O, O = b;
            for (; ; ) {
              if (O === e) break t;
              if (A === n && ++T === l && (v = h), A === o && ++I === i && (k = h), (b = O.nextSibling) !== null) break;
              O = A, A = O.parentNode;
            }
            O = b;
          }
          n = v === -1 || k === -1 ? null : { start: v, end: k };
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
      } catch ($) {
        Xe(t, t.return, $);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return G = gc, gc = !1, G;
  }
  function fi(e, t, n) {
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
  function gs(e, t) {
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
  function yc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, yc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Yt], delete t[ei], delete t[Cl], delete t[sh], delete t[lh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function kc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function wc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || kc(e.return)) return null;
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
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Qi));
    else if (i !== 4 && (e = e.child, e !== null)) for (va(e, t, n), e = e.sibling; e !== null; ) va(e, t, n), e = e.sibling;
  }
  function ga(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (ga(e, t, n), e = e.sibling; e !== null; ) ga(e, t, n), e = e.sibling;
  }
  var ut = null, Ut = !1;
  function Pn(e, t, n) {
    for (n = n.child; n !== null; ) xc(e, t, n), n = n.sibling;
  }
  function xc(e, t, n) {
    if (qt && typeof qt.onCommitFiberUnmount == "function") try {
      qt.onCommitFiberUnmount(Ri, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        mt || Sr(n, t);
      case 6:
        var i = ut, l = Ut;
        ut = null, Pn(e, t, n), ut = i, Ut = l, ut !== null && (Ut ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && (Ut ? (e = ut, n = n.stateNode, e.nodeType === 8 ? Rl(e.parentNode, n) : e.nodeType === 1 && Rl(e, n), Hr(e)) : Rl(ut, n.stateNode));
        break;
      case 4:
        i = ut, l = Ut, ut = n.stateNode.containerInfo, Ut = !0, Pn(e, t, n), ut = i, Ut = l;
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
        Pn(e, t, n);
        break;
      case 1:
        if (!mt && (Sr(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (v) {
          Xe(n, t, v);
        }
        Pn(e, t, n);
        break;
      case 21:
        Pn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (mt = (i = mt) || n.memoizedState !== null, Pn(e, t, n), mt = i) : Pn(e, t, n);
        break;
      default:
        Pn(e, t, n);
    }
  }
  function Sc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Sh()), t.forEach(function(i) {
        var l = Lh.bind(null, e, i);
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
        xc(o, h, l), ut = null, Ut = !1;
        var k = l.alternate;
        k !== null && (k.return = null), l.return = null;
      } catch (T) {
        Xe(l, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) jc(t, e), t = t.sibling;
  }
  function jc(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Vt(t, e), Zt(e), i & 4) {
          try {
            fi(3, e, e.return), gs(3, e);
          } catch (Q) {
            Xe(e, e.return, Q);
          }
          try {
            fi(5, e, e.return);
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
          var o = e.memoizedProps, h = n !== null ? n.memoizedProps : o, v = e.type, k = e.updateQueue;
          if (e.updateQueue = null, k !== null) try {
            v === "input" && o.type === "radio" && o.name != null && se(l, o), ot(v, h);
            var T = ot(v, o);
            for (h = 0; h < k.length; h += 2) {
              var I = k[h], O = k[h + 1];
              I === "style" ? ve(l, O) : I === "dangerouslySetInnerHTML" ? Mt(l, O) : I === "children" ? Kt(l, O) : V(l, I, O, T);
            }
            switch (v) {
              case "input":
                X(l, o);
                break;
              case "textarea":
                rt(l, o);
                break;
              case "select":
                var A = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var b = o.value;
                b != null ? Ce(l, !!o.multiple, b, !1) : A !== !!o.multiple && (o.defaultValue != null ? Ce(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : Ce(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[ei] = o;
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
          Hr(t.containerInfo);
        } catch (Q) {
          Xe(e, e.return, Q);
        }
        break;
      case 4:
        Vt(t, e), Zt(e);
        break;
      case 13:
        Vt(t, e), Zt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (wa = Je())), i & 4 && Sc(e);
        break;
      case 22:
        if (I = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (T = mt) || I, Vt(t, e), mt = T) : Vt(t, e), Zt(e), i & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !I && (e.mode & 1) !== 0) for (K = e, I = e.child; I !== null; ) {
            for (O = K = I; K !== null; ) {
              switch (A = K, b = A.child, A.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  fi(4, A, A.return);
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
                    _c(O);
                    continue;
                  }
              }
              b !== null ? (b.return = A, K = b) : _c(O);
            }
            I = I.sibling;
          }
          e: for (I = null, O = e; ; ) {
            if (O.tag === 5) {
              if (I === null) {
                I = O;
                try {
                  l = O.stateNode, T ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (v = O.stateNode, k = O.memoizedProps.style, h = k != null && k.hasOwnProperty("display") ? k.display : null, v.style.display = $e("display", h));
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
        Vt(t, e), Zt(e), i & 4 && Sc(e);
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
            if (kc(n)) {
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
            var o = wc(e);
            ga(e, o, l);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, v = wc(e);
            va(e, v, h);
            break;
          default:
            throw Error(s(161));
        }
      } catch (k) {
        Xe(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Eh(e, t, n) {
    K = e, Ec(e);
  }
  function Ec(e, t, n) {
    for (var i = (e.mode & 1) !== 0; K !== null; ) {
      var l = K, o = l.child;
      if (l.tag === 22 && i) {
        var h = l.memoizedState !== null || vs;
        if (!h) {
          var v = l.alternate, k = v !== null && v.memoizedState !== null || mt;
          v = vs;
          var T = mt;
          if (vs = h, (mt = k) && !T) for (K = l; K !== null; ) h = K, k = h.child, h.tag === 22 && h.memoizedState !== null ? Tc(l) : k !== null ? (k.return = h, K = k) : Tc(l);
          for (; o !== null; ) K = o, Ec(o), o = o.sibling;
          K = l, vs = v, mt = T;
        }
        Nc(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, K = o) : Nc(e);
    }
  }
  function Nc(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              mt || gs(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !mt) if (n === null) i.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Bt(t.type, n.memoizedProps);
                i.componentDidUpdate(l, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && _u(t, o, i);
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
                _u(t, h, n);
              }
              break;
            case 5:
              var v = t.stateNode;
              if (n === null && t.flags & 4) {
                n = v;
                var k = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    k.autoFocus && n.focus();
                    break;
                  case "img":
                    k.src && (n.src = k.src);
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
                    O !== null && Hr(O);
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
  function _c(e) {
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
  function Tc(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              gs(4, t);
            } catch (k) {
              Xe(t, n, k);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var l = t.return;
              try {
                i.componentDidMount();
              } catch (k) {
                Xe(t, l, k);
              }
            }
            var o = t.return;
            try {
              ma(t);
            } catch (k) {
              Xe(t, o, k);
            }
            break;
          case 5:
            var h = t.return;
            try {
              ma(t);
            } catch (k) {
              Xe(t, h, k);
            }
        }
      } catch (k) {
        Xe(t, t.return, k);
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
  var Nh = Math.ceil, ys = Y.ReactCurrentDispatcher, ya = Y.ReactCurrentOwner, Ot = Y.ReactCurrentBatchConfig, Me = 0, lt = null, et = null, ct = 0, Pt = 0, jr = jn(0), nt = 0, di = null, Kn = 0, ks = 0, ka = 0, hi = null, St = null, wa = 0, Er = 1 / 0, dn = null, ws = !1, xa = null, Mn = null, xs = !1, Rn = null, Ss = 0, pi = 0, Sa = null, js = -1, Es = 0;
  function yt() {
    return (Me & 6) !== 0 ? Je() : js !== -1 ? js : js = Je();
  }
  function Cn(e) {
    return (e.mode & 1) === 0 ? 1 : (Me & 2) !== 0 && ct !== 0 ? ct & -ct : oh.transition !== null ? (Es === 0 && (Es = wo()), Es) : (e = ze, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Mo(e.type)), e);
  }
  function Ht(e, t, n, i) {
    if (50 < pi) throw pi = 0, Sa = null, Error(s(185));
    zr(e, n, i), ((Me & 2) === 0 || e !== lt) && (e === lt && ((Me & 2) === 0 && (ks |= n), nt === 4 && Ln(e, ct)), jt(e, i), n === 1 && Me === 0 && (t.mode & 1) === 0 && (Er = Je() + 500, Ji && Nn()));
  }
  function jt(e, t) {
    var n = e.callbackNode;
    od(e, t);
    var i = Ai(e, e === lt ? ct : 0);
    if (i === 0) n !== null && go(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && go(n), t === 1) e.tag === 0 ? ah(Mc.bind(null, e)) : pu(Mc.bind(null, e)), rh(function() {
        (Me & 6) === 0 && Nn();
      }), n = null;
      else {
        switch (xo(i)) {
          case 1:
            n = tl;
            break;
          case 4:
            n = yo;
            break;
          case 16:
            n = Mi;
            break;
          case 536870912:
            n = ko;
            break;
          default:
            n = Mi;
        }
        n = Fc(n, Pc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Pc(e, t) {
    if (js = -1, Es = 0, (Me & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Nr() && e.callbackNode !== n) return null;
    var i = Ai(e, e === lt ? ct : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = Ns(e, i);
    else {
      t = i;
      var l = Me;
      Me |= 2;
      var o = Cc();
      (lt !== e || ct !== t) && (dn = null, Er = Je() + 500, Qn(e, t));
      do
        try {
          Ph();
          break;
        } catch (v) {
          Rc(e, v);
        }
      while (!0);
      Bl(), ys.current = o, Me = l, et !== null ? t = 0 : (lt = null, ct = 0, t = nt);
    }
    if (t !== 0) {
      if (t === 2 && (l = nl(e), l !== 0 && (i = l, t = ja(e, l))), t === 1) throw n = di, Qn(e, 0), Ln(e, i), jt(e, Je()), n;
      if (t === 6) Ln(e, i);
      else {
        if (l = e.current.alternate, (i & 30) === 0 && !_h(l) && (t = Ns(e, i), t === 2 && (o = nl(e), o !== 0 && (i = o, t = ja(e, o))), t === 1)) throw n = di, Qn(e, 0), Ln(e, i), jt(e, Je()), n;
        switch (e.finishedWork = l, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            qn(e, St, dn);
            break;
          case 3:
            if (Ln(e, i), (i & 130023424) === i && (t = wa + 500 - Je(), 10 < t)) {
              if (Ai(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & i) !== i) {
                yt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Ml(qn.bind(null, e, St, dn), t);
              break;
            }
            qn(e, St, dn);
            break;
          case 4:
            if (Ln(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, l = -1; 0 < i; ) {
              var h = 31 - Ft(i);
              o = 1 << h, h = t[h], h > l && (l = h), i &= ~o;
            }
            if (i = l, i = Je() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Nh(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = Ml(qn.bind(null, e, St, dn), i);
              break;
            }
            qn(e, St, dn);
            break;
          case 5:
            qn(e, St, dn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return jt(e, Je()), e.callbackNode === n ? Pc.bind(null, e) : null;
  }
  function ja(e, t) {
    var n = hi;
    return e.current.memoizedState.isDehydrated && (Qn(e, t).flags |= 256), e = Ns(e, t), e !== 2 && (t = St, St = n, t !== null && Ea(t)), e;
  }
  function Ea(e) {
    St === null ? St = e : St.push.apply(St, e);
  }
  function _h(e) {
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
  function Ln(e, t) {
    for (t &= ~ka, t &= ~ks, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Ft(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function Mc(e) {
    if ((Me & 6) !== 0) throw Error(s(327));
    Nr();
    var t = Ai(e, 0);
    if ((t & 1) === 0) return jt(e, Je()), null;
    var n = Ns(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = nl(e);
      i !== 0 && (t = i, n = ja(e, i));
    }
    if (n === 1) throw n = di, Qn(e, 0), Ln(e, t), jt(e, Je()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, qn(e, St, dn), jt(e, Je()), null;
  }
  function Na(e, t) {
    var n = Me;
    Me |= 1;
    try {
      return e(t);
    } finally {
      Me = n, Me === 0 && (Er = Je() + 500, Ji && Nn());
    }
  }
  function Gn(e) {
    Rn !== null && Rn.tag === 0 && (Me & 6) === 0 && Nr();
    var t = Me;
    Me |= 1;
    var n = Ot.transition, i = ze;
    try {
      if (Ot.transition = null, ze = 1, e) return e();
    } finally {
      ze = i, Ot.transition = n, Me = t, (Me & 6) === 0 && Nn();
    }
  }
  function _a() {
    Pt = jr.current, Ke(jr);
  }
  function Qn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, nh(n)), et !== null) for (n = et.return; n !== null; ) {
      var i = n;
      switch (Ol(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && Yi();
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
    if (lt = e, et = e = An(e.current, null), ct = Pt = t, nt = 0, di = null, ka = ks = Kn = 0, St = hi = null, Hn !== null) {
      for (t = 0; t < Hn.length; t++) if (n = Hn[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var l = i.next, o = n.pending;
        if (o !== null) {
          var h = o.next;
          o.next = l, i.next = h;
        }
        n.pending = i;
      }
      Hn = null;
    }
    return e;
  }
  function Rc(e, t) {
    do {
      var n = et;
      try {
        if (Bl(), os.current = ds, us) {
          for (var i = qe.memoizedState; i !== null; ) {
            var l = i.queue;
            l !== null && (l.pending = null), i = i.next;
          }
          us = !1;
        }
        if (Wn = 0, st = tt = qe = null, li = !1, ai = 0, ya.current = null, n === null || n.return === null) {
          nt = 1, di = t, et = null;
          break;
        }
        e: {
          var o = e, h = n.return, v = n, k = t;
          if (t = ct, v.flags |= 32768, k !== null && typeof k == "object" && typeof k.then == "function") {
            var T = k, I = v, O = I.tag;
            if ((I.mode & 1) === 0 && (O === 0 || O === 11 || O === 15)) {
              var A = I.alternate;
              A ? (I.updateQueue = A.updateQueue, I.memoizedState = A.memoizedState, I.lanes = A.lanes) : (I.updateQueue = null, I.memoizedState = null);
            }
            var b = tc(h);
            if (b !== null) {
              b.flags &= -257, nc(b, h, v, o, t), b.mode & 1 && ec(o, T, t), t = b, k = T;
              var G = t.updateQueue;
              if (G === null) {
                var Q = /* @__PURE__ */ new Set();
                Q.add(k), t.updateQueue = Q;
              } else G.add(k);
              break e;
            } else {
              if ((t & 1) === 0) {
                ec(o, T, t), Ta();
                break e;
              }
              k = Error(s(426));
            }
          } else if (Ge && v.mode & 1) {
            var Ze = tc(h);
            if (Ze !== null) {
              (Ze.flags & 65536) === 0 && (Ze.flags |= 256), nc(Ze, h, v, o, t), zl(xr(k, v));
              break e;
            }
          }
          o = k = xr(k, v), nt !== 4 && (nt = 2), hi === null ? hi = [o] : hi.push(o), o = h;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var E = Ju(o, k, t);
                Nu(o, E);
                break e;
              case 1:
                v = k;
                var x = o.type, N = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof x.getDerivedStateFromError == "function" || N !== null && typeof N.componentDidCatch == "function" && (Mn === null || !Mn.has(N)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var $ = Zu(o, v, t);
                  Nu(o, $);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        Ac(n);
      } catch (J) {
        t = J, et === n && n !== null && (et = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Cc() {
    var e = ys.current;
    return ys.current = ds, e === null ? ds : e;
  }
  function Ta() {
    (nt === 0 || nt === 3 || nt === 2) && (nt = 4), lt === null || (Kn & 268435455) === 0 && (ks & 268435455) === 0 || Ln(lt, ct);
  }
  function Ns(e, t) {
    var n = Me;
    Me |= 2;
    var i = Cc();
    (lt !== e || ct !== t) && (dn = null, Qn(e, t));
    do
      try {
        Th();
        break;
      } catch (l) {
        Rc(e, l);
      }
    while (!0);
    if (Bl(), Me = n, ys.current = i, et !== null) throw Error(s(261));
    return lt = null, ct = 0, nt;
  }
  function Th() {
    for (; et !== null; ) Lc(et);
  }
  function Ph() {
    for (; et !== null && !Zf(); ) Lc(et);
  }
  function Lc(e) {
    var t = $c(e.alternate, e, Pt);
    e.memoizedProps = e.pendingProps, t === null ? Ac(e) : et = t, ya.current = null;
  }
  function Ac(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = wh(n, t, Pt), n !== null) {
          et = n;
          return;
        }
      } else {
        if (n = xh(n, t), n !== null) {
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
  function qn(e, t, n) {
    var i = ze, l = Ot.transition;
    try {
      Ot.transition = null, ze = 1, Mh(e, t, n, i);
    } finally {
      Ot.transition = l, ze = i;
    }
    return null;
  }
  function Mh(e, t, n, i) {
    do
      Nr();
    while (Rn !== null);
    if ((Me & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (ud(e, o), e === lt && (et = lt = null, ct = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || xs || (xs = !0, Fc(Mi, function() {
      return Nr(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = Ot.transition, Ot.transition = null;
      var h = ze;
      ze = 1;
      var v = Me;
      Me |= 4, ya.current = null, jh(e, n), jc(n, e), qd(Tl), $i = !!_l, Tl = _l = null, e.current = n, Eh(n), ed(), Me = v, ze = h, Ot.transition = o;
    } else e.current = n;
    if (xs && (xs = !1, Rn = e, Ss = l), o = e.pendingLanes, o === 0 && (Mn = null), rd(n.stateNode), jt(e, Je()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], i(l.value, { componentStack: l.stack, digest: l.digest });
    if (ws) throw ws = !1, e = xa, xa = null, e;
    return (Ss & 1) !== 0 && e.tag !== 0 && Nr(), o = e.pendingLanes, (o & 1) !== 0 ? e === Sa ? pi++ : (pi = 0, Sa = e) : pi = 0, Nn(), null;
  }
  function Nr() {
    if (Rn !== null) {
      var e = xo(Ss), t = Ot.transition, n = ze;
      try {
        if (Ot.transition = null, ze = 16 > e ? 16 : e, Rn === null) var i = !1;
        else {
          if (e = Rn, Rn = null, Ss = 0, (Me & 6) !== 0) throw Error(s(331));
          var l = Me;
          for (Me |= 4, K = e.current; K !== null; ) {
            var o = K, h = o.child;
            if ((K.flags & 16) !== 0) {
              var v = o.deletions;
              if (v !== null) {
                for (var k = 0; k < v.length; k++) {
                  var T = v[k];
                  for (K = T; K !== null; ) {
                    var I = K;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        fi(8, I, o);
                    }
                    var O = I.child;
                    if (O !== null) O.return = I, K = O;
                    else for (; K !== null; ) {
                      I = K;
                      var A = I.sibling, b = I.return;
                      if (yc(I), I === T) {
                        K = null;
                        break;
                      }
                      if (A !== null) {
                        A.return = b, K = A;
                        break;
                      }
                      K = b;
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
                  fi(9, o, o.return);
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
                    gs(9, v);
                }
              } catch (J) {
                Xe(v, v.return, J);
              }
              if (v === h) {
                K = null;
                break e;
              }
              var $ = v.sibling;
              if ($ !== null) {
                $.return = v.return, K = $;
                break e;
              }
              K = v.return;
            }
          }
          if (Me = l, Nn(), qt && typeof qt.onPostCommitFiberRoot == "function") try {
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
  function Ic(e, t, n) {
    t = xr(n, t), t = Ju(e, t, 1), e = Tn(e, t, 1), t = yt(), e !== null && (zr(e, 1, t), jt(e, t));
  }
  function Xe(e, t, n) {
    if (e.tag === 3) Ic(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Ic(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Mn === null || !Mn.has(i))) {
          e = xr(n, e), e = Zu(t, e, 1), t = Tn(t, e, 1), e = yt(), t !== null && (zr(t, 1, e), jt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Rh(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = yt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ct & n) === n && (nt === 4 || nt === 3 && (ct & 130023424) === ct && 500 > Je() - wa ? Qn(e, 0) : ka |= n), jt(e, t);
  }
  function Oc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Li, Li <<= 1, (Li & 130023424) === 0 && (Li = 4194304)));
    var n = yt();
    e = un(e, t), e !== null && (zr(e, t, n), jt(e, n));
  }
  function Ch(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Oc(e, n);
  }
  function Lh(e, t) {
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
    i !== null && i.delete(t), Oc(e, n);
  }
  var $c;
  $c = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || kt.current) xt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return xt = !1, kh(e, t, n);
      xt = (e.flags & 131072) !== 0;
    }
    else xt = !1, Ge && (t.flags & 1048576) !== 0 && mu(t, es, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        ms(e, t), e = t.pendingProps;
        var l = hr(t, dt.current);
        kr(t, n), l = Xl(null, t, i, e, l, n);
        var o = Jl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, wt(i) ? (o = !0, Xi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, bl(t), l.updater = hs, t.stateNode = l, l._reactInternals = t, ia(t, i, e, n), t = oa(null, t, i, !0, o, n)) : (t.tag = 0, Ge && o && Il(t), gt(null, t, l, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (ms(e, t), e = t.pendingProps, l = i._init, i = l(i._payload), t.type = i, l = t.tag = Ih(i), e = Bt(i, e), l) {
            case 0:
              t = aa(null, t, i, e, n);
              break e;
            case 1:
              t = oc(null, t, i, e, n);
              break e;
            case 11:
              t = rc(null, t, i, e, n);
              break e;
            case 14:
              t = ic(null, t, i, Bt(i.type, e), n);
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
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Bt(i, l), oc(e, t, i, l, n);
      case 3:
        e: {
          if (uc(t), e === null) throw Error(s(387));
          i = t.pendingProps, o = t.memoizedState, l = o.element, Eu(e, t), ls(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.element, o.isDehydrated) if (o = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = xr(Error(s(423)), t), t = cc(e, t, i, n, l);
            break e;
          } else if (i !== l) {
            l = xr(Error(s(424)), t), t = cc(e, t, i, n, l);
            break e;
          } else for (Tt = Sn(t.stateNode.containerInfo.firstChild), _t = t, Ge = !0, Dt = null, n = Su(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (vr(), i === l) {
              t = fn(e, t, n);
              break e;
            }
            gt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Tu(t), e === null && Fl(t), i = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, h = l.children, Pl(i, l) ? h = null : o !== null && Pl(i, o) && (t.flags |= 32), ac(e, t), gt(e, t, h, n), t.child;
      case 6:
        return e === null && Fl(t), null;
      case 13:
        return fc(e, t, n);
      case 4:
        return Wl(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = gr(t, null, i, n) : gt(e, t, i, n), t.child;
      case 11:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Bt(i, l), rc(e, t, i, l, n);
      case 7:
        return gt(e, t, t.pendingProps, n), t.child;
      case 8:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return gt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, l = t.pendingProps, o = t.memoizedProps, h = l.value, He(rs, i._currentValue), i._currentValue = h, o !== null) if (zt(o.value, h)) {
            if (o.children === l.children && !kt.current) {
              t = fn(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var v = o.dependencies;
            if (v !== null) {
              h = o.child;
              for (var k = v.firstContext; k !== null; ) {
                if (k.context === i) {
                  if (o.tag === 1) {
                    k = cn(-1, n & -n), k.tag = 2;
                    var T = o.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var I = T.pending;
                      I === null ? k.next = k : (k.next = I.next, I.next = k), T.pending = k;
                    }
                  }
                  o.lanes |= n, k = o.alternate, k !== null && (k.lanes |= n), Vl(
                    o.return,
                    n,
                    t
                  ), v.lanes |= n;
                  break;
                }
                k = k.next;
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
        return i = t.type, l = Bt(i, t.pendingProps), l = Bt(i.type, l), ic(e, t, i, l, n);
      case 15:
        return sc(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : Bt(i, l), ms(e, t), t.tag = 1, wt(i) ? (e = !0, Xi(t)) : e = !1, kr(t, n), Yu(t, i, l), ia(t, i, l, n), oa(null, t, i, !0, e, n);
      case 19:
        return hc(e, t, n);
      case 22:
        return lc(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Fc(e, t) {
    return vo(e, t);
  }
  function Ah(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function $t(e, t, n, i) {
    return new Ah(e, t, n, i);
  }
  function Pa(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ih(e) {
    if (typeof e == "function") return Pa(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Be) return 11;
      if (e === be) return 14;
    }
    return 2;
  }
  function An(e, t) {
    var n = e.alternate;
    return n === null ? (n = $t(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function _s(e, t, n, i, l, o) {
    var h = 2;
    if (i = e, typeof e == "function") Pa(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case de:
        return Yn(n.children, l, o, t);
      case W:
        h = 8, l |= 8;
        break;
      case le:
        return e = $t(12, n, t, l | 2), e.elementType = le, e.lanes = o, e;
      case Fe:
        return e = $t(13, n, t, l), e.elementType = Fe, e.lanes = o, e;
      case Ae:
        return e = $t(19, n, t, l), e.elementType = Ae, e.lanes = o, e;
      case Te:
        return Ts(n, l, o, t);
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
          case be:
            h = 14;
            break e;
          case Ue:
            h = 16, i = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = $t(h, n, t, l), t.elementType = e, t.type = i, t.lanes = o, t;
  }
  function Yn(e, t, n, i) {
    return e = $t(7, e, i, t), e.lanes = n, e;
  }
  function Ts(e, t, n, i) {
    return e = $t(22, e, i, t), e.elementType = Te, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ma(e, t, n) {
    return e = $t(6, e, null, t), e.lanes = n, e;
  }
  function Ra(e, t, n) {
    return t = $t(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Oh(e, t, n, i, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = rl(0), this.expirationTimes = rl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = rl(0), this.identifierPrefix = i, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Ca(e, t, n, i, l, o, h, v, k) {
    return e = new Oh(e, t, n, v, k), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = $t(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, bl(o), e;
  }
  function $h(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ee, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function zc(e) {
    if (!e) return En;
    e = e._reactInternals;
    e: {
      if (zn(e) !== e || e.tag !== 1) throw Error(s(170));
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
      if (wt(n)) return du(e, n, t);
    }
    return t;
  }
  function Dc(e, t, n, i, l, o, h, v, k) {
    return e = Ca(n, i, !0, e, l, o, h, v, k), e.context = zc(null), n = e.current, i = yt(), l = Cn(n), o = cn(i, l), o.callback = t ?? null, Tn(n, o, l), e.current.lanes = l, zr(e, l, i), jt(e, i), e;
  }
  function Ps(e, t, n, i) {
    var l = t.current, o = yt(), h = Cn(l);
    return n = zc(n), t.context === null ? t.context = n : t.pendingContext = n, t = cn(o, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = Tn(l, t, h), e !== null && (Ht(e, l, h, o), ss(e, l, h)), h;
  }
  function Ms(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Bc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function La(e, t) {
    Bc(e, t), (e = e.alternate) && Bc(e, t);
  }
  function Fh() {
    return null;
  }
  var Uc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Aa(e) {
    this._internalRoot = e;
  }
  Rs.prototype.render = Aa.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Ps(e, t, null, null);
  }, Rs.prototype.unmount = Aa.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Gn(function() {
        Ps(null, e, null, null);
      }), t[sn] = null;
    }
  };
  function Rs(e) {
    this._internalRoot = e;
  }
  Rs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Eo();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < kn.length && t !== 0 && t < kn[n].priority; n++) ;
      kn.splice(n, 0, e), n === 0 && To(e);
    }
  };
  function Ia(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Cs(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Vc() {
  }
  function zh(e, t, n, i, l) {
    if (l) {
      if (typeof i == "function") {
        var o = i;
        i = function() {
          var T = Ms(h);
          o.call(T);
        };
      }
      var h = Dc(t, i, e, 0, null, !1, !1, "", Vc);
      return e._reactRootContainer = h, e[sn] = h.current, Jr(e.nodeType === 8 ? e.parentNode : e), Gn(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof i == "function") {
      var v = i;
      i = function() {
        var T = Ms(k);
        v.call(T);
      };
    }
    var k = Ca(e, 0, !1, null, null, !1, !1, "", Vc);
    return e._reactRootContainer = k, e[sn] = k.current, Jr(e.nodeType === 8 ? e.parentNode : e), Gn(function() {
      Ps(t, k, n, i);
    }), k;
  }
  function Ls(e, t, n, i, l) {
    var o = n._reactRootContainer;
    if (o) {
      var h = o;
      if (typeof l == "function") {
        var v = l;
        l = function() {
          var k = Ms(h);
          v.call(k);
        };
      }
      Ps(t, h, e, l);
    } else h = zh(n, t, e, l, i);
    return Ms(h);
  }
  So = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Fr(t.pendingLanes);
          n !== 0 && (il(t, n | 1), jt(t, Je()), (Me & 6) === 0 && (Er = Je() + 500, Nn()));
        }
        break;
      case 13:
        Gn(function() {
          var i = un(e, 1);
          if (i !== null) {
            var l = yt();
            Ht(i, e, 1, l);
          }
        }), La(e, 1);
    }
  }, sl = function(e) {
    if (e.tag === 13) {
      var t = un(e, 134217728);
      if (t !== null) {
        var n = yt();
        Ht(t, e, 134217728, n);
      }
      La(e, 134217728);
    }
  }, jo = function(e) {
    if (e.tag === 13) {
      var t = Cn(e), n = un(e, t);
      if (n !== null) {
        var i = yt();
        Ht(n, e, t, i);
      }
      La(e, t);
    }
  }, Eo = function() {
    return ze;
  }, No = function(e, t) {
    var n = ze;
    try {
      return ze = e, t();
    } finally {
      ze = n;
    }
  }, Fn = function(e, t, n) {
    switch (t) {
      case "input":
        if (X(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var l = qi(i);
              if (!l) throw Error(s(90));
              H(i), X(i, l);
            }
          }
        }
        break;
      case "textarea":
        rt(e, n);
        break;
      case "select":
        t = n.value, t != null && Ce(e, !!n.multiple, t, !1);
    }
  }, oo = Na, uo = Gn;
  var Dh = { usingClientEntryPoint: !1, Events: [ti, fr, qi, lo, ao, Na] }, mi = { findFiberByHostInstance: Dn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Bh = { bundleType: mi.bundleType, version: mi.version, rendererPackageName: mi.rendererPackageName, rendererConfig: mi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Y.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = po(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: mi.findFiberByHostInstance || Fh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var As = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!As.isDisabled && As.supportsFiber) try {
      Ri = As.inject(Bh), qt = As;
    } catch {
    }
  }
  return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Dh, Et.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ia(t)) throw Error(s(200));
    return $h(e, t, null, n);
  }, Et.createRoot = function(e, t) {
    if (!Ia(e)) throw Error(s(299));
    var n = !1, i = "", l = Uc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Ca(e, 1, !1, null, null, n, !1, i, l), e[sn] = t.current, Jr(e.nodeType === 8 ? e.parentNode : e), new Aa(t);
  }, Et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = po(t), e = e === null ? null : e.stateNode, e;
  }, Et.flushSync = function(e) {
    return Gn(e);
  }, Et.hydrate = function(e, t, n) {
    if (!Cs(t)) throw Error(s(200));
    return Ls(null, e, t, !0, n);
  }, Et.hydrateRoot = function(e, t, n) {
    if (!Ia(e)) throw Error(s(405));
    var i = n != null && n.hydratedSources || null, l = !1, o = "", h = Uc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = Dc(t, null, e, 1, n ?? null, l, !1, o, h), e[sn] = t.current, Jr(e), i) for (e = 0; e < i.length; e++) n = i[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Rs(t);
  }, Et.render = function(e, t, n) {
    if (!Cs(t)) throw Error(s(200));
    return Ls(null, e, t, !1, n);
  }, Et.unmountComponentAtNode = function(e) {
    if (!Cs(e)) throw Error(s(40));
    return e._reactRootContainer ? (Gn(function() {
      Ls(null, null, e, !1, function() {
        e._reactRootContainer = null, e[sn] = null;
      });
    }), !0) : !1;
  }, Et.unstable_batchedUpdates = Na, Et.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!Cs(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return Ls(e, t, n, !1, i);
  }, Et.version = "18.3.1-next-f1338f8080-20240426", Et;
}
var Yc;
function qh() {
  if (Yc) return Fa.exports;
  Yc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (r) {
        console.error(r);
      }
  }
  return a(), Fa.exports = Qh(), Fa.exports;
}
var Xc;
function Yh() {
  if (Xc) return Is;
  Xc = 1;
  var a = qh();
  return Is.createRoot = a.createRoot, Is.hydrateRoot = a.hydrateRoot, Is;
}
var Xh = Yh();
const Jh = /audio\s*session|category/i, Zh = /fully active|not active|inactive|focus|detached/i;
function gf(a, r = globalThis.navigator) {
  const s = a;
  if (s?.name !== "InvalidStateError" || !yf(r)) return !1;
  const u = typeof s.message == "string" ? s.message : "";
  return Jh.test(u) ? !0 : !Zh.test(u);
}
function yf(a) {
  return a?.audioSession;
}
function Ka(a, r) {
  try {
    return a.type = r, !0;
  } catch {
    return !1;
  }
}
function kf(a) {
  try {
    return a.type;
  } catch {
    return "";
  }
}
let Hs = null;
function Jc(a) {
  a.ended || (a.ended = !0, Hs === a && (Hs = null), a.page?.removeEventListener?.("pagehide", a.leave), kf(a.session) === a.expected && Ka(a.session, !a.previous || a.previous === "play-and-record" ? "auto" : a.previous));
}
function ep(a = globalThis.navigator, r = globalThis) {
  const s = yf(a);
  if (!s) {
    let m = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      m = !0;
    }, get released() {
      return m;
    } };
  }
  let u = Hs;
  if (!u || u.ended || u.session !== s) {
    const m = { session: s, page: r, previous: kf(s), expected: "", holders: 0, ended: !1, leave: () => Jc(m) };
    r?.addEventListener?.("pagehide", m.leave), u = Hs = m;
  }
  const c = u;
  c.holders++, Ka(s, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !Ka(s, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && Jc(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const tp = (() => {
  const a = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], r = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, m = 7, p = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], g = ["e", "B", "G", "D", "A", "E"], y = ["ohut e", "B", "G", "D", "A", "paksu E"], S = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], w = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], _ = {
    mp: {
      name: "mollipentatoninen",
      base: S,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: S,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: S,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: S,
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
  }, L = 0, R = M.rail, P = 42, D = 54, B = 34, V = 11, Y = (L + R) / 2, fe = P + (u.length - 1) * B + 30, Ee = (z) => R + z * D, de = (z) => z === 0 ? Y : Ee(z) - D / 2, W = (z) => P + z * B;
  let le = 0;
  function we({ count: z, cell: ee, row: H, firstY: ne, dimmed: ue = [] }) {
    const q = M.rail, se = q + z * ee, X = ne - H * 0.46, he = ne + H * 5.46, pe = (_e) => q + (_e - 0.5) * ee, Se = "neck-" + ++le;
    let Ce = `<defs><linearGradient id="${Se}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${M.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Se}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${M.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${q}" y="${X}" width="${z * ee}" height="${he - X}" rx="3" fill="url(#${Se}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let _e = 1; _e <= z; _e++) {
      const Ve = q + _e * ee, rt = _e % 12 === 0;
      Ce += `<text x="${pe(_e)}" y="${X - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${_e}</text>
        <line x1="${Ve}" y1="${X}" x2="${Ve}" y2="${he}" stroke="${M.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ce += `<rect x="${q}" y="${X}" width="4" height="${he - X}" rx="1.5" fill="url(#${Se}-nut)"/>`;
    for (const _e of M.markers.filter((Ve) => Ve <= z))
      for (const Ve of _e % 12 ? [2.5] : [1.5, 3.5])
        Ce += `<circle cx="${pe(_e)}" cy="${ne + Ve * H}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return g.forEach((_e, Ve) => {
      const rt = ne + Ve * H;
      Ce += `<line x1="${q}" x2="${se}" y1="${rt}" y2="${rt}" stroke="${M.string}" stroke-width="${1 + Ve * 0.32}" opacity="${ue[Ve] ? ".35" : 0.49 + Ve * 0.06}"/>`;
    }), Ce;
  }
  function Pe(z, ee, H) {
    const ne = r.indexOf(a[z][0]) + Number(H.slice(-1)) - 1, ue = ne % r.length, q = s[ue] + 12 * Math.floor(ne / r.length), se = z + ee - q;
    return r[ue] + (se < 0 ? "♭" : "♯").repeat(Math.abs(se));
  }
  function Be(z) {
    return [...z.base, ...z.add].sort((ee, H) => ee[0] - H[0]);
  }
  function Fe(z, ee, H) {
    const ne = ee + (H ? 1 : 0), ue = p[ne % p.length], q = Math.min(...ue.map(([Se]) => Se)), se = Math.max(...ue.map(([, Se]) => Se));
    let pe = (z - c % 12 + 12) % 12 - (H ? 8 : 5) + 12 * Math.floor(ne / p.length);
    return q + pe < 0 && (pe += 12), se + pe > d.pentatonic && (pe -= 12), {
      strings: ue.map((Se) => Se.map((Ce) => Ce + pe)),
      start: q + pe,
      end: se + pe
    };
  }
  function Ae(z, ee, H) {
    const ne = H[ee], ue = (z + ne - c % 12 + 12) % 12, q = c + ue - ne, se = u.map((X, he) => {
      const pe = ee + (u.length - 1 - he) * 3;
      return [pe, pe + 1, pe + 2].map((Se) => {
        const Ce = Math.floor(Se / H.length), _e = H[Se % H.length];
        return q + _e + 12 * Ce - X;
      });
    });
    return {
      strings: se,
      start: Math.min(...se.map((X) => X[0])),
      end: Math.max(...se.map((X) => X.at(-1)))
    };
  }
  function be(z, ee) {
    const H = [], ne = Math.ceil(-z.end / 12) * 12;
    for (let q = ne; z.start + q <= ee; q += 12) {
      const se = z.strings.map((he) => he.map((pe) => pe + q).filter((pe) => pe >= 0 && pe <= ee)), X = se.flat();
      H.push({
        strings: se,
        start: Math.min(...X),
        end: Math.max(...X),
        partial: z.start + q < 0 || z.end + q > ee
      });
    }
    const ue = H.filter((q) => !q.partial);
    return ue.length ? ue : H;
  }
  function Ue(z) {
    return Be(z).length === m;
  }
  function Te(z, ee, H) {
    const ne = Ue(ee);
    z.querySelector('[value="3nps"]').disabled = !ne, z.value = ne ? H ?? "3nps" : "pentatonic";
  }
  function F(z, ee, H, ne, ue) {
    const q = Be(ee).map(([se]) => se);
    return ne.map((se) => {
      const X = se - 1, he = H === "3nps" ? Ae(z, X, q) : Fe(z, X, ee.base === w), pe = ue === void 0 ? [he] : be(he, ue);
      return { number: se, positions: pe };
    });
  }
  function Z(z, ee) {
    const H = z.getBoundingClientRect(), ne = z.querySelectorAll(ee);
    let ue = 1 / 0;
    ne.forEach((q) => {
      const se = q.getBoundingClientRect();
      let X = 0;
      se.left < H.left ? X = se.left - H.left - 8 : se.right > H.right && (X = se.right - H.right + 8), Math.abs(X) < Math.abs(ue) && (ue = X);
    }), Number.isFinite(ue) && (z.scrollLeft += ue);
  }
  function U(z, ee = !1) {
    const H = z === "3nps" ? m : p.length;
    return Array.from({ length: H }, (ne, ue) => {
      const q = ue + 1;
      return '<label class="box-toggle" data-box="' + q + '"><input type="checkbox" value="' + q + '"' + (ee && ue === 0 ? " checked" : "") + "> Boksi " + q + "</label>";
    }).join("");
  }
  function j(z, ee) {
    const H = Be(ee), ne = new Map(H.map(([q, se]) => [q, Pe(z, q, se)])), ue = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return H.flatMap(([q, se]) => ue.flatMap(({ suffix: X, base: he }) => {
      const pe = he.map(([Se]) => ne.get((q + Se) % 12));
      return pe.every(Boolean) ? {
        root: (z + q) % 12,
        degree: Number(String(se).replace(/\D/g, "")),
        name: pe[0] + X,
        notes: pe,
        base: he,
        add: []
      } : [];
    }));
  }
  function C(z, ee) {
    const H = z.base.map(([q]) => (z.root + q) % 12), ne = u.map((q) => {
      const se = [];
      for (let X = 0; X <= ee; X++) {
        const he = (q + X) % 12;
        H.includes(he) && se.push({ fret: X, pitch: he });
      }
      return se;
    }), ue = [];
    for (let q = 0; q <= ne.length - 3; q++)
      for (const se of ne[q])
        for (const X of ne[q + 1])
          if (se.pitch !== X.pitch)
            for (const he of ne[q + 2]) {
              if (he.pitch === se.pitch || he.pitch === X.pitch) continue;
              const pe = [se.fret, X.fret, he.fret], Se = Math.min(...pe), Ce = Math.max(...pe);
              if (Ce - Se > 3) continue;
              const _e = Array(u.length).fill(null);
              _e.splice(q, 3, ...pe), ue.push({ strings: _e, low: Se, high: Ce });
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
  function ge(z, ee) {
    const H = ae[z + ":" + ee];
    if (H) return { frets: H, barre: null };
    let ne = null;
    return ce.forEach(({ string: ue, openPC: q, shapes: se }) => {
      const X = se[ee];
      if (!X) return;
      let he = (z - q + 12) % 12;
      if (he + Math.min(...X.filter((Ce) => Ce !== null)) < 0 && (he += 12), ne && ne.fret <= he) return;
      const pe = X.map((Ce) => Ce === null ? null : he + Ce), Se = he > 0 && X.at(-1) === 0 ? { fret: he, from: ue, to: X.length - 1 } : null;
      ne = { fret: he, frets: pe, barre: Se };
    }), ne && { frets: ne.frets, barre: ne.barre };
  }
  function ye(z, { frets: ee, barre: H }, ne) {
    const pe = [...u].reverse(), Se = ee.filter((Ie) => Ie > 0), _e = !Se.length || Math.max(...Se) <= 4 && (ee.includes(0) || Math.min(...Se) === 1) ? 1 : Math.min(...Se), Ve = (Ie) => 24 + Ie * 14, rt = (Ie) => 30 + (Ie - _e) * 18 + 18 / 2, tn = 102;
    let vt = '<svg class="chord-svg" viewBox="0 0 108 ' + (tn + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ne + "-ote paksusta kielestä ohueen: " + ee.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      vt += '<line class="' + (Ie === 0 && _e === 1 ? "nut" : "fret") + '" x1="' + Ve(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + Ve(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return ee.forEach((Ie, Ye) => {
      vt += '<line class="string" x1="' + Ve(Ye) + '" y1="30" x2="' + Ve(Ye) + '" y2="' + tn + '"/>';
    }), _e > 1 && (vt += '<text class="fret-label" x="15" y="' + (rt(_e) + 4) + '">' + _e + "</text>"), H && (vt += '<rect class="barre" x="' + (Ve(H.from) - 6.5) + '" y="' + (rt(H.fret) - 6.5) + '" width="' + ((H.to - H.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ee.forEach((Ie, Ye) => {
      if (Ie === null) {
        vt += '<text class="marker" x="' + Ve(Ye) + '" y="22">×</text>';
        return;
      }
      const Mt = (pe[Ye] + Ie) % 12 === z;
      if (Ie === 0) {
        vt += '<circle class="open' + (Mt ? " root-open" : "") + '" cx="' + Ve(Ye) + '" cy="18" r="4.5"/>';
        return;
      }
      H && Ie === H.fret && Ye >= H.from && Ye <= H.to && !Mt || (vt += '<circle class="' + (Mt ? "root" : "tone") + '" cx="' + Ve(Ye) + '" cy="' + rt(Ie) + '" r="6.5"/>');
    }), vt + "</svg>";
  }
  function Ne(z, ee) {
    const H = new URLSearchParams(location.search), ne = a.indexOf(H.get("toonikka")), ue = H.get("asteikko");
    return {
      rootPC: ne === -1 ? z : ne,
      scaleId: Object.hasOwn(_, ue) ? ue : ee
    };
  }
  function xe(z, ee, H) {
    return z + "?" + new URLSearchParams({ toonikka: a[ee], asteikko: H });
  }
  function Re(z, ee, H, {
    boxes: ne = [],
    onlyBoxNotes: ue = !1,
    automatic: q = !0,
    focusDegree: se = "",
    grip: X = null,
    barre: he = null,
    label: pe = a[z] + " " + ee.name,
    notes: Se = null,
    targets: Ce = !1,
    muteFret: _e = null
  } = {}) {
    const rt = Ee(H) + 2, tn = q ? 680 : Math.ceil(rt * 0.64), vt = ne.flatMap(($e) => $e.positions), Ie = {};
    ee.base.forEach(([$e, ve]) => Ie[(z + $e) % 12] = { deg: ve, added: !1 }), ee.add.forEach(([$e, ve]) => Ie[(z + $e) % 12] = { deg: ve, added: !0 });
    const Ye = u.map(($e, ve) => !!X && X[ve] === null), Mt = !!X && _e !== null, Kt = y.filter(($e, ve) => Ye[ve]).reverse(), nn = pe + ". " + H + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Kt.length ? " Soittamatta jäävät kielet: " + Kt.join(", ") + "." : "");
    let Oe = '<svg viewBox="0 0 ' + rt + " " + fe + '" style="min-width:' + tn + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ce ? "group" : "img") + '" aria-label="' + nn + '">';
    if (Oe += we({
      count: H,
      cell: D,
      row: B,
      firstY: P,
      dimmed: Ye.map(($e) => $e && !Mt)
    }), ne.forEach(({ number: $e, positions: ve }) => {
      ve.forEach((me) => {
        const it = me.partial ? "box-highlight box-partial" : "box-highlight";
        Oe += '<g class="' + it + '" data-box="' + $e + '" aria-hidden="true">';
        const ot = me.strings.find((Rt) => Rt.length), rn = (de(ot[0]) + de(ot.at(-1))) / 2;
        Oe += '<text class="box-number" x="' + rn + '" y="' + (fe - 2) + '">' + $e + "</text>", me.strings.forEach((Rt, Fn) => {
          if (!Rt.length) return;
          const Gt = de(Rt[0]) - 16, Qt = de(Rt.at(-1)) - de(Rt[0]) + 32;
          Oe += '<rect class="box-band" x="' + Gt + '" y="' + (W(Fn) - 14) + '" width="' + Qt + '" height="28" rx="14"/>';
        }), Oe += "</g>";
      });
    }), u.forEach(($e, ve) => {
      const me = W(ve);
      Ye[ve] && !Mt ? Oe += '<text class="muted-mark" x="' + Y + '" y="' + (me + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[ve] && _e === 0 || (Oe += '<line x1="' + (L + 4) + '" y1="' + me + '" x2="' + (R - 4) + '" y2="' + me + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Oe += '<text x="7" y="' + (me + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + g[ve] + "</text>";
    }), X && he && he.fret >= 1 && he.fret <= H) {
      const $e = W(he.from), ve = W(he.to), me = Math.min($e, ve) - 6, it = Math.max($e, ve) + 6;
      Oe += '<rect class="barre-indicator" x="' + (de(he.fret) - 7) + '" y="' + me + '" width="14" height="' + (it - me) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ce && (Oe += '<g class="fret-targets">', u.forEach(($e, ve) => {
      for (let me = 0; me <= H; me++) {
        const it = me ? y[ve] + "-kieli, " + me + ". nauha" : "vapaa " + y[ve] + "-kieli", ot = me ? D : R;
        Oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ve + '" data-fret="' + me + '" data-midi="' + ($e + me) + '" aria-label="' + it + '" x="' + (de(me) - ot / 2) + '" y="' + (W(ve) - B / 2) + '" width="' + ot + '" height="' + B + '" fill="transparent"/>';
      }
    }), Oe += "</g>"), (Se ?? []).forEach(({ string: $e, fret: ve, label: me, kind: it }) => {
      Oe += '<g class="octave-note octave-' + it + '">', Oe += '<circle cx="' + de(ve) + '" cy="' + W($e) + '" r="' + V + '"/>', Oe += '<text x="' + de(ve) + '" y="' + (W($e) + 3.5) + '" font-size="' + (me.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + me + "</text>", Oe += "</g>";
    }), X && (Oe += '<g class="grip-notes">'), (Se ? [] : u).forEach(($e, ve) => {
      for (let me = 0; me <= H; me++) {
        const it = ($e + me) % 12;
        if (!(it in Ie) || X && X[ve] !== me || ue && !vt.some(({ strings: Qt }) => {
          const rr = Qt[ve];
          return rr.length > 0 && me >= rr[0] && me <= rr.at(-1);
        })) continue;
        const ot = Ie[it], rn = ot.deg === "1", Rt = ot.added ? "#f0a13c" : rn ? "#4b2fd6" : "#6d4aff", Fn = ot.added ? "#1a1430" : "#fff";
        ot.deg === se && (Oe += '<circle class="focus-note" cx="' + de(me) + '" cy="' + W(ve) + '" r="14.5"/>');
        const Gt = X ? ' data-string="' + (ve + 1) + '" data-fret="' + me + '" data-degree="' + ot.deg + '"' : "";
        Oe += "<circle" + Gt + ' cx="' + de(me) + '" cy="' + W(ve) + '" r="' + V + '" fill="' + Rt + '" stroke="' + (rn ? "#fff" : "#1a1430") + '" stroke-width="' + (rn ? 2.5 : 1) + '"/>', Oe += '<text x="' + de(me) + '" y="' + (W(ve) + 3.5) + '" font-size="' + (ot.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Fn + '" text-anchor="middle">' + ot.deg + "</text>";
      }
    }), X && (Oe += "</g>"), Mt && Ye.forEach(($e, ve) => {
      if (!$e) return;
      const me = de(_e), it = W(ve);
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
    scaleTriads: j,
    triadGrips: C,
    chordGrip: ge,
    renderChordDiagram: ye,
    selectionFromURL: Ne,
    selectionHref: xe,
    renderBoard: Re,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: Ue,
    syncBoxSystem: Te,
    fingeringBoxes: F,
    boxOptions: U,
    revealPositions: Z
  };
})();
globalThis.MusicMapFretboard = tp;
function Ba(a) {
  return 440 * Math.pow(2, (a - 69) / 12);
}
function np(a) {
  return 69 + 12 * Math.log2(a / 440);
}
function rp(a) {
  const r = np(a), s = Math.round(r), u = (r - s) * 100;
  return { midi: s, cents: u };
}
const Mr = globalThis.MusicMapFretboard, ip = (a) => (a % 12 + 12) % 12, sp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], lp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ap = (a, r = !1, s = !1) => (r ? lp : sp)[ip(a)] + (s ? Math.floor(a / 12) - 1 : ""), bs = ["ohut E", "B", "G", "D", "A", "paksu E"], op = (a) => a === 0 ? "vapaa kieli" : `${a}. nauha`, up = (a, r) => ({ string: a, fret: r, midi: Mr.OPEN_PITCHES[a] + r });
function cp(a, r, s) {
  return [...a].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, s - r + 1) }, (c, d) => up(u, r + d)));
}
const gi = (a) => `${a.string}:${a.fret}`, fp = 4e3;
class Ua extends Error {
  name = "MicSetupError";
}
async function dp(a, r) {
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
  }, u = ep();
  let c;
  try {
    c = await hp(s, u);
  } catch (m) {
    throw u.release(), m;
  }
  if (u.released)
    throw c.getTracks().forEach((m) => m.stop()), new Ua("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = r ? r() : new AudioContext(), d.state !== "running") {
      let S;
      await Promise.race([
        d.resume(),
        new Promise((w, _) => {
          S = setTimeout(() => _(new Ua("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), fp);
        })
      ]).finally(() => clearTimeout(S));
    }
    const m = d.createMediaStreamSource(c), p = d, g = c.getAudioTracks?.()[0] ?? c.getTracks()[0], y = g?.getSettings?.() ?? {};
    return {
      context: d,
      source: m,
      stream: c,
      label: g?.label ?? "",
      deviceId: y.deviceId ?? "",
      channelCount: y.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((S) => S.stop()), m.disconnect(), r || p.close().catch(() => {
        }), u.release();
      }
    };
  } catch (m) {
    throw c.getTracks().forEach((p) => p.stop()), r || await d?.close().catch(() => {
    }), u.release(), m;
  }
}
async function hp(a, r) {
  try {
    return await navigator.mediaDevices.getUserMedia(a);
  } catch (s) {
    if (!gf(s) || !r.retryWithPlayAndRecord()) throw s;
    return navigator.mediaDevices.getUserMedia(a);
  }
}
async function pp() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((r) => r.kind === "audioinput" && r.deviceId) : [];
}
var Va, Zc;
function mp() {
  if (Zc) return Va;
  Zc = 1;
  function a(r) {
    if (this.size = r | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = r << 1;
    for (var s = new Array(this.size * 2), u = 0; u < s.length; u += 2) {
      const y = Math.PI * u / this.size;
      s[u] = Math.cos(y), s[u + 1] = -Math.sin(y);
    }
    this.table = s;
    for (var c = 0, d = 1; this.size > d; d <<= 1)
      c++;
    this._width = c % 2 === 0 ? c - 1 : c, this._bitrev = new Array(1 << this._width);
    for (var m = 0; m < this._bitrev.length; m++) {
      this._bitrev[m] = 0;
      for (var p = 0; p < this._width; p += 2) {
        var g = this._width - p - 2;
        this._bitrev[m] |= (m >>> p & 3) << g;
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
    var s = this._out, u = this._csize, c = this._width, d = 1 << c, m = u / d << 1, p, g, y = this._bitrev;
    if (m === 4)
      for (p = 0, g = 0; p < u; p += m, g++) {
        const P = y[g];
        this._singleTransform2(p, P, d);
      }
    else
      for (p = 0, g = 0; p < u; p += m, g++) {
        const P = y[g];
        this._singleTransform4(p, P, d);
      }
    var S = this._inv ? -1 : 1, w = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      m = u / d << 1;
      var _ = m >>> 2;
      for (p = 0; p < u; p += m)
        for (var M = p + _, L = p, R = 0; L < M; L += 2, R += d) {
          const P = L, D = P + _, B = D + _, V = B + _, Y = s[P], fe = s[P + 1], Ee = s[D], de = s[D + 1], W = s[B], le = s[B + 1], we = s[V], Pe = s[V + 1], Be = Y, Fe = fe, Ae = w[R], be = S * w[R + 1], Ue = Ee * Ae - de * be, Te = Ee * be + de * Ae, F = w[2 * R], Z = S * w[2 * R + 1], U = W * F - le * Z, j = W * Z + le * F, C = w[3 * R], ae = S * w[3 * R + 1], ce = we * C - Pe * ae, ge = we * ae + Pe * C, ye = Be + U, Ne = Fe + j, xe = Be - U, Re = Fe - j, z = Ue + ce, ee = Te + ge, H = S * (Ue - ce), ne = S * (Te - ge), ue = ye + z, q = Ne + ee, se = ye - z, X = Ne - ee, he = xe + ne, pe = Re - H, Se = xe - ne, Ce = Re + H;
          s[P] = ue, s[P + 1] = q, s[D] = he, s[D + 1] = pe, s[B] = se, s[B + 1] = X, s[V] = Se, s[V + 1] = Ce;
        }
    }
  }, a.prototype._singleTransform2 = function(s, u, c) {
    const d = this._out, m = this._data, p = m[u], g = m[u + 1], y = m[u + c], S = m[u + c + 1], w = p + y, _ = g + S, M = p - y, L = g - S;
    d[s] = w, d[s + 1] = _, d[s + 2] = M, d[s + 3] = L;
  }, a.prototype._singleTransform4 = function(s, u, c) {
    const d = this._out, m = this._data, p = this._inv ? -1 : 1, g = c * 2, y = c * 3, S = m[u], w = m[u + 1], _ = m[u + c], M = m[u + c + 1], L = m[u + g], R = m[u + g + 1], P = m[u + y], D = m[u + y + 1], B = S + L, V = w + R, Y = S - L, fe = w - R, Ee = _ + P, de = M + D, W = p * (_ - P), le = p * (M - D), we = B + Ee, Pe = V + de, Be = Y + le, Fe = fe - W, Ae = B - Ee, be = V - de, Ue = Y - le, Te = fe + W;
    d[s] = we, d[s + 1] = Pe, d[s + 2] = Be, d[s + 3] = Fe, d[s + 4] = Ae, d[s + 5] = be, d[s + 6] = Ue, d[s + 7] = Te;
  }, a.prototype._realTransform4 = function() {
    var s = this._out, u = this._csize, c = this._width, d = 1 << c, m = u / d << 1, p, g, y = this._bitrev;
    if (m === 4)
      for (p = 0, g = 0; p < u; p += m, g++) {
        const me = y[g];
        this._singleRealTransform2(p, me >>> 1, d >>> 1);
      }
    else
      for (p = 0, g = 0; p < u; p += m, g++) {
        const me = y[g];
        this._singleRealTransform4(p, me >>> 1, d >>> 1);
      }
    var S = this._inv ? -1 : 1, w = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      m = u / d << 1;
      var _ = m >>> 1, M = _ >>> 1, L = M >>> 1;
      for (p = 0; p < u; p += m)
        for (var R = 0, P = 0; R <= L; R += 2, P += d) {
          var D = p + R, B = D + M, V = B + M, Y = V + M, fe = s[D], Ee = s[D + 1], de = s[B], W = s[B + 1], le = s[V], we = s[V + 1], Pe = s[Y], Be = s[Y + 1], Fe = fe, Ae = Ee, be = w[P], Ue = S * w[P + 1], Te = de * be - W * Ue, F = de * Ue + W * be, Z = w[2 * P], U = S * w[2 * P + 1], j = le * Z - we * U, C = le * U + we * Z, ae = w[3 * P], ce = S * w[3 * P + 1], ge = Pe * ae - Be * ce, ye = Pe * ce + Be * ae, Ne = Fe + j, xe = Ae + C, Re = Fe - j, z = Ae - C, ee = Te + ge, H = F + ye, ne = S * (Te - ge), ue = S * (F - ye), q = Ne + ee, se = xe + H, X = Re + ue, he = z - ne;
          if (s[D] = q, s[D + 1] = se, s[B] = X, s[B + 1] = he, R === 0) {
            var pe = Ne - ee, Se = xe - H;
            s[V] = pe, s[V + 1] = Se;
            continue;
          }
          if (R !== L) {
            var Ce = Re, _e = -z, Ve = Ne, rt = -xe, tn = -S * ue, vt = -S * ne, Ie = -S * H, Ye = -S * ee, Mt = Ce + tn, Kt = _e + vt, nn = Ve + Ye, Oe = rt - Ie, $e = p + M - R, ve = p + _ - R;
            s[$e] = Mt, s[$e + 1] = Kt, s[ve] = nn, s[ve + 1] = Oe;
          }
        }
    }
  }, a.prototype._singleRealTransform2 = function(s, u, c) {
    const d = this._out, m = this._data, p = m[u], g = m[u + c], y = p + g, S = p - g;
    d[s] = y, d[s + 1] = 0, d[s + 2] = S, d[s + 3] = 0;
  }, a.prototype._singleRealTransform4 = function(s, u, c) {
    const d = this._out, m = this._data, p = this._inv ? -1 : 1, g = c * 2, y = c * 3, S = m[u], w = m[u + c], _ = m[u + g], M = m[u + y], L = S + _, R = S - _, P = w + M, D = p * (w - M), B = L + P, V = R, Y = -D, fe = L - P, Ee = R, de = D;
    d[s] = B, d[s + 1] = 0, d[s + 2] = V, d[s + 3] = Y, d[s + 4] = fe, d[s + 5] = 0, d[s + 6] = Ee, d[s + 7] = de;
  }, Va;
}
var vp = mp();
const gp = /* @__PURE__ */ Vh(vp);
class xi {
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
    return new xi(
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
    return new xi(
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
    return new xi(r, (s) => Array(s));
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
    this._inputLength = r, this._fft = new gp(wp(2 * r)), this._bufferSupplier = s, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function yp(a) {
  const r = [];
  let s = !1, u = -1 / 0, c = -1;
  for (let d = 1; d < a.length - 1; d++)
    a[d - 1] <= 0 && a[d] > 0 ? (s = !0, c = d, u = a[d]) : a[d - 1] > 0 && a[d] <= 0 ? (s = !1, c !== -1 && r.push(c)) : s && a[d] > u && (u = a[d], c = d);
  return r;
}
function kp(a, r) {
  const [s, u, c] = [a - 1, a, a + 1], [d, m, p] = [r[s], r[u], r[c]], g = d / 2 - m + p / 2, y = -(d / 2) * (u + c) + m * (s + c) - p / 2 * (s + u), S = d * u * c / 2 - m * s * c + p * s * u / 2, w = -y / (2 * g), _ = g * w * w + y * w + S;
  return [w, _];
}
class Si {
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
    return new Si(r, (s) => new Float32Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(r) {
    return new Si(r, (s) => new Float64Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(r) {
    return new Si(r, (s) => Array(s));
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
    this._autocorrelator = new xi(r, s), this._nsdfBuffer = s(r);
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
    const u = yp(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((g) => this._nsdfBuffer[g])), d = u.find(
      (g) => this._nsdfBuffer[g] >= this._clarityThreshold * c
    ), [m, p] = kp(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [s / m, Math.min(p, 1)];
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
function wp(a) {
  return a--, a |= a >> 1, a |= a >> 2, a |= a >> 4, a |= a >> 8, a |= a >> 16, a++, a;
}
function xp(a) {
  const r = a * 0.17;
  let s = 2048;
  for (; s < r && s < 32768; ) s *= 2;
  return s;
}
const Sp = 0.05, jp = 1.5;
class Ep {
  constructor(r, s = {}) {
    this.mic = r, this.opts = s;
    const u = r.context, c = xp(u.sampleRate), d = Math.max(1, Math.min(2, r.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), r.source.connect(this.splitter));
    for (let m = 0; m < (this.splitter ? d : 1); m++) {
      const p = u.createAnalyser();
      p.fftSize = c, p.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(p, m) : r.source.connect(p), this.analysers.push(p), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * Sp))), this.detector = Si.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Np();
  onset = new wf();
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
      minFreq: m = 70,
      maxFreq: p = 1450,
      onFrame: g,
      onStableNote: y
    } = this.opts, S = this.analysers.map((de, W) => (de.getFloatTimeDomainData(this.buffers[W]), ef(this.buffers[W], this.buffers[W].length - this.shortLength))), w = S.indexOf(Math.max(...S));
    w !== this.channel && S[w] > (S[this.channel] ?? 0) * jp && (this.channel = w);
    const _ = this.buffers[this.channel], M = S[this.channel], L = _p(_, _.length - this.shortLength), R = { rms: M, peak: L, channel: this.channel, levels: S }, P = M < u, D = this.onset.feed(M, r, u);
    if (P && ef(_, 0) < u) {
      this.gate.feed(null, r, c, !0, !1), g?.({ ...R, status: "silent" });
      return;
    }
    const [B, V] = this.detector.findPitch(_, this.mic.context.sampleRate);
    if (!isFinite(B) || V < s) {
      this.gate.feed(null, r, c, P, D), g?.({ ...R, status: P ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if (B < m || B > p) {
      this.gate.feed(null, r, c, P, D), g?.({ ...R, status: "out-of-range", frequency: B, clarity: V });
      return;
    }
    const { midi: Y, cents: fe } = rp(B);
    if (Math.abs(fe) > d) {
      this.gate.feed(null, r, c, P, D), g?.({ ...R, status: "off-pitch", frequency: B, clarity: V, midi: Y, cents: fe });
      return;
    }
    g?.({ ...R, status: "pitch", frequency: B, clarity: V, midi: Y, cents: fe });
    const Ee = this.gate.feed(Y, r, c, P, D);
    Ee !== null && y?.({ midi: Y, frequency: B, cents: fe, clarity: V, timestamp: r, heldMs: Ee.heldMs });
  }
}
class Np {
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
    const m = s - this.current.since;
    return m < u ? null : (this.armed = !1, this.current = null, { midi: r, heldMs: m });
  }
}
class wf {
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
function ef(a, r = 0) {
  const s = Math.max(0, r);
  let u = 0;
  for (let c = s; c < a.length; c++) u += a[c] * a[c];
  return Math.sqrt(u / Math.max(1, a.length - s));
}
function _p(a, r = 0) {
  let s = 0;
  for (let u = Math.max(0, r); u < a.length; u++) {
    const c = Math.abs(a[u]);
    c > s && (s = c);
  }
  return s;
}
const Ds = (a) => a > 0 ? Math.max(-90, 20 * Math.log10(a)) : -90;
let Pr;
function xf() {
  return (!Pr || Pr.state === "closed") && (Pr = new AudioContext()), Pr;
}
function Tp() {
  const a = Pr;
  Pr = void 0, a?.close().catch(() => {
  });
}
const Sf = (a) => a instanceof Error ? a.name : "";
function Pp(a) {
  const r = Sf(a);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(r) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : r === "NotFoundError" || r === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : r === "NotReadableError" || r === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : r === "MicSetupError" ? a.message : gf(a) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Mp {
  constructor(r = (s) => dp(s, xf)) {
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
    let d, m = !1;
    try {
      d = await this.opener(r || void 0);
    } catch (p) {
      if (!r || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Sf(p))) throw p;
      d = await this.opener(void 0), m = !0;
    }
    if (c !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Ep(d, { ...s });
      const p = () => {
        this.mic === d && (this.stop(), u());
      }, g = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((y) => y.addEventListener("ended", p, { once: !0, signal: g.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && p();
      }, { signal: g.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: m };
    } catch (p) {
      throw this.stop(), p;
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
function Rp(a) {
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
function jf(a) {
  const r = a instanceof Error ? a.message : "";
  return r === "reference-audio-resume-timeout" || r === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : a instanceof Error && a.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class tf {
  constructor(r = xf) {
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
    const m = Array.from({ length: 12 }, (y, S) => 1 / (S + 1) ** 1.3), p = c.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    return r.forEach((y, S) => {
      const w = c.createOscillator(), _ = c.createGain(), M = c.currentTime + 0.05 + S * 0.8;
      p ? w.setPeriodicWave(p) : w.type = "triangle", w.frequency.value = Ba(y), _.gain.setValueAtTime(0, M), _.gain.linearRampToValueAtTime(0.22, M + 0.012), _.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), w.connect(_), _.connect(d), w.start(M), w.stop(M + 0.72), s && this.noteTimers.push(setTimeout(() => {
        u === this.token && s(S);
      }, 50 + S * 800));
    }), !await new Promise((y) => {
      this.settle = y, this.timer = setTimeout(() => y(!0), r.length * 800 + 350);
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
    const d = this.token, m = this.provide();
    if (await Ha(m), d !== this.token) return !1;
    const p = 60 / Math.max(40, Math.min(140, s)), g = m.createGain();
    g.connect(m.destination), this.master = g;
    const y = Array.from({ length: 12 }, (L, R) => 1 / (R + 1) ** 1.3), S = m.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), w = m.currentTime + 0.05;
    let _ = 0;
    return r.forEach((L, R) => {
      if (!Number.isFinite(L.beat) || L.beat < 0 || !Number.isFinite(L.duration) || L.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const P = w + L.beat * p, D = L.duration * p, B = P + Math.max(0.08, D * 0.94), V = m.createOscillator(), Y = m.createGain();
      S ? V.setPeriodicWave(S) : V.type = "triangle", V.frequency.value = Ba(L.midi), Y.gain.setValueAtTime(0, P), Y.gain.linearRampToValueAtTime(0.22, P + 0.012), Y.gain.exponentialRampToValueAtTime(1e-3, B - 0.01), V.connect(Y), Y.connect(g), V.start(P), V.stop(B), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(R);
      }, 50 + L.beat * p * 1e3));
      const fe = r[R + 1]?.beat ?? 1 / 0;
      c && fe > L.beat + L.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + L.beat * p * 1e3 + D * 1e3)), _ = Math.max(_, L.beat + L.duration);
    }), !await new Promise((L) => {
      this.settle = L, this.timer = setTimeout(() => L(!0), 50 + _ * p * 1e3 + 150);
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
    const m = d.createGain();
    m.connect(d.destination), this.master = m;
    const p = Array.from({ length: 12 }, (R, P) => 1 / (P + 1) ** 1.3), g = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    let y = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (R) => {
      c === this.token && Number.isFinite(R) && (y = 60 / Math.max(40, Math.min(140, R)));
    };
    const S = 1.6;
    let w = d.currentTime + 0.05, _ = 0;
    const M = [], L = () => {
      if (c === this.token) {
        if (w < d.currentTime - 0.02) {
          const R = Math.ceil((d.currentTime - w) / y);
          w += R * y, _ = (_ + R) % r.length, M.length = 0;
        }
        for (; w < d.currentTime + S; ) {
          const R = r[_], P = _, D = w, B = d.createOscillator(), V = d.createGain();
          g ? B.setPeriodicWave(g) : B.type = "triangle", B.frequency.value = Ba(R), V.gain.setValueAtTime(0, D), V.gain.linearRampToValueAtTime(0.22, D + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, D + y * 0.975), B.connect(V), V.connect(m), B.start(D), B.stop(D + y * 0.985), M.push({ at: D, index: P }), w += y, _ = (_ + 1) % r.length;
        }
        for (; M.length && M[0].at <= d.currentTime + 0.01; ) {
          const R = M.shift();
          s?.(R.index);
        }
      }
    };
    return L(), this.loopTick = setInterval(L, 25), new Promise((R) => {
      this.settle = R;
    });
  }
}
const Cp = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), Lp = 0.25;
class nf {
  constructor(r) {
    this.opts = r;
  }
  opts;
  onset = new wf();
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
    const { minRms: u, stabilityMs: c, releaseMs: d = 120, gapMs: m = 80 } = this.opts, p = r.rms < u, g = this.onset.feed(r.rms, s, u);
    if (p ? (this.quietSince ??= s, s - this.quietSince >= d && this.arm("quiet")) : (this.quietSince = null, g && this.arm("onset")), this.notePeak = Math.max(this.notePeak, r.rms), r.status !== "pitch" || r.midi === void 0)
      return this.current && s - this.current.seen > m && (this.current = null), this.reason = r.status === "pitch" ? "unclear" : r.status, null;
    const y = r.midi;
    let S = this.armedBy;
    if (!this.armed) {
      const M = this.previous;
      if (!M || y === M.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (Cp.has(Math.abs(y - M.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (r.rms < M.peak * Lp)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      S = "pitch-change";
    }
    (!this.current || this.current.midi !== y) && (this.current = { midi: y, since: s, seen: s, armedBy: S }, S === "pitch-change" && (this.notePeak = r.rms)), this.current.seen = s;
    const w = s - this.current.since;
    if (w < c)
      return this.reason = "stabilizing", null;
    const _ = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: y, peak: this.notePeak }, this.last = { midi: y, at: s, armedBy: _ }, this.count++, this.reason = null, { midi: y, frequency: r.frequency ?? 0, cents: r.cents ?? 0, clarity: r.clarity ?? 0, timestamp: s, heldMs: w, armedBy: _ };
  }
  arm(r) {
    this.armed = !0, this.armedBy = r, this.current = null, this.notePeak = 0;
  }
}
const tr = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function Ap(a, r, s) {
  return (u) => {
    const c = r.feed(u, s());
    a.onFrame(u, r.state()), c && a.onStable(c);
  };
}
class Ef {
  mic = new Mp();
  player = new tf();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new tf();
  minRms = tr.minRms;
  detector = new nf({ minRms: tr.minRms, stabilityMs: tr.stabilityMs });
  async openMic(r, s) {
    this.detector = new nf({ minRms: this.minRms, stabilityMs: tr.stabilityMs });
    const u = Ap(r, this.detector, () => performance.now());
    return this.mic.start(s, { ...tr, minRms: this.minRms, onFrame: u }, r.onEnded);
  }
  async listDevices() {
    return (await pp()).filter((s) => s.deviceId !== "default" && s.deviceId !== "communications").map((s, u) => ({ id: s.deviceId, label: s.label || `Äänitulo ${u + 1}` }));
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
const ke = (a) => ap(a, !1, !0), Ip = [64, 59, 55, 50, 45, 40], Nf = [0, 1, 2, 3, 4, 5], Op = 0, $p = 5, Tr = {
  guided: { autoplay: !0, showNotes: !0, memoryHints: !0, label: "Opastettu" },
  memory: { autoplay: !0, showNotes: !1, memoryHints: !0, label: "Muistista" },
  challenge: { autoplay: !0, showNotes: !1, memoryHints: !1, label: "Haaste" }
}, Zn = (a, r, s, u) => ({
  id: a,
  title: r,
  tip: u,
  spots: s.map(([c, d]) => ({ string: c, fret: d })),
  midi: s.map(([c, d]) => Ip[c] + d)
}), er = (a, r) => r.map((s) => [a, s]), yi = 1, Os = 2, Ws = 59, ki = Zn("opastus", "Opastus: kaksi säveltä", er(yi, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), De = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [yi], instruction: "Soita riffi B-kieleltä.", guidance: "guided", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Zn("b-kaari", "Ensimmäinen kaiku", er(yi, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Zn("b-vaihto", "Edestakaisin", er(yi, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Zn("b-takaisin", "Kaari takaisin", er(yi, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [Os], instruction: "Soita riffi G-kieleltä.", guidance: "guided", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Zn("g-nousu", "G-kielen kaari", er(Os, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Zn("g-toisto", "Kaksi samaa", er(Os, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Zn("g-hyppy", "Hyppy alas", er(Os, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
], Wt = De.flatMap((a) => a.riffs), _f = (a) => De.find((r) => r.riffs.some((s) => s.id === a));
function Tf(a) {
  const r = _f(a), s = r?.riffs.find((u) => u.id === a);
  return r && s ? { level: r, riff: s, number: r.riffs.indexOf(s) + 1 } : void 0;
}
const ro = (a) => `${bs[a.string]}-kieli, ${a.fret === 0 ? "vapaa kieli" : `${a.fret}. nauha`}`;
class Ga {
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
      const m = this.slots[s] === "red" ? "yellow" : "green";
      return this.slots[s] = m, this.position++, { type: "accepted", index: s, midi: c, complete: this.complete, mark: m };
    }
    const d = ((c - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, d && this.octaves++, this.slots[s] = "red", { type: "wrong", index: s, expected: u, played: c, octave: d };
  }
}
const Fp = 3;
class zp {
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
    return this.failed >= Fp;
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
    return this.absorb(), this.current = new Ga(this.expected, r, this.input), this.current;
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
class Dp {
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
const ba = ["practice", "success", "retry"], $s = (a) => a.midi.map(() => "pending"), ft = "board";
class Bp {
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
    if (!this.store.data.tutorialDone) return { riff: ki, tutorial: !0, level: De[0], riffNumber: 1, marks: $s(ki) };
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
    return Pf(this.store, r);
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
    const s = r.tutorial ? ki : r.riff;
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
    this.series = new zp(r.midi, ft), this.seriesRiff = r.id;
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
    ba.includes(this.state.phase) && this.playModel(!1);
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
      this.set({ modelPlaying: !1, playing: null, audioError: jf(c) + (r ? " Selain ei ehkä salli automaattista toistoa: paina Kuuntele riffi." : "") + " Voit harjoitella myös sävelvihjeiden avulla." });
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
    if (!ba.includes(this.state.phase)) return;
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
    return s !== "take" && !ba.includes(s) ? null : (this.audio.pluck(r), s === "take" ? this.answer(r) : "free");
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
    }, (m) => {
      this.round === d && this.state.phase === "take" && this.showResult(s, r, u, c, m);
    });
  }
  showResult(r, s, u, c, d) {
    if (this.set({ ...this.progressPatch(), failedAttempts: c }), r.id === ki.id) {
      u && (this.series = null), this.set({ phase: u ? "success" : "retry", feedback: { tone: u ? "good" : "info", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${De[0].name}: kolme riffiä ${De[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Soitit opastuksen loppuun. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä – yritä uudelleen tai harjoittele lisää." } });
      return;
    }
    const m = { flawless: u, wrong: s.wrongCount, firstPass: d.firstPass, firstStar: d.firstStar, newBest: d.newBest };
    if (!u) {
      const g = Tr[this.state.guidance].memoryHints && this.series.memoryActive;
      this.set({ phase: "retry", achievement: m, feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä – suoraan uudella otolla tai harjoittelemalla ensin lisää." + (d.newBest ? ` Uusi ennätys: ${Vp(s.wrongCount)}.` : "") + (g ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa otossa." : "") } });
      return;
    }
    this.newSeries(r);
    const p = this.record(r.id);
    this.set({ phase: "success", achievement: m, feedback: { tone: "good", text: s.hintUsed ? `Virheetön, vihjeen kanssa! Riffi läpäisty.${p.star ? "" : " Soita uudelleen ilman otossa pyydettyä vihjettä, niin saat tähden."}` : `Virheetön! Kaikki pallukat vihreinä – riffi läpäisty.${d.firstStar ? " Sait tähden." : ""}` } });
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
function Pf(a, r) {
  const s = a.data.stats.board[r];
  return { passed: (s?.passed ?? 0) > 0, star: (s?.solo ?? 0) > 0, best: s?.best ?? null, done: s?.done ?? 0 };
}
function Up(a) {
  const r = De.flatMap((s) => s.riffs).map((s) => Pf(a, s.id));
  return {
    level: a.run(ft).level,
    completed: a.completedLevels(ft),
    passed: r.filter((s) => s.passed).length,
    stars: r.filter((s) => s.star).length,
    total: r.length,
    started: a.data.tutorialDone || r.some((s) => s.done > 0)
  };
}
const Vp = (a) => a === 1 ? "vain yksi väärä sävel" : `vain ${a} väärää säveltä`, Qa = "writes", Mf = "writeRevision", Rf = "writeId", $n = 2e3, Hp = 5e3, io = 2e3;
let Xn;
function Ei() {
  if (Xn) return Xn;
  const a = new Promise((r, s) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(m);
    }, d = (g) => {
      c(), s(new Error(g));
    }, m = setTimeout(() => d("Selaintietokanta ei vastannut."), $n), p = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const g = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      g.onupgradeneeded = (y) => {
        u ? y.oldVersion === 0 && g.result.createObjectStore(Qa) : g.transaction?.abort();
      }, g.onsuccess = () => {
        const y = g.result;
        if (!u) {
          y.close();
          return;
        }
        c(), y.onversionchange = y.onclose = () => {
          y.close(), Xn === a && (Xn = void 0);
        }, r(y);
      }, g.onerror = g.onblocked = p;
    } catch {
      p();
    }
  });
  return Xn = a, a.catch(() => {
    Xn === a && (Xn = void 0);
  }), a;
}
const bp = new Uint32Array([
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
function mn(a) {
  const r = new TextEncoder().encode(a), s = r.length + 9 + 63 >>> 6, u = new Uint32Array(s * 16);
  for (let p = 0; p < r.length; p++) u[p >>> 2] |= r[p] << 24 - (p & 3) * 8;
  u[r.length >>> 2] |= 128 << 24 - (r.length & 3) * 8;
  const c = r.length * 8;
  u[s * 16 - 1] = c >>> 0, u[s * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), m = new Uint32Array(64);
  for (let p = 0; p < s; p++) {
    for (let P = 0; P < 16; P++) m[P] = u[p * 16 + P];
    for (let P = 16; P < 64; P++) {
      const D = m[P - 15], B = m[P - 2];
      m[P] = m[P - 16] + ((D >>> 7 | D << 25) ^ (D >>> 18 | D << 14) ^ D >>> 3) + m[P - 7] + ((B >>> 17 | B << 15) ^ (B >>> 19 | B << 13) ^ B >>> 10);
    }
    let g = d[0], y = d[1], S = d[2], w = d[3], _ = d[4], M = d[5], L = d[6], R = d[7];
    for (let P = 0; P < 64; P++) {
      const D = R + ((_ >>> 6 | _ << 26) ^ (_ >>> 11 | _ << 21) ^ (_ >>> 25 | _ << 7)) + (_ & M ^ ~_ & L) + bp[P] + m[P] | 0, B = ((g >>> 2 | g << 30) ^ (g >>> 13 | g << 19) ^ (g >>> 22 | g << 10)) + (g & y ^ g & S ^ y & S) | 0;
      R = L, L = M, M = _, _ = w + D | 0, w = S, S = y, y = g, g = D + B | 0;
    }
    d[0] += g, d[1] += y, d[2] += S, d[3] += w, d[4] += _, d[5] += M, d[6] += L, d[7] += R;
  }
  return Array.from(d, (p) => p.toString(16).padStart(8, "0")).join("");
}
function Rr(a) {
  try {
    const r = JSON.parse(a ?? "null"), s = r?.[Mf];
    return {
      version: r?.version,
      id: r?.[Rf],
      revision: Number.isSafeInteger(s) && s > 0 ? s : void 0
    };
  } catch {
    return {};
  }
}
function Fs(a, r, s) {
  return r === void 0 ? a : { ...a, [Mf]: r, [Rf]: s };
}
function Wp(a) {
  return a ? "revision" in a ? { last: { ...a, version: Rr(a.raw ?? null).version } } : a : {};
}
function Bs(a, r) {
  return a.revision === r.revision && a.id === r.id;
}
class Kp extends Error {
}
function en() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Qs(a, r, s, u) {
  return new Promise((c, d) => {
    const m = s - Date.now();
    if (m <= 0) {
      d(en());
      return;
    }
    const p = a.transaction(Qa, "readwrite", { durability: "strict" });
    let g = !0, y;
    const S = () => {
      g = !1, clearTimeout(_);
    }, w = (M) => {
      if (g) {
        S();
        try {
          p.abort();
        } catch {
        }
        d(M);
      }
    }, _ = setTimeout(() => w(en()), m);
    p.oncomplete = () => {
      g && (S(), c(y));
    }, p.onabort = () => {
      g && (S(), d(p.error ?? en()));
    };
    try {
      const M = p.objectStore(Qa), L = M.get(r);
      L.onsuccess = () => {
        if (g) {
          if (Date.now() >= s) {
            w(en());
            return;
          }
          try {
            y = u(Wp(L.result), M);
          } catch (R) {
            w(R);
          }
        }
      };
    } catch (M) {
      w(M);
    }
  });
}
function so(a, r) {
  if (a === null) return "tyhja";
  let s;
  try {
    s = JSON.parse(a);
  } catch {
    return "rikkinainen";
  }
  return !s || typeof s != "object" || Array.isArray(s) ? "rikkinainen" : r ? r.includes(s.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function Gp(a, r) {
  const s = new Set((a.known ?? []).map((c) => c.digest)), u = a.confirmed?.predecessor;
  return u && s.add(u), r !== void 0 && s.add(mn(r)), s;
}
function qa(a, r, s, u, c) {
  if (s === r) return { kind: "ajantasainen" };
  if (s === null) return { kind: "puuttuu" };
  const d = mn(s);
  if (Gp(a, c).has(d)) return { kind: "vanhempi", digest: d };
  const m = a.kept?.find((g) => g.digest === d);
  if (m) return { kind: m.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const p = so(s, u);
  return { kind: p === "tunnettu" ? "eriava" : p === "tyhja" ? "puuttuu" : p, digest: d };
}
const Ya = (a) => a === "eriava" || a === "tuntematon" || a === "rikkinainen";
function Us(a, r, s, u, c) {
  const d = a ?? [];
  return d.some((m) => m.digest === s) ? d : [...d, { digest: s, raw: r, reason: u, at: Date.now(), revision: c }].slice(-3);
}
function Wa(a, ...r) {
  let s = a ?? [];
  for (const u of r)
    u && !s.some((c) => c.digest === u.digest) && (s = [...s, u]);
  return s.slice(-16);
}
function Xa(a, r, s, u) {
  const c = {
    raw: s,
    mirrored: r === "ajantasainen",
    mirror: r,
    kept: (a.kept ?? []).map(({ digest: d, reason: m, at: p, raw: g }) => ({ digest: d, reason: m, at: p, bytes: g.length }))
  };
  return a.ambiguous && (c.ambiguous = a.ambiguous), u && (c.unknown = u), c;
}
function nr(a) {
  const r = {};
  for (const [s, u] of Object.entries(a))
    u !== void 0 && !(Array.isArray(u) && !u.length) && (r[s] = u);
  return r;
}
function Cf(a, r, s) {
  const u = Rr(r), c = a.intent;
  let d = a.ambiguous;
  const m = Math.max(a.last?.revision ?? 0, c?.revision ?? 0, u.revision ?? 0), p = Date.now() - s >= io;
  if (c && Bs(c, u)) return { raw: r, floor: m, ambiguous: d };
  if (c) {
    if (!p) return { raw: r, floor: m, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: r === null ? null : mn(r), at: Date.now() };
  }
  const g = a.last;
  return !g || Bs(g, u) ? { raw: r, floor: m, ambiguous: d } : g.raw !== void 0 && Bs(g, Rr(g.raw)) ? { raw: g.raw, floor: m, ambiguous: d, predecessor: g.predecessor, authoritative: !0 } : p ? (d ??= { kind: "kuittaus", revision: g.revision, id: g.id, mirror: r === null ? null : mn(r), at: Date.now() }, { raw: r, floor: m, ambiguous: d }) : { raw: r, floor: m, ambiguous: d, wait: !0 };
}
const qs = /* @__PURE__ */ Symbol("näkyvyysraja");
function Lf(a, r) {
  try {
    return a.getItem(r);
  } catch {
    return;
  }
}
function Af(a, r, s, u = a.ambiguous) {
  return mn(JSON.stringify([
    a.confirmed?.revision,
    a.confirmed?.id,
    r,
    s,
    a.last,
    a.intent,
    a.kept,
    u && [u.kind, u.revision, u.id, u.mirror]
  ]));
}
function Qp(a, r, s, u, c, d, m, p) {
  const g = Lf(u, s);
  if (p.forget && g === void 0) throw en();
  const y = a.confirmed;
  let { kept: S, known: w, ambiguous: _ } = a, M, L;
  if (y) {
    if (M = y.raw, L = y.revision, g !== void 0) {
      const V = qa(a, y.raw, g, p.versions);
      Ya(V.kind) && (S = Us(S, g, V.digest, V.kind, y.revision));
    }
    w = Wa(
      w,
      { revision: y.revision, digest: y.digest ?? mn(y.raw) },
      y.predecessor ? { revision: 0, digest: y.predecessor } : void 0
    );
  } else {
    if (g === void 0) throw en();
    const V = Cf(a, g, m);
    if (V.wait) return qs;
    if ({ raw: M, floor: L, ambiguous: _ } = V, V.authoritative) {
      const Y = qa(a, M, g, p.versions, V.predecessor);
      Ya(Y.kind) && (S = Us(S, g, Y.digest, Y.kind, L));
    }
  }
  if (p.reset && (g === void 0 || Af(a, M, g, _) !== p.reset.snapshot))
    throw new Kp();
  const R = M === null ? null : (p.reset ? void 0 : y?.digest) ?? mn(M);
  !y && R && (w = Wa(w, { revision: Rr(M).revision ?? 0, digest: R }));
  const P = so(M, p.versions);
  if (p.replace !== void 0 ? p.replace !== R : P === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const D = Math.max(L, Rr(M).revision ?? 0, _?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(D)) throw en();
  const B = c(M, D, d);
  if (B === void 0) {
    const V = nr(y ? { ...a, kept: S, known: a.known } : { ...a, intent: _ && a.intent ? void 0 : a.intent, ambiguous: _, kept: S });
    return JSON.stringify(V) !== JSON.stringify(nr(a)) && r.put(V, s), { raw: M };
  }
  if (!Bs({ revision: D, id: d }, Rr(B))) throw en();
  if (M !== null && (P === "tuntematon" || P === "rikkinainen") && (S = Us(S, M, R, P, L)), p.forget) {
    const V = [...a.kept ?? [], ...S ?? []].filter((Y) => Y.reason !== "tuntematon");
    w = Wa(w, ...V.map((Y) => ({ revision: 0, digest: Y.digest }))), S = void 0, _ = void 0;
  }
  return r.put(nr({
    confirmed: { revision: D, id: d, raw: B, predecessor: R, mirrored: !1, digest: mn(B) },
    known: w,
    kept: S,
    ambiguous: _
  }), s), { raw: B };
}
const If = /* @__PURE__ */ Symbol("julkaise uudelleen");
function qp(a, r, s, u, c, d) {
  const m = a.confirmed, p = Lf(u, s), g = (w, _, M, L, R) => {
    const P = Xa(w, _, M, R);
    return c.observeReset && (P.resetSnapshot = Af(w, M, L)), P;
  };
  if (!m) {
    if (p === void 0) throw en();
    const w = Cf(a, p, d), M = so(w.raw, c.versions) === "tuntematon" && w.raw !== null ? { digest: mn(w.raw), where: "tallenne" } : void 0;
    return w.wait && c.observeReset ? qs : g(
      { ...a, ambiguous: w.wait ? a.ambiguous : w.ambiguous },
      w.raw === p ? "ajantasainen" : "odottaa",
      w.raw,
      p,
      M
    );
  }
  if (p === void 0) return Xa(a, "lukuvirhe", m.raw);
  const y = qa(a, m.raw, p, c.versions);
  if (Ya(y.kind) && !a.kept?.some((w) => w.digest === y.digest))
    return r.put(nr({ ...a, kept: Us(a.kept, p, y.digest, y.kind, m.revision) }), s), If;
  if (y.kind === "tuntematon" && c.replace !== y.digest)
    return g(a, "tuntematon", m.raw, p, { digest: y.digest, where: "peili" });
  if (y.kind !== "ajantasainen")
    try {
      u.setItem(s, m.raw);
    } catch {
      return g(a, "odottaa", m.raw, p);
    }
  const S = m.mirrored ? a : { ...a, confirmed: { ...m, mirrored: !0 } };
  return S !== a && r.put(nr(S), s), g(S, "ajantasainen", m.raw, m.raw);
}
async function Ys(a, r, s, u, c = {}) {
  const d = Date.now();
  for (let m = 0; m < 3; ) {
    const p = await Qs(a, r, u, (g, y) => qp(g, y, r, s, c, d));
    if (p === qs)
      u = Math.max(u, d + io + $n), await Of(25);
    else if (p === If) m++;
    else return p;
  }
  throw en();
}
const Of = (a) => new Promise((r) => setTimeout(r, a));
function rf(a, r, s, u = {}) {
  return Ni(a, async () => {
    const c = await Ei();
    return Ys(c, a, r, Date.now() + $n, { versions: u.versions, observeReset: u.observeReset });
  }, s);
}
function zs(a, r, s, u, c = {}) {
  return Ni(a, async () => {
    const d = await Ei(), m = Date.now();
    let p = m + $n;
    const g = c.reset?.id ?? crypto.randomUUID();
    let y;
    for (; !y; ) {
      const S = await Qs(
        d,
        a,
        p,
        (w, _) => Qp(w, _, a, r, s, g, m, c)
      );
      S !== qs ? y = S : (p = Math.max(p, m + io + $n), await Of(25));
    }
    try {
      return await Ys(d, a, r, Math.max(p, Date.now() + 500), c);
    } catch {
      return { ...Xa({}, "odottaa", y.raw), unread: !0 };
    }
  }, u);
}
function Yp(a, r) {
  return Ni(a, async () => {
    const s = await Ei();
    return Qs(s, a, Date.now() + $n, (u) => ({ copies: u.kept ?? [], ambiguous: u.ambiguous }));
  }, r);
}
function Xp(a) {
  const r = { digests: a.kept.filter((s) => s.reason !== "tuntematon").map((s) => s.digest) };
  if (a.ambiguous) {
    const { kind: s, revision: u, id: c } = a.ambiguous;
    r.ambiguous = { kind: s, revision: u, id: c };
  }
  return r;
}
const Jp = (a, r) => a.kind === r.kind && a.revision === r.revision && a.id === r.id;
function Zp(a, r, s, u, c = {}) {
  return Ni(a, async () => {
    const d = await Ei(), m = Date.now() + $n, p = new Set(s.digests);
    return await Qs(d, a, m, (g, y) => {
      const S = g.kept?.filter((_) => !p.has(_.digest)), w = g.ambiguous && s.ambiguous && Jp(g.ambiguous, s.ambiguous) ? void 0 : g.ambiguous;
      (S?.length !== g.kept?.length || w !== g.ambiguous) && y.put(nr({ ...g, kept: S, ambiguous: w }), a);
    }), Ys(d, a, r, m, { versions: c.versions, observeReset: c.observeReset });
  }, u);
}
function em(a, r, s, u, c = {}) {
  return Ni(a, async () => {
    const d = await Ei();
    return Ys(d, a, r, Date.now() + $n, { versions: c.versions, observeReset: c.observeReset, replace: s });
  }, u);
}
async function Ni(a, r, s) {
  if (!s) return r();
  const u = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((m, p) => {
      d = setTimeout(() => {
        p(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, Hp), s.request(a, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return c = !0, clearTimeout(d), r().then(m, p);
      }).catch(p);
    });
  } catch (m) {
    if (clearTimeout(d), c || u.signal.aborted) throw m;
    return r();
  }
}
const tm = 4e3, sf = 12, nm = 1500;
function rm(a, r) {
  const s = a.left + a.stickyLeft, u = a.right;
  let c = 0;
  if (r.left < s ? c = r.left - s - sf : r.right > u && (c = r.right - u + sf), c === 0) return null;
  const d = Math.max(0, Math.min(a.maxScroll, a.scrollLeft + c));
  return Math.abs(d - a.scrollLeft) < 1 ? null : d;
}
function im(a, r) {
  return r.right <= a.left + a.stickyLeft || r.left >= a.right;
}
function sm(a, r, s, { stickySelector: u, enabled: c = !0, playback: d } = {}) {
  const m = te.useRef(0), p = te.useRef(!1), g = te.useRef(""), y = te.useRef(0), S = te.useRef(d);
  te.useEffect(() => {
    const w = a.current;
    if (!w || !c) return;
    const _ = () => {
      m.current = Date.now() + tm;
    }, M = () => {
      p.current = !0, _();
    }, L = () => {
      p.current && (p.current = !1, _());
    }, R = (P) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(P.key) && _();
    };
    return w.addEventListener("pointerdown", M, { passive: !0 }), w.addEventListener("touchstart", M, { passive: !0 }), w.addEventListener("wheel", _, { passive: !0 }), w.addEventListener("keydown", R), window.addEventListener("pointerup", L, { passive: !0 }), window.addEventListener("pointercancel", L, { passive: !0 }), window.addEventListener("touchend", L, { passive: !0 }), window.addEventListener("touchcancel", L, { passive: !0 }), () => {
      w.removeEventListener("pointerdown", M), w.removeEventListener("touchstart", M), w.removeEventListener("wheel", _), w.removeEventListener("keydown", R), window.removeEventListener("pointerup", L), window.removeEventListener("pointercancel", L), window.removeEventListener("touchend", L), window.removeEventListener("touchcancel", L);
    };
  }, [a, c]), te.useLayoutEffect(() => {
    const w = d !== void 0 && !!d && d !== S.current;
    S.current = d, w && !p.current && (m.current = 0);
  }, [d]), te.useLayoutEffect(() => {
    d === void 0 && g.current === "" && s !== "" && Date.now() - y.current > nm && !p.current && (m.current = 0), g.current !== "" && s === "" && (y.current = Date.now()), g.current = s;
    const w = a.current;
    if (!w || !c || !s || p.current || Date.now() < m.current) return;
    const _ = w.querySelector(r);
    if (!_ || u && _.closest(u)) return;
    const M = w.getBoundingClientRect(), L = _.getBoundingClientRect(), R = u ? w.querySelector(u) : null, P = R && getComputedStyle(R).position === "sticky" ? R.getBoundingClientRect().width : 0, D = {
      left: M.left,
      right: M.left + w.clientWidth,
      scrollLeft: w.scrollLeft,
      maxScroll: w.scrollWidth - w.clientWidth,
      stickyLeft: P
    }, B = rm(D, L);
    if (B === null) return;
    const Y = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || im(D, L);
    typeof w.scrollTo == "function" ? w.scrollTo({ left: B, behavior: Y ? "auto" : "smooth" }) : w.scrollLeft = B;
  }, [a, r, s, u, c, d]);
}
const lm = new Set(Mr.neckStyle.markers), am = Mr.STRING_NAMES;
function lf({ string: a }) {
  return /* @__PURE__ */ f.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ f.jsxs("span", { children: [
      a + 1,
      " · ",
      /* @__PURE__ */ f.jsx("strong", { children: am[a] })
    ] }),
    a === 0 ? /* @__PURE__ */ f.jsx("small", { children: "ohuin" }) : a === 5 ? /* @__PURE__ */ f.jsx("small", { children: "paksuin" }) : null
  ] });
}
const om = (a) => ({ "--string-thickness": 1.25 + a * 0.45 + "px" }), um = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function cm({ min: a, max: r }) {
  return /* @__PURE__ */ f.jsx("thead", { children: /* @__PURE__ */ f.jsxs("tr", { children: [
    /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: r - a + 1 }, (s, u) => {
      const c = a + u;
      return /* @__PURE__ */ f.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ f.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : lm.has(c) ? /* @__PURE__ */ f.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function fm({ area: a, marks: r = [], mutedStrings: s = [], disabled: u = !1, onAnswer: c, caption: d = "Otelauta", follow: m = "hints", playback: p }) {
  const { strings: g, min: y, max: S } = a, w = Math.max(1, y), _ = Math.max(0, S - w + 1), M = te.useMemo(() => {
    if (!_) return "";
    const W = 46, le = Mr.neckStyle.rail + (w - 1) * W, we = Mr.neckSurface({ count: S, cell: W, row: W, firstY: W / 2 }), Pe = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${le} 0 ${_ * W} ${6 * W}" preserveAspectRatio="none">${we}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(Pe)}")`;
  }, [w, _, S]), L = { "--cols": _, "--neck-surface": M }, [R, P] = te.useState({ string: Math.min(...g), fret: y }), D = te.useRef(null), B = new Map(r.map((W) => [gi(W), W])), V = r.map((W) => `${gi(W)}${W.kind}`).join(",");
  te.useEffect(() => {
    if (m !== "hints") return;
    const W = D.current, le = W?.querySelector(".target, .anchor");
    W && le && !le.matches("th.open-fret") && (W.scrollLeft += le.getBoundingClientRect().left - W.getBoundingClientRect().left - W.clientWidth / 2 + le.clientWidth / 2);
  }, [V, m]), te.useEffect(() => {
    m === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [m, y, S]);
  const Y = r.find((W) => W.kind === "playing");
  sm(D, ".playing", Y ? gi(Y) : "", { stickySelector: "tbody th", enabled: m === "playing", playback: p });
  const [fe, Ee] = te.useState({ left: !1, right: !1 });
  te.useEffect(() => {
    const W = D.current;
    if (!W) return;
    const le = () => {
      const Pe = W.scrollLeft > 2, Be = W.scrollLeft + W.clientWidth < W.scrollWidth - 2;
      Ee((Fe) => Fe.left === Pe && Fe.right === Be ? Fe : { left: Pe, right: Be });
    };
    le(), W.addEventListener("scroll", le, { passive: !0 });
    const we = typeof ResizeObserver > "u" ? null : new ResizeObserver(le);
    return we?.observe(W), () => {
      W.removeEventListener("scroll", le), we?.disconnect();
    };
  }, [V, y, S]);
  const de = g.includes(R.string) && R.fret >= y && R.fret <= S ? R : { string: Math.min(...g), fret: y };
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
      /* @__PURE__ */ f.jsx(cm, { min: w, max: S }),
      /* @__PURE__ */ f.jsx("tbody", { children: Mr.OPEN_PITCHES.map((W, le) => /* @__PURE__ */ f.jsxs("tr", { className: g.includes(le) ? "" : "unused", style: om(le), children: [
        y > 0 && /* @__PURE__ */ f.jsxs("th", { scope: "row", "aria-label": `${le + 1}. kieli: ${bs[le]}${s.includes(le) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ f.jsx(lf, { string: le }),
          s.includes(le) && /* @__PURE__ */ f.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        cp([le], y, S).map((we) => {
          const Pe = B.get(gi(we)), Be = `${bs[le]}-kieli, ${op(we.fret)}`, Fe = we.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ f.jsx(Fe, { scope: we.fret === 0 ? "row" : void 0, className: `${we.fret === 0 ? "open-fret " : ""}${Pe ? Pe.kind === "answer" ? "target" : Pe.kind : ""}`, children: /* @__PURE__ */ f.jsxs(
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
                const be = [...g].sort((Z, U) => Z - U), Ue = be.indexOf(le), Te = Ae.key === "ArrowUp" ? be[Math.max(0, Ue - 1)] : Ae.key === "ArrowDown" ? be[Math.min(be.length - 1, Ue + 1)] : le, F = Ae.key === "Home" ? y : Ae.key === "End" ? S : Math.max(y, Math.min(S, we.fret + (Ae.key === "ArrowRight" ? 1 : Ae.key === "ArrowLeft" ? -1 : 0)));
                Ae.currentTarget.closest("table")?.querySelector(`button[data-string="${Te}"][data-fret="${F}"]`)?.focus();
              },
              disabled: u || !g.includes(le),
              "aria-label": Be + (Pe ? `, ${um[Pe.kind]}${Pe.label ? " " + Pe.label : ""}` : ""),
              onClick: () => c?.(we),
              children: [
                we.fret === 0 && /* @__PURE__ */ f.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ f.jsx(lf, { string: le }),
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
const Cr = {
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
}, dm = "kitaraharjoittelija.html?polku=otelauta";
function hm(a) {
  const r = new URLSearchParams(a).get("tila");
  return r === "harjoitus" || r === "peli" ? r : null;
}
function Xs(a) {
  const r = typeof location > "u" ? void 0 : location, s = new URLSearchParams(), u = new URLSearchParams(r?.search).get("aihe");
  a && s.set("tila", a), u && s.set("aihe", u);
  const c = s.toString(), d = r?.pathname.split("/").pop() || "riffikaiku.html", m = a ? "" : "./" + d;
  return c ? m + "?" + c : m;
}
const pm = (a) => `${a ? Cr[a].title + " · " : ""}Riffikaiku (beta) – Musiikin kartta`, mm = { strings: Nf, min: Op, max: $p, fixed: "" };
function _i({ mode: a }) {
  return /* @__PURE__ */ f.jsxs("nav", { className: "riff-crumbs", "aria-label": "Sijainti", children: [
    /* @__PURE__ */ f.jsxs("a", { className: "riff-back", href: dm, children: [
      /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "←" }),
      " Takaisin harjoitusvalikkoon"
    ] }),
    a && /* @__PURE__ */ f.jsxs("ol", { children: [
      /* @__PURE__ */ f.jsx("li", { children: /* @__PURE__ */ f.jsx("a", { href: Xs(null), children: "Riffikaiku" }) }),
      /* @__PURE__ */ f.jsx("li", { "aria-current": "page", children: Cr[a].tag })
    ] })
  ] });
}
function Ar({ mode: a }) {
  return /* @__PURE__ */ f.jsx("p", { className: `riff-mode-tag ${a}`, "data-testid": "mode-tag", children: Cr[a].title });
}
function $f({ slots: a, label: r }) {
  return /* @__PURE__ */ f.jsx("ol", { className: "riff-slots", "aria-label": r, "data-testid": "slots", children: a.map((s, u) => /* @__PURE__ */ f.jsxs("li", { className: s.cls, "data-mark": s.mark, "aria-label": s.label, children: [
    /* @__PURE__ */ f.jsx("span", { className: "slot-note", "aria-hidden": "true", children: s.content }),
    s.symbol && /* @__PURE__ */ f.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: s.symbol })
  ] }, u)) });
}
function Ja(a, r, s = () => !0, u = (c) => String(c + 1)) {
  const c = /* @__PURE__ */ new Map();
  return a.spots.forEach((d, m) => {
    if (!s(m)) return;
    const p = { ...d, midi: a.midi[m] }, g = gi(p), y = c.get(g);
    c.set(g, { ...p, kind: r === m ? "playing" : y?.kind ?? "answer", label: y ? `${y.label}·${u(m)}` : u(m) });
  }), [...c.values()];
}
const vm = ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"];
function Ff({ focus: a, marks: r, disabled: s, onAnswer: u, caption: c }) {
  const d = a.length < Nf.length;
  return /* @__PURE__ */ f.jsxs("div", { className: `riff-board ${d ? "has-focus" : ""} ${a.map((m) => `focus-s${m}`).join(" ")}`, "data-testid": "board", children: [
    d && /* @__PURE__ */ f.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
      /* @__PURE__ */ f.jsx("span", { className: "swatch", "aria-hidden": "true" }),
      " Harjoituskieli: ",
      a.map((m) => `${bs[m]}-kieli`).join(" ja "),
      a.length === 1 ? ` (${vm[a[0]]})` : ""
    ] }),
    /* @__PURE__ */ f.jsx(fm, { area: mm, marks: r, disabled: s, onAnswer: u, caption: c })
  ] });
}
const gm = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, af = { pending: "", red: "✗", green: "✓", yellow: "↻" }, ym = {
  practice: { title: "Harjoittele", text: "Kuuntele riffi ja etsi sen sävelet otelaudalta omaan tahtiin. Mitään ei vielä arvioida." },
  take: { title: "Sinun vuorosi!", text: "Soita riffi muistista. Painalluksesi tarkistetaan." },
  success: { title: "Riffi läpäisty!", text: "" },
  retry: { title: "Riffi soitettu loppuun", text: "" }
};
function km(a) {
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
    const c = a.marks[s] ?? "pending", d = (c === "pending" || c === "red") && s === a.index && a.phase === "take", m = c === "pending" && a.memory[s] != null, p = c === "green" || c === "yellow";
    return {
      cls: `${c}${d ? " current" : ""}${u ? " model" : ""}${m ? " memory" : ""}`,
      mark: c,
      content: p ? ke(r) : u ? "♪" : m ? ke(a.memory[s]) : af[c] || (d ? "?" : ""),
      symbol: p ? af[c] : void 0,
      label: `${s + 1}. sävel: ${gm[c]}${m ? `, muistivihje ${ke(a.memory[s])}` : ""}${d ? ", vuorossa" : ""}`
    };
  });
}
function wm({ game: a, s: r }) {
  return r.tutorial ? null : /* @__PURE__ */ f.jsx("ol", { className: "riff-run", "aria-label": `${r.level.name}: läpäisty ${r.passedInRun.length}/${r.level.riffs.length} riffiä`, "data-testid": "run-progress", children: r.level.riffs.map((s, u) => {
    const c = r.passedInRun.includes(s.id), d = a.record(s.id).star, m = s.id === r.riff.id;
    return /* @__PURE__ */ f.jsx(
      "li",
      {
        className: `${c ? "passed" : ""}${m ? " current" : ""}`,
        "aria-label": `Riffi ${u + 1}: ${s.title}${c ? ", läpäisty" : ""}${d ? ", tähti" : ""}${m ? ", nyt" : ""}`,
        children: /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: c ? d ? "★" : "✓" : u + 1 })
      },
      s.id
    );
  }) });
}
function xm({ s: a }) {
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
function Sm({ game: a, s: r, titleRef: s, onHome: u }) {
  const [c, d] = te.useState(null), m = te.useRef(), p = te.useRef(null), g = te.useRef(r.phase);
  te.useEffect(() => () => clearTimeout(m.current), []), te.useEffect(() => {
    g.current !== r.phase && p.current?.focus(), g.current = r.phase, d(null);
  }, [r.phase, r.riff.id]);
  function y(Y) {
    const fe = a.tap(Y.midi);
    fe && (clearTimeout(m.current), d((Ee) => ({ p: Y, result: fe, n: (Ee?.n ?? 0) + 1 })), m.current = setTimeout(() => d(null), 600));
  }
  const S = r.riff.midi.length, w = ym[r.phase] ?? { title: "", text: "" }, _ = r.phase === "practice", M = r.phase === "take", L = r.phase === "success" || r.phase === "retry", R = _ && r.notesShown || M && r.hint, P = c ? [{
    ...c.p,
    kind: c.result === "right" ? "answer" : c.result === "wrong" ? "wrong" : "playing",
    label: c.result === "wrong" ? "✗" : ke(c.p.midi)
  }] : [], D = [...R ? Ja(r.riff, r.playing) : [], ...P], B = (Y = !1) => /* @__PURE__ */ f.jsx("button", { type: "button", className: Y ? "primary" : "", onClick: () => a.listen(), "aria-pressed": r.modelPlaying, "data-testid": "listen", children: r.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi" }), V = Tr[r.guidance];
  return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-phase": r.phase, "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ f.jsx(_i, { mode: "peli" }),
    /* @__PURE__ */ f.jsxs("div", { className: `riff-panel riff-play stage-${r.phase}`, children: [
      /* @__PURE__ */ f.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ f.jsx(Ar, { mode: "peli" }),
        /* @__PURE__ */ f.jsx("h1", { id: "riff-title", ref: s, tabIndex: -1, "data-testid": "level-heading", children: r.tutorial ? `${De[0].name} · Opastus` : `${r.level.name} · Riffi ${r.riffNumber}/${r.level.riffs.length}` }),
        /* @__PURE__ */ f.jsx("p", { className: "riff-name", children: r.tutorial ? "Kaksi säveltä" : r.riff.title }),
        /* @__PURE__ */ f.jsx(wm, { game: a, s: r })
      ] }),
      /* @__PURE__ */ f.jsxs("ol", { className: "riff-flow", "aria-label": "Riffin vaiheet", children: [
        /* @__PURE__ */ f.jsx("li", { "aria-current": _ ? "step" : void 0, children: "Kuuntele ja harjoittele" }),
        /* @__PURE__ */ f.jsx("li", { "aria-current": M ? "step" : void 0, children: "Soita muistista" }),
        /* @__PURE__ */ f.jsx("li", { "aria-current": L ? "step" : void 0, children: "Tulos" })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ f.jsx("h2", { className: `riff-status ${M ? "turn" : r.phase === "success" ? "good" : ""}`, tabIndex: -1, ref: p, "data-testid": "riff-status", children: w.title }),
        w.text && /* @__PURE__ */ f.jsx("p", { className: "riff-stage-text", "data-testid": "stage-text", children: w.text }),
        !L && /* @__PURE__ */ f.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: r.level.instruction })
      ] }),
      /* @__PURE__ */ f.jsx($f, { slots: km(r), label: _ ? `Riffissä on ${S} säveltä` : `Ratkaistu ${r.index} / ${S} säveltä` }),
      !_ && /* @__PURE__ */ f.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        r.index,
        "/",
        S,
        M && r.memory.some((Y) => Y !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      L && /* @__PURE__ */ f.jsx(xm, { s: r }),
      r.feedback && !_ && /* @__PURE__ */ f.jsx("p", { className: `riff-feedback ${r.feedback.tone}`, role: "status", "data-testid": "feedback", children: r.feedback.text }),
      r.audioError && /* @__PURE__ */ f.jsx("p", { className: "riff-feedback bad", role: "alert", "data-testid": "audio-error", children: r.audioError }),
      _ && /* @__PURE__ */ f.jsxs("div", { className: "riff-actions riff-practice-actions", children: [
        B(),
        /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": r.notesShown, onClick: () => a.toggleNotes(), "data-testid": "toggle-notes", children: r.notesShown ? "Piilota sävelet" : "Näytä sävelet" })
      ] }),
      R && /* @__PURE__ */ f.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ f.jsxs("p", { children: [
          /* @__PURE__ */ f.jsx("strong", { children: "Sävelet:" }),
          " ",
          r.riff.midi.map(ke).join(" – ")
        ] }),
        /* @__PURE__ */ f.jsx("p", { children: r.riff.tip }),
        M && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Otossa pyydetty vihje kirjataan: riffi voi silti mennä läpi, mutta tähteä ei tule." })
      ] }),
      /* @__PURE__ */ f.jsx(
        Ff,
        {
          focus: r.level.strings,
          marks: D,
          disabled: !1,
          onAnswer: y,
          caption: M ? "Virtuaalikitara: soita riffi muistista – painallukset tarkistetaan" : "Virtuaalikitara: kokeile säveliä vapaasti (ei arvioida)"
        }
      ),
      _ && /* @__PURE__ */ f.jsxs("div", { className: "riff-go", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary riff-go-button", onClick: () => a.startTake(), "aria-describedby": "riff-go-text", children: "Nyt riffataan!" }),
        /* @__PURE__ */ f.jsx("p", { id: "riff-go-text", className: "riff-help", children: "Nyt soitat riffin muistista. Painalluksesi tarkistetaan." }),
        V.showNotes === !1 && !r.notesShown && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Tällä tasolla sävelet ovat piilossa, kunnes avaat ne. Harjoittelun apu ei vaikuta tähtiin." })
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
const jm = ["practice", "take", "success", "retry"], of = (a) => `${De[a - 1]?.name ?? `Kotitreeni ${a}`} – ${De[a - 1]?.title ?? ""}`;
function Em({ game: a, s: r, titleRef: s }) {
  const u = De.flatMap((w) => w.riffs).map((w) => a.record(w.id)), c = u.filter((w) => w.passed).length, d = u.filter((w) => w.star).length, m = De.find((w) => w.number === r.level.number) ?? De[0], p = !r.tutorial && r.passedInRun.length >= m.riffs.length, g = p ? De.find((w) => w.number === m.number + 1 && r.unlockedLevels.includes(w.number)) : void 0, y = r.tutorial ? "Aloita peli: lyhyt opastus" : g ? `Aloita: ${g.name} – ${g.title}` : p ? "Kaikki kotitreenit suoritettu – valitse uusinta" : `${c > 0 || r.passedInRun.length > 0 ? "Jatka" : "Aloita"}: ${m.name} · Riffi ${r.passedInRun.length + 1}/${m.riffs.length}`, S = () => g ? a.chooseLevel(g.number) : a.play();
  return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-phase": "home", "data-mode": "peli", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ f.jsx(_i, { mode: "peli" }),
    /* @__PURE__ */ f.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ f.jsx(Ar, { mode: "peli" }),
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
    /* @__PURE__ */ f.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary riff-play-button", onClick: S, children: y }) }),
    /* @__PURE__ */ f.jsx("h2", { children: "Kotitreenit" }),
    /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu, kun edellisen kaikki kolme riffiä on läpäisty." }),
    /* @__PURE__ */ f.jsx("ol", { className: "riff-levels", "data-testid": "levels", children: De.map((w) => {
      const _ = r.completedLevels.includes(w.number), M = r.unlockedLevels.includes(w.number), L = r.level.number === w.number && !r.tutorial && !p;
      return /* @__PURE__ */ f.jsxs("li", { className: _ ? "done" : M ? "open" : "locked", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("strong", { children: [
            w.name,
            " – ",
            w.title
          ] }),
          /* @__PURE__ */ f.jsx("span", { children: _ ? "suoritettu" : L ? "kesken" : M ? "avattu" : "lukittu – läpäise ensin edellinen kotitreeni" }),
          /* @__PURE__ */ f.jsx("span", { className: "riff-level-riffs", children: w.riffs.map((R) => {
            const P = a.record(R.id);
            return /* @__PURE__ */ f.jsxs("span", { className: P.star ? "star" : P.passed ? "passed" : "", children: [
              /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: P.star ? "★" : P.passed ? "✓" : "○" }),
              " ",
              R.title,
              /* @__PURE__ */ f.jsx("span", { className: "sr-only", children: P.star ? ", läpäisty ilman vihjettä" : P.passed ? ", läpäisty" : ", ei vielä läpäisty" })
            ] }, R.id);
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
function Nm({ game: a }) {
  const r = te.useSyncExternalStore(a.subscribe, a.getState), s = jm.includes(r.phase) ? "play" : r.phase, u = te.useRef(null), c = te.useRef(null), d = te.useRef(s);
  te.useEffect(() => {
    d.current !== s && (s === "level-complete" ? c.current?.focus() : u.current?.focus()), d.current = s;
  }, [s]);
  const m = te.useRef(r.riff.id);
  if (te.useEffect(() => {
    m.current !== r.riff.id && s === "play" && u.current?.focus(), m.current = r.riff.id;
  }, [r.riff.id, s]), te.useEffect(() => {
    const g = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, y = () => a.dispose();
    return document.addEventListener("visibilitychange", g), window.addEventListener("pagehide", y), () => {
      document.removeEventListener("visibilitychange", g), window.removeEventListener("pagehide", y);
    };
  }, [a]), r.phase === "home") return /* @__PURE__ */ f.jsx(Em, { game: a, s: r, titleRef: u });
  const p = () => a.home();
  if (r.phase === "level-complete") {
    const g = r.level.riffs.filter((y) => a.record(y.id).star).length;
    return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-phase": r.phase, "data-mode": "peli", "aria-labelledby": "riff-cleared-title", children: [
      /* @__PURE__ */ f.jsx(_i, { mode: "peli" }),
      /* @__PURE__ */ f.jsx(Ar, { mode: "peli" }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
        /* @__PURE__ */ f.jsx("p", { className: "riff-cleared-badge", "aria-hidden": "true", children: "★".repeat(g) + "☆".repeat(r.level.riffs.length - g) }),
        /* @__PURE__ */ f.jsx("h2", { id: "riff-cleared-title", tabIndex: -1, ref: c, children: "Onneksi olkoon!" }),
        /* @__PURE__ */ f.jsxs("p", { className: "riff-cleared-big", children: [
          of(r.level.number),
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
          of(r.level.number + 1),
          "."
        ] }) : /* @__PURE__ */ f.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
        /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
          r.level.number < De.length && /* @__PURE__ */ f.jsxs("button", { type: "button", className: "primary", onClick: () => a.continueLevel(), children: [
            "Jatka: ",
            De[r.level.number].name
          ] }),
          /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => a.repeatLevel(), children: "Pelaa uudelleen" }),
          /* @__PURE__ */ f.jsx("button", { type: "button", onClick: p, children: "Pelin valikko" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ f.jsx(Sm, { game: a, s: r, titleRef: u, onHome: p });
}
const zf = 440, Za = (a) => zf * 2 ** ((a - 69) / 12), Ks = (a, r) => 1200 * Math.log2(a / r), Vs = 5, _m = 100, Gs = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], Tm = (a) => {
  const r = [...a].sort((u, c) => u - c), s = r.length >> 1;
  return r.length % 2 ? r[s] : (r[s - 1] + r[s]) / 2;
}, Pm = (a) => Gs.reduce((r, s) => Math.abs(Ks(a, Za(s.midi))) < Math.abs(Ks(a, Za(r.midi))) ? s : r);
class Mm {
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
    this.target = r === null ? null : Gs.find((s) => s.midi === r) ?? null, this.smoothed = null;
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
    const c = this.target ?? Gs[0];
    if (!this.samples.length)
      return { status: r.status === "silent" ? "no-signal" : "unreliable", target: c, auto: !this.target };
    const d = Tm(this.samples.map((M) => M.frequency)), m = Ks(Math.max(...this.samples.map((M) => M.frequency)), Math.min(...this.samples.map((M) => M.frequency))), p = this.samples[this.samples.length - 1].at - this.samples[0].at, g = this.target ?? Pm(d), y = Math.round(69 + 12 * Math.log2(d / zf));
    if (this.samples.length < this.minSamples || p < 100 || m > this.maxSpreadCents)
      return { status: "unreliable", target: g, auto: !this.target, frequency: d, heardMidi: y };
    const S = Ks(d, Za(g.midi));
    if (Math.abs(S) > _m)
      return this.smoothed = null, { status: "far", target: g, auto: !this.target, frequency: d, cents: S, heardMidi: y };
    this.smoothed = this.smoothed === null ? S : this.smoothed + this.smoothing * (S - this.smoothed);
    const w = this.smoothed;
    return { status: Math.abs(w) <= Vs ? "in-tune" : w < 0 ? "flat" : "sharp", target: g, auto: !this.target, frequency: d, cents: w, heardMidi: y };
  }
}
const Rm = 1e3, Cm = 80;
class Lm {
  constructor(r, s, u = () => performance.now()) {
    this.audio = r, this.store = s, this.clock = u, this.state = {
      status: "off",
      error: "",
      closed: null,
      device: s.data.device,
      devices: [],
      micInfo: null,
      minRms: tr.minRms,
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
  settler = new Dp();
  settleTimer;
  tunerEngine = new Mm();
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
      return r !== this.session || (this.open = !1, this.set({ status: "error", error: Pp(u), micInfo: null })), !1;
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
    r !== this.state.view && (r === "tuner" && (this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget)), this.open && this.audio.rearm(), this.set({ view: r, tuner: null, ...r === "check" && this.state.check === "waiting" && !this.state.calibrating ? { notice: uf() } : {} }));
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
    const s = Rp(r), u = s.loud ? tr.minRms : s.threshold;
    this.audio.setMinRms(u), this.audio.rearm(), this.set({ calibrating: !1, minRms: u, noise: s, notice: s.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : this.state.view === "check" && this.state.check === "waiting" ? uf() : null });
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
    (!d || d.status !== c.status || d.midi !== c.midi) && this.set({ heard: c }), this.calibration && (this.calibration.samples.push(r.rms), u - this.calibration.start >= Rm && this.finishCalibration(this.calibration.samples)), this.state.muted === "settling" && this.settler.feed(r.status === "silent", u) !== "settling" && this.endSettle();
    const m = this.state.view, p = m === "tuner" ? this.tunerEngine.feed(r, u) : null, g = m === "diagnostics" || m === "check";
    (p || g) && u - this.lastView >= Cm && (this.lastView = u, this.set({ ...p ? { tuner: p } : {}, ...g ? { diag: { frame: r, pluck: s, minRms: this.state.minRms, routed: this.routed } } : {} })), m === "practice" && this.listening && this.onFrame(r, s, u);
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
      const s = r.midi === Ws;
      this.set({ check: s ? "ok" : "other", notice: s ? { tone: "good", text: `Kuulin ${ke(r.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${ke(r.midi)}. Mikrofoni toimii, mutta testisävel on ${ke(Ws)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (this.state.view !== "practice") {
      this.route(r, "not-routed");
      return;
    }
    this.route(r, this.onPluck(r) ? "practice" : "not-routed");
  }
}
const uf = () => ({ tone: "info", text: `Soita vapaa B-kieli (${ke(Ws)}) ja anna sen soida hetki.` }), Am = 450, Im = 700;
class Om {
  constructor(r, s, u) {
    this.audio = r, this.mic = s, this.store = u;
    const c = De[0].riffs[0];
    this.checker = new Ga(c.midi, this.round, "mic"), this.state = {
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
    }, s.onPluck = (d) => this.pluck(d), s.onFrame = (d, m, p) => this.frame(d, m, p);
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
    const u = Tf(r);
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
    this.openRiff(r?.riff ?? Wt[0].id, r?.step ?? "listen");
  }
  /** Siirry riffijärjestyksessä eteen- tai taaksepäin (kotitreenien yli). Ei vaadi läpäisyä. */
  moveRiff(r) {
    const s = Wt.findIndex((u) => u.id === this.state.riff.id) + r;
    s >= 0 && s < Wt.length && this.openRiff(Wt[s].id, "listen");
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
      this.set({ modelError: jf(s) });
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
    this.set({ nextHint: !0, feedback: { tone: "hint", text: `Seuraava sävel (${r + 1}/${this.state.riff.midi.length}): ${ke(this.state.riff.midi[r])} – ${ro(s)}.` } });
  }
  /** Ilman mikrofonia: näytä tai piilota riffin sävelet oman soiton tarkistamiseksi. */
  toggleReveal() {
    this.state.step === "recall" && this.set({ revealed: !this.state.revealed });
  }
  newAttempt(r) {
    this.checker = new Ga(r.midi, ++this.round, "mic"), this.unsure = null, this.repeatSince = null, this.repeatShown = -1;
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
      const d = s.found.map((m, p) => m || p === u.index);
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
    d && (r.status === "unclear" || r.status === "off-pitch") ? (this.unsure ??= { since: u, shown: !1 }, !this.unsure.shown && u - this.unsure.since >= Am && (this.unsure.shown = !0, this.set({ feedback: { tone: "uncertain", text: r.status === "off-pitch" && r.midi !== void 0 ? `Epävarma tunnistus: lähin sävel on ${ke(r.midi)}, mutta vire on yli 35 senttiä sivussa. Tätä ei arvioida – tarkista viritys virittimellä.` : "Epävarma tunnistus: kuulen ääntä, mutta selvää säveltä ei löydy. Syynä voi olla useampi soiva kieli, taustamelu tai hiljainen soitto. Tätä ei lasketa virheeksi – soita yksi kieli kerrallaan ja anna sen soida hetki." } }))) : (!d || r.status === "pitch") && (this.unsure = null);
    const m = this.checker.next;
    if (!(c.step === "recall" && !c.complete && m !== null && s.reason === "waiting-new-pluck" && s.last?.midi === m && c.index > 0 && c.riff.midi[c.index - 1] === m)) {
      this.repeatSince = null;
      return;
    }
    this.repeatSince ??= u, this.repeatShown !== c.index && u - this.repeatSince >= Im && (this.repeatShown = c.index, this.set({ feedback: { tone: "hint", text: "Sama sävel soi yhä. Toistuvaa säveltä varten vaimenna kieli hetkeksi kämmenellä tai sormella ja näppää sitten uudelleen." } }));
  }
}
const Lr = (a, r = 1) => a.toFixed(r).replace(".", ","), _r = (a) => {
  const r = Math.round(Ds(a));
  return `${r < 0 ? "−" : ""}${Math.abs(r)} dB`;
}, Df = (a) => (a > 0 ? "+" : a < 0 ? "−" : "±") + Lr(Math.abs(a), 0);
function $m({ s: a, mic: r }) {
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
        Lr(a.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      a.micInfo?.fallback && /* @__PURE__ */ f.jsx(f.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !a.devices.length && a.micInfo && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const Fm = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, cf = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, ff = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, zm = { practice: "harjoitukseen", check: "mikrofonitestiin", "not-routed": "ei välitetty (ei kuunteluvuoroa)" };
function Dm({ s: a }) {
  const r = a.diag;
  if (!r) return /* @__PURE__ */ f.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const s = r.frame, u = r.pluck, c = s.rms >= r.minRms, d = Math.max(0, Math.min(100, (Ds(s.rms) + 60) / 60 * 100)), m = Math.max(0, Math.min(100, (Ds(r.minRms) + 60) / 60 * 100)), p = (g, y, S, w) => /* @__PURE__ */ f.jsxs("li", { className: g ? "ok" : "no", "data-testid": `diag-${w}`, children: [
    /* @__PURE__ */ f.jsxs("strong", { children: [
      /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: g ? "●" : "○" }),
      " ",
      y
    ] }),
    /* @__PURE__ */ f.jsx("span", { children: S })
  ] });
  return /* @__PURE__ */ f.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Ds(s.rms)), children: [
      /* @__PURE__ */ f.jsx("span", { className: "fill", style: { width: d + "%" } }),
      /* @__PURE__ */ f.jsx("span", { className: "threshold", style: { left: m + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ f.jsxs("ol", { className: "riff-stages", children: [
      p(c, "1. Ääntä mikrofonista", /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        _r(s.rms),
        " (kynnys ",
        _r(r.minRms),
        ")",
        s.levels.length > 1 ? ` · kanavat ${s.levels.map(_r).join(" / ")}, analysoidaan kanavaa ${s.channel + 1}` : "",
        s.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      p(s.status === "pitch" || s.status === "off-pitch", "2. Sävelkorkeus", s.frequency ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        Lr(s.frequency),
        " Hz · ",
        s.midi !== void 0 ? `${ke(s.midi)} (MIDI ${s.midi})` : "–",
        " · ",
        s.cents !== void 0 ? `${Df(s.cents)} snt` : "",
        " · selkeys ",
        Math.round((s.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        Fm[s.status],
        s.clarity ? ` Selkeys ${Math.round(s.clarity * 100)} %.` : ""
      ] }), "pitch"),
      p(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          ke(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? cf[u.reason] : "–",
        "stable"
      ),
      p(u.armed, "4. Uusi näppäily", /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${ff[u.armedBy]}).` : u.reason ? cf[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ f.jsx("strong", { children: ke(u.last.midi) }),
          " (",
          ff[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      p(r.routed.last?.route === "practice" || r.routed.last?.route === "check", "5. Välitetty harjoitukselle", r.routed.last ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        ke(r.routed.last.midi),
        " → ",
        zm[r.routed.last.route],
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
const Bm = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function Um({ s: a, mic: r }) {
  const s = a.tuner, u = s?.cents ?? 0, c = s && ["flat", "in-tune", "sharp"].includes(s.status), d = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ f.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ f.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ f.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": a.tunerTarget === null, onClick: () => r.setTunerTarget(null), children: "Auto" }),
      Gs.map((m) => /* @__PURE__ */ f.jsxs("button", { type: "button", "aria-pressed": a.tunerTarget === m.midi, onClick: () => r.setTunerTarget(m.midi), children: [
        /* @__PURE__ */ f.jsx("strong", { children: m.name }),
        /* @__PURE__ */ f.jsxs("small", { children: [
          m.number,
          ". kieli"
        ] })
      ] }, m.midi))
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: `riff-tuner-readout ${s?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": s?.status ?? "no-signal", children: [
      /* @__PURE__ */ f.jsx("p", { className: "target", children: s ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ f.jsx("strong", { children: s.target.name }),
        " (",
        Lr(440 * 2 ** ((s.target.midi - 69) / 12), 2),
        " Hz)",
        s.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ f.jsx("p", { className: "value", "data-testid": "tuner-cents", children: c ? `${Df(u)} senttiä` : "–" }),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ f.jsx("span", { className: "zone", style: { left: `${50 - Vs}%`, width: `${Vs * 2}%` } }),
        c && /* @__PURE__ */ f.jsx("span", { className: "needle", style: { left: d + "%" } }),
        /* @__PURE__ */ f.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ f.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ f.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ f.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: s?.status === "far" && s.heardMidi !== void 0 ? `Kuulen ${ke(s.heardMidi)} (${Lr(s.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${s.target.name}. Tarkista, että soitat oikeaa kieltä.` : Bm[s?.status ?? "no-signal"] }),
      s?.frequency && s.status !== "far" && /* @__PURE__ */ f.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        Lr(s.frequency, 2),
        " Hz",
        s.heardMidi !== void 0 ? ` · lähin sävel ${ke(s.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      Vs,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin harjoitus, mutta sen lukemat eivät koskaan mene harjoitukseen."
    ] })
  ] });
}
const Bf = {
  user: "",
  background: "Mikrofoni suljettiin, koska välilehti siirtyi taustalle.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite."
};
function Uf(a) {
  if (a.calibrating) return "mittaa taustakohinaa";
  if (a.muted === "model") return "tauolla mallin ajan";
  if (a.muted === "settling") return "odottaa, että malli hiljenee";
  const r = a.heard;
  return r ? r.status === "silent" ? "alle äänikynnyksen" : r.status === "pitch" && r.midi !== void 0 ? ke(r.midi) : r.status === "off-pitch" && r.midi !== void 0 ? `${ke(r.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function Vf({ m: a, practice: r }) {
  const s = a.closed ? Bf[a.closed] : "";
  return /* @__PURE__ */ f.jsxs("div", { className: `riff-micbar ${a.status}`, "data-testid": "mic-bar", children: [
    a.status === "on" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsxs("p", { className: "riff-mic-line", children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Mikrofoni käytössä" }),
        " · ",
        a.micInfo?.label || "äänitulo"
      ] }),
      /* @__PURE__ */ f.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ f.jsx("strong", { "data-testid": "heard", children: Uf(a) })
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
const Vm = { mic: "Mikrofonin valmistelu", tuner: "Viritin", diagnostics: "Mikrofonin diagnostiikka" };
function Hm({ m: a, mic: r, practice: s, panel: u, headingRef: c }) {
  return /* @__PURE__ */ f.jsxs("div", { className: "riff-panel", "data-testid": u === "mic" ? "mic-setup" : "tools", children: [
    /* @__PURE__ */ f.jsx("h2", { tabIndex: -1, ref: c, children: Vm[u] }),
    /* @__PURE__ */ f.jsx("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: ["mic", "tuner", "diagnostics"].map((d) => /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": u === d, onClick: () => s.openPanel(d), children: d === "mic" ? "Valmistelu" : d === "tuner" ? "Viritin" : "Diagnostiikka" }, d)) }),
    a.status === "permission" && /* @__PURE__ */ f.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa… Salli mikrofoni selaimen kysymyksestä." }),
    a.status === "error" && /* @__PURE__ */ f.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: a.error }),
    a.status === "off" && /* @__PURE__ */ f.jsxs("p", { className: "riff-status", role: "status", children: [
      a.closed && a.closed !== "user" ? Bf[a.closed] + " " : "",
      "Mikrofoni ei ole auki."
    ] }),
    (a.status === "error" || a.status === "off") && /* @__PURE__ */ f.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ f.jsx("button", { type: "button", className: "primary", onClick: () => {
      r.start();
    }, children: "Avaa mikrofoni" }) }),
    /* @__PURE__ */ f.jsx($m, { s: a, mic: r }),
    a.calibrating && /* @__PURE__ */ f.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
    u === "mic" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx("h3", { children: "Mikrofonin testi" }),
      !a.calibrating && /* @__PURE__ */ f.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ f.jsxs("strong", { children: [
          "vapaa B-kieli (",
          ke(Ws),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki. Testi on vapaaehtoinen."
      ] }),
      /* @__PURE__ */ f.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ f.jsx("strong", { "data-testid": "heard", children: a.status === "on" ? Uf(a) : "mikrofoni ei ole auki" })
      ] }),
      a.notice && !a.calibrating && /* @__PURE__ */ f.jsx("p", { className: `riff-feedback ${a.notice.tone}`, role: "status", "data-testid": "feedback", children: a.notice.text })
    ] }),
    u !== "mic" && a.notice && !a.calibrating && a.notice.tone === "bad" && /* @__PURE__ */ f.jsx("p", { className: "riff-feedback bad", role: "status", children: a.notice.text }),
    u === "tuner" && /* @__PURE__ */ f.jsx(Um, { s: a, mic: r }),
    u === "diagnostics" && /* @__PURE__ */ f.jsx(Dm, { s: a }),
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
const Hf = { listen: "Kuuntele", learn: "Opettele", recall: "Kokeile muistista" };
function bm({ s: a, practice: r }) {
  return /* @__PURE__ */ f.jsx("nav", { className: "riff-steps", "aria-label": "Harjoittelun vaiheet", children: /* @__PURE__ */ f.jsx("ol", { children: ["listen", "learn", "recall"].map((s, u) => /* @__PURE__ */ f.jsx("li", { children: /* @__PURE__ */ f.jsxs("button", { type: "button", "aria-current": a.step === s ? "step" : void 0, onClick: () => r.setStep(s), children: [
    /* @__PURE__ */ f.jsx("span", { className: "riff-step-number", "aria-hidden": "true", children: u + 1 }),
    " ",
    Hf[s],
    s === "recall" && a.index > 0 && /* @__PURE__ */ f.jsxs("span", { className: "riff-step-progress", children: [
      " · ",
      a.index,
      "/",
      a.riff.midi.length
    ] })
  ] }) }, s)) }) });
}
function Wm(a, r) {
  return a.riff.midi.map((s, u) => {
    const c = a.modelPlaying && a.playing === u;
    if (a.step === "listen") return { cls: `pending${c ? " model" : ""}`, content: c ? "♪" : "", label: `${u + 1}. sävel${c ? ", soi nyt" : ""}` };
    if (!r && a.step === "recall") return {
      cls: `${a.revealed ? "shown" : "pending"}${c ? " model" : ""}`,
      content: a.revealed ? ke(s) : c ? "♪" : "",
      label: `${u + 1}. sävel${a.revealed ? `: ${ke(s)}` : ""}`
    };
    if (a.step === "learn") return { cls: `shown${c ? " model" : ""}`, content: ke(s), label: `${u + 1}. sävel: ${ke(s)}, ${ro(a.riff.spots[u])}` };
    const d = a.found[u], m = !a.complete && u === a.index, p = m && a.nextHint;
    return {
      cls: `${d ? "found" : "pending"}${m ? " current" : ""}${c ? " model" : ""}${p ? " memory" : ""}`,
      mark: d ? "found" : "pending",
      content: d ? ke(s) : c ? "♪" : p ? ke(s) : m ? "?" : "",
      symbol: d ? "✓" : void 0,
      label: `${u + 1}. sävel: ${d ? `${ke(s)}, tunnistettu oikeassa kohdassa` : p ? `vihje ${ke(s)}` : "ei vielä soitettu"}${m ? ", vuorossa" : ""}`
    };
  });
}
const Km = (a) => a.modelPlaying ? "Pysäytä malli" : "Kuuntele malli";
function Gm({ s: a, m: r, practice: s, headingRef: u }) {
  const c = a.riff.midi.length, d = r.status === "on", m = /* @__PURE__ */ f.jsx($f, { slots: Wm(a, d), label: a.step === "recall" && d ? `Kokeile muistista: tunnistettu ${a.index}/${c} säveltä` : `Riffissä on ${c} säveltä` }), p = (y) => /* @__PURE__ */ f.jsx("button", { type: "button", className: y ? "primary" : "", onClick: () => s.listen(), "aria-pressed": a.modelPlaying, "data-testid": "listen", children: Km(a) }), g = a.modelError && /* @__PURE__ */ f.jsx("p", { className: "riff-feedback bad", role: "status", children: a.modelError });
  return a.step === "listen" ? /* @__PURE__ */ f.jsxs("section", { className: "riff-step", "data-testid": "step-listen", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ f.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "1. Kuuntele" }),
    /* @__PURE__ */ f.jsx("p", { children: "Kuuntele malliriffi rauhassa niin monta kertaa kuin haluat. Montako säveltä siinä on? Nouseeko vai laskeeko melodia? Toistuuko jokin sävel?" }),
    m,
    g,
    /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      p(!0),
      /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => s.setStep("learn"), children: [
        "Seuraavaksi: Opettele ",
        /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : a.step === "learn" ? /* @__PURE__ */ f.jsxs("section", { className: "riff-step", "data-testid": "step-learn", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ f.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "2. Opettele" }),
    /* @__PURE__ */ f.jsx("p", { children: "Näin riffin voi soittaa. Soita sitä omaan tahtiin – tässä vaiheessa mitään ei arvioida." }),
    m,
    /* @__PURE__ */ f.jsx("ol", { className: "riff-notes", "data-testid": "learn-notes", children: a.riff.midi.map((y, S) => /* @__PURE__ */ f.jsxs("li", { children: [
      /* @__PURE__ */ f.jsx("strong", { children: ke(y) }),
      " – ",
      ro(a.riff.spots[S])
    ] }, S)) }),
    /* @__PURE__ */ f.jsx("p", { className: "riff-tip", children: a.riff.tip }),
    d && /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Mikrofoni näyttää kuulemansa sävelen ja sen paikan otelaudalla, jos sävel kuuluu riffiin. Se ei tunnista kieltä – sama sävel löytyy usein muualtakin." }),
    g,
    /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      p(!1),
      /* @__PURE__ */ f.jsxs("button", { type: "button", className: "primary", onClick: () => s.setStep("recall"), children: [
        "Seuraavaksi: Kokeile muistista ",
        /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] }) : /* @__PURE__ */ f.jsxs("section", { className: "riff-step", "data-testid": "step-recall", "aria-labelledby": "riff-step-title", children: [
    /* @__PURE__ */ f.jsx("h2", { id: "riff-step-title", tabIndex: -1, ref: u, children: "3. Kokeile muistista" }),
    /* @__PURE__ */ f.jsx("p", { children: "Sävelet ja otelautapaikat ovat piilossa. Soita riffi kuulemasi perusteella. Ei aikarajaa eikä virhepisteitä." }),
    m,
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
      p(!1),
      !a.complete && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => s.showNextHint(), disabled: a.nextHint, children: "Näytä seuraava sävel" }),
      /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => s.restartRecall(), className: a.complete ? "primary" : "", children: a.complete ? "Soita uudelleen" : "Aloita alusta" })
    ] }) : /* @__PURE__ */ f.jsxs("div", { className: "riff-actions", children: [
      p(!1),
      /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": a.revealed, onClick: () => s.toggleReveal(), children: a.revealed ? "Piilota sävelet" : "Näytä sävelet tarkistukseen" })
    ] })
  ] });
}
function df(a, r) {
  const s = te.useRef(a);
  te.useEffect(() => {
    s.current !== a && r.current?.focus(), s.current = a;
  }, [a, r]);
}
function bf(a, r) {
  const s = r in a.progress.marked, u = a.progress.heard[r] ?? 0;
  return { marked: s, heard: u, text: [s ? "harjoiteltu (itse kuitattu)" : "", u ? `mikrofoni kuuli kokonaan ${u} ${u === 1 ? "kerran" : "kertaa"}` : ""].filter(Boolean).join(" · ") };
}
function Qm({ s: a, m: r, practice: s, titleRef: u }) {
  const c = a.progress.last && Tf(a.progress.last.riff), d = Wt.filter((p) => p.id in a.progress.marked).length, m = s.legacyMicPasses();
  return /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ f.jsx(Ar, { mode: "harjoitus" }),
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
      Hf[a.progress.last.step],
      ")"
    ] }) }),
    /* @__PURE__ */ f.jsx(Vf, { m: r, practice: s }),
    /* @__PURE__ */ f.jsx("h2", { children: "Harjoitukset" }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", "data-testid": "practice-summary", children: [
      "Harjoiteltu ",
      d,
      "/",
      Wt.length,
      " riffiä. Kaikki harjoitukset ovat auki: järjestystä ei tarvitse noudattaa."
    ] }),
    De.map((p) => {
      const g = p.riffs.filter((y) => y.id in a.progress.marked).length;
      return /* @__PURE__ */ f.jsxs("section", { className: "riff-set", "aria-labelledby": `riff-set-${p.number}`, children: [
        /* @__PURE__ */ f.jsxs("h3", { id: `riff-set-${p.number}`, children: [
          p.name,
          " – ",
          p.title,
          " ",
          /* @__PURE__ */ f.jsxs("span", { className: "riff-set-count", children: [
            "Harjoiteltu ",
            g,
            "/",
            p.riffs.length
          ] })
        ] }),
        /* @__PURE__ */ f.jsx("ol", { className: "riff-set-list", children: p.riffs.map((y, S) => {
          const w = bf(a, y.id);
          return /* @__PURE__ */ f.jsx("li", { children: /* @__PURE__ */ f.jsxs("button", { type: "button", className: `riff-set-item${w.marked ? " marked" : ""}`, onClick: () => s.openRiff(y.id), children: [
            /* @__PURE__ */ f.jsx("span", { className: "riff-set-mark", "aria-hidden": "true", children: w.marked ? "✓" : S + 1 }),
            /* @__PURE__ */ f.jsxs("span", { children: [
              /* @__PURE__ */ f.jsx("strong", { children: y.title }),
              w.text && /* @__PURE__ */ f.jsx("small", { children: w.text })
            ] })
          ] }) }, y.id);
        }) })
      ] }, p.number);
    }),
    m > 0 && /* @__PURE__ */ f.jsxs("p", { className: "riff-help", "data-testid": "legacy-mic", children: [
      "Aiemman version mikrofonipelin tulokset ovat tallessa (",
      m,
      " läpäistyä riffiä). Niitä ei lasketa tämän harjoituksen kuittauksiksi."
    ] }),
    /* @__PURE__ */ f.jsxs("p", { className: "riff-help", children: [
      "Haluatko pelata ilman kitaraa? ",
      /* @__PURE__ */ f.jsx("a", { href: Xs("peli"), children: "Riffikaiku-peli – virtuaalikitara" }),
      "."
    ] })
  ] });
}
function qm({ s: a, m: r, practice: s, titleRef: u, stepRef: c }) {
  const [d, m] = te.useState(null), p = te.useRef();
  te.useEffect(() => () => clearTimeout(p.current), []), te.useEffect(() => {
    m(null);
  }, [a.step, a.riff.id]);
  const g = Wt.findIndex((P) => P.id === a.riff.id), y = bf(a, a.riff.id), S = r.status === "on" && r.muted === null && !r.calibrating && r.heard?.status === "pitch" ? r.heard.midi : void 0, w = a.step !== "recall";
  function _(P) {
    s.tap(P.midi) && (clearTimeout(p.current), m((D) => ({ p: P, n: (D?.n ?? 0) + 1 })), p.current = setTimeout(() => m(null), 600));
  }
  const M = r.status === "on", L = a.step === "learn" || a.step === "recall" && !M && a.revealed ? Ja(a.riff, a.playing) : a.step === "recall" && M ? Ja(a.riff, a.playing, (P) => a.complete || a.found[P] || a.nextHint && P === a.index, (P) => a.found[P] || a.complete ? String(P + 1) : "?") : [], R = S !== void 0 && a.step === "learn" ? a.riff.spots[a.riff.midi.indexOf(S)] : void 0;
  return R && L.push({ ...R, midi: S, kind: "playing", label: ke(S) }), d && w && L.push({ ...d.p, kind: "playing", label: ke(d.p.midi) }), /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    /* @__PURE__ */ f.jsxs("header", { className: "riff-round-heading", children: [
      /* @__PURE__ */ f.jsx(Ar, { mode: "harjoitus" }),
      /* @__PURE__ */ f.jsxs("h1", { id: "riff-title", ref: u, tabIndex: -1, "data-testid": "level-heading", children: [
        a.level.name,
        " · Riffi ",
        a.riffNumber,
        "/",
        a.level.riffs.length
      ] }),
      /* @__PURE__ */ f.jsxs("p", { className: "riff-name", children: [
        a.riff.title,
        y.marked && /* @__PURE__ */ f.jsx("span", { className: "riff-marked-badge", children: " · ✓ harjoiteltu" })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx(bm, { s: a, practice: s }),
    /* @__PURE__ */ f.jsx(Vf, { m: r, practice: s }),
    /* @__PURE__ */ f.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ f.jsx(Gm, { s: a, m: r, practice: s, headingRef: c }),
      a.step === "learn" && r.status === "on" && /* @__PURE__ */ f.jsxs("p", { className: "riff-heard", "data-testid": "learn-heard", children: [
        "Kuulen nyt: ",
        /* @__PURE__ */ f.jsx("strong", { children: S !== void 0 ? ke(S) : "–" }),
        S !== void 0 && !a.riff.midi.includes(S) ? " (ei kuulu tähän riffiin)" : ""
      ] }),
      /* @__PURE__ */ f.jsx(
        Ff,
        {
          focus: a.level.strings,
          marks: L,
          disabled: !w || a.modelPlaying,
          onAnswer: _,
          caption: w ? "Otelauta: painamalla kuulet sävelen (ei arvioida)" : "Otelauta: soita oikealla kitaralla – mikrofoni kuulee vain sävelkorkeuden, ei kieltä"
        }
      ),
      /* @__PURE__ */ f.jsxs("div", { className: "riff-actions riff-practice-footer", children: [
        /* @__PURE__ */ f.jsx("button", { type: "button", "aria-pressed": y.marked, onClick: () => s.toggleMarked(), "data-testid": "mark-practiced", className: y.marked ? "marked" : "", children: y.marked ? "✓ Harjoiteltu – poista kuittaus" : "Kuittaa harjoitelluksi" }),
        g > 0 && /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => s.moveRiff(-1), children: [
          /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "←" }),
          " Edellinen riffi"
        ] }),
        g < Wt.length - 1 && /* @__PURE__ */ f.jsxs("button", { type: "button", onClick: () => s.moveRiff(1), children: [
          "Seuraava riffi ",
          /* @__PURE__ */ f.jsx("span", { "aria-hidden": "true", children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => s.home(), children: "Kaikki harjoitukset" }) })
    ] })
  ] });
}
function Ym({ practice: a }) {
  const r = te.useSyncExternalStore(a.subscribe, a.getState), s = te.useSyncExternalStore(a.mic.subscribe, a.mic.getState), u = te.useRef(null), c = te.useRef(null), d = te.useRef(null);
  return df(r.panel ? "panel" : `${r.view}:${r.riff.id}`, r.panel ? d : u), df(r.step, c), te.useEffect(() => {
    const m = () => {
      document.visibilityState === "hidden" && a.hidden();
    }, p = () => a.dispose(), g = () => {
      a.mic.refreshDevices();
    };
    return document.addEventListener("visibilitychange", m), window.addEventListener("pagehide", p), navigator.mediaDevices?.addEventListener?.("devicechange", g), () => {
      document.removeEventListener("visibilitychange", m), window.removeEventListener("pagehide", p), navigator.mediaDevices?.removeEventListener?.("devicechange", g);
    };
  }, [a]), /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-mode": "harjoitus", "data-view": r.panel ? "panel" : r.view, "aria-labelledby": r.panel ? void 0 : "riff-title", "aria-label": r.panel ? "Riffiharjoitus – oikea kitara" : void 0, children: [
    /* @__PURE__ */ f.jsx(_i, { mode: "harjoitus" }),
    r.panel ? /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
      /* @__PURE__ */ f.jsx(Ar, { mode: "harjoitus" }),
      /* @__PURE__ */ f.jsx(Hm, { m: s, mic: a.mic, practice: a, panel: r.panel, headingRef: d })
    ] }) : r.view === "home" ? /* @__PURE__ */ f.jsx(Qm, { s: r, m: s, practice: a, titleRef: u }) : /* @__PURE__ */ f.jsx(qm, { s: r, m: s, practice: a, titleRef: u, stepRef: c })
  ] });
}
function Xm({ store: a }) {
  const r = Up(a), s = te.useSyncExternalStore(a.subscribePractice, a.getPractice), u = Wt.filter((d) => d.id in s.marked).length, c = {
    harjoitus: u ? `Harjoiteltu ${u}/${Wt.length} riffiä (itse kuitattu)` : "Mikrofoni on vapaaehtoinen: harjoitella voi myös ilman sitä.",
    peli: r.started ? `Läpäisty ${r.passed}/${r.total} riffiä · tähdet ${r.stars}/${r.total}` : "Aloita lyhyellä kahden sävelen opastuksella."
  };
  return /* @__PURE__ */ f.jsxs("section", { className: "riff-game", "data-view": "start", "aria-labelledby": "riff-title", children: [
    /* @__PURE__ */ f.jsx(_i, { mode: null }),
    /* @__PURE__ */ f.jsxs("div", { className: "intro riff-intro", children: [
      /* @__PURE__ */ f.jsx("h1", { id: "riff-title", tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ f.jsx("p", { children: "Lyhyitä, neljän sävelen kitarariffejä kuunneltavaksi ja soitettavaksi. Valitse, harjoitteletko omalla kitaralla vai pelaatko virtuaalikitaralla." })
    ] }),
    /* @__PURE__ */ f.jsx("div", { className: "learning-grid riff-modes", children: ["harjoitus", "peli"].map((d, m) => /* @__PURE__ */ f.jsxs("a", { className: `learning-card riff-mode-card ${d}`, href: Xs(d), "data-testid": `mode-${d}`, children: [
      /* @__PURE__ */ f.jsx("span", { className: "learning-number", "aria-hidden": "true", children: String(m + 1).padStart(2, "0") }),
      /* @__PURE__ */ f.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ f.jsx("strong", { children: Cr[d].card }),
        /* @__PURE__ */ f.jsx("span", { children: Cr[d].description }),
        /* @__PURE__ */ f.jsx("span", { className: "riff-card-progress", children: c[d] }),
        /* @__PURE__ */ f.jsx("small", { children: Cr[d].action })
      ] }),
      /* @__PURE__ */ f.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, d)) }),
    /* @__PURE__ */ f.jsx("p", { className: "riff-help", children: "Mikrofonin lupaa kysytään vasta, kun otat sen käyttöön harjoituksessa. Ääntä ei tallenneta eikä lähetetä mihinkään. Pelin ja harjoituksen edistyminen tallennetaan erikseen tämän selaimen tietokantaan ja LocalStorage-kopioksi. Pelin asetuksiin voi kuulua valitun äänitulon selaintunniste. Sivustotietojen tyhjentäminen poistaa molemmat tallenteet." })
  ] });
}
const hn = "musiikin-kartta:riffikaiku:v1", bt = "musiikin-kartta:riffikaiku:harjoitus:v1", On = [1], Jm = { game: hn, practice: bt }, Zm = {
  game: "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.",
  practice: "Riffiharjoitus on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä."
}, ev = ["mic", "board"], tv = ["listen", "learn", "recall"], Wf = "kotitreenit", eo = () => ({
  version: 1,
  structure: Wf,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] },
  practice: { marked: {}, heard: {}, last: null }
}), pn = (a) => typeof a == "number" && Number.isFinite(a) && a >= 0, Kf = (a) => a === "mic" || a === "board", to = (a) => Number.isInteger(a) && De.some((r) => r.number === a), nv = (a) => {
  const r = a;
  return !!r && typeof r == "object" && pn(r.done) && pn(r.solo) && pn(r.lastAt) && r.solo <= r.done && (r.passed === void 0 || pn(r.passed) && r.passed <= r.done && r.solo <= r.passed) && (r.best === void 0 || pn(r.best));
}, ji = (a) => Wt.some((r) => r.id === a), wi = (a) => a && typeof a == "object" && !Array.isArray(a) ? a : null;
function Jn(a) {
  try {
    return wi(JSON.parse(a ?? "null"));
  } catch {
    return null;
  }
}
function Gf(a) {
  const r = { marked: {}, heard: {}, last: null }, s = a;
  if (!s || typeof s != "object") return r;
  for (const c of ["marked", "heard"]) {
    const d = s[c];
    if (d && typeof d == "object")
      for (const [m, p] of Object.entries(d)) ji(m) && pn(p) && (r[c][m] = p);
  }
  const u = s.last;
  return u && typeof u == "object" && typeof u.riff == "string" && ji(u.riff) && tv.includes(u.step) && (r.last = { riff: u.riff, step: u.step }), r;
}
const rv = (a) => {
  const r = a;
  return !!r && typeof r == "object" && typeof r.riff == "string" && Kf(r.input) && typeof r.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((s) => pn(r[s])) && (r.passed === void 0 || typeof r.passed == "boolean") && (r.level === void 0 || Number.isInteger(r.level) && r.level > 0);
};
function iv(a) {
  const r = eo();
  if (!a) return r;
  let s;
  try {
    s = JSON.parse(a);
  } catch {
    return r;
  }
  const u = s;
  if (!u || u.version !== 1) return r;
  r.tutorialDone = u.tutorialDone === !0, r.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (r.device = u.device.slice(0, 256)), Kf(u.input) && (r.input = u.input);
  const c = u.structure !== Wf;
  for (const d of ev) {
    const m = u.stats?.[d];
    if (m && typeof m == "object")
      for (const [y, S] of Object.entries(m)) nv(S) && (r.stats[d][y] = { ...S });
    const p = u.run?.[d];
    if (c) {
      p && p.level === 1 && Array.isArray(p.passed) && (r.run[d] = { level: 1, passed: De[0].riffs.map((y) => y.id).filter((y) => p.passed.includes(y)) });
      continue;
    }
    if (p && to(p.level) && Array.isArray(p.passed)) {
      const y = De.find((S) => S.number === p.level).riffs.map((S) => S.id);
      r.run[d] = { level: p.level, passed: y.filter((S) => p.passed.includes(S)) };
    }
    const g = u.levels?.[d];
    Array.isArray(g) && (r.levels[d] = [...new Set(g.filter(to))].sort((y, S) => y - S));
  }
  return r.practice = Gf(u.practice), Array.isArray(u.results) && (r.results = u.results.filter(rv).slice(-300).map((d) => c && !d.legacy ? { ...d, legacy: !0 } : d)), r;
}
class sv {
  /** Synkroninen alustus palvelee myös selaintallennuksetonta peliä ja muistissa ajettavia harjoituksia. */
  constructor(r, s) {
    this.storage = r, this.locks = s, this.data = eo(), this.data = this.read().data;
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
      const s = await rf(hn, this.storage, this.locks, { versions: On });
      this.remember("game", s), r = s.raw;
      const u = this.read(r);
      u.fields ? (this.pendingWrites || (this.data = u.data), this.gameWarning = this.mirrorWarning("game", s)) : this.warnGame();
    } catch {
      this.warnGame();
    }
    try {
      const s = await rf(bt, this.storage, this.locks, { versions: On });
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
    const { mirror: u, kept: c, ambiguous: d, unknown: m } = s;
    this.evidence[r] = s.unread ? { ...this.evidence[r], mirror: u } : { mirror: u, kept: c, ambiguous: d, unknown: m }, this.stored[r] = s.raw;
  }
  mirrorWarning(r, s) {
    return s.mirror === "ajantasainen" || s.mirror === "tuntematon" ? "" : Zm[r];
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne vientitiedostoksi. */
  async evidenceExport(r) {
    const s = Jm[r], { copies: u, ambiguous: c } = await Yp(s, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: s,
      exportedAt: Date.now(),
      copies: u.map(({ reason: d, at: m, revision: p, digest: g, raw: y }) => ({ reason: d, at: m, revision: p, digest: g, raw: y })),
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
            const c = await s(u, hn);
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
          const c = await s(u, bt);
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
  /** Poistaa vain ilmoituksessa näytetyt kopiot ja epäselvän aikeen (UUSI-01.5). */
  forgetEvidence(r, s) {
    return this.evidenceAction(r, (u, c) => Zp(c, u, s, this.locks, { versions: On }));
  }
  /** Erikseen vahvistettu korvaus. Tuntematon alkuperäinen jää talteen eriävien kopioiden joukkoon. */
  replaceUnknown(r) {
    const s = this.evidence[r].unknown;
    if (!s) return Promise.resolve();
    if (s.where === "peili")
      return this.evidenceAction(r, (c, d) => em(d, c, s.digest, this.locks, { versions: On }));
    const u = () => {
      if (r === "practice") return { marked: {}, heard: {}, last: null, version: 1 };
      const c = eo();
      return delete c.practice, c;
    };
    return this.evidenceAction(r, (c, d) => zs(
      d,
      c,
      (m, p, g) => JSON.stringify(Fs(u(), p, g)),
      this.locks,
      { versions: On, replace: s.digest }
    ));
  }
  current() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(hn);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(r = this.current()) {
    if (!this.storage) return { data: this.data, fields: null };
    try {
      const s = r === null ? {} : JSON.parse(r);
      if (s && typeof s == "object" && (r === null || s.version === 1))
        return { data: { ...iv(r), practice: this.data.practice }, fields: s };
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
      const p = u?.fields && this.gameRaw(u.fields, this.data);
      let g = !1;
      if (p && this.storage)
        try {
          this.storage.setItem(hn, p), g = !0;
        } catch {
          this.warnGame();
        }
      else (this.storage || this.ordered) && this.warnGame();
      return c !== void 0 && s?.(c, g), c;
    }
    const d = this.storage;
    this.pendingWrites++;
    let m = c;
    return this.gameQueue = this.gameQueue.then(async () => {
      try {
        const p = await zs(hn, d, (g, y, S) => {
          const w = this.read(g);
          if (!w.fields) throw new Error("Pelin tallenne on tuntematon.");
          const _ = r(w.data);
          if (_ !== void 0)
            return m = _, this.gameRaw(w.fields, w.data, y, S);
        }, this.locks, { versions: On });
        this.memoryOnly = !1, this.remember("game", p), this.gameWarning = this.mirrorWarning("game", p), this.pendingWrites === 1 && (this.data = this.read(p.raw).data), m !== void 0 && s?.(m, !0);
      } catch {
        this.warnGame(), m !== void 0 && s?.(m, !1);
      } finally {
        this.pendingWrites--, this.practiceListeners.forEach((p) => p());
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
    const m = { ...r, ...d };
    return Object.hasOwn(m, "practice") && (this.separatedPractice || !this.ordered && Jn(this.storage?.getItem(bt) ?? null)?.version === 1) && delete m.practice, JSON.stringify(Fs(m, u, c));
  }
  removeEmbeddedPractice() {
    const r = this.current(), s = Jn(r);
    if (s?.version !== 1 || !Object.hasOwn(s, "practice") || !this.storage) return;
    const u = (c, d, m) => {
      const p = Jn(c);
      if (!(p?.version !== 1 || !Object.hasOwn(p, "practice")))
        return delete p.practice, JSON.stringify(Fs(p, d, m));
    };
    if (!this.ordered) {
      try {
        if (Jn(this.storage.getItem(bt))?.version !== 1) return;
        const c = u(r);
        c !== void 0 && this.storage.setItem(hn, c);
      } catch {
        this.warnGame();
      }
      return;
    }
    return zs(hn, this.storage, u, this.locks, { versions: On }).then((c) => {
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
    to(s) && this.change((u) => (u.run[r] = { level: s, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(r, s) {
    return this.change((u) => {
      if (r.riff === ki.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: c } = r, d = r.passed === !0, m = u.stats[c], p = m[r.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, g = d && !r.hint, y = d && (p.passed ?? 0) === 0, S = g && p.solo === 0, w = p.best !== void 0 && r.wrong < p.best, _ = p.best === void 0 ? r.wrong : Math.min(p.best, r.wrong);
      m[r.riff] = {
        ...p,
        done: p.done + 1,
        passed: (p.passed ?? 0) + (d ? 1 : 0),
        solo: p.solo + (g ? 1 : 0),
        lastAt: r.at,
        best: _
      }, u.results = [...u.results, { ...r, level: r.level ?? _f(r.riff)?.number }].slice(-300);
      let M = !1;
      const L = u.run[c], R = De.find((P) => P.number === L.level);
      return d && R.riffs.some((P) => P.id === r.riff) && !L.passed.includes(r.riff) && (L.passed = R.riffs.map((P) => P.id).filter((P) => P === r.riff || L.passed.includes(P)), L.passed.length === R.riffs.length && (M = !0, u.levels[c].includes(R.number) || (u.levels[c] = [...u.levels[c], R.number].sort((P, D) => P - D)))), { levelComplete: M, firstPass: y, firstStar: S, newBest: w };
    }, (u, c) => {
      !c && this.ordered && (this.unsavedGame.add(r), this.practiceListeners.forEach((d) => d())), s?.(u);
    });
  }
  practiceSnapshot(r = this.currentPractice(), s = this.current()) {
    if (!this.storage) return { value: this.practiceFields, migrate: !1, writable: !1 };
    try {
      if (r !== null) {
        const d = Jn(r);
        return d?.version !== 1 ? { value: {}, migrate: !1, writable: !1 } : { value: d, migrate: !1, writable: !0 };
      }
      const u = Jn(s), c = u?.version === 1 ? wi(u.practice) : null;
      return { value: c ?? {}, migrate: c !== null, writable: !0 };
    } catch {
      return { value: this.practiceFields, migrate: !1, writable: !1 };
    }
  }
  currentPractice() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(bt);
    } catch {
      return this.warnPractice(), null;
    }
  }
  warnPractice() {
    this.practiceInMemory = !0, this.practiceWarning = "Selain ei voinut tallentaa riffiharjoitusta. Tämän sivun muutoksia voi ladata erikseen.", this.practiceListeners.forEach((r) => r());
  }
  showPractice(r) {
    this.practiceFields = r, this.data.practice = Gf(r), this.practiceListeners.forEach((s) => s());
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
        if (this.storage.getItem(bt) !== null) return;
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
    const m = (y, S, w) => {
      const _ = this.practiceSnapshot(y, u);
      if (!_.writable) throw new Error("Riffiharjoituksen tallenne on tuntematon.");
      const M = { ..._.value }, L = r(M);
      if (!(!_.migrate && (s || !L)))
        return d = _.migrate, JSON.stringify(Fs({ marked: {}, heard: {}, last: null, ...M, version: 1 }, S, w));
    }, p = () => {
      const y = { ...this.practiceFields };
      r(y) && (c && this.unsavedPractice.push(c), this.showPractice(y)), this.warnPractice();
    };
    if (!this.ordered || !this.storage) {
      if (!this.storage) {
        p();
        return;
      }
      try {
        const y = m(this.currentPractice());
        y !== void 0 && (this.storage.setItem(bt, y), this.showPractice(Jn(y) ?? {})), d && this.removeEmbeddedPractice();
      } catch {
        p();
      }
      return;
    }
    const g = this.storage;
    return this.practiceQueue = this.practiceQueue.then(async () => {
      try {
        const y = await zs(bt, g, m, this.locks, { versions: On });
        this.practiceInMemory = !1, this.remember("practice", y), this.practiceWarning = this.mirrorWarning("practice", y), this.separatedPractice = y.raw !== null && y.mirrored, this.showPractice(this.practiceSnapshot(y.raw, u).value), d && y.mirrored && await this.removeEmbeddedPractice();
      } catch {
        p();
      }
    }), this.practiceQueue;
  }
  // ---- oikean kitaran riffiharjoitus ----
  /** Itse kuitattu (true) tai kuittaus poistettu (false). */
  setMarked(r, s, u = Date.now()) {
    ji(r) && this.changePractice((c) => {
      const d = { ...wi(c.marked) };
      return (s ? pn(d[r]) : !Object.hasOwn(d, r)) ? !1 : (s ? d[r] = u : delete d[r], c.marked = d, !0);
    }, { draft: { kind: "mark", riff: r, markedAt: s ? u : null } });
  }
  /** Mikrofoni kuuli koko riffin oikeassa järjestyksessä. */
  addHeard(r) {
    ji(r) && this.changePractice((s) => {
      const u = wi(s.heard), c = u?.[r];
      return s.heard = { ...u, [r]: (pn(c) ? c : 0) + 1 }, !0;
    }, { draft: { kind: "heard", riff: r } });
  }
  setPracticeLast(r, s) {
    ji(r) && this.changePractice((u) => {
      const c = wi(u.last);
      return c?.riff === r && c.step === s ? !1 : (u.last = { ...c, riff: r, step: s }, !0);
    }, { draft: { kind: "last", riff: r, step: s } });
  }
}
function lv(a, r) {
  const s = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" }), u = URL.createObjectURL(s), c = document.createElement("a");
  c.href = u, c.download = a, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function hf({ notice: a, label: r, file: s, actions: u, unknownRemoval: c, disabled: d = !1, changed: m }) {
  const { kept: p, ambiguous: g, unknown: y } = a, S = p.filter((P) => P.reason !== "tuntematon").length, w = p.length - S;
  if (!p.length && !g && !y) return null;
  const _ = async () => lv(s, await u.exportEvidence()), M = Xp(a), L = async () => {
    const D = [S === 1 ? "tallessa oleva eriävä kopio" : S > 1 ? `${S} tallessa olevaa eriävää kopiota` : "", g ? `epäselvän tallennuksen merkintä (revisio ${g.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${r}: poistetaanko ${D}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await u.forget(M), m?.());
  }, R = async () => {
    const P = y?.where === "peili" ? "yhteensopivuuskopio" : "tallenne";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${P} (${r})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${c} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await u.replace?.(), m?.());
  };
  return /* @__PURE__ */ f.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    y && /* @__PURE__ */ f.jsxs("p", { children: [
      y.where === "peili" ? `${r}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${r}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    S > 0 && /* @__PURE__ */ f.jsxs("p", { children: [
      r,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      S,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    w > 0 && /* @__PURE__ */ f.jsxs("p", { "data-testid": "unknown-copies", children: [
      r,
      ": tallessa on ",
      w === 1 ? "tuntemattoman tallennusversion kopio" : `${w} tuntemattoman tallennusversion kopiota`,
      ". Sen on voinut kirjoittaa esimerkiksi uudempi sivuversio. Sitä ei yhdistetty tietoihisi, eikä painike Poista eriävät kopiot poista sitä. ",
      c,
      " Kaikkia kopioita säilyy yhteensä enintään kolme uusinta. Lataa kopio, jos haluat säilyttää sen."
    ] }),
    g && /* @__PURE__ */ f.jsxs("p", { children: [
      r,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      g.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ f.jsx("button", { type: "button", onClick: () => {
        _();
      }, children: "Lataa eriävät kopiot" }),
      y && u.replace && /* @__PURE__ */ f.jsx("button", { type: "button", disabled: d, onClick: () => {
        R();
      }, children: y.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (S > 0 || g) && /* @__PURE__ */ f.jsx("button", { type: "button", disabled: d, onClick: () => {
        L();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
function pf() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
const mf = "Riffikaiussa kopiota ei voi poistaa erikseen. Se poistuu vasta, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta. Sivuston tietojen poisto poistaa myös kaikki muut tämän sivuston tallennetut tiedot.";
function av({ store: a }) {
  const [r] = te.useState(() => new Bp(new Ef(), a));
  return te.useEffect(() => () => {
    r.dispose();
  }, [r]), /* @__PURE__ */ f.jsx(Nm, { game: r });
}
function ov({ store: a }) {
  const [r] = te.useState(() => {
    const s = new Ef();
    return new Om(s, new Lm(s, a), a);
  });
  return te.useEffect(() => (r.refreshProgress(), a.subscribePractice(r.refreshProgress)), [r, a]), te.useEffect(() => () => {
    r.dispose();
  }, [r]), /* @__PURE__ */ f.jsx(Ym, { practice: r });
}
function uv({ mode: a }) {
  const [r] = te.useState(() => new sv(pf(), navigator.locks)), [s, u] = te.useState(!0);
  te.useEffect(() => {
    let y = !0;
    return r.initialize().then(() => {
      y && u(!1);
    }), () => {
      y = !1;
    };
  }, [r]), te.useEffect(() => {
    document.title = pm(a);
  }, [a]), te.useEffect(() => {
    const y = pf();
    if (!y) return;
    const S = (_) => {
      _.storageArea !== y || ![bt, hn, null].includes(_.key) || r.refreshPractice(_.key === null || _.key === bt && _.newValue === null);
    }, w = (_) => {
      _.persisted && r.refreshPractice();
    };
    return window.addEventListener("storage", S), window.addEventListener("pageshow", w), () => {
      window.removeEventListener("storage", S), window.removeEventListener("pageshow", w);
    };
  }, [r]);
  const c = te.useSyncExternalStore(r.subscribePractice, r.getWarning), d = te.useSyncExternalStore(r.subscribePractice, r.getUnconfirmedCount), m = te.useSyncExternalStore(r.subscribePractice, r.getGameEvidence), p = te.useSyncExternalStore(r.subscribePractice, r.getPracticeEvidence);
  function g() {
    const y = new Blob([JSON.stringify({ type: "riffikaiku-vahvistamattomat", ...r.unconfirmed }, null, 2)], { type: "application/json" }), S = URL.createObjectURL(y), w = document.createElement("a");
    w.href = S, w.download = "riffikaiku-vahvistamattomat.json", w.click(), setTimeout(() => URL.revokeObjectURL(S), 1e3);
  }
  return s ? /* @__PURE__ */ f.jsx("p", { role: "status", children: "Tarkistetaan selaintallennus…" }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
    c && /* @__PURE__ */ f.jsx("p", { role: "status", className: "riff-help", children: c }),
    d > 0 && /* @__PURE__ */ f.jsx("button", { type: "button", onClick: g, children: "Lataa vahvistamattomat riffitulokset" }),
    /* @__PURE__ */ f.jsx(
      hf,
      {
        notice: m,
        label: "Riffikaiku-peli",
        file: "riffikaiku-eriavat-kopiot.json",
        unknownRemoval: mf,
        actions: { exportEvidence: () => r.evidenceExport("game"), forget: (y) => r.forgetEvidence("game", y), replace: () => r.replaceUnknown("game") }
      }
    ),
    /* @__PURE__ */ f.jsx(
      hf,
      {
        notice: p,
        label: "Riffiharjoitus",
        file: "riffiharjoitus-eriavat-kopiot.json",
        unknownRemoval: mf,
        actions: { exportEvidence: () => r.evidenceExport("practice"), forget: (y) => r.forgetEvidence("practice", y), replace: () => r.replaceUnknown("practice") }
      }
    ),
    a === "harjoitus" ? /* @__PURE__ */ f.jsx(ov, { store: r }) : a === "peli" ? /* @__PURE__ */ f.jsx(av, { store: r }) : /* @__PURE__ */ f.jsx(Xm, { store: r })
  ] });
}
window.addEventListener("pagehide", () => Tp());
const vf = document.getElementById("riffikaiku");
vf && Xh.createRoot(vf).render(/* @__PURE__ */ f.jsx(te.StrictMode, { children: /* @__PURE__ */ f.jsx(uv, { mode: hm(location.search) }) }));
//# sourceMappingURL=app.js.map
