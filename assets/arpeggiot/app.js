var Jo = { exports: {} }, Jr = {}, qo = { exports: {} }, je = {};
var Ha;
function id() {
  if (Ha) return je;
  Ha = 1;
  var p = /* @__PURE__ */ Symbol.for("react.element"), w = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), k = /* @__PURE__ */ Symbol.for("react.strict_mode"), g = /* @__PURE__ */ Symbol.for("react.profiler"), y = /* @__PURE__ */ Symbol.for("react.provider"), S = /* @__PURE__ */ Symbol.for("react.context"), E = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), D = /* @__PURE__ */ Symbol.for("react.memo"), F = /* @__PURE__ */ Symbol.for("react.lazy"), N = Symbol.iterator;
  function z(f) {
    return f === null || typeof f != "object" ? null : (f = N && f[N] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var Q = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, $ = Object.assign, M = {};
  function I(f, _, ue) {
    this.props = f, this.context = _, this.refs = M, this.updater = ue || Q;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(f, _) {
    if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, f, _, "setState");
  }, I.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function q() {
  }
  q.prototype = I.prototype;
  function le(f, _, ue) {
    this.props = f, this.context = _, this.refs = M, this.updater = ue || Q;
  }
  var se = le.prototype = new q();
  se.constructor = le, $(se, I.prototype), se.isPureReactComponent = !0;
  var he = Array.isArray, Se = Object.prototype.hasOwnProperty, ze = { current: null }, ae = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(f, _, ue) {
    var te, pe = {}, ye = null, we = null;
    if (_ != null) for (te in _.ref !== void 0 && (we = _.ref), _.key !== void 0 && (ye = "" + _.key), _) Se.call(_, te) && !ae.hasOwnProperty(te) && (pe[te] = _[te]);
    var x = arguments.length - 2;
    if (x === 1) pe.children = ue;
    else if (1 < x) {
      for (var ie = Array(x), P = 0; P < x; P++) ie[P] = arguments[P + 2];
      pe.children = ie;
    }
    if (f && f.defaultProps) for (te in x = f.defaultProps, x) pe[te] === void 0 && (pe[te] = x[te]);
    return { $$typeof: p, type: f, key: ye, ref: we, props: pe, _owner: ze.current };
  }
  function ee(f, _) {
    return { $$typeof: p, type: f.type, key: _, ref: f.ref, props: f.props, _owner: f._owner };
  }
  function ve(f) {
    return typeof f == "object" && f !== null && f.$$typeof === p;
  }
  function _e(f) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(ue) {
      return _[ue];
    });
  }
  var ce = /\/+/g;
  function Ee(f, _) {
    return typeof f == "object" && f !== null && f.key != null ? _e("" + f.key) : _.toString(36);
  }
  function Le(f, _, ue, te, pe) {
    var ye = typeof f;
    (ye === "undefined" || ye === "boolean") && (f = null);
    var we = !1;
    if (f === null) we = !0;
    else switch (ye) {
      case "string":
      case "number":
        we = !0;
        break;
      case "object":
        switch (f.$$typeof) {
          case p:
          case w:
            we = !0;
        }
    }
    if (we) return we = f, pe = pe(we), f = te === "" ? "." + Ee(we, 0) : te, he(pe) ? (ue = "", f != null && (ue = f.replace(ce, "$&/") + "/"), Le(pe, _, ue, "", function(P) {
      return P;
    })) : pe != null && (ve(pe) && (pe = ee(pe, ue + (!pe.key || we && we.key === pe.key ? "" : ("" + pe.key).replace(ce, "$&/") + "/") + f)), _.push(pe)), 1;
    if (we = 0, te = te === "" ? "." : te + ":", he(f)) for (var x = 0; x < f.length; x++) {
      ye = f[x];
      var ie = te + Ee(ye, x);
      we += Le(ye, _, ue, ie, pe);
    }
    else if (ie = z(f), typeof ie == "function") for (f = ie.call(f), x = 0; !(ye = f.next()).done; ) ye = ye.value, ie = te + Ee(ye, x++), we += Le(ye, _, ue, ie, pe);
    else if (ye === "object") throw _ = String(f), Error("Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead.");
    return we;
  }
  function Be(f, _, ue) {
    if (f == null) return f;
    var te = [], pe = 0;
    return Le(f, te, "", "", function(ye) {
      return _.call(ue, ye, pe++);
    }), te;
  }
  function Ce(f) {
    if (f._status === -1) {
      var _ = f._result;
      _ = _(), _.then(function(ue) {
        (f._status === 0 || f._status === -1) && (f._status = 1, f._result = ue);
      }, function(ue) {
        (f._status === 0 || f._status === -1) && (f._status = 2, f._result = ue);
      }), f._status === -1 && (f._status = 0, f._result = _);
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var Re = { current: null }, A = { transition: null }, W = { ReactCurrentDispatcher: Re, ReactCurrentBatchConfig: A, ReactCurrentOwner: ze };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return je.Children = { map: Be, forEach: function(f, _, ue) {
    Be(f, function() {
      _.apply(this, arguments);
    }, ue);
  }, count: function(f) {
    var _ = 0;
    return Be(f, function() {
      _++;
    }), _;
  }, toArray: function(f) {
    return Be(f, function(_) {
      return _;
    }) || [];
  }, only: function(f) {
    if (!ve(f)) throw Error("React.Children.only expected to receive a single React element child.");
    return f;
  } }, je.Component = I, je.Fragment = s, je.Profiler = g, je.PureComponent = le, je.StrictMode = k, je.Suspense = R, je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W, je.act = O, je.cloneElement = function(f, _, ue) {
    if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
    var te = $({}, f.props), pe = f.key, ye = f.ref, we = f._owner;
    if (_ != null) {
      if (_.ref !== void 0 && (ye = _.ref, we = ze.current), _.key !== void 0 && (pe = "" + _.key), f.type && f.type.defaultProps) var x = f.type.defaultProps;
      for (ie in _) Se.call(_, ie) && !ae.hasOwnProperty(ie) && (te[ie] = _[ie] === void 0 && x !== void 0 ? x[ie] : _[ie]);
    }
    var ie = arguments.length - 2;
    if (ie === 1) te.children = ue;
    else if (1 < ie) {
      x = Array(ie);
      for (var P = 0; P < ie; P++) x[P] = arguments[P + 2];
      te.children = x;
    }
    return { $$typeof: p, type: f.type, key: pe, ref: ye, props: te, _owner: we };
  }, je.createContext = function(f) {
    return f = { $$typeof: S, _currentValue: f, _currentValue2: f, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, f.Provider = { $$typeof: y, _context: f }, f.Consumer = f;
  }, je.createElement = V, je.createFactory = function(f) {
    var _ = V.bind(null, f);
    return _.type = f, _;
  }, je.createRef = function() {
    return { current: null };
  }, je.forwardRef = function(f) {
    return { $$typeof: E, render: f };
  }, je.isValidElement = ve, je.lazy = function(f) {
    return { $$typeof: F, _payload: { _status: -1, _result: f }, _init: Ce };
  }, je.memo = function(f, _) {
    return { $$typeof: D, type: f, compare: _ === void 0 ? null : _ };
  }, je.startTransition = function(f) {
    var _ = A.transition;
    A.transition = {};
    try {
      f();
    } finally {
      A.transition = _;
    }
  }, je.unstable_act = O, je.useCallback = function(f, _) {
    return Re.current.useCallback(f, _);
  }, je.useContext = function(f) {
    return Re.current.useContext(f);
  }, je.useDebugValue = function() {
  }, je.useDeferredValue = function(f) {
    return Re.current.useDeferredValue(f);
  }, je.useEffect = function(f, _) {
    return Re.current.useEffect(f, _);
  }, je.useId = function() {
    return Re.current.useId();
  }, je.useImperativeHandle = function(f, _, ue) {
    return Re.current.useImperativeHandle(f, _, ue);
  }, je.useInsertionEffect = function(f, _) {
    return Re.current.useInsertionEffect(f, _);
  }, je.useLayoutEffect = function(f, _) {
    return Re.current.useLayoutEffect(f, _);
  }, je.useMemo = function(f, _) {
    return Re.current.useMemo(f, _);
  }, je.useReducer = function(f, _, ue) {
    return Re.current.useReducer(f, _, ue);
  }, je.useRef = function(f) {
    return Re.current.useRef(f);
  }, je.useState = function(f) {
    return Re.current.useState(f);
  }, je.useSyncExternalStore = function(f, _, ue) {
    return Re.current.useSyncExternalStore(f, _, ue);
  }, je.useTransition = function() {
    return Re.current.useTransition();
  }, je.version = "18.3.1", je;
}
var Qa;
function os() {
  return Qa || (Qa = 1, qo.exports = id()), qo.exports;
}
var Ka;
function od() {
  if (Ka) return Jr;
  Ka = 1;
  var p = os(), w = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), k = Object.prototype.hasOwnProperty, g = p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, y = { key: !0, ref: !0, __self: !0, __source: !0 };
  function S(E, R, D) {
    var F, N = {}, z = null, Q = null;
    D !== void 0 && (z = "" + D), R.key !== void 0 && (z = "" + R.key), R.ref !== void 0 && (Q = R.ref);
    for (F in R) k.call(R, F) && !y.hasOwnProperty(F) && (N[F] = R[F]);
    if (E && E.defaultProps) for (F in R = E.defaultProps, R) N[F] === void 0 && (N[F] = R[F]);
    return { $$typeof: w, type: E, key: z, ref: Q, props: N, _owner: g.current };
  }
  return Jr.Fragment = s, Jr.jsx = S, Jr.jsxs = S, Jr;
}
var Ga;
function sd() {
  return Ga || (Ga = 1, Jo.exports = od()), Jo.exports;
}
var d = sd(), si = {}, bo = { exports: {} }, xt = {}, es = { exports: {} }, ts = {};
var Ya;
function ud() {
  return Ya || (Ya = 1, (function(p) {
    function w(A, W) {
      var O = A.length;
      A.push(W);
      e: for (; 0 < O; ) {
        var f = O - 1 >>> 1, _ = A[f];
        if (0 < g(_, W)) A[f] = W, A[O] = _, O = f;
        else break e;
      }
    }
    function s(A) {
      return A.length === 0 ? null : A[0];
    }
    function k(A) {
      if (A.length === 0) return null;
      var W = A[0], O = A.pop();
      if (O !== W) {
        A[0] = O;
        e: for (var f = 0, _ = A.length, ue = _ >>> 1; f < ue; ) {
          var te = 2 * (f + 1) - 1, pe = A[te], ye = te + 1, we = A[ye];
          if (0 > g(pe, O)) ye < _ && 0 > g(we, pe) ? (A[f] = we, A[ye] = O, f = ye) : (A[f] = pe, A[te] = O, f = te);
          else if (ye < _ && 0 > g(we, O)) A[f] = we, A[ye] = O, f = ye;
          else break e;
        }
      }
      return W;
    }
    function g(A, W) {
      var O = A.sortIndex - W.sortIndex;
      return O !== 0 ? O : A.id - W.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var y = performance;
      p.unstable_now = function() {
        return y.now();
      };
    } else {
      var S = Date, E = S.now();
      p.unstable_now = function() {
        return S.now() - E;
      };
    }
    var R = [], D = [], F = 1, N = null, z = 3, Q = !1, $ = !1, M = !1, I = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, le = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function se(A) {
      for (var W = s(D); W !== null; ) {
        if (W.callback === null) k(D);
        else if (W.startTime <= A) k(D), W.sortIndex = W.expirationTime, w(R, W);
        else break;
        W = s(D);
      }
    }
    function he(A) {
      if (M = !1, se(A), !$) if (s(R) !== null) $ = !0, Ce(Se);
      else {
        var W = s(D);
        W !== null && Re(he, W.startTime - A);
      }
    }
    function Se(A, W) {
      $ = !1, M && (M = !1, q(V), V = -1), Q = !0;
      var O = z;
      try {
        for (se(W), N = s(R); N !== null && (!(N.expirationTime > W) || A && !_e()); ) {
          var f = N.callback;
          if (typeof f == "function") {
            N.callback = null, z = N.priorityLevel;
            var _ = f(N.expirationTime <= W);
            W = p.unstable_now(), typeof _ == "function" ? N.callback = _ : N === s(R) && k(R), se(W);
          } else k(R);
          N = s(R);
        }
        if (N !== null) var ue = !0;
        else {
          var te = s(D);
          te !== null && Re(he, te.startTime - W), ue = !1;
        }
        return ue;
      } finally {
        N = null, z = O, Q = !1;
      }
    }
    var ze = !1, ae = null, V = -1, ee = 5, ve = -1;
    function _e() {
      return !(p.unstable_now() - ve < ee);
    }
    function ce() {
      if (ae !== null) {
        var A = p.unstable_now();
        ve = A;
        var W = !0;
        try {
          W = ae(!0, A);
        } finally {
          W ? Ee() : (ze = !1, ae = null);
        }
      } else ze = !1;
    }
    var Ee;
    if (typeof le == "function") Ee = function() {
      le(ce);
    };
    else if (typeof MessageChannel < "u") {
      var Le = new MessageChannel(), Be = Le.port2;
      Le.port1.onmessage = ce, Ee = function() {
        Be.postMessage(null);
      };
    } else Ee = function() {
      I(ce, 0);
    };
    function Ce(A) {
      ae = A, ze || (ze = !0, Ee());
    }
    function Re(A, W) {
      V = I(function() {
        A(p.unstable_now());
      }, W);
    }
    p.unstable_IdlePriority = 5, p.unstable_ImmediatePriority = 1, p.unstable_LowPriority = 4, p.unstable_NormalPriority = 3, p.unstable_Profiling = null, p.unstable_UserBlockingPriority = 2, p.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, p.unstable_continueExecution = function() {
      $ || Q || ($ = !0, Ce(Se));
    }, p.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < A ? Math.floor(1e3 / A) : 5;
    }, p.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, p.unstable_getFirstCallbackNode = function() {
      return s(R);
    }, p.unstable_next = function(A) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = z;
      }
      var O = z;
      z = W;
      try {
        return A();
      } finally {
        z = O;
      }
    }, p.unstable_pauseExecution = function() {
    }, p.unstable_requestPaint = function() {
    }, p.unstable_runWithPriority = function(A, W) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var O = z;
      z = A;
      try {
        return W();
      } finally {
        z = O;
      }
    }, p.unstable_scheduleCallback = function(A, W, O) {
      var f = p.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? f + O : f) : O = f, A) {
        case 1:
          var _ = -1;
          break;
        case 2:
          _ = 250;
          break;
        case 5:
          _ = 1073741823;
          break;
        case 4:
          _ = 1e4;
          break;
        default:
          _ = 5e3;
      }
      return _ = O + _, A = { id: F++, callback: W, priorityLevel: A, startTime: O, expirationTime: _, sortIndex: -1 }, O > f ? (A.sortIndex = O, w(D, A), s(R) === null && A === s(D) && (M ? (q(V), V = -1) : M = !0, Re(he, O - f))) : (A.sortIndex = _, w(R, A), $ || Q || ($ = !0, Ce(Se))), A;
    }, p.unstable_shouldYield = _e, p.unstable_wrapCallback = function(A) {
      var W = z;
      return function() {
        var O = z;
        z = W;
        try {
          return A.apply(this, arguments);
        } finally {
          z = O;
        }
      };
    };
  })(ts)), ts;
}
var Xa;
function ad() {
  return Xa || (Xa = 1, es.exports = ud()), es.exports;
}
var Za;
function cd() {
  if (Za) return xt;
  Za = 1;
  var p = os(), w = ad();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var k = /* @__PURE__ */ new Set(), g = {};
  function y(e, t) {
    S(e, t), S(e + "Capture", t);
  }
  function S(e, t) {
    for (g[e] = t, e = 0; e < t.length; e++) k.add(t[e]);
  }
  var E = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), R = Object.prototype.hasOwnProperty, D = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, F = {}, N = {};
  function z(e) {
    return R.call(N, e) ? !0 : R.call(F, e) ? !1 : D.test(e) ? N[e] = !0 : (F[e] = !0, !1);
  }
  function Q(e, t, n, r) {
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
  function $(e, t, n, r) {
    if (t === null || typeof t > "u" || Q(e, t, n, r)) return !0;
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
  function M(e, t, n, r, l, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o;
  }
  var I = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    I[e] = new M(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    I[t] = new M(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    I[e] = new M(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    I[e] = new M(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    I[e] = new M(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    I[e] = new M(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    I[e] = new M(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    I[e] = new M(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    I[e] = new M(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var q = /[\-:]([a-z])/g;
  function le(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      q,
      le
    );
    I[t] = new M(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(q, le);
    I[t] = new M(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(q, le);
    I[t] = new M(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    I[e] = new M(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), I.xlinkHref = new M("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    I[e] = new M(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function se(e, t, n, r) {
    var l = I.hasOwnProperty(t) ? I[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && ($(t, n, l, r) && (n = null), r || l === null ? z(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var he = p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Se = /* @__PURE__ */ Symbol.for("react.element"), ze = /* @__PURE__ */ Symbol.for("react.portal"), ae = /* @__PURE__ */ Symbol.for("react.fragment"), V = /* @__PURE__ */ Symbol.for("react.strict_mode"), ee = /* @__PURE__ */ Symbol.for("react.profiler"), ve = /* @__PURE__ */ Symbol.for("react.provider"), _e = /* @__PURE__ */ Symbol.for("react.context"), ce = /* @__PURE__ */ Symbol.for("react.forward_ref"), Ee = /* @__PURE__ */ Symbol.for("react.suspense"), Le = /* @__PURE__ */ Symbol.for("react.suspense_list"), Be = /* @__PURE__ */ Symbol.for("react.memo"), Ce = /* @__PURE__ */ Symbol.for("react.lazy"), Re = /* @__PURE__ */ Symbol.for("react.offscreen"), A = Symbol.iterator;
  function W(e) {
    return e === null || typeof e != "object" ? null : (e = A && e[A] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var O = Object.assign, f;
  function _(e) {
    if (f === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      f = t && t[1] || "";
    }
    return `
` + f + e;
  }
  var ue = !1;
  function te(e, t) {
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
        } catch (v) {
          var r = v;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (v) {
          r = v;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (v) {
          r = v;
        }
        e();
      }
    } catch (v) {
      if (v && r && typeof v.stack == "string") {
        for (var l = v.stack.split(`
`), i = r.stack.split(`
`), o = l.length - 1, u = i.length - 1; 1 <= o && 0 <= u && l[o] !== i[u]; ) u--;
        for (; 1 <= o && 0 <= u; o--, u--) if (l[o] !== i[u]) {
          if (o !== 1 || u !== 1)
            do
              if (o--, u--, 0 > u || l[o] !== i[u]) {
                var a = `
` + l[o].replace(" at new ", " at ");
                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
              }
            while (1 <= o && 0 <= u);
          break;
        }
      }
    } finally {
      ue = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? _(e) : "";
  }
  function pe(e) {
    switch (e.tag) {
      case 5:
        return _(e.type);
      case 16:
        return _("Lazy");
      case 13:
        return _("Suspense");
      case 19:
        return _("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = te(e.type, !1), e;
      case 11:
        return e = te(e.type.render, !1), e;
      case 1:
        return e = te(e.type, !0), e;
      default:
        return "";
    }
  }
  function ye(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ae:
        return "Fragment";
      case ze:
        return "Portal";
      case ee:
        return "Profiler";
      case V:
        return "StrictMode";
      case Ee:
        return "Suspense";
      case Le:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case _e:
        return (e.displayName || "Context") + ".Consumer";
      case ve:
        return (e._context.displayName || "Context") + ".Provider";
      case ce:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Be:
        return t = e.displayName || null, t !== null ? t : ye(e.type) || "Memo";
      case Ce:
        t = e._payload, e = e._init;
        try {
          return ye(e(t));
        } catch {
        }
    }
    return null;
  }
  function we(e) {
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
  function x(e) {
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
  function ie(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function P(e) {
    var t = ie(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(o) {
        r = "" + o, i.call(this, o);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(o) {
        r = "" + o;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function G(e) {
    e._valueTracker || (e._valueTracker = P(e));
  }
  function B(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = ie(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function b(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function de(e, t) {
    var n = t.checked;
    return O({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function X(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = x(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function oe(e, t) {
    t = t.checked, t != null && se(e, "checked", t, !1);
  }
  function Z(e, t) {
    oe(e, t);
    var n = x(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? ge(e, t.type, n) : t.hasOwnProperty("defaultValue") && ge(e, t.type, x(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function me(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function ge(e, t, n) {
    (t !== "number" || b(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Ne = Array.isArray;
  function Ae(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + x(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Pe(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return O({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ue(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (Ne(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: x(n) };
  }
  function tt(e, t) {
    var n = x(t.value), r = x(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Zt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function pt(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Oe(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? pt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Ye, Nt = (function(e) {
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
  var Jt = {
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
  }, De = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Jt).forEach(function(e) {
    De.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Jt[t] = Jt[e];
    });
  });
  function Ie(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Jt.hasOwnProperty(e) && Jt[e] ? ("" + t).trim() : t + "px";
  }
  function xe(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Ie(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var ke = O({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function nt(e, t) {
    if (t) {
      if (ke[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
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
  var qt = null;
  function jt(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Tn = null, Vt = null, Wt = null;
  function Wn(e) {
    if (e = Or(e)) {
      if (typeof Tn != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = Sl(t), Tn(e.stateNode, e.type, t));
    }
  }
  function us(e) {
    Vt ? Wt ? Wt.push(e) : Wt = [e] : Vt = e;
  }
  function as() {
    if (Vt) {
      var e = Vt, t = Wt;
      if (Wt = Vt = null, Wn(e), t) for (e = 0; e < t.length; e++) Wn(t[e]);
    }
  }
  function cs(e, t) {
    return e(t);
  }
  function fs() {
  }
  var pi = !1;
  function ds(e, t, n) {
    if (pi) return e(t, n);
    pi = !0;
    try {
      return cs(e, t, n);
    } finally {
      pi = !1, (Vt !== null || Wt !== null) && (fs(), as());
    }
  }
  function mr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Sl(n);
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
  var hi = !1;
  if (E) try {
    var vr = {};
    Object.defineProperty(vr, "passive", { get: function() {
      hi = !0;
    } }), window.addEventListener("test", vr, vr), window.removeEventListener("test", vr, vr);
  } catch {
    hi = !1;
  }
  function cc(e, t, n, r, l, i, o, u, a) {
    var v = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, v);
    } catch (j) {
      this.onError(j);
    }
  }
  var yr = !1, el = null, tl = !1, mi = null, fc = { onError: function(e) {
    yr = !0, el = e;
  } };
  function dc(e, t, n, r, l, i, o, u, a) {
    yr = !1, el = null, cc.apply(fc, arguments);
  }
  function pc(e, t, n, r, l, i, o, u, a) {
    if (dc.apply(this, arguments), yr) {
      if (yr) {
        var v = el;
        yr = !1, el = null;
      } else throw Error(s(198));
      tl || (tl = !0, mi = v);
    }
  }
  function Rn(e) {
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
  function ps(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function hs(e) {
    if (Rn(e) !== e) throw Error(s(188));
  }
  function hc(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Rn(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return hs(l), e;
          if (i === r) return hs(l), t;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var o = !1, u = l.child; u; ) {
          if (u === n) {
            o = !0, n = l, r = i;
            break;
          }
          if (u === r) {
            o = !0, r = l, n = i;
            break;
          }
          u = u.sibling;
        }
        if (!o) {
          for (u = i.child; u; ) {
            if (u === n) {
              o = !0, n = i, r = l;
              break;
            }
            if (u === r) {
              o = !0, r = i, n = l;
              break;
            }
            u = u.sibling;
          }
          if (!o) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function ms(e) {
    return e = hc(e), e !== null ? vs(e) : null;
  }
  function vs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = vs(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ys = w.unstable_scheduleCallback, gs = w.unstable_cancelCallback, mc = w.unstable_shouldYield, vc = w.unstable_requestPaint, Ze = w.unstable_now, yc = w.unstable_getCurrentPriorityLevel, vi = w.unstable_ImmediatePriority, ks = w.unstable_UserBlockingPriority, nl = w.unstable_NormalPriority, gc = w.unstable_LowPriority, ws = w.unstable_IdlePriority, rl = null, Ht = null;
  function kc(e) {
    if (Ht && typeof Ht.onCommitFiberRoot == "function") try {
      Ht.onCommitFiberRoot(rl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var At = Math.clz32 ? Math.clz32 : Sc, wc = Math.log, xc = Math.LN2;
  function Sc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (wc(e) / xc | 0) | 0;
  }
  var ll = 64, il = 4194304;
  function gr(e) {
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
  function ol(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, o = n & 268435455;
    if (o !== 0) {
      var u = o & ~l;
      u !== 0 ? r = gr(u) : (i &= o, i !== 0 && (r = gr(i)));
    } else o = n & ~l, o !== 0 ? r = gr(o) : i !== 0 && (r = gr(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - At(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Ec(e, t) {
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
  function _c(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var o = 31 - At(i), u = 1 << o, a = l[o];
      a === -1 ? ((u & n) === 0 || (u & r) !== 0) && (l[o] = Ec(u, t)) : a <= t && (e.expiredLanes |= u), i &= ~u;
    }
  }
  function yi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function xs() {
    var e = ll;
    return ll <<= 1, (ll & 4194240) === 0 && (ll = 64), e;
  }
  function gi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function kr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - At(t), e[t] = n;
  }
  function Cc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - At(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function ki(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - At(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var $e = 0;
  function Ss(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Es, wi, _s, Cs, Ns, xi = !1, sl = [], an = null, cn = null, fn = null, wr = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Map(), dn = [], Nc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function js(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        an = null;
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
        wr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xr.delete(t.pointerId);
    }
  }
  function Sr(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = Or(t), t !== null && wi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function jc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return an = Sr(an, e, t, n, r, l), !0;
      case "dragenter":
        return cn = Sr(cn, e, t, n, r, l), !0;
      case "mouseover":
        return fn = Sr(fn, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return wr.set(i, Sr(wr.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, xr.set(i, Sr(xr.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Ts(e) {
    var t = Pn(e.target);
    if (t !== null) {
      var n = Rn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ps(n), t !== null) {
            e.blockedOn = t, Ns(e.priority, function() {
              _s(n);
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
  function ul(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ei(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        qt = r, n.target.dispatchEvent(r), qt = null;
      } else return t = Or(n), t !== null && wi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Rs(e, t, n) {
    ul(e) && n.delete(t);
  }
  function Tc() {
    xi = !1, an !== null && ul(an) && (an = null), cn !== null && ul(cn) && (cn = null), fn !== null && ul(fn) && (fn = null), wr.forEach(Rs), xr.forEach(Rs);
  }
  function Er(e, t) {
    e.blockedOn === t && (e.blockedOn = null, xi || (xi = !0, w.unstable_scheduleCallback(w.unstable_NormalPriority, Tc)));
  }
  function _r(e) {
    function t(l) {
      return Er(l, e);
    }
    if (0 < sl.length) {
      Er(sl[0], e);
      for (var n = 1; n < sl.length; n++) {
        var r = sl[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (an !== null && Er(an, e), cn !== null && Er(cn, e), fn !== null && Er(fn, e), wr.forEach(t), xr.forEach(t), n = 0; n < dn.length; n++) r = dn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < dn.length && (n = dn[0], n.blockedOn === null); ) Ts(n), n.blockedOn === null && dn.shift();
  }
  var Hn = he.ReactCurrentBatchConfig, al = !0;
  function Rc(e, t, n, r) {
    var l = $e, i = Hn.transition;
    Hn.transition = null;
    try {
      $e = 1, Si(e, t, n, r);
    } finally {
      $e = l, Hn.transition = i;
    }
  }
  function Pc(e, t, n, r) {
    var l = $e, i = Hn.transition;
    Hn.transition = null;
    try {
      $e = 4, Si(e, t, n, r);
    } finally {
      $e = l, Hn.transition = i;
    }
  }
  function Si(e, t, n, r) {
    if (al) {
      var l = Ei(e, t, n, r);
      if (l === null) Bi(e, t, r, cl, n), js(e, r);
      else if (jc(l, e, t, n, r)) r.stopPropagation();
      else if (js(e, r), t & 4 && -1 < Nc.indexOf(e)) {
        for (; l !== null; ) {
          var i = Or(l);
          if (i !== null && Es(i), i = Ei(e, t, n, r), i === null && Bi(e, t, r, cl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Bi(e, t, r, null, n);
    }
  }
  var cl = null;
  function Ei(e, t, n, r) {
    if (cl = null, e = jt(r), e = Pn(e), e !== null) if (t = Rn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = ps(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return cl = e, null;
  }
  function Ps(e) {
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
        switch (yc()) {
          case vi:
            return 1;
          case ks:
            return 4;
          case nl:
          case gc:
            return 16;
          case ws:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var pn = null, _i = null, fl = null;
  function Ls() {
    if (fl) return fl;
    var e, t = _i, n = t.length, r, l = "value" in pn ? pn.value : pn.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === l[i - r]; r++) ;
    return fl = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function dl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function pl() {
    return !0;
  }
  function zs() {
    return !1;
  }
  function St(e) {
    function t(n, r, l, i, o) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(i) : i[u]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? pl : zs, this.isPropagationStopped = zs, this;
    }
    return O(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = pl);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = pl);
    }, persist: function() {
    }, isPersistent: pl }), t;
  }
  var Qn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ci = St(Qn), Cr = O({}, Qn, { view: 0, detail: 0 }), Lc = St(Cr), Ni, ji, Nr, hl = O({}, Cr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ri, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Nr && (Nr && e.type === "mousemove" ? (Ni = e.screenX - Nr.screenX, ji = e.screenY - Nr.screenY) : ji = Ni = 0, Nr = e), Ni);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ji;
  } }), Ms = St(hl), zc = O({}, hl, { dataTransfer: 0 }), Mc = St(zc), Ac = O({}, Cr, { relatedTarget: 0 }), Ti = St(Ac), Fc = O({}, Qn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Oc = St(Fc), Dc = O({}, Qn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ic = St(Dc), $c = O({}, Qn, { data: 0 }), As = St($c), Bc = {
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
  }, Uc = {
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
  }, Vc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Wc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Vc[e]) ? !!t[e] : !1;
  }
  function Ri() {
    return Wc;
  }
  var Hc = O({}, Cr, { key: function(e) {
    if (e.key) {
      var t = Bc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = dl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Uc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ri, charCode: function(e) {
    return e.type === "keypress" ? dl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? dl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Qc = St(Hc), Kc = O({}, hl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Fs = St(Kc), Gc = O({}, Cr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ri }), Yc = St(Gc), Xc = O({}, Qn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Zc = St(Xc), Jc = O({}, hl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), qc = St(Jc), bc = [9, 13, 27, 32], Pi = E && "CompositionEvent" in window, jr = null;
  E && "documentMode" in document && (jr = document.documentMode);
  var ef = E && "TextEvent" in window && !jr, Os = E && (!Pi || jr && 8 < jr && 11 >= jr), Ds = " ", Is = !1;
  function $s(e, t) {
    switch (e) {
      case "keyup":
        return bc.indexOf(t.keyCode) !== -1;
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
  function Bs(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Kn = !1;
  function tf(e, t) {
    switch (e) {
      case "compositionend":
        return Bs(t);
      case "keypress":
        return t.which !== 32 ? null : (Is = !0, Ds);
      case "textInput":
        return e = t.data, e === Ds && Is ? null : e;
      default:
        return null;
    }
  }
  function nf(e, t) {
    if (Kn) return e === "compositionend" || !Pi && $s(e, t) ? (e = Ls(), fl = _i = pn = null, Kn = !1, e) : null;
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
        return Os && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var rf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Us(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!rf[e.type] : t === "textarea";
  }
  function Vs(e, t, n, r) {
    us(r), t = kl(t, "onChange"), 0 < t.length && (n = new Ci("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Tr = null, Rr = null;
  function lf(e) {
    ou(e, 0);
  }
  function ml(e) {
    var t = Jn(e);
    if (B(t)) return e;
  }
  function of(e, t) {
    if (e === "change") return t;
  }
  var Ws = !1;
  if (E) {
    var Li;
    if (E) {
      var zi = "oninput" in document;
      if (!zi) {
        var Hs = document.createElement("div");
        Hs.setAttribute("oninput", "return;"), zi = typeof Hs.oninput == "function";
      }
      Li = zi;
    } else Li = !1;
    Ws = Li && (!document.documentMode || 9 < document.documentMode);
  }
  function Qs() {
    Tr && (Tr.detachEvent("onpropertychange", Ks), Rr = Tr = null);
  }
  function Ks(e) {
    if (e.propertyName === "value" && ml(Rr)) {
      var t = [];
      Vs(t, Rr, e, jt(e)), ds(lf, t);
    }
  }
  function sf(e, t, n) {
    e === "focusin" ? (Qs(), Tr = t, Rr = n, Tr.attachEvent("onpropertychange", Ks)) : e === "focusout" && Qs();
  }
  function uf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return ml(Rr);
  }
  function af(e, t) {
    if (e === "click") return ml(t);
  }
  function cf(e, t) {
    if (e === "input" || e === "change") return ml(t);
  }
  function ff(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ft = typeof Object.is == "function" ? Object.is : ff;
  function Pr(e, t) {
    if (Ft(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!R.call(t, l) || !Ft(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Gs(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ys(e, t) {
    var n = Gs(e);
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
      n = Gs(n);
    }
  }
  function Xs(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Xs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Zs() {
    for (var e = window, t = b(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = b(e.document);
    }
    return t;
  }
  function Mi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function df(e) {
    var t = Zs(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Xs(n.ownerDocument.documentElement, n)) {
      if (r !== null && Mi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = Ys(n, i);
          var o = Ys(
            n,
            r
          );
          l && o && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var pf = E && "documentMode" in document && 11 >= document.documentMode, Gn = null, Ai = null, Lr = null, Fi = !1;
  function Js(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Fi || Gn == null || Gn !== b(r) || (r = Gn, "selectionStart" in r && Mi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Lr && Pr(Lr, r) || (Lr = r, r = kl(Ai, "onSelect"), 0 < r.length && (t = new Ci("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Gn)));
  }
  function vl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Yn = { animationend: vl("Animation", "AnimationEnd"), animationiteration: vl("Animation", "AnimationIteration"), animationstart: vl("Animation", "AnimationStart"), transitionend: vl("Transition", "TransitionEnd") }, Oi = {}, qs = {};
  E && (qs = document.createElement("div").style, "AnimationEvent" in window || (delete Yn.animationend.animation, delete Yn.animationiteration.animation, delete Yn.animationstart.animation), "TransitionEvent" in window || delete Yn.transitionend.transition);
  function yl(e) {
    if (Oi[e]) return Oi[e];
    if (!Yn[e]) return e;
    var t = Yn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in qs) return Oi[e] = t[n];
    return e;
  }
  var bs = yl("animationend"), eu = yl("animationiteration"), tu = yl("animationstart"), nu = yl("transitionend"), ru = /* @__PURE__ */ new Map(), lu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function hn(e, t) {
    ru.set(e, t), y(t, [e]);
  }
  for (var Di = 0; Di < lu.length; Di++) {
    var Ii = lu[Di], hf = Ii.toLowerCase(), mf = Ii[0].toUpperCase() + Ii.slice(1);
    hn(hf, "on" + mf);
  }
  hn(bs, "onAnimationEnd"), hn(eu, "onAnimationIteration"), hn(tu, "onAnimationStart"), hn("dblclick", "onDoubleClick"), hn("focusin", "onFocus"), hn("focusout", "onBlur"), hn(nu, "onTransitionEnd"), S("onMouseEnter", ["mouseout", "mouseover"]), S("onMouseLeave", ["mouseout", "mouseover"]), S("onPointerEnter", ["pointerout", "pointerover"]), S("onPointerLeave", ["pointerout", "pointerover"]), y("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), y("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), y("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), y("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), y("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), y("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var zr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vf = new Set("cancel close invalid load scroll toggle".split(" ").concat(zr));
  function iu(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, pc(r, t, void 0, e), e.currentTarget = null;
  }
  function ou(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var o = r.length - 1; 0 <= o; o--) {
          var u = r[o], a = u.instance, v = u.currentTarget;
          if (u = u.listener, a !== i && l.isPropagationStopped()) break e;
          iu(l, u, v), i = a;
        }
        else for (o = 0; o < r.length; o++) {
          if (u = r[o], a = u.instance, v = u.currentTarget, u = u.listener, a !== i && l.isPropagationStopped()) break e;
          iu(l, u, v), i = a;
        }
      }
    }
    if (tl) throw e = mi, tl = !1, mi = null, e;
  }
  function We(e, t) {
    var n = t[Ki];
    n === void 0 && (n = t[Ki] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (su(t, e, 2, !1), n.add(r));
  }
  function $i(e, t, n) {
    var r = 0;
    t && (r |= 4), su(n, e, r, t);
  }
  var gl = "_reactListening" + Math.random().toString(36).slice(2);
  function Mr(e) {
    if (!e[gl]) {
      e[gl] = !0, k.forEach(function(n) {
        n !== "selectionchange" && (vf.has(n) || $i(n, !1, e), $i(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[gl] || (t[gl] = !0, $i("selectionchange", !1, t));
    }
  }
  function su(e, t, n, r) {
    switch (Ps(t)) {
      case 1:
        var l = Rc;
        break;
      case 4:
        l = Pc;
        break;
      default:
        l = Si;
    }
    n = l.bind(null, t, n, e), l = void 0, !hi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function Bi(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var u = r.stateNode.containerInfo;
        if (u === l || u.nodeType === 8 && u.parentNode === l) break;
        if (o === 4) for (o = r.return; o !== null; ) {
          var a = o.tag;
          if ((a === 3 || a === 4) && (a = o.stateNode.containerInfo, a === l || a.nodeType === 8 && a.parentNode === l)) return;
          o = o.return;
        }
        for (; u !== null; ) {
          if (o = Pn(u), o === null) return;
          if (a = o.tag, a === 5 || a === 6) {
            r = i = o;
            continue e;
          }
          u = u.parentNode;
        }
      }
      r = r.return;
    }
    ds(function() {
      var v = i, j = jt(n), T = [];
      e: {
        var C = ru.get(e);
        if (C !== void 0) {
          var U = Ci, K = e;
          switch (e) {
            case "keypress":
              if (dl(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = Qc;
              break;
            case "focusin":
              K = "focus", U = Ti;
              break;
            case "focusout":
              K = "blur", U = Ti;
              break;
            case "beforeblur":
            case "afterblur":
              U = Ti;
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
              U = Ms;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Mc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = Yc;
              break;
            case bs:
            case eu:
            case tu:
              U = Oc;
              break;
            case nu:
              U = Zc;
              break;
            case "scroll":
              U = Lc;
              break;
            case "wheel":
              U = qc;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Ic;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = Fs;
          }
          var Y = (t & 4) !== 0, Je = !Y && e === "scroll", h = Y ? C !== null ? C + "Capture" : null : C;
          Y = [];
          for (var c = v, m; c !== null; ) {
            m = c;
            var L = m.stateNode;
            if (m.tag === 5 && L !== null && (m = L, h !== null && (L = mr(c, h), L != null && Y.push(Ar(c, L, m)))), Je) break;
            c = c.return;
          }
          0 < Y.length && (C = new U(C, K, null, n, j), T.push({ event: C, listeners: Y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (C = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", C && n !== qt && (K = n.relatedTarget || n.fromElement) && (Pn(K) || K[bt])) break e;
          if ((U || C) && (C = j.window === j ? j : (C = j.ownerDocument) ? C.defaultView || C.parentWindow : window, U ? (K = n.relatedTarget || n.toElement, U = v, K = K ? Pn(K) : null, K !== null && (Je = Rn(K), K !== Je || K.tag !== 5 && K.tag !== 6) && (K = null)) : (U = null, K = v), U !== K)) {
            if (Y = Ms, L = "onMouseLeave", h = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (Y = Fs, L = "onPointerLeave", h = "onPointerEnter", c = "pointer"), Je = U == null ? C : Jn(U), m = K == null ? C : Jn(K), C = new Y(L, c + "leave", U, n, j), C.target = Je, C.relatedTarget = m, L = null, Pn(j) === v && (Y = new Y(h, c + "enter", K, n, j), Y.target = m, Y.relatedTarget = Je, L = Y), Je = L, U && K) t: {
              for (Y = U, h = K, c = 0, m = Y; m; m = Xn(m)) c++;
              for (m = 0, L = h; L; L = Xn(L)) m++;
              for (; 0 < c - m; ) Y = Xn(Y), c--;
              for (; 0 < m - c; ) h = Xn(h), m--;
              for (; c--; ) {
                if (Y === h || h !== null && Y === h.alternate) break t;
                Y = Xn(Y), h = Xn(h);
              }
              Y = null;
            }
            else Y = null;
            U !== null && uu(T, C, U, Y, !1), K !== null && Je !== null && uu(T, Je, K, Y, !0);
          }
        }
        e: {
          if (C = v ? Jn(v) : window, U = C.nodeName && C.nodeName.toLowerCase(), U === "select" || U === "input" && C.type === "file") var J = of;
          else if (Us(C)) if (Ws) J = cf;
          else {
            J = uf;
            var ne = sf;
          }
          else (U = C.nodeName) && U.toLowerCase() === "input" && (C.type === "checkbox" || C.type === "radio") && (J = af);
          if (J && (J = J(e, v))) {
            Vs(T, J, n, j);
            break e;
          }
          ne && ne(e, C, v), e === "focusout" && (ne = C._wrapperState) && ne.controlled && C.type === "number" && ge(C, "number", C.value);
        }
        switch (ne = v ? Jn(v) : window, e) {
          case "focusin":
            (Us(ne) || ne.contentEditable === "true") && (Gn = ne, Ai = v, Lr = null);
            break;
          case "focusout":
            Lr = Ai = Gn = null;
            break;
          case "mousedown":
            Fi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Fi = !1, Js(T, n, j);
            break;
          case "selectionchange":
            if (pf) break;
          case "keydown":
          case "keyup":
            Js(T, n, j);
        }
        var re;
        if (Pi) e: {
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
        else Kn ? $s(e, n) && (fe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (fe = "onCompositionStart");
        fe && (Os && n.locale !== "ko" && (Kn || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && Kn && (re = Ls()) : (pn = j, _i = "value" in pn ? pn.value : pn.textContent, Kn = !0)), ne = kl(v, fe), 0 < ne.length && (fe = new As(fe, e, null, n, j), T.push({ event: fe, listeners: ne }), re ? fe.data = re : (re = Bs(n), re !== null && (fe.data = re)))), (re = ef ? tf(e, n) : nf(e, n)) && (v = kl(v, "onBeforeInput"), 0 < v.length && (j = new As("onBeforeInput", "beforeinput", null, n, j), T.push({ event: j, listeners: v }), j.data = re));
      }
      ou(T, t);
    });
  }
  function Ar(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function kl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = mr(e, n), i != null && r.unshift(Ar(e, i, l)), i = mr(e, t), i != null && r.push(Ar(e, i, l))), e = e.return;
    }
    return r;
  }
  function Xn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function uu(e, t, n, r, l) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
      var u = n, a = u.alternate, v = u.stateNode;
      if (a !== null && a === r) break;
      u.tag === 5 && v !== null && (u = v, l ? (a = mr(n, i), a != null && o.unshift(Ar(n, a, u))) : l || (a = mr(n, i), a != null && o.push(Ar(n, a, u)))), n = n.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var yf = /\r\n?/g, gf = /\u0000|\uFFFD/g;
  function au(e) {
    return (typeof e == "string" ? e : "" + e).replace(yf, `
`).replace(gf, "");
  }
  function wl(e, t, n) {
    if (t = au(t), au(e) !== t && n) throw Error(s(425));
  }
  function xl() {
  }
  var Ui = null, Vi = null;
  function Wi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Hi = typeof setTimeout == "function" ? setTimeout : void 0, kf = typeof clearTimeout == "function" ? clearTimeout : void 0, cu = typeof Promise == "function" ? Promise : void 0, wf = typeof queueMicrotask == "function" ? queueMicrotask : typeof cu < "u" ? function(e) {
    return cu.resolve(null).then(e).catch(xf);
  } : Hi;
  function xf(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Qi(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), _r(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    _r(t);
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
  function fu(e) {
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
  var Zn = Math.random().toString(36).slice(2), Qt = "__reactFiber$" + Zn, Fr = "__reactProps$" + Zn, bt = "__reactContainer$" + Zn, Ki = "__reactEvents$" + Zn, Sf = "__reactListeners$" + Zn, Ef = "__reactHandles$" + Zn;
  function Pn(e) {
    var t = e[Qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bt] || n[Qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fu(e); e !== null; ) {
          if (n = e[Qt]) return n;
          e = fu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Or(e) {
    return e = e[Qt] || e[bt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Jn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Sl(e) {
    return e[Fr] || null;
  }
  var Gi = [], qn = -1;
  function vn(e) {
    return { current: e };
  }
  function He(e) {
    0 > qn || (e.current = Gi[qn], Gi[qn] = null, qn--);
  }
  function Ve(e, t) {
    qn++, Gi[qn] = e.current, e.current = t;
  }
  var yn = {}, at = vn(yn), vt = vn(!1), Ln = yn;
  function bn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return yn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function yt(e) {
    return e = e.childContextTypes, e != null;
  }
  function El() {
    He(vt), He(at);
  }
  function du(e, t, n) {
    if (at.current !== yn) throw Error(s(168));
    Ve(at, t), Ve(vt, n);
  }
  function pu(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, we(e) || "Unknown", l));
    return O({}, n, r);
  }
  function _l(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || yn, Ln = at.current, Ve(at, e), Ve(vt, vt.current), !0;
  }
  function hu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = pu(e, t, Ln), r.__reactInternalMemoizedMergedChildContext = e, He(vt), He(at), Ve(at, e)) : He(vt), Ve(vt, n);
  }
  var en = null, Cl = !1, Yi = !1;
  function mu(e) {
    en === null ? en = [e] : en.push(e);
  }
  function _f(e) {
    Cl = !0, mu(e);
  }
  function gn() {
    if (!Yi && en !== null) {
      Yi = !0;
      var e = 0, t = $e;
      try {
        var n = en;
        for ($e = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        en = null, Cl = !1;
      } catch (l) {
        throw en !== null && (en = en.slice(e + 1)), ys(vi, gn), l;
      } finally {
        $e = t, Yi = !1;
      }
    }
    return null;
  }
  var er = [], tr = 0, Nl = null, jl = 0, Tt = [], Rt = 0, zn = null, tn = 1, nn = "";
  function Mn(e, t) {
    er[tr++] = jl, er[tr++] = Nl, Nl = e, jl = t;
  }
  function vu(e, t, n) {
    Tt[Rt++] = tn, Tt[Rt++] = nn, Tt[Rt++] = zn, zn = e;
    var r = tn;
    e = nn;
    var l = 32 - At(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - At(t) + l;
    if (30 < i) {
      var o = l - l % 5;
      i = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, tn = 1 << 32 - At(t) + l | n << l | r, nn = i + e;
    } else tn = 1 << i | n << l | r, nn = e;
  }
  function Xi(e) {
    e.return !== null && (Mn(e, 1), vu(e, 1, 0));
  }
  function Zi(e) {
    for (; e === Nl; ) Nl = er[--tr], er[tr] = null, jl = er[--tr], er[tr] = null;
    for (; e === zn; ) zn = Tt[--Rt], Tt[Rt] = null, nn = Tt[--Rt], Tt[Rt] = null, tn = Tt[--Rt], Tt[Rt] = null;
  }
  var Et = null, _t = null, Qe = !1, Ot = null;
  function yu(e, t) {
    var n = Mt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function gu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = mn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = zn !== null ? { id: tn, overflow: nn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Mt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Et = e, _t = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ji(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function qi(e) {
    if (Qe) {
      var t = _t;
      if (t) {
        var n = t;
        if (!gu(e, t)) {
          if (Ji(e)) throw Error(s(418));
          t = mn(n.nextSibling);
          var r = Et;
          t && gu(e, t) ? yu(r, n) : (e.flags = e.flags & -4097 | 2, Qe = !1, Et = e);
        }
      } else {
        if (Ji(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Qe = !1, Et = e;
      }
    }
  }
  function ku(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Et = e;
  }
  function Tl(e) {
    if (e !== Et) return !1;
    if (!Qe) return ku(e), Qe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Wi(e.type, e.memoizedProps)), t && (t = _t)) {
      if (Ji(e)) throw wu(), Error(s(418));
      for (; t; ) yu(e, t), t = mn(t.nextSibling);
    }
    if (ku(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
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
  function wu() {
    for (var e = _t; e; ) e = mn(e.nextSibling);
  }
  function nr() {
    _t = Et = null, Qe = !1;
  }
  function bi(e) {
    Ot === null ? Ot = [e] : Ot.push(e);
  }
  var Cf = he.ReactCurrentBatchConfig;
  function Dr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
          var u = l.refs;
          o === null ? delete u[i] : u[i] = o;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function Rl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function xu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Su(e) {
    function t(h, c) {
      if (e) {
        var m = h.deletions;
        m === null ? (h.deletions = [c], h.flags |= 16) : m.push(c);
      }
    }
    function n(h, c) {
      if (!e) return null;
      for (; c !== null; ) t(h, c), c = c.sibling;
      return null;
    }
    function r(h, c) {
      for (h = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? h.set(c.key, c) : h.set(c.index, c), c = c.sibling;
      return h;
    }
    function l(h, c) {
      return h = Nn(h, c), h.index = 0, h.sibling = null, h;
    }
    function i(h, c, m) {
      return h.index = m, e ? (m = h.alternate, m !== null ? (m = m.index, m < c ? (h.flags |= 2, c) : m) : (h.flags |= 2, c)) : (h.flags |= 1048576, c);
    }
    function o(h) {
      return e && h.alternate === null && (h.flags |= 2), h;
    }
    function u(h, c, m, L) {
      return c === null || c.tag !== 6 ? (c = Qo(m, h.mode, L), c.return = h, c) : (c = l(c, m), c.return = h, c);
    }
    function a(h, c, m, L) {
      var J = m.type;
      return J === ae ? j(h, c, m.props.children, L, m.key) : c !== null && (c.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Ce && xu(J) === c.type) ? (L = l(c, m.props), L.ref = Dr(h, c, m), L.return = h, L) : (L = bl(m.type, m.key, m.props, null, h.mode, L), L.ref = Dr(h, c, m), L.return = h, L);
    }
    function v(h, c, m, L) {
      return c === null || c.tag !== 4 || c.stateNode.containerInfo !== m.containerInfo || c.stateNode.implementation !== m.implementation ? (c = Ko(m, h.mode, L), c.return = h, c) : (c = l(c, m.children || []), c.return = h, c);
    }
    function j(h, c, m, L, J) {
      return c === null || c.tag !== 7 ? (c = Un(m, h.mode, L, J), c.return = h, c) : (c = l(c, m), c.return = h, c);
    }
    function T(h, c, m) {
      if (typeof c == "string" && c !== "" || typeof c == "number") return c = Qo("" + c, h.mode, m), c.return = h, c;
      if (typeof c == "object" && c !== null) {
        switch (c.$$typeof) {
          case Se:
            return m = bl(c.type, c.key, c.props, null, h.mode, m), m.ref = Dr(h, null, c), m.return = h, m;
          case ze:
            return c = Ko(c, h.mode, m), c.return = h, c;
          case Ce:
            var L = c._init;
            return T(h, L(c._payload), m);
        }
        if (Ne(c) || W(c)) return c = Un(c, h.mode, m, null), c.return = h, c;
        Rl(h, c);
      }
      return null;
    }
    function C(h, c, m, L) {
      var J = c !== null ? c.key : null;
      if (typeof m == "string" && m !== "" || typeof m == "number") return J !== null ? null : u(h, c, "" + m, L);
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Se:
            return m.key === J ? a(h, c, m, L) : null;
          case ze:
            return m.key === J ? v(h, c, m, L) : null;
          case Ce:
            return J = m._init, C(
              h,
              c,
              J(m._payload),
              L
            );
        }
        if (Ne(m) || W(m)) return J !== null ? null : j(h, c, m, L, null);
        Rl(h, m);
      }
      return null;
    }
    function U(h, c, m, L, J) {
      if (typeof L == "string" && L !== "" || typeof L == "number") return h = h.get(m) || null, u(c, h, "" + L, J);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case Se:
            return h = h.get(L.key === null ? m : L.key) || null, a(c, h, L, J);
          case ze:
            return h = h.get(L.key === null ? m : L.key) || null, v(c, h, L, J);
          case Ce:
            var ne = L._init;
            return U(h, c, m, ne(L._payload), J);
        }
        if (Ne(L) || W(L)) return h = h.get(m) || null, j(c, h, L, J, null);
        Rl(c, L);
      }
      return null;
    }
    function K(h, c, m, L) {
      for (var J = null, ne = null, re = c, fe = c = 0, it = null; re !== null && fe < m.length; fe++) {
        re.index > fe ? (it = re, re = null) : it = re.sibling;
        var Fe = C(h, re, m[fe], L);
        if (Fe === null) {
          re === null && (re = it);
          break;
        }
        e && re && Fe.alternate === null && t(h, re), c = i(Fe, c, fe), ne === null ? J = Fe : ne.sibling = Fe, ne = Fe, re = it;
      }
      if (fe === m.length) return n(h, re), Qe && Mn(h, fe), J;
      if (re === null) {
        for (; fe < m.length; fe++) re = T(h, m[fe], L), re !== null && (c = i(re, c, fe), ne === null ? J = re : ne.sibling = re, ne = re);
        return Qe && Mn(h, fe), J;
      }
      for (re = r(h, re); fe < m.length; fe++) it = U(re, h, fe, m[fe], L), it !== null && (e && it.alternate !== null && re.delete(it.key === null ? fe : it.key), c = i(it, c, fe), ne === null ? J = it : ne.sibling = it, ne = it);
      return e && re.forEach(function(jn) {
        return t(h, jn);
      }), Qe && Mn(h, fe), J;
    }
    function Y(h, c, m, L) {
      var J = W(m);
      if (typeof J != "function") throw Error(s(150));
      if (m = J.call(m), m == null) throw Error(s(151));
      for (var ne = J = null, re = c, fe = c = 0, it = null, Fe = m.next(); re !== null && !Fe.done; fe++, Fe = m.next()) {
        re.index > fe ? (it = re, re = null) : it = re.sibling;
        var jn = C(h, re, Fe.value, L);
        if (jn === null) {
          re === null && (re = it);
          break;
        }
        e && re && jn.alternate === null && t(h, re), c = i(jn, c, fe), ne === null ? J = jn : ne.sibling = jn, ne = jn, re = it;
      }
      if (Fe.done) return n(
        h,
        re
      ), Qe && Mn(h, fe), J;
      if (re === null) {
        for (; !Fe.done; fe++, Fe = m.next()) Fe = T(h, Fe.value, L), Fe !== null && (c = i(Fe, c, fe), ne === null ? J = Fe : ne.sibling = Fe, ne = Fe);
        return Qe && Mn(h, fe), J;
      }
      for (re = r(h, re); !Fe.done; fe++, Fe = m.next()) Fe = U(re, h, fe, Fe.value, L), Fe !== null && (e && Fe.alternate !== null && re.delete(Fe.key === null ? fe : Fe.key), c = i(Fe, c, fe), ne === null ? J = Fe : ne.sibling = Fe, ne = Fe);
      return e && re.forEach(function(ld) {
        return t(h, ld);
      }), Qe && Mn(h, fe), J;
    }
    function Je(h, c, m, L) {
      if (typeof m == "object" && m !== null && m.type === ae && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Se:
            e: {
              for (var J = m.key, ne = c; ne !== null; ) {
                if (ne.key === J) {
                  if (J = m.type, J === ae) {
                    if (ne.tag === 7) {
                      n(h, ne.sibling), c = l(ne, m.props.children), c.return = h, h = c;
                      break e;
                    }
                  } else if (ne.elementType === J || typeof J == "object" && J !== null && J.$$typeof === Ce && xu(J) === ne.type) {
                    n(h, ne.sibling), c = l(ne, m.props), c.ref = Dr(h, ne, m), c.return = h, h = c;
                    break e;
                  }
                  n(h, ne);
                  break;
                } else t(h, ne);
                ne = ne.sibling;
              }
              m.type === ae ? (c = Un(m.props.children, h.mode, L, m.key), c.return = h, h = c) : (L = bl(m.type, m.key, m.props, null, h.mode, L), L.ref = Dr(h, c, m), L.return = h, h = L);
            }
            return o(h);
          case ze:
            e: {
              for (ne = m.key; c !== null; ) {
                if (c.key === ne) if (c.tag === 4 && c.stateNode.containerInfo === m.containerInfo && c.stateNode.implementation === m.implementation) {
                  n(h, c.sibling), c = l(c, m.children || []), c.return = h, h = c;
                  break e;
                } else {
                  n(h, c);
                  break;
                }
                else t(h, c);
                c = c.sibling;
              }
              c = Ko(m, h.mode, L), c.return = h, h = c;
            }
            return o(h);
          case Ce:
            return ne = m._init, Je(h, c, ne(m._payload), L);
        }
        if (Ne(m)) return K(h, c, m, L);
        if (W(m)) return Y(h, c, m, L);
        Rl(h, m);
      }
      return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, c !== null && c.tag === 6 ? (n(h, c.sibling), c = l(c, m), c.return = h, h = c) : (n(h, c), c = Qo(m, h.mode, L), c.return = h, h = c), o(h)) : n(h, c);
    }
    return Je;
  }
  var rr = Su(!0), Eu = Su(!1), Pl = vn(null), Ll = null, lr = null, eo = null;
  function to() {
    eo = lr = Ll = null;
  }
  function no(e) {
    var t = Pl.current;
    He(Pl), e._currentValue = t;
  }
  function ro(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ir(e, t) {
    Ll = e, eo = lr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (gt = !0), e.firstContext = null);
  }
  function Pt(e) {
    var t = e._currentValue;
    if (eo !== e) if (e = { context: e, memoizedValue: t, next: null }, lr === null) {
      if (Ll === null) throw Error(s(308));
      lr = e, Ll.dependencies = { lanes: 0, firstContext: e };
    } else lr = lr.next = e;
    return t;
  }
  var An = null;
  function lo(e) {
    An === null ? An = [e] : An.push(e);
  }
  function _u(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, lo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, rn(e, r);
  }
  function rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var kn = !1;
  function io(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Cu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function ln(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function wn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Me & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, rn(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, lo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, rn(e, n);
  }
  function zl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ki(e, n);
    }
  }
  function Nu(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var o = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? l = i = o : i = i.next = o, n = n.next;
        } while (n !== null);
        i === null ? l = i = t : i = i.next = t;
      } else l = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Ml(e, t, n, r) {
    var l = e.updateQueue;
    kn = !1;
    var i = l.firstBaseUpdate, o = l.lastBaseUpdate, u = l.shared.pending;
    if (u !== null) {
      l.shared.pending = null;
      var a = u, v = a.next;
      a.next = null, o === null ? i = v : o.next = v, o = a;
      var j = e.alternate;
      j !== null && (j = j.updateQueue, u = j.lastBaseUpdate, u !== o && (u === null ? j.firstBaseUpdate = v : u.next = v, j.lastBaseUpdate = a));
    }
    if (i !== null) {
      var T = l.baseState;
      o = 0, j = v = a = null, u = i;
      do {
        var C = u.lane, U = u.eventTime;
        if ((r & C) === C) {
          j !== null && (j = j.next = {
            eventTime: U,
            lane: 0,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null
          });
          e: {
            var K = e, Y = u;
            switch (C = t, U = n, Y.tag) {
              case 1:
                if (K = Y.payload, typeof K == "function") {
                  T = K.call(U, T, C);
                  break e;
                }
                T = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = Y.payload, C = typeof K == "function" ? K.call(U, T, C) : K, C == null) break e;
                T = O({}, T, C);
                break e;
              case 2:
                kn = !0;
            }
          }
          u.callback !== null && u.lane !== 0 && (e.flags |= 64, C = l.effects, C === null ? l.effects = [u] : C.push(u));
        } else U = { eventTime: U, lane: C, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, j === null ? (v = j = U, a = T) : j = j.next = U, o |= C;
        if (u = u.next, u === null) {
          if (u = l.shared.pending, u === null) break;
          C = u, u = C.next, C.next = null, l.lastBaseUpdate = C, l.shared.pending = null;
        }
      } while (!0);
      if (j === null && (a = T), l.baseState = a, l.firstBaseUpdate = v, l.lastBaseUpdate = j, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          o |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      Dn |= o, e.lanes = o, e.memoizedState = T;
    }
  }
  function ju(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(s(191, l));
        l.call(r);
      }
    }
  }
  var Ir = {}, Kt = vn(Ir), $r = vn(Ir), Br = vn(Ir);
  function Fn(e) {
    if (e === Ir) throw Error(s(174));
    return e;
  }
  function oo(e, t) {
    switch (Ve(Br, t), Ve($r, e), Ve(Kt, Ir), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Oe(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Oe(t, e);
    }
    He(Kt), Ve(Kt, t);
  }
  function or() {
    He(Kt), He($r), He(Br);
  }
  function Tu(e) {
    Fn(Br.current);
    var t = Fn(Kt.current), n = Oe(t, e.type);
    t !== n && (Ve($r, e), Ve(Kt, n));
  }
  function so(e) {
    $r.current === e && (He(Kt), He($r));
  }
  var Ke = vn(0);
  function Al(e) {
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
  var uo = [];
  function ao() {
    for (var e = 0; e < uo.length; e++) uo[e]._workInProgressVersionPrimary = null;
    uo.length = 0;
  }
  var Fl = he.ReactCurrentDispatcher, co = he.ReactCurrentBatchConfig, On = 0, Ge = null, be = null, rt = null, Ol = !1, Ur = !1, Vr = 0, Nf = 0;
  function ct() {
    throw Error(s(321));
  }
  function fo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Ft(e[n], t[n])) return !1;
    return !0;
  }
  function po(e, t, n, r, l, i) {
    if (On = i, Ge = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Fl.current = e === null || e.memoizedState === null ? Pf : Lf, e = n(r, l), Ur) {
      i = 0;
      do {
        if (Ur = !1, Vr = 0, 25 <= i) throw Error(s(301));
        i += 1, rt = be = null, t.updateQueue = null, Fl.current = zf, e = n(r, l);
      } while (Ur);
    }
    if (Fl.current = $l, t = be !== null && be.next !== null, On = 0, rt = be = Ge = null, Ol = !1, t) throw Error(s(300));
    return e;
  }
  function ho() {
    var e = Vr !== 0;
    return Vr = 0, e;
  }
  function Gt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return rt === null ? Ge.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function Lt() {
    if (be === null) {
      var e = Ge.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = be.next;
    var t = rt === null ? Ge.memoizedState : rt.next;
    if (t !== null) rt = t, be = e;
    else {
      if (e === null) throw Error(s(310));
      be = e, e = { memoizedState: be.memoizedState, baseState: be.baseState, baseQueue: be.baseQueue, queue: be.queue, next: null }, rt === null ? Ge.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function Wr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function mo(e) {
    var t = Lt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = be, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var o = l.next;
        l.next = i.next, i.next = o;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var u = o = null, a = null, v = i;
      do {
        var j = v.lane;
        if ((On & j) === j) a !== null && (a = a.next = { lane: 0, action: v.action, hasEagerState: v.hasEagerState, eagerState: v.eagerState, next: null }), r = v.hasEagerState ? v.eagerState : e(r, v.action);
        else {
          var T = {
            lane: j,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null
          };
          a === null ? (u = a = T, o = r) : a = a.next = T, Ge.lanes |= j, Dn |= j;
        }
        v = v.next;
      } while (v !== null && v !== i);
      a === null ? o = r : a.next = u, Ft(r, t.memoizedState) || (gt = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = a, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Ge.lanes |= i, Dn |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function vo(e) {
    var t = Lt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var o = l = l.next;
      do
        i = e(i, o.action), o = o.next;
      while (o !== l);
      Ft(i, t.memoizedState) || (gt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Ru() {
  }
  function Pu(e, t) {
    var n = Ge, r = Lt(), l = t(), i = !Ft(r.memoizedState, l);
    if (i && (r.memoizedState = l, gt = !0), r = r.queue, yo(Mu.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || rt !== null && rt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Hr(9, zu.bind(null, n, r, l, t), void 0, null), lt === null) throw Error(s(349));
      (On & 30) !== 0 || Lu(n, t, l);
    }
    return l;
  }
  function Lu(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ge.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ge.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function zu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Au(t) && Fu(e);
  }
  function Mu(e, t, n) {
    return n(function() {
      Au(t) && Fu(e);
    });
  }
  function Au(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Ft(e, n);
    } catch {
      return !0;
    }
  }
  function Fu(e) {
    var t = rn(e, 1);
    t !== null && Bt(t, e, 1, -1);
  }
  function Ou(e) {
    var t = Gt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Wr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Rf.bind(null, Ge, e), [t.memoizedState, e];
  }
  function Hr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Ge.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ge.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Du() {
    return Lt().memoizedState;
  }
  function Dl(e, t, n, r) {
    var l = Gt();
    Ge.flags |= e, l.memoizedState = Hr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Il(e, t, n, r) {
    var l = Lt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (be !== null) {
      var o = be.memoizedState;
      if (i = o.destroy, r !== null && fo(r, o.deps)) {
        l.memoizedState = Hr(t, n, i, r);
        return;
      }
    }
    Ge.flags |= e, l.memoizedState = Hr(1 | t, n, i, r);
  }
  function Iu(e, t) {
    return Dl(8390656, 8, e, t);
  }
  function yo(e, t) {
    return Il(2048, 8, e, t);
  }
  function $u(e, t) {
    return Il(4, 2, e, t);
  }
  function Bu(e, t) {
    return Il(4, 4, e, t);
  }
  function Uu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Vu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Il(4, 4, Uu.bind(null, t, e), n);
  }
  function go() {
  }
  function Wu(e, t) {
    var n = Lt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && fo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Hu(e, t) {
    var n = Lt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && fo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Qu(e, t, n) {
    return (On & 21) === 0 ? (e.baseState && (e.baseState = !1, gt = !0), e.memoizedState = n) : (Ft(n, t) || (n = xs(), Ge.lanes |= n, Dn |= n, e.baseState = !0), t);
  }
  function jf(e, t) {
    var n = $e;
    $e = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = co.transition;
    co.transition = {};
    try {
      e(!1), t();
    } finally {
      $e = n, co.transition = r;
    }
  }
  function Ku() {
    return Lt().memoizedState;
  }
  function Tf(e, t, n) {
    var r = _n(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Gu(e)) Yu(t, n);
    else if (n = _u(e, t, n, r), n !== null) {
      var l = mt();
      Bt(n, e, r, l), Xu(n, t, r);
    }
  }
  function Rf(e, t, n) {
    var r = _n(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Gu(e)) Yu(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var o = t.lastRenderedState, u = i(o, n);
        if (l.hasEagerState = !0, l.eagerState = u, Ft(u, o)) {
          var a = t.interleaved;
          a === null ? (l.next = l, lo(t)) : (l.next = a.next, a.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = _u(e, t, l, r), n !== null && (l = mt(), Bt(n, e, r, l), Xu(n, t, r));
    }
  }
  function Gu(e) {
    var t = e.alternate;
    return e === Ge || t !== null && t === Ge;
  }
  function Yu(e, t) {
    Ur = Ol = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Xu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ki(e, n);
    }
  }
  var $l = { readContext: Pt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, Pf = { readContext: Pt, useCallback: function(e, t) {
    return Gt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Pt, useEffect: Iu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Dl(
      4194308,
      4,
      Uu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Dl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Dl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Gt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Gt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Tf.bind(null, Ge, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Gt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ou, useDebugValue: go, useDeferredValue: function(e) {
    return Gt().memoizedState = e;
  }, useTransition: function() {
    var e = Ou(!1), t = e[0];
    return e = jf.bind(null, e[1]), Gt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Ge, l = Gt();
    if (Qe) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), lt === null) throw Error(s(349));
      (On & 30) !== 0 || Lu(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Iu(Mu.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Hr(9, zu.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Gt(), t = lt.identifierPrefix;
    if (Qe) {
      var n = nn, r = tn;
      n = (r & ~(1 << 32 - At(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Vr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Nf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Lf = {
    readContext: Pt,
    useCallback: Wu,
    useContext: Pt,
    useEffect: yo,
    useImperativeHandle: Vu,
    useInsertionEffect: $u,
    useLayoutEffect: Bu,
    useMemo: Hu,
    useReducer: mo,
    useRef: Du,
    useState: function() {
      return mo(Wr);
    },
    useDebugValue: go,
    useDeferredValue: function(e) {
      var t = Lt();
      return Qu(t, be.memoizedState, e);
    },
    useTransition: function() {
      var e = mo(Wr)[0], t = Lt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ru,
    useSyncExternalStore: Pu,
    useId: Ku,
    unstable_isNewReconciler: !1
  }, zf = { readContext: Pt, useCallback: Wu, useContext: Pt, useEffect: yo, useImperativeHandle: Vu, useInsertionEffect: $u, useLayoutEffect: Bu, useMemo: Hu, useReducer: vo, useRef: Du, useState: function() {
    return vo(Wr);
  }, useDebugValue: go, useDeferredValue: function(e) {
    var t = Lt();
    return be === null ? t.memoizedState = e : Qu(t, be.memoizedState, e);
  }, useTransition: function() {
    var e = vo(Wr)[0], t = Lt().memoizedState;
    return [e, t];
  }, useMutableSource: Ru, useSyncExternalStore: Pu, useId: Ku, unstable_isNewReconciler: !1 };
  function Dt(e, t) {
    if (e && e.defaultProps) {
      t = O({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ko(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : O({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Bl = { isMounted: function(e) {
    return (e = e._reactInternals) ? Rn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), l = _n(e), i = ln(r, l);
    i.payload = t, n != null && (i.callback = n), t = wn(e, i, l), t !== null && (Bt(t, e, l, r), zl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), l = _n(e), i = ln(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = wn(e, i, l), t !== null && (Bt(t, e, l, r), zl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), r = _n(e), l = ln(n, r);
    l.tag = 2, t != null && (l.callback = t), t = wn(e, l, r), t !== null && (Bt(t, e, r, n), zl(t, e, r));
  } };
  function Zu(e, t, n, r, l, i, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Pr(n, r) || !Pr(l, i) : !0;
  }
  function Ju(e, t, n) {
    var r = !1, l = yn, i = t.contextType;
    return typeof i == "object" && i !== null ? i = Pt(i) : (l = yt(t) ? Ln : at.current, r = t.contextTypes, i = (r = r != null) ? bn(e, l) : yn), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Bl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function qu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Bl.enqueueReplaceState(t, t.state, null);
  }
  function wo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, io(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Pt(i) : (i = yt(t) ? Ln : at.current, l.context = bn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (ko(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Bl.enqueueReplaceState(l, l.state, null), Ml(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function sr(e, t) {
    try {
      var n = "", r = t;
      do
        n += pe(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function xo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function So(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Mf = typeof WeakMap == "function" ? WeakMap : Map;
  function bu(e, t, n) {
    n = ln(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Gl || (Gl = !0, Do = r), So(e, t);
    }, n;
  }
  function ea(e, t, n) {
    n = ln(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        So(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      So(e, t), typeof r != "function" && (Sn === null ? Sn = /* @__PURE__ */ new Set([this]) : Sn.add(this));
      var o = t.stack;
      this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
    }), n;
  }
  function ta(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Mf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Gf.bind(null, e, t, n), t.then(e, e));
  }
  function na(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function ra(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = ln(-1, 1), t.tag = 2, wn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Af = he.ReactCurrentOwner, gt = !1;
  function ht(e, t, n, r) {
    t.child = e === null ? Eu(t, null, n, r) : rr(t, e.child, n, r);
  }
  function la(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return ir(t, l), r = po(e, t, n, r, i, l), n = ho(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, on(e, t, l)) : (Qe && n && Xi(t), t.flags |= 1, ht(e, t, r, l), t.child);
  }
  function ia(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Ho(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, oa(e, t, i, r, l)) : (e = bl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var o = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Pr, n(o, r) && e.ref === t.ref) return on(e, t, l);
    }
    return t.flags |= 1, e = Nn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function oa(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Pr(i, r) && e.ref === t.ref) if (gt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (gt = !0);
      else return t.lanes = e.lanes, on(e, t, l);
    }
    return Eo(e, t, n, r, l);
  }
  function sa(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ve(ar, Ct), Ct |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ve(ar, Ct), Ct |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, Ve(ar, Ct), Ct |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, Ve(ar, Ct), Ct |= r;
    return ht(e, t, l, n), t.child;
  }
  function ua(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Eo(e, t, n, r, l) {
    var i = yt(n) ? Ln : at.current;
    return i = bn(t, i), ir(t, l), n = po(e, t, n, r, i, l), r = ho(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, on(e, t, l)) : (Qe && r && Xi(t), t.flags |= 1, ht(e, t, n, l), t.child);
  }
  function aa(e, t, n, r, l) {
    if (yt(n)) {
      var i = !0;
      _l(t);
    } else i = !1;
    if (ir(t, l), t.stateNode === null) Vl(e, t), Ju(t, n, r), wo(t, n, r, l), r = !0;
    else if (e === null) {
      var o = t.stateNode, u = t.memoizedProps;
      o.props = u;
      var a = o.context, v = n.contextType;
      typeof v == "object" && v !== null ? v = Pt(v) : (v = yt(n) ? Ln : at.current, v = bn(t, v));
      var j = n.getDerivedStateFromProps, T = typeof j == "function" || typeof o.getSnapshotBeforeUpdate == "function";
      T || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== r || a !== v) && qu(t, o, r, v), kn = !1;
      var C = t.memoizedState;
      o.state = C, Ml(t, r, o, l), a = t.memoizedState, u !== r || C !== a || vt.current || kn ? (typeof j == "function" && (ko(t, n, j, r), a = t.memoizedState), (u = kn || Zu(t, n, u, r, C, a, v)) ? (T || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), o.props = r, o.state = a, o.context = v, r = u) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      o = t.stateNode, Cu(e, t), u = t.memoizedProps, v = t.type === t.elementType ? u : Dt(t.type, u), o.props = v, T = t.pendingProps, C = o.context, a = n.contextType, typeof a == "object" && a !== null ? a = Pt(a) : (a = yt(n) ? Ln : at.current, a = bn(t, a));
      var U = n.getDerivedStateFromProps;
      (j = typeof U == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== T || C !== a) && qu(t, o, r, a), kn = !1, C = t.memoizedState, o.state = C, Ml(t, r, o, l);
      var K = t.memoizedState;
      u !== T || C !== K || vt.current || kn ? (typeof U == "function" && (ko(t, n, U, r), K = t.memoizedState), (v = kn || Zu(t, n, v, r, C, K, a) || !1) ? (j || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, K, a), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, K, a)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && C === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && C === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = K), o.props = r, o.state = K, o.context = a, r = v) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && C === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && C === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return _o(e, t, n, r, i, l);
  }
  function _o(e, t, n, r, l, i) {
    ua(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return l && hu(t, n, !1), on(e, t, i);
    r = t.stateNode, Af.current = t;
    var u = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && o ? (t.child = rr(t, e.child, null, i), t.child = rr(t, null, u, i)) : ht(e, t, u, i), t.memoizedState = r.state, l && hu(t, n, !0), t.child;
  }
  function ca(e) {
    var t = e.stateNode;
    t.pendingContext ? du(e, t.pendingContext, t.pendingContext !== t.context) : t.context && du(e, t.context, !1), oo(e, t.containerInfo);
  }
  function fa(e, t, n, r, l) {
    return nr(), bi(l), t.flags |= 256, ht(e, t, n, r), t.child;
  }
  var Co = { dehydrated: null, treeContext: null, retryLane: 0 };
  function No(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function da(e, t, n) {
    var r = t.pendingProps, l = Ke.current, i = !1, o = (t.flags & 128) !== 0, u;
    if ((u = o) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ve(Ke, l & 1), e === null)
      return qi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = { mode: "hidden", children: o }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = ei(o, r, 0, null), e = Un(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = No(n), t.memoizedState = Co, e) : jo(t, o));
    if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return Ff(e, t, o, r, u, l, n);
    if (i) {
      i = r.fallback, o = t.mode, l = e.child, u = l.sibling;
      var a = { mode: "hidden", children: r.children };
      return (o & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = Nn(l, a), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? i = Nn(u, i) : (i = Un(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? No(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = Co, r;
    }
    return i = e.child, e = i.sibling, r = Nn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function jo(e, t) {
    return t = ei({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ul(e, t, n, r) {
    return r !== null && bi(r), rr(t, e.child, null, n), e = jo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ff(e, t, n, r, l, i, o) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = xo(Error(s(422))), Ul(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = ei({ mode: "visible", children: r.children }, l, 0, null), i = Un(i, l, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && rr(t, e.child, null, o), t.child.memoizedState = No(o), t.memoizedState = Co, i);
    if ((t.mode & 1) === 0) return Ul(e, t, o, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
      return r = u, i = Error(s(419)), r = xo(i, r, void 0), Ul(e, t, o, r);
    }
    if (u = (o & e.childLanes) !== 0, gt || u) {
      if (r = lt, r !== null) {
        switch (o & -o) {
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
        l = (l & (r.suspendedLanes | o)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, rn(e, l), Bt(r, e, l, -1));
      }
      return Wo(), r = xo(Error(s(421))), Ul(e, t, o, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Yf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, _t = mn(l.nextSibling), Et = t, Qe = !0, Ot = null, e !== null && (Tt[Rt++] = tn, Tt[Rt++] = nn, Tt[Rt++] = zn, tn = e.id, nn = e.overflow, zn = t), t = jo(t, r.children), t.flags |= 4096, t);
  }
  function pa(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), ro(e.return, t, n);
  }
  function To(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function ha(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (ht(e, t, r.children, n), r = Ke.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && pa(e, n, t);
        else if (e.tag === 19) pa(e, n, t);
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
    if (Ve(Ke, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Al(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), To(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Al(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        To(t, !0, n, null, i);
        break;
      case "together":
        To(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Vl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function on(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Dn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = Nn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Nn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Of(e, t, n) {
    switch (t.tag) {
      case 3:
        ca(t), nr();
        break;
      case 5:
        Tu(t);
        break;
      case 1:
        yt(t.type) && _l(t);
        break;
      case 4:
        oo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        Ve(Pl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Ve(Ke, Ke.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? da(e, t, n) : (Ve(Ke, Ke.current & 1), e = on(e, t, n), e !== null ? e.sibling : null);
        Ve(Ke, Ke.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return ha(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ve(Ke, Ke.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, sa(e, t, n);
    }
    return on(e, t, n);
  }
  var ma, Ro, va, ya;
  ma = function(e, t) {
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
  }, Ro = function() {
  }, va = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Fn(Kt.current);
      var i = null;
      switch (n) {
        case "input":
          l = de(e, l), r = de(e, r), i = [];
          break;
        case "select":
          l = O({}, l, { value: void 0 }), r = O({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = Pe(e, l), r = Pe(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = xl);
      }
      nt(n, r);
      var o;
      n = null;
      for (v in l) if (!r.hasOwnProperty(v) && l.hasOwnProperty(v) && l[v] != null) if (v === "style") {
        var u = l[v];
        for (o in u) u.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
      } else v !== "dangerouslySetInnerHTML" && v !== "children" && v !== "suppressContentEditableWarning" && v !== "suppressHydrationWarning" && v !== "autoFocus" && (g.hasOwnProperty(v) ? i || (i = []) : (i = i || []).push(v, null));
      for (v in r) {
        var a = r[v];
        if (u = l?.[v], r.hasOwnProperty(v) && a !== u && (a != null || u != null)) if (v === "style") if (u) {
          for (o in u) !u.hasOwnProperty(o) || a && a.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
          for (o in a) a.hasOwnProperty(o) && u[o] !== a[o] && (n || (n = {}), n[o] = a[o]);
        } else n || (i || (i = []), i.push(
          v,
          n
        )), n = a;
        else v === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, u = u ? u.__html : void 0, a != null && u !== a && (i = i || []).push(v, a)) : v === "children" ? typeof a != "string" && typeof a != "number" || (i = i || []).push(v, "" + a) : v !== "suppressContentEditableWarning" && v !== "suppressHydrationWarning" && (g.hasOwnProperty(v) ? (a != null && v === "onScroll" && We("scroll", e), i || u === a || (i = [])) : (i = i || []).push(v, a));
      }
      n && (i = i || []).push("style", n);
      var v = i;
      (t.updateQueue = v) && (t.flags |= 4);
    }
  }, ya = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Qr(e, t) {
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
  function ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Df(e, t, n) {
    var r = t.pendingProps;
    switch (Zi(t), t.tag) {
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
        return yt(t.type) && El(), ft(t), null;
      case 3:
        return r = t.stateNode, or(), He(vt), He(at), ao(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Tl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ot !== null && (Bo(Ot), Ot = null))), Ro(e, t), ft(t), null;
      case 5:
        so(t);
        var l = Fn(Br.current);
        if (n = t.type, e !== null && t.stateNode != null) va(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return ft(t), null;
          }
          if (e = Fn(Kt.current), Tl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Qt] = t, r[Fr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                We("cancel", r), We("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                We("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < zr.length; l++) We(zr[l], r);
                break;
              case "source":
                We("error", r);
                break;
              case "img":
              case "image":
              case "link":
                We(
                  "error",
                  r
                ), We("load", r);
                break;
              case "details":
                We("toggle", r);
                break;
              case "input":
                X(r, i), We("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, We("invalid", r);
                break;
              case "textarea":
                Ue(r, i), We("invalid", r);
            }
            nt(n, i), l = null;
            for (var o in i) if (i.hasOwnProperty(o)) {
              var u = i[o];
              o === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && wl(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && wl(
                r.textContent,
                u,
                e
              ), l = ["children", "" + u]) : g.hasOwnProperty(o) && u != null && o === "onScroll" && We("scroll", r);
            }
            switch (n) {
              case "input":
                G(r), me(r, i, !0);
                break;
              case "textarea":
                G(r), Zt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = xl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = pt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Qt] = t, e[Fr] = r, ma(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (o = ot(n, r), n) {
                case "dialog":
                  We("cancel", e), We("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  We("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < zr.length; l++) We(zr[l], e);
                  l = r;
                  break;
                case "source":
                  We("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  We(
                    "error",
                    e
                  ), We("load", e), l = r;
                  break;
                case "details":
                  We("toggle", e), l = r;
                  break;
                case "input":
                  X(e, r), l = de(e, r), We("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = O({}, r, { value: void 0 }), We("invalid", e);
                  break;
                case "textarea":
                  Ue(e, r), l = Pe(e, r), We("invalid", e);
                  break;
                default:
                  l = r;
              }
              nt(n, l), u = l;
              for (i in u) if (u.hasOwnProperty(i)) {
                var a = u[i];
                i === "style" ? xe(e, a) : i === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && Nt(e, a)) : i === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Ut(e, a) : typeof a == "number" && Ut(e, "" + a) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (g.hasOwnProperty(i) ? a != null && i === "onScroll" && We("scroll", e) : a != null && se(e, i, a, o));
              }
              switch (n) {
                case "input":
                  G(e), me(e, r, !1);
                  break;
                case "textarea":
                  G(e), Zt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + x(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Ae(e, !!r.multiple, i, !1) : r.defaultValue != null && Ae(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = xl);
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
        if (e && t.stateNode != null) ya(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = Fn(Br.current), Fn(Kt.current), Tl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Qt] = t, (i = r.nodeValue !== n) && (e = Et, e !== null)) switch (e.tag) {
              case 3:
                wl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && wl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Qt] = t, t.stateNode = r;
        }
        return ft(t), null;
      case 13:
        if (He(Ke), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Qe && _t !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) wu(), nr(), t.flags |= 98560, i = !1;
          else if (i = Tl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Qt] = t;
            } else nr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), i = !1;
          } else Ot !== null && (Bo(Ot), Ot = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ke.current & 1) !== 0 ? et === 0 && (et = 3) : Wo())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
      case 4:
        return or(), Ro(e, t), e === null && Mr(t.stateNode.containerInfo), ft(t), null;
      case 10:
        return no(t.type._context), ft(t), null;
      case 17:
        return yt(t.type) && El(), ft(t), null;
      case 19:
        if (He(Ke), i = t.memoizedState, i === null) return ft(t), null;
        if (r = (t.flags & 128) !== 0, o = i.rendering, o === null) if (r) Qr(i, !1);
        else {
          if (et !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (o = Al(e), o !== null) {
              for (t.flags |= 128, Qr(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ve(Ke, Ke.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Ze() > cr && (t.flags |= 128, r = !0, Qr(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Al(o), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Qr(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !Qe) return ft(t), null;
          } else 2 * Ze() - i.renderingStartTime > cr && n !== 1073741824 && (t.flags |= 128, r = !0, Qr(i, !1), t.lanes = 4194304);
          i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Ze(), t.sibling = null, n = Ke.current, Ve(Ke, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
      case 22:
      case 23:
        return Vo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Ct & 1073741824) !== 0 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function If(e, t) {
    switch (Zi(t), t.tag) {
      case 1:
        return yt(t.type) && El(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return or(), He(vt), He(at), ao(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return so(t), null;
      case 13:
        if (He(Ke), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          nr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return He(Ke), null;
      case 4:
        return or(), null;
      case 10:
        return no(t.type._context), null;
      case 22:
      case 23:
        return Vo(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Wl = !1, dt = !1, $f = typeof WeakSet == "function" ? WeakSet : Set, H = null;
  function ur(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Xe(e, t, r);
    }
    else n.current = null;
  }
  function Po(e, t, n) {
    try {
      n();
    } catch (r) {
      Xe(e, t, r);
    }
  }
  var ga = !1;
  function Bf(e, t) {
    if (Ui = al, e = Zs(), Mi(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var o = 0, u = -1, a = -1, v = 0, j = 0, T = e, C = null;
          t: for (; ; ) {
            for (var U; T !== n || l !== 0 && T.nodeType !== 3 || (u = o + l), T !== i || r !== 0 && T.nodeType !== 3 || (a = o + r), T.nodeType === 3 && (o += T.nodeValue.length), (U = T.firstChild) !== null; )
              C = T, T = U;
            for (; ; ) {
              if (T === e) break t;
              if (C === n && ++v === l && (u = o), C === i && ++j === r && (a = o), (U = T.nextSibling) !== null) break;
              T = C, C = T.parentNode;
            }
            T = U;
          }
          n = u === -1 || a === -1 ? null : { start: u, end: a };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Vi = { focusedElem: e, selectionRange: n }, al = !1, H = t; H !== null; ) if (t = H, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, H = e;
    else for (; H !== null; ) {
      t = H;
      try {
        var K = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (K !== null) {
              var Y = K.memoizedProps, Je = K.memoizedState, h = t.stateNode, c = h.getSnapshotBeforeUpdate(t.elementType === t.type ? Y : Dt(t.type, Y), Je);
              h.__reactInternalSnapshotBeforeUpdate = c;
            }
            break;
          case 3:
            var m = t.stateNode.containerInfo;
            m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (L) {
        Xe(t, t.return, L);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, H = e;
        break;
      }
      H = t.return;
    }
    return K = ga, ga = !1, K;
  }
  function Kr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && Po(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Hl(e, t) {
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
  function Lo(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function ka(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ka(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Qt], delete t[Fr], delete t[Ki], delete t[Sf], delete t[Ef])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function wa(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function xa(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || wa(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function zo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = xl));
    else if (r !== 4 && (e = e.child, e !== null)) for (zo(e, t, n), e = e.sibling; e !== null; ) zo(e, t, n), e = e.sibling;
  }
  function Mo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Mo(e, t, n), e = e.sibling; e !== null; ) Mo(e, t, n), e = e.sibling;
  }
  var st = null, It = !1;
  function xn(e, t, n) {
    for (n = n.child; n !== null; ) Sa(e, t, n), n = n.sibling;
  }
  function Sa(e, t, n) {
    if (Ht && typeof Ht.onCommitFiberUnmount == "function") try {
      Ht.onCommitFiberUnmount(rl, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        dt || ur(n, t);
      case 6:
        var r = st, l = It;
        st = null, xn(e, t, n), st = r, It = l, st !== null && (It ? (e = st, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : st.removeChild(n.stateNode));
        break;
      case 18:
        st !== null && (It ? (e = st, n = n.stateNode, e.nodeType === 8 ? Qi(e.parentNode, n) : e.nodeType === 1 && Qi(e, n), _r(e)) : Qi(st, n.stateNode));
        break;
      case 4:
        r = st, l = It, st = n.stateNode.containerInfo, It = !0, xn(e, t, n), st = r, It = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, o = i.destroy;
            i = i.tag, o !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Po(n, t, o), l = l.next;
          } while (l !== r);
        }
        xn(e, t, n);
        break;
      case 1:
        if (!dt && (ur(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (u) {
          Xe(n, t, u);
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
  function Ea(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new $f()), t.forEach(function(r) {
        var l = Xf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function $t(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, o = t, u = o;
        e: for (; u !== null; ) {
          switch (u.tag) {
            case 5:
              st = u.stateNode, It = !1;
              break e;
            case 3:
              st = u.stateNode.containerInfo, It = !0;
              break e;
            case 4:
              st = u.stateNode.containerInfo, It = !0;
              break e;
          }
          u = u.return;
        }
        if (st === null) throw Error(s(160));
        Sa(i, o, l), st = null, It = !1;
        var a = l.alternate;
        a !== null && (a.return = null), l.return = null;
      } catch (v) {
        Xe(l, t, v);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) _a(t, e), t = t.sibling;
  }
  function _a(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ($t(t, e), Yt(e), r & 4) {
          try {
            Kr(3, e, e.return), Hl(3, e);
          } catch (Y) {
            Xe(e, e.return, Y);
          }
          try {
            Kr(5, e, e.return);
          } catch (Y) {
            Xe(e, e.return, Y);
          }
        }
        break;
      case 1:
        $t(t, e), Yt(e), r & 512 && n !== null && ur(n, n.return);
        break;
      case 5:
        if ($t(t, e), Yt(e), r & 512 && n !== null && ur(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Ut(l, "");
          } catch (Y) {
            Xe(e, e.return, Y);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, o = n !== null ? n.memoizedProps : i, u = e.type, a = e.updateQueue;
          if (e.updateQueue = null, a !== null) try {
            u === "input" && i.type === "radio" && i.name != null && oe(l, i), ot(u, o);
            var v = ot(u, i);
            for (o = 0; o < a.length; o += 2) {
              var j = a[o], T = a[o + 1];
              j === "style" ? xe(l, T) : j === "dangerouslySetInnerHTML" ? Nt(l, T) : j === "children" ? Ut(l, T) : se(l, j, T, v);
            }
            switch (u) {
              case "input":
                Z(l, i);
                break;
              case "textarea":
                tt(l, i);
                break;
              case "select":
                var C = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var U = i.value;
                U != null ? Ae(l, !!i.multiple, U, !1) : C !== !!i.multiple && (i.defaultValue != null ? Ae(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Ae(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[Fr] = i;
          } catch (Y) {
            Xe(e, e.return, Y);
          }
        }
        break;
      case 6:
        if ($t(t, e), Yt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (Y) {
            Xe(e, e.return, Y);
          }
        }
        break;
      case 3:
        if ($t(t, e), Yt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          _r(t.containerInfo);
        } catch (Y) {
          Xe(e, e.return, Y);
        }
        break;
      case 4:
        $t(t, e), Yt(e);
        break;
      case 13:
        $t(t, e), Yt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Oo = Ze())), r & 4 && Ea(e);
        break;
      case 22:
        if (j = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (v = dt) || j, $t(t, e), dt = v) : $t(t, e), Yt(e), r & 8192) {
          if (v = e.memoizedState !== null, (e.stateNode.isHidden = v) && !j && (e.mode & 1) !== 0) for (H = e, j = e.child; j !== null; ) {
            for (T = H = j; H !== null; ) {
              switch (C = H, U = C.child, C.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Kr(4, C, C.return);
                  break;
                case 1:
                  ur(C, C.return);
                  var K = C.stateNode;
                  if (typeof K.componentWillUnmount == "function") {
                    r = C, n = C.return;
                    try {
                      t = r, K.props = t.memoizedProps, K.state = t.memoizedState, K.componentWillUnmount();
                    } catch (Y) {
                      Xe(r, n, Y);
                    }
                  }
                  break;
                case 5:
                  ur(C, C.return);
                  break;
                case 22:
                  if (C.memoizedState !== null) {
                    ja(T);
                    continue;
                  }
              }
              U !== null ? (U.return = C, H = U) : ja(T);
            }
            j = j.sibling;
          }
          e: for (j = null, T = e; ; ) {
            if (T.tag === 5) {
              if (j === null) {
                j = T;
                try {
                  l = T.stateNode, v ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = T.stateNode, a = T.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null, u.style.display = Ie("display", o));
                } catch (Y) {
                  Xe(e, e.return, Y);
                }
              }
            } else if (T.tag === 6) {
              if (j === null) try {
                T.stateNode.nodeValue = v ? "" : T.memoizedProps;
              } catch (Y) {
                Xe(e, e.return, Y);
              }
            } else if ((T.tag !== 22 && T.tag !== 23 || T.memoizedState === null || T === e) && T.child !== null) {
              T.child.return = T, T = T.child;
              continue;
            }
            if (T === e) break e;
            for (; T.sibling === null; ) {
              if (T.return === null || T.return === e) break e;
              j === T && (j = null), T = T.return;
            }
            j === T && (j = null), T.sibling.return = T.return, T = T.sibling;
          }
        }
        break;
      case 19:
        $t(t, e), Yt(e), r & 4 && Ea(e);
        break;
      case 21:
        break;
      default:
        $t(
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
            if (wa(n)) {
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
            r.flags & 32 && (Ut(l, ""), r.flags &= -33);
            var i = xa(e);
            Mo(e, i, l);
            break;
          case 3:
          case 4:
            var o = r.stateNode.containerInfo, u = xa(e);
            zo(e, u, o);
            break;
          default:
            throw Error(s(161));
        }
      } catch (a) {
        Xe(e, e.return, a);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Uf(e, t, n) {
    H = e, Ca(e);
  }
  function Ca(e, t, n) {
    for (var r = (e.mode & 1) !== 0; H !== null; ) {
      var l = H, i = l.child;
      if (l.tag === 22 && r) {
        var o = l.memoizedState !== null || Wl;
        if (!o) {
          var u = l.alternate, a = u !== null && u.memoizedState !== null || dt;
          u = Wl;
          var v = dt;
          if (Wl = o, (dt = a) && !v) for (H = l; H !== null; ) o = H, a = o.child, o.tag === 22 && o.memoizedState !== null ? Ta(l) : a !== null ? (a.return = o, H = a) : Ta(l);
          for (; i !== null; ) H = i, Ca(i), i = i.sibling;
          H = l, Wl = u, dt = v;
        }
        Na(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, H = i) : Na(e);
    }
  }
  function Na(e) {
    for (; H !== null; ) {
      var t = H;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              dt || Hl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Dt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && ju(t, i, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                ju(t, o, n);
              }
              break;
            case 5:
              var u = t.stateNode;
              if (n === null && t.flags & 4) {
                n = u;
                var a = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    a.autoFocus && n.focus();
                    break;
                  case "img":
                    a.src && (n.src = a.src);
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
                var v = t.alternate;
                if (v !== null) {
                  var j = v.memoizedState;
                  if (j !== null) {
                    var T = j.dehydrated;
                    T !== null && _r(T);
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
          dt || t.flags & 512 && Lo(t);
        } catch (C) {
          Xe(t, t.return, C);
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
  function ja(e) {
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
  function Ta(e) {
    for (; H !== null; ) {
      var t = H;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Hl(4, t);
            } catch (a) {
              Xe(t, n, a);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (a) {
                Xe(t, l, a);
              }
            }
            var i = t.return;
            try {
              Lo(t);
            } catch (a) {
              Xe(t, i, a);
            }
            break;
          case 5:
            var o = t.return;
            try {
              Lo(t);
            } catch (a) {
              Xe(t, o, a);
            }
        }
      } catch (a) {
        Xe(t, t.return, a);
      }
      if (t === e) {
        H = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        u.return = t.return, H = u;
        break;
      }
      H = t.return;
    }
  }
  var Vf = Math.ceil, Ql = he.ReactCurrentDispatcher, Ao = he.ReactCurrentOwner, zt = he.ReactCurrentBatchConfig, Me = 0, lt = null, qe = null, ut = 0, Ct = 0, ar = vn(0), et = 0, Gr = null, Dn = 0, Kl = 0, Fo = 0, Yr = null, kt = null, Oo = 0, cr = 1 / 0, sn = null, Gl = !1, Do = null, Sn = null, Yl = !1, En = null, Xl = 0, Xr = 0, Io = null, Zl = -1, Jl = 0;
  function mt() {
    return (Me & 6) !== 0 ? Ze() : Zl !== -1 ? Zl : Zl = Ze();
  }
  function _n(e) {
    return (e.mode & 1) === 0 ? 1 : (Me & 2) !== 0 && ut !== 0 ? ut & -ut : Cf.transition !== null ? (Jl === 0 && (Jl = xs()), Jl) : (e = $e, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ps(e.type)), e);
  }
  function Bt(e, t, n, r) {
    if (50 < Xr) throw Xr = 0, Io = null, Error(s(185));
    kr(e, n, r), ((Me & 2) === 0 || e !== lt) && (e === lt && ((Me & 2) === 0 && (Kl |= n), et === 4 && Cn(e, ut)), wt(e, r), n === 1 && Me === 0 && (t.mode & 1) === 0 && (cr = Ze() + 500, Cl && gn()));
  }
  function wt(e, t) {
    var n = e.callbackNode;
    _c(e, t);
    var r = ol(e, e === lt ? ut : 0);
    if (r === 0) n !== null && gs(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && gs(n), t === 1) e.tag === 0 ? _f(Pa.bind(null, e)) : mu(Pa.bind(null, e)), wf(function() {
        (Me & 6) === 0 && gn();
      }), n = null;
      else {
        switch (Ss(r)) {
          case 1:
            n = vi;
            break;
          case 4:
            n = ks;
            break;
          case 16:
            n = nl;
            break;
          case 536870912:
            n = ws;
            break;
          default:
            n = nl;
        }
        n = Ia(n, Ra.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ra(e, t) {
    if (Zl = -1, Jl = 0, (Me & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (fr() && e.callbackNode !== n) return null;
    var r = ol(e, e === lt ? ut : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ql(e, r);
    else {
      t = r;
      var l = Me;
      Me |= 2;
      var i = za();
      (lt !== e || ut !== t) && (sn = null, cr = Ze() + 500, $n(e, t));
      do
        try {
          Qf();
          break;
        } catch (u) {
          La(e, u);
        }
      while (!0);
      to(), Ql.current = i, Me = l, qe !== null ? t = 0 : (lt = null, ut = 0, t = et);
    }
    if (t !== 0) {
      if (t === 2 && (l = yi(e), l !== 0 && (r = l, t = $o(e, l))), t === 1) throw n = Gr, $n(e, 0), Cn(e, r), wt(e, Ze()), n;
      if (t === 6) Cn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Wf(l) && (t = ql(e, r), t === 2 && (i = yi(e), i !== 0 && (r = i, t = $o(e, i))), t === 1)) throw n = Gr, $n(e, 0), Cn(e, r), wt(e, Ze()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            Bn(e, kt, sn);
            break;
          case 3:
            if (Cn(e, r), (r & 130023424) === r && (t = Oo + 500 - Ze(), 10 < t)) {
              if (ol(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                mt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Hi(Bn.bind(null, e, kt, sn), t);
              break;
            }
            Bn(e, kt, sn);
            break;
          case 4:
            if (Cn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var o = 31 - At(r);
              i = 1 << o, o = t[o], o > l && (l = o), r &= ~i;
            }
            if (r = l, r = Ze() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Vf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Hi(Bn.bind(null, e, kt, sn), r);
              break;
            }
            Bn(e, kt, sn);
            break;
          case 5:
            Bn(e, kt, sn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return wt(e, Ze()), e.callbackNode === n ? Ra.bind(null, e) : null;
  }
  function $o(e, t) {
    var n = Yr;
    return e.current.memoizedState.isDehydrated && ($n(e, t).flags |= 256), e = ql(e, t), e !== 2 && (t = kt, kt = n, t !== null && Bo(t)), e;
  }
  function Bo(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function Wf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!Ft(i(), l)) return !1;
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
    for (t &= ~Fo, t &= ~Kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - At(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Pa(e) {
    if ((Me & 6) !== 0) throw Error(s(327));
    fr();
    var t = ol(e, 0);
    if ((t & 1) === 0) return wt(e, Ze()), null;
    var n = ql(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = yi(e);
      r !== 0 && (t = r, n = $o(e, r));
    }
    if (n === 1) throw n = Gr, $n(e, 0), Cn(e, t), wt(e, Ze()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Bn(e, kt, sn), wt(e, Ze()), null;
  }
  function Uo(e, t) {
    var n = Me;
    Me |= 1;
    try {
      return e(t);
    } finally {
      Me = n, Me === 0 && (cr = Ze() + 500, Cl && gn());
    }
  }
  function In(e) {
    En !== null && En.tag === 0 && (Me & 6) === 0 && fr();
    var t = Me;
    Me |= 1;
    var n = zt.transition, r = $e;
    try {
      if (zt.transition = null, $e = 1, e) return e();
    } finally {
      $e = r, zt.transition = n, Me = t, (Me & 6) === 0 && gn();
    }
  }
  function Vo() {
    Ct = ar.current, He(ar);
  }
  function $n(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, kf(n)), qe !== null) for (n = qe.return; n !== null; ) {
      var r = n;
      switch (Zi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && El();
          break;
        case 3:
          or(), He(vt), He(at), ao();
          break;
        case 5:
          so(r);
          break;
        case 4:
          or();
          break;
        case 13:
          He(Ke);
          break;
        case 19:
          He(Ke);
          break;
        case 10:
          no(r.type._context);
          break;
        case 22:
        case 23:
          Vo();
      }
      n = n.return;
    }
    if (lt = e, qe = e = Nn(e.current, null), ut = Ct = t, et = 0, Gr = null, Fo = Kl = Dn = 0, kt = Yr = null, An !== null) {
      for (t = 0; t < An.length; t++) if (n = An[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var o = i.next;
          i.next = l, r.next = o;
        }
        n.pending = r;
      }
      An = null;
    }
    return e;
  }
  function La(e, t) {
    do {
      var n = qe;
      try {
        if (to(), Fl.current = $l, Ol) {
          for (var r = Ge.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Ol = !1;
        }
        if (On = 0, rt = be = Ge = null, Ur = !1, Vr = 0, Ao.current = null, n === null || n.return === null) {
          et = 1, Gr = t, qe = null;
          break;
        }
        e: {
          var i = e, o = n.return, u = n, a = t;
          if (t = ut, u.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
            var v = a, j = u, T = j.tag;
            if ((j.mode & 1) === 0 && (T === 0 || T === 11 || T === 15)) {
              var C = j.alternate;
              C ? (j.updateQueue = C.updateQueue, j.memoizedState = C.memoizedState, j.lanes = C.lanes) : (j.updateQueue = null, j.memoizedState = null);
            }
            var U = na(o);
            if (U !== null) {
              U.flags &= -257, ra(U, o, u, i, t), U.mode & 1 && ta(i, v, t), t = U, a = v;
              var K = t.updateQueue;
              if (K === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(a), t.updateQueue = Y;
              } else K.add(a);
              break e;
            } else {
              if ((t & 1) === 0) {
                ta(i, v, t), Wo();
                break e;
              }
              a = Error(s(426));
            }
          } else if (Qe && u.mode & 1) {
            var Je = na(o);
            if (Je !== null) {
              (Je.flags & 65536) === 0 && (Je.flags |= 256), ra(Je, o, u, i, t), bi(sr(a, u));
              break e;
            }
          }
          i = a = sr(a, u), et !== 4 && (et = 2), Yr === null ? Yr = [i] : Yr.push(i), i = o;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var h = bu(i, a, t);
                Nu(i, h);
                break e;
              case 1:
                u = a;
                var c = i.type, m = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof c.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (Sn === null || !Sn.has(m)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var L = ea(i, u, t);
                  Nu(i, L);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Aa(n);
      } catch (J) {
        t = J, qe === n && n !== null && (qe = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function za() {
    var e = Ql.current;
    return Ql.current = $l, e === null ? $l : e;
  }
  function Wo() {
    (et === 0 || et === 3 || et === 2) && (et = 4), lt === null || (Dn & 268435455) === 0 && (Kl & 268435455) === 0 || Cn(lt, ut);
  }
  function ql(e, t) {
    var n = Me;
    Me |= 2;
    var r = za();
    (lt !== e || ut !== t) && (sn = null, $n(e, t));
    do
      try {
        Hf();
        break;
      } catch (l) {
        La(e, l);
      }
    while (!0);
    if (to(), Me = n, Ql.current = r, qe !== null) throw Error(s(261));
    return lt = null, ut = 0, et;
  }
  function Hf() {
    for (; qe !== null; ) Ma(qe);
  }
  function Qf() {
    for (; qe !== null && !mc(); ) Ma(qe);
  }
  function Ma(e) {
    var t = Da(e.alternate, e, Ct);
    e.memoizedProps = e.pendingProps, t === null ? Aa(e) : qe = t, Ao.current = null;
  }
  function Aa(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Df(n, t, Ct), n !== null) {
          qe = n;
          return;
        }
      } else {
        if (n = If(n, t), n !== null) {
          n.flags &= 32767, qe = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          et = 6, qe = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        qe = t;
        return;
      }
      qe = t = e;
    } while (t !== null);
    et === 0 && (et = 5);
  }
  function Bn(e, t, n) {
    var r = $e, l = zt.transition;
    try {
      zt.transition = null, $e = 1, Kf(e, t, n, r);
    } finally {
      zt.transition = l, $e = r;
    }
    return null;
  }
  function Kf(e, t, n, r) {
    do
      fr();
    while (En !== null);
    if ((Me & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (Cc(e, i), e === lt && (qe = lt = null, ut = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Yl || (Yl = !0, Ia(nl, function() {
      return fr(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = zt.transition, zt.transition = null;
      var o = $e;
      $e = 1;
      var u = Me;
      Me |= 4, Ao.current = null, Bf(e, n), _a(n, e), df(Vi), al = !!Ui, Vi = Ui = null, e.current = n, Uf(n), vc(), Me = u, $e = o, zt.transition = i;
    } else e.current = n;
    if (Yl && (Yl = !1, En = e, Xl = l), i = e.pendingLanes, i === 0 && (Sn = null), kc(n.stateNode), wt(e, Ze()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Gl) throw Gl = !1, e = Do, Do = null, e;
    return (Xl & 1) !== 0 && e.tag !== 0 && fr(), i = e.pendingLanes, (i & 1) !== 0 ? e === Io ? Xr++ : (Xr = 0, Io = e) : Xr = 0, gn(), null;
  }
  function fr() {
    if (En !== null) {
      var e = Ss(Xl), t = zt.transition, n = $e;
      try {
        if (zt.transition = null, $e = 16 > e ? 16 : e, En === null) var r = !1;
        else {
          if (e = En, En = null, Xl = 0, (Me & 6) !== 0) throw Error(s(331));
          var l = Me;
          for (Me |= 4, H = e.current; H !== null; ) {
            var i = H, o = i.child;
            if ((H.flags & 16) !== 0) {
              var u = i.deletions;
              if (u !== null) {
                for (var a = 0; a < u.length; a++) {
                  var v = u[a];
                  for (H = v; H !== null; ) {
                    var j = H;
                    switch (j.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Kr(8, j, i);
                    }
                    var T = j.child;
                    if (T !== null) T.return = j, H = T;
                    else for (; H !== null; ) {
                      j = H;
                      var C = j.sibling, U = j.return;
                      if (ka(j), j === v) {
                        H = null;
                        break;
                      }
                      if (C !== null) {
                        C.return = U, H = C;
                        break;
                      }
                      H = U;
                    }
                  }
                }
                var K = i.alternate;
                if (K !== null) {
                  var Y = K.child;
                  if (Y !== null) {
                    K.child = null;
                    do {
                      var Je = Y.sibling;
                      Y.sibling = null, Y = Je;
                    } while (Y !== null);
                  }
                }
                H = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && o !== null) o.return = i, H = o;
            else e: for (; H !== null; ) {
              if (i = H, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Kr(9, i, i.return);
              }
              var h = i.sibling;
              if (h !== null) {
                h.return = i.return, H = h;
                break e;
              }
              H = i.return;
            }
          }
          var c = e.current;
          for (H = c; H !== null; ) {
            o = H;
            var m = o.child;
            if ((o.subtreeFlags & 2064) !== 0 && m !== null) m.return = o, H = m;
            else e: for (o = c; H !== null; ) {
              if (u = H, (u.flags & 2048) !== 0) try {
                switch (u.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Hl(9, u);
                }
              } catch (J) {
                Xe(u, u.return, J);
              }
              if (u === o) {
                H = null;
                break e;
              }
              var L = u.sibling;
              if (L !== null) {
                L.return = u.return, H = L;
                break e;
              }
              H = u.return;
            }
          }
          if (Me = l, gn(), Ht && typeof Ht.onPostCommitFiberRoot == "function") try {
            Ht.onPostCommitFiberRoot(rl, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        $e = n, zt.transition = t;
      }
    }
    return !1;
  }
  function Fa(e, t, n) {
    t = sr(n, t), t = bu(e, t, 1), e = wn(e, t, 1), t = mt(), e !== null && (kr(e, 1, t), wt(e, t));
  }
  function Xe(e, t, n) {
    if (e.tag === 3) Fa(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Fa(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Sn === null || !Sn.has(r))) {
          e = sr(n, e), e = ea(t, e, 1), t = wn(t, e, 1), e = mt(), t !== null && (kr(t, 1, e), wt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Gf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (ut & n) === n && (et === 4 || et === 3 && (ut & 130023424) === ut && 500 > Ze() - Oo ? $n(e, 0) : Fo |= n), wt(e, t);
  }
  function Oa(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = il, il <<= 1, (il & 130023424) === 0 && (il = 4194304)));
    var n = mt();
    e = rn(e, t), e !== null && (kr(e, t, n), wt(e, n));
  }
  function Yf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Oa(e, n);
  }
  function Xf(e, t) {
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
    r !== null && r.delete(t), Oa(e, n);
  }
  var Da;
  Da = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || vt.current) gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return gt = !1, Of(e, t, n);
      gt = (e.flags & 131072) !== 0;
    }
    else gt = !1, Qe && (t.flags & 1048576) !== 0 && vu(t, jl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Vl(e, t), e = t.pendingProps;
        var l = bn(t, at.current);
        ir(t, n), l = po(null, t, r, e, l, n);
        var i = ho();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, yt(r) ? (i = !0, _l(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, io(t), l.updater = Bl, t.stateNode = l, l._reactInternals = t, wo(t, r, e, n), t = _o(null, t, r, !0, i, n)) : (t.tag = 0, Qe && i && Xi(t), ht(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Vl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Jf(r), e = Dt(r, e), l) {
            case 0:
              t = Eo(null, t, r, e, n);
              break e;
            case 1:
              t = aa(null, t, r, e, n);
              break e;
            case 11:
              t = la(null, t, r, e, n);
              break e;
            case 14:
              t = ia(null, t, r, Dt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Dt(r, l), Eo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Dt(r, l), aa(e, t, r, l, n);
      case 3:
        e: {
          if (ca(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Cu(e, t), Ml(t, r, null, n);
          var o = t.memoizedState;
          if (r = o.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = sr(Error(s(423)), t), t = fa(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = sr(Error(s(424)), t), t = fa(e, t, r, n, l);
            break e;
          } else for (_t = mn(t.stateNode.containerInfo.firstChild), Et = t, Qe = !0, Ot = null, n = Eu(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (nr(), r === l) {
              t = on(e, t, n);
              break e;
            }
            ht(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Tu(t), e === null && qi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = l.children, Wi(r, l) ? o = null : i !== null && Wi(r, i) && (t.flags |= 32), ua(e, t), ht(e, t, o, n), t.child;
      case 6:
        return e === null && qi(t), null;
      case 13:
        return da(e, t, n);
      case 4:
        return oo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = rr(t, null, r, n) : ht(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Dt(r, l), la(e, t, r, l, n);
      case 7:
        return ht(e, t, t.pendingProps, n), t.child;
      case 8:
        return ht(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return ht(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, o = l.value, Ve(Pl, r._currentValue), r._currentValue = o, i !== null) if (Ft(i.value, o)) {
            if (i.children === l.children && !vt.current) {
              t = on(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var u = i.dependencies;
            if (u !== null) {
              o = i.child;
              for (var a = u.firstContext; a !== null; ) {
                if (a.context === r) {
                  if (i.tag === 1) {
                    a = ln(-1, n & -n), a.tag = 2;
                    var v = i.updateQueue;
                    if (v !== null) {
                      v = v.shared;
                      var j = v.pending;
                      j === null ? a.next = a : (a.next = j.next, j.next = a), v.pending = a;
                    }
                  }
                  i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), ro(
                    i.return,
                    n,
                    t
                  ), u.lanes |= n;
                  break;
                }
                a = a.next;
              }
            } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (o = i.return, o === null) throw Error(s(341));
              o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), ro(o, n, t), o = i.sibling;
            } else o = i.child;
            if (o !== null) o.return = i;
            else for (o = i; o !== null; ) {
              if (o === t) {
                o = null;
                break;
              }
              if (i = o.sibling, i !== null) {
                i.return = o.return, o = i;
                break;
              }
              o = o.return;
            }
            i = o;
          }
          ht(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, ir(t, n), l = Pt(l), r = r(l), t.flags |= 1, ht(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Dt(r, t.pendingProps), l = Dt(r.type, l), ia(e, t, r, l, n);
      case 15:
        return oa(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Dt(r, l), Vl(e, t), t.tag = 1, yt(r) ? (e = !0, _l(t)) : e = !1, ir(t, n), Ju(t, r, l), wo(t, r, l, n), _o(null, t, r, !0, e, n);
      case 19:
        return ha(e, t, n);
      case 22:
        return sa(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Ia(e, t) {
    return ys(e, t);
  }
  function Zf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Mt(e, t, n, r) {
    return new Zf(e, t, n, r);
  }
  function Ho(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Jf(e) {
    if (typeof e == "function") return Ho(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ce) return 11;
      if (e === Be) return 14;
    }
    return 2;
  }
  function Nn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Mt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function bl(e, t, n, r, l, i) {
    var o = 2;
    if (r = e, typeof e == "function") Ho(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else e: switch (e) {
      case ae:
        return Un(n.children, l, i, t);
      case V:
        o = 8, l |= 8;
        break;
      case ee:
        return e = Mt(12, n, t, l | 2), e.elementType = ee, e.lanes = i, e;
      case Ee:
        return e = Mt(13, n, t, l), e.elementType = Ee, e.lanes = i, e;
      case Le:
        return e = Mt(19, n, t, l), e.elementType = Le, e.lanes = i, e;
      case Re:
        return ei(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case ve:
            o = 10;
            break e;
          case _e:
            o = 9;
            break e;
          case ce:
            o = 11;
            break e;
          case Be:
            o = 14;
            break e;
          case Ce:
            o = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = Mt(o, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function Un(e, t, n, r) {
    return e = Mt(7, e, r, t), e.lanes = n, e;
  }
  function ei(e, t, n, r) {
    return e = Mt(22, e, r, t), e.elementType = Re, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Qo(e, t, n) {
    return e = Mt(6, e, null, t), e.lanes = n, e;
  }
  function Ko(e, t, n) {
    return t = Mt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function qf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = gi(0), this.expirationTimes = gi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = gi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Go(e, t, n, r, l, i, o, u, a) {
    return e = new qf(e, t, n, u, a), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = Mt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, io(i), e;
  }
  function bf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ze, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function $a(e) {
    if (!e) return yn;
    e = e._reactInternals;
    e: {
      if (Rn(e) !== e || e.tag !== 1) throw Error(s(170));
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
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (yt(n)) return pu(e, n, t);
    }
    return t;
  }
  function Ba(e, t, n, r, l, i, o, u, a) {
    return e = Go(n, r, !0, e, l, i, o, u, a), e.context = $a(null), n = e.current, r = mt(), l = _n(n), i = ln(r, l), i.callback = t ?? null, wn(n, i, l), e.current.lanes = l, kr(e, l, r), wt(e, r), e;
  }
  function ti(e, t, n, r) {
    var l = t.current, i = mt(), o = _n(l);
    return n = $a(n), t.context === null ? t.context = n : t.pendingContext = n, t = ln(i, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = wn(l, t, o), e !== null && (Bt(e, l, o, i), zl(e, l, o)), o;
  }
  function ni(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Ua(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Yo(e, t) {
    Ua(e, t), (e = e.alternate) && Ua(e, t);
  }
  function ed() {
    return null;
  }
  var Va = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Xo(e) {
    this._internalRoot = e;
  }
  ri.prototype.render = Xo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    ti(e, t, null, null);
  }, ri.prototype.unmount = Xo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      In(function() {
        ti(null, e, null, null);
      }), t[bt] = null;
    }
  };
  function ri(e) {
    this._internalRoot = e;
  }
  ri.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Cs();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < dn.length && t !== 0 && t < dn[n].priority; n++) ;
      dn.splice(n, 0, e), n === 0 && Ts(e);
    }
  };
  function Zo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function li(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Wa() {
  }
  function td(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var v = ni(o);
          i.call(v);
        };
      }
      var o = Ba(t, r, e, 0, null, !1, !1, "", Wa);
      return e._reactRootContainer = o, e[bt] = o.current, Mr(e.nodeType === 8 ? e.parentNode : e), In(), o;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var v = ni(a);
        u.call(v);
      };
    }
    var a = Go(e, 0, !1, null, null, !1, !1, "", Wa);
    return e._reactRootContainer = a, e[bt] = a.current, Mr(e.nodeType === 8 ? e.parentNode : e), In(function() {
      ti(t, a, n, r);
    }), a;
  }
  function ii(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var o = i;
      if (typeof l == "function") {
        var u = l;
        l = function() {
          var a = ni(o);
          u.call(a);
        };
      }
      ti(t, o, e, l);
    } else o = td(n, t, e, l, r);
    return ni(o);
  }
  Es = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = gr(t.pendingLanes);
          n !== 0 && (ki(t, n | 1), wt(t, Ze()), (Me & 6) === 0 && (cr = Ze() + 500, gn()));
        }
        break;
      case 13:
        In(function() {
          var r = rn(e, 1);
          if (r !== null) {
            var l = mt();
            Bt(r, e, 1, l);
          }
        }), Yo(e, 1);
    }
  }, wi = function(e) {
    if (e.tag === 13) {
      var t = rn(e, 134217728);
      if (t !== null) {
        var n = mt();
        Bt(t, e, 134217728, n);
      }
      Yo(e, 134217728);
    }
  }, _s = function(e) {
    if (e.tag === 13) {
      var t = _n(e), n = rn(e, t);
      if (n !== null) {
        var r = mt();
        Bt(n, e, t, r);
      }
      Yo(e, t);
    }
  }, Cs = function() {
    return $e;
  }, Ns = function(e, t) {
    var n = $e;
    try {
      return $e = e, t();
    } finally {
      $e = n;
    }
  }, Tn = function(e, t, n) {
    switch (t) {
      case "input":
        if (Z(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Sl(r);
              if (!l) throw Error(s(90));
              B(r), Z(r, l);
            }
          }
        }
        break;
      case "textarea":
        tt(e, n);
        break;
      case "select":
        t = n.value, t != null && Ae(e, !!n.multiple, t, !1);
    }
  }, cs = Uo, fs = In;
  var nd = { usingClientEntryPoint: !1, Events: [Or, Jn, Sl, us, as, Uo] }, Zr = { findFiberByHostInstance: Pn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, rd = { bundleType: Zr.bundleType, version: Zr.version, rendererPackageName: Zr.rendererPackageName, rendererConfig: Zr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: he.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ms(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Zr.findFiberByHostInstance || ed, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var oi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!oi.isDisabled && oi.supportsFiber) try {
      rl = oi.inject(rd), Ht = oi;
    } catch {
    }
  }
  return xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = nd, xt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Zo(t)) throw Error(s(200));
    return bf(e, t, null, n);
  }, xt.createRoot = function(e, t) {
    if (!Zo(e)) throw Error(s(299));
    var n = !1, r = "", l = Va;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Go(e, 1, !1, null, null, n, !1, r, l), e[bt] = t.current, Mr(e.nodeType === 8 ? e.parentNode : e), new Xo(t);
  }, xt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = ms(t), e = e === null ? null : e.stateNode, e;
  }, xt.flushSync = function(e) {
    return In(e);
  }, xt.hydrate = function(e, t, n) {
    if (!li(t)) throw Error(s(200));
    return ii(null, e, t, !0, n);
  }, xt.hydrateRoot = function(e, t, n) {
    if (!Zo(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", o = Va;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Ba(t, null, e, 1, n ?? null, l, !1, i, o), e[bt] = t.current, Mr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new ri(t);
  }, xt.render = function(e, t, n) {
    if (!li(t)) throw Error(s(200));
    return ii(null, e, t, !1, n);
  }, xt.unmountComponentAtNode = function(e) {
    if (!li(e)) throw Error(s(40));
    return e._reactRootContainer ? (In(function() {
      ii(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bt] = null;
      });
    }), !0) : !1;
  }, xt.unstable_batchedUpdates = Uo, xt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!li(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return ii(e, t, n, !1, r);
  }, xt.version = "18.3.1-next-f1338f8080-20240426", xt;
}
var Ja;
function fd() {
  if (Ja) return bo.exports;
  Ja = 1;
  function p() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p);
      } catch (w) {
        console.error(w);
      }
  }
  return p(), bo.exports = cd(), bo.exports;
}
var qa;
function dd() {
  if (qa) return si;
  qa = 1;
  var p = fd();
  return si.createRoot = p.createRoot, si.hydrateRoot = p.hydrateRoot, si;
}
var pd = dd(), Te = os();
const hd = (() => {
  const p = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], w = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], k = [64, 59, 55, 50, 45, 40], g = k.at(-1), y = { pentatonic: 15, "3nps": 17 }, S = 7, E = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], R = ["e", "B", "G", "D", "A", "E"], D = ["ohut e", "B", "G", "D", "A", "paksu E"], F = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], N = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], z = {
    mp: {
      name: "mollipentatoninen",
      base: F,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: F,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: F,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: F,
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
      base: N,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: N,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: N,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: N,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, Q = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, $ = 0, M = Q.rail, I = 42, q = 54, le = 34, se = 11, he = ($ + M) / 2, Se = I + (k.length - 1) * le + 30, ze = (P) => M + P * q, ae = (P) => P === 0 ? he : ze(P) - q / 2, V = (P) => I + P * le;
  let ee = 0;
  function ve({ count: P, cell: G, row: B, firstY: b, dimmed: de = [] }) {
    const X = Q.rail, oe = X + P * G, Z = b - B * 0.46, me = b + B * 5.46, ge = (Pe) => X + (Pe - 0.5) * G, Ne = "neck-" + ++ee;
    let Ae = `<defs><linearGradient id="${Ne}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${Q.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Ne}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${Q.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${X}" y="${Z}" width="${P * G}" height="${me - Z}" rx="3" fill="url(#${Ne}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Pe = 1; Pe <= P; Pe++) {
      const Ue = X + Pe * G, tt = Pe % 12 === 0;
      Ae += `<text x="${ge(Pe)}" y="${Z - 10}" fill="${tt ? "#e7c78e" : "#afc1c9"}" font-size="${tt ? 13 : 12}" font-weight="${tt ? 750 : 550}" text-anchor="middle">${Pe}</text>
        <line x1="${Ue}" y1="${Z}" x2="${Ue}" y2="${me}" stroke="${Q.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ae += `<rect x="${X}" y="${Z}" width="4" height="${me - Z}" rx="1.5" fill="url(#${Ne}-nut)"/>`;
    for (const Pe of Q.markers.filter((Ue) => Ue <= P))
      for (const Ue of Pe % 12 ? [2.5] : [1.5, 3.5])
        Ae += `<circle cx="${ge(Pe)}" cy="${b + Ue * B}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return R.forEach((Pe, Ue) => {
      const tt = b + Ue * B;
      Ae += `<line x1="${X}" x2="${oe}" y1="${tt}" y2="${tt}" stroke="${Q.string}" stroke-width="${1 + Ue * 0.32}" opacity="${de[Ue] ? ".35" : 0.49 + Ue * 0.06}"/>`;
    }), Ae;
  }
  function _e(P, G, B) {
    const b = w.indexOf(p[P][0]) + Number(B.slice(-1)) - 1, de = b % w.length, X = s[de] + 12 * Math.floor(b / w.length), oe = P + G - X;
    return w[de] + (oe < 0 ? "♭" : "♯").repeat(Math.abs(oe));
  }
  function ce(P) {
    return [...P.base, ...P.add].sort((G, B) => G[0] - B[0]);
  }
  function Ee(P, G, B) {
    const b = G + (B ? 1 : 0), de = E[b % E.length], X = Math.min(...de.map(([Ne]) => Ne)), oe = Math.max(...de.map(([, Ne]) => Ne));
    let ge = (P - g % 12 + 12) % 12 - (B ? 8 : 5) + 12 * Math.floor(b / E.length);
    return X + ge < 0 && (ge += 12), oe + ge > y.pentatonic && (ge -= 12), {
      strings: de.map((Ne) => Ne.map((Ae) => Ae + ge)),
      start: X + ge,
      end: oe + ge
    };
  }
  function Le(P, G, B) {
    const b = B[G], de = (P + b - g % 12 + 12) % 12, X = g + de - b, oe = k.map((Z, me) => {
      const ge = G + (k.length - 1 - me) * 3;
      return [ge, ge + 1, ge + 2].map((Ne) => {
        const Ae = Math.floor(Ne / B.length), Pe = B[Ne % B.length];
        return X + Pe + 12 * Ae - Z;
      });
    });
    return {
      strings: oe,
      start: Math.min(...oe.map((Z) => Z[0])),
      end: Math.max(...oe.map((Z) => Z.at(-1)))
    };
  }
  function Be(P, G) {
    const B = [], b = Math.ceil(-P.end / 12) * 12;
    for (let X = b; P.start + X <= G; X += 12) {
      const oe = P.strings.map((me) => me.map((ge) => ge + X).filter((ge) => ge >= 0 && ge <= G)), Z = oe.flat();
      B.push({
        strings: oe,
        start: Math.min(...Z),
        end: Math.max(...Z),
        partial: P.start + X < 0 || P.end + X > G
      });
    }
    const de = B.filter((X) => !X.partial);
    return de.length ? de : B;
  }
  function Ce(P) {
    return ce(P).length === S;
  }
  function Re(P, G, B) {
    const b = Ce(G);
    P.querySelector('[value="3nps"]').disabled = !b, P.value = b ? B ?? "3nps" : "pentatonic";
  }
  function A(P, G, B, b, de) {
    const X = ce(G).map(([oe]) => oe);
    return b.map((oe) => {
      const Z = oe - 1, me = B === "3nps" ? Le(P, Z, X) : Ee(P, Z, G.base === N), ge = de === void 0 ? [me] : Be(me, de);
      return { number: oe, positions: ge };
    });
  }
  function W(P, G) {
    const B = P.getBoundingClientRect(), b = P.querySelectorAll(G);
    let de = 1 / 0;
    b.forEach((X) => {
      const oe = X.getBoundingClientRect();
      let Z = 0;
      oe.left < B.left ? Z = oe.left - B.left - 8 : oe.right > B.right && (Z = oe.right - B.right + 8), Math.abs(Z) < Math.abs(de) && (de = Z);
    }), Number.isFinite(de) && (P.scrollLeft += de);
  }
  function O(P, G = !1) {
    const B = P === "3nps" ? S : E.length;
    return Array.from({ length: B }, (b, de) => {
      const X = de + 1;
      return '<label class="box-toggle" data-box="' + X + '"><input type="checkbox" value="' + X + '"' + (G && de === 0 ? " checked" : "") + "> Boksi " + X + "</label>";
    }).join("");
  }
  function f(P, G) {
    const B = ce(G), b = new Map(B.map(([X, oe]) => [X, _e(P, X, oe)])), de = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return B.flatMap(([X, oe]) => de.flatMap(({ suffix: Z, base: me }) => {
      const ge = me.map(([Ne]) => b.get((X + Ne) % 12));
      return ge.every(Boolean) ? {
        root: (P + X) % 12,
        degree: Number(String(oe).replace(/\D/g, "")),
        name: ge[0] + Z,
        notes: ge,
        base: me,
        add: []
      } : [];
    }));
  }
  function _(P, G) {
    const B = P.base.map(([X]) => (P.root + X) % 12), b = k.map((X) => {
      const oe = [];
      for (let Z = 0; Z <= G; Z++) {
        const me = (X + Z) % 12;
        B.includes(me) && oe.push({ fret: Z, pitch: me });
      }
      return oe;
    }), de = [];
    for (let X = 0; X <= b.length - 3; X++)
      for (const oe of b[X])
        for (const Z of b[X + 1])
          if (oe.pitch !== Z.pitch)
            for (const me of b[X + 2]) {
              if (me.pitch === oe.pitch || me.pitch === Z.pitch) continue;
              const ge = [oe.fret, Z.fret, me.fret], Ne = Math.min(...ge), Ae = Math.max(...ge);
              if (Ae - Ne > 3) continue;
              const Pe = Array(k.length).fill(null);
              Pe.splice(X, 3, ...ge), de.push({ strings: Pe, low: Ne, high: Ae });
            }
    return de.sort((X, oe) => X.high - oe.high || X.low - oe.low);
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
  }, te = [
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
  function pe(P, G) {
    const B = ue[P + ":" + G];
    if (B) return { frets: B, barre: null };
    let b = null;
    return te.forEach(({ string: de, openPC: X, shapes: oe }) => {
      const Z = oe[G];
      if (!Z) return;
      let me = (P - X + 12) % 12;
      if (me + Math.min(...Z.filter((Ae) => Ae !== null)) < 0 && (me += 12), b && b.fret <= me) return;
      const ge = Z.map((Ae) => Ae === null ? null : me + Ae), Ne = me > 0 && Z.at(-1) === 0 ? { fret: me, from: de, to: Z.length - 1 } : null;
      b = { fret: me, frets: ge, barre: Ne };
    }), b && { frets: b.frets, barre: b.barre };
  }
  function ye(P, { frets: G, barre: B }, b) {
    const ge = [...k].reverse(), Ne = G.filter((Oe) => Oe > 0), Pe = !Ne.length || Math.max(...Ne) <= 4 && (G.includes(0) || Math.min(...Ne) === 1) ? 1 : Math.min(...Ne), Ue = (Oe) => 24 + Oe * 14, tt = (Oe) => 30 + (Oe - Pe) * 18 + 18 / 2, Zt = 102;
    let pt = '<svg class="chord-svg" viewBox="0 0 108 ' + (Zt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + b + "-ote paksusta kielestä ohueen: " + G.map((Oe) => Oe ?? "x").join(" ") + '">';
    for (let Oe = 0; Oe <= 4; Oe++)
      pt += '<line class="' + (Oe === 0 && Pe === 1 ? "nut" : "fret") + '" x1="' + Ue(0) + '" y1="' + (30 + Oe * 18) + '" x2="' + Ue(5) + '" y2="' + (30 + Oe * 18) + '"/>';
    return G.forEach((Oe, Ye) => {
      pt += '<line class="string" x1="' + Ue(Ye) + '" y1="30" x2="' + Ue(Ye) + '" y2="' + Zt + '"/>';
    }), Pe > 1 && (pt += '<text class="fret-label" x="15" y="' + (tt(Pe) + 4) + '">' + Pe + "</text>"), B && (pt += '<rect class="barre" x="' + (Ue(B.from) - 6.5) + '" y="' + (tt(B.fret) - 6.5) + '" width="' + ((B.to - B.from) * 14 + 13) + '" height="13" rx="6.5"/>'), G.forEach((Oe, Ye) => {
      if (Oe === null) {
        pt += '<text class="marker" x="' + Ue(Ye) + '" y="22">×</text>';
        return;
      }
      const Nt = (ge[Ye] + Oe) % 12 === P;
      if (Oe === 0) {
        pt += '<circle class="open' + (Nt ? " root-open" : "") + '" cx="' + Ue(Ye) + '" cy="18" r="4.5"/>';
        return;
      }
      B && Oe === B.fret && Ye >= B.from && Ye <= B.to && !Nt || (pt += '<circle class="' + (Nt ? "root" : "tone") + '" cx="' + Ue(Ye) + '" cy="' + tt(Oe) + '" r="6.5"/>');
    }), pt + "</svg>";
  }
  function we(P, G) {
    const B = new URLSearchParams(location.search), b = p.indexOf(B.get("toonikka")), de = B.get("asteikko");
    return {
      rootPC: b === -1 ? P : b,
      scaleId: Object.hasOwn(z, de) ? de : G
    };
  }
  function x(P, G, B) {
    return P + "?" + new URLSearchParams({ toonikka: p[G], asteikko: B });
  }
  function ie(P, G, B, {
    boxes: b = [],
    onlyBoxNotes: de = !1,
    automatic: X = !0,
    focusDegree: oe = "",
    grip: Z = null,
    barre: me = null,
    label: ge = p[P] + " " + G.name,
    notes: Ne = null,
    targets: Ae = !1,
    muteFret: Pe = null
  } = {}) {
    const tt = ze(B) + 2, Zt = X ? 680 : Math.ceil(tt * 0.64), pt = b.flatMap((Ie) => Ie.positions), Oe = {};
    G.base.forEach(([Ie, xe]) => Oe[(P + Ie) % 12] = { deg: xe, added: !1 }), G.add.forEach(([Ie, xe]) => Oe[(P + Ie) % 12] = { deg: xe, added: !0 });
    const Ye = k.map((Ie, xe) => !!Z && Z[xe] === null), Nt = !!Z && Pe !== null, Ut = D.filter((Ie, xe) => Ye[xe]).reverse(), Jt = ge + ". " + B + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Ut.length ? " Soittamatta jäävät kielet: " + Ut.join(", ") + "." : "");
    let De = '<svg viewBox="0 0 ' + tt + " " + Se + '" style="min-width:' + Zt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ae ? "group" : "img") + '" aria-label="' + Jt + '">';
    if (De += ve({
      count: B,
      cell: q,
      row: le,
      firstY: I,
      dimmed: Ye.map((Ie) => Ie && !Nt)
    }), b.forEach(({ number: Ie, positions: xe }) => {
      xe.forEach((ke) => {
        const nt = ke.partial ? "box-highlight box-partial" : "box-highlight";
        De += '<g class="' + nt + '" data-box="' + Ie + '" aria-hidden="true">';
        const ot = ke.strings.find((jt) => jt.length), qt = (ae(ot[0]) + ae(ot.at(-1))) / 2;
        De += '<text class="box-number" x="' + qt + '" y="' + (Se - 2) + '">' + Ie + "</text>", ke.strings.forEach((jt, Tn) => {
          if (!jt.length) return;
          const Vt = ae(jt[0]) - 16, Wt = ae(jt.at(-1)) - ae(jt[0]) + 32;
          De += '<rect class="box-band" x="' + Vt + '" y="' + (V(Tn) - 14) + '" width="' + Wt + '" height="28" rx="14"/>';
        }), De += "</g>";
      });
    }), k.forEach((Ie, xe) => {
      const ke = V(xe);
      Ye[xe] && !Nt ? De += '<text class="muted-mark" x="' + he + '" y="' + (ke + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[xe] && Pe === 0 || (De += '<line x1="' + ($ + 4) + '" y1="' + ke + '" x2="' + (M - 4) + '" y2="' + ke + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), De += '<text x="7" y="' + (ke + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + R[xe] + "</text>";
    }), Z && me && me.fret >= 1 && me.fret <= B) {
      const Ie = V(me.from), xe = V(me.to), ke = Math.min(Ie, xe) - 6, nt = Math.max(Ie, xe) + 6;
      De += '<rect class="barre-indicator" x="' + (ae(me.fret) - 7) + '" y="' + ke + '" width="14" height="' + (nt - ke) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ae && (De += '<g class="fret-targets">', k.forEach((Ie, xe) => {
      for (let ke = 0; ke <= B; ke++) {
        const nt = ke ? D[xe] + "-kieli, " + ke + ". nauha" : "vapaa " + D[xe] + "-kieli", ot = ke ? q : M;
        De += '<rect class="fret-target" role="button" tabindex="0" data-string="' + xe + '" data-fret="' + ke + '" data-midi="' + (Ie + ke) + '" aria-label="' + nt + '" x="' + (ae(ke) - ot / 2) + '" y="' + (V(xe) - le / 2) + '" width="' + ot + '" height="' + le + '" fill="transparent"/>';
      }
    }), De += "</g>"), (Ne ?? []).forEach(({ string: Ie, fret: xe, label: ke, kind: nt }) => {
      De += '<g class="octave-note octave-' + nt + '">', De += '<circle cx="' + ae(xe) + '" cy="' + V(Ie) + '" r="' + se + '"/>', De += '<text x="' + ae(xe) + '" y="' + (V(Ie) + 3.5) + '" font-size="' + (ke.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + ke + "</text>", De += "</g>";
    }), Z && (De += '<g class="grip-notes">'), (Ne ? [] : k).forEach((Ie, xe) => {
      for (let ke = 0; ke <= B; ke++) {
        const nt = (Ie + ke) % 12;
        if (!(nt in Oe) || Z && Z[xe] !== ke || de && !pt.some(({ strings: Wt }) => {
          const Wn = Wt[xe];
          return Wn.length > 0 && ke >= Wn[0] && ke <= Wn.at(-1);
        })) continue;
        const ot = Oe[nt], qt = ot.deg === "1", jt = ot.added ? "#f0a13c" : qt ? "#4b2fd6" : "#6d4aff", Tn = ot.added ? "#1a1430" : "#fff";
        ot.deg === oe && (De += '<circle class="focus-note" cx="' + ae(ke) + '" cy="' + V(xe) + '" r="14.5"/>');
        const Vt = Z ? ' data-string="' + (xe + 1) + '" data-fret="' + ke + '" data-degree="' + ot.deg + '"' : "";
        De += "<circle" + Vt + ' cx="' + ae(ke) + '" cy="' + V(xe) + '" r="' + se + '" fill="' + jt + '" stroke="' + (qt ? "#fff" : "#1a1430") + '" stroke-width="' + (qt ? 2.5 : 1) + '"/>', De += '<text x="' + ae(ke) + '" y="' + (V(xe) + 3.5) + '" font-size="' + (ot.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Tn + '" text-anchor="middle">' + ot.deg + "</text>";
      }
    }), Z && (De += "</g>"), Nt && Ye.forEach((Ie, xe) => {
      if (!Ie) return;
      const ke = ae(Pe), nt = V(xe);
      De += '<g class="muted-mark grip-mute" data-string="' + (xe + 1) + '" data-fret="' + Pe + '">', De += '<circle cx="' + ke + '" cy="' + nt + '" r="9" fill="' + (Pe === 0 ? "#2a2338" : "#231a12") + '"/>', De += '<text x="' + ke + '" y="' + (nt + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', De += "</g>";
    }), De += "</svg>", De;
  }
  return {
    neckStyle: Q,
    neckSurface: ve,
    STRING_NAMES: R,
    CHROM: p,
    OPEN_PITCHES: k,
    PENT_MAJ: N,
    SCALES: z,
    noteName: _e,
    scaleNotes: ce,
    scaleTriads: f,
    triadGrips: _,
    chordGrip: pe,
    renderChordDiagram: ye,
    selectionFromURL: we,
    selectionHref: x,
    renderBoard: ie,
    BOX_FRETS: y,
    supportsThreeNoteBoxes: Ce,
    syncBoxSystem: Re,
    fingeringBoxes: A,
    boxOptions: O,
    revealPositions: W
  };
})();
globalThis.MusicMapFretboard = hd;
function ns(p) {
  return 440 * Math.pow(2, (p - 69) / 12);
}
const un = globalThis.MusicMapFretboard, qr = (p) => (p % 12 + 12) % 12, md = (p) => un.CHROM[qr(p)], vd = (p, w, s) => un.noteName(qr(p), w, s);
function yd(p, w) {
  const s = Math.floor(p / 12) - 1;
  return w[0] === "B" && qr(p) < 2 ? s - 1 : w[0] === "C" && qr(p) > 9 ? s + 1 : s;
}
const br = ["ohut E", "B", "G", "D", "A", "paksu E"], lc = (p) => p === 0 ? "vapaa kieli" : `${p}. nauha`, ic = (p, w) => ({ string: p, fret: w, midi: un.OPEN_PITCHES[p] + w });
function gd(p, w, s) {
  return [...p].sort((k, g) => k - g).flatMap((k) => Array.from({ length: Math.max(0, s - w + 1) }, (g, y) => ic(k, w + y)));
}
const Xt = (p) => `${p.string}:${p.fret}`, ss = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
};
var rs, ba;
function kd() {
  if (ba) return rs;
  ba = 1;
  function p(w) {
    if (this.size = w | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = w << 1;
    for (var s = new Array(this.size * 2), k = 0; k < s.length; k += 2) {
      const D = Math.PI * k / this.size;
      s[k] = Math.cos(D), s[k + 1] = -Math.sin(D);
    }
    this.table = s;
    for (var g = 0, y = 1; this.size > y; y <<= 1)
      g++;
    this._width = g % 2 === 0 ? g - 1 : g, this._bitrev = new Array(1 << this._width);
    for (var S = 0; S < this._bitrev.length; S++) {
      this._bitrev[S] = 0;
      for (var E = 0; E < this._width; E += 2) {
        var R = this._width - E - 2;
        this._bitrev[S] |= (S >>> E & 3) << R;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return rs = p, p.prototype.fromComplexArray = function(s, k) {
    for (var g = k || new Array(s.length >>> 1), y = 0; y < s.length; y += 2)
      g[y >>> 1] = s[y];
    return g;
  }, p.prototype.createComplexArray = function() {
    const s = new Array(this._csize);
    for (var k = 0; k < s.length; k++)
      s[k] = 0;
    return s;
  }, p.prototype.toComplexArray = function(s, k) {
    for (var g = k || this.createComplexArray(), y = 0; y < g.length; y += 2)
      g[y] = s[y >>> 1], g[y + 1] = 0;
    return g;
  }, p.prototype.completeSpectrum = function(s) {
    for (var k = this._csize, g = k >>> 1, y = 2; y < g; y += 2)
      s[k - y] = s[y], s[k - y + 1] = -s[y + 1];
  }, p.prototype.transform = function(s, k) {
    if (s === k)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = k, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, p.prototype.realTransform = function(s, k) {
    if (s === k)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = k, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, p.prototype.inverseTransform = function(s, k) {
    if (s === k)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = k, this._inv = 1, this._transform4();
    for (var g = 0; g < s.length; g++)
      s[g] /= this.size;
    this._out = null, this._data = null;
  }, p.prototype._transform4 = function() {
    var s = this._out, k = this._csize, g = this._width, y = 1 << g, S = k / y << 1, E, R, D = this._bitrev;
    if (S === 4)
      for (E = 0, R = 0; E < k; E += S, R++) {
        const I = D[R];
        this._singleTransform2(E, I, y);
      }
    else
      for (E = 0, R = 0; E < k; E += S, R++) {
        const I = D[R];
        this._singleTransform4(E, I, y);
      }
    var F = this._inv ? -1 : 1, N = this.table;
    for (y >>= 2; y >= 2; y >>= 2) {
      S = k / y << 1;
      var z = S >>> 2;
      for (E = 0; E < k; E += S)
        for (var Q = E + z, $ = E, M = 0; $ < Q; $ += 2, M += y) {
          const I = $, q = I + z, le = q + z, se = le + z, he = s[I], Se = s[I + 1], ze = s[q], ae = s[q + 1], V = s[le], ee = s[le + 1], ve = s[se], _e = s[se + 1], ce = he, Ee = Se, Le = N[M], Be = F * N[M + 1], Ce = ze * Le - ae * Be, Re = ze * Be + ae * Le, A = N[2 * M], W = F * N[2 * M + 1], O = V * A - ee * W, f = V * W + ee * A, _ = N[3 * M], ue = F * N[3 * M + 1], te = ve * _ - _e * ue, pe = ve * ue + _e * _, ye = ce + O, we = Ee + f, x = ce - O, ie = Ee - f, P = Ce + te, G = Re + pe, B = F * (Ce - te), b = F * (Re - pe), de = ye + P, X = we + G, oe = ye - P, Z = we - G, me = x + b, ge = ie - B, Ne = x - b, Ae = ie + B;
          s[I] = de, s[I + 1] = X, s[q] = me, s[q + 1] = ge, s[le] = oe, s[le + 1] = Z, s[se] = Ne, s[se + 1] = Ae;
        }
    }
  }, p.prototype._singleTransform2 = function(s, k, g) {
    const y = this._out, S = this._data, E = S[k], R = S[k + 1], D = S[k + g], F = S[k + g + 1], N = E + D, z = R + F, Q = E - D, $ = R - F;
    y[s] = N, y[s + 1] = z, y[s + 2] = Q, y[s + 3] = $;
  }, p.prototype._singleTransform4 = function(s, k, g) {
    const y = this._out, S = this._data, E = this._inv ? -1 : 1, R = g * 2, D = g * 3, F = S[k], N = S[k + 1], z = S[k + g], Q = S[k + g + 1], $ = S[k + R], M = S[k + R + 1], I = S[k + D], q = S[k + D + 1], le = F + $, se = N + M, he = F - $, Se = N - M, ze = z + I, ae = Q + q, V = E * (z - I), ee = E * (Q - q), ve = le + ze, _e = se + ae, ce = he + ee, Ee = Se - V, Le = le - ze, Be = se - ae, Ce = he - ee, Re = Se + V;
    y[s] = ve, y[s + 1] = _e, y[s + 2] = ce, y[s + 3] = Ee, y[s + 4] = Le, y[s + 5] = Be, y[s + 6] = Ce, y[s + 7] = Re;
  }, p.prototype._realTransform4 = function() {
    var s = this._out, k = this._csize, g = this._width, y = 1 << g, S = k / y << 1, E, R, D = this._bitrev;
    if (S === 4)
      for (E = 0, R = 0; E < k; E += S, R++) {
        const ke = D[R];
        this._singleRealTransform2(E, ke >>> 1, y >>> 1);
      }
    else
      for (E = 0, R = 0; E < k; E += S, R++) {
        const ke = D[R];
        this._singleRealTransform4(E, ke >>> 1, y >>> 1);
      }
    var F = this._inv ? -1 : 1, N = this.table;
    for (y >>= 2; y >= 2; y >>= 2) {
      S = k / y << 1;
      var z = S >>> 1, Q = z >>> 1, $ = Q >>> 1;
      for (E = 0; E < k; E += S)
        for (var M = 0, I = 0; M <= $; M += 2, I += y) {
          var q = E + M, le = q + Q, se = le + Q, he = se + Q, Se = s[q], ze = s[q + 1], ae = s[le], V = s[le + 1], ee = s[se], ve = s[se + 1], _e = s[he], ce = s[he + 1], Ee = Se, Le = ze, Be = N[I], Ce = F * N[I + 1], Re = ae * Be - V * Ce, A = ae * Ce + V * Be, W = N[2 * I], O = F * N[2 * I + 1], f = ee * W - ve * O, _ = ee * O + ve * W, ue = N[3 * I], te = F * N[3 * I + 1], pe = _e * ue - ce * te, ye = _e * te + ce * ue, we = Ee + f, x = Le + _, ie = Ee - f, P = Le - _, G = Re + pe, B = A + ye, b = F * (Re - pe), de = F * (A - ye), X = we + G, oe = x + B, Z = ie + de, me = P - b;
          if (s[q] = X, s[q + 1] = oe, s[le] = Z, s[le + 1] = me, M === 0) {
            var ge = we - G, Ne = x - B;
            s[se] = ge, s[se + 1] = Ne;
            continue;
          }
          if (M !== $) {
            var Ae = ie, Pe = -P, Ue = we, tt = -x, Zt = -F * de, pt = -F * b, Oe = -F * B, Ye = -F * G, Nt = Ae + Zt, Ut = Pe + pt, Jt = Ue + Ye, De = tt - Oe, Ie = E + Q - M, xe = E + z - M;
            s[Ie] = Nt, s[Ie + 1] = Ut, s[xe] = Jt, s[xe + 1] = De;
          }
        }
    }
  }, p.prototype._singleRealTransform2 = function(s, k, g) {
    const y = this._out, S = this._data, E = S[k], R = S[k + g], D = E + R, F = E - R;
    y[s] = D, y[s + 1] = 0, y[s + 2] = F, y[s + 3] = 0;
  }, p.prototype._singleRealTransform4 = function(s, k, g) {
    const y = this._out, S = this._data, E = this._inv ? -1 : 1, R = g * 2, D = g * 3, F = S[k], N = S[k + g], z = S[k + R], Q = S[k + D], $ = F + z, M = F - z, I = N + Q, q = E * (N - Q), le = $ + I, se = M, he = -q, Se = $ - I, ze = M, ae = q;
    y[s] = le, y[s + 1] = 0, y[s + 2] = se, y[s + 3] = he, y[s + 4] = Se, y[s + 5] = 0, y[s + 6] = ze, y[s + 7] = ae;
  }, rs;
}
kd();
let dr;
function wd() {
  return (!dr || dr.state === "closed") && (dr = new AudioContext()), dr;
}
function xd() {
  const p = dr;
  dr = void 0, p?.close().catch(() => {
  });
}
async function ls(p) {
  const w = () => p.state === "running";
  if (w()) return;
  let s;
  try {
    await Promise.race([
      p.resume(),
      new Promise((k, g) => {
        s = setTimeout(() => g(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    s !== void 0 && clearTimeout(s);
  }
  if (!w()) throw new Error("reference-audio-not-running");
}
function Sd(p) {
  const w = p instanceof Error ? p.message : "";
  return w === "reference-audio-resume-timeout" || w === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : p instanceof Error && p.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Ed {
  constructor(w = wd) {
    this.provide = w;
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
  async play(w, s) {
    this.stop();
    const k = this.token, g = this.provide();
    if (await ls(g), k !== this.token) return !1;
    const y = g.createGain();
    y.connect(g.destination), this.master = y;
    const S = Array.from({ length: 12 }, (D, F) => 1 / (F + 1) ** 1.3), E = g.createPeriodicWave?.(new Float32Array([0, ...S.map(() => 0)]), new Float32Array([0, ...S]));
    return w.forEach((D, F) => {
      const N = g.createOscillator(), z = g.createGain(), Q = g.currentTime + 0.05 + F * 0.8;
      E ? N.setPeriodicWave(E) : N.type = "triangle", N.frequency.value = ns(D), z.gain.setValueAtTime(0, Q), z.gain.linearRampToValueAtTime(0.22, Q + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, Q + 0.7), N.connect(z), z.connect(y), N.start(Q), N.stop(Q + 0.72), s && this.noteTimers.push(setTimeout(() => {
        k === this.token && s(F);
      }, 50 + F * 800));
    }), !await new Promise((D) => {
      this.settle = D, this.timer = setTimeout(() => D(!0), w.length * 800 + 350);
    }) || k !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], y.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(w, s, k, g) {
    if (this.stop(), !w.length) return !1;
    const y = this.token, S = this.provide();
    if (await ls(S), y !== this.token) return !1;
    const E = 60 / Math.max(40, Math.min(140, s)), R = S.createGain();
    R.connect(S.destination), this.master = R;
    const D = Array.from({ length: 12 }, ($, M) => 1 / (M + 1) ** 1.3), F = S.createPeriodicWave?.(
      new Float32Array([0, ...D.map(() => 0)]),
      new Float32Array([0, ...D])
    ), N = S.currentTime + 0.05;
    let z = 0;
    return w.forEach(($, M) => {
      if (!Number.isFinite($.beat) || $.beat < 0 || !Number.isFinite($.duration) || $.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const I = N + $.beat * E, q = $.duration * E, le = I + Math.max(0.08, q * 0.94), se = S.createOscillator(), he = S.createGain();
      F ? se.setPeriodicWave(F) : se.type = "triangle", se.frequency.value = ns($.midi), he.gain.setValueAtTime(0, I), he.gain.linearRampToValueAtTime(0.22, I + 0.012), he.gain.exponentialRampToValueAtTime(1e-3, le - 0.01), se.connect(he), he.connect(R), se.start(I), se.stop(le), k && this.noteTimers.push(setTimeout(() => {
        y === this.token && k(M);
      }, 50 + $.beat * E * 1e3));
      const Se = w[M + 1]?.beat ?? 1 / 0;
      g && Se > $.beat + $.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        y === this.token && g();
      }, 50 + $.beat * E * 1e3 + q * 1e3)), z = Math.max(z, $.beat + $.duration);
    }), !await new Promise(($) => {
      this.settle = $, this.timer = setTimeout(() => $(!0), 50 + z * E * 1e3 + 150);
    }) || y !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], R.disconnect(), this.master = void 0, !0);
  }
  /**
   * Yhtenäinen asteikkolooppi. Sävelet ajastetaan AudioContextin kellolla etukäteen,
   * ei toistokierroksen päättymistä odottavalla JavaScript-silmukalla.
   * onNote kertoo saman audiokellon mukaisen sävelindeksin otelautaa varten.
   * Toisto päättyy vain stop()-kutsuun (tai audioalustan virheeseen).
   */
  /** Muuta käynnissä olevan asteikkoloopin tempoa ilman äänivirran katkaisua. */
  setLoopTempo(w) {
    this.adjustLoopTempo?.(w);
  }
  async loop(w, s, k = 75) {
    if (this.stop(), !w.length) return !1;
    const g = this.token, y = this.provide();
    if (await ls(y), g !== this.token) return !1;
    const S = y.createGain();
    S.connect(y.destination), this.master = S;
    const E = Array.from({ length: 12 }, (M, I) => 1 / (I + 1) ** 1.3), R = y.createPeriodicWave?.(new Float32Array([0, ...E.map(() => 0)]), new Float32Array([0, ...E]));
    let D = 60 / Math.max(40, Math.min(140, k));
    this.adjustLoopTempo = (M) => {
      g === this.token && Number.isFinite(M) && (D = 60 / Math.max(40, Math.min(140, M)));
    };
    const F = 1.6;
    let N = y.currentTime + 0.05, z = 0;
    const Q = [], $ = () => {
      if (g === this.token) {
        if (N < y.currentTime - 0.02) {
          const M = Math.ceil((y.currentTime - N) / D);
          N += M * D, z = (z + M) % w.length, Q.length = 0;
        }
        for (; N < y.currentTime + F; ) {
          const M = w[z], I = z, q = N, le = y.createOscillator(), se = y.createGain();
          R ? le.setPeriodicWave(R) : le.type = "triangle", le.frequency.value = ns(M), se.gain.setValueAtTime(0, q), se.gain.linearRampToValueAtTime(0.22, q + 0.012), se.gain.exponentialRampToValueAtTime(1e-3, q + D * 0.975), le.connect(se), se.connect(S), le.start(q), le.stop(q + D * 0.985), Q.push({ at: q, index: I }), N += D, z = (z + 1) % w.length;
        }
        for (; Q.length && Q[0].at <= y.currentTime + 0.01; ) {
          const M = Q.shift();
          s?.(M.index);
        }
      }
    };
    return $(), this.loopTick = setInterval($, 25), new Promise((M) => {
      this.settle = M;
    });
  }
}
const _d = 4e3, ec = 12, Cd = 1500;
function Nd(p, w) {
  const s = p.left + p.stickyLeft, k = p.right;
  let g = 0;
  if (w.left < s ? g = w.left - s - ec : w.right > k && (g = w.right - k + ec), g === 0) return null;
  const y = Math.max(0, Math.min(p.maxScroll, p.scrollLeft + g));
  return Math.abs(y - p.scrollLeft) < 1 ? null : y;
}
function jd(p, w) {
  return w.right <= p.left + p.stickyLeft || w.left >= p.right;
}
function oc(p, w, s, { stickySelector: k, enabled: g = !0, playback: y } = {}) {
  const S = Te.useRef(0), E = Te.useRef(!1), R = Te.useRef(""), D = Te.useRef(0), F = Te.useRef(y);
  Te.useEffect(() => {
    const N = p.current;
    if (!N || !g) return;
    const z = () => {
      S.current = Date.now() + _d;
    }, Q = () => {
      E.current = !0, z();
    }, $ = () => {
      E.current && (E.current = !1, z());
    }, M = (I) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(I.key) && z();
    };
    return N.addEventListener("pointerdown", Q, { passive: !0 }), N.addEventListener("touchstart", Q, { passive: !0 }), N.addEventListener("wheel", z, { passive: !0 }), N.addEventListener("keydown", M), window.addEventListener("pointerup", $, { passive: !0 }), window.addEventListener("pointercancel", $, { passive: !0 }), window.addEventListener("touchend", $, { passive: !0 }), window.addEventListener("touchcancel", $, { passive: !0 }), () => {
      N.removeEventListener("pointerdown", Q), N.removeEventListener("touchstart", Q), N.removeEventListener("wheel", z), N.removeEventListener("keydown", M), window.removeEventListener("pointerup", $), window.removeEventListener("pointercancel", $), window.removeEventListener("touchend", $), window.removeEventListener("touchcancel", $);
    };
  }, [p, g]), Te.useLayoutEffect(() => {
    const N = y !== void 0 && !!y && y !== F.current;
    F.current = y, N && !E.current && (S.current = 0);
  }, [y]), Te.useLayoutEffect(() => {
    y === void 0 && R.current === "" && s !== "" && Date.now() - D.current > Cd && !E.current && (S.current = 0), R.current !== "" && s === "" && (D.current = Date.now()), R.current = s;
    const N = p.current;
    if (!N || !g || !s || E.current || Date.now() < S.current) return;
    const z = N.querySelector(w);
    if (!z || k && z.closest(k)) return;
    const Q = N.getBoundingClientRect(), $ = z.getBoundingClientRect(), M = k ? N.querySelector(k) : null, I = M && getComputedStyle(M).position === "sticky" ? M.getBoundingClientRect().width : 0, q = {
      left: Q.left,
      right: Q.left + N.clientWidth,
      scrollLeft: N.scrollLeft,
      maxScroll: N.scrollWidth - N.clientWidth,
      stickyLeft: I
    }, le = Nd(q, $);
    if (le === null) return;
    const he = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || jd(q, $);
    typeof N.scrollTo == "function" ? N.scrollTo({ left: le, behavior: he ? "auto" : "smooth" }) : N.scrollLeft = le;
  }, [p, w, s, k, g, y]);
}
const Td = new Set(un.neckStyle.markers), Rd = un.STRING_NAMES;
function tc({ string: p }) {
  return /* @__PURE__ */ d.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ d.jsxs("span", { children: [
      p + 1,
      " · ",
      /* @__PURE__ */ d.jsx("strong", { children: Rd[p] })
    ] }),
    p === 0 ? /* @__PURE__ */ d.jsx("small", { children: "ohuin" }) : p === 5 ? /* @__PURE__ */ d.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Pd = (p) => ({ "--string-thickness": 1.25 + p * 0.45 + "px" }), Ld = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function zd({ min: p, max: w }) {
  return /* @__PURE__ */ d.jsx("thead", { children: /* @__PURE__ */ d.jsxs("tr", { children: [
    /* @__PURE__ */ d.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: w - p + 1 }, (s, k) => {
      const g = p + k;
      return /* @__PURE__ */ d.jsxs("th", { scope: "col", className: g === 0 ? "open-fret" : "", children: [
        g,
        g > 0 && g % 12 === 0 ? /* @__PURE__ */ d.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Td.has(g) ? /* @__PURE__ */ d.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, g);
    })
  ] }) });
}
function Md({ area: p, marks: w = [], mutedStrings: s = [], disabled: k = !1, onAnswer: g, caption: y = "Otelauta", follow: S = "hints", playback: E }) {
  const { strings: R, min: D, max: F } = p, N = Math.max(1, D), z = Math.max(0, F - N + 1), Q = Te.useMemo(() => {
    if (!z) return "";
    const V = 46, ee = un.neckStyle.rail + (N - 1) * V, ve = un.neckSurface({ count: F, cell: V, row: V, firstY: V / 2 }), _e = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ee} 0 ${z * V} ${6 * V}" preserveAspectRatio="none">${ve}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(_e)}")`;
  }, [N, z, F]), $ = { "--cols": z, "--neck-surface": Q }, [M, I] = Te.useState({ string: Math.min(...R), fret: D }), q = Te.useRef(null), le = new Map(w.map((V) => [Xt(V), V])), se = w.map((V) => `${Xt(V)}${V.kind}`).join(",");
  Te.useEffect(() => {
    if (S !== "hints") return;
    const V = q.current, ee = V?.querySelector(".target, .anchor");
    V && ee && !ee.matches("th.open-fret") && (V.scrollLeft += ee.getBoundingClientRect().left - V.getBoundingClientRect().left - V.clientWidth / 2 + ee.clientWidth / 2);
  }, [se, S]), Te.useEffect(() => {
    S === "playing" && q.current && (q.current.scrollLeft = 0);
  }, [S, D, F]);
  const he = w.find((V) => V.kind === "playing");
  oc(q, ".playing", he ? Xt(he) : "", { stickySelector: "tbody th", enabled: S === "playing", playback: E });
  const [Se, ze] = Te.useState({ left: !1, right: !1 });
  Te.useEffect(() => {
    const V = q.current;
    if (!V) return;
    const ee = () => {
      const _e = V.scrollLeft > 2, ce = V.scrollLeft + V.clientWidth < V.scrollWidth - 2;
      ze((Ee) => Ee.left === _e && Ee.right === ce ? Ee : { left: _e, right: ce });
    };
    ee(), V.addEventListener("scroll", ee, { passive: !0 });
    const ve = typeof ResizeObserver > "u" ? null : new ResizeObserver(ee);
    return ve?.observe(V), () => {
      V.removeEventListener("scroll", ee), ve?.disconnect();
    };
  }, [se, D, F]);
  const ae = R.includes(M.string) && M.fret >= D && M.fret <= F ? M : { string: Math.min(...R), fret: D };
  return /* @__PURE__ */ d.jsxs("div", { className: "fret-wrap" + (Se.left ? " more-left" : "") + (Se.right ? " more-right" : ""), children: [
    (Se.left || Se.right) && /* @__PURE__ */ d.jsxs("p", { className: "fret-scroll-hint", children: [
      Se.left && /* @__PURE__ */ d.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      Se.left && Se.right ? "molemmilla puolilla" : Se.right ? "oikealla" : "vasemmalla",
      Se.right && /* @__PURE__ */ d.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ d.jsx("div", { ref: q, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ d.jsxs("table", { className: "practice-board note-board", style: $, children: [
      /* @__PURE__ */ d.jsxs("caption", { children: [
        y,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ d.jsx(zd, { min: N, max: F }),
      /* @__PURE__ */ d.jsx("tbody", { children: un.OPEN_PITCHES.map((V, ee) => /* @__PURE__ */ d.jsxs("tr", { className: R.includes(ee) ? "" : "unused", style: Pd(ee), children: [
        D > 0 && /* @__PURE__ */ d.jsxs("th", { scope: "row", "aria-label": `${ee + 1}. kieli: ${br[ee]}${s.includes(ee) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ d.jsx(tc, { string: ee }),
          s.includes(ee) && /* @__PURE__ */ d.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        gd([ee], D, F).map((ve) => {
          const _e = le.get(Xt(ve)), ce = `${br[ee]}-kieli, ${lc(ve.fret)}`, Ee = ve.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ d.jsx(Ee, { scope: ve.fret === 0 ? "row" : void 0, className: `${ve.fret === 0 ? "open-fret " : ""}${_e ? _e.kind === "answer" ? "target" : _e.kind : ""}`, children: /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              "data-string": ee,
              "data-fret": ve.fret,
              tabIndex: ae.string === ee && ae.fret === ve.fret ? 0 : -1,
              onFocus: () => I(ve),
              onKeyDown: (Le) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(Le.key)) return;
                Le.preventDefault();
                const Be = [...R].sort((W, O) => W - O), Ce = Be.indexOf(ee), Re = Le.key === "ArrowUp" ? Be[Math.max(0, Ce - 1)] : Le.key === "ArrowDown" ? Be[Math.min(Be.length - 1, Ce + 1)] : ee, A = Le.key === "Home" ? D : Le.key === "End" ? F : Math.max(D, Math.min(F, ve.fret + (Le.key === "ArrowRight" ? 1 : Le.key === "ArrowLeft" ? -1 : 0)));
                Le.currentTarget.closest("table")?.querySelector(`button[data-string="${Re}"][data-fret="${A}"]`)?.focus();
              },
              disabled: k || !R.includes(ee),
              "aria-label": ce + (_e ? `, ${Ld[_e.kind]}${_e.label ? " " + _e.label : ""}` : ""),
              onClick: () => g?.(ve),
              children: [
                ve.fret === 0 && /* @__PURE__ */ d.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ d.jsx(tc, { string: ee }),
                  s.includes(ee) && " ×"
                ] }),
                _e ? /* @__PURE__ */ d.jsx("span", { className: "dot", children: _e.label || "●" }) : null
              ]
            }
          ) }, ve.fret);
        })
      ] }, ee)) })
    ] }) })
  ] });
}
const Ad = [1, 2, 3, 4], ui = {
  1: "perussävel",
  3: "terssi",
  5: "kvintti",
  "♭7": "pieni septimi"
};
function hr(p, w) {
  const { rootPc: s, type: k } = p.chord, g = p.steps.map((S, E) => {
    const R = ic(S.string, S.fret), D = qr(R.midi - s), F = ss[k].tones.find(([z]) => z === D);
    if (!F) throw new Error(`Reitti ${p.id}: paikka ${Xt(S)} ei kuulu sointuun.`);
    const N = vd(s, D, F[1]);
    return { position: R, index: E, degree: F[1], name: N, octave: yd(R.midi, N) };
  });
  return (w === "up" ? g : [...g].reverse()).map((S, E) => ({ ...S, finger: p.fingering[w][E], beat: E, duration: 1 }));
}
const Fd = (p) => p.map(({ position: w, beat: s, duration: k }) => ({ midi: w.midi, beat: s, duration: k })), di = (p) => p <= 2;
function Od(p, w, s) {
  return w === 4 ? [] : p.filter((k) => w < 3 || k.degree === "1").map((k) => ({
    ...k.position,
    label: w === 1 ? `${k.name}
${k.degree}` : k.degree,
    kind: di(w) && s !== null && p[s] === k ? "playing" : k.degree === "1" ? "anchor" : "shape"
  }));
}
const Dd = (p) => ({ strings: [0, 1, 2, 3, 4, 5], ...p.view, fixed: "box" });
function sc(p, w) {
  const s = hr(p, "up"), k = hr(w, "up");
  return s.flatMap((g, y) => Xt(g.position) === Xt(k[y].position) ? [] : [{ index: y, from: g, to: k[y] }]);
}
const ai = 9, ci = (p) => p.split(" ").map((w) => ({
  string: "eBGDAE".indexOf(w[0]),
  fret: Number(w.slice(1))
})), uc = [
  {
    id: "R0",
    version: 1,
    name: "Duuri",
    blurb: "Lyhyempi aloitus, neljä säveltä",
    chord: { rootPc: ai, type: "maj" },
    steps: ci("E5 A4 A7 D7"),
    fingering: { up: [2, 1, 4, 4], down: [4, 4, 1, 2] },
    view: { min: 4, max: 8 },
    tips: {
      up: "Anna edellisen sävelen vaimentua, kun siirryt seuraavaan.",
      down: "Anna edellisen sävelen vaimentua, kun siirryt seuraavaan."
    },
    fingeringTried: []
  },
  {
    id: "R1",
    version: 1,
    name: "Reitti A",
    blurb: "Kaksi oktaavia kaulan keskeltä",
    chord: { rootPc: ai, type: "dom7" },
    steps: ci("E5 A4 A7 D5 D7 G6 B5 B8 e5"),
    fingering: { up: [2, 1, 3, 1, 3, 2, 1, 4, 1], down: [1, 4, 1, 2, 3, 1, 4, 1, 2] },
    view: { min: 4, max: 8 },
    tips: {
      up: "Etusormi aloittaa 4. nauhan tasalta. Siirrä käsi yhtä nauhaa ylemmäs, kun tulet D-kielelle.",
      down: "Laskun sormitusta ei ole vielä kokeiltu. Käytä omaasi, jos se tuntuu luontevammalta."
    },
    fingeringTried: ["up"]
  },
  {
    id: "R2",
    version: 1,
    name: "Reitti B",
    blurb: "Sama sävelkulku matalammalta",
    chord: { rootPc: ai, type: "dom7" },
    steps: ci("E5 A4 D2 D5 G2 B2 B5 e3 e5"),
    fingering: { up: [4, 3, 1, 4, 1, 1, 4, 2, 4], down: [4, 2, 4, 1, 1, 4, 1, 3, 4] },
    view: { min: 0, max: 5 },
    tips: {
      up: "Reitti alkaa pikkusormella. G- ja B-kielen 2. nauha tulevat peräkkäin: kokeile, rullaatko etusormea vai käytätkö kahta sormea.",
      down: "B- ja G-kielen 2. nauha tulevat peräkkäin: kokeile, rullaatko etusormea vai käytätkö kahta sormea."
    },
    fingeringTried: []
  },
  {
    id: "R2a",
    version: 1,
    name: "Reitti B2",
    blurb: "Reitti B, yksi sävel toisesta paikasta",
    chord: { rootPc: ai, type: "dom7" },
    steps: ci("A0 A4 D2 D5 G2 B2 B5 e3 e5"),
    fingering: { up: [0, 3, 1, 4, 1, 1, 4, 2, 4], down: [4, 2, 4, 1, 1, 4, 1, 3, 0] },
    view: { min: 0, max: 5 },
    tips: {
      up: "Vapaa A-kieli vaimenee, kun painat samalta kieleltä 4. nauhan. Tarkista, ettei mikään muu kieli jää soimaan päälle.",
      down: "Viimeinen sävel on vapaa A-kieli: nosta sormi 4. nauhalta niin, ettei kieli ehdi soida tahattomasti."
    },
    fingeringTried: [],
    variantOf: { id: "R2", kind: "one-note" }
  }
], pr = (p) => uc.find((w) => w.id === p);
function Id({ steps: p, active: w, playing: s, changed: k, label: g }) {
  const y = Te.useRef(null);
  return oc(y, ".arp-tab-playing", w === null ? "" : String(w), { stickySelector: "tbody th", playback: s }), /* @__PURE__ */ d.jsx("div", { ref: y, className: "arp-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Tabulatuuri", children: /* @__PURE__ */ d.jsxs("table", { className: "arp-tab", "aria-label": g, children: [
    /* @__PURE__ */ d.jsx("thead", { children: /* @__PURE__ */ d.jsxs("tr", { children: [
      /* @__PURE__ */ d.jsx("th", { scope: "col", children: "Kieli" }),
      p.map((S, E) => /* @__PURE__ */ d.jsxs("th", { scope: "col", children: [
        E + 1,
        S.index === k && /* @__PURE__ */ d.jsxs("span", { className: "arp-tab-changed", children: [
          /* @__PURE__ */ d.jsx("span", { "aria-hidden": "true", children: "⇄" }),
          /* @__PURE__ */ d.jsx("span", { className: "sr-only", children: " vaihtunut paikka" })
        ] })
      ] }, E))
    ] }) }),
    /* @__PURE__ */ d.jsx("tbody", { children: un.STRING_NAMES.map((S, E) => /* @__PURE__ */ d.jsxs("tr", { children: [
      /* @__PURE__ */ d.jsx("th", { scope: "row", "aria-label": br[E] + "-kieli", children: S }),
      p.map((R, D) => {
        const F = R.position.string === E;
        return /* @__PURE__ */ d.jsx("td", { className: F ? "arp-tab-note" + (D === w ? " arp-tab-playing" : "") : void 0, children: F ? /* @__PURE__ */ d.jsx("span", { children: R.position.fret }) : /* @__PURE__ */ d.jsx("span", { className: "arp-tab-empty", "aria-hidden": "true", children: "–" }) }, D);
      })
    ] }, E)) }),
    /* @__PURE__ */ d.jsx("tfoot", { children: /* @__PURE__ */ d.jsxs("tr", { children: [
      /* @__PURE__ */ d.jsx("th", { scope: "row", children: "sormi" }),
      p.map((S, E) => /* @__PURE__ */ d.jsx("td", { children: S.finger }, E))
    ] }) })
  ] }) });
}
const nc = { 1: "Kaikki", 2: "Asteet", 3: "Perus­sävelet", 4: "Pois" }, $d = {
  1: "Kaikki merkinnät näkyvissä.",
  2: "Vain asteet näkyvissä.",
  3: "Vain perussävelten paikat näkyvissä.",
  4: "Soita muistista."
}, fi = { up: "Ylös", down: "Alas" }, rc = {
  alone: "Soitin koko reitin katsomatta",
  peeked: "Katsoin välillä",
  notyet: "En vielä"
}, Bd = ["vapaa", "etusormi", "keskisormi", "nimetön", "pikkusormi"], Ud = [40, 50, 60, 75, 90], is = (p) => md(p.chord.rootPc) + (ss[p.chord.type].suffix || "-duuri"), Vn = ({ position: p }) => p.fret === 0 ? `vapaa ${br[p.string]}-kieli` : `${br[p.string]}-kieli, ${lc(p.fret)}`, Vd = pr("R1"), ac = pr("R2"), Wd = pr("R2a"), Hd = sc(ac, Wd);
function Qd() {
  const [p, w] = Te.useState("R1"), [s, k] = Te.useState("up"), [g, y] = Te.useState(1), [S, E] = Te.useState(null), [R, D] = Te.useState(60), [F, N] = Te.useState(!0), [z, Q] = Te.useState(null), [$, M] = Te.useState(null), [I, q] = Te.useState(""), [le, se] = Te.useState({}), [he, Se] = Te.useState(null), ze = Te.useRef(new Ed()), ae = Te.useRef(0), V = Te.useRef(null), ee = Te.useRef(null), ve = Te.useRef(null), _e = Te.useRef(null), ce = pr(p), Ee = Te.useMemo(() => hr(ce, s), [ce, s]), Le = g === 4 || S === 4, Be = `${p}:${s}`;
  function Ce() {
    ae.current++, ze.current.stop(), V.current = null, Q(null), M(null);
  }
  Te.useEffect(() => {
    const x = () => {
      document.hidden && Ce();
    }, ie = () => {
      Ce(), xd();
    };
    return document.addEventListener("visibilitychange", x), window.addEventListener("pagehide", ie), () => {
      document.removeEventListener("visibilitychange", x), window.removeEventListener("pagehide", ie), Ce();
    };
  }, []), Te.useLayoutEffect(() => {
    _e.current !== null && ve.current && window.scrollBy(0, ve.current.getBoundingClientRect().top - _e.current), _e.current = null;
  }, [g]);
  async function Re(x, ie) {
    if (V.current === x) {
      Ce();
      return;
    }
    Ce();
    const P = ae.current;
    V.current = x, Q(x), q("");
    try {
      await ze.current.playTimed(ie, R, (G) => {
        P === ae.current && x === "route" && di(g) && M(G);
      });
    } catch (G) {
      P === ae.current && q(Sd(G));
    } finally {
      P === ae.current && (V.current = null, Q(null), M(null));
    }
  }
  const A = (x) => Re("single", [{ midi: x.position.midi, beat: 0, duration: 2 }]);
  function W(x, ie = !1) {
    Ce(), q(""), Se(null), E(null), x.route && w(x.route), x.direction && k(x.direction), x.level && y(x.level), _e.current = !ie && x.level && x.level !== g ? ve.current?.getBoundingClientRect().top ?? null : null, ie && requestAnimationFrame(() => {
      ee.current?.focus({ preventScroll: !0 }), ee.current?.scrollIntoView({ block: "start" });
    });
  }
  function O() {
    if (Ce(), S) {
      y(S), E(null);
      return;
    }
    E(g), y(1);
  }
  function f(x) {
    Ce(), Se(x), se((ie) => ({ ...ie, [Be]: x }));
  }
  function _(x) {
    const ie = s === "up" ? "down" : "up";
    if (x === "notyet") return { text: "Soita hetki asteiden kanssa ja kokeile sitten uudelleen ilman.", button: "Jatka tasolla 2", go: { level: 2 } };
    if (x === "peeked") return { text: "Kokeile kerran niin, että näet vain perussävelten paikat.", button: "Kokeile tasolla 3", go: { level: 3 } };
    if (le[`${p}:${ie}`] !== "alone")
      return { text: "Soita seuraavaksi sama reitti toiseen suuntaan. Nousu ja lasku ovat kaksi eri asiaa.", button: `Soita ${fi[ie].toLowerCase()}`, go: { direction: ie, level: 4 } };
    const P = p === "R1" ? "R2" : p === "R2" ? "R2a" : "R1";
    return {
      text: "Kokeile samaa sointua toista reittiä. Palaa tähän 3–7 päivän päästä ja aloita suoraan tasolta 4.",
      button: `Avaa ${pr(P).name}`,
      go: { route: P, direction: "up", level: 1 }
    };
  }
  const ue = Ee[0], te = ce.variantOf && di(g) ? sc(pr(ce.variantOf.id), ce)[0] : void 0, pe = $ === null ? null : Ee[$], ye = ss[ce.chord.type].tones.map(([x, ie]) => ({ degree: ie, name: hr(ce, "up").find((P) => P.degree === ie && (P.position.midi - ce.chord.rootPc) % 12 === x).name })), we = he && _(he);
  return /* @__PURE__ */ d.jsxs("div", { className: "arp arp-level-" + g, children: [
    g < 4 && /* @__PURE__ */ d.jsxs("div", { className: "arp-intro", children: [
      /* @__PURE__ */ d.jsx("p", { children: "Soita A7-soinnun sävelet kahta reittiä, lopulta ilman merkintöjä, ja opi, mikä tehtävä kullakin sävelellä on." }),
      /* @__PURE__ */ d.jsxs("details", { className: "arp-how", children: [
        /* @__PURE__ */ d.jsx("summary", { children: "Näin harjoittelet" }),
        /* @__PURE__ */ d.jsxs("ol", { children: [
          /* @__PURE__ */ d.jsx("li", { children: "Soita ensin avoin A7 (x02020) ja sitten sen kielet yksi kerrallaan. Arpeggio on sama sointu sävel kerrallaan." }),
          /* @__PURE__ */ d.jsx("li", { children: "Kuuntele malli ja soita reitti kitaralla, nousu ja lasku erikseen." }),
          /* @__PURE__ */ d.jsx("li", { children: "Vähennä merkintöjä, kun haluat. Voit aina palata takaisin, eikä mitään tasoa tarvitse suorittaa." }),
          /* @__PURE__ */ d.jsx("li", { children: "Soita toista reittiä ja vertaa: mikä on samaa, mikä eri?" }),
          /* @__PURE__ */ d.jsx("li", { children: "Palaa 3–7 päivän päästä ja kokeile heti tasolla 4." })
        ] }),
        /* @__PURE__ */ d.jsxs("p", { children: [
          "Vakiovire. Nauhanumero kertoo paikan, ",
          /* @__PURE__ */ d.jsx("strong", { children: "aste" }),
          " sävelen tehtävän soinnussa. Sovellus ei kuuntele soittoasi eikä tallenna mitään."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ d.jsxs("section", { className: "session-panel arp-panel", "aria-labelledby": "arp-title", children: [
      g < 4 && /* @__PURE__ */ d.jsx("div", { className: "arp-group", role: "group", "aria-label": "Reitti", children: uc.map((x) => /* @__PURE__ */ d.jsx("button", { type: "button", className: "arp-route", "aria-pressed": x.id === p, onClick: () => W({ route: x.id, ...S && { level: S } }), children: x.id === "R0" ? x.name : /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx("span", { className: "arp-route-word", children: "Reitti " }),
        x.name.replace("Reitti ", "")
      ] }) }, x.id)) }),
      g < 4 && /* @__PURE__ */ d.jsx("p", { className: "arp-blurb", children: ce.blurb }),
      /* @__PURE__ */ d.jsx("div", { ref: ve, className: "arp-group arp-levels", role: "group", "aria-label": "Merkinnät", children: Ad.map((x) => /* @__PURE__ */ d.jsxs("button", { type: "button", "aria-pressed": x === g, onClick: () => W({ level: x }), children: [
        /* @__PURE__ */ d.jsxs("span", { className: "sr-only", children: [
          "Taso ",
          x,
          ": "
        ] }),
        /* @__PURE__ */ d.jsx("strong", { "aria-hidden": "true", children: x }),
        /* @__PURE__ */ d.jsx("span", { className: "arp-level-name", children: nc[x] })
      ] }, x)) }),
      /* @__PURE__ */ d.jsx("p", { className: "arp-level-help", role: "status", children: S ? "Tarkistat reittiä. Kaikki merkinnät näkyvissä." : $d[g] }),
      /* @__PURE__ */ d.jsxs("div", { className: "arp-head", children: [
        /* @__PURE__ */ d.jsxs("h2", { id: "arp-title", ref: ee, tabIndex: -1, children: [
          is(ce),
          p !== "R0" && ` · ${ce.name}`
        ] }),
        /* @__PURE__ */ d.jsx("div", { className: "arp-group arp-directions", role: "group", "aria-label": "Suunta", children: ["up", "down"].map((x) => /* @__PURE__ */ d.jsxs("button", { type: "button", "aria-pressed": x === s, onClick: () => W({ direction: x, ...S && { level: S } }), children: [
          fi[x],
          " ",
          /* @__PURE__ */ d.jsx("span", { "aria-hidden": "true", children: x === "up" ? "↑" : "↓" })
        ] }, x)) })
      ] }),
      g === 4 && /* @__PURE__ */ d.jsxs("p", { className: "arp-task", children: [
        "Soita ",
        p === "R0" ? "A-duuri" : ce.name.replace("Reitti", "reitti"),
        " ",
        fi[s].toLowerCase(),
        "."
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "arp-controls", children: [
        g < 4 && /* @__PURE__ */ d.jsx("button", { type: "button", className: "arp-play" + (z === "route" ? "" : " primary"), onClick: () => {
          Re("route", Fd(Ee));
        }, children: z === "route" ? "■ Pysäytä" : "▶︎ Kuuntele malli" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", className: "arp-first", onClick: () => {
          A(ue);
        }, children: z === "single" ? "■ Pysäytä" : "♪ Kuule alkusävel" })
      ] }),
      I && /* @__PURE__ */ d.jsx("p", { role: "alert", className: "error", children: I }),
      di(g) && /* @__PURE__ */ d.jsx("p", { className: "arp-now", children: pe ? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        "Nyt soi ",
        $ + 1,
        "/",
        Ee.length,
        ": ",
        /* @__PURE__ */ d.jsxs("strong", { children: [
          g === 1 && `${pe.name} · `,
          pe.degree
        ] }),
        " ",
        ui[pe.degree]
      ] }) : `${Ee.length} säveltä. Soita tasaisesti omassa tempossasi.` }),
      g === 3 && /* @__PURE__ */ d.jsx("p", { className: "arp-now", children: z === "route" ? "Malli soi. Seuraa korvalla." : `${Ee.length} säveltä. Soita tasaisesti omassa tempossasi.` }),
      g < 4 && /* @__PURE__ */ d.jsx("div", { className: "arp-board", "data-changed": te ? Xt(te.to.position) : void 0, children: /* @__PURE__ */ d.jsx(
        Md,
        {
          area: Dd(ce),
          marks: Od(Ee, g, $),
          disabled: !0,
          follow: "playing",
          playback: z === "route",
          caption: is(ce) + (p === "R0" ? "" : ", " + ce.name)
        }
      ) }),
      /* @__PURE__ */ d.jsx("div", { className: "arp-check-row", children: (g > 1 || S) && /* @__PURE__ */ d.jsx("button", { type: "button", className: "arp-check", onClick: O, children: S ? `↩︎ Takaisin tasolle ${S}` : "Näytä ja tarkista" }) }),
      te && /* @__PURE__ */ d.jsxs("p", { className: "arp-changed-note", children: [
        /* @__PURE__ */ d.jsx("span", { "aria-hidden": "true", children: "⇄ " }),
        "Vaihtunut paikka reittiin B verrattuna: ",
        Vn(te.from),
        " → ",
        Vn(te.to),
        ". Sävelkorkeus on sama."
      ] }),
      g === 1 && /* @__PURE__ */ d.jsx("ul", { className: "arp-tones", "aria-label": "Soinnun sävelet", children: ye.map(({ degree: x, name: ie }) => /* @__PURE__ */ d.jsxs("li", { children: [
        /* @__PURE__ */ d.jsx("strong", { children: x }),
        " ",
        ie,
        " ",
        /* @__PURE__ */ d.jsx("span", { children: ui[x] })
      ] }, x)) }),
      g === 2 && /* @__PURE__ */ d.jsx("ul", { className: "arp-tones", "aria-label": "Asteet", children: ye.map(({ degree: x }) => /* @__PURE__ */ d.jsxs("li", { children: [
        /* @__PURE__ */ d.jsx("strong", { children: x }),
        " ",
        /* @__PURE__ */ d.jsx("span", { children: ui[x] })
      ] }, x)) }),
      g < 4 && /* @__PURE__ */ d.jsxs("label", { className: "arp-tempo", children: [
        "Tempo ",
        /* @__PURE__ */ d.jsx("select", { value: R, onChange: (x) => {
          Ce(), D(Number(x.target.value));
        }, children: Ud.map((x) => /* @__PURE__ */ d.jsxs("option", { value: x, children: [
          x,
          " BPM"
        ] }, x)) })
      ] }),
      g < 4 && /* @__PURE__ */ d.jsx("p", { className: "arp-safety", children: "Lopeta heti, jos käteen, ranteeseen tai sormiin sattuu. Älä pakota venytystä." }),
      g === 1 && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx("button", { type: "button", className: "arp-tab-toggle", "aria-expanded": F, onClick: () => N((x) => !x), children: F ? "Piilota tabulatuuri" : "Näytä tabulatuuri" }),
        F && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          /* @__PURE__ */ d.jsx(
            Id,
            {
              steps: Ee,
              active: $,
              playing: z === "route",
              changed: te?.index ?? null,
              label: `${is(ce)}, ${ce.name}, ${fi[s].toLowerCase()}`
            }
          ),
          /* @__PURE__ */ d.jsxs("p", { className: "tools-note", children: [
            "Sormitus on ehdotus",
            ce.fingeringTried.includes(s) ? ", jota on kokeiltu kitaralla" : ", jota ei ole vielä tarkistettu kitaralla",
            ". 1 etusormi, 2 keskisormi, 3 nimetön, 4 pikkusormi, 0 vapaa kieli."
          ] })
        ] }),
        /* @__PURE__ */ d.jsx("p", { className: "arp-tip", children: ce.tips[s] }),
        /* @__PURE__ */ d.jsxs("details", { className: "arp-text", children: [
          /* @__PURE__ */ d.jsx("summary", { children: "Reitti tekstinä" }),
          /* @__PURE__ */ d.jsx("ol", { children: Ee.map((x) => /* @__PURE__ */ d.jsxs("li", { children: [
            x.name,
            x.octave,
            " · ",
            x.degree,
            " ",
            ui[x.degree],
            " · ",
            Vn(x),
            x.finger > 0 && ` · ${Bd[x.finger]}`
          ] }, x.index)) })
        ] })
      ] }),
      Le && /* @__PURE__ */ d.jsxs("div", { className: "arp-assess", children: [
        /* @__PURE__ */ d.jsx("h3", { id: "arp-assess-title", children: "Miten meni?" }),
        /* @__PURE__ */ d.jsx("div", { className: "arp-group", role: "group", "aria-labelledby": "arp-assess-title", children: Object.keys(rc).map((x) => /* @__PURE__ */ d.jsx("button", { type: "button", "aria-pressed": he === x, onClick: () => f(x), children: rc[x] }, x)) }),
        /* @__PURE__ */ d.jsx("div", { role: "status", children: we && /* @__PURE__ */ d.jsx("p", { className: "arp-next-text", children: we.text }) }),
        we && /* @__PURE__ */ d.jsx("button", { type: "button", className: "primary", onClick: () => W(we.go, !0), children: we.button }),
        /* @__PURE__ */ d.jsx("p", { className: "tools-note", children: "Oma arviosi. Sitä ei tallenneta, eikä sovellus kuuntele soittoasi." })
      ] }),
      !Le && !S && g < 4 && /* @__PURE__ */ d.jsx("div", { className: "arp-fade", children: /* @__PURE__ */ d.jsxs("button", { type: "button", onClick: () => W({ level: g + 1 }, !0), children: [
        "Kokeile vähemmillä merkinnöillä: ",
        nc[g + 1].replace("­", "").toLowerCase(),
        " →"
      ] }) })
    ] }),
    g === 1 && !S && /* @__PURE__ */ d.jsx(Kd, { onOpen: (x) => W({ route: x, direction: "up", level: 1 }, !0) }),
    g <= 2 && !S && /* @__PURE__ */ d.jsx(
      Gd,
      {
        playing: z === "single",
        onPlay: (x) => {
          A(x);
        },
        onOpen: (x) => W({ route: x, direction: "up" }, !0),
        current: p
      }
    ),
    g < 4 && /* @__PURE__ */ d.jsxs("details", { className: "arp-sound-help", children: [
      /* @__PURE__ */ d.jsx("summary", { children: "Eikö ääni kuulu?" }),
      /* @__PURE__ */ d.jsx("p", { children: "Tarkista äänenvoimakkuus ja puhelimen äänetön tila. Malliääni on tietokoneella tehty ja soi kaikilla reiteillä samalla tavalla: se kertoo sävelkorkeudet ja järjestyksen, ei kieltä tai sormitusta. Bluetooth-kuulokkeilla korostus voi näkyä hieman ennen ääntä." })
    ] })
  ] });
}
function Kd({ onOpen: p }) {
  const [w, s] = Te.useState(!1), k = hr(Vd, "up"), g = hr(ac, "up");
  return /* @__PURE__ */ d.jsxs("section", { className: "arp-extra", "aria-labelledby": "arp-compare-title", children: [
    /* @__PURE__ */ d.jsx("h2", { id: "arp-compare-title", children: "Vertaa reittejä A ja B" }),
    /* @__PURE__ */ d.jsx("p", { children: "Soita kumpikin reitti ylös. Mikä näissä kahdessa on samaa, mikä eri? Mieti vastaus ennen taulukkoa." }),
    /* @__PURE__ */ d.jsxs("div", { className: "arp-controls", children: [
      /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => p("R1"), children: "Avaa Reitti A" }),
      /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => p("R2"), children: "Avaa Reitti B" }),
      /* @__PURE__ */ d.jsx("button", { type: "button", "aria-expanded": w, onClick: () => s((y) => !y), children: w ? "Piilota vertailu" : "Näytä vertailu" })
    ] }),
    w && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsxs("table", { className: "arp-compare", children: [
        /* @__PURE__ */ d.jsx("caption", { children: "Samat yhdeksän sävelkorkeutta, eri paikat" }),
        /* @__PURE__ */ d.jsx("thead", { children: /* @__PURE__ */ d.jsxs("tr", { children: [
          /* @__PURE__ */ d.jsx("th", { scope: "col", children: "Sävel" }),
          /* @__PURE__ */ d.jsx("th", { scope: "col", children: "Aste" }),
          /* @__PURE__ */ d.jsx("th", { scope: "col", children: "Reitti A" }),
          /* @__PURE__ */ d.jsx("th", { scope: "col", children: "Reitti B" })
        ] }) }),
        /* @__PURE__ */ d.jsx("tbody", { children: k.map((y, S) => {
          const E = Xt(y.position) === Xt(g[S].position);
          return /* @__PURE__ */ d.jsxs("tr", { className: E ? "arp-same" : void 0, children: [
            /* @__PURE__ */ d.jsxs("th", { scope: "row", children: [
              y.name,
              y.octave
            ] }),
            /* @__PURE__ */ d.jsx("td", { children: y.degree }),
            /* @__PURE__ */ d.jsx("td", { children: Vn(y) }),
            /* @__PURE__ */ d.jsxs("td", { children: [
              Vn(g[S]),
              E && " (sama)"
            ] })
          ] }, S);
        }) })
      ] }),
      /* @__PURE__ */ d.jsx("p", { children: "Sävelet, järjestys ja asteet ovat samat. Paikat, sormitus ja tuntuma vaihtuvat. Reitti ei siis ole sointu, vaan yksi tapa soittaa sen sävelet." })
    ] })
  ] });
}
function Gd({ playing: p, onPlay: w, onOpen: s, current: k }) {
  const [g, y] = Te.useState(!1), [{ from: S, to: E }] = Hd;
  return /* @__PURE__ */ d.jsxs("section", { className: "arp-extra", "aria-labelledby": "arp-swap-title", children: [
    /* @__PURE__ */ d.jsx("h2", { id: "arp-swap-title", children: "Vaihda yksi sävel" }),
    /* @__PURE__ */ d.jsxs("p", { children: [
      "Soita reitti B ylös. Soita sitten muuten sama, mutta ota ",
      /* @__PURE__ */ d.jsx("strong", { children: "ensimmäinen sävel toisesta paikasta" }),
      " niin, että se kuulostaa samalta korkeudelta. Kokeile itse ennen kuin katsot."
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "arp-controls", children: [
      /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => w(S), children: p ? "■ Pysäytä" : "♪ Kuule etsittävä korkeus" }),
      /* @__PURE__ */ d.jsx("button", { type: "button", "aria-expanded": g, onClick: () => y((R) => !R), children: g ? "Piilota vaihto" : "Näytä vaihto" })
    ] }),
    g && /* @__PURE__ */ d.jsxs("div", { className: "arp-swap", children: [
      /* @__PURE__ */ d.jsxs("p", { children: [
        /* @__PURE__ */ d.jsxs("strong", { children: [
          Vn(S),
          " → ",
          Vn(E),
          "."
        ] }),
        " Sävelkorkeus ja aste (",
        S.degree,
        ") pysyvät samoina, ja muut kahdeksan paikkaa ovat ennallaan. Vain käden työ muuttuu."
      ] }),
      /* @__PURE__ */ d.jsxs("div", { className: "arp-controls", children: [
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => s("R2"), disabled: k === "R2", children: "Avaa Reitti B" }),
        /* @__PURE__ */ d.jsx("button", { type: "button", onClick: () => s("R2a"), disabled: k === "R2a", children: "Avaa Reitti B2" })
      ] }),
      /* @__PURE__ */ d.jsxs("p", { children: [
        "Jatka itse: vaihda reitissä A jokin sävel toiseen paikkaan, jossa sen korkeus pysyy samana. ",
        /* @__PURE__ */ d.jsx("a", { href: "otelautaopas-beta.html?toonikka=A&sointu=7&ote=all#soinnut", children: "Otelautaopas" }),
        " näyttää A7-soinnun sävelet koko kaulalla."
      ] })
    ] })
  ] });
}
pd.createRoot(document.getElementById("arpeggiot")).render(/* @__PURE__ */ d.jsx(Qd, {}));
