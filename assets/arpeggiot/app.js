var Jo = { exports: {} }, Zr = {}, qo = { exports: {} }, Ne = {};
var Xa;
function md() {
  if (Xa) return Ne;
  Xa = 1;
  var f = /* @__PURE__ */ Symbol.for("react.element"), k = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), g = /* @__PURE__ */ Symbol.for("react.strict_mode"), w = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), E = /* @__PURE__ */ Symbol.for("react.context"), S = /* @__PURE__ */ Symbol.for("react.forward_ref"), T = /* @__PURE__ */ Symbol.for("react.suspense"), C = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), x = Symbol.iterator;
  function z(p) {
    return p === null || typeof p != "object" ? null : (p = x && p[x] || p["@@iterator"], typeof p == "function" ? p : null);
  }
  var D = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, U = Object.assign, A = {};
  function I(p, _, ee) {
    this.props = p, this.context = _, this.refs = A, this.updater = ee || D;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(p, _) {
    if (typeof p != "object" && typeof p != "function" && p != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, p, _, "setState");
  }, I.prototype.forceUpdate = function(p) {
    this.updater.enqueueForceUpdate(this, p, "forceUpdate");
  };
  function q() {
  }
  q.prototype = I.prototype;
  function ne(p, _, ee) {
    this.props = p, this.context = _, this.refs = A, this.updater = ee || D;
  }
  var ie = ne.prototype = new q();
  ie.constructor = ne, U(ie, I.prototype), ie.isPureReactComponent = !0;
  var we = Array.isArray, Ee = Object.prototype.hasOwnProperty, Ae = { current: null }, fe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Q(p, _, ee) {
    var ce, ye = {}, ge = null, _e = null;
    if (_ != null) for (ce in _.ref !== void 0 && (_e = _.ref), _.key !== void 0 && (ge = "" + _.key), _) Ee.call(_, ce) && !fe.hasOwnProperty(ce) && (ye[ce] = _[ce]);
    var pe = arguments.length - 2;
    if (pe === 1) ye.children = ee;
    else if (1 < pe) {
      for (var Le = Array(pe), F = 0; F < pe; F++) Le[F] = arguments[F + 2];
      ye.children = Le;
    }
    if (p && p.defaultProps) for (ce in pe = p.defaultProps, pe) ye[ce] === void 0 && (ye[ce] = pe[ce]);
    return { $$typeof: f, type: p, key: ge, ref: _e, props: ye, _owner: Ae.current };
  }
  function oe(p, _) {
    return { $$typeof: f, type: p.type, key: _, ref: p.ref, props: p.props, _owner: p._owner };
  }
  function xe(p) {
    return typeof p == "object" && p !== null && p.$$typeof === f;
  }
  function Ce(p) {
    var _ = { "=": "=0", ":": "=2" };
    return "$" + p.replace(/[=:]/g, function(ee) {
      return _[ee];
    });
  }
  var Ie = /\/+/g;
  function Pe(p, _) {
    return typeof p == "object" && p !== null && p.key != null ? Ce("" + p.key) : _.toString(36);
  }
  function Te(p, _, ee, ce, ye) {
    var ge = typeof p;
    (ge === "undefined" || ge === "boolean") && (p = null);
    var _e = !1;
    if (p === null) _e = !0;
    else switch (ge) {
      case "string":
      case "number":
        _e = !0;
        break;
      case "object":
        switch (p.$$typeof) {
          case f:
          case k:
            _e = !0;
        }
    }
    if (_e) return _e = p, ye = ye(_e), p = ce === "" ? "." + Pe(_e, 0) : ce, we(ye) ? (ee = "", p != null && (ee = p.replace(Ie, "$&/") + "/"), Te(ye, _, ee, "", function(F) {
      return F;
    })) : ye != null && (xe(ye) && (ye = oe(ye, ee + (!ye.key || _e && _e.key === ye.key ? "" : ("" + ye.key).replace(Ie, "$&/") + "/") + p)), _.push(ye)), 1;
    if (_e = 0, ce = ce === "" ? "." : ce + ":", we(p)) for (var pe = 0; pe < p.length; pe++) {
      ge = p[pe];
      var Le = ce + Pe(ge, pe);
      _e += Te(ge, _, ee, Le, ye);
    }
    else if (Le = z(p), typeof Le == "function") for (p = Le.call(p), pe = 0; !(ge = p.next()).done; ) ge = ge.value, Le = ce + Pe(ge, pe++), _e += Te(ge, _, ee, Le, ye);
    else if (ge === "object") throw _ = String(p), Error("Objects are not valid as a React child (found: " + (_ === "[object Object]" ? "object with keys {" + Object.keys(p).join(", ") + "}" : _) + "). If you meant to render a collection of children, use an array instead.");
    return _e;
  }
  function Ue(p, _, ee) {
    if (p == null) return p;
    var ce = [], ye = 0;
    return Te(p, ce, "", "", function(ge) {
      return _.call(ee, ge, ye++);
    }), ce;
  }
  function De(p) {
    if (p._status === -1) {
      var _ = p._result;
      _ = _(), _.then(function(ee) {
        (p._status === 0 || p._status === -1) && (p._status = 1, p._result = ee);
      }, function(ee) {
        (p._status === 0 || p._status === -1) && (p._status = 2, p._result = ee);
      }), p._status === -1 && (p._status = 0, p._result = _);
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var ue = { current: null }, L = { transition: null }, W = { ReactCurrentDispatcher: ue, ReactCurrentBatchConfig: L, ReactCurrentOwner: Ae };
  function $() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ne.Children = { map: Ue, forEach: function(p, _, ee) {
    Ue(p, function() {
      _.apply(this, arguments);
    }, ee);
  }, count: function(p) {
    var _ = 0;
    return Ue(p, function() {
      _++;
    }), _;
  }, toArray: function(p) {
    return Ue(p, function(_) {
      return _;
    }) || [];
  }, only: function(p) {
    if (!xe(p)) throw Error("React.Children.only expected to receive a single React element child.");
    return p;
  } }, Ne.Component = I, Ne.Fragment = s, Ne.Profiler = w, Ne.PureComponent = ne, Ne.StrictMode = g, Ne.Suspense = T, Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W, Ne.act = $, Ne.cloneElement = function(p, _, ee) {
    if (p == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + p + ".");
    var ce = U({}, p.props), ye = p.key, ge = p.ref, _e = p._owner;
    if (_ != null) {
      if (_.ref !== void 0 && (ge = _.ref, _e = Ae.current), _.key !== void 0 && (ye = "" + _.key), p.type && p.type.defaultProps) var pe = p.type.defaultProps;
      for (Le in _) Ee.call(_, Le) && !fe.hasOwnProperty(Le) && (ce[Le] = _[Le] === void 0 && pe !== void 0 ? pe[Le] : _[Le]);
    }
    var Le = arguments.length - 2;
    if (Le === 1) ce.children = ee;
    else if (1 < Le) {
      pe = Array(Le);
      for (var F = 0; F < Le; F++) pe[F] = arguments[F + 2];
      ce.children = pe;
    }
    return { $$typeof: f, type: p.type, key: ye, ref: ge, props: ce, _owner: _e };
  }, Ne.createContext = function(p) {
    return p = { $$typeof: E, _currentValue: p, _currentValue2: p, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, p.Provider = { $$typeof: h, _context: p }, p.Consumer = p;
  }, Ne.createElement = Q, Ne.createFactory = function(p) {
    var _ = Q.bind(null, p);
    return _.type = p, _;
  }, Ne.createRef = function() {
    return { current: null };
  }, Ne.forwardRef = function(p) {
    return { $$typeof: S, render: p };
  }, Ne.isValidElement = xe, Ne.lazy = function(p) {
    return { $$typeof: j, _payload: { _status: -1, _result: p }, _init: De };
  }, Ne.memo = function(p, _) {
    return { $$typeof: C, type: p, compare: _ === void 0 ? null : _ };
  }, Ne.startTransition = function(p) {
    var _ = L.transition;
    L.transition = {};
    try {
      p();
    } finally {
      L.transition = _;
    }
  }, Ne.unstable_act = $, Ne.useCallback = function(p, _) {
    return ue.current.useCallback(p, _);
  }, Ne.useContext = function(p) {
    return ue.current.useContext(p);
  }, Ne.useDebugValue = function() {
  }, Ne.useDeferredValue = function(p) {
    return ue.current.useDeferredValue(p);
  }, Ne.useEffect = function(p, _) {
    return ue.current.useEffect(p, _);
  }, Ne.useId = function() {
    return ue.current.useId();
  }, Ne.useImperativeHandle = function(p, _, ee) {
    return ue.current.useImperativeHandle(p, _, ee);
  }, Ne.useInsertionEffect = function(p, _) {
    return ue.current.useInsertionEffect(p, _);
  }, Ne.useLayoutEffect = function(p, _) {
    return ue.current.useLayoutEffect(p, _);
  }, Ne.useMemo = function(p, _) {
    return ue.current.useMemo(p, _);
  }, Ne.useReducer = function(p, _, ee) {
    return ue.current.useReducer(p, _, ee);
  }, Ne.useRef = function(p) {
    return ue.current.useRef(p);
  }, Ne.useState = function(p) {
    return ue.current.useState(p);
  }, Ne.useSyncExternalStore = function(p, _, ee) {
    return ue.current.useSyncExternalStore(p, _, ee);
  }, Ne.useTransition = function() {
    return ue.current.useTransition();
  }, Ne.version = "18.3.1", Ne;
}
var Ya;
function fs() {
  return Ya || (Ya = 1, qo.exports = md()), qo.exports;
}
var Za;
function vd() {
  if (Za) return Zr;
  Za = 1;
  var f = fs(), k = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), g = Object.prototype.hasOwnProperty, w = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function E(S, T, C) {
    var j, x = {}, z = null, D = null;
    C !== void 0 && (z = "" + C), T.key !== void 0 && (z = "" + T.key), T.ref !== void 0 && (D = T.ref);
    for (j in T) g.call(T, j) && !h.hasOwnProperty(j) && (x[j] = T[j]);
    if (S && S.defaultProps) for (j in T = S.defaultProps, T) x[j] === void 0 && (x[j] = T[j]);
    return { $$typeof: k, type: S, key: z, ref: D, props: x, _owner: w.current };
  }
  return Zr.Fragment = s, Zr.jsx = E, Zr.jsxs = E, Zr;
}
var Ja;
function yd() {
  return Ja || (Ja = 1, Jo.exports = vd()), Jo.exports;
}
var a = yd(), ui = {}, bo = { exports: {} }, St = {}, es = { exports: {} }, ts = {};
var qa;
function gd() {
  return qa || (qa = 1, (function(f) {
    function k(L, W) {
      var $ = L.length;
      L.push(W);
      e: for (; 0 < $; ) {
        var p = $ - 1 >>> 1, _ = L[p];
        if (0 < w(_, W)) L[p] = W, L[$] = _, $ = p;
        else break e;
      }
    }
    function s(L) {
      return L.length === 0 ? null : L[0];
    }
    function g(L) {
      if (L.length === 0) return null;
      var W = L[0], $ = L.pop();
      if ($ !== W) {
        L[0] = $;
        e: for (var p = 0, _ = L.length, ee = _ >>> 1; p < ee; ) {
          var ce = 2 * (p + 1) - 1, ye = L[ce], ge = ce + 1, _e = L[ge];
          if (0 > w(ye, $)) ge < _ && 0 > w(_e, ye) ? (L[p] = _e, L[ge] = $, p = ge) : (L[p] = ye, L[ce] = $, p = ce);
          else if (ge < _ && 0 > w(_e, $)) L[p] = _e, L[ge] = $, p = ge;
          else break e;
        }
      }
      return W;
    }
    function w(L, W) {
      var $ = L.sortIndex - W.sortIndex;
      return $ !== 0 ? $ : L.id - W.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      f.unstable_now = function() {
        return h.now();
      };
    } else {
      var E = Date, S = E.now();
      f.unstable_now = function() {
        return E.now() - S;
      };
    }
    var T = [], C = [], j = 1, x = null, z = 3, D = !1, U = !1, A = !1, I = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, ne = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ie(L) {
      for (var W = s(C); W !== null; ) {
        if (W.callback === null) g(C);
        else if (W.startTime <= L) g(C), W.sortIndex = W.expirationTime, k(T, W);
        else break;
        W = s(C);
      }
    }
    function we(L) {
      if (A = !1, ie(L), !U) if (s(T) !== null) U = !0, De(Ee);
      else {
        var W = s(C);
        W !== null && ue(we, W.startTime - L);
      }
    }
    function Ee(L, W) {
      U = !1, A && (A = !1, q(Q), Q = -1), D = !0;
      var $ = z;
      try {
        for (ie(W), x = s(T); x !== null && (!(x.expirationTime > W) || L && !Ce()); ) {
          var p = x.callback;
          if (typeof p == "function") {
            x.callback = null, z = x.priorityLevel;
            var _ = p(x.expirationTime <= W);
            W = f.unstable_now(), typeof _ == "function" ? x.callback = _ : x === s(T) && g(T), ie(W);
          } else g(T);
          x = s(T);
        }
        if (x !== null) var ee = !0;
        else {
          var ce = s(C);
          ce !== null && ue(we, ce.startTime - W), ee = !1;
        }
        return ee;
      } finally {
        x = null, z = $, D = !1;
      }
    }
    var Ae = !1, fe = null, Q = -1, oe = 5, xe = -1;
    function Ce() {
      return !(f.unstable_now() - xe < oe);
    }
    function Ie() {
      if (fe !== null) {
        var L = f.unstable_now();
        xe = L;
        var W = !0;
        try {
          W = fe(!0, L);
        } finally {
          W ? Pe() : (Ae = !1, fe = null);
        }
      } else Ae = !1;
    }
    var Pe;
    if (typeof ne == "function") Pe = function() {
      ne(Ie);
    };
    else if (typeof MessageChannel < "u") {
      var Te = new MessageChannel(), Ue = Te.port2;
      Te.port1.onmessage = Ie, Pe = function() {
        Ue.postMessage(null);
      };
    } else Pe = function() {
      I(Ie, 0);
    };
    function De(L) {
      fe = L, Ae || (Ae = !0, Pe());
    }
    function ue(L, W) {
      Q = I(function() {
        L(f.unstable_now());
      }, W);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, f.unstable_continueExecution = function() {
      U || D || (U = !0, De(Ee));
    }, f.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : oe = 0 < L ? Math.floor(1e3 / L) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, f.unstable_getFirstCallbackNode = function() {
      return s(T);
    }, f.unstable_next = function(L) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = z;
      }
      var $ = z;
      z = W;
      try {
        return L();
      } finally {
        z = $;
      }
    }, f.unstable_pauseExecution = function() {
    }, f.unstable_requestPaint = function() {
    }, f.unstable_runWithPriority = function(L, W) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var $ = z;
      z = L;
      try {
        return W();
      } finally {
        z = $;
      }
    }, f.unstable_scheduleCallback = function(L, W, $) {
      var p = f.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? p + $ : p) : $ = p, L) {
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
      return _ = $ + _, L = { id: j++, callback: W, priorityLevel: L, startTime: $, expirationTime: _, sortIndex: -1 }, $ > p ? (L.sortIndex = $, k(C, L), s(T) === null && L === s(C) && (A ? (q(Q), Q = -1) : A = !0, ue(we, $ - p))) : (L.sortIndex = _, k(T, L), U || D || (U = !0, De(Ee))), L;
    }, f.unstable_shouldYield = Ce, f.unstable_wrapCallback = function(L) {
      var W = z;
      return function() {
        var $ = z;
        z = W;
        try {
          return L.apply(this, arguments);
        } finally {
          z = $;
        }
      };
    };
  })(ts)), ts;
}
var ba;
function kd() {
  return ba || (ba = 1, es.exports = gd()), es.exports;
}
var ec;
function wd() {
  if (ec) return St;
  ec = 1;
  var f = fs(), k = kd();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var g = /* @__PURE__ */ new Set(), w = {};
  function h(e, t) {
    E(e, t), E(e + "Capture", t);
  }
  function E(e, t) {
    for (w[e] = t, e = 0; e < t.length; e++) g.add(t[e]);
  }
  var S = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), T = Object.prototype.hasOwnProperty, C = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, j = {}, x = {};
  function z(e) {
    return T.call(x, e) ? !0 : T.call(j, e) ? !1 : C.test(e) ? x[e] = !0 : (j[e] = !0, !1);
  }
  function D(e, t, n, r) {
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
  function U(e, t, n, r) {
    if (t === null || typeof t > "u" || D(e, t, n, r)) return !0;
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
  function A(e, t, n, r, l, i, o) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o;
  }
  var I = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    I[e] = new A(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    I[t] = new A(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    I[e] = new A(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    I[e] = new A(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    I[e] = new A(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    I[e] = new A(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    I[e] = new A(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    I[e] = new A(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    I[e] = new A(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var q = /[\-:]([a-z])/g;
  function ne(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      q,
      ne
    );
    I[t] = new A(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(q, ne);
    I[t] = new A(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(q, ne);
    I[t] = new A(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    I[e] = new A(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), I.xlinkHref = new A("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    I[e] = new A(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function ie(e, t, n, r) {
    var l = I.hasOwnProperty(t) ? I[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (U(t, n, l, r) && (n = null), r || l === null ? z(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var we = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ee = /* @__PURE__ */ Symbol.for("react.element"), Ae = /* @__PURE__ */ Symbol.for("react.portal"), fe = /* @__PURE__ */ Symbol.for("react.fragment"), Q = /* @__PURE__ */ Symbol.for("react.strict_mode"), oe = /* @__PURE__ */ Symbol.for("react.profiler"), xe = /* @__PURE__ */ Symbol.for("react.provider"), Ce = /* @__PURE__ */ Symbol.for("react.context"), Ie = /* @__PURE__ */ Symbol.for("react.forward_ref"), Pe = /* @__PURE__ */ Symbol.for("react.suspense"), Te = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ue = /* @__PURE__ */ Symbol.for("react.memo"), De = /* @__PURE__ */ Symbol.for("react.lazy"), ue = /* @__PURE__ */ Symbol.for("react.offscreen"), L = Symbol.iterator;
  function W(e) {
    return e === null || typeof e != "object" ? null : (e = L && e[L] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var $ = Object.assign, p;
  function _(e) {
    if (p === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      p = t && t[1] || "";
    }
    return `
` + p + e;
  }
  var ee = !1;
  function ce(e, t) {
    if (!e || ee) return "";
    ee = !0;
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
        } catch (y) {
          var r = y;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (y) {
          r = y;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (y) {
          r = y;
        }
        e();
      }
    } catch (y) {
      if (y && r && typeof y.stack == "string") {
        for (var l = y.stack.split(`
`), i = r.stack.split(`
`), o = l.length - 1, u = i.length - 1; 1 <= o && 0 <= u && l[o] !== i[u]; ) u--;
        for (; 1 <= o && 0 <= u; o--, u--) if (l[o] !== i[u]) {
          if (o !== 1 || u !== 1)
            do
              if (o--, u--, 0 > u || l[o] !== i[u]) {
                var c = `
` + l[o].replace(" at new ", " at ");
                return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)), c;
              }
            while (1 <= o && 0 <= u);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? _(e) : "";
  }
  function ye(e) {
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
        return e = ce(e.type, !1), e;
      case 11:
        return e = ce(e.type.render, !1), e;
      case 1:
        return e = ce(e.type, !0), e;
      default:
        return "";
    }
  }
  function ge(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case fe:
        return "Fragment";
      case Ae:
        return "Portal";
      case oe:
        return "Profiler";
      case Q:
        return "StrictMode";
      case Pe:
        return "Suspense";
      case Te:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Ce:
        return (e.displayName || "Context") + ".Consumer";
      case xe:
        return (e._context.displayName || "Context") + ".Provider";
      case Ie:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ue:
        return t = e.displayName || null, t !== null ? t : ge(e.type) || "Memo";
      case De:
        t = e._payload, e = e._init;
        try {
          return ge(e(t));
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
        return ge(t);
      case 8:
        return t === Q ? "StrictMode" : "Mode";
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
  function pe(e) {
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
  function Le(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function F(e) {
    var t = Le(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
  function Z(e) {
    e._valueTracker || (e._valueTracker = F(e));
  }
  function B(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Le(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function te(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ae(e, t) {
    var n = t.checked;
    return $({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function H(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = pe(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function J(e, t) {
    t = t.checked, t != null && ie(e, "checked", t, !1);
  }
  function X(e, t) {
    J(e, t);
    var n = pe(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? me(e, t.type, n) : t.hasOwnProperty("defaultValue") && me(e, t.type, pe(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function se(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function me(e, t, n) {
    (t !== "number" || te(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var ve = Array.isArray;
  function ze(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + pe(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function je(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return $({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function N(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (ve(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: pe(n) };
  }
  function Re(e, t) {
    var n = pe(t.value), r = pe(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function vt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function et(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Me(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? et(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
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
  }, $e = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Jt).forEach(function(e) {
    $e.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Jt[t] = Jt[e];
    });
  });
  function Be(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Jt.hasOwnProperty(e) && Jt[e] ? ("" + t).trim() : t + "px";
  }
  function Se(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Be(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var ke = $({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function rt(e, t) {
    if (t) {
      if (ke[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function st(e, t) {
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
  function Tt(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Rn = null, Wt = null, Ht = null;
  function Wn(e) {
    if (e = Or(e)) {
      if (typeof Rn != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = El(t), Rn(e.stateNode, e.type, t));
    }
  }
  function ds(e) {
    Wt ? Ht ? Ht.push(e) : Ht = [e] : Wt = e;
  }
  function ps() {
    if (Wt) {
      var e = Wt, t = Ht;
      if (Ht = Wt = null, Wn(e), t) for (e = 0; e < t.length; e++) Wn(t[e]);
    }
  }
  function hs(e, t) {
    return e(t);
  }
  function ms() {
  }
  var pi = !1;
  function vs(e, t, n) {
    if (pi) return e(t, n);
    pi = !0;
    try {
      return hs(e, t, n);
    } finally {
      pi = !1, (Wt !== null || Ht !== null) && (ms(), ps());
    }
  }
  function hr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = El(n);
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
  if (S) try {
    var mr = {};
    Object.defineProperty(mr, "passive", { get: function() {
      hi = !0;
    } }), window.addEventListener("test", mr, mr), window.removeEventListener("test", mr, mr);
  } catch {
    hi = !1;
  }
  function wc(e, t, n, r, l, i, o, u, c) {
    var y = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, y);
    } catch (P) {
      this.onError(P);
    }
  }
  var vr = !1, tl = null, nl = !1, mi = null, xc = { onError: function(e) {
    vr = !0, tl = e;
  } };
  function Sc(e, t, n, r, l, i, o, u, c) {
    vr = !1, tl = null, wc.apply(xc, arguments);
  }
  function Ec(e, t, n, r, l, i, o, u, c) {
    if (Sc.apply(this, arguments), vr) {
      if (vr) {
        var y = tl;
        vr = !1, tl = null;
      } else throw Error(s(198));
      nl || (nl = !0, mi = y);
    }
  }
  function Pn(e) {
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
  function ys(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function gs(e) {
    if (Pn(e) !== e) throw Error(s(188));
  }
  function _c(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Pn(e), t === null) throw Error(s(188));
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
          if (i === n) return gs(l), e;
          if (i === r) return gs(l), t;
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
  function ks(e) {
    return e = _c(e), e !== null ? ws(e) : null;
  }
  function ws(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ws(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var xs = k.unstable_scheduleCallback, Ss = k.unstable_cancelCallback, jc = k.unstable_shouldYield, Nc = k.unstable_requestPaint, Je = k.unstable_now, Cc = k.unstable_getCurrentPriorityLevel, vi = k.unstable_ImmediatePriority, Es = k.unstable_UserBlockingPriority, rl = k.unstable_NormalPriority, Tc = k.unstable_LowPriority, _s = k.unstable_IdlePriority, ll = null, Qt = null;
  function Rc(e) {
    if (Qt && typeof Qt.onCommitFiberRoot == "function") try {
      Qt.onCommitFiberRoot(ll, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Ot = Math.clz32 ? Math.clz32 : Mc, Pc = Math.log, Lc = Math.LN2;
  function Mc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Pc(e) / Lc | 0) | 0;
  }
  var il = 64, ol = 4194304;
  function yr(e) {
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
  function sl(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, o = n & 268435455;
    if (o !== 0) {
      var u = o & ~l;
      u !== 0 ? r = yr(u) : (i &= o, i !== 0 && (r = yr(i)));
    } else o = n & ~l, o !== 0 ? r = yr(o) : i !== 0 && (r = yr(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ot(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function zc(e, t) {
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
  function Ac(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var o = 31 - Ot(i), u = 1 << o, c = l[o];
      c === -1 ? ((u & n) === 0 || (u & r) !== 0) && (l[o] = zc(u, t)) : c <= t && (e.expiredLanes |= u), i &= ~u;
    }
  }
  function yi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function js() {
    var e = il;
    return il <<= 1, (il & 4194240) === 0 && (il = 64), e;
  }
  function gi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function gr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ot(t), e[t] = n;
  }
  function Oc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Ot(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function ki(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Ot(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var Ve = 0;
  function Ns(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Cs, wi, Ts, Rs, Ps, xi = !1, ul = [], an = null, cn = null, fn = null, kr = /* @__PURE__ */ new Map(), wr = /* @__PURE__ */ new Map(), dn = [], Fc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ls(e, t) {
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
        kr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        wr.delete(t.pointerId);
    }
  }
  function xr(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = Or(t), t !== null && wi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Ic(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return an = xr(an, e, t, n, r, l), !0;
      case "dragenter":
        return cn = xr(cn, e, t, n, r, l), !0;
      case "mouseover":
        return fn = xr(fn, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return kr.set(i, xr(kr.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, wr.set(i, xr(wr.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Ms(e) {
    var t = Ln(e.target);
    if (t !== null) {
      var n = Pn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ys(n), t !== null) {
            e.blockedOn = t, Ps(e.priority, function() {
              Ts(n);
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
  function al(e) {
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
  function zs(e, t, n) {
    al(e) && n.delete(t);
  }
  function Dc() {
    xi = !1, an !== null && al(an) && (an = null), cn !== null && al(cn) && (cn = null), fn !== null && al(fn) && (fn = null), kr.forEach(zs), wr.forEach(zs);
  }
  function Sr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, xi || (xi = !0, k.unstable_scheduleCallback(k.unstable_NormalPriority, Dc)));
  }
  function Er(e) {
    function t(l) {
      return Sr(l, e);
    }
    if (0 < ul.length) {
      Sr(ul[0], e);
      for (var n = 1; n < ul.length; n++) {
        var r = ul[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (an !== null && Sr(an, e), cn !== null && Sr(cn, e), fn !== null && Sr(fn, e), kr.forEach(t), wr.forEach(t), n = 0; n < dn.length; n++) r = dn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < dn.length && (n = dn[0], n.blockedOn === null); ) Ms(n), n.blockedOn === null && dn.shift();
  }
  var Hn = we.ReactCurrentBatchConfig, cl = !0;
  function $c(e, t, n, r) {
    var l = Ve, i = Hn.transition;
    Hn.transition = null;
    try {
      Ve = 1, Si(e, t, n, r);
    } finally {
      Ve = l, Hn.transition = i;
    }
  }
  function Bc(e, t, n, r) {
    var l = Ve, i = Hn.transition;
    Hn.transition = null;
    try {
      Ve = 4, Si(e, t, n, r);
    } finally {
      Ve = l, Hn.transition = i;
    }
  }
  function Si(e, t, n, r) {
    if (cl) {
      var l = Ei(e, t, n, r);
      if (l === null) Bi(e, t, r, fl, n), Ls(e, r);
      else if (Ic(l, e, t, n, r)) r.stopPropagation();
      else if (Ls(e, r), t & 4 && -1 < Fc.indexOf(e)) {
        for (; l !== null; ) {
          var i = Or(l);
          if (i !== null && Cs(i), i = Ei(e, t, n, r), i === null && Bi(e, t, r, fl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Bi(e, t, r, null, n);
    }
  }
  var fl = null;
  function Ei(e, t, n, r) {
    if (fl = null, e = Tt(r), e = Ln(e), e !== null) if (t = Pn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = ys(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return fl = e, null;
  }
  function As(e) {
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
        switch (Cc()) {
          case vi:
            return 1;
          case Es:
            return 4;
          case rl:
          case Tc:
            return 16;
          case _s:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var pn = null, _i = null, dl = null;
  function Os() {
    if (dl) return dl;
    var e, t = _i, n = t.length, r, l = "value" in pn ? pn.value : pn.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === l[i - r]; r++) ;
    return dl = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function pl(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function hl() {
    return !0;
  }
  function Fs() {
    return !1;
  }
  function Et(e) {
    function t(n, r, l, i, o) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(i) : i[u]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? hl : Fs, this.isPropagationStopped = Fs, this;
    }
    return $(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = hl);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = hl);
    }, persist: function() {
    }, isPersistent: hl }), t;
  }
  var Qn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ji = Et(Qn), _r = $({}, Qn, { view: 0, detail: 0 }), Uc = Et(_r), Ni, Ci, jr, ml = $({}, _r, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ri, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== jr && (jr && e.type === "mousemove" ? (Ni = e.screenX - jr.screenX, Ci = e.screenY - jr.screenY) : Ci = Ni = 0, jr = e), Ni);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ci;
  } }), Is = Et(ml), Vc = $({}, ml, { dataTransfer: 0 }), Wc = Et(Vc), Hc = $({}, _r, { relatedTarget: 0 }), Ti = Et(Hc), Qc = $({}, Qn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Kc = Et(Qc), Gc = $({}, Qn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Xc = Et(Gc), Yc = $({}, Qn, { data: 0 }), Ds = Et(Yc), Zc = {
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
  }, Jc = {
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
  }, qc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function bc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = qc[e]) ? !!t[e] : !1;
  }
  function Ri() {
    return bc;
  }
  var ef = $({}, _r, { key: function(e) {
    if (e.key) {
      var t = Zc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = pl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ri, charCode: function(e) {
    return e.type === "keypress" ? pl(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? pl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), tf = Et(ef), nf = $({}, ml, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), $s = Et(nf), rf = $({}, _r, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ri }), lf = Et(rf), of = $({}, Qn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), sf = Et(of), uf = $({}, ml, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), af = Et(uf), cf = [9, 13, 27, 32], Pi = S && "CompositionEvent" in window, Nr = null;
  S && "documentMode" in document && (Nr = document.documentMode);
  var ff = S && "TextEvent" in window && !Nr, Bs = S && (!Pi || Nr && 8 < Nr && 11 >= Nr), Us = " ", Vs = !1;
  function Ws(e, t) {
    switch (e) {
      case "keyup":
        return cf.indexOf(t.keyCode) !== -1;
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
  function Hs(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Kn = !1;
  function df(e, t) {
    switch (e) {
      case "compositionend":
        return Hs(t);
      case "keypress":
        return t.which !== 32 ? null : (Vs = !0, Us);
      case "textInput":
        return e = t.data, e === Us && Vs ? null : e;
      default:
        return null;
    }
  }
  function pf(e, t) {
    if (Kn) return e === "compositionend" || !Pi && Ws(e, t) ? (e = Os(), dl = _i = pn = null, Kn = !1, e) : null;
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
        return Bs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var hf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!hf[e.type] : t === "textarea";
  }
  function Ks(e, t, n, r) {
    ds(r), t = wl(t, "onChange"), 0 < t.length && (n = new ji("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Cr = null, Tr = null;
  function mf(e) {
    cu(e, 0);
  }
  function vl(e) {
    var t = Jn(e);
    if (B(t)) return e;
  }
  function vf(e, t) {
    if (e === "change") return t;
  }
  var Gs = !1;
  if (S) {
    var Li;
    if (S) {
      var Mi = "oninput" in document;
      if (!Mi) {
        var Xs = document.createElement("div");
        Xs.setAttribute("oninput", "return;"), Mi = typeof Xs.oninput == "function";
      }
      Li = Mi;
    } else Li = !1;
    Gs = Li && (!document.documentMode || 9 < document.documentMode);
  }
  function Ys() {
    Cr && (Cr.detachEvent("onpropertychange", Zs), Tr = Cr = null);
  }
  function Zs(e) {
    if (e.propertyName === "value" && vl(Tr)) {
      var t = [];
      Ks(t, Tr, e, Tt(e)), vs(mf, t);
    }
  }
  function yf(e, t, n) {
    e === "focusin" ? (Ys(), Cr = t, Tr = n, Cr.attachEvent("onpropertychange", Zs)) : e === "focusout" && Ys();
  }
  function gf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return vl(Tr);
  }
  function kf(e, t) {
    if (e === "click") return vl(t);
  }
  function wf(e, t) {
    if (e === "input" || e === "change") return vl(t);
  }
  function xf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ft = typeof Object.is == "function" ? Object.is : xf;
  function Rr(e, t) {
    if (Ft(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!T.call(t, l) || !Ft(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Js(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function qs(e, t) {
    var n = Js(e);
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
      n = Js(n);
    }
  }
  function bs(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? bs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function eu() {
    for (var e = window, t = te(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = te(e.document);
    }
    return t;
  }
  function zi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Sf(e) {
    var t = eu(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && bs(n.ownerDocument.documentElement, n)) {
      if (r !== null && zi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = qs(n, i);
          var o = qs(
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
  var Ef = S && "documentMode" in document && 11 >= document.documentMode, Gn = null, Ai = null, Pr = null, Oi = !1;
  function tu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Oi || Gn == null || Gn !== te(r) || (r = Gn, "selectionStart" in r && zi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Pr && Rr(Pr, r) || (Pr = r, r = wl(Ai, "onSelect"), 0 < r.length && (t = new ji("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Gn)));
  }
  function yl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Xn = { animationend: yl("Animation", "AnimationEnd"), animationiteration: yl("Animation", "AnimationIteration"), animationstart: yl("Animation", "AnimationStart"), transitionend: yl("Transition", "TransitionEnd") }, Fi = {}, nu = {};
  S && (nu = document.createElement("div").style, "AnimationEvent" in window || (delete Xn.animationend.animation, delete Xn.animationiteration.animation, delete Xn.animationstart.animation), "TransitionEvent" in window || delete Xn.transitionend.transition);
  function gl(e) {
    if (Fi[e]) return Fi[e];
    if (!Xn[e]) return e;
    var t = Xn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in nu) return Fi[e] = t[n];
    return e;
  }
  var ru = gl("animationend"), lu = gl("animationiteration"), iu = gl("animationstart"), ou = gl("transitionend"), su = /* @__PURE__ */ new Map(), uu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function hn(e, t) {
    su.set(e, t), h(t, [e]);
  }
  for (var Ii = 0; Ii < uu.length; Ii++) {
    var Di = uu[Ii], _f = Di.toLowerCase(), jf = Di[0].toUpperCase() + Di.slice(1);
    hn(_f, "on" + jf);
  }
  hn(ru, "onAnimationEnd"), hn(lu, "onAnimationIteration"), hn(iu, "onAnimationStart"), hn("dblclick", "onDoubleClick"), hn("focusin", "onFocus"), hn("focusout", "onBlur"), hn(ou, "onTransitionEnd"), E("onMouseEnter", ["mouseout", "mouseover"]), E("onMouseLeave", ["mouseout", "mouseover"]), E("onPointerEnter", ["pointerout", "pointerover"]), E("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Lr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Nf = new Set("cancel close invalid load scroll toggle".split(" ").concat(Lr));
  function au(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Ec(r, t, void 0, e), e.currentTarget = null;
  }
  function cu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var o = r.length - 1; 0 <= o; o--) {
          var u = r[o], c = u.instance, y = u.currentTarget;
          if (u = u.listener, c !== i && l.isPropagationStopped()) break e;
          au(l, u, y), i = c;
        }
        else for (o = 0; o < r.length; o++) {
          if (u = r[o], c = u.instance, y = u.currentTarget, u = u.listener, c !== i && l.isPropagationStopped()) break e;
          au(l, u, y), i = c;
        }
      }
    }
    if (nl) throw e = mi, nl = !1, mi = null, e;
  }
  function He(e, t) {
    var n = t[Ki];
    n === void 0 && (n = t[Ki] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (fu(t, e, 2, !1), n.add(r));
  }
  function $i(e, t, n) {
    var r = 0;
    t && (r |= 4), fu(n, e, r, t);
  }
  var kl = "_reactListening" + Math.random().toString(36).slice(2);
  function Mr(e) {
    if (!e[kl]) {
      e[kl] = !0, g.forEach(function(n) {
        n !== "selectionchange" && (Nf.has(n) || $i(n, !1, e), $i(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[kl] || (t[kl] = !0, $i("selectionchange", !1, t));
    }
  }
  function fu(e, t, n, r) {
    switch (As(t)) {
      case 1:
        var l = $c;
        break;
      case 4:
        l = Bc;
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
          var c = o.tag;
          if ((c === 3 || c === 4) && (c = o.stateNode.containerInfo, c === l || c.nodeType === 8 && c.parentNode === l)) return;
          o = o.return;
        }
        for (; u !== null; ) {
          if (o = Ln(u), o === null) return;
          if (c = o.tag, c === 5 || c === 6) {
            r = i = o;
            continue e;
          }
          u = u.parentNode;
        }
      }
      r = r.return;
    }
    vs(function() {
      var y = i, P = Tt(n), M = [];
      e: {
        var R = su.get(e);
        if (R !== void 0) {
          var V = ji, G = e;
          switch (e) {
            case "keypress":
              if (pl(n) === 0) break e;
            case "keydown":
            case "keyup":
              V = tf;
              break;
            case "focusin":
              G = "focus", V = Ti;
              break;
            case "focusout":
              G = "blur", V = Ti;
              break;
            case "beforeblur":
            case "afterblur":
              V = Ti;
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
              V = Is;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = Wc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = lf;
              break;
            case ru:
            case lu:
            case iu:
              V = Kc;
              break;
            case ou:
              V = sf;
              break;
            case "scroll":
              V = Uc;
              break;
            case "wheel":
              V = af;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = Xc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = $s;
          }
          var Y = (t & 4) !== 0, qe = !Y && e === "scroll", m = Y ? R !== null ? R + "Capture" : null : R;
          Y = [];
          for (var d = y, v; d !== null; ) {
            v = d;
            var O = v.stateNode;
            if (v.tag === 5 && O !== null && (v = O, m !== null && (O = hr(d, m), O != null && Y.push(zr(d, O, v)))), qe) break;
            d = d.return;
          }
          0 < Y.length && (R = new V(R, G, null, n, P), M.push({ event: R, listeners: Y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (R = e === "mouseover" || e === "pointerover", V = e === "mouseout" || e === "pointerout", R && n !== qt && (G = n.relatedTarget || n.fromElement) && (Ln(G) || G[bt])) break e;
          if ((V || R) && (R = P.window === P ? P : (R = P.ownerDocument) ? R.defaultView || R.parentWindow : window, V ? (G = n.relatedTarget || n.toElement, V = y, G = G ? Ln(G) : null, G !== null && (qe = Pn(G), G !== qe || G.tag !== 5 && G.tag !== 6) && (G = null)) : (V = null, G = y), V !== G)) {
            if (Y = Is, O = "onMouseLeave", m = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (Y = $s, O = "onPointerLeave", m = "onPointerEnter", d = "pointer"), qe = V == null ? R : Jn(V), v = G == null ? R : Jn(G), R = new Y(O, d + "leave", V, n, P), R.target = qe, R.relatedTarget = v, O = null, Ln(P) === y && (Y = new Y(m, d + "enter", G, n, P), Y.target = v, Y.relatedTarget = qe, O = Y), qe = O, V && G) t: {
              for (Y = V, m = G, d = 0, v = Y; v; v = Yn(v)) d++;
              for (v = 0, O = m; O; O = Yn(O)) v++;
              for (; 0 < d - v; ) Y = Yn(Y), d--;
              for (; 0 < v - d; ) m = Yn(m), v--;
              for (; d--; ) {
                if (Y === m || m !== null && Y === m.alternate) break t;
                Y = Yn(Y), m = Yn(m);
              }
              Y = null;
            }
            else Y = null;
            V !== null && du(M, R, V, Y, !1), G !== null && qe !== null && du(M, qe, G, Y, !0);
          }
        }
        e: {
          if (R = y ? Jn(y) : window, V = R.nodeName && R.nodeName.toLowerCase(), V === "select" || V === "input" && R.type === "file") var b = vf;
          else if (Qs(R)) if (Gs) b = wf;
          else {
            b = gf;
            var re = yf;
          }
          else (V = R.nodeName) && V.toLowerCase() === "input" && (R.type === "checkbox" || R.type === "radio") && (b = kf);
          if (b && (b = b(e, y))) {
            Ks(M, b, n, P);
            break e;
          }
          re && re(e, R, y), e === "focusout" && (re = R._wrapperState) && re.controlled && R.type === "number" && me(R, "number", R.value);
        }
        switch (re = y ? Jn(y) : window, e) {
          case "focusin":
            (Qs(re) || re.contentEditable === "true") && (Gn = re, Ai = y, Pr = null);
            break;
          case "focusout":
            Pr = Ai = Gn = null;
            break;
          case "mousedown":
            Oi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Oi = !1, tu(M, n, P);
            break;
          case "selectionchange":
            if (Ef) break;
          case "keydown":
          case "keyup":
            tu(M, n, P);
        }
        var le;
        if (Pi) e: {
          switch (e) {
            case "compositionstart":
              var de = "onCompositionStart";
              break e;
            case "compositionend":
              de = "onCompositionEnd";
              break e;
            case "compositionupdate":
              de = "onCompositionUpdate";
              break e;
          }
          de = void 0;
        }
        else Kn ? Ws(e, n) && (de = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (de = "onCompositionStart");
        de && (Bs && n.locale !== "ko" && (Kn || de !== "onCompositionStart" ? de === "onCompositionEnd" && Kn && (le = Os()) : (pn = P, _i = "value" in pn ? pn.value : pn.textContent, Kn = !0)), re = wl(y, de), 0 < re.length && (de = new Ds(de, e, null, n, P), M.push({ event: de, listeners: re }), le ? de.data = le : (le = Hs(n), le !== null && (de.data = le)))), (le = ff ? df(e, n) : pf(e, n)) && (y = wl(y, "onBeforeInput"), 0 < y.length && (P = new Ds("onBeforeInput", "beforeinput", null, n, P), M.push({ event: P, listeners: y }), P.data = le));
      }
      cu(M, t);
    });
  }
  function zr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function wl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = hr(e, n), i != null && r.unshift(zr(e, i, l)), i = hr(e, t), i != null && r.push(zr(e, i, l))), e = e.return;
    }
    return r;
  }
  function Yn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function du(e, t, n, r, l) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
      var u = n, c = u.alternate, y = u.stateNode;
      if (c !== null && c === r) break;
      u.tag === 5 && y !== null && (u = y, l ? (c = hr(n, i), c != null && o.unshift(zr(n, c, u))) : l || (c = hr(n, i), c != null && o.push(zr(n, c, u)))), n = n.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var Cf = /\r\n?/g, Tf = /\u0000|\uFFFD/g;
  function pu(e) {
    return (typeof e == "string" ? e : "" + e).replace(Cf, `
`).replace(Tf, "");
  }
  function xl(e, t, n) {
    if (t = pu(t), pu(e) !== t && n) throw Error(s(425));
  }
  function Sl() {
  }
  var Ui = null, Vi = null;
  function Wi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Hi = typeof setTimeout == "function" ? setTimeout : void 0, Rf = typeof clearTimeout == "function" ? clearTimeout : void 0, hu = typeof Promise == "function" ? Promise : void 0, Pf = typeof queueMicrotask == "function" ? queueMicrotask : typeof hu < "u" ? function(e) {
    return hu.resolve(null).then(e).catch(Lf);
  } : Hi;
  function Lf(e) {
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
          e.removeChild(l), Er(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Er(t);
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
  function mu(e) {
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
  var Zn = Math.random().toString(36).slice(2), Kt = "__reactFiber$" + Zn, Ar = "__reactProps$" + Zn, bt = "__reactContainer$" + Zn, Ki = "__reactEvents$" + Zn, Mf = "__reactListeners$" + Zn, zf = "__reactHandles$" + Zn;
  function Ln(e) {
    var t = e[Kt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bt] || n[Kt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = mu(e); e !== null; ) {
          if (n = e[Kt]) return n;
          e = mu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Or(e) {
    return e = e[Kt] || e[bt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Jn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function El(e) {
    return e[Ar] || null;
  }
  var Gi = [], qn = -1;
  function vn(e) {
    return { current: e };
  }
  function Qe(e) {
    0 > qn || (e.current = Gi[qn], Gi[qn] = null, qn--);
  }
  function We(e, t) {
    qn++, Gi[qn] = e.current, e.current = t;
  }
  var yn = {}, ct = vn(yn), yt = vn(!1), Mn = yn;
  function bn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return yn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function gt(e) {
    return e = e.childContextTypes, e != null;
  }
  function _l() {
    Qe(yt), Qe(ct);
  }
  function vu(e, t, n) {
    if (ct.current !== yn) throw Error(s(168));
    We(ct, t), We(yt, n);
  }
  function yu(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, _e(e) || "Unknown", l));
    return $({}, n, r);
  }
  function jl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || yn, Mn = ct.current, We(ct, e), We(yt, yt.current), !0;
  }
  function gu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = yu(e, t, Mn), r.__reactInternalMemoizedMergedChildContext = e, Qe(yt), Qe(ct), We(ct, e)) : Qe(yt), We(yt, n);
  }
  var en = null, Nl = !1, Xi = !1;
  function ku(e) {
    en === null ? en = [e] : en.push(e);
  }
  function Af(e) {
    Nl = !0, ku(e);
  }
  function gn() {
    if (!Xi && en !== null) {
      Xi = !0;
      var e = 0, t = Ve;
      try {
        var n = en;
        for (Ve = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        en = null, Nl = !1;
      } catch (l) {
        throw en !== null && (en = en.slice(e + 1)), xs(vi, gn), l;
      } finally {
        Ve = t, Xi = !1;
      }
    }
    return null;
  }
  var er = [], tr = 0, Cl = null, Tl = 0, Rt = [], Pt = 0, zn = null, tn = 1, nn = "";
  function An(e, t) {
    er[tr++] = Tl, er[tr++] = Cl, Cl = e, Tl = t;
  }
  function wu(e, t, n) {
    Rt[Pt++] = tn, Rt[Pt++] = nn, Rt[Pt++] = zn, zn = e;
    var r = tn;
    e = nn;
    var l = 32 - Ot(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - Ot(t) + l;
    if (30 < i) {
      var o = l - l % 5;
      i = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, tn = 1 << 32 - Ot(t) + l | n << l | r, nn = i + e;
    } else tn = 1 << i | n << l | r, nn = e;
  }
  function Yi(e) {
    e.return !== null && (An(e, 1), wu(e, 1, 0));
  }
  function Zi(e) {
    for (; e === Cl; ) Cl = er[--tr], er[tr] = null, Tl = er[--tr], er[tr] = null;
    for (; e === zn; ) zn = Rt[--Pt], Rt[Pt] = null, nn = Rt[--Pt], Rt[Pt] = null, tn = Rt[--Pt], Rt[Pt] = null;
  }
  var _t = null, jt = null, Ke = !1, It = null;
  function xu(e, t) {
    var n = At(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Su(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, _t = e, jt = mn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, _t = e, jt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = zn !== null ? { id: tn, overflow: nn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = At(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, _t = e, jt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ji(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function qi(e) {
    if (Ke) {
      var t = jt;
      if (t) {
        var n = t;
        if (!Su(e, t)) {
          if (Ji(e)) throw Error(s(418));
          t = mn(n.nextSibling);
          var r = _t;
          t && Su(e, t) ? xu(r, n) : (e.flags = e.flags & -4097 | 2, Ke = !1, _t = e);
        }
      } else {
        if (Ji(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Ke = !1, _t = e;
      }
    }
  }
  function Eu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    _t = e;
  }
  function Rl(e) {
    if (e !== _t) return !1;
    if (!Ke) return Eu(e), Ke = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Wi(e.type, e.memoizedProps)), t && (t = jt)) {
      if (Ji(e)) throw _u(), Error(s(418));
      for (; t; ) xu(e, t), t = mn(t.nextSibling);
    }
    if (Eu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                jt = mn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        jt = null;
      }
    } else jt = _t ? mn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function _u() {
    for (var e = jt; e; ) e = mn(e.nextSibling);
  }
  function nr() {
    jt = _t = null, Ke = !1;
  }
  function bi(e) {
    It === null ? It = [e] : It.push(e);
  }
  var Of = we.ReactCurrentBatchConfig;
  function Fr(e, t, n) {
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
  function Pl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function ju(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Nu(e) {
    function t(m, d) {
      if (e) {
        var v = m.deletions;
        v === null ? (m.deletions = [d], m.flags |= 16) : v.push(d);
      }
    }
    function n(m, d) {
      if (!e) return null;
      for (; d !== null; ) t(m, d), d = d.sibling;
      return null;
    }
    function r(m, d) {
      for (m = /* @__PURE__ */ new Map(); d !== null; ) d.key !== null ? m.set(d.key, d) : m.set(d.index, d), d = d.sibling;
      return m;
    }
    function l(m, d) {
      return m = Nn(m, d), m.index = 0, m.sibling = null, m;
    }
    function i(m, d, v) {
      return m.index = v, e ? (v = m.alternate, v !== null ? (v = v.index, v < d ? (m.flags |= 2, d) : v) : (m.flags |= 2, d)) : (m.flags |= 1048576, d);
    }
    function o(m) {
      return e && m.alternate === null && (m.flags |= 2), m;
    }
    function u(m, d, v, O) {
      return d === null || d.tag !== 6 ? (d = Qo(v, m.mode, O), d.return = m, d) : (d = l(d, v), d.return = m, d);
    }
    function c(m, d, v, O) {
      var b = v.type;
      return b === fe ? P(m, d, v.props.children, O, v.key) : d !== null && (d.elementType === b || typeof b == "object" && b !== null && b.$$typeof === De && ju(b) === d.type) ? (O = l(d, v.props), O.ref = Fr(m, d, v), O.return = m, O) : (O = ei(v.type, v.key, v.props, null, m.mode, O), O.ref = Fr(m, d, v), O.return = m, O);
    }
    function y(m, d, v, O) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== v.containerInfo || d.stateNode.implementation !== v.implementation ? (d = Ko(v, m.mode, O), d.return = m, d) : (d = l(d, v.children || []), d.return = m, d);
    }
    function P(m, d, v, O, b) {
      return d === null || d.tag !== 7 ? (d = Vn(v, m.mode, O, b), d.return = m, d) : (d = l(d, v), d.return = m, d);
    }
    function M(m, d, v) {
      if (typeof d == "string" && d !== "" || typeof d == "number") return d = Qo("" + d, m.mode, v), d.return = m, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case Ee:
            return v = ei(d.type, d.key, d.props, null, m.mode, v), v.ref = Fr(m, null, d), v.return = m, v;
          case Ae:
            return d = Ko(d, m.mode, v), d.return = m, d;
          case De:
            var O = d._init;
            return M(m, O(d._payload), v);
        }
        if (ve(d) || W(d)) return d = Vn(d, m.mode, v, null), d.return = m, d;
        Pl(m, d);
      }
      return null;
    }
    function R(m, d, v, O) {
      var b = d !== null ? d.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number") return b !== null ? null : u(m, d, "" + v, O);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Ee:
            return v.key === b ? c(m, d, v, O) : null;
          case Ae:
            return v.key === b ? y(m, d, v, O) : null;
          case De:
            return b = v._init, R(
              m,
              d,
              b(v._payload),
              O
            );
        }
        if (ve(v) || W(v)) return b !== null ? null : P(m, d, v, O, null);
        Pl(m, v);
      }
      return null;
    }
    function V(m, d, v, O, b) {
      if (typeof O == "string" && O !== "" || typeof O == "number") return m = m.get(v) || null, u(d, m, "" + O, b);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Ee:
            return m = m.get(O.key === null ? v : O.key) || null, c(d, m, O, b);
          case Ae:
            return m = m.get(O.key === null ? v : O.key) || null, y(d, m, O, b);
          case De:
            var re = O._init;
            return V(m, d, v, re(O._payload), b);
        }
        if (ve(O) || W(O)) return m = m.get(v) || null, P(d, m, O, b, null);
        Pl(d, O);
      }
      return null;
    }
    function G(m, d, v, O) {
      for (var b = null, re = null, le = d, de = d = 0, ot = null; le !== null && de < v.length; de++) {
        le.index > de ? (ot = le, le = null) : ot = le.sibling;
        var Fe = R(m, le, v[de], O);
        if (Fe === null) {
          le === null && (le = ot);
          break;
        }
        e && le && Fe.alternate === null && t(m, le), d = i(Fe, d, de), re === null ? b = Fe : re.sibling = Fe, re = Fe, le = ot;
      }
      if (de === v.length) return n(m, le), Ke && An(m, de), b;
      if (le === null) {
        for (; de < v.length; de++) le = M(m, v[de], O), le !== null && (d = i(le, d, de), re === null ? b = le : re.sibling = le, re = le);
        return Ke && An(m, de), b;
      }
      for (le = r(m, le); de < v.length; de++) ot = V(le, m, de, v[de], O), ot !== null && (e && ot.alternate !== null && le.delete(ot.key === null ? de : ot.key), d = i(ot, d, de), re === null ? b = ot : re.sibling = ot, re = ot);
      return e && le.forEach(function(Cn) {
        return t(m, Cn);
      }), Ke && An(m, de), b;
    }
    function Y(m, d, v, O) {
      var b = W(v);
      if (typeof b != "function") throw Error(s(150));
      if (v = b.call(v), v == null) throw Error(s(151));
      for (var re = b = null, le = d, de = d = 0, ot = null, Fe = v.next(); le !== null && !Fe.done; de++, Fe = v.next()) {
        le.index > de ? (ot = le, le = null) : ot = le.sibling;
        var Cn = R(m, le, Fe.value, O);
        if (Cn === null) {
          le === null && (le = ot);
          break;
        }
        e && le && Cn.alternate === null && t(m, le), d = i(Cn, d, de), re === null ? b = Cn : re.sibling = Cn, re = Cn, le = ot;
      }
      if (Fe.done) return n(
        m,
        le
      ), Ke && An(m, de), b;
      if (le === null) {
        for (; !Fe.done; de++, Fe = v.next()) Fe = M(m, Fe.value, O), Fe !== null && (d = i(Fe, d, de), re === null ? b = Fe : re.sibling = Fe, re = Fe);
        return Ke && An(m, de), b;
      }
      for (le = r(m, le); !Fe.done; de++, Fe = v.next()) Fe = V(le, m, de, Fe.value, O), Fe !== null && (e && Fe.alternate !== null && le.delete(Fe.key === null ? de : Fe.key), d = i(Fe, d, de), re === null ? b = Fe : re.sibling = Fe, re = Fe);
      return e && le.forEach(function(hd) {
        return t(m, hd);
      }), Ke && An(m, de), b;
    }
    function qe(m, d, v, O) {
      if (typeof v == "object" && v !== null && v.type === fe && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Ee:
            e: {
              for (var b = v.key, re = d; re !== null; ) {
                if (re.key === b) {
                  if (b = v.type, b === fe) {
                    if (re.tag === 7) {
                      n(m, re.sibling), d = l(re, v.props.children), d.return = m, m = d;
                      break e;
                    }
                  } else if (re.elementType === b || typeof b == "object" && b !== null && b.$$typeof === De && ju(b) === re.type) {
                    n(m, re.sibling), d = l(re, v.props), d.ref = Fr(m, re, v), d.return = m, m = d;
                    break e;
                  }
                  n(m, re);
                  break;
                } else t(m, re);
                re = re.sibling;
              }
              v.type === fe ? (d = Vn(v.props.children, m.mode, O, v.key), d.return = m, m = d) : (O = ei(v.type, v.key, v.props, null, m.mode, O), O.ref = Fr(m, d, v), O.return = m, m = O);
            }
            return o(m);
          case Ae:
            e: {
              for (re = v.key; d !== null; ) {
                if (d.key === re) if (d.tag === 4 && d.stateNode.containerInfo === v.containerInfo && d.stateNode.implementation === v.implementation) {
                  n(m, d.sibling), d = l(d, v.children || []), d.return = m, m = d;
                  break e;
                } else {
                  n(m, d);
                  break;
                }
                else t(m, d);
                d = d.sibling;
              }
              d = Ko(v, m.mode, O), d.return = m, m = d;
            }
            return o(m);
          case De:
            return re = v._init, qe(m, d, re(v._payload), O);
        }
        if (ve(v)) return G(m, d, v, O);
        if (W(v)) return Y(m, d, v, O);
        Pl(m, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, d !== null && d.tag === 6 ? (n(m, d.sibling), d = l(d, v), d.return = m, m = d) : (n(m, d), d = Qo(v, m.mode, O), d.return = m, m = d), o(m)) : n(m, d);
    }
    return qe;
  }
  var rr = Nu(!0), Cu = Nu(!1), Ll = vn(null), Ml = null, lr = null, eo = null;
  function to() {
    eo = lr = Ml = null;
  }
  function no(e) {
    var t = Ll.current;
    Qe(Ll), e._currentValue = t;
  }
  function ro(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function ir(e, t) {
    Ml = e, eo = lr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (kt = !0), e.firstContext = null);
  }
  function Lt(e) {
    var t = e._currentValue;
    if (eo !== e) if (e = { context: e, memoizedValue: t, next: null }, lr === null) {
      if (Ml === null) throw Error(s(308));
      lr = e, Ml.dependencies = { lanes: 0, firstContext: e };
    } else lr = lr.next = e;
    return t;
  }
  var On = null;
  function lo(e) {
    On === null ? On = [e] : On.push(e);
  }
  function Tu(e, t, n, r) {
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
  function Ru(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function ln(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function wn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Oe & 2) !== 0) {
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
  function Pu(e, t) {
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
  function Al(e, t, n, r) {
    var l = e.updateQueue;
    kn = !1;
    var i = l.firstBaseUpdate, o = l.lastBaseUpdate, u = l.shared.pending;
    if (u !== null) {
      l.shared.pending = null;
      var c = u, y = c.next;
      c.next = null, o === null ? i = y : o.next = y, o = c;
      var P = e.alternate;
      P !== null && (P = P.updateQueue, u = P.lastBaseUpdate, u !== o && (u === null ? P.firstBaseUpdate = y : u.next = y, P.lastBaseUpdate = c));
    }
    if (i !== null) {
      var M = l.baseState;
      o = 0, P = y = c = null, u = i;
      do {
        var R = u.lane, V = u.eventTime;
        if ((r & R) === R) {
          P !== null && (P = P.next = {
            eventTime: V,
            lane: 0,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null
          });
          e: {
            var G = e, Y = u;
            switch (R = t, V = n, Y.tag) {
              case 1:
                if (G = Y.payload, typeof G == "function") {
                  M = G.call(V, M, R);
                  break e;
                }
                M = G;
                break e;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = Y.payload, R = typeof G == "function" ? G.call(V, M, R) : G, R == null) break e;
                M = $({}, M, R);
                break e;
              case 2:
                kn = !0;
            }
          }
          u.callback !== null && u.lane !== 0 && (e.flags |= 64, R = l.effects, R === null ? l.effects = [u] : R.push(u));
        } else V = { eventTime: V, lane: R, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, P === null ? (y = P = V, c = M) : P = P.next = V, o |= R;
        if (u = u.next, u === null) {
          if (u = l.shared.pending, u === null) break;
          R = u, u = R.next, R.next = null, l.lastBaseUpdate = R, l.shared.pending = null;
        }
      } while (!0);
      if (P === null && (c = M), l.baseState = c, l.firstBaseUpdate = y, l.lastBaseUpdate = P, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          o |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      Dn |= o, e.lanes = o, e.memoizedState = M;
    }
  }
  function Lu(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(s(191, l));
        l.call(r);
      }
    }
  }
  var Ir = {}, Gt = vn(Ir), Dr = vn(Ir), $r = vn(Ir);
  function Fn(e) {
    if (e === Ir) throw Error(s(174));
    return e;
  }
  function oo(e, t) {
    switch (We($r, t), We(Dr, e), We(Gt, Ir), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Me(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Me(t, e);
    }
    Qe(Gt), We(Gt, t);
  }
  function or() {
    Qe(Gt), Qe(Dr), Qe($r);
  }
  function Mu(e) {
    Fn($r.current);
    var t = Fn(Gt.current), n = Me(t, e.type);
    t !== n && (We(Dr, e), We(Gt, n));
  }
  function so(e) {
    Dr.current === e && (Qe(Gt), Qe(Dr));
  }
  var Ge = vn(0);
  function Ol(e) {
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
  var Fl = we.ReactCurrentDispatcher, co = we.ReactCurrentBatchConfig, In = 0, Xe = null, tt = null, lt = null, Il = !1, Br = !1, Ur = 0, Ff = 0;
  function ft() {
    throw Error(s(321));
  }
  function fo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Ft(e[n], t[n])) return !1;
    return !0;
  }
  function po(e, t, n, r, l, i) {
    if (In = i, Xe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Fl.current = e === null || e.memoizedState === null ? Bf : Uf, e = n(r, l), Br) {
      i = 0;
      do {
        if (Br = !1, Ur = 0, 25 <= i) throw Error(s(301));
        i += 1, lt = tt = null, t.updateQueue = null, Fl.current = Vf, e = n(r, l);
      } while (Br);
    }
    if (Fl.current = Bl, t = tt !== null && tt.next !== null, In = 0, lt = tt = Xe = null, Il = !1, t) throw Error(s(300));
    return e;
  }
  function ho() {
    var e = Ur !== 0;
    return Ur = 0, e;
  }
  function Xt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return lt === null ? Xe.memoizedState = lt = e : lt = lt.next = e, lt;
  }
  function Mt() {
    if (tt === null) {
      var e = Xe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = tt.next;
    var t = lt === null ? Xe.memoizedState : lt.next;
    if (t !== null) lt = t, tt = e;
    else {
      if (e === null) throw Error(s(310));
      tt = e, e = { memoizedState: tt.memoizedState, baseState: tt.baseState, baseQueue: tt.baseQueue, queue: tt.queue, next: null }, lt === null ? Xe.memoizedState = lt = e : lt = lt.next = e;
    }
    return lt;
  }
  function Vr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function mo(e) {
    var t = Mt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = tt, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var o = l.next;
        l.next = i.next, i.next = o;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var u = o = null, c = null, y = i;
      do {
        var P = y.lane;
        if ((In & P) === P) c !== null && (c = c.next = { lane: 0, action: y.action, hasEagerState: y.hasEagerState, eagerState: y.eagerState, next: null }), r = y.hasEagerState ? y.eagerState : e(r, y.action);
        else {
          var M = {
            lane: P,
            action: y.action,
            hasEagerState: y.hasEagerState,
            eagerState: y.eagerState,
            next: null
          };
          c === null ? (u = c = M, o = r) : c = c.next = M, Xe.lanes |= P, Dn |= P;
        }
        y = y.next;
      } while (y !== null && y !== i);
      c === null ? o = r : c.next = u, Ft(r, t.memoizedState) || (kt = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = c, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Xe.lanes |= i, Dn |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function vo(e) {
    var t = Mt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var o = l = l.next;
      do
        i = e(i, o.action), o = o.next;
      while (o !== l);
      Ft(i, t.memoizedState) || (kt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function zu() {
  }
  function Au(e, t) {
    var n = Xe, r = Mt(), l = t(), i = !Ft(r.memoizedState, l);
    if (i && (r.memoizedState = l, kt = !0), r = r.queue, yo(Iu.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || lt !== null && lt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Wr(9, Fu.bind(null, n, r, l, t), void 0, null), it === null) throw Error(s(349));
      (In & 30) !== 0 || Ou(n, t, l);
    }
    return l;
  }
  function Ou(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Xe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Xe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Fu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Du(t) && $u(e);
  }
  function Iu(e, t, n) {
    return n(function() {
      Du(t) && $u(e);
    });
  }
  function Du(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Ft(e, n);
    } catch {
      return !0;
    }
  }
  function $u(e) {
    var t = rn(e, 1);
    t !== null && Ut(t, e, 1, -1);
  }
  function Bu(e) {
    var t = Xt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vr, lastRenderedState: e }, t.queue = e, e = e.dispatch = $f.bind(null, Xe, e), [t.memoizedState, e];
  }
  function Wr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Xe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Xe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Uu() {
    return Mt().memoizedState;
  }
  function Dl(e, t, n, r) {
    var l = Xt();
    Xe.flags |= e, l.memoizedState = Wr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function $l(e, t, n, r) {
    var l = Mt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (tt !== null) {
      var o = tt.memoizedState;
      if (i = o.destroy, r !== null && fo(r, o.deps)) {
        l.memoizedState = Wr(t, n, i, r);
        return;
      }
    }
    Xe.flags |= e, l.memoizedState = Wr(1 | t, n, i, r);
  }
  function Vu(e, t) {
    return Dl(8390656, 8, e, t);
  }
  function yo(e, t) {
    return $l(2048, 8, e, t);
  }
  function Wu(e, t) {
    return $l(4, 2, e, t);
  }
  function Hu(e, t) {
    return $l(4, 4, e, t);
  }
  function Qu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ku(e, t, n) {
    return n = n != null ? n.concat([e]) : null, $l(4, 4, Qu.bind(null, t, e), n);
  }
  function go() {
  }
  function Gu(e, t) {
    var n = Mt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && fo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Xu(e, t) {
    var n = Mt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && fo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Yu(e, t, n) {
    return (In & 21) === 0 ? (e.baseState && (e.baseState = !1, kt = !0), e.memoizedState = n) : (Ft(n, t) || (n = js(), Xe.lanes |= n, Dn |= n, e.baseState = !0), t);
  }
  function If(e, t) {
    var n = Ve;
    Ve = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = co.transition;
    co.transition = {};
    try {
      e(!1), t();
    } finally {
      Ve = n, co.transition = r;
    }
  }
  function Zu() {
    return Mt().memoizedState;
  }
  function Df(e, t, n) {
    var r = _n(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ju(e)) qu(t, n);
    else if (n = Tu(e, t, n, r), n !== null) {
      var l = mt();
      Ut(n, e, r, l), bu(n, t, r);
    }
  }
  function $f(e, t, n) {
    var r = _n(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Ju(e)) qu(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var o = t.lastRenderedState, u = i(o, n);
        if (l.hasEagerState = !0, l.eagerState = u, Ft(u, o)) {
          var c = t.interleaved;
          c === null ? (l.next = l, lo(t)) : (l.next = c.next, c.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Tu(e, t, l, r), n !== null && (l = mt(), Ut(n, e, r, l), bu(n, t, r));
    }
  }
  function Ju(e) {
    var t = e.alternate;
    return e === Xe || t !== null && t === Xe;
  }
  function qu(e, t) {
    Br = Il = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function bu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, ki(e, n);
    }
  }
  var Bl = { readContext: Lt, useCallback: ft, useContext: ft, useEffect: ft, useImperativeHandle: ft, useInsertionEffect: ft, useLayoutEffect: ft, useMemo: ft, useReducer: ft, useRef: ft, useState: ft, useDebugValue: ft, useDeferredValue: ft, useTransition: ft, useMutableSource: ft, useSyncExternalStore: ft, useId: ft, unstable_isNewReconciler: !1 }, Bf = { readContext: Lt, useCallback: function(e, t) {
    return Xt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Lt, useEffect: Vu, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Dl(
      4194308,
      4,
      Qu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Dl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Dl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Xt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Xt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Df.bind(null, Xe, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Xt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Bu, useDebugValue: go, useDeferredValue: function(e) {
    return Xt().memoizedState = e;
  }, useTransition: function() {
    var e = Bu(!1), t = e[0];
    return e = If.bind(null, e[1]), Xt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Xe, l = Xt();
    if (Ke) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), it === null) throw Error(s(349));
      (In & 30) !== 0 || Ou(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Vu(Iu.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Wr(9, Fu.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Xt(), t = it.identifierPrefix;
    if (Ke) {
      var n = nn, r = tn;
      n = (r & ~(1 << 32 - Ot(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ur++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Ff++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Uf = {
    readContext: Lt,
    useCallback: Gu,
    useContext: Lt,
    useEffect: yo,
    useImperativeHandle: Ku,
    useInsertionEffect: Wu,
    useLayoutEffect: Hu,
    useMemo: Xu,
    useReducer: mo,
    useRef: Uu,
    useState: function() {
      return mo(Vr);
    },
    useDebugValue: go,
    useDeferredValue: function(e) {
      var t = Mt();
      return Yu(t, tt.memoizedState, e);
    },
    useTransition: function() {
      var e = mo(Vr)[0], t = Mt().memoizedState;
      return [e, t];
    },
    useMutableSource: zu,
    useSyncExternalStore: Au,
    useId: Zu,
    unstable_isNewReconciler: !1
  }, Vf = { readContext: Lt, useCallback: Gu, useContext: Lt, useEffect: yo, useImperativeHandle: Ku, useInsertionEffect: Wu, useLayoutEffect: Hu, useMemo: Xu, useReducer: vo, useRef: Uu, useState: function() {
    return vo(Vr);
  }, useDebugValue: go, useDeferredValue: function(e) {
    var t = Mt();
    return tt === null ? t.memoizedState = e : Yu(t, tt.memoizedState, e);
  }, useTransition: function() {
    var e = vo(Vr)[0], t = Mt().memoizedState;
    return [e, t];
  }, useMutableSource: zu, useSyncExternalStore: Au, useId: Zu, unstable_isNewReconciler: !1 };
  function Dt(e, t) {
    if (e && e.defaultProps) {
      t = $({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ko(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : $({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ul = { isMounted: function(e) {
    return (e = e._reactInternals) ? Pn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), l = _n(e), i = ln(r, l);
    i.payload = t, n != null && (i.callback = n), t = wn(e, i, l), t !== null && (Ut(t, e, l, r), zl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), l = _n(e), i = ln(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = wn(e, i, l), t !== null && (Ut(t, e, l, r), zl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), r = _n(e), l = ln(n, r);
    l.tag = 2, t != null && (l.callback = t), t = wn(e, l, r), t !== null && (Ut(t, e, r, n), zl(t, e, r));
  } };
  function ea(e, t, n, r, l, i, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Rr(n, r) || !Rr(l, i) : !0;
  }
  function ta(e, t, n) {
    var r = !1, l = yn, i = t.contextType;
    return typeof i == "object" && i !== null ? i = Lt(i) : (l = gt(t) ? Mn : ct.current, r = t.contextTypes, i = (r = r != null) ? bn(e, l) : yn), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ul, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function na(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ul.enqueueReplaceState(t, t.state, null);
  }
  function wo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, io(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = Lt(i) : (i = gt(t) ? Mn : ct.current, l.context = bn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (ko(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Ul.enqueueReplaceState(l, l.state, null), Al(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function sr(e, t) {
    try {
      var n = "", r = t;
      do
        n += ye(r), r = r.return;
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
  var Wf = typeof WeakMap == "function" ? WeakMap : Map;
  function ra(e, t, n) {
    n = ln(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Xl || (Xl = !0, Io = r), So(e, t);
    }, n;
  }
  function la(e, t, n) {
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
  function ia(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Wf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = rd.bind(null, e, t, n), t.then(e, e));
  }
  function oa(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function sa(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = ln(-1, 1), t.tag = 2, wn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Hf = we.ReactCurrentOwner, kt = !1;
  function ht(e, t, n, r) {
    t.child = e === null ? Cu(t, null, n, r) : rr(t, e.child, n, r);
  }
  function ua(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return ir(t, l), r = po(e, t, n, r, i, l), n = ho(), e !== null && !kt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, on(e, t, l)) : (Ke && n && Yi(t), t.flags |= 1, ht(e, t, r, l), t.child);
  }
  function aa(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Ho(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, ca(e, t, i, r, l)) : (e = ei(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var o = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Rr, n(o, r) && e.ref === t.ref) return on(e, t, l);
    }
    return t.flags |= 1, e = Nn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ca(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Rr(i, r) && e.ref === t.ref) if (kt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (kt = !0);
      else return t.lanes = e.lanes, on(e, t, l);
    }
    return Eo(e, t, n, r, l);
  }
  function fa(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, We(ar, Nt), Nt |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, We(ar, Nt), Nt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, We(ar, Nt), Nt |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, We(ar, Nt), Nt |= r;
    return ht(e, t, l, n), t.child;
  }
  function da(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Eo(e, t, n, r, l) {
    var i = gt(n) ? Mn : ct.current;
    return i = bn(t, i), ir(t, l), n = po(e, t, n, r, i, l), r = ho(), e !== null && !kt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, on(e, t, l)) : (Ke && r && Yi(t), t.flags |= 1, ht(e, t, n, l), t.child);
  }
  function pa(e, t, n, r, l) {
    if (gt(n)) {
      var i = !0;
      jl(t);
    } else i = !1;
    if (ir(t, l), t.stateNode === null) Wl(e, t), ta(t, n, r), wo(t, n, r, l), r = !0;
    else if (e === null) {
      var o = t.stateNode, u = t.memoizedProps;
      o.props = u;
      var c = o.context, y = n.contextType;
      typeof y == "object" && y !== null ? y = Lt(y) : (y = gt(n) ? Mn : ct.current, y = bn(t, y));
      var P = n.getDerivedStateFromProps, M = typeof P == "function" || typeof o.getSnapshotBeforeUpdate == "function";
      M || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== r || c !== y) && na(t, o, r, y), kn = !1;
      var R = t.memoizedState;
      o.state = R, Al(t, r, o, l), c = t.memoizedState, u !== r || R !== c || yt.current || kn ? (typeof P == "function" && (ko(t, n, P, r), c = t.memoizedState), (u = kn || ea(t, n, u, r, R, c, y)) ? (M || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = c), o.props = r, o.state = c, o.context = y, r = u) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      o = t.stateNode, Ru(e, t), u = t.memoizedProps, y = t.type === t.elementType ? u : Dt(t.type, u), o.props = y, M = t.pendingProps, R = o.context, c = n.contextType, typeof c == "object" && c !== null ? c = Lt(c) : (c = gt(n) ? Mn : ct.current, c = bn(t, c));
      var V = n.getDerivedStateFromProps;
      (P = typeof V == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== M || R !== c) && na(t, o, r, c), kn = !1, R = t.memoizedState, o.state = R, Al(t, r, o, l);
      var G = t.memoizedState;
      u !== M || R !== G || yt.current || kn ? (typeof V == "function" && (ko(t, n, V, r), G = t.memoizedState), (y = kn || ea(t, n, y, r, R, G, c) || !1) ? (P || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, G, c), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, G, c)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = G), o.props = r, o.state = G, o.context = c, r = y) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return _o(e, t, n, r, i, l);
  }
  function _o(e, t, n, r, l, i) {
    da(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return l && gu(t, n, !1), on(e, t, i);
    r = t.stateNode, Hf.current = t;
    var u = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && o ? (t.child = rr(t, e.child, null, i), t.child = rr(t, null, u, i)) : ht(e, t, u, i), t.memoizedState = r.state, l && gu(t, n, !0), t.child;
  }
  function ha(e) {
    var t = e.stateNode;
    t.pendingContext ? vu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && vu(e, t.context, !1), oo(e, t.containerInfo);
  }
  function ma(e, t, n, r, l) {
    return nr(), bi(l), t.flags |= 256, ht(e, t, n, r), t.child;
  }
  var jo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function No(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function va(e, t, n) {
    var r = t.pendingProps, l = Ge.current, i = !1, o = (t.flags & 128) !== 0, u;
    if ((u = o) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), We(Ge, l & 1), e === null)
      return qi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = { mode: "hidden", children: o }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = ti(o, r, 0, null), e = Vn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = No(n), t.memoizedState = jo, e) : Co(t, o));
    if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return Qf(e, t, o, r, u, l, n);
    if (i) {
      i = r.fallback, o = t.mode, l = e.child, u = l.sibling;
      var c = { mode: "hidden", children: r.children };
      return (o & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = c, t.deletions = null) : (r = Nn(l, c), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? i = Nn(u, i) : (i = Vn(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? No(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = jo, r;
    }
    return i = e.child, e = i.sibling, r = Nn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Co(e, t) {
    return t = ti({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Vl(e, t, n, r) {
    return r !== null && bi(r), rr(t, e.child, null, n), e = Co(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Qf(e, t, n, r, l, i, o) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = xo(Error(s(422))), Vl(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = ti({ mode: "visible", children: r.children }, l, 0, null), i = Vn(i, l, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && rr(t, e.child, null, o), t.child.memoizedState = No(o), t.memoizedState = jo, i);
    if ((t.mode & 1) === 0) return Vl(e, t, o, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
      return r = u, i = Error(s(419)), r = xo(i, r, void 0), Vl(e, t, o, r);
    }
    if (u = (o & e.childLanes) !== 0, kt || u) {
      if (r = it, r !== null) {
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
        l = (l & (r.suspendedLanes | o)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, rn(e, l), Ut(r, e, l, -1));
      }
      return Wo(), r = xo(Error(s(421))), Vl(e, t, o, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ld.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, jt = mn(l.nextSibling), _t = t, Ke = !0, It = null, e !== null && (Rt[Pt++] = tn, Rt[Pt++] = nn, Rt[Pt++] = zn, tn = e.id, nn = e.overflow, zn = t), t = Co(t, r.children), t.flags |= 4096, t);
  }
  function ya(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), ro(e.return, t, n);
  }
  function To(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function ga(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (ht(e, t, r.children, n), r = Ge.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ya(e, n, t);
        else if (e.tag === 19) ya(e, n, t);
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
    if (We(Ge, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Ol(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), To(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Ol(e) === null) {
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
  function Wl(e, t) {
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
  function Kf(e, t, n) {
    switch (t.tag) {
      case 3:
        ha(t), nr();
        break;
      case 5:
        Mu(t);
        break;
      case 1:
        gt(t.type) && jl(t);
        break;
      case 4:
        oo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        We(Ll, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (We(Ge, Ge.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? va(e, t, n) : (We(Ge, Ge.current & 1), e = on(e, t, n), e !== null ? e.sibling : null);
        We(Ge, Ge.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return ga(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), We(Ge, Ge.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, fa(e, t, n);
    }
    return on(e, t, n);
  }
  var ka, Ro, wa, xa;
  ka = function(e, t) {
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
  }, wa = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, Fn(Gt.current);
      var i = null;
      switch (n) {
        case "input":
          l = ae(e, l), r = ae(e, r), i = [];
          break;
        case "select":
          l = $({}, l, { value: void 0 }), r = $({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = je(e, l), r = je(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Sl);
      }
      rt(n, r);
      var o;
      n = null;
      for (y in l) if (!r.hasOwnProperty(y) && l.hasOwnProperty(y) && l[y] != null) if (y === "style") {
        var u = l[y];
        for (o in u) u.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
      } else y !== "dangerouslySetInnerHTML" && y !== "children" && y !== "suppressContentEditableWarning" && y !== "suppressHydrationWarning" && y !== "autoFocus" && (w.hasOwnProperty(y) ? i || (i = []) : (i = i || []).push(y, null));
      for (y in r) {
        var c = r[y];
        if (u = l?.[y], r.hasOwnProperty(y) && c !== u && (c != null || u != null)) if (y === "style") if (u) {
          for (o in u) !u.hasOwnProperty(o) || c && c.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
          for (o in c) c.hasOwnProperty(o) && u[o] !== c[o] && (n || (n = {}), n[o] = c[o]);
        } else n || (i || (i = []), i.push(
          y,
          n
        )), n = c;
        else y === "dangerouslySetInnerHTML" ? (c = c ? c.__html : void 0, u = u ? u.__html : void 0, c != null && u !== c && (i = i || []).push(y, c)) : y === "children" ? typeof c != "string" && typeof c != "number" || (i = i || []).push(y, "" + c) : y !== "suppressContentEditableWarning" && y !== "suppressHydrationWarning" && (w.hasOwnProperty(y) ? (c != null && y === "onScroll" && He("scroll", e), i || u === c || (i = [])) : (i = i || []).push(y, c));
      }
      n && (i = i || []).push("style", n);
      var y = i;
      (t.updateQueue = y) && (t.flags |= 4);
    }
  }, xa = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Hr(e, t) {
    if (!Ke) switch (e.tailMode) {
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
  function dt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Gf(e, t, n) {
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
        return dt(t), null;
      case 1:
        return gt(t.type) && _l(), dt(t), null;
      case 3:
        return r = t.stateNode, or(), Qe(yt), Qe(ct), ao(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Rl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, It !== null && (Bo(It), It = null))), Ro(e, t), dt(t), null;
      case 5:
        so(t);
        var l = Fn($r.current);
        if (n = t.type, e !== null && t.stateNode != null) wa(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return dt(t), null;
          }
          if (e = Fn(Gt.current), Rl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Kt] = t, r[Ar] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                He("cancel", r), He("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                He("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Lr.length; l++) He(Lr[l], r);
                break;
              case "source":
                He("error", r);
                break;
              case "img":
              case "image":
              case "link":
                He(
                  "error",
                  r
                ), He("load", r);
                break;
              case "details":
                He("toggle", r);
                break;
              case "input":
                H(r, i), He("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, He("invalid", r);
                break;
              case "textarea":
                N(r, i), He("invalid", r);
            }
            rt(n, i), l = null;
            for (var o in i) if (i.hasOwnProperty(o)) {
              var u = i[o];
              o === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && xl(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && xl(
                r.textContent,
                u,
                e
              ), l = ["children", "" + u]) : w.hasOwnProperty(o) && u != null && o === "onScroll" && He("scroll", r);
            }
            switch (n) {
              case "input":
                Z(r), se(r, i, !0);
                break;
              case "textarea":
                Z(r), vt(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = Sl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = et(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[Kt] = t, e[Ar] = r, ka(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (o = st(n, r), n) {
                case "dialog":
                  He("cancel", e), He("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  He("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Lr.length; l++) He(Lr[l], e);
                  l = r;
                  break;
                case "source":
                  He("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  He(
                    "error",
                    e
                  ), He("load", e), l = r;
                  break;
                case "details":
                  He("toggle", e), l = r;
                  break;
                case "input":
                  H(e, r), l = ae(e, r), He("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = $({}, r, { value: void 0 }), He("invalid", e);
                  break;
                case "textarea":
                  N(e, r), l = je(e, r), He("invalid", e);
                  break;
                default:
                  l = r;
              }
              rt(n, l), u = l;
              for (i in u) if (u.hasOwnProperty(i)) {
                var c = u[i];
                i === "style" ? Se(e, c) : i === "dangerouslySetInnerHTML" ? (c = c ? c.__html : void 0, c != null && Ct(e, c)) : i === "children" ? typeof c == "string" ? (n !== "textarea" || c !== "") && Vt(e, c) : typeof c == "number" && Vt(e, "" + c) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (w.hasOwnProperty(i) ? c != null && i === "onScroll" && He("scroll", e) : c != null && ie(e, i, c, o));
              }
              switch (n) {
                case "input":
                  Z(e), se(e, r, !1);
                  break;
                case "textarea":
                  Z(e), vt(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + pe(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? ze(e, !!r.multiple, i, !1) : r.defaultValue != null && ze(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Sl);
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
        return dt(t), null;
      case 6:
        if (e && t.stateNode != null) xa(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = Fn($r.current), Fn(Gt.current), Rl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Kt] = t, (i = r.nodeValue !== n) && (e = _t, e !== null)) switch (e.tag) {
              case 3:
                xl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && xl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Kt] = t, t.stateNode = r;
        }
        return dt(t), null;
      case 13:
        if (Qe(Ge), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ke && jt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) _u(), nr(), t.flags |= 98560, i = !1;
          else if (i = Rl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Kt] = t;
            } else nr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            dt(t), i = !1;
          } else It !== null && (Bo(It), It = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ge.current & 1) !== 0 ? nt === 0 && (nt = 3) : Wo())), t.updateQueue !== null && (t.flags |= 4), dt(t), null);
      case 4:
        return or(), Ro(e, t), e === null && Mr(t.stateNode.containerInfo), dt(t), null;
      case 10:
        return no(t.type._context), dt(t), null;
      case 17:
        return gt(t.type) && _l(), dt(t), null;
      case 19:
        if (Qe(Ge), i = t.memoizedState, i === null) return dt(t), null;
        if (r = (t.flags & 128) !== 0, o = i.rendering, o === null) if (r) Hr(i, !1);
        else {
          if (nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (o = Ol(e), o !== null) {
              for (t.flags |= 128, Hr(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return We(Ge, Ge.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Je() > cr && (t.flags |= 128, r = !0, Hr(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Ol(o), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Hr(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !Ke) return dt(t), null;
          } else 2 * Je() - i.renderingStartTime > cr && n !== 1073741824 && (t.flags |= 128, r = !0, Hr(i, !1), t.lanes = 4194304);
          i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Je(), t.sibling = null, n = Ge.current, We(Ge, r ? n & 1 | 2 : n & 1), t) : (dt(t), null);
      case 22:
      case 23:
        return Vo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (Nt & 1073741824) !== 0 && (dt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Xf(e, t) {
    switch (Zi(t), t.tag) {
      case 1:
        return gt(t.type) && _l(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return or(), Qe(yt), Qe(ct), ao(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return so(t), null;
      case 13:
        if (Qe(Ge), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          nr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Qe(Ge), null;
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
  var Hl = !1, pt = !1, Yf = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function ur(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ze(e, t, r);
    }
    else n.current = null;
  }
  function Po(e, t, n) {
    try {
      n();
    } catch (r) {
      Ze(e, t, r);
    }
  }
  var Sa = !1;
  function Zf(e, t) {
    if (Ui = cl, e = eu(), zi(e)) {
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
          var o = 0, u = -1, c = -1, y = 0, P = 0, M = e, R = null;
          t: for (; ; ) {
            for (var V; M !== n || l !== 0 && M.nodeType !== 3 || (u = o + l), M !== i || r !== 0 && M.nodeType !== 3 || (c = o + r), M.nodeType === 3 && (o += M.nodeValue.length), (V = M.firstChild) !== null; )
              R = M, M = V;
            for (; ; ) {
              if (M === e) break t;
              if (R === n && ++y === l && (u = o), R === i && ++P === r && (c = o), (V = M.nextSibling) !== null) break;
              M = R, R = M.parentNode;
            }
            M = V;
          }
          n = u === -1 || c === -1 ? null : { start: u, end: c };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Vi = { focusedElem: e, selectionRange: n }, cl = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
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
              var Y = G.memoizedProps, qe = G.memoizedState, m = t.stateNode, d = m.getSnapshotBeforeUpdate(t.elementType === t.type ? Y : Dt(t.type, Y), qe);
              m.__reactInternalSnapshotBeforeUpdate = d;
            }
            break;
          case 3:
            var v = t.stateNode.containerInfo;
            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (O) {
        Ze(t, t.return, O);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return G = Sa, Sa = !1, G;
  }
  function Qr(e, t, n) {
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
  function Ql(e, t) {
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
  function Ea(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ea(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Kt], delete t[Ar], delete t[Ki], delete t[Mf], delete t[zf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function _a(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ja(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || _a(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Mo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Sl));
    else if (r !== 4 && (e = e.child, e !== null)) for (Mo(e, t, n), e = e.sibling; e !== null; ) Mo(e, t, n), e = e.sibling;
  }
  function zo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (zo(e, t, n), e = e.sibling; e !== null; ) zo(e, t, n), e = e.sibling;
  }
  var ut = null, $t = !1;
  function xn(e, t, n) {
    for (n = n.child; n !== null; ) Na(e, t, n), n = n.sibling;
  }
  function Na(e, t, n) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function") try {
      Qt.onCommitFiberUnmount(ll, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        pt || ur(n, t);
      case 6:
        var r = ut, l = $t;
        ut = null, xn(e, t, n), ut = r, $t = l, ut !== null && ($t ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
        break;
      case 18:
        ut !== null && ($t ? (e = ut, n = n.stateNode, e.nodeType === 8 ? Qi(e.parentNode, n) : e.nodeType === 1 && Qi(e, n), Er(e)) : Qi(ut, n.stateNode));
        break;
      case 4:
        r = ut, l = $t, ut = n.stateNode.containerInfo, $t = !0, xn(e, t, n), ut = r, $t = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!pt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, o = i.destroy;
            i = i.tag, o !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Po(n, t, o), l = l.next;
          } while (l !== r);
        }
        xn(e, t, n);
        break;
      case 1:
        if (!pt && (ur(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (u) {
          Ze(n, t, u);
        }
        xn(e, t, n);
        break;
      case 21:
        xn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (pt = (r = pt) || n.memoizedState !== null, xn(e, t, n), pt = r) : xn(e, t, n);
        break;
      default:
        xn(e, t, n);
    }
  }
  function Ca(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Yf()), t.forEach(function(r) {
        var l = id.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function Bt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, o = t, u = o;
        e: for (; u !== null; ) {
          switch (u.tag) {
            case 5:
              ut = u.stateNode, $t = !1;
              break e;
            case 3:
              ut = u.stateNode.containerInfo, $t = !0;
              break e;
            case 4:
              ut = u.stateNode.containerInfo, $t = !0;
              break e;
          }
          u = u.return;
        }
        if (ut === null) throw Error(s(160));
        Na(i, o, l), ut = null, $t = !1;
        var c = l.alternate;
        c !== null && (c.return = null), l.return = null;
      } catch (y) {
        Ze(l, t, y);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Ta(t, e), t = t.sibling;
  }
  function Ta(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Bt(t, e), Yt(e), r & 4) {
          try {
            Qr(3, e, e.return), Ql(3, e);
          } catch (Y) {
            Ze(e, e.return, Y);
          }
          try {
            Qr(5, e, e.return);
          } catch (Y) {
            Ze(e, e.return, Y);
          }
        }
        break;
      case 1:
        Bt(t, e), Yt(e), r & 512 && n !== null && ur(n, n.return);
        break;
      case 5:
        if (Bt(t, e), Yt(e), r & 512 && n !== null && ur(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Vt(l, "");
          } catch (Y) {
            Ze(e, e.return, Y);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, o = n !== null ? n.memoizedProps : i, u = e.type, c = e.updateQueue;
          if (e.updateQueue = null, c !== null) try {
            u === "input" && i.type === "radio" && i.name != null && J(l, i), st(u, o);
            var y = st(u, i);
            for (o = 0; o < c.length; o += 2) {
              var P = c[o], M = c[o + 1];
              P === "style" ? Se(l, M) : P === "dangerouslySetInnerHTML" ? Ct(l, M) : P === "children" ? Vt(l, M) : ie(l, P, M, y);
            }
            switch (u) {
              case "input":
                X(l, i);
                break;
              case "textarea":
                Re(l, i);
                break;
              case "select":
                var R = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var V = i.value;
                V != null ? ze(l, !!i.multiple, V, !1) : R !== !!i.multiple && (i.defaultValue != null ? ze(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : ze(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[Ar] = i;
          } catch (Y) {
            Ze(e, e.return, Y);
          }
        }
        break;
      case 6:
        if (Bt(t, e), Yt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (Y) {
            Ze(e, e.return, Y);
          }
        }
        break;
      case 3:
        if (Bt(t, e), Yt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Er(t.containerInfo);
        } catch (Y) {
          Ze(e, e.return, Y);
        }
        break;
      case 4:
        Bt(t, e), Yt(e);
        break;
      case 13:
        Bt(t, e), Yt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Fo = Je())), r & 4 && Ca(e);
        break;
      case 22:
        if (P = n !== null && n.memoizedState !== null, e.mode & 1 ? (pt = (y = pt) || P, Bt(t, e), pt = y) : Bt(t, e), Yt(e), r & 8192) {
          if (y = e.memoizedState !== null, (e.stateNode.isHidden = y) && !P && (e.mode & 1) !== 0) for (K = e, P = e.child; P !== null; ) {
            for (M = K = P; K !== null; ) {
              switch (R = K, V = R.child, R.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Qr(4, R, R.return);
                  break;
                case 1:
                  ur(R, R.return);
                  var G = R.stateNode;
                  if (typeof G.componentWillUnmount == "function") {
                    r = R, n = R.return;
                    try {
                      t = r, G.props = t.memoizedProps, G.state = t.memoizedState, G.componentWillUnmount();
                    } catch (Y) {
                      Ze(r, n, Y);
                    }
                  }
                  break;
                case 5:
                  ur(R, R.return);
                  break;
                case 22:
                  if (R.memoizedState !== null) {
                    La(M);
                    continue;
                  }
              }
              V !== null ? (V.return = R, K = V) : La(M);
            }
            P = P.sibling;
          }
          e: for (P = null, M = e; ; ) {
            if (M.tag === 5) {
              if (P === null) {
                P = M;
                try {
                  l = M.stateNode, y ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = M.stateNode, c = M.memoizedProps.style, o = c != null && c.hasOwnProperty("display") ? c.display : null, u.style.display = Be("display", o));
                } catch (Y) {
                  Ze(e, e.return, Y);
                }
              }
            } else if (M.tag === 6) {
              if (P === null) try {
                M.stateNode.nodeValue = y ? "" : M.memoizedProps;
              } catch (Y) {
                Ze(e, e.return, Y);
              }
            } else if ((M.tag !== 22 && M.tag !== 23 || M.memoizedState === null || M === e) && M.child !== null) {
              M.child.return = M, M = M.child;
              continue;
            }
            if (M === e) break e;
            for (; M.sibling === null; ) {
              if (M.return === null || M.return === e) break e;
              P === M && (P = null), M = M.return;
            }
            P === M && (P = null), M.sibling.return = M.return, M = M.sibling;
          }
        }
        break;
      case 19:
        Bt(t, e), Yt(e), r & 4 && Ca(e);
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
            if (_a(n)) {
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
            r.flags & 32 && (Vt(l, ""), r.flags &= -33);
            var i = ja(e);
            zo(e, i, l);
            break;
          case 3:
          case 4:
            var o = r.stateNode.containerInfo, u = ja(e);
            Mo(e, u, o);
            break;
          default:
            throw Error(s(161));
        }
      } catch (c) {
        Ze(e, e.return, c);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Jf(e, t, n) {
    K = e, Ra(e);
  }
  function Ra(e, t, n) {
    for (var r = (e.mode & 1) !== 0; K !== null; ) {
      var l = K, i = l.child;
      if (l.tag === 22 && r) {
        var o = l.memoizedState !== null || Hl;
        if (!o) {
          var u = l.alternate, c = u !== null && u.memoizedState !== null || pt;
          u = Hl;
          var y = pt;
          if (Hl = o, (pt = c) && !y) for (K = l; K !== null; ) o = K, c = o.child, o.tag === 22 && o.memoizedState !== null ? Ma(l) : c !== null ? (c.return = o, K = c) : Ma(l);
          for (; i !== null; ) K = i, Ra(i), i = i.sibling;
          K = l, Hl = u, pt = y;
        }
        Pa(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, K = i) : Pa(e);
    }
  }
  function Pa(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              pt || Ql(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !pt) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Dt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Lu(t, i, r);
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
                Lu(t, o, n);
              }
              break;
            case 5:
              var u = t.stateNode;
              if (n === null && t.flags & 4) {
                n = u;
                var c = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    c.autoFocus && n.focus();
                    break;
                  case "img":
                    c.src && (n.src = c.src);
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
                var y = t.alternate;
                if (y !== null) {
                  var P = y.memoizedState;
                  if (P !== null) {
                    var M = P.dehydrated;
                    M !== null && Er(M);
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
          pt || t.flags & 512 && Lo(t);
        } catch (R) {
          Ze(t, t.return, R);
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
  function La(e) {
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
  function Ma(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ql(4, t);
            } catch (c) {
              Ze(t, n, c);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (c) {
                Ze(t, l, c);
              }
            }
            var i = t.return;
            try {
              Lo(t);
            } catch (c) {
              Ze(t, i, c);
            }
            break;
          case 5:
            var o = t.return;
            try {
              Lo(t);
            } catch (c) {
              Ze(t, o, c);
            }
        }
      } catch (c) {
        Ze(t, t.return, c);
      }
      if (t === e) {
        K = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        u.return = t.return, K = u;
        break;
      }
      K = t.return;
    }
  }
  var qf = Math.ceil, Kl = we.ReactCurrentDispatcher, Ao = we.ReactCurrentOwner, zt = we.ReactCurrentBatchConfig, Oe = 0, it = null, be = null, at = 0, Nt = 0, ar = vn(0), nt = 0, Kr = null, Dn = 0, Gl = 0, Oo = 0, Gr = null, wt = null, Fo = 0, cr = 1 / 0, sn = null, Xl = !1, Io = null, Sn = null, Yl = !1, En = null, Zl = 0, Xr = 0, Do = null, Jl = -1, ql = 0;
  function mt() {
    return (Oe & 6) !== 0 ? Je() : Jl !== -1 ? Jl : Jl = Je();
  }
  function _n(e) {
    return (e.mode & 1) === 0 ? 1 : (Oe & 2) !== 0 && at !== 0 ? at & -at : Of.transition !== null ? (ql === 0 && (ql = js()), ql) : (e = Ve, e !== 0 || (e = window.event, e = e === void 0 ? 16 : As(e.type)), e);
  }
  function Ut(e, t, n, r) {
    if (50 < Xr) throw Xr = 0, Do = null, Error(s(185));
    gr(e, n, r), ((Oe & 2) === 0 || e !== it) && (e === it && ((Oe & 2) === 0 && (Gl |= n), nt === 4 && jn(e, at)), xt(e, r), n === 1 && Oe === 0 && (t.mode & 1) === 0 && (cr = Je() + 500, Nl && gn()));
  }
  function xt(e, t) {
    var n = e.callbackNode;
    Ac(e, t);
    var r = sl(e, e === it ? at : 0);
    if (r === 0) n !== null && Ss(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ss(n), t === 1) e.tag === 0 ? Af(Aa.bind(null, e)) : ku(Aa.bind(null, e)), Pf(function() {
        (Oe & 6) === 0 && gn();
      }), n = null;
      else {
        switch (Ns(r)) {
          case 1:
            n = vi;
            break;
          case 4:
            n = Es;
            break;
          case 16:
            n = rl;
            break;
          case 536870912:
            n = _s;
            break;
          default:
            n = rl;
        }
        n = Va(n, za.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function za(e, t) {
    if (Jl = -1, ql = 0, (Oe & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (fr() && e.callbackNode !== n) return null;
    var r = sl(e, e === it ? at : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = bl(e, r);
    else {
      t = r;
      var l = Oe;
      Oe |= 2;
      var i = Fa();
      (it !== e || at !== t) && (sn = null, cr = Je() + 500, Bn(e, t));
      do
        try {
          td();
          break;
        } catch (u) {
          Oa(e, u);
        }
      while (!0);
      to(), Kl.current = i, Oe = l, be !== null ? t = 0 : (it = null, at = 0, t = nt);
    }
    if (t !== 0) {
      if (t === 2 && (l = yi(e), l !== 0 && (r = l, t = $o(e, l))), t === 1) throw n = Kr, Bn(e, 0), jn(e, r), xt(e, Je()), n;
      if (t === 6) jn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !bf(l) && (t = bl(e, r), t === 2 && (i = yi(e), i !== 0 && (r = i, t = $o(e, i))), t === 1)) throw n = Kr, Bn(e, 0), jn(e, r), xt(e, Je()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            Un(e, wt, sn);
            break;
          case 3:
            if (jn(e, r), (r & 130023424) === r && (t = Fo + 500 - Je(), 10 < t)) {
              if (sl(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                mt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Hi(Un.bind(null, e, wt, sn), t);
              break;
            }
            Un(e, wt, sn);
            break;
          case 4:
            if (jn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var o = 31 - Ot(r);
              i = 1 << o, o = t[o], o > l && (l = o), r &= ~i;
            }
            if (r = l, r = Je() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * qf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Hi(Un.bind(null, e, wt, sn), r);
              break;
            }
            Un(e, wt, sn);
            break;
          case 5:
            Un(e, wt, sn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return xt(e, Je()), e.callbackNode === n ? za.bind(null, e) : null;
  }
  function $o(e, t) {
    var n = Gr;
    return e.current.memoizedState.isDehydrated && (Bn(e, t).flags |= 256), e = bl(e, t), e !== 2 && (t = wt, wt = n, t !== null && Bo(t)), e;
  }
  function Bo(e) {
    wt === null ? wt = e : wt.push.apply(wt, e);
  }
  function bf(e) {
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
  function jn(e, t) {
    for (t &= ~Oo, t &= ~Gl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Ot(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Aa(e) {
    if ((Oe & 6) !== 0) throw Error(s(327));
    fr();
    var t = sl(e, 0);
    if ((t & 1) === 0) return xt(e, Je()), null;
    var n = bl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = yi(e);
      r !== 0 && (t = r, n = $o(e, r));
    }
    if (n === 1) throw n = Kr, Bn(e, 0), jn(e, t), xt(e, Je()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Un(e, wt, sn), xt(e, Je()), null;
  }
  function Uo(e, t) {
    var n = Oe;
    Oe |= 1;
    try {
      return e(t);
    } finally {
      Oe = n, Oe === 0 && (cr = Je() + 500, Nl && gn());
    }
  }
  function $n(e) {
    En !== null && En.tag === 0 && (Oe & 6) === 0 && fr();
    var t = Oe;
    Oe |= 1;
    var n = zt.transition, r = Ve;
    try {
      if (zt.transition = null, Ve = 1, e) return e();
    } finally {
      Ve = r, zt.transition = n, Oe = t, (Oe & 6) === 0 && gn();
    }
  }
  function Vo() {
    Nt = ar.current, Qe(ar);
  }
  function Bn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Rf(n)), be !== null) for (n = be.return; n !== null; ) {
      var r = n;
      switch (Zi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && _l();
          break;
        case 3:
          or(), Qe(yt), Qe(ct), ao();
          break;
        case 5:
          so(r);
          break;
        case 4:
          or();
          break;
        case 13:
          Qe(Ge);
          break;
        case 19:
          Qe(Ge);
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
    if (it = e, be = e = Nn(e.current, null), at = Nt = t, nt = 0, Kr = null, Oo = Gl = Dn = 0, wt = Gr = null, On !== null) {
      for (t = 0; t < On.length; t++) if (n = On[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var o = i.next;
          i.next = l, r.next = o;
        }
        n.pending = r;
      }
      On = null;
    }
    return e;
  }
  function Oa(e, t) {
    do {
      var n = be;
      try {
        if (to(), Fl.current = Bl, Il) {
          for (var r = Xe.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Il = !1;
        }
        if (In = 0, lt = tt = Xe = null, Br = !1, Ur = 0, Ao.current = null, n === null || n.return === null) {
          nt = 1, Kr = t, be = null;
          break;
        }
        e: {
          var i = e, o = n.return, u = n, c = t;
          if (t = at, u.flags |= 32768, c !== null && typeof c == "object" && typeof c.then == "function") {
            var y = c, P = u, M = P.tag;
            if ((P.mode & 1) === 0 && (M === 0 || M === 11 || M === 15)) {
              var R = P.alternate;
              R ? (P.updateQueue = R.updateQueue, P.memoizedState = R.memoizedState, P.lanes = R.lanes) : (P.updateQueue = null, P.memoizedState = null);
            }
            var V = oa(o);
            if (V !== null) {
              V.flags &= -257, sa(V, o, u, i, t), V.mode & 1 && ia(i, y, t), t = V, c = y;
              var G = t.updateQueue;
              if (G === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(c), t.updateQueue = Y;
              } else G.add(c);
              break e;
            } else {
              if ((t & 1) === 0) {
                ia(i, y, t), Wo();
                break e;
              }
              c = Error(s(426));
            }
          } else if (Ke && u.mode & 1) {
            var qe = oa(o);
            if (qe !== null) {
              (qe.flags & 65536) === 0 && (qe.flags |= 256), sa(qe, o, u, i, t), bi(sr(c, u));
              break e;
            }
          }
          i = c = sr(c, u), nt !== 4 && (nt = 2), Gr === null ? Gr = [i] : Gr.push(i), i = o;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var m = ra(i, c, t);
                Pu(i, m);
                break e;
              case 1:
                u = c;
                var d = i.type, v = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof d.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Sn === null || !Sn.has(v)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var O = la(i, u, t);
                  Pu(i, O);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Da(n);
      } catch (b) {
        t = b, be === n && n !== null && (be = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Fa() {
    var e = Kl.current;
    return Kl.current = Bl, e === null ? Bl : e;
  }
  function Wo() {
    (nt === 0 || nt === 3 || nt === 2) && (nt = 4), it === null || (Dn & 268435455) === 0 && (Gl & 268435455) === 0 || jn(it, at);
  }
  function bl(e, t) {
    var n = Oe;
    Oe |= 2;
    var r = Fa();
    (it !== e || at !== t) && (sn = null, Bn(e, t));
    do
      try {
        ed();
        break;
      } catch (l) {
        Oa(e, l);
      }
    while (!0);
    if (to(), Oe = n, Kl.current = r, be !== null) throw Error(s(261));
    return it = null, at = 0, nt;
  }
  function ed() {
    for (; be !== null; ) Ia(be);
  }
  function td() {
    for (; be !== null && !jc(); ) Ia(be);
  }
  function Ia(e) {
    var t = Ua(e.alternate, e, Nt);
    e.memoizedProps = e.pendingProps, t === null ? Da(e) : be = t, Ao.current = null;
  }
  function Da(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Gf(n, t, Nt), n !== null) {
          be = n;
          return;
        }
      } else {
        if (n = Xf(n, t), n !== null) {
          n.flags &= 32767, be = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          nt = 6, be = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        be = t;
        return;
      }
      be = t = e;
    } while (t !== null);
    nt === 0 && (nt = 5);
  }
  function Un(e, t, n) {
    var r = Ve, l = zt.transition;
    try {
      zt.transition = null, Ve = 1, nd(e, t, n, r);
    } finally {
      zt.transition = l, Ve = r;
    }
    return null;
  }
  function nd(e, t, n, r) {
    do
      fr();
    while (En !== null);
    if ((Oe & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (Oc(e, i), e === it && (be = it = null, at = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Yl || (Yl = !0, Va(rl, function() {
      return fr(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = zt.transition, zt.transition = null;
      var o = Ve;
      Ve = 1;
      var u = Oe;
      Oe |= 4, Ao.current = null, Zf(e, n), Ta(n, e), Sf(Vi), cl = !!Ui, Vi = Ui = null, e.current = n, Jf(n), Nc(), Oe = u, Ve = o, zt.transition = i;
    } else e.current = n;
    if (Yl && (Yl = !1, En = e, Zl = l), i = e.pendingLanes, i === 0 && (Sn = null), Rc(n.stateNode), xt(e, Je()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Xl) throw Xl = !1, e = Io, Io = null, e;
    return (Zl & 1) !== 0 && e.tag !== 0 && fr(), i = e.pendingLanes, (i & 1) !== 0 ? e === Do ? Xr++ : (Xr = 0, Do = e) : Xr = 0, gn(), null;
  }
  function fr() {
    if (En !== null) {
      var e = Ns(Zl), t = zt.transition, n = Ve;
      try {
        if (zt.transition = null, Ve = 16 > e ? 16 : e, En === null) var r = !1;
        else {
          if (e = En, En = null, Zl = 0, (Oe & 6) !== 0) throw Error(s(331));
          var l = Oe;
          for (Oe |= 4, K = e.current; K !== null; ) {
            var i = K, o = i.child;
            if ((K.flags & 16) !== 0) {
              var u = i.deletions;
              if (u !== null) {
                for (var c = 0; c < u.length; c++) {
                  var y = u[c];
                  for (K = y; K !== null; ) {
                    var P = K;
                    switch (P.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qr(8, P, i);
                    }
                    var M = P.child;
                    if (M !== null) M.return = P, K = M;
                    else for (; K !== null; ) {
                      P = K;
                      var R = P.sibling, V = P.return;
                      if (Ea(P), P === y) {
                        K = null;
                        break;
                      }
                      if (R !== null) {
                        R.return = V, K = R;
                        break;
                      }
                      K = V;
                    }
                  }
                }
                var G = i.alternate;
                if (G !== null) {
                  var Y = G.child;
                  if (Y !== null) {
                    G.child = null;
                    do {
                      var qe = Y.sibling;
                      Y.sibling = null, Y = qe;
                    } while (Y !== null);
                  }
                }
                K = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && o !== null) o.return = i, K = o;
            else e: for (; K !== null; ) {
              if (i = K, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Qr(9, i, i.return);
              }
              var m = i.sibling;
              if (m !== null) {
                m.return = i.return, K = m;
                break e;
              }
              K = i.return;
            }
          }
          var d = e.current;
          for (K = d; K !== null; ) {
            o = K;
            var v = o.child;
            if ((o.subtreeFlags & 2064) !== 0 && v !== null) v.return = o, K = v;
            else e: for (o = d; K !== null; ) {
              if (u = K, (u.flags & 2048) !== 0) try {
                switch (u.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ql(9, u);
                }
              } catch (b) {
                Ze(u, u.return, b);
              }
              if (u === o) {
                K = null;
                break e;
              }
              var O = u.sibling;
              if (O !== null) {
                O.return = u.return, K = O;
                break e;
              }
              K = u.return;
            }
          }
          if (Oe = l, gn(), Qt && typeof Qt.onPostCommitFiberRoot == "function") try {
            Qt.onPostCommitFiberRoot(ll, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ve = n, zt.transition = t;
      }
    }
    return !1;
  }
  function $a(e, t, n) {
    t = sr(n, t), t = ra(e, t, 1), e = wn(e, t, 1), t = mt(), e !== null && (gr(e, 1, t), xt(e, t));
  }
  function Ze(e, t, n) {
    if (e.tag === 3) $a(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        $a(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Sn === null || !Sn.has(r))) {
          e = sr(n, e), e = la(t, e, 1), t = wn(t, e, 1), e = mt(), t !== null && (gr(t, 1, e), xt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function rd(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, it === e && (at & n) === n && (nt === 4 || nt === 3 && (at & 130023424) === at && 500 > Je() - Fo ? Bn(e, 0) : Oo |= n), xt(e, t);
  }
  function Ba(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ol, ol <<= 1, (ol & 130023424) === 0 && (ol = 4194304)));
    var n = mt();
    e = rn(e, t), e !== null && (gr(e, t, n), xt(e, n));
  }
  function ld(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ba(e, n);
  }
  function id(e, t) {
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
    r !== null && r.delete(t), Ba(e, n);
  }
  var Ua;
  Ua = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || yt.current) kt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return kt = !1, Kf(e, t, n);
      kt = (e.flags & 131072) !== 0;
    }
    else kt = !1, Ke && (t.flags & 1048576) !== 0 && wu(t, Tl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Wl(e, t), e = t.pendingProps;
        var l = bn(t, ct.current);
        ir(t, n), l = po(null, t, r, e, l, n);
        var i = ho();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, gt(r) ? (i = !0, jl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, io(t), l.updater = Ul, t.stateNode = l, l._reactInternals = t, wo(t, r, e, n), t = _o(null, t, r, !0, i, n)) : (t.tag = 0, Ke && i && Yi(t), ht(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Wl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = sd(r), e = Dt(r, e), l) {
            case 0:
              t = Eo(null, t, r, e, n);
              break e;
            case 1:
              t = pa(null, t, r, e, n);
              break e;
            case 11:
              t = ua(null, t, r, e, n);
              break e;
            case 14:
              t = aa(null, t, r, Dt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Dt(r, l), pa(e, t, r, l, n);
      case 3:
        e: {
          if (ha(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Ru(e, t), Al(t, r, null, n);
          var o = t.memoizedState;
          if (r = o.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = sr(Error(s(423)), t), t = ma(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = sr(Error(s(424)), t), t = ma(e, t, r, n, l);
            break e;
          } else for (jt = mn(t.stateNode.containerInfo.firstChild), _t = t, Ke = !0, It = null, n = Cu(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return Mu(t), e === null && qi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = l.children, Wi(r, l) ? o = null : i !== null && Wi(r, i) && (t.flags |= 32), da(e, t), ht(e, t, o, n), t.child;
      case 6:
        return e === null && qi(t), null;
      case 13:
        return va(e, t, n);
      case 4:
        return oo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = rr(t, null, r, n) : ht(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Dt(r, l), ua(e, t, r, l, n);
      case 7:
        return ht(e, t, t.pendingProps, n), t.child;
      case 8:
        return ht(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return ht(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, o = l.value, We(Ll, r._currentValue), r._currentValue = o, i !== null) if (Ft(i.value, o)) {
            if (i.children === l.children && !yt.current) {
              t = on(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var u = i.dependencies;
            if (u !== null) {
              o = i.child;
              for (var c = u.firstContext; c !== null; ) {
                if (c.context === r) {
                  if (i.tag === 1) {
                    c = ln(-1, n & -n), c.tag = 2;
                    var y = i.updateQueue;
                    if (y !== null) {
                      y = y.shared;
                      var P = y.pending;
                      P === null ? c.next = c : (c.next = P.next, P.next = c), y.pending = c;
                    }
                  }
                  i.lanes |= n, c = i.alternate, c !== null && (c.lanes |= n), ro(
                    i.return,
                    n,
                    t
                  ), u.lanes |= n;
                  break;
                }
                c = c.next;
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
        return l = t.type, r = t.pendingProps.children, ir(t, n), l = Lt(l), r = r(l), t.flags |= 1, ht(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Dt(r, t.pendingProps), l = Dt(r.type, l), aa(e, t, r, l, n);
      case 15:
        return ca(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Dt(r, l), Wl(e, t), t.tag = 1, gt(r) ? (e = !0, jl(t)) : e = !1, ir(t, n), ta(t, r, l), wo(t, r, l, n), _o(null, t, r, !0, e, n);
      case 19:
        return ga(e, t, n);
      case 22:
        return fa(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Va(e, t) {
    return xs(e, t);
  }
  function od(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function At(e, t, n, r) {
    return new od(e, t, n, r);
  }
  function Ho(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function sd(e) {
    if (typeof e == "function") return Ho(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ie) return 11;
      if (e === Ue) return 14;
    }
    return 2;
  }
  function Nn(e, t) {
    var n = e.alternate;
    return n === null ? (n = At(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ei(e, t, n, r, l, i) {
    var o = 2;
    if (r = e, typeof e == "function") Ho(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else e: switch (e) {
      case fe:
        return Vn(n.children, l, i, t);
      case Q:
        o = 8, l |= 8;
        break;
      case oe:
        return e = At(12, n, t, l | 2), e.elementType = oe, e.lanes = i, e;
      case Pe:
        return e = At(13, n, t, l), e.elementType = Pe, e.lanes = i, e;
      case Te:
        return e = At(19, n, t, l), e.elementType = Te, e.lanes = i, e;
      case ue:
        return ti(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case xe:
            o = 10;
            break e;
          case Ce:
            o = 9;
            break e;
          case Ie:
            o = 11;
            break e;
          case Ue:
            o = 14;
            break e;
          case De:
            o = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = At(o, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function Vn(e, t, n, r) {
    return e = At(7, e, r, t), e.lanes = n, e;
  }
  function ti(e, t, n, r) {
    return e = At(22, e, r, t), e.elementType = ue, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Qo(e, t, n) {
    return e = At(6, e, null, t), e.lanes = n, e;
  }
  function Ko(e, t, n) {
    return t = At(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function ud(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = gi(0), this.expirationTimes = gi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = gi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Go(e, t, n, r, l, i, o, u, c) {
    return e = new ud(e, t, n, u, c), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = At(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, io(i), e;
  }
  function ad(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ae, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Wa(e) {
    if (!e) return yn;
    e = e._reactInternals;
    e: {
      if (Pn(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (gt(t.type)) {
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
      if (gt(n)) return yu(e, n, t);
    }
    return t;
  }
  function Ha(e, t, n, r, l, i, o, u, c) {
    return e = Go(n, r, !0, e, l, i, o, u, c), e.context = Wa(null), n = e.current, r = mt(), l = _n(n), i = ln(r, l), i.callback = t ?? null, wn(n, i, l), e.current.lanes = l, gr(e, l, r), xt(e, r), e;
  }
  function ni(e, t, n, r) {
    var l = t.current, i = mt(), o = _n(l);
    return n = Wa(n), t.context === null ? t.context = n : t.pendingContext = n, t = ln(i, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = wn(l, t, o), e !== null && (Ut(e, l, o, i), zl(e, l, o)), o;
  }
  function ri(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Qa(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Xo(e, t) {
    Qa(e, t), (e = e.alternate) && Qa(e, t);
  }
  function cd() {
    return null;
  }
  var Ka = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Yo(e) {
    this._internalRoot = e;
  }
  li.prototype.render = Yo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    ni(e, t, null, null);
  }, li.prototype.unmount = Yo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      $n(function() {
        ni(null, e, null, null);
      }), t[bt] = null;
    }
  };
  function li(e) {
    this._internalRoot = e;
  }
  li.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Rs();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < dn.length && t !== 0 && t < dn[n].priority; n++) ;
      dn.splice(n, 0, e), n === 0 && Ms(e);
    }
  };
  function Zo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ii(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ga() {
  }
  function fd(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var y = ri(o);
          i.call(y);
        };
      }
      var o = Ha(t, r, e, 0, null, !1, !1, "", Ga);
      return e._reactRootContainer = o, e[bt] = o.current, Mr(e.nodeType === 8 ? e.parentNode : e), $n(), o;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var y = ri(c);
        u.call(y);
      };
    }
    var c = Go(e, 0, !1, null, null, !1, !1, "", Ga);
    return e._reactRootContainer = c, e[bt] = c.current, Mr(e.nodeType === 8 ? e.parentNode : e), $n(function() {
      ni(t, c, n, r);
    }), c;
  }
  function oi(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var o = i;
      if (typeof l == "function") {
        var u = l;
        l = function() {
          var c = ri(o);
          u.call(c);
        };
      }
      ni(t, o, e, l);
    } else o = fd(n, t, e, l, r);
    return ri(o);
  }
  Cs = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = yr(t.pendingLanes);
          n !== 0 && (ki(t, n | 1), xt(t, Je()), (Oe & 6) === 0 && (cr = Je() + 500, gn()));
        }
        break;
      case 13:
        $n(function() {
          var r = rn(e, 1);
          if (r !== null) {
            var l = mt();
            Ut(r, e, 1, l);
          }
        }), Xo(e, 1);
    }
  }, wi = function(e) {
    if (e.tag === 13) {
      var t = rn(e, 134217728);
      if (t !== null) {
        var n = mt();
        Ut(t, e, 134217728, n);
      }
      Xo(e, 134217728);
    }
  }, Ts = function(e) {
    if (e.tag === 13) {
      var t = _n(e), n = rn(e, t);
      if (n !== null) {
        var r = mt();
        Ut(n, e, t, r);
      }
      Xo(e, t);
    }
  }, Rs = function() {
    return Ve;
  }, Ps = function(e, t) {
    var n = Ve;
    try {
      return Ve = e, t();
    } finally {
      Ve = n;
    }
  }, Rn = function(e, t, n) {
    switch (t) {
      case "input":
        if (X(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = El(r);
              if (!l) throw Error(s(90));
              B(r), X(r, l);
            }
          }
        }
        break;
      case "textarea":
        Re(e, n);
        break;
      case "select":
        t = n.value, t != null && ze(e, !!n.multiple, t, !1);
    }
  }, hs = Uo, ms = $n;
  var dd = { usingClientEntryPoint: !1, Events: [Or, Jn, El, ds, ps, Uo] }, Yr = { findFiberByHostInstance: Ln, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, pd = { bundleType: Yr.bundleType, version: Yr.version, rendererPackageName: Yr.rendererPackageName, rendererConfig: Yr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: we.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ks(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Yr.findFiberByHostInstance || cd, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var si = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!si.isDisabled && si.supportsFiber) try {
      ll = si.inject(pd), Qt = si;
    } catch {
    }
  }
  return St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = dd, St.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Zo(t)) throw Error(s(200));
    return ad(e, t, null, n);
  }, St.createRoot = function(e, t) {
    if (!Zo(e)) throw Error(s(299));
    var n = !1, r = "", l = Ka;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Go(e, 1, !1, null, null, n, !1, r, l), e[bt] = t.current, Mr(e.nodeType === 8 ? e.parentNode : e), new Yo(t);
  }, St.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = ks(t), e = e === null ? null : e.stateNode, e;
  }, St.flushSync = function(e) {
    return $n(e);
  }, St.hydrate = function(e, t, n) {
    if (!ii(t)) throw Error(s(200));
    return oi(null, e, t, !0, n);
  }, St.hydrateRoot = function(e, t, n) {
    if (!Zo(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", o = Ka;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Ha(t, null, e, 1, n ?? null, l, !1, i, o), e[bt] = t.current, Mr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new li(t);
  }, St.render = function(e, t, n) {
    if (!ii(t)) throw Error(s(200));
    return oi(null, e, t, !1, n);
  }, St.unmountComponentAtNode = function(e) {
    if (!ii(e)) throw Error(s(40));
    return e._reactRootContainer ? ($n(function() {
      oi(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bt] = null;
      });
    }), !0) : !1;
  }, St.unstable_batchedUpdates = Uo, St.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ii(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return oi(e, t, n, !1, r);
  }, St.version = "18.3.1-next-f1338f8080-20240426", St;
}
var tc;
function xd() {
  if (tc) return bo.exports;
  tc = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (k) {
        console.error(k);
      }
  }
  return f(), bo.exports = wd(), bo.exports;
}
var nc;
function Sd() {
  if (nc) return ui;
  nc = 1;
  var f = xd();
  return ui.createRoot = f.createRoot, ui.hydrateRoot = f.hydrateRoot, ui;
}
var Ed = Sd(), he = fs();
const _d = (() => {
  const f = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], k = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], g = [64, 59, 55, 50, 45, 40], w = g.at(-1), h = { pentatonic: 15, "3nps": 17 }, E = 7, S = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], T = ["e", "B", "G", "D", "A", "E"], C = ["ohut e", "B", "G", "D", "A", "paksu E"], j = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], x = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], z = {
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
      base: x,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: x,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: x,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: x,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, D = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, U = 0, A = D.rail, I = 42, q = 54, ne = 34, ie = 11, we = (U + A) / 2, Ee = I + (g.length - 1) * ne + 30, Ae = (F) => A + F * q, fe = (F) => F === 0 ? we : Ae(F) - q / 2, Q = (F) => I + F * ne;
  let oe = 0;
  function xe({ count: F, cell: Z, row: B, firstY: te, dimmed: ae = [] }) {
    const H = D.rail, J = H + F * Z, X = te - B * 0.46, se = te + B * 5.46, me = (je) => H + (je - 0.5) * Z, ve = "neck-" + ++oe;
    let ze = `<defs><linearGradient id="${ve}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${D.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${ve}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${D.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${H}" y="${X}" width="${F * Z}" height="${se - X}" rx="3" fill="url(#${ve}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let je = 1; je <= F; je++) {
      const N = H + je * Z, Re = je % 12 === 0;
      ze += `<text x="${me(je)}" y="${X - 10}" fill="${Re ? "#e7c78e" : "#afc1c9"}" font-size="${Re ? 13 : 12}" font-weight="${Re ? 750 : 550}" text-anchor="middle">${je}</text>
        <line x1="${N}" y1="${X}" x2="${N}" y2="${se}" stroke="${D.wire}" stroke-width="2" opacity=".57"/>`;
    }
    ze += `<rect x="${H}" y="${X}" width="4" height="${se - X}" rx="1.5" fill="url(#${ve}-nut)"/>`;
    for (const je of D.markers.filter((N) => N <= F))
      for (const N of je % 12 ? [2.5] : [1.5, 3.5])
        ze += `<circle cx="${me(je)}" cy="${te + N * B}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return T.forEach((je, N) => {
      const Re = te + N * B;
      ze += `<line x1="${H}" x2="${J}" y1="${Re}" y2="${Re}" stroke="${D.string}" stroke-width="${1 + N * 0.32}" opacity="${ae[N] ? ".35" : 0.49 + N * 0.06}"/>`;
    }), ze;
  }
  function Ce(F, Z, B) {
    const te = k.indexOf(f[F][0]) + Number(B.slice(-1)) - 1, ae = te % k.length, H = s[ae] + 12 * Math.floor(te / k.length), J = F + Z - H;
    return k[ae] + (J < 0 ? "♭" : "♯").repeat(Math.abs(J));
  }
  function Ie(F) {
    return [...F.base, ...F.add].sort((Z, B) => Z[0] - B[0]);
  }
  function Pe(F, Z, B) {
    const te = Z + (B ? 1 : 0), ae = S[te % S.length], H = Math.min(...ae.map(([ve]) => ve)), J = Math.max(...ae.map(([, ve]) => ve));
    let me = (F - w % 12 + 12) % 12 - (B ? 8 : 5) + 12 * Math.floor(te / S.length);
    return H + me < 0 && (me += 12), J + me > h.pentatonic && (me -= 12), {
      strings: ae.map((ve) => ve.map((ze) => ze + me)),
      start: H + me,
      end: J + me
    };
  }
  function Te(F, Z, B) {
    const te = B[Z], ae = (F + te - w % 12 + 12) % 12, H = w + ae - te, J = g.map((X, se) => {
      const me = Z + (g.length - 1 - se) * 3;
      return [me, me + 1, me + 2].map((ve) => {
        const ze = Math.floor(ve / B.length), je = B[ve % B.length];
        return H + je + 12 * ze - X;
      });
    });
    return {
      strings: J,
      start: Math.min(...J.map((X) => X[0])),
      end: Math.max(...J.map((X) => X.at(-1)))
    };
  }
  function Ue(F, Z) {
    const B = [], te = Math.ceil(-F.end / 12) * 12;
    for (let H = te; F.start + H <= Z; H += 12) {
      const J = F.strings.map((se) => se.map((me) => me + H).filter((me) => me >= 0 && me <= Z)), X = J.flat();
      B.push({
        strings: J,
        start: Math.min(...X),
        end: Math.max(...X),
        partial: F.start + H < 0 || F.end + H > Z
      });
    }
    const ae = B.filter((H) => !H.partial);
    return ae.length ? ae : B;
  }
  function De(F) {
    return Ie(F).length === E;
  }
  function ue(F, Z, B) {
    const te = De(Z);
    F.querySelector('[value="3nps"]').disabled = !te, F.value = te ? B ?? "3nps" : "pentatonic";
  }
  function L(F, Z, B, te, ae) {
    const H = Ie(Z).map(([J]) => J);
    return te.map((J) => {
      const X = J - 1, se = B === "3nps" ? Te(F, X, H) : Pe(F, X, Z.base === x), me = ae === void 0 ? [se] : Ue(se, ae);
      return { number: J, positions: me };
    });
  }
  function W(F, Z) {
    const B = F.getBoundingClientRect(), te = F.querySelectorAll(Z);
    let ae = 1 / 0;
    te.forEach((H) => {
      const J = H.getBoundingClientRect();
      let X = 0;
      J.left < B.left ? X = J.left - B.left - 8 : J.right > B.right && (X = J.right - B.right + 8), Math.abs(X) < Math.abs(ae) && (ae = X);
    }), Number.isFinite(ae) && (F.scrollLeft += ae);
  }
  function $(F, Z = !1) {
    const B = F === "3nps" ? E : S.length;
    return Array.from({ length: B }, (te, ae) => {
      const H = ae + 1;
      return '<label class="box-toggle" data-box="' + H + '"><input type="checkbox" value="' + H + '"' + (Z && ae === 0 ? " checked" : "") + "> Boksi " + H + "</label>";
    }).join("");
  }
  function p(F, Z) {
    const B = Ie(Z), te = new Map(B.map(([H, J]) => [H, Ce(F, H, J)])), ae = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return B.flatMap(([H, J]) => ae.flatMap(({ suffix: X, base: se }) => {
      const me = se.map(([ve]) => te.get((H + ve) % 12));
      return me.every(Boolean) ? {
        root: (F + H) % 12,
        degree: Number(String(J).replace(/\D/g, "")),
        name: me[0] + X,
        notes: me,
        base: se,
        add: []
      } : [];
    }));
  }
  function _(F, Z) {
    const B = F.base.map(([H]) => (F.root + H) % 12), te = g.map((H) => {
      const J = [];
      for (let X = 0; X <= Z; X++) {
        const se = (H + X) % 12;
        B.includes(se) && J.push({ fret: X, pitch: se });
      }
      return J;
    }), ae = [];
    for (let H = 0; H <= te.length - 3; H++)
      for (const J of te[H])
        for (const X of te[H + 1])
          if (J.pitch !== X.pitch)
            for (const se of te[H + 2]) {
              if (se.pitch === J.pitch || se.pitch === X.pitch) continue;
              const me = [J.fret, X.fret, se.fret], ve = Math.min(...me), ze = Math.max(...me);
              if (ze - ve > 3) continue;
              const je = Array(g.length).fill(null);
              je.splice(H, 3, ...me), ae.push({ strings: je, low: ve, high: ze });
            }
    return ae.sort((H, J) => H.high - J.high || H.low - J.low);
  }
  const ee = {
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
  function ye(F, Z) {
    const B = ee[F + ":" + Z];
    if (B) return { frets: B, barre: null };
    let te = null;
    return ce.forEach(({ string: ae, openPC: H, shapes: J }) => {
      const X = J[Z];
      if (!X) return;
      let se = (F - H + 12) % 12;
      if (se + Math.min(...X.filter((ze) => ze !== null)) < 0 && (se += 12), te && te.fret <= se) return;
      const me = X.map((ze) => ze === null ? null : se + ze), ve = se > 0 && X.at(-1) === 0 ? { fret: se, from: ae, to: X.length - 1 } : null;
      te = { fret: se, frets: me, barre: ve };
    }), te && { frets: te.frets, barre: te.barre };
  }
  function ge(F, { frets: Z, barre: B }, te) {
    const me = [...g].reverse(), ve = Z.filter((Me) => Me > 0), je = !ve.length || Math.max(...ve) <= 4 && (Z.includes(0) || Math.min(...ve) === 1) ? 1 : Math.min(...ve), N = (Me) => 24 + Me * 14, Re = (Me) => 30 + (Me - je) * 18 + 18 / 2, vt = 102;
    let et = '<svg class="chord-svg" viewBox="0 0 108 ' + (vt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + te + "-ote paksusta kielestä ohueen: " + Z.map((Me) => Me ?? "x").join(" ") + '">';
    for (let Me = 0; Me <= 4; Me++)
      et += '<line class="' + (Me === 0 && je === 1 ? "nut" : "fret") + '" x1="' + N(0) + '" y1="' + (30 + Me * 18) + '" x2="' + N(5) + '" y2="' + (30 + Me * 18) + '"/>';
    return Z.forEach((Me, Ye) => {
      et += '<line class="string" x1="' + N(Ye) + '" y1="30" x2="' + N(Ye) + '" y2="' + vt + '"/>';
    }), je > 1 && (et += '<text class="fret-label" x="15" y="' + (Re(je) + 4) + '">' + je + "</text>"), B && (et += '<rect class="barre" x="' + (N(B.from) - 6.5) + '" y="' + (Re(B.fret) - 6.5) + '" width="' + ((B.to - B.from) * 14 + 13) + '" height="13" rx="6.5"/>'), Z.forEach((Me, Ye) => {
      if (Me === null) {
        et += '<text class="marker" x="' + N(Ye) + '" y="22">×</text>';
        return;
      }
      const Ct = (me[Ye] + Me) % 12 === F;
      if (Me === 0) {
        et += '<circle class="open' + (Ct ? " root-open" : "") + '" cx="' + N(Ye) + '" cy="18" r="4.5"/>';
        return;
      }
      B && Me === B.fret && Ye >= B.from && Ye <= B.to && !Ct || (et += '<circle class="' + (Ct ? "root" : "tone") + '" cx="' + N(Ye) + '" cy="' + Re(Me) + '" r="6.5"/>');
    }), et + "</svg>";
  }
  function _e(F, Z) {
    const B = new URLSearchParams(location.search), te = f.indexOf(B.get("toonikka")), ae = B.get("asteikko");
    return {
      rootPC: te === -1 ? F : te,
      scaleId: Object.hasOwn(z, ae) ? ae : Z
    };
  }
  function pe(F, Z, B) {
    return F + "?" + new URLSearchParams({ toonikka: f[Z], asteikko: B });
  }
  function Le(F, Z, B, {
    boxes: te = [],
    onlyBoxNotes: ae = !1,
    automatic: H = !0,
    focusDegree: J = "",
    grip: X = null,
    barre: se = null,
    label: me = f[F] + " " + Z.name,
    notes: ve = null,
    targets: ze = !1,
    muteFret: je = null
  } = {}) {
    const Re = Ae(B) + 2, vt = H ? 680 : Math.ceil(Re * 0.64), et = te.flatMap((Be) => Be.positions), Me = {};
    Z.base.forEach(([Be, Se]) => Me[(F + Be) % 12] = { deg: Se, added: !1 }), Z.add.forEach(([Be, Se]) => Me[(F + Be) % 12] = { deg: Se, added: !0 });
    const Ye = g.map((Be, Se) => !!X && X[Se] === null), Ct = !!X && je !== null, Vt = C.filter((Be, Se) => Ye[Se]).reverse(), Jt = me + ". " + B + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Vt.length ? " Soittamatta jäävät kielet: " + Vt.join(", ") + "." : "");
    let $e = '<svg viewBox="0 0 ' + Re + " " + Ee + '" style="min-width:' + vt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (ze ? "group" : "img") + '" aria-label="' + Jt + '">';
    if ($e += xe({
      count: B,
      cell: q,
      row: ne,
      firstY: I,
      dimmed: Ye.map((Be) => Be && !Ct)
    }), te.forEach(({ number: Be, positions: Se }) => {
      Se.forEach((ke) => {
        const rt = ke.partial ? "box-highlight box-partial" : "box-highlight";
        $e += '<g class="' + rt + '" data-box="' + Be + '" aria-hidden="true">';
        const st = ke.strings.find((Tt) => Tt.length), qt = (fe(st[0]) + fe(st.at(-1))) / 2;
        $e += '<text class="box-number" x="' + qt + '" y="' + (Ee - 2) + '">' + Be + "</text>", ke.strings.forEach((Tt, Rn) => {
          if (!Tt.length) return;
          const Wt = fe(Tt[0]) - 16, Ht = fe(Tt.at(-1)) - fe(Tt[0]) + 32;
          $e += '<rect class="box-band" x="' + Wt + '" y="' + (Q(Rn) - 14) + '" width="' + Ht + '" height="28" rx="14"/>';
        }), $e += "</g>";
      });
    }), g.forEach((Be, Se) => {
      const ke = Q(Se);
      Ye[Se] && !Ct ? $e += '<text class="muted-mark" x="' + we + '" y="' + (ke + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : Ye[Se] && je === 0 || ($e += '<line x1="' + (U + 4) + '" y1="' + ke + '" x2="' + (A - 4) + '" y2="' + ke + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), $e += '<text x="7" y="' + (ke + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + T[Se] + "</text>";
    }), X && se && se.fret >= 1 && se.fret <= B) {
      const Be = Q(se.from), Se = Q(se.to), ke = Math.min(Be, Se) - 6, rt = Math.max(Be, Se) + 6;
      $e += '<rect class="barre-indicator" x="' + (fe(se.fret) - 7) + '" y="' + ke + '" width="14" height="' + (rt - ke) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return ze && ($e += '<g class="fret-targets">', g.forEach((Be, Se) => {
      for (let ke = 0; ke <= B; ke++) {
        const rt = ke ? C[Se] + "-kieli, " + ke + ". nauha" : "vapaa " + C[Se] + "-kieli", st = ke ? q : A;
        $e += '<rect class="fret-target" role="button" tabindex="0" data-string="' + Se + '" data-fret="' + ke + '" data-midi="' + (Be + ke) + '" aria-label="' + rt + '" x="' + (fe(ke) - st / 2) + '" y="' + (Q(Se) - ne / 2) + '" width="' + st + '" height="' + ne + '" fill="transparent"/>';
      }
    }), $e += "</g>"), (ve ?? []).forEach(({ string: Be, fret: Se, label: ke, kind: rt }) => {
      $e += '<g class="octave-note octave-' + rt + '">', $e += '<circle cx="' + fe(Se) + '" cy="' + Q(Be) + '" r="' + ie + '"/>', $e += '<text x="' + fe(Se) + '" y="' + (Q(Be) + 3.5) + '" font-size="' + (ke.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + ke + "</text>", $e += "</g>";
    }), X && ($e += '<g class="grip-notes">'), (ve ? [] : g).forEach((Be, Se) => {
      for (let ke = 0; ke <= B; ke++) {
        const rt = (Be + ke) % 12;
        if (!(rt in Me) || X && X[Se] !== ke || ae && !et.some(({ strings: Ht }) => {
          const Wn = Ht[Se];
          return Wn.length > 0 && ke >= Wn[0] && ke <= Wn.at(-1);
        })) continue;
        const st = Me[rt], qt = st.deg === "1", Tt = st.added ? "#f0a13c" : qt ? "#4b2fd6" : "#6d4aff", Rn = st.added ? "#1a1430" : "#fff";
        st.deg === J && ($e += '<circle class="focus-note" cx="' + fe(ke) + '" cy="' + Q(Se) + '" r="14.5"/>');
        const Wt = X ? ' data-string="' + (Se + 1) + '" data-fret="' + ke + '" data-degree="' + st.deg + '"' : "";
        $e += "<circle" + Wt + ' cx="' + fe(ke) + '" cy="' + Q(Se) + '" r="' + ie + '" fill="' + Tt + '" stroke="' + (qt ? "#fff" : "#1a1430") + '" stroke-width="' + (qt ? 2.5 : 1) + '"/>', $e += '<text x="' + fe(ke) + '" y="' + (Q(Se) + 3.5) + '" font-size="' + (st.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Rn + '" text-anchor="middle">' + st.deg + "</text>";
      }
    }), X && ($e += "</g>"), Ct && Ye.forEach((Be, Se) => {
      if (!Be) return;
      const ke = fe(je), rt = Q(Se);
      $e += '<g class="muted-mark grip-mute" data-string="' + (Se + 1) + '" data-fret="' + je + '">', $e += '<circle cx="' + ke + '" cy="' + rt + '" r="9" fill="' + (je === 0 ? "#2a2338" : "#231a12") + '"/>', $e += '<text x="' + ke + '" y="' + (rt + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', $e += "</g>";
    }), $e += "</svg>", $e;
  }
  return {
    neckStyle: D,
    neckSurface: xe,
    STRING_NAMES: T,
    CHROM: f,
    OPEN_PITCHES: g,
    PENT_MAJ: x,
    SCALES: z,
    noteName: Ce,
    scaleNotes: Ie,
    scaleTriads: p,
    triadGrips: _,
    chordGrip: ye,
    renderChordDiagram: ge,
    selectionFromURL: _e,
    selectionHref: pe,
    renderBoard: Le,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: De,
    syncBoxSystem: ue,
    fingeringBoxes: L,
    boxOptions: $,
    revealPositions: W
  };
})();
globalThis.MusicMapFretboard = _d;
function ns(f) {
  return 440 * Math.pow(2, (f - 69) / 12);
}
const un = globalThis.MusicMapFretboard, qr = (f) => (f % 12 + 12) % 12, jd = (f) => un.CHROM[qr(f)], Nd = (f, k, s) => un.noteName(qr(f), k, s);
function Cd(f, k) {
  const s = Math.floor(f / 12) - 1;
  return k[0] === "B" && qr(f) < 2 ? s - 1 : k[0] === "C" && qr(f) > 9 ? s + 1 : s;
}
const br = ["ohut E", "B", "G", "D", "A", "paksu E"], cc = (f) => f === 0 ? "vapaa kieli" : `${f}. nauha`, fc = (f, k) => ({ string: f, fret: k, midi: un.OPEN_PITCHES[f] + k });
function Td(f, k, s) {
  return [...f].sort((g, w) => g - w).flatMap((g) => Array.from({ length: Math.max(0, s - k + 1) }, (w, h) => fc(g, k + h)));
}
const Zt = (f) => `${f.string}:${f.fret}`, dc = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
};
var rs, rc;
function Rd() {
  if (rc) return rs;
  rc = 1;
  function f(k) {
    if (this.size = k | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = k << 1;
    for (var s = new Array(this.size * 2), g = 0; g < s.length; g += 2) {
      const C = Math.PI * g / this.size;
      s[g] = Math.cos(C), s[g + 1] = -Math.sin(C);
    }
    this.table = s;
    for (var w = 0, h = 1; this.size > h; h <<= 1)
      w++;
    this._width = w % 2 === 0 ? w - 1 : w, this._bitrev = new Array(1 << this._width);
    for (var E = 0; E < this._bitrev.length; E++) {
      this._bitrev[E] = 0;
      for (var S = 0; S < this._width; S += 2) {
        var T = this._width - S - 2;
        this._bitrev[E] |= (E >>> S & 3) << T;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return rs = f, f.prototype.fromComplexArray = function(s, g) {
    for (var w = g || new Array(s.length >>> 1), h = 0; h < s.length; h += 2)
      w[h >>> 1] = s[h];
    return w;
  }, f.prototype.createComplexArray = function() {
    const s = new Array(this._csize);
    for (var g = 0; g < s.length; g++)
      s[g] = 0;
    return s;
  }, f.prototype.toComplexArray = function(s, g) {
    for (var w = g || this.createComplexArray(), h = 0; h < w.length; h += 2)
      w[h] = s[h >>> 1], w[h + 1] = 0;
    return w;
  }, f.prototype.completeSpectrum = function(s) {
    for (var g = this._csize, w = g >>> 1, h = 2; h < w; h += 2)
      s[g - h] = s[h], s[g - h + 1] = -s[h + 1];
  }, f.prototype.transform = function(s, g) {
    if (s === g)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = g, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, f.prototype.realTransform = function(s, g) {
    if (s === g)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = g, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, f.prototype.inverseTransform = function(s, g) {
    if (s === g)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = g, this._inv = 1, this._transform4();
    for (var w = 0; w < s.length; w++)
      s[w] /= this.size;
    this._out = null, this._data = null;
  }, f.prototype._transform4 = function() {
    var s = this._out, g = this._csize, w = this._width, h = 1 << w, E = g / h << 1, S, T, C = this._bitrev;
    if (E === 4)
      for (S = 0, T = 0; S < g; S += E, T++) {
        const I = C[T];
        this._singleTransform2(S, I, h);
      }
    else
      for (S = 0, T = 0; S < g; S += E, T++) {
        const I = C[T];
        this._singleTransform4(S, I, h);
      }
    var j = this._inv ? -1 : 1, x = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      E = g / h << 1;
      var z = E >>> 2;
      for (S = 0; S < g; S += E)
        for (var D = S + z, U = S, A = 0; U < D; U += 2, A += h) {
          const I = U, q = I + z, ne = q + z, ie = ne + z, we = s[I], Ee = s[I + 1], Ae = s[q], fe = s[q + 1], Q = s[ne], oe = s[ne + 1], xe = s[ie], Ce = s[ie + 1], Ie = we, Pe = Ee, Te = x[A], Ue = j * x[A + 1], De = Ae * Te - fe * Ue, ue = Ae * Ue + fe * Te, L = x[2 * A], W = j * x[2 * A + 1], $ = Q * L - oe * W, p = Q * W + oe * L, _ = x[3 * A], ee = j * x[3 * A + 1], ce = xe * _ - Ce * ee, ye = xe * ee + Ce * _, ge = Ie + $, _e = Pe + p, pe = Ie - $, Le = Pe - p, F = De + ce, Z = ue + ye, B = j * (De - ce), te = j * (ue - ye), ae = ge + F, H = _e + Z, J = ge - F, X = _e - Z, se = pe + te, me = Le - B, ve = pe - te, ze = Le + B;
          s[I] = ae, s[I + 1] = H, s[q] = se, s[q + 1] = me, s[ne] = J, s[ne + 1] = X, s[ie] = ve, s[ie + 1] = ze;
        }
    }
  }, f.prototype._singleTransform2 = function(s, g, w) {
    const h = this._out, E = this._data, S = E[g], T = E[g + 1], C = E[g + w], j = E[g + w + 1], x = S + C, z = T + j, D = S - C, U = T - j;
    h[s] = x, h[s + 1] = z, h[s + 2] = D, h[s + 3] = U;
  }, f.prototype._singleTransform4 = function(s, g, w) {
    const h = this._out, E = this._data, S = this._inv ? -1 : 1, T = w * 2, C = w * 3, j = E[g], x = E[g + 1], z = E[g + w], D = E[g + w + 1], U = E[g + T], A = E[g + T + 1], I = E[g + C], q = E[g + C + 1], ne = j + U, ie = x + A, we = j - U, Ee = x - A, Ae = z + I, fe = D + q, Q = S * (z - I), oe = S * (D - q), xe = ne + Ae, Ce = ie + fe, Ie = we + oe, Pe = Ee - Q, Te = ne - Ae, Ue = ie - fe, De = we - oe, ue = Ee + Q;
    h[s] = xe, h[s + 1] = Ce, h[s + 2] = Ie, h[s + 3] = Pe, h[s + 4] = Te, h[s + 5] = Ue, h[s + 6] = De, h[s + 7] = ue;
  }, f.prototype._realTransform4 = function() {
    var s = this._out, g = this._csize, w = this._width, h = 1 << w, E = g / h << 1, S, T, C = this._bitrev;
    if (E === 4)
      for (S = 0, T = 0; S < g; S += E, T++) {
        const ke = C[T];
        this._singleRealTransform2(S, ke >>> 1, h >>> 1);
      }
    else
      for (S = 0, T = 0; S < g; S += E, T++) {
        const ke = C[T];
        this._singleRealTransform4(S, ke >>> 1, h >>> 1);
      }
    var j = this._inv ? -1 : 1, x = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      E = g / h << 1;
      var z = E >>> 1, D = z >>> 1, U = D >>> 1;
      for (S = 0; S < g; S += E)
        for (var A = 0, I = 0; A <= U; A += 2, I += h) {
          var q = S + A, ne = q + D, ie = ne + D, we = ie + D, Ee = s[q], Ae = s[q + 1], fe = s[ne], Q = s[ne + 1], oe = s[ie], xe = s[ie + 1], Ce = s[we], Ie = s[we + 1], Pe = Ee, Te = Ae, Ue = x[I], De = j * x[I + 1], ue = fe * Ue - Q * De, L = fe * De + Q * Ue, W = x[2 * I], $ = j * x[2 * I + 1], p = oe * W - xe * $, _ = oe * $ + xe * W, ee = x[3 * I], ce = j * x[3 * I + 1], ye = Ce * ee - Ie * ce, ge = Ce * ce + Ie * ee, _e = Pe + p, pe = Te + _, Le = Pe - p, F = Te - _, Z = ue + ye, B = L + ge, te = j * (ue - ye), ae = j * (L - ge), H = _e + Z, J = pe + B, X = Le + ae, se = F - te;
          if (s[q] = H, s[q + 1] = J, s[ne] = X, s[ne + 1] = se, A === 0) {
            var me = _e - Z, ve = pe - B;
            s[ie] = me, s[ie + 1] = ve;
            continue;
          }
          if (A !== U) {
            var ze = Le, je = -F, N = _e, Re = -pe, vt = -j * ae, et = -j * te, Me = -j * B, Ye = -j * Z, Ct = ze + vt, Vt = je + et, Jt = N + Ye, $e = Re - Me, Be = S + D - A, Se = S + z - A;
            s[Be] = Ct, s[Be + 1] = Vt, s[Se] = Jt, s[Se + 1] = $e;
          }
        }
    }
  }, f.prototype._singleRealTransform2 = function(s, g, w) {
    const h = this._out, E = this._data, S = E[g], T = E[g + w], C = S + T, j = S - T;
    h[s] = C, h[s + 1] = 0, h[s + 2] = j, h[s + 3] = 0;
  }, f.prototype._singleRealTransform4 = function(s, g, w) {
    const h = this._out, E = this._data, S = this._inv ? -1 : 1, T = w * 2, C = w * 3, j = E[g], x = E[g + w], z = E[g + T], D = E[g + C], U = j + z, A = j - z, I = x + D, q = S * (x - D), ne = U + I, ie = A, we = -q, Ee = U - I, Ae = A, fe = q;
    h[s] = ne, h[s + 1] = 0, h[s + 2] = ie, h[s + 3] = we, h[s + 4] = Ee, h[s + 5] = 0, h[s + 6] = Ae, h[s + 7] = fe;
  }, rs;
}
Rd();
let dr;
function Pd() {
  return (!dr || dr.state === "closed") && (dr = new AudioContext()), dr;
}
function Ld() {
  const f = dr;
  dr = void 0, f?.close().catch(() => {
  });
}
async function ls(f) {
  const k = () => f.state === "running";
  if (k()) return;
  let s;
  try {
    await Promise.race([
      f.resume(),
      new Promise((g, w) => {
        s = setTimeout(() => w(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    s !== void 0 && clearTimeout(s);
  }
  if (!k()) throw new Error("reference-audio-not-running");
}
function Md(f) {
  const k = f instanceof Error ? f.message : "";
  return k === "reference-audio-resume-timeout" || k === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : f instanceof Error && f.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class zd {
  constructor(k = Pd) {
    this.provide = k;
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
  async play(k, s) {
    this.stop();
    const g = this.token, w = this.provide();
    if (await ls(w), g !== this.token) return !1;
    const h = w.createGain();
    h.connect(w.destination), this.master = h;
    const E = Array.from({ length: 12 }, (C, j) => 1 / (j + 1) ** 1.3), S = w.createPeriodicWave?.(new Float32Array([0, ...E.map(() => 0)]), new Float32Array([0, ...E]));
    return k.forEach((C, j) => {
      const x = w.createOscillator(), z = w.createGain(), D = w.currentTime + 0.05 + j * 0.8;
      S ? x.setPeriodicWave(S) : x.type = "triangle", x.frequency.value = ns(C), z.gain.setValueAtTime(0, D), z.gain.linearRampToValueAtTime(0.22, D + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, D + 0.7), x.connect(z), z.connect(h), x.start(D), x.stop(D + 0.72), s && this.noteTimers.push(setTimeout(() => {
        g === this.token && s(j);
      }, 50 + j * 800));
    }), !await new Promise((C) => {
      this.settle = C, this.timer = setTimeout(() => C(!0), k.length * 800 + 350);
    }) || g !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], h.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(k, s, g, w) {
    if (this.stop(), !k.length) return !1;
    const h = this.token, E = this.provide();
    if (await ls(E), h !== this.token) return !1;
    const S = 60 / Math.max(40, Math.min(140, s)), T = E.createGain();
    T.connect(E.destination), this.master = T;
    const C = Array.from({ length: 12 }, (U, A) => 1 / (A + 1) ** 1.3), j = E.createPeriodicWave?.(
      new Float32Array([0, ...C.map(() => 0)]),
      new Float32Array([0, ...C])
    ), x = E.currentTime + 0.05;
    let z = 0;
    return k.forEach((U, A) => {
      if (!Number.isFinite(U.beat) || U.beat < 0 || !Number.isFinite(U.duration) || U.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const I = x + U.beat * S, q = U.duration * S, ne = I + Math.max(0.08, q * 0.94), ie = E.createOscillator(), we = E.createGain();
      j ? ie.setPeriodicWave(j) : ie.type = "triangle", ie.frequency.value = ns(U.midi), we.gain.setValueAtTime(0, I), we.gain.linearRampToValueAtTime(0.22, I + 0.012), we.gain.exponentialRampToValueAtTime(1e-3, ne - 0.01), ie.connect(we), we.connect(T), ie.start(I), ie.stop(ne), g && this.noteTimers.push(setTimeout(() => {
        h === this.token && g(A);
      }, 50 + U.beat * S * 1e3));
      const Ee = k[A + 1]?.beat ?? 1 / 0;
      w && Ee > U.beat + U.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && w();
      }, 50 + U.beat * S * 1e3 + q * 1e3)), z = Math.max(z, U.beat + U.duration);
    }), !await new Promise((U) => {
      this.settle = U, this.timer = setTimeout(() => U(!0), 50 + z * S * 1e3 + 150);
    }) || h !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], T.disconnect(), this.master = void 0, !0);
  }
  /**
   * Yhtenäinen asteikkolooppi. Sävelet ajastetaan AudioContextin kellolla etukäteen,
   * ei toistokierroksen päättymistä odottavalla JavaScript-silmukalla.
   * onNote kertoo saman audiokellon mukaisen sävelindeksin otelautaa varten.
   * Toisto päättyy vain stop()-kutsuun (tai audioalustan virheeseen).
   */
  /** Muuta käynnissä olevan asteikkoloopin tempoa ilman äänivirran katkaisua. */
  setLoopTempo(k) {
    this.adjustLoopTempo?.(k);
  }
  async loop(k, s, g = 75) {
    if (this.stop(), !k.length) return !1;
    const w = this.token, h = this.provide();
    if (await ls(h), w !== this.token) return !1;
    const E = h.createGain();
    E.connect(h.destination), this.master = E;
    const S = Array.from({ length: 12 }, (A, I) => 1 / (I + 1) ** 1.3), T = h.createPeriodicWave?.(new Float32Array([0, ...S.map(() => 0)]), new Float32Array([0, ...S]));
    let C = 60 / Math.max(40, Math.min(140, g));
    this.adjustLoopTempo = (A) => {
      w === this.token && Number.isFinite(A) && (C = 60 / Math.max(40, Math.min(140, A)));
    };
    const j = 1.6;
    let x = h.currentTime + 0.05, z = 0;
    const D = [], U = () => {
      if (w === this.token) {
        if (x < h.currentTime - 0.02) {
          const A = Math.ceil((h.currentTime - x) / C);
          x += A * C, z = (z + A) % k.length, D.length = 0;
        }
        for (; x < h.currentTime + j; ) {
          const A = k[z], I = z, q = x, ne = h.createOscillator(), ie = h.createGain();
          T ? ne.setPeriodicWave(T) : ne.type = "triangle", ne.frequency.value = ns(A), ie.gain.setValueAtTime(0, q), ie.gain.linearRampToValueAtTime(0.22, q + 0.012), ie.gain.exponentialRampToValueAtTime(1e-3, q + C * 0.975), ne.connect(ie), ie.connect(E), ne.start(q), ne.stop(q + C * 0.985), D.push({ at: q, index: I }), x += C, z = (z + 1) % k.length;
        }
        for (; D.length && D[0].at <= h.currentTime + 0.01; ) {
          const A = D.shift();
          s?.(A.index);
        }
      }
    };
    return U(), this.loopTick = setInterval(U, 25), new Promise((A) => {
      this.settle = A;
    });
  }
}
const Ad = 4e3, lc = 12, Od = 1500;
function pc(f, k) {
  const s = f.left + f.stickyLeft, g = f.right;
  let w = 0;
  if (k.left < s ? w = k.left - s - lc : k.right > g && (w = k.right - g + lc), w === 0) return null;
  const h = Math.max(0, Math.min(f.maxScroll, f.scrollLeft + w));
  return Math.abs(h - f.scrollLeft) < 1 ? null : h;
}
function Fd(f, k) {
  return k.right <= f.left + f.stickyLeft || k.left >= f.right;
}
function hc(f, k, s, { stickySelector: g, enabled: w = !0, playback: h } = {}) {
  const E = he.useRef(0), S = he.useRef(!1), T = he.useRef(""), C = he.useRef(0), j = he.useRef(h);
  he.useEffect(() => {
    const x = f.current;
    if (!x || !w) return;
    const z = () => {
      E.current = Date.now() + Ad;
    }, D = () => {
      S.current = !0, z();
    }, U = () => {
      S.current && (S.current = !1, z());
    }, A = (I) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(I.key) && z();
    };
    return x.addEventListener("pointerdown", D, { passive: !0 }), x.addEventListener("touchstart", D, { passive: !0 }), x.addEventListener("wheel", z, { passive: !0 }), x.addEventListener("keydown", A), window.addEventListener("pointerup", U, { passive: !0 }), window.addEventListener("pointercancel", U, { passive: !0 }), window.addEventListener("touchend", U, { passive: !0 }), window.addEventListener("touchcancel", U, { passive: !0 }), () => {
      x.removeEventListener("pointerdown", D), x.removeEventListener("touchstart", D), x.removeEventListener("wheel", z), x.removeEventListener("keydown", A), window.removeEventListener("pointerup", U), window.removeEventListener("pointercancel", U), window.removeEventListener("touchend", U), window.removeEventListener("touchcancel", U);
    };
  }, [f, w]), he.useLayoutEffect(() => {
    const x = h !== void 0 && !!h && h !== j.current;
    j.current = h, x && !S.current && (E.current = 0);
  }, [h]), he.useLayoutEffect(() => {
    h === void 0 && T.current === "" && s !== "" && Date.now() - C.current > Od && !S.current && (E.current = 0), T.current !== "" && s === "" && (C.current = Date.now()), T.current = s;
    const x = f.current;
    if (!x || !w || !s || S.current || Date.now() < E.current) return;
    const z = x.querySelector(k);
    if (!z || g && z.closest(g)) return;
    const D = x.getBoundingClientRect(), U = z.getBoundingClientRect(), A = g ? x.querySelector(g) : null, I = A && getComputedStyle(A).position === "sticky" ? A.getBoundingClientRect().width : 0, q = {
      left: D.left,
      right: D.left + x.clientWidth,
      scrollLeft: x.scrollLeft,
      maxScroll: x.scrollWidth - x.clientWidth,
      stickyLeft: I
    }, ne = pc(q, U);
    if (ne === null) return;
    const we = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Fd(q, U);
    typeof x.scrollTo == "function" ? x.scrollTo({ left: ne, behavior: we ? "auto" : "smooth" }) : x.scrollLeft = ne;
  }, [f, k, s, g, w, h]);
}
const Id = new Set(un.neckStyle.markers), Dd = un.STRING_NAMES;
function ic({ string: f }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      f + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Dd[f] })
    ] }),
    f === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : f === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const $d = (f) => ({ "--string-thickness": 1.25 + f * 0.45 + "px" }), Bd = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Ud({ min: f, max: k }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: k - f + 1 }, (s, g) => {
      const w = f + g;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: w === 0 ? "open-fret" : "", children: [
        w,
        w > 0 && w % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Id.has(w) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, w);
    })
  ] }) });
}
function Vd({ area: f, marks: k = [], mutedStrings: s = [], disabled: g = !1, onAnswer: w, caption: h = "Otelauta", follow: E = "hints", playback: S }) {
  const { strings: T, min: C, max: j } = f, x = Math.max(1, C), z = Math.max(0, j - x + 1), D = he.useMemo(() => {
    if (!z) return "";
    const Q = 46, oe = un.neckStyle.rail + (x - 1) * Q, xe = un.neckSurface({ count: j, cell: Q, row: Q, firstY: Q / 2 }), Ce = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${oe} 0 ${z * Q} ${6 * Q}" preserveAspectRatio="none">${xe}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(Ce)}")`;
  }, [x, z, j]), U = { "--cols": z, "--neck-surface": D }, [A, I] = he.useState({ string: Math.min(...T), fret: C }), q = he.useRef(null), ne = new Map(k.map((Q) => [Zt(Q), Q])), ie = k.map((Q) => `${Zt(Q)}${Q.kind}`).join(",");
  he.useEffect(() => {
    if (E !== "hints") return;
    const Q = q.current, oe = Q?.querySelector(".target, .anchor");
    Q && oe && !oe.matches("th.open-fret") && (Q.scrollLeft += oe.getBoundingClientRect().left - Q.getBoundingClientRect().left - Q.clientWidth / 2 + oe.clientWidth / 2);
  }, [ie, E]), he.useEffect(() => {
    E === "playing" && q.current && (q.current.scrollLeft = 0);
  }, [E, C, j]);
  const we = k.find((Q) => Q.kind === "playing");
  hc(q, ".playing", we ? Zt(we) : "", { stickySelector: "tbody th", enabled: E === "playing", playback: S });
  const [Ee, Ae] = he.useState({ left: !1, right: !1 });
  he.useEffect(() => {
    const Q = q.current;
    if (!Q) return;
    const oe = () => {
      const Ce = Q.scrollLeft > 2, Ie = Q.scrollLeft + Q.clientWidth < Q.scrollWidth - 2;
      Ae((Pe) => Pe.left === Ce && Pe.right === Ie ? Pe : { left: Ce, right: Ie });
    };
    oe(), Q.addEventListener("scroll", oe, { passive: !0 });
    const xe = typeof ResizeObserver > "u" ? null : new ResizeObserver(oe);
    return xe?.observe(Q), () => {
      Q.removeEventListener("scroll", oe), xe?.disconnect();
    };
  }, [ie, C, j]);
  const fe = T.includes(A.string) && A.fret >= C && A.fret <= j ? A : { string: Math.min(...T), fret: C };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (Ee.left ? " more-left" : "") + (Ee.right ? " more-right" : ""), children: [
    (Ee.left || Ee.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      Ee.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      Ee.left && Ee.right ? "molemmilla puolilla" : Ee.right ? "oikealla" : "vasemmalla",
      Ee.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: q, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: U, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Ud, { min: x, max: j }),
      /* @__PURE__ */ a.jsx("tbody", { children: un.OPEN_PITCHES.map((Q, oe) => /* @__PURE__ */ a.jsxs("tr", { className: T.includes(oe) ? "" : "unused", style: $d(oe), children: [
        C > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${oe + 1}. kieli: ${br[oe]}${s.includes(oe) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(ic, { string: oe }),
          s.includes(oe) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        Td([oe], C, j).map((xe) => {
          const Ce = ne.get(Zt(xe)), Ie = `${br[oe]}-kieli, ${cc(xe.fret)}`, Pe = xe.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(Pe, { scope: xe.fret === 0 ? "row" : void 0, className: `${xe.fret === 0 ? "open-fret " : ""}${Ce ? Ce.kind === "answer" ? "target" : Ce.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": oe,
              "data-fret": xe.fret,
              tabIndex: fe.string === oe && fe.fret === xe.fret ? 0 : -1,
              onFocus: () => I(xe),
              onKeyDown: (Te) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(Te.key)) return;
                Te.preventDefault();
                const Ue = [...T].sort((W, $) => W - $), De = Ue.indexOf(oe), ue = Te.key === "ArrowUp" ? Ue[Math.max(0, De - 1)] : Te.key === "ArrowDown" ? Ue[Math.min(Ue.length - 1, De + 1)] : oe, L = Te.key === "Home" ? C : Te.key === "End" ? j : Math.max(C, Math.min(j, xe.fret + (Te.key === "ArrowRight" ? 1 : Te.key === "ArrowLeft" ? -1 : 0)));
                Te.currentTarget.closest("table")?.querySelector(`button[data-string="${ue}"][data-fret="${L}"]`)?.focus();
              },
              disabled: g || !T.includes(oe),
              "aria-label": Ie + (Ce ? `, ${Bd[Ce.kind]}${Ce.label ? " " + Ce.label : ""}` : ""),
              onClick: () => w?.(xe),
              children: [
                xe.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(ic, { string: oe }),
                  s.includes(oe) && " ×"
                ] }),
                Ce ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: Ce.label || "●" }) : null
              ]
            }
          ) }, xe.fret);
        })
      ] }, oe)) })
    ] }) })
  ] });
}
const ai = 9, ci = (f) => f.split(" ").map((k) => ({
  string: "eBGDAE".indexOf(k[0]),
  fret: Number(k.slice(1))
})), mc = [
  {
    id: "R0",
    version: 1,
    name: "Duuri",
    blurb: "Lyhyempi aloitus, neljä säveltä",
    chord: { rootPc: ai, type: "maj" },
    steps: ci("E5 A4 A7 D7"),
    fingering: { up: [2, 1, 4, 4], down: [4, 4, 1, 2] },
    view: { min: 4, max: 8 },
    hand: {
      up: { start: 4, cues: [{ order: 3, kind: "note", text: "Sama pikkusormi siirtyy viereiselle kielelle." }] },
      down: { start: 4, cues: [{ order: 1, kind: "note", text: "Sama pikkusormi siirtyy viereiselle kielelle." }] }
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
    hand: {
      up: { start: 4, cues: [
        { order: 2, kind: "stretch", text: "Ulota nimetön 7. nauhalle, etusormi pysyy 4. nauhan kohdalla." },
        { order: 3, kind: "shift", to: 5 }
      ] },
      down: { start: 5, cues: [{ order: 6, kind: "shift", to: 4 }] }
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
    hand: {
      up: { start: 2, cues: [{ order: 5, kind: "note", text: "Sama etusormi: rullaa tai käytä toista sormea." }] },
      down: { start: 2, cues: [{ order: 4, kind: "note", text: "Sama etusormi: rullaa tai käytä toista sormea." }] }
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
    hand: {
      up: { start: 2, cues: [
        { order: 1, kind: "note", text: "Vapaa A vaimenee, kun painat samaa kieltä." },
        { order: 5, kind: "note", text: "Sama etusormi: rullaa tai käytä toista sormea." }
      ] },
      down: { start: 2, cues: [
        { order: 4, kind: "note", text: "Sama etusormi: rullaa tai käytä toista sormea." },
        { order: 8, kind: "note", text: "Nosta sormi hallitusti ja anna vapaan kielen soida." }
      ] }
    },
    fingeringTried: [],
    variantOf: { id: "R2", kind: "one-note" }
  }
], pr = (f) => mc.find((k) => k.id === f), Wd = [1, 2, 3, 4], is = {
  1: "perussävel",
  3: "terssi",
  5: "kvintti",
  "♭7": "pieni septimi"
};
function el(f, k) {
  const { rootPc: s, type: g } = f.chord, w = f.steps.map((E, S) => {
    const T = fc(E.string, E.fret), C = qr(T.midi - s), j = dc[g].tones.find(([z]) => z === C);
    if (!j) throw new Error(`Reitti ${f.id}: paikka ${Zt(E)} ei kuulu sointuun.`);
    const x = Nd(s, C, j[1]);
    return { position: T, index: S, degree: j[1], name: x, octave: Cd(T.midi, x) };
  });
  return (k === "up" ? w : [...w].reverse()).map((E, S) => ({ ...E, finger: f.fingering[k][S], beat: S, duration: 1 }));
}
const Hd = (f) => f.map(({ position: k, beat: s, duration: g }) => ({ midi: k.midi, beat: s, duration: g }));
function vc({ mode: f, level: k }) {
  const s = f !== "memory" || k === 1;
  return {
    /** Sävelnimet, sormitus, tabulatuuri, järjestys ja soitto-ohjeet. */
    all: s,
    degrees: s || k === 2,
    board: s || k < 4,
    /** Soiva tai aktiivinen sävel: liikkuva korostus paljastaisi piilotetut paikat. */
    active: s || k === 2
  };
}
function Qd(f, k, s) {
  const g = vc(k);
  if (!g.board) return [];
  const w = (h) => !g.degrees || !g.all ? h.degree : k.mode === "memory" ? `${h.name}
${h.degree}` : k.labels === "name" ? h.name : k.labels === "degree" ? h.degree : String(h.finger);
  return f.filter((h) => g.degrees || h.degree === "1").map((h) => ({
    ...h.position,
    label: w(h),
    // Opettelussa valittu sävel ei välttämättä soi, joten se ei saa Board-merkkiä "nyt soi".
    kind: g.active && s !== null && f[s] === h ? k.mode === "learn" ? "answer" : "playing" : h.degree === "1" ? "anchor" : "shape"
  }));
}
const as = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"], yc = (f) => as[f] + " asema";
function Kd(f, k) {
  const { start: s, cues: g } = f.hand[k];
  let w = s;
  return f.steps.map((h, E) => {
    const S = g.find((x) => x.order === E && x.kind === "shift"), T = g.find((x) => x.order === E && x.kind !== "shift"), C = w;
    S?.kind === "shift" && (w = S.to);
    const j = [
      E === 0 && `Aloita: ${yc(s)}, etusormi ${s}. nauhan kohdalla.`,
      w !== C && `Asemavaihto ${as[C]} → ${as[w]}: siirrä käsi ennen tätä säveltä.`,
      T && T.kind !== "shift" && T.text
    ].filter(Boolean);
    return { hand: w, shift: w !== C ? { from: C, to: w } : null, text: j.join(" "), stretch: T?.kind === "stretch" };
  });
}
const cs = (f, k) => `${f}:${k}`;
function Gd(f, k, s, g) {
  const w = { route: f, direction: k, mode: "memory" }, h = k === "up" ? "down" : "up";
  if (s === "notyet") return { ...w, mode: "learn", level: 4, text: "Käy reitti rauhassa läpi sävel kerrallaan.", button: "Avaa Opettele" };
  if (s === "peeked") return { ...w, level: 3, text: "Kokeile kerran niin, että näet vain perussävelten paikat.", button: "Kokeile tasolla 3" };
  if (g[cs(f, h)] !== "alone")
    return { ...w, direction: h, level: 4, text: "Soita seuraavaksi sama reitti toiseen suuntaan. Nousu ja lasku ovat kaksi eri asiaa.", button: h === "up" ? "Soita ylös" : "Soita alas" };
  const E = (j) => ["up", "down"].every((x) => g[cs(j, x)] === "alone"), S = ["R1", "R2", "R2a"], T = S.indexOf(f), C = [...S.slice(T + 1), ...S.slice(0, Math.max(T, 0))].find((j) => !E(j));
  return C ? {
    route: C,
    direction: "up",
    mode: "learn",
    level: 4,
    button: `Avaa ${pr(C).name}`,
    text: f === "R0" ? "Kokeile seuraavaksi A7-sointua. Siinä on yksi sävel enemmän kuin A-duurissa." : "Opettele samaa A7-sointua toista reittiä. Palaa tähän reittiin 3–7 päivän päästä."
  } : { ...w, level: 4, direction: "up", text: "Palaa 3–7 päivän päästä ja aloita suoraan ilman merkintöjä.", button: "Soita vielä ylös" };
}
const Xd = (f) => ({ strings: [0, 1, 2, 3, 4, 5], ...f.view, fixed: "box" });
function gc(f, k) {
  const s = el(f, "up"), g = el(k, "up");
  return s.flatMap((w, h) => Zt(w.position) === Zt(g[h].position) ? [] : [{ index: h, from: w, to: g[h] }]);
}
const fi = 16;
function Yd({ steps: f, guide: k, active: s, lines: g }) {
  const [w, h] = he.useState([]), E = he.useRef(null), S = he.useCallback(() => {
    const C = E.current?.parentElement;
    if (!C) return;
    const j = C.getBoundingClientRect(), x = f.map(({ position: z }) => {
      const D = C.querySelector(`button[data-string="${z.string}"][data-fret="${z.fret}"] .dot`)?.getBoundingClientRect();
      return D ? { x: D.left + D.width / 2 - j.left, y: D.top + D.height / 2 - j.top } : { x: -99, y: -99 };
    });
    h((z) => z.length === x.length && z.every((D, U) => Math.abs(D.x - x[U].x) < 0.5 && Math.abs(D.y - x[U].y) < 0.5) ? z : x);
  }, [f]);
  he.useLayoutEffect(S), he.useLayoutEffect(() => {
    const C = E.current?.parentElement, j = C?.querySelector(".fret-scroll");
    if (!C || !j) return;
    j.addEventListener("scroll", S, { passive: !0 });
    const x = typeof ResizeObserver > "u" ? null : new ResizeObserver(S);
    return x?.observe(C), () => {
      j.removeEventListener("scroll", S), x?.disconnect();
    };
  }, [S]), he.useLayoutEffect(() => {
    const C = E.current?.parentElement?.querySelector(".fret-scroll"), j = C?.querySelector(".target, .playing");
    if (!C || !j || s === null) return;
    const x = C.getBoundingClientRect(), z = C.querySelector("tbody th")?.getBoundingClientRect().width ?? 0, D = pc({
      left: x.left,
      right: x.left + C.clientWidth,
      scrollLeft: C.scrollLeft,
      maxScroll: C.scrollWidth - C.clientWidth,
      stickyLeft: j.matches("th") ? 0 : z
    }, j.getBoundingClientRect());
    D !== null && (C.scrollLeft = D, S());
  }, [s, f, S]);
  const T = w.length === f.length;
  return /* @__PURE__ */ a.jsxs("svg", { ref: E, className: "arp-route-overlay", "aria-hidden": "true", focusable: "false", children: [
    T && g && w.slice(1).map((C, j) => {
      const x = w[j], z = Math.hypot(C.x - x.x, C.y - x.y) || 1, D = (C.x - x.x) / z * fi, U = (C.y - x.y) / z * fi, A = { x: C.x - D, y: C.y - U }, I = D / fi * 7, q = U / fi * 7, ne = (k[j + 1].shift ? " arp-segment-shift" : "") + (s === j + 1 ? " arp-segment-now" : "");
      return /* @__PURE__ */ a.jsxs("g", { className: "arp-segment" + ne, children: [
        /* @__PURE__ */ a.jsx("line", { x1: x.x + D, y1: x.y + U, x2: A.x - I, y2: A.y - q }),
        /* @__PURE__ */ a.jsx("path", { d: `M${A.x} ${A.y}L${A.x - I - q * 0.6} ${A.y - q + I * 0.6}L${A.x - I + q * 0.6} ${A.y - q - I * 0.6}z` })
      ] }, j);
    }),
    T && w.map(({ x: C, y: j }, x) => /* @__PURE__ */ a.jsxs("g", { className: "arp-order" + (x === s ? " arp-order-now" : ""), children: [
      /* @__PURE__ */ a.jsx("circle", { cx: C + 14, cy: j - 10, r: "8" }),
      /* @__PURE__ */ a.jsx("text", { x: C + 14, y: j - 6.5, children: x + 1 })
    ] }, x))
  ] });
}
function Zd({ steps: f, guide: k, active: s, changed: g, label: w }) {
  const h = he.useRef(null);
  return hc(h, ".arp-tab-active", s === null ? "" : String(s), { stickySelector: "tbody th", playback: s !== null }), /* @__PURE__ */ a.jsx("div", { ref: h, className: "arp-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Tabulatuuri", children: /* @__PURE__ */ a.jsxs("table", { className: "arp-tab", "aria-label": w, children: [
    /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
      /* @__PURE__ */ a.jsx("th", { scope: "col", "aria-label": "Kieli" }),
      f.map((E, S) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: k[S].shift ? "arp-tab-shift" : void 0, "aria-current": S === s ? "step" : void 0, children: [
        k[S].shift && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "⇢" }),
          /* @__PURE__ */ a.jsx("span", { className: "sr-only", children: "asemavaihto, " })
        ] }),
        S + 1,
        E.index === g && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("span", { className: "arp-tab-changed", "aria-hidden": "true", children: "⇄" }),
          /* @__PURE__ */ a.jsx("span", { className: "sr-only", children: " vaihtunut paikka" })
        ] })
      ] }, S))
    ] }) }),
    /* @__PURE__ */ a.jsx("tbody", { children: un.STRING_NAMES.map((E, S) => /* @__PURE__ */ a.jsxs("tr", { children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": br[S] + "-kieli", children: E }),
      f.map((T, C) => {
        const j = T.position.string === S;
        return /* @__PURE__ */ a.jsx("td", { className: j ? "arp-tab-note" + (C === s ? " arp-tab-active" : "") : void 0, children: j ? /* @__PURE__ */ a.jsx("span", { children: T.position.fret }) : /* @__PURE__ */ a.jsx("span", { className: "arp-tab-empty", "aria-hidden": "true", children: "–" }) }, C);
      })
    ] }, S)) }),
    /* @__PURE__ */ a.jsx("tfoot", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", children: "sormi" }),
      f.map((E, S) => /* @__PURE__ */ a.jsx("td", { className: S === s ? "arp-tab-now" : void 0, children: E.finger }, S))
    ] }) })
  ] }) });
}
const os = { learn: "Opettele", play: "Harjoittele", memory: "Soita muistista" }, oc = { 1: "Kaikki", 2: "Asteet", 3: "Perus­sävelet", 4: "Pois" }, Jd = {
  1: "Kaikki merkinnät näkyvissä.",
  2: "Vain asteet näkyvissä.",
  3: "Vain perussävelten paikat näkyvissä.",
  4: "Soita muistista."
}, ss = { name: "Nimet", degree: "Asteet", finger: "Sormet" }, us = { up: "Ylös", down: "Alas" }, sc = { alone: "Soitin koko reitin katsomatta", peeked: "Katsoin välillä", notyet: "En vielä" }, uc = ["vapaa kieli", "etusormi", "keskisormi", "nimetön", "pikkusormi"], Jr = { min: 40, max: 120, step: 5 }, ac = (f) => jd(f.chord.rootPc) + (dc[f.chord.type].suffix || "-duuri"), di = (f) => f.id === "R0" ? ac(f) : `${ac(f)}, ${f.name}`, Tn = ({ position: f }) => f.fret === 0 ? `vapaa ${br[f.string]}-kieli` : `${br[f.string]}-kieli, ${cc(f.fret)}`, qd = pr("R1"), kc = pr("R2"), bd = pr("R2a"), ep = gc(kc, bd);
function tp() {
  const [f, k] = he.useState("learn"), [s, g] = he.useState("R1"), [w, h] = he.useState("up"), [E, S] = he.useState(2), [T, C] = he.useState(null), [j, x] = he.useState(0), [z, D] = he.useState("name"), [U, A] = he.useState(!0), [I, q] = he.useState(60), [ne, ie] = he.useState(!1), [we, Ee] = he.useState(null), [Ae, fe] = he.useState(""), [Q, oe] = he.useState({}), [xe, Ce] = he.useState(null), Ie = he.useRef(new zd()), Pe = he.useRef(0), Te = he.useRef(!1), Ue = he.useRef(null), De = he.useRef(null), ue = pr(s), L = he.useMemo(() => el(ue, w), [ue, w]), W = he.useMemo(() => Kd(ue, w), [ue, w]), $ = { mode: f, level: E, labels: z }, p = vc($), _ = f === "learn" ? j : p.active ? we : null;
  function ee() {
    Pe.current++, Te.current = !1, Ie.current.stop(), ie(!1), Ee(null);
  }
  he.useEffect(() => {
    const N = () => {
      document.hidden && ee();
    }, Re = () => {
      ee(), Ld();
    };
    return document.addEventListener("visibilitychange", N), window.addEventListener("pagehide", Re), () => {
      document.removeEventListener("visibilitychange", N), window.removeEventListener("pagehide", Re), ee();
    };
  }, []);
  async function ce(N, Re, vt) {
    ee();
    const et = Pe.current;
    fe(""), Te.current = vt, ie(vt);
    try {
      await Ie.current.playTimed(N, Re, (Me) => {
        et === Pe.current && vt && p.active && Ee(Me);
      });
    } catch (Me) {
      et === Pe.current && fe(Md(Me));
    } finally {
      et === Pe.current && (Te.current = !1, ie(!1), Ee(null));
    }
  }
  const ye = () => ce(Hd(L), I, !0), ge = () => {
    Te.current ? ee() : ye();
  }, _e = (N) => {
    ce([{ midi: N.position.midi, beat: 0, duration: 1.5 }], 60, !1);
  };
  function pe(N, Re = !1) {
    ee(), fe(""), Ce(null), C(null), N.mode && k(N.mode), N.route && g(N.route), N.direction && h(N.direction), N.level && S(N.level), (N.route && N.route !== s || N.direction && N.direction !== w) && x(0), Re && requestAnimationFrame(() => {
      De.current?.focus({ preventScroll: !0 }), (Ue.current?.getBoundingClientRect().top ?? 0) < 0 && Ue.current?.scrollIntoView({ block: "start" });
    });
  }
  const Le = (N) => pe({ ...N, ...T && { level: T } });
  function F() {
    if (ee(), T) {
      S(T), C(null);
      return;
    }
    C(E), S(1);
  }
  function Z(N) {
    ee(), Ce(N), oe((Re) => ({ ...Re, [cs(s, w)]: N }));
  }
  function B(N) {
    const Re = Math.max(0, Math.min(L.length - 1, N));
    Re !== j && (ee(), fe(""), x(Re));
  }
  function te(N) {
    f !== "learn" || N.altKey || N.ctrlKey || N.metaKey || N.target.closest('[role="region"]') || (N.key === "ArrowRight" && (N.preventDefault(), B(j + 1)), N.key === "ArrowLeft" && (N.preventDefault(), B(j - 1)));
  }
  function ae(N) {
    ee(), q((Re) => Math.max(Jr.min, Math.min(Jr.max, Re + N)));
  }
  const H = ue.variantOf && p.all ? gc(pr(ue.variantOf.id), ue)[0] : void 0, J = _ === null ? null : L[_], X = ue.fingeringTried.includes(w), se = xe && Gd(s, w, xe, Q), me = f === "memory" && (E === 4 || T === 4), ve = us[w].toLowerCase(), ze = `${f !== "memory" ? ss[z] + (z === "finger" ? " (ehdotus)" : "") : di(ue)}`, je = j === L.length - 1;
  return /* @__PURE__ */ a.jsxs("div", { className: "arp", children: [
    /* @__PURE__ */ a.jsxs("section", { ref: Ue, className: "arp-panel", "aria-labelledby": "arp-title", onKeyDown: te, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "arp-top", children: [
        /* @__PURE__ */ a.jsx("div", { className: "arp-group arp-modes", role: "group", "aria-label": "Toimintatapa", children: Object.keys(os).map((N) => /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N === f, onClick: () => {
          N !== f && pe({ mode: N });
        }, children: os[N] }, N)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "arp-choose", children: [
          /* @__PURE__ */ a.jsx("div", { className: "arp-group arp-routes", role: "group", "aria-label": "Reitti", children: mc.map((N) => /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N.id === s, "aria-label": N.name, onClick: () => Le({ route: N.id }), children: N.id === "R0" ? N.name : N.name.replace("Reitti ", "") }, N.id)) }),
          /* @__PURE__ */ a.jsx("div", { className: "arp-group arp-directions", role: "group", "aria-label": "Suunta", children: ["up", "down"].map((N) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": N === w, "aria-label": us[N], onClick: () => Le({ direction: N }), children: [
            /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: N === "up" ? "↑" : "↓" }),
            /* @__PURE__ */ a.jsx("span", { className: "arp-way", "aria-hidden": "true", children: us[N] })
          ] }, N)) })
        ] }),
        f === "memory" ? /* @__PURE__ */ a.jsx("div", { className: "arp-group arp-levels", role: "group", "aria-label": "Merkinnät", children: Wd.map((N) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": N === E, onClick: () => pe({ level: N }), children: [
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            "Taso ",
            N,
            ": "
          ] }),
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: N }),
          " ",
          /* @__PURE__ */ a.jsx("span", { className: "arp-level-name", children: oc[N] })
        ] }, N)) }, "levels") : /* @__PURE__ */ a.jsxs("div", { className: "arp-group arp-labels", role: "group", "aria-label": "Otelaudan merkit", children: [
          Object.keys(ss).map((N) => /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N === z, onClick: () => D(N), children: ss[N] }, N)),
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": U, onClick: () => A((N) => !N), children: "Järjestys" })
        ] }, "labels")
      ] }),
      /* @__PURE__ */ a.jsxs("h2", { id: "arp-title", className: "sr-only", ref: De, tabIndex: -1, children: [
        di(ue),
        ", ",
        ve,
        ". ",
        os[f]
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "arp-stage", children: [
        /* @__PURE__ */ a.jsx(
          "div",
          {
            className: `arp-board arp-view-${f === "memory" ? "memory" : z}`,
            "data-changed": H ? Zt(H.to.position) : void 0,
            children: p.board ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
              /* @__PURE__ */ a.jsx(Vd, { area: Xd(ue), marks: Qd(L, $, _), disabled: !0, follow: "playing", playback: ne, caption: ze }),
              p.all && U && /* @__PURE__ */ a.jsx(Yd, { steps: L, guide: W, active: _, lines: !0 })
            ] }) : /* @__PURE__ */ a.jsxs("p", { className: "arp-task", children: [
              "Soita ",
              s === "R0" ? "A-duuri" : ue.name.replace("Reitti", "reitti"),
              " ",
              ve,
              "."
            ] })
          }
        ),
        /* @__PURE__ */ a.jsxs("div", { className: "arp-side", children: [
          /* @__PURE__ */ a.jsx("div", { className: "arp-info", "aria-live": f === "learn" ? "polite" : "off", children: Ae ? /* @__PURE__ */ a.jsx("p", { role: "alert", className: "arp-error", children: Ae }) : J && p.all ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("p", { className: "arp-now", children: [
              /* @__PURE__ */ a.jsxs("span", { className: "arp-count", children: [
                _ + 1,
                "/",
                L.length
              ] }),
              " ",
              /* @__PURE__ */ a.jsx("strong", { children: J.name }),
              " ",
              /* @__PURE__ */ a.jsx("span", { className: "arp-degree", children: J.degree }),
              " ",
              is[J.degree]
            ] }),
            /* @__PURE__ */ a.jsxs("p", { className: "arp-place", children: [
              Tn(J),
              J.finger > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
                " · ",
                uc[J.finger],
                /* @__PURE__ */ a.jsx("span", { className: "arp-unsure", children: X ? " (kokeiltu ehdotus)" : " (ehdotus)" })
              ] })
            ] }),
            /* @__PURE__ */ a.jsxs("p", { className: "arp-cue" + (W[_].shift ? " arp-cue-shift" : ""), children: [
              W[_].shift && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "⇢ " }),
              W[_].text || (f === "learn" && je ? "Viimeinen sävel. Aloita alusta tai siirry Harjoittele-tapaan." : `${yc(W[_].hand)}.`)
            ] })
          ] }) : J ? /* @__PURE__ */ a.jsxs("p", { className: "arp-now", children: [
            /* @__PURE__ */ a.jsxs("span", { className: "arp-count", children: [
              _ + 1,
              "/",
              L.length
            ] }),
            " ",
            /* @__PURE__ */ a.jsx("span", { className: "arp-degree", children: J.degree }),
            " ",
            is[J.degree]
          ] }) : f === "play" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("p", { className: "arp-now", children: [
              di(ue),
              " ",
              ve,
              ", ",
              L.length,
              " säveltä"
            ] }),
            /* @__PURE__ */ a.jsx("p", { className: "arp-place", children: "Kuuntele ja soita mukana. Sormitus on ehdotus." }),
            /* @__PURE__ */ a.jsx("p", { className: "arp-cue", children: W[0].text })
          ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { className: "arp-now", role: "status", children: T ? "Tarkistat reittiä." : Jd[E] }),
            /* @__PURE__ */ a.jsx("p", { className: "arp-place", children: ne && !p.all ? "Malli soi. Seuraa korvalla." : `${L.length} säveltä ${ve}. Soita tasaisesti omassa tempossasi.` })
          ] }) }),
          /* @__PURE__ */ a.jsxs("div", { className: "arp-slot", children: [
            p.all && /* @__PURE__ */ a.jsx(Zd, { steps: L, guide: W, active: _, changed: H?.index ?? null, label: `${di(ue)}, ${ve}` }),
            f === "memory" && !T && E > 1 && E < 4 && /* @__PURE__ */ a.jsxs("button", { type: "button", className: "arp-fade", onClick: () => pe({ level: E + 1 }), children: [
              "Vähennä merkintöjä: ",
              oc[E + 1].replace("­", "").toLowerCase(),
              " →"
            ] }),
            me && /* @__PURE__ */ a.jsxs("div", { className: "arp-assess", children: [
              /* @__PURE__ */ a.jsx("h3", { id: "arp-assess-title", className: "sr-only", children: "Miten meni?" }),
              /* @__PURE__ */ a.jsx("div", { className: "arp-group", role: "group", "aria-labelledby": "arp-assess-title", children: Object.keys(sc).map((N) => /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": xe === N, onClick: () => Z(N), children: sc[N] }, N)) }),
              /* @__PURE__ */ a.jsxs("div", { className: "arp-next-row", children: [
                /* @__PURE__ */ a.jsx("div", { role: "status", className: "arp-next-text", children: se ? se.text : "Oma arviosi. Sitä ei tallenneta, eikä sovellus kuuntele soittoasi." }),
                se && /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-next", onClick: () => pe(se, !0), children: se.button })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "arp-bar", children: [
        f === "learn" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("button", { type: "button", className: "arp-restart", onClick: () => B(0), "aria-disabled": j === 0, children: [
            "⟲",
            "︎",
            " Alkuun"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-prev", onClick: () => B(j - 1), "aria-disabled": j === 0, children: "‹ Edellinen" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-listen", onClick: () => _e(L[j]), children: "♪ Kuule" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-forward primary", onClick: () => B(j + 1), "aria-disabled": je, children: "Seuraava ›" })
        ] }),
        f === "play" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("button", { type: "button", className: "arp-restart", onClick: () => {
            ye();
          }, children: [
            "⟲",
            "︎",
            " Alusta"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-play primary", onClick: ge, children: ne ? "■ Pysäytä" : "▶︎ Soita malli" }),
          /* @__PURE__ */ a.jsxs("div", { className: "arp-tempo", role: "group", "aria-label": "Tempo", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-label": "Hitaammin", "aria-disabled": I <= Jr.min, onClick: () => ae(-5), children: "−" }),
            /* @__PURE__ */ a.jsxs("output", { "aria-live": "polite", children: [
              I,
              /* @__PURE__ */ a.jsx("small", { children: " BPM" })
            ] }),
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-label": "Nopeammin", "aria-disabled": I >= Jr.max, onClick: () => ae(Jr.step), children: "+" })
          ] })
        ] }),
        f === "memory" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-first", onClick: () => _e(L[0]), children: "♪ Alkusävel" }),
          E < 4 && /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-play", onClick: ge, children: ne ? "■ Pysäytä" : "▶︎ Malli" }),
          (E > 1 || T) && /* @__PURE__ */ a.jsx("button", { type: "button", className: "arp-check primary", onClick: F, children: T ? `↩︎ Tasolle ${T}` : "Näytä ja tarkista" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "arp-below", children: [
      H && /* @__PURE__ */ a.jsxs("p", { className: "arp-changed-note", children: [
        /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "⇄ " }),
        "Vaihtunut paikka: ",
        Tn(H.from),
        " → ",
        Tn(H.to),
        ". Sama korkeus."
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "arp-safety", children: "Lopeta heti, jos käteen, ranteeseen tai sormiin sattuu. Älä pakota venytystä." }),
      f !== "memory" && /* @__PURE__ */ a.jsxs("details", { className: "arp-text", children: [
        /* @__PURE__ */ a.jsx("summary", { children: "Reitti tekstinä" }),
        /* @__PURE__ */ a.jsx("ol", { children: L.map((N, Re) => /* @__PURE__ */ a.jsxs("li", { children: [
          N.name,
          N.octave,
          " · ",
          N.degree,
          " ",
          is[N.degree],
          " · ",
          Tn(N),
          N.finger > 0 && ` · ${uc[N.finger]}`,
          W[Re].text && ` · ${W[Re].text}`
        ] }, Re)) }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Sormitus on ehdotus",
          X ? ", jota omistaja on kokeillut kitaralla" : ", jota ei ole vielä tarkistettu kitaralla",
          ". Käytä omaasi, jos se tuntuu luontevammalta."
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("details", { className: "arp-how", children: [
        /* @__PURE__ */ a.jsx("summary", { children: "Näin harjoittelet" }),
        /* @__PURE__ */ a.jsxs("ol", { children: [
          /* @__PURE__ */ a.jsxs("li", { children: [
            /* @__PURE__ */ a.jsx("strong", { children: "Opettele:" }),
            " katso paikka ja sormi, soita sävel kitaralla, paina Kuule ja vertaa. Siirry sitten Seuraava-painikkeella."
          ] }),
          /* @__PURE__ */ a.jsxs("li", { children: [
            /* @__PURE__ */ a.jsx("strong", { children: "Harjoittele:" }),
            " kuuntele koko reitti, soita mukana ja nosta tempoa vähitellen. Nousu ja lasku harjoitellaan erikseen."
          ] }),
          /* @__PURE__ */ a.jsxs("li", { children: [
            /* @__PURE__ */ a.jsx("strong", { children: "Soita muistista:" }),
            " vähennä merkintöjä taso kerrallaan. Näytä ja tarkista tuo ne hetkeksi takaisin."
          ] }),
          /* @__PURE__ */ a.jsx("li", { children: "Soita toista reittiä ja vertaa: mikä on samaa, mikä eri? Palaa 3–7 päivän päästä ja kokeile heti ilman merkintöjä." })
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Aste kertoo sävelen tehtävän soinnussa. Asema kertoo, minkä nauhan kohdalla etusormi on: IV asemassa 4. nauhan. Sormet: 1 etusormi, 2 keskisormi, 3 nimetön, 4 pikkusormi, 0 vapaa kieli." }),
        /* @__PURE__ */ a.jsx("p", { children: "Toimintatapaa, reittiä ja tasoa voi vaihtaa milloin vain. Sovellus ei kuuntele soittoasi eikä tallenna mitään." })
      ] }),
      f !== "memory" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(np, { onOpen: (N) => pe({ route: N, direction: "up" }, !0) }),
        /* @__PURE__ */ a.jsx(rp, { onPlay: _e, onOpen: (N) => pe({ route: N, direction: "up" }, !0), current: s })
      ] }),
      /* @__PURE__ */ a.jsxs("details", { className: "arp-sound-help", children: [
        /* @__PURE__ */ a.jsx("summary", { children: "Eikö ääni kuulu?" }),
        /* @__PURE__ */ a.jsx("p", { children: "Tarkista äänenvoimakkuus ja puhelimen äänetön tila. Malliääni on tietokoneella tehty ja soi kaikilla reiteillä samalla tavalla: se kertoo sävelkorkeudet ja järjestyksen, ei kieltä tai sormitusta. Bluetooth-kuulokkeilla korostus voi näkyä hieman ennen ääntä." })
      ] })
    ] })
  ] });
}
function np({ onOpen: f }) {
  const [k, s] = he.useState(!1), g = el(qd, "up"), w = el(kc, "up");
  return /* @__PURE__ */ a.jsxs("section", { className: "arp-extra", "aria-labelledby": "arp-compare-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "arp-compare-title", children: "Vertaa reittejä A ja B" }),
    /* @__PURE__ */ a.jsx("p", { children: "Soita kumpikin reitti ylös. Mikä näissä kahdessa on samaa, mikä eri? Mieti vastaus ennen taulukkoa." }),
    /* @__PURE__ */ a.jsxs("div", { className: "arp-controls", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => f("R1"), children: "Avaa Reitti A" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => f("R2"), children: "Avaa Reitti B" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-expanded": k, onClick: () => s((h) => !h), children: k ? "Piilota vertailu" : "Näytä vertailu" })
    ] }),
    k && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("table", { className: "arp-compare", children: [
        /* @__PURE__ */ a.jsx("caption", { children: "Samat yhdeksän sävelkorkeutta, eri paikat" }),
        /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Sävel" }),
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Aste" }),
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Reitti A" }),
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Reitti B" })
        ] }) }),
        /* @__PURE__ */ a.jsx("tbody", { children: g.map((h, E) => {
          const S = Zt(h.position) === Zt(w[E].position);
          return /* @__PURE__ */ a.jsxs("tr", { className: S ? "arp-same" : void 0, children: [
            /* @__PURE__ */ a.jsxs("th", { scope: "row", children: [
              h.name,
              h.octave
            ] }),
            /* @__PURE__ */ a.jsx("td", { children: h.degree }),
            /* @__PURE__ */ a.jsx("td", { children: Tn(h) }),
            /* @__PURE__ */ a.jsxs("td", { children: [
              Tn(w[E]),
              S && " (sama)"
            ] })
          ] }, E);
        }) })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Sävelet, järjestys ja asteet ovat samat. Paikat, sormitus ja tuntuma vaihtuvat. Reitti ei siis ole sointu, vaan yksi tapa soittaa sen sävelet." })
    ] })
  ] });
}
function rp({ onPlay: f, onOpen: k, current: s }) {
  const [g, w] = he.useState(!1), [{ from: h, to: E }] = ep;
  return /* @__PURE__ */ a.jsxs("section", { className: "arp-extra", "aria-labelledby": "arp-swap-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "arp-swap-title", children: "Vaihda yksi sävel" }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      "Soita reitti B ylös. Soita sitten muuten sama, mutta ota ",
      /* @__PURE__ */ a.jsx("strong", { children: "ensimmäinen sävel toisesta paikasta" }),
      " niin, että se kuulostaa samalta korkeudelta. Kokeile itse ennen kuin katsot."
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "arp-controls", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => f(h), children: "♪ Kuule etsittävä korkeus" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-expanded": g, onClick: () => w((S) => !S), children: g ? "Piilota vaihto" : "Näytä vaihto" })
    ] }),
    g && /* @__PURE__ */ a.jsxs("div", { className: "arp-swap", children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        /* @__PURE__ */ a.jsxs("strong", { children: [
          Tn(h),
          " → ",
          Tn(E),
          "."
        ] }),
        " Sävelkorkeus ja aste (",
        h.degree,
        ") pysyvät samoina, ja muut kahdeksan paikkaa ovat ennallaan. Vain käden työ muuttuu."
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "arp-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => k("R2"), disabled: s === "R2", children: "Avaa Reitti B" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => k("R2a"), disabled: s === "R2a", children: "Avaa Reitti B2" })
      ] }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Jatka itse: vaihda reitissä A jokin sävel toiseen paikkaan, jossa sen korkeus pysyy samana. ",
        /* @__PURE__ */ a.jsx("a", { href: "otelautaopas-beta.html?toonikka=A&sointu=7&ote=all#soinnut", children: "Otelautaopas" }),
        " näyttää A7-soinnun sävelet koko kaulalla."
      ] })
    ] })
  ] });
}
Ed.createRoot(document.getElementById("arpeggiot")).render(/* @__PURE__ */ a.jsx(tp, {}));
