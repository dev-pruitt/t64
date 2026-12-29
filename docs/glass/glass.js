// \0rolldown/runtime.js
var o = Object.create, hn = Object.defineProperty, hr = Object.getOwnPropertyDescriptor, wo = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of wo(t)) !a.call(e, i) && i !== n && (r = hr(t, i), hn(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, 
// node_modules/scheduler/cjs/scheduler.production.js
c = /* @__PURE__ */ e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, te());
			else {
				var t = n(l);
				t !== null && re(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function ee() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && re(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? te() : S = !1;
			}
		}
	}
	var te;
	if (typeof y == "function") te = function() {
		y(ee);
	};
	else if (typeof MessageChannel < "u") {
		var D = new MessageChannel(), ne = D.port2;
		D.port1.onmessage = ee, te = function() {
			ne.postMessage(null);
		};
	} else te = function() {
		_(ee, 0);
	};
	function re(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, re(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, te()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/index.js
l = /* @__PURE__ */ e(((e, t) => {
	t.exports = c();
})), 
// node_modules/react/cjs/react.production.js
u = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator, h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	function y() {}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ee(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var te = /\/+/g;
	function D(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function ne(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ne(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + D(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(te, "$&/") + "/"), ne(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ee(o) && (o = function(e, t) {
			return E(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(te, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + D(a, u), c += ne(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = m && e[m] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + D(a, u++), c += ne(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ne(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function re(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ne(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function O(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ie = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function ae(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, ie);
		} catch (e) {
			ie(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function oe(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ae(oe.bind(null, e));
	}
	var se = {
		map: re,
		forEach: function(e, t, n) {
			re(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return re(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return re(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ee(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = se, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = oe, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ee, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: O
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ae, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.1";
})), 
// node_modules/react/index.js
d = /* @__PURE__ */ e(((e, t) => {
	t.exports = u();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
f = /* @__PURE__ */ e(((e) => {
	var t = d();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key"), c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function l(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : r === s ? s : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = c.T, n = i.p;
		try {
			if (c.T = null, i.p = 2, e) return e();
		} finally {
			c.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = l(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = l(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = l(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return c.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return c.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), 
// node_modules/react-dom/index.js
p = /* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = f();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
m = /* @__PURE__ */ e(((e) => {
	var t = l(), n = d(), r = p();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = u(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function f(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && f(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function m(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function h(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function g(e) {
		var t = [null, null], n = m(e);
		return n === null || _(t, e, n.child, { foundSelf: !1 }), t;
	}
	function _(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && _(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function v(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var y = null, b = null;
	function x(e, t, n) {
		return e === n || e === t && (y = e, !0);
	}
	function S(e, t, n) {
		return e === n ? (b = e, !1) : e === t && (b !== null && (y = e), !0);
	}
	function C(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function w(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var T = Object.assign, E = Symbol.for("react.element"), ee = Symbol.for("react.transitional.element"), te = Symbol.for("react.portal"), D = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), re = Symbol.for("react.profiler"), O = Symbol.for("react.consumer"), ie = Symbol.for("react.context"), ae = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), se = Symbol.for("react.suspense_list"), ce = Symbol.for("react.memo"), le = Symbol.for("react.lazy"), ue = Symbol.for("react.activity"), k = Symbol.for("react.legacy_hidden"), de = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), fe = Symbol.for("react.recoverable"), pe = Symbol.iterator;
	function me(e) {
		return typeof e != "object" || !e ? null : typeof (e = pe && e[pe] || e["@@iterator"]) == "function" ? e : null;
	}
	var he = Symbol.for("react.client.reference");
	function ge(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === he ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case D: return "Fragment";
			case re: return "Profiler";
			case ne: return "StrictMode";
			case oe: return "Suspense";
			case se: return "SuspenseList";
			case ue: return "Activity";
			case A: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case te: return "Portal";
			case ie: return e.displayName || "Context";
			case O: return (e._context.displayName || "Context") + ".Consumer";
			case ae:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case ce: return (t = e.displayName || null) === null ? ge(e.type) || "Memo" : t;
			case le:
				t = e._payload, e = e._init;
				try {
					return ge(e(t));
				} catch {}
		}
		return null;
	}
	var j = Array.isArray, M = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, N = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _e = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ve = [], ye = -1;
	function P(e) {
		return { current: e };
	}
	function F(e) {
		0 > ye || (e.current = ve[ye], ve[ye] = null, ye--);
	}
	function I(e, t) {
		ye++, ve[ye] = e.current, e.current = t;
	}
	var be = P(null), xe = P(null), Se = P(null), Ce = P(null);
	function we(e, t) {
		switch (I(Se, t), I(xe, e), I(be, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? g6(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = g6(t), e = _6(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		F(be), I(be, e);
	}
	function Te() {
		F(be), F(xe), F(Se);
	}
	function Ee(e) {
		var t = e.memoizedState;
		t !== null && (Cx._currentValue = t.memoizedState, I(Ce, e)), t = be.current;
		var n = _6(t, e.type);
		t !== n && (I(xe, e), I(be, n));
	}
	function et(e) {
		xe.current === e && (F(be), F(xe)), Ce.current === e && (F(Ce), Cx._currentValue = _e);
	}
	var tt, nt;
	function rt(e) {
		if (tt === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			tt = t && t[1] || "", nt = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + tt + e + nt;
	}
	var it = !1;
	function at(e, t) {
		if (!e || it) return "";
		it = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			it = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? rt(n) : "";
	}
	function ot(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return rt(e.type);
			case 16: return rt("Lazy");
			case 13: return e.child !== t && t !== null ? rt("Suspense Fallback") : rt("Suspense");
			case 19: return rt("SuspenseList");
			case 0:
			case 15: return at(e.type, !1);
			case 11: return at(e.type.render, !1);
			case 1: return at(e.type, !0);
			case 31: return rt("Activity");
			case 30: return rt("ViewTransition");
			default: return "";
		}
	}
	function st(e) {
		try {
			var t = "", n = null;
			do
				t += ot(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ct = Object.prototype.hasOwnProperty, lt = t.unstable_scheduleCallback, ut = t.unstable_cancelCallback, dt = t.unstable_shouldYield, ft = t.unstable_requestPaint, pt = t.unstable_now, L = t.unstable_getCurrentPriorityLevel, mt = t.unstable_ImmediatePriority, ht = t.unstable_UserBlockingPriority, gt = t.unstable_NormalPriority, R = t.unstable_LowPriority, _t = t.unstable_IdlePriority, vt = t.log, yt = t.unstable_setDisableYieldValue, bt = null, xt = null;
	function St(e) {
		if (typeof vt == "function" && yt(e), xt && typeof xt.setStrictMode == "function") try {
			xt.setStrictMode(bt, e);
		} catch {}
	}
	var Ct = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (z(e) / wt | 0) | 0;
	}, z = Math.log, wt = Math.LN2, Tt = 256, Et = 262144, B = 4194304;
	function en(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function tn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = en(n)) : i = en(o) : i = en(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = en(n)) : i = en(o) : i = en(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function nn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function rn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Ct(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function an(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function on() {
		var e = B;
		return !((B <<= 1) & 62914560) && (B = 4194304), e;
	}
	function sn(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function V(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function cn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ct(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function ln(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ct(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function H(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : un(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function un(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function U(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function dn() {
		var e = N.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : u5(e.type) : e;
	}
	function fn(e, t) {
		var n = N.p;
		try {
			return N.p = e, t();
		} finally {
			N.p = n;
		}
	}
	var pn = Math.random().toString(36).slice(2), mn = "__reactFiber$" + pn, W = "__reactProps$" + pn, hn = "__reactContainer$" + pn, gn = "__reactEvents$" + pn, _n = "__reactListeners$" + pn, vn = "__reactHandles$" + pn, yn = "__reactResources$" + pn, bn = "__reactMarker$" + pn, xn = "__reactLoad$" + pn;
	function Sn(e) {
		delete e[mn], delete e[W], delete e[_n], delete e[vn];
	}
	function Cn(e) {
		var t;
		if (t = e[mn]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[hn] || n[mn]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = m8(e); e !== null;) {
					if (n = e[mn]) return n;
					e = m8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function wn(e) {
		if (e = e[mn] || e[hn]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Tn(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function En(e) {
		var t = e[yn];
		return t ||= e[yn] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function er(e) {
		e[bn] = !0;
	}
	function tr(e) {
		e[xn] = void 0;
	}
	var nr = /* @__PURE__ */ new Set(), rr = {};
	function ir(e, t) {
		ar(e, t), ar(e + "Capture", t);
	}
	function ar(e, t) {
		for (rr[e] = t, e = 0; e < t.length; e++) nr.add(t[e]);
	}
	var or = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), sr = {}, cr = {}, G = !1;
	function lr() {
		var e = G;
		return G = !1, e;
	}
	function ur(e, t, n) {
		if (ct.call(cr, t) || !ct.call(sr, t) && (or.test(t) ? cr[t] = !0 : (sr[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function dr(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function fr(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function pr(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function mr(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function hr(e) {
		if (!e._valueTracker) {
			var t = mr(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function gr(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = mr(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var _r = /[\n"\\]/g;
	function vr(e) {
		return e.replace(_r, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function yr(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + pr(t)) : e.value !== "" + pr(t) && (e.value = "" + pr(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : K(e, pr(n)) : o === "number" && e.value == t ? K(e, pr(e.value)) : K(e, pr(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + pr(s) : e.removeAttribute("name");
	}
	function br(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				hr(e);
				return;
			}
			n = n == null ? "" : "" + pr(n), t = t == null ? n : "" + pr(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), hr(e);
	}
	function K(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function xr(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + pr(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function q(e, t, n) {
		t != null && ((t = "" + pr(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + pr(n);
	}
	function Sr(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (j(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = pr(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), hr(e);
	}
	function Cr(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var wr = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Tr(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || wr.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Er(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", G = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (Tr(e, a, r), G = !0);
		} else for (var o in t) t.hasOwnProperty(o) && Tr(e, o, t[o]);
	}
	function ei(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var ti = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), ni = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function ri(e) {
		return ni.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function ii() {}
	var ai = null;
	function oi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var si = null, ci = null;
	function li(e) {
		var t = wn(e);
		if (t && (e = t.stateNode)) {
			var n = e[W] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (yr(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + vr("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[W] || null;
								if (!a) throw Error(i(90));
								yr(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && gr(r);
					}
					break;
				case "textarea":
					q(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && xr(e, !!n.multiple, t, !1);
			}
		}
	}
	var ui = !1;
	function di(e, t, n) {
		if (ui) return e(t, n);
		ui = !0;
		try {
			return e(t);
		} finally {
			if (ui = !1, (si !== null || ci !== null) && (C2(), si && (t = si, e = ci, ci = si = null, li(t), e))) for (t = 0; t < e.length; t++) li(e[t]);
		}
	}
	function fi(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[W] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var pi = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, mi = !1;
	if (pi) try {
		var hi = {};
		Object.defineProperty(hi, "passive", { get: function() {
			mi = !0;
		} }), window.addEventListener("test", hi, hi), window.removeEventListener("test", hi, hi);
	} catch {
		mi = !1;
	}
	var gi = null, _i = null, vi = null;
	function yi() {
		if (vi) return vi;
		var e, t = _i, n = t.length, r, i = "value" in gi ? gi.value : gi.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return vi = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function bi(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function xi() {
		return !0;
	}
	function Si() {
		return !1;
	}
	function Ci(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? xi : Si, this.isPropagationStopped = Si, this;
		}
		return T(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = xi);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = xi);
			},
			persist: function() {},
			isPersistent: xi
		}), t;
	}
	var wi = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Ti = Ci(wi), Ei = T({}, wi, {
		view: 0,
		detail: 0
	}), ea = Ci(Ei), ta, na, ra, ia = T({}, Ei, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: ha,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ra && (ra && e.type === "mousemove" ? (ta = e.screenX - ra.screenX, na = e.screenY - ra.screenY) : na = ta = 0, ra = e), ta);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : na;
		}
	}), aa = Ci(ia), oa = Ci(T({}, ia, { dataTransfer: 0 })), sa = Ci(T({}, Ei, { relatedTarget: 0 })), ca = Ci(T({}, wi, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), la = Ci(T({}, wi, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), ua = Ci(T({}, wi, { data: 0 })), da = {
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
	}, fa = {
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
	}, pa = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function ma(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = pa[e]) ? !!t[e] : !1;
	}
	function ha() {
		return ma;
	}
	var ga = Ci(T({}, Ei, {
		key: function(e) {
			if (e.key) {
				var t = da[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = bi(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? fa[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ha,
		charCode: function(e) {
			return e.type === "keypress" ? bi(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? bi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), _a = Ci(T({}, ia, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), va = Ci(T({}, wi, { submitter: 0 })), ya = Ci(T({}, Ei, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ha
	})), ba = Ci(T({}, wi, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), xa = Ci(T({}, ia, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Sa = Ci(T({}, wi, {
		newState: 0,
		oldState: 0,
		source: 0
	})), Ca = [
		9,
		13,
		27,
		32
	], wa = pi && "CompositionEvent" in window, Ta = null;
	pi && "documentMode" in document && (Ta = document.documentMode);
	var Ea = pi && "TextEvent" in window && !Ta, eo = pi && (!wa || Ta && 8 < Ta && 11 >= Ta), to = " ", no = !1;
	function ro(e, t) {
		switch (e) {
			case "keyup": return Ca.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function io(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var ao = !1, J = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function oo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!J[e.type] : t === "textarea";
	}
	function so(e, t, n, r) {
		si ? ci ? ci.push(r) : ci = [r] : si = r, t = e6(t, "onChange"), 0 < t.length && (n = new Ti("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var co = null, lo = null;
	function uo(e) {
		b3(e, 0);
	}
	function fo(e) {
		if (gr(Tn(e))) return e;
	}
	function po(e, t) {
		if (e === "change") return t;
	}
	var mo = !1;
	if (pi) {
		var ho;
		if (pi) {
			var go = "oninput" in document;
			if (!go) {
				var _o = document.createElement("div");
				_o.setAttribute("oninput", "return;"), go = typeof _o.oninput == "function";
			}
			ho = go;
		} else ho = !1;
		mo = ho && (!document.documentMode || 9 < document.documentMode);
	}
	function vo() {
		co && (co.detachEvent("onpropertychange", yo), lo = co = null);
	}
	function yo(e) {
		if (e.propertyName === "value" && fo(lo)) {
			var t = [];
			so(t, lo, e, oi(e)), di(uo, t);
		}
	}
	function bo(e, t, n) {
		e === "focusin" ? (vo(), co = t, lo = n, co.attachEvent("onpropertychange", yo)) : e === "focusout" && vo();
	}
	function xo(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return fo(lo);
	}
	function So(e, t) {
		if (e === "click") return fo(t);
	}
	function Co(e, t) {
		if (e === "input" || e === "change") return fo(t);
	}
	var wo = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function To(e, t) {
		if (wo(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!ct.call(t, i) || !wo(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Eo(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function es(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ts(e, t) {
		var n = es(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = es(n);
		}
	}
	function ns(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ns(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function rs(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Eo(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Eo(e.document);
		}
		return t;
	}
	function is(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var as = pi && "documentMode" in document && 11 >= document.documentMode, os = null, ss = null, cs = null, ls = !1;
	function us(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ls || os == null || os !== Eo(r) || (r = os, "selectionStart" in r && is(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), cs && To(cs, r) || (cs = r, r = e6(ss, "onSelect"), 0 < r.length && (t = new Ti("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = os)));
	}
	function ds(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var fs = {
		animationend: ds("Animation", "AnimationEnd"),
		animationiteration: ds("Animation", "AnimationIteration"),
		animationstart: ds("Animation", "AnimationStart"),
		transitionrun: ds("Transition", "TransitionRun"),
		transitionstart: ds("Transition", "TransitionStart"),
		transitioncancel: ds("Transition", "TransitionCancel"),
		transitionend: ds("Transition", "TransitionEnd")
	}, ps = {}, ms = {};
	pi && (ms = document.createElement("div").style, "AnimationEvent" in window || (delete fs.animationend.animation, delete fs.animationiteration.animation, delete fs.animationstart.animation), "TransitionEvent" in window || delete fs.transitionend.transition);
	function hs(e) {
		if (ps[e]) return ps[e];
		if (!fs[e]) return e;
		var t = fs[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ms) return ps[e] = t[n];
		return e;
	}
	var gs = hs("animationend"), _s = hs("animationiteration"), vs = hs("animationstart"), ys = hs("transitionrun"), bs = hs("transitionstart"), xs = hs("transitioncancel"), Ss = hs("transitionend"), Cs = /* @__PURE__ */ new Map(), ws = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ws.push("scrollEnd");
	function Ts(e, t) {
		Cs.set(e, t), ir(t, [e]);
	}
	var Es = 0;
	function ec(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = i2.identifierPrefix;
		var n = Es++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function tc(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = f2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function nc(e, t) {
		return e = tc(e), (t = tc(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var rc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ic = [], ac = 0, oc = 0;
	function sc() {
		for (var e = ac, t = oc = ac = 0; t < e;) {
			var n = ic[t];
			ic[t++] = null;
			var r = ic[t];
			ic[t++] = null;
			var i = ic[t];
			ic[t++] = null;
			var a = ic[t];
			if (ic[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && dc(n, i, a);
		}
	}
	function cc(e, t, n, r) {
		ic[ac++] = e, ic[ac++] = t, ic[ac++] = n, ic[ac++] = r, oc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function lc(e, t, n, r) {
		return cc(e, t, n, r), fc(e);
	}
	function uc(e, t) {
		return cc(e, null, null, t), fc(e);
	}
	function dc(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ct(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function fc(e) {
		if (50 < p2) throw p2 = 0, m2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var pc = {};
	function mc(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function hc(e, t, n, r) {
		return new mc(e, t, n, r);
	}
	function gc(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function _c(e, t) {
		var n = e.alternate;
		return n === null ? (n = hc(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function vc(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function yc(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") gc(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, be.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ue: return e = hc(31, n, t, a), e.elementType = ue, e.lanes = o, e;
			case D: return bc(n.children, a, o, t);
			case ne:
				s = 8, a |= 24;
				break;
			case re: return e = hc(12, n, t, a | 2), e.elementType = re, e.lanes = o, e;
			case oe: return e = hc(13, n, t, a), e.elementType = oe, e.lanes = o, e;
			case se: return e = hc(19, n, t, a), e.elementType = se, e.lanes = o, e;
			case k:
			case A: return e = a | 32, e = hc(30, n, t, e), e.elementType = A, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ie:
						s = 10;
						break e;
					case O:
						s = 9;
						break e;
					case ae:
						s = 11;
						break e;
					case ce:
						s = 14;
						break e;
					case le:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = hc(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function bc(e, t, n, r) {
		return e = hc(7, e, r, t), e.lanes = n, e;
	}
	function xc(e, t, n) {
		return e = hc(6, e, null, t), e.lanes = n, e;
	}
	function Sc(e) {
		var t = hc(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Cc(e, t, n) {
		return t = hc(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var wc = /* @__PURE__ */ new WeakMap();
	function Tc(e, t) {
		if (typeof e == "object" && e) {
			var n = wc.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: st(t)
			}, wc.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: st(t)
		};
	}
	var Ec = [], el = 0, tl = null, nl = 0, rl = [], il = 0, al = null, ol = 1, sl = "";
	function cl(e, t) {
		Ec[el++] = nl, Ec[el++] = tl, tl = e, nl = t;
	}
	function ll(e, t, n) {
		rl[il++] = ol, rl[il++] = sl, rl[il++] = al, al = e;
		var r = ol;
		e = sl;
		var i = 32 - Ct(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ct(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, ol = 1 << 32 - Ct(t) + i | n << i | r, sl = a + e;
		} else ol = 1 << a | n << i | r, sl = e;
	}
	function ul(e) {
		e.return !== null && (cl(e, 1), ll(e, 1, 0));
	}
	function dl(e) {
		for (; e === tl;) tl = Ec[--el], Ec[el] = null, nl = Ec[--el], Ec[el] = null;
		for (; e === al;) al = rl[--il], rl[il] = null, sl = rl[--il], rl[il] = null, ol = rl[--il], rl[il] = null;
	}
	function fl(e, t) {
		rl[il++] = ol, rl[il++] = sl, rl[il++] = al, ol = t.id, sl = t.overflow, al = e;
	}
	var pl = null, ml = null, Y = !1, hl = null, gl = !1, _l = Error(i(519));
	function vl(e) {
		throw wl(Tc(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), _l;
	}
	function yl(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[mn] = e, t[W] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < v3.length; n++) $(v3[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), br(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), Sr(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || o6(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = ii), t = !0) : t = !1, t || vl(e, !0);
	}
	function bl(e) {
		for (pl = e.return; pl;) switch (pl.tag) {
			case 5:
			case 31:
			case 13:
				gl = !1;
				return;
			case 27:
			case 3:
				gl = !0;
				return;
			default: pl = pl.return;
		}
	}
	function xl(e) {
		if (e !== pl) return !1;
		if (!Y) return bl(e), Y = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || y6(e.type, e.memoizedProps)), n = !n), n && ml && vl(e), bl(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			ml = p8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			ml = p8(e);
		} else t === 27 ? (t = ml, eb(e.type) ? (e = f8, f8 = null, ml = e) : ml = t) : ml = pl ? d8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Sl() {
		ml = pl = null, Y = !1;
	}
	function Cl() {
		var e = hl;
		return e !== null && (Cy === null ? Cy = e : Cy.push.apply(Cy, e), hl = null), e;
	}
	function wl(e) {
		hl === null ? hl = [e] : hl.push(e);
	}
	var Tl = P(null), El = null, eu = null;
	function tu(e, t, n) {
		I(Tl, t._currentValue), t._currentValue = n;
	}
	function nu(e) {
		e._currentValue = Tl.current, F(Tl);
	}
	function ru(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function iu(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), ru(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), ru(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), ru(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function au(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					wo(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ce.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Cx] : e.push(Cx));
			}
			a = a.return;
		}
		return e !== null && iu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function ou(e) {
		for (e = e.firstContext; e !== null;) {
			if (!wo(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function su(e) {
		El = e, eu = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function cu(e) {
		return uu(El, e);
	}
	function lu(e, t) {
		return El === null && su(e), uu(e, t);
	}
	function uu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, eu === null) {
			if (e === null) throw Error(i(308));
			eu = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else eu = eu.next = t;
		return n;
	}
	var du = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, fu = t.unstable_scheduleCallback, pu = t.unstable_NormalPriority, mu = {
		$$typeof: ie,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function hu() {
		return {
			controller: new du(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function gu(e) {
		e.refCount--, e.refCount === 0 && fu(pu, function() {
			e.controller.abort();
		});
	}
	function _u(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var vu = null, yu = null, bu = 0, xu = 0, Su = null;
	function Cu() {
		if (--bu === 0 && (vu = null, yu !== null)) {
			Su !== null && (Su.status = "fulfilled");
			var e = yu;
			yu = null, xu = 0, Su = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function wu(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Tu = M.S;
	M.S = function(e, t) {
		if (Ey = pt(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (yu === null) {
				var n = yu = [];
				bu = 0, xu = m3(), Su = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return bu++, t.then(Cu, Cu), t;
		}(e, t), vu !== null) for (var n = t3; n !== null;) _u(n, vu), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = t3; r !== null;) _u(r, n), r = r.next;
			if (xu !== 0) {
				(r = vu) === null && (r = vu = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Tu !== null && Tu(e, t);
	};
	var Eu = P(null);
	function ed() {
		var e = Eu.current;
		return e === null ? ly.pooledCache : e;
	}
	function td(e, t) {
		t === null ? I(Eu, Eu.current) : I(Eu, t.pool);
	}
	function nd() {
		var e = ed();
		return e === null ? null : {
			parent: mu._currentValue,
			pool: e
		};
	}
	var rd = Error(i(460)), id = Error(i(474)), ad = Error(i(542)), od = { then: function() {} };
	function sd(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function cd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(ii, ii), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, fd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(ii, ii);
				else {
					if ((e = ly) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, fd(e), e;
				}
				throw ud = t, rd;
		}
	}
	function ld(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ud = e, rd) : e;
		}
	}
	var ud = null;
	function dd() {
		if (ud === null) throw Error(i(459));
		var e = ud;
		return ud = null, e;
	}
	function fd(e) {
		if (e === rd || e === ad) throw Error(i(483));
	}
	var pd = null, md = 0;
	function hd(e) {
		var t = md;
		return md += 1, pd === null && (pd = []), cd(pd, e, t);
	}
	function gd(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function _d(e, t) {
		throw t.$$typeof === E ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function vd(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = _c(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? xc(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === D ? (e = d(e, t, n.props.children, r, n.key), gd(e, n), e) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === le && ld(i) === t.type) ? a(t, n.props) : yc(n.type, n.key, n.props, null, e.mode, r), gd(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? Cc(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? bc(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = xc("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case ee: return n = yc(t.type, t.key, t.props, null, e.mode, n), gd(n, t), n.return = e, n;
					case te: return t = Cc(t, e.mode, n), t.return = e, t;
					case le: return t = ld(t), f(e, t, n);
				}
				if (j(t) || me(t)) return t = bc(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, hd(t), n);
				if (t.$$typeof === ie) return f(e, lu(e, t), n);
				_d(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case ee: return n.key === i ? l(e, t, n, r) : null;
					case te: return n.key === i ? u(e, t, n, r) : null;
					case le: return n = ld(n), p(e, t, n, r);
				}
				if (j(n) || me(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, hd(n), r);
				if (n.$$typeof === ie) return p(e, t, lu(e, n), r);
				_d(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case ee: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case te: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case le: return r = ld(r), m(e, t, n, r, i);
				}
				if (j(r) || me(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, hd(r), i);
				if (r.$$typeof === ie) return m(e, t, n, lu(t, r), i);
				_d(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === D && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case ee:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === D) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), gd(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === le && ld(g) === l.type) {
										n(c, l.sibling), d = a(l, u.props), gd(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === D ? bc(u.props.children, c.mode, d, u.key) : yc(u.type, u.key, u.props, null, c.mode, d), gd(d, u), d.return = c, c = d;
						}
						return s(c);
					case te:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = a(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = Cc(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case le: return u = ld(u), h(c, l, u, d);
				}
				if (j(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), Y && cl(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
						return Y && cl(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), Y && cl(i, h), l;
				}(c, l, u, d);
				if (me(u)) {
					if (typeof (g = me(u)) != "function") throw Error(i(150));
					return u = g.call(u), function(a, s, c, l) {
						if (c == null) throw Error(i(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(a, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(a, h), Y && cl(a, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return Y && cl(a, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(a, e);
						}), Y && cl(a, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, hd(u), d);
				if (u.$$typeof === ie) return h(c, l, lu(c, u), d);
				_d(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = xc(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				md = 0;
				var i = h(e, t, n, r);
				return pd = null, i;
			} catch (t) {
				if (t === rd || t === ad) throw t;
				var a = hc(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var yd = vd(!0), bd = vd(!1), xd = !1;
	function Sd(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Cd(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function wd(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Td(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, cy & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = fc(e), dc(e, null, n), t;
		}
		return cc(e, r, t, n), fc(e);
	}
	function Ed(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ln(e, n);
		}
	}
	function ef(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var tf = !1;
	function nf() {
		if (tf) {
			var e = Su;
			if (e !== null) throw e;
		}
	}
	function rf(e, t, n, r) {
		tf = !1;
		var i = e.updateQueue;
		xd = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Q & f) === f : (r & f) === f) {
					f !== 0 && f === xu && (tf = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = T({}, d, f);
								break e;
							case 2: xd = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), _y |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function af(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function of(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) af(n[e], t);
	}
	var sf = P(null), cf = P(0);
	function lf(e, t) {
		e = hy, I(cf, e), I(sf, t), hy = e | t.baseLanes;
	}
	function uf() {
		I(cf, hy), I(sf, sf.current);
	}
	function df() {
		hy = cf.current, F(sf), F(cf);
	}
	var ff = P(null), pf = null;
	function mf(e) {
		var t = e.alternate;
		I(yf, yf.current & 1), I(ff, e), pf === null && (t === null || sf.current !== null || t.memoizedState !== null) && (pf = e);
	}
	function hf(e) {
		I(yf, yf.current), I(ff, e), pf === null && (pf = e);
	}
	function gf(e) {
		e.tag === 22 ? (I(yf, yf.current), I(ff, e), pf === null && (pf = e)) : _f();
	}
	function _f() {
		I(yf, yf.current), I(ff, ff.current);
	}
	function vf(e) {
		F(ff), pf === e && (pf = null), F(yf);
	}
	var yf = P(0);
	function bf(e, t) {
		I(ff, ff.current), I(yf, t);
	}
	function xf(e) {
		F(yf), F(ff), pf === e && (pf = null);
	}
	function Sf(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || c8(n) || l8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Cf = 0, X = null, wf = null, Tf = null, Ef = !1, ep = !1, tp = !1, np = 0, rp = 0, ip = null, ap = 0;
	function op() {
		throw Error(i(321));
	}
	function sp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!wo(e[n], t[n])) return !1;
		return !0;
	}
	function cp(e, t, n, r, i, a) {
		return Cf = a, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, M.H = e === null || e.memoizedState === null ? wh : Th, tp = !1, a = n(r, i), tp = !1, ep && (a = up(t, n, r, i)), lp(e), a;
	}
	function lp(e) {
		M.H = Ch;
		var t = wf !== null && wf.next !== null;
		if (Cf = 0, Tf = wf = X = null, Ef = !1, rp = 0, ip = null, t) throw Error(i(300));
		e === null || hg || (e = e.dependencies) !== null && ou(e) && (hg = !0);
	}
	function up(e, t, n, r) {
		X = e;
		var a = 0;
		do {
			if (ep && (ip = null), rp = 0, ep = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Tf = wf = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			M.H = Eh, o = t(n, r);
		} while (ep);
		return o;
	}
	function dp() {
		var e = M.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? vp(t) : t, e = e.useState()[0], (wf === null ? null : wf.memoizedState) !== e && (X.flags |= 1024), t;
	}
	function fp() {
		var e = np !== 0;
		return np = 0, e;
	}
	function pp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function mp(e) {
		if (Ef) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Ef = !1;
		}
		Cf = 0, Tf = wf = X = null, ep = !1, rp = np = 0, ip = null;
	}
	function hp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Tf === null ? X.memoizedState = Tf = e : Tf = Tf.next = e, Tf;
	}
	function gp() {
		if (wf === null) {
			var e = X.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = wf.next;
		var t = Tf === null ? X.memoizedState : Tf.next;
		if (t !== null) Tf = t, wf = e;
		else {
			if (e === null) throw X.alternate === null ? Error(i(467)) : Error(i(310));
			wf = e, e = {
				memoizedState: wf.memoizedState,
				baseState: wf.baseState,
				baseQueue: wf.baseQueue,
				queue: wf.queue,
				next: null
			}, Tf === null ? X.memoizedState = Tf = e : Tf = Tf.next = e;
		}
		return Tf;
	}
	function _p() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function vp(e) {
		var t = rp;
		return rp += 1, ip === null && (ip = []), e = cd(ip, e, t), t = X, (Tf === null ? t.memoizedState : Tf.next) === null && (t = t.alternate, M.H = t === null || t.memoizedState === null ? wh : Th), e;
	}
	function yp(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return vp(e);
			if (e.$$typeof === fe) return;
			if (e.$$typeof === ie) return cu(e);
		}
		throw Error(i(438, String(e)));
	}
	function bp(e) {
		var t = null, n = X.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = X.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = _p(), X.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = de;
		return t.index++, n;
	}
	function xp(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Sp(e) {
		return Cp(gp(), wf, e);
	}
	function Cp(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Cf & f) === f : (Q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === xu && (d = !0);
					else if ((Cf & p) === p) {
						u = u.next, p === xu && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, X.lanes |= p, _y |= p;
					f = u.action, tp && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, X.lanes |= f, _y |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !wo(o, e.memoizedState) && (hg = !0, d && (n = Su) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function wp(e) {
		var t = gp(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			wo(o, t.memoizedState) || (hg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Tp(e, t, n) {
		var r = X, a = gp(), o = Y;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !wo((wf || a).memoizedState, n);
		if (s && (a.memoizedState = n, hg = !0), a = a.queue, Cm(tm.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Tf !== null && !!(Tf.memoizedState.tag & 1), vm(e ? 9 : 8, { destroy: void 0 }, em.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, ly === null) throw Error(i(349));
			o || Cf & 127 || Ep(r, t, n);
		}
		return n;
	}
	function Ep(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = X.updateQueue) === null ? (t = _p(), X.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function em(e, t, n, r) {
		t.value = n, t.getSnapshot = r, nm(t) && rm(e);
	}
	function tm(e, t, n) {
		return n(function() {
			nm(t) && rm(e);
		});
	}
	function nm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !wo(e, n);
		} catch {
			return !0;
		}
	}
	function rm(e) {
		var t = uc(e, 2);
		t !== null && v2(t, e, 2);
	}
	function im(e) {
		var t = hp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), tp) {
				St(!0);
				try {
					n();
				} finally {
					St(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: xp,
			lastRenderedState: e
		}, t;
	}
	function am(e, t, n, r) {
		return e.baseState = n, Cp(e, wf, typeof r == "function" ? r : xp);
	}
	function om(e, t, n, r, a) {
		if (bh(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			M.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, sm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function sm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = M.T, o = {};
			o.types = a === null ? null : a.types, M.T = o;
			try {
				var s = n(i, r), c = M.S;
				c !== null && c(o, s), cm(e, t, s);
			} catch (n) {
				um(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), M.T = a;
			}
		} else try {
			a = n(i, r), cm(e, t, a);
		} catch (n) {
			um(e, t, n);
		}
	}
	function cm(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			lm(e, t, n);
		}, function(n) {
			return um(e, t, n);
		}) : lm(e, t, n);
	}
	function lm(e, t, n) {
		t.status = "fulfilled", t.value = n, dm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, sm(e, n)));
	}
	function um(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, dm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function dm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function fm(e, t) {
		return t;
	}
	function pm(e, t) {
		if (Y) {
			var n = ly.formState;
			if (n !== null) {
				e: {
					var r = X;
					if (Y) {
						if (ml) {
							t: {
								for (var i = ml, a = gl; i.nodeType !== 8;) if (!a || (i = d8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ml = d8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						vl(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = hp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: fm,
			lastRenderedState: t
		}, n.queue = r, n = _h.bind(null, X, r), r.dispatch = n, r = im(!1), a = yh.bind(null, X, !1, r.queue), r = hp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = om.bind(null, X, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function mm(e) {
		return hm(gp(), wf, e);
	}
	function hm(e, t, n) {
		if (t = Cp(e, t, fm)[0], e = Sp(xp)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = vp(t);
		} catch (e) {
			throw e === rd ? ad : e;
		}
		else r = t;
		t = gp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (X.flags |= 2048, vm(9, { destroy: void 0 }, gm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function gm(e, t) {
		e.action = t;
	}
	function _m(e) {
		var t = gp(), n = wf;
		if (n !== null) return hm(t, n, e);
		gp(), t = t.memoizedState, n = gp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function vm(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = X.updateQueue) === null && (t = _p(), X.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ym() {
		return gp().memoizedState;
	}
	function bm(e, t, n, r) {
		var i = hp();
		X.flags |= e, i.memoizedState = vm(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function xm(e, t, n, r) {
		var i = gp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		wf !== null && r !== null && sp(r, wf.memoizedState.deps) ? i.memoizedState = vm(t, a, n, r) : (X.flags |= e, i.memoizedState = vm(1 | t, a, n, r));
	}
	function Sm(e, t) {
		bm(8390656, 8, e, t);
	}
	function Cm(e, t) {
		xm(2048, 8, e, t);
	}
	function wm(e) {
		var t = gp().memoizedState;
		return function(e) {
			X.flags |= 4;
			var t = X.updateQueue;
			if (t === null) t = _p(), X.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (cy & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Tm(e, t) {
		return xm(4, 2, e, t);
	}
	function Em(e, t) {
		return xm(4, 4, e, t);
	}
	function eh(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function th(e, t, n) {
		n = n == null ? null : n.concat([e]), xm(4, 4, eh.bind(null, t, e), n);
	}
	function nh() {}
	function rh(e, t) {
		var n = gp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && sp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ih(e, t) {
		var n = gp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && sp(t, r[1])) return r[0];
		if (r = e(), tp) {
			St(!0);
			try {
				e();
			} finally {
				St(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ah(e, t, n) {
		return n === void 0 || Cf & 0x40000000 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = g2(), X.lanes |= e, _y |= e, n);
	}
	function oh(e, t, n, r) {
		return wo(n, t) ? n : sf.current === null ? !(Cf & 106) || Cf & 0x40000000 && !(Q & 261930) ? (hg = !0, e.memoizedState = n) : (e = g2(), X.lanes |= e, _y |= e, t) : (e = ah(e, n, r), wo(e, t) || (hg = !0), e);
	}
	function sh(e, t, n, r, i) {
		var a = N.p;
		N.p = a !== 0 && 8 > a ? a : 8;
		var o = M.T, s = {};
		s.types = o === null ? null : o.types, M.T = s, yh(e, !1, t, n);
		try {
			var c = i(), l = M.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? vh(e, t, wu(c, r), h2(e)) : vh(e, t, r, h2(e));
		} catch (n) {
			vh(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, h2());
		} finally {
			N.p = a, o !== null && s.types !== null && (o.types = s.types), M.T = o;
		}
	}
	function ch() {}
	function lh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		sh(e, uh(e).queue, t, _e, n === null ? ch : function() {
			return dh(e), n(r);
		});
	}
	function uh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: _e,
			baseState: _e,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: xp,
				lastRenderedState: _e
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: xp,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function dh(e) {
		var t = uh(e);
		t.next === null && (t = e.alternate.memoizedState), vh(e, t.next.queue, {}, h2());
	}
	function fh() {
		return cu(Cx);
	}
	function ph() {
		return gp().memoizedState;
	}
	function mh() {
		return gp().memoizedState;
	}
	function hh(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = h2();
					e = wd(n);
					var r = Td(t, e, n);
					r !== null && (v2(r, t, n), Ed(r, t, n)), t = { cache: hu() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function gh(e, t, n) {
		var r = h2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, bh(e) ? xh(t, n) : (n = lc(e, t, n, r)) !== null && (v2(n, e, r), Sh(n, t, r));
	}
	function _h(e, t, n) {
		vh(e, t, n, h2());
	}
	function vh(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (bh(e)) xh(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, wo(s, o)) return cc(e, t, i, 0), ly === null && sc(), !1;
			} catch {}
			if ((n = lc(e, t, i, r)) !== null) return v2(n, e, r), Sh(n, t, r), !0;
		}
		return !1;
	}
	function yh(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: m3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, bh(e)) {
			if (t) throw Error(i(479));
		} else (t = lc(e, n, r, 2)) !== null && v2(t, e, 2);
	}
	function bh(e) {
		var t = e.alternate;
		return e === X || t !== null && t === X;
	}
	function xh(e, t) {
		ep = Ef = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Sh(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ln(e, n);
		}
	}
	var Ch = {
		readContext: cu,
		use: yp,
		useCallback: op,
		useContext: op,
		useEffect: op,
		useImperativeHandle: op,
		useLayoutEffect: op,
		useInsertionEffect: op,
		useMemo: op,
		useReducer: op,
		useRef: op,
		useState: op,
		useDebugValue: op,
		useDeferredValue: op,
		useTransition: op,
		useSyncExternalStore: op,
		useId: op,
		useHostTransitionStatus: op,
		useFormState: op,
		useActionState: op,
		useOptimistic: op,
		useMemoCache: op,
		useCacheRefresh: op,
		useEffectEvent: op
	}, wh = {
		readContext: cu,
		use: yp,
		useCallback: function(e, t) {
			return hp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: cu,
		useEffect: Sm,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), bm(4194308, 4, eh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return bm(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			bm(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = hp();
			t = t === void 0 ? null : t;
			var r = e();
			if (tp) {
				St(!0);
				try {
					e();
				} finally {
					St(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = hp();
			if (n !== void 0) {
				var i = n(t);
				if (tp) {
					St(!0);
					try {
						n(t);
					} finally {
						St(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = gh.bind(null, X, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = hp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = im(e);
			var t = e.queue, n = _h.bind(null, X, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: nh,
		useDeferredValue: function(e, t) {
			return ah(hp(), e, t);
		},
		useTransition: function() {
			var e = im(!1);
			return e = sh.bind(null, X, e.queue, !0, !1), hp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = X, a = hp();
			if (Y) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), ly === null) throw Error(i(349));
				Q & 127 || Ep(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Sm(tm.bind(null, r, o, e), [e]), r.flags |= 2048, vm(9, { destroy: void 0 }, em.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = hp(), t = ly.identifierPrefix;
			if (Y) {
				var n = sl, r = ol;
				n = (r & ~(1 << 32 - Ct(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = np++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = ap++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: fh,
		useFormState: pm,
		useActionState: pm,
		useOptimistic: function(e) {
			var t = hp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = yh.bind(null, X, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: bp,
		useCacheRefresh: function() {
			return hp().memoizedState = hh.bind(null, X);
		},
		useEffectEvent: function(e) {
			var t = hp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (cy & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Th = {
		readContext: cu,
		use: yp,
		useCallback: rh,
		useContext: cu,
		useEffect: Cm,
		useImperativeHandle: th,
		useInsertionEffect: Tm,
		useLayoutEffect: Em,
		useMemo: ih,
		useReducer: Sp,
		useRef: ym,
		useState: function() {
			return Sp(xp);
		},
		useDebugValue: nh,
		useDeferredValue: function(e, t) {
			return oh(gp(), wf.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Sp(xp)[0], t = gp().memoizedState;
			return [typeof e == "boolean" ? e : vp(e), t];
		},
		useSyncExternalStore: Tp,
		useId: ph,
		useHostTransitionStatus: fh,
		useFormState: mm,
		useActionState: mm,
		useOptimistic: function(e, t) {
			return am(gp(), wf, e, t);
		},
		useMemoCache: bp,
		useCacheRefresh: mh,
		useEffectEvent: wm
	}, Eh = {
		readContext: cu,
		use: yp,
		useCallback: rh,
		useContext: cu,
		useEffect: Cm,
		useImperativeHandle: th,
		useInsertionEffect: Tm,
		useLayoutEffect: Em,
		useMemo: ih,
		useReducer: wp,
		useRef: ym,
		useState: function() {
			return wp(xp);
		},
		useDebugValue: nh,
		useDeferredValue: function(e, t) {
			var n = gp();
			return wf === null ? ah(n, e, t) : oh(n, wf.memoizedState, e, t);
		},
		useTransition: function() {
			var e = wp(xp)[0], t = gp().memoizedState;
			return [typeof e == "boolean" ? e : vp(e), t];
		},
		useSyncExternalStore: Tp,
		useId: ph,
		useHostTransitionStatus: fh,
		useFormState: _m,
		useActionState: _m,
		useOptimistic: function(e, t) {
			var n = gp();
			return wf === null ? (n.baseState = e, [e, n.queue.dispatch]) : am(n, wf, e, t);
		},
		useMemoCache: bp,
		useCacheRefresh: mh,
		useEffectEvent: wm
	};
	function eg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var tg = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = h2(), i = wd(r);
			i.payload = t, n != null && (i.callback = n), (t = Td(e, i, r)) !== null && (v2(t, e, r), Ed(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = h2(), i = wd(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = Td(e, i, r)) !== null && (v2(t, e, r), Ed(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = h2(), r = wd(n);
			r.tag = 2, t != null && (r.callback = t), (t = Td(e, r, n)) !== null && (v2(t, e, n), Ed(t, e, n));
		}
	};
	function ng(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !To(n, r) || !To(i, a) : !0;
	}
	function rg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && tg.enqueueReplaceState(t, t.state, null);
	}
	function ig(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = T({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function ag(e) {
		rc(e);
	}
	function og(e) {
		console.error(e);
	}
	function sg(e) {
		rc(e);
	}
	function cg(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function lg(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function ug(e, t, n) {
		return n = wd(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			cg(e, t);
		}, n;
	}
	function dg(e) {
		return e = wd(e), e.tag = 3, e;
	}
	function fg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				lg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			lg(t, n, r), typeof i != "function" && (n2 === null ? n2 = /* @__PURE__ */ new Set([this]) : n2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function pg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && au(t, n, a, !0), (n = ff.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return pf === null ? r4() : n.alternate === null && gy === 0 && (gy = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === od ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), C4(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === od ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), C4(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return C4(e, r, a), r4(), !1;
		}
		if (Y) return (t = ff.current) === null ? (r !== _l && (t = Error(i(423), { cause: r }), wl(Tc(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Tc(r, n), a = ug(e.stateNode, r, a), ef(e, a), gy !== 4 && (gy = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== _l && (e = Error(i(422), { cause: r }), wl(Tc(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Tc(o, n), Sy === null ? Sy = [o] : Sy.push(o), gy !== 4 && (gy = 2), t === null) return !0;
		r = Tc(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = ug(n.stateNode, r, e), ef(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (n2 === null || !n2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = dg(a), fg(a, e, n, r), ef(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var mg = Error(i(461)), hg = !1;
	function gg(e, t, n, r) {
		t.child = e === null ? bd(t, null, n, r) : yd(t, e.child, n, r);
	}
	function _g(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return su(t), r = cp(e, t, n, o, a, i), s = fp(), e !== null && !hg ? (pp(e, t, i), __(e, t, i)) : (Y && s && ul(t), t.flags |= 1, gg(e, t, r, i), t.child);
	}
	function vg(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !gc(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, yg(e, t, a, r, i)) : (e = yc(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !v_(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? To : n, n(o, r) && e.ref === t.ref) return __(e, t, i);
		}
		return t.flags |= 1, e = _c(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function yg(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (To(a, r) && e.ref === t.ref) {
				if (hg = !1, t.pendingProps = r = a, v_(e, i)) e.flags & 131072 && (hg = !0);
				else return t.lanes = e.lanes, __(e, t, i);
			}
		}
		return e_(e, t, n, r, i);
	}
	function bg(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Sg(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && td(t, a === null ? null : a.cachePool), a === null ? uf() : lf(t, a), gf(t);
			else return r = t.lanes = 536870912, Sg(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && td(t, null), uf(), _f()) : (td(t, a.cachePool), lf(t, a), _f(), t.memoizedState = null);
		return gg(e, t, i, n), t.child;
	}
	function xg(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Sg(e, t, n, r, i) {
		var a = ed();
		return a = a === null ? null : {
			parent: mu._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && td(t, null), uf(), gf(t), e !== null && au(e, t, r, !0), t.childLanes = i, null;
	}
	function Cg(e, t) {
		return t = l_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function wg(e, t, n) {
		return yd(t, e.child, null, n), e = Cg(t, t.pendingProps), e.flags |= 2, vf(t), t.memoizedState = null, e;
	}
	function Tg(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (Y) {
				if (r.mode === "hidden") return e = Cg(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, xg(null, e);
				if (hf(t), (e = ml) ? (e = s8(e, gl), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: al === null ? null : {
						id: ol,
						overflow: sl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Sc(e), n.return = t, t.child = n, pl = t, ml = null)) : e = null, e === null) throw vl(t);
				return t.lanes = 536870912, null;
			}
			return Cg(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (hf(t), a) {
				if (t.flags & 256) t.flags &= -257, t = wg(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (hg || au(e, t, n, !1), a = (n & e.childLanes) !== 0, hg || a) {
				if (sf.current === null) {
					if ((r = ly) !== null && (s = H(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, uc(e, s), v2(r, e, s), mg;
					r4();
				}
				t = wg(e, t, n);
			} else e = o.treeContext, ml = d8(s.nextSibling), pl = t, Y = !0, hl = null, gl = !1, e !== null && fl(t, e), t = Cg(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = _c(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Eg(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function e_(e, t, n, r, i) {
		return su(t), n = cp(e, t, n, r, void 0, i), r = fp(), e !== null && !hg ? (pp(e, t, i), __(e, t, i)) : (Y && r && ul(t), t.flags |= 1, gg(e, t, n, i), t.child);
	}
	function t_(e, t, n, r, i, a) {
		return su(t), t.updateQueue = null, n = up(t, r, n, i), lp(e), r = fp(), e !== null && !hg ? (pp(e, t, a), __(e, t, a)) : (Y && r && ul(t), t.flags |= 1, gg(e, t, n, a), t.child);
	}
	function n_(e, t, n, r, i) {
		if (su(t), t.stateNode === null) {
			var a = pc, o = n.contextType;
			typeof o == "object" && o && (a = cu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = tg, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Sd(t), o = n.contextType, a.context = typeof o == "object" && o ? cu(o) : pc, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (eg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && tg.enqueueReplaceState(a, a.state, null), rf(t, r, a, i), nf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = ig(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = pc, typeof u == "object" && u && (o = cu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && rg(t, a, r, o), xd = !1;
			var f = t.memoizedState;
			a.state = f, rf(t, r, a, i), nf(), l = t.memoizedState, s || f !== l || xd ? (typeof d == "function" && (eg(t, n, d, r), l = t.memoizedState), (c = xd || ng(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Cd(e, t), o = t.memoizedProps, u = ig(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = pc, typeof l == "object" && l && (c = cu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && rg(t, a, r, c), xd = !1, f = t.memoizedState, a.state = f, rf(t, r, a, i), nf();
			var p = t.memoizedState;
			o !== d || f !== p || xd || e !== null && e.dependencies !== null && ou(e.dependencies) ? (typeof s == "function" && (eg(t, n, s, r), p = t.memoizedState), (u = xd || ng(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ou(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Eg(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = yd(t, e.child, null, i), t.child = yd(t, null, n, i)) : gg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = __(e, t, i), e;
	}
	function r_(e, t, n, r) {
		return Sl(), t.flags |= 256, gg(e, t, n, r), t.child;
	}
	var i_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function a_(e) {
		return {
			baseLanes: e,
			cachePool: nd()
		};
	}
	function o_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= by), e;
	}
	function s_(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(yf.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (Y) {
				if (a ? mf(t) : _f(), (e = ml) ? (e = s8(e, gl), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: al === null ? null : {
						id: ol,
						overflow: sl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Sc(e), n.return = t, t.child = n, pl = t, ml = null)) : e = null, e === null) throw vl(t);
				return t.lanes = l8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, a ? (_f(), a = t.mode, o = l_({
				mode: "hidden",
				children: o
			}, a), r = bc(r, a, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = a_(n), r.childLanes = o_(e, s, n), t.memoizedState = i_, xg(null, r)) : (mf(t), c_(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, a, o, s, c) {
				if (n) return t.flags & 256 ? (mf(t), t.flags &= -257, u_(e, t, c)) : t.memoizedState === null ? (_f(), o = a.fallback, s = t.mode, a = l_({
					mode: "visible",
					children: a.children
				}, s), o = bc(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, yd(t, e.child, null, c), a = t.child, a.memoizedState = a_(c), a.childLanes = o_(e, r, c), t.memoizedState = i_, xg(null, a)) : (_f(), t.child = e.child, t.flags |= 128, null);
				if (mf(t), l8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, wl({
						value: a,
						source: null,
						stack: null
					})), u_(e, t, c);
				}
				if (hg || au(e, t, c, !1), r = (c & e.childLanes) !== 0, hg || r) {
					if (sf.current !== null) return u_(e, t, c);
					if ((r = ly) !== null && (a = H(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, uc(e, a), v2(r, e, a), mg;
					return c8(o) || r4(), u_(e, t, c);
				}
				return c8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, ml = d8(o.nextSibling), pl = t, Y = !0, hl = null, gl = !1, e !== null && fl(t, e), t = c_(t, a.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return a ? (_f(), a = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = _c(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (a = bc(a, o, n, null), a.flags |= 2) : a = _c(l, a), a.return = t, r.return = t, r.sibling = a, t.child = r, xg(null, r), r = t.child, (a = e.child.memoizedState) === null ? a = a_(n) : ((o = a.cachePool) === null ? o = nd() : (c = mu._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), a = {
			baseLanes: a.baseLanes | n,
			cachePool: o
		}), r.memoizedState = a, r.childLanes = o_(e, s, n), t.memoizedState = i_, xg(e.child, r)) : (mf(t), n = e.child, e = n.sibling, n = _c(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function c_(e, t) {
		return t = l_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function l_(e, t) {
		return e = hc(22, e, null, t), e.lanes = 0, e;
	}
	function u_(e, t, n) {
		return yd(t, e.child, null, n), e = c_(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function d_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ru(e.return, t, n);
	}
	function f_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Sf(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function p_(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function m_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function h_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = yf.current;
		if (t.flags & 128) return bf(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, bf(t, o), i === "backwards" && e !== null ? (m_(e), gg(e, t, r, n), m_(e)) : gg(e, t, r, n), r = Y ? nl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && d_(e, n, t);
			else if (e.tag === 19) d_(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				(n = f_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, m_(t)), p_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && Sf(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				p_(t, !0, n, null, a, r);
				break;
			case "together":
				p_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = f_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), p_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function g_(e, t, n) {
		var r = t.pendingProps;
		return tu(t, t.type, r.value), gg(e, t, r.children, n), t.child;
	}
	function __(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), _y |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (au(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = _c(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = _c(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function v_(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && ou(e));
	}
	function y_(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) hg = !0;
			else {
				if (!v_(e, n) && !(t.flags & 128)) return hg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							we(t, t.stateNode.containerInfo), tu(t, mu, e.memoizedState.cache), Sl();
							break;
						case 27:
						case 5:
							Ee(t);
							break;
						case 4:
							we(t, t.stateNode.containerInfo);
							break;
						case 10:
							tu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, hf(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return mf(t), t.flags |= 128, null;
								r = au(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? s_(e, t, n) : (mf(t), (e = __(e, t, n)) === null ? null : e.sibling);
							}
							mf(t);
							break;
						case 19:
							if (t.flags & 128) return h_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (au(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return h_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), bf(t, yf.current), r) break;
							return null;
						case 22: return t.lanes = 0, bg(e, t, n, t.pendingProps);
						case 24: tu(t, mu, e.memoizedState.cache);
					}
					return __(e, t, n);
				}(e, t, n);
				hg = !!(e.flags & 131072);
			}
		} else hg = !1, Y && t.flags & 1048576 && ll(t, nl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = ld(t.elementType), t.type = e, typeof e == "function") gc(e) ? (r = ig(e, r), t.tag = 1, t = n_(null, t, e, r, n)) : (t.tag = 0, t = e_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ae) {
								t.tag = 11, t = _g(null, t, e, r, n);
								break e;
							}
							if (a === ce) {
								t.tag = 14, t = vg(null, t, e, r, n);
								break e;
							}
							if (a === ie) {
								t.tag = 10, t.type = e, t = g_(null, t, n);
								break e;
							}
						}
						throw t = ge(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return e_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = ig(r, t.pendingProps), n_(e, t, r, a, n);
			case 3:
				e: {
					if (we(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Cd(e, t), rf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, tu(t, mu, r), r !== o.cache && iu(t, [mu], n, !0), nf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = r_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Tc(Error(i(424)), t), wl(a), t = r_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, ml = d8(e.firstChild), pl = t, Y = !0, hl = null, gl = !0, n = bd(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (Sl(), r === a) {
							t = __(e, t, n);
							break e;
						}
						gg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Eg(e, t), e === null ? (n = w8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Y || (t.stateNode = v6(t.type, t.pendingProps, Se.current, t)) : t.memoizedState = w8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ee(t), e === null && Y && (r = t.stateNode = h8(t.type, t.pendingProps, Se.current), pl = t, gl = !0, a = ml, eb(t.type) ? (f8 = a, ml = d8(r.firstChild)) : ml = a), gg(e, t, t.pendingProps.children, n), Eg(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Y && ((a = r = ml) && ((r = a8(r, t.type, t.pendingProps, gl)) === null ? a = !1 : (t.stateNode = r, pl = t, ml = d8(r.firstChild), gl = !1, a = !0)), a || vl(t)), Ee(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, y6(a, o) ? r = null : s !== null && y6(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = cp(e, t, dp, null, null, n), Cx._currentValue = a), Eg(e, t), gg(e, t, r, n), t.child;
			case 6: return e === null && Y && ((e = n = ml) && ((n = o8(n, t.pendingProps, gl)) === null ? e = !1 : (t.stateNode = n, pl = t, ml = null, e = !0)), e || vl(t)), null;
			case 13: return s_(e, t, n);
			case 4: return we(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = yd(t, null, r, n) : gg(e, t, r, n), t.child;
			case 11: return _g(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Eg(e, t), gg(e, t, r, n), t.child;
			case 8:
			case 12: return gg(e, t, t.pendingProps.children, n), t.child;
			case 10: return g_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, su(t), a = cu(a), r = r(a), t.flags |= 1, gg(e, t, r, n), t.child;
			case 14: return vg(e, t, t.type, t.pendingProps, n);
			case 15: return yg(e, t, t.type, t.pendingProps, n);
			case 19: return h_(e, t, n);
			case 31: return Tg(e, t, n);
			case 22: return bg(e, t, n, t.pendingProps);
			case 24: return su(t), r = cu(mu), e === null ? ((a = ed()) === null && (a = ly, o = hu(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Sd(t), tu(t, mu, a)) : ((e.lanes & n) !== 0 && (Cd(e, t), rf(t, null, null, n), nf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, tu(t, mu, r), r !== a.cache && iu(t, [mu], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), tu(t, mu, r))), gg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Y && ul(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Eg(e, t), gg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function b_(e) {
		e.flags |= 4;
	}
	function x_(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? dx(t, r) : dx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (e4()) e.flags |= 8192;
				else throw ud = od, id;
			}
		} else e.flags &= -16777217;
	}
	function S_(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !fx(t)) {
			if (e4()) e.flags |= 8192;
			else throw ud = od, id;
		}
	}
	function C_(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : on(), e.lanes |= t, xy |= t);
	}
	function w_(e, t) {
		if (!Y) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function T_(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function E_(e, t, n) {
		var r = t.pendingProps;
		switch (dl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return T_(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), nu(mu), Te(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (xl(t) ? b_(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Cl())), T_(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (b_(t), o === null ? (T_(t), x_(t, a, null, r, n)) : (T_(t), S_(t, o))) : o ? o === e.memoizedState ? (T_(t), t.flags &= -16777217) : (b_(t), T_(t), S_(t, o)) : ((e = e.memoizedProps) !== r && b_(t), T_(t), x_(t, a, e, r, n)), null;
			case 27:
				if (et(t), n = Se.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && b_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return T_(t), t.subtreeFlags &= -33554433, null;
					}
					e = be.current, xl(t) ? yl(t, e) : (e = h8(a, r, n), t.stateNode = e, b_(t));
				}
				return T_(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (et(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && b_(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return T_(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = be.current, xl(t)) yl(t, o);
					else {
						var s = h6(Se.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[mn] = t, o[W] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, l6(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && b_(t);
					}
				}
				return T_(t), t.subtreeFlags &= -33554433, x_(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && b_(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Se.current, xl(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = pl) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[mn] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || o6(e.nodeValue, n))) || vl(t, !0);
					} else e = h6(e).createTextNode(r), e[mn] = t, t.stateNode = e;
				}
				return T_(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = xl(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[mn] = t;
						} else Sl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						T_(t), e = !1;
					} else n = Cl(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (vf(t), t) : (vf(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return T_(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = xl(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[mn] = t;
						} else Sl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						T_(t), a = !1;
					} else a = Cl(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (vf(t), t) : (vf(t), null);
				}
				return vf(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), C_(t, t.updateQueue), T_(t), null);
			case 4: return Te(), e === null && C3(t.stateNode.containerInfo), t.flags |= 67108864, T_(t), null;
			case 10: return nu(t.type), T_(t), null;
			case 19:
				if (xf(t), (r = t.memoizedState) === null) return T_(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) w_(r, !1);
					else {
						if (gy !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = Sf(e)) !== null) {
								for (t.flags |= 128, w_(r, !1), e = o.updateQueue, t.updateQueue = e, C_(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) vc(n, e), n = n.sibling;
								return bf(t, yf.current & 1 | 2), Y && cl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && pt() > e2 && (t.flags |= 128, a = !0, w_(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = Sf(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, C_(t, e), w_(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !Y) return T_(t), null;
						} else 2 * pt() - r.renderingStartTime > e2 && n !== 536870912 && (t.flags |= 128, a = !0, w_(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = pt(), e.sibling = null, o = yf.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || Y ? bf(t, o) : (n = o, I(ff, t), I(yf, n), pf === null && (pf = t)), Y && cl(t, r.treeForkCount), e;
				}
				return T_(t), null;
			case 22:
			case 23: return vf(t), df(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (T_(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : T_(t), (n = t.updateQueue) !== null && C_(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && F(Eu), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), nu(mu), T_(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, T_(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function e1(e, t) {
		switch (dl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return nu(mu), Te(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return et(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (vf(t), t.alternate === null) throw Error(i(340));
					Sl();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (vf(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Sl();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return xf(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Te(), null;
			case 10: return nu(t.type), null;
			case 22:
			case 23: return vf(t), df(), e !== null && F(Eu), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return nu(mu), null;
			default: return null;
		}
	}
	function t1(e, t) {
		switch (dl(t), t.tag) {
			case 3:
				nu(mu), Te();
				break;
			case 26:
			case 27:
			case 5:
				et(t);
				break;
			case 4:
				Te();
				break;
			case 31:
				t.memoizedState !== null && vf(t);
				break;
			case 13:
				vf(t);
				break;
			case 19:
				xf(t);
				break;
			case 10:
				nu(t.type);
				break;
			case 22:
			case 23:
				vf(t), df(), e !== null && F(Eu);
				break;
			case 24: nu(mu);
		}
	}
	function n1(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			S4(t, t.return, e);
		}
	}
	function r1(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								S4(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			S4(t, t.return, e);
		}
	}
	function i1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				of(t, n);
			} catch (t) {
				S4(e, e.return, t);
			}
		}
	}
	function a1(e, t, n) {
		n.props = ig(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			S4(e, t, n);
		}
	}
	function o1(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = ec(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = db(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new fb(e);
							f(e.child, !1, e8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			S4(e, t, n);
		}
	}
	function s1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				S4(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				S4(e, t, n);
			}
			else n.current = null;
		}
	}
	function c1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) n8(e.stateNode, t[n]);
	}
	function l1(e) {
		for (var t = e.return; t !== null && (f1(t) && n8(e.stateNode, t.stateNode), !d1(t));) t = t.return;
	}
	function u1(e) {
		for (var t = e.return; t !== null && (f1(t) && r8(e.stateNode, t.stateNode), !d1(t));) t = t.return;
	}
	function d1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function f1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function p1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			S4(e, e.return, t);
		}
	}
	function m1(e, t, n) {
		try {
			var r = e.stateNode;
			d6(r, e.type, n, t), r[W] = t;
		} catch (t) {
			S4(e, e.return, t);
		}
	}
	function h1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && eb(e.type) || e.tag === 4;
	}
	function g1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || h1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && eb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function _1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = ii)), c1(e, r), G = !0;
		else if (i !== 4 && (i === 27 && (c1(e, r), r = null, eb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (_1(e, t, n, r), e = e.sibling; e !== null;) _1(e, t, n, r), e = e.sibling;
	}
	function v1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), c1(e, r), G = !0;
		else if (i !== 4 && (i === 27 && (c1(e, r), r = null, eb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (v1(e, t, n, r), e = e.sibling; e !== null;) v1(e, t, n, r), e = e.sibling;
	}
	function y1(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			l6(t, r, n), t[mn] = e, t[W] = n;
		} catch (t) {
			S4(e, e.return, t);
		}
	}
	var b1 = !1, x1 = null;
	function S1(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (b1 = !0);
	}
	var C1 = null;
	function w1() {
		var e = C1;
		return C1 = null, e;
	}
	var T1 = 0;
	function E1(e, t, n, r, i) {
		return T1 = 0, e0(e.child, t, n, r, i);
	}
	function e0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = ob(o);
					r.push(s), s.view && (a = !0);
				} else a || ob(o).view && (a = !0);
				b1 = !0, rb(o, T1 === 0 ? t : t + "_" + T1, n), T1++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || e0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function t0(e, t) {
		for (; e !== null;) e.tag === 5 ? ib(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || t0(e.child, t), e = e.sibling;
	}
	function n0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (n0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = nc(t.default, t.share)) !== "none" && (E1(e, n, t, null, !1) || t0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function r0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = ec(r, n), a = nc(r.default, n.paired ? r.share : r.enter);
			a === "none" ? n0(e) : E1(e, i, a, null, !1) ? (n0(e), n.paired || t || _2(e, r.onEnter)) : t0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) r0(e, t), e = e.sibling;
		else n0(e);
	}
	function i0(e) {
		if (x1 !== null && x1.size !== 0) {
			var t = x1;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = nc(n.default, n.share);
								if (a !== "none" && (E1(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, _2(e, n.onShare)) : t0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					i0(e);
				}
				e = e.sibling;
			}
		}
	}
	function a0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = ec(t, e.stateNode), r = x1 === null ? void 0 : x1.get(n), i = nc(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (E1(e, n, i, null, !1) ? r === void 0 ? _2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, x1.delete(n), _2(e, t.onShare)) : t0(e.child, !1)), x1 !== null && i0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) a0(e), e = e.sibling;
		else x1 !== null && i0(e);
	}
	function o0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = ec(t, e.stateNode);
				t = nc(t.default, t.update), e.flags &= -5, t !== "none" && E1(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && o0(e);
			e = e.sibling;
		}
	}
	function s0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, t0(e.child, !1));
				}
				s0(e);
			}
			e = e.sibling;
		}
	}
	function c0(e) {
		if (e.tag === 30) e.stateNode.paired = null, t0(e.child, !1), s0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) c0(e), e = e.sibling;
		else s0(e);
	}
	function l0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? t0(e.child, !1) : e.subtreeFlags & 33554432 && l0(e), e = e.sibling;
	}
	function u0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && T1 < a.length) {
					var l = a[T1], u = ob(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && rb(c, T1 === 0 ? n : n + "_" + T1, i), s && e.flags & 4 || (C1 === null && (C1 = []), C1.push(c, T1 === 0 ? r : r + "_" + T1, t.memoizedProps)), T1++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : u0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function d0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = ec(n, r), a = nc(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				T1 = 0, i = u0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || _2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && d0(e, t);
			e = e.sibling;
		}
	}
	var f0 = !1, p0 = !1, m0 = !1, h0 = !1, g0 = typeof WeakSet == "function" ? WeakSet : Set, _0 = null, v0 = !1, y0 = !1, b0 = !1, x0 = !1;
	function S0(e, t, n) {
		if (e = e.containerInfo, p6 = r5, e = rs(e), is(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (m6 = {
			focusedElem: e,
			selectionRange: r
		}, r5 = !1, n = (n & 335544064) === n, _0 = t, t = n ? 9270 : 1024; _0 !== null;) {
			if (e = _0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && a0(r[a]);
			if (e.alternate === null && e.flags & 2) n && S1(e), C0(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && a0(r), C0(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && S1(e), C0(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, _0 = r) : (n && o0(e), C0(n));
			}
		}
		x1 = null;
	}
	function C0(e) {
		for (; _0 !== null;) {
			var t = _0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = ig(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							S4(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) i8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								i8(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = ec(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = nc(a.default, a.update)) !== "none" && E1(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, _0 = r;
				break;
			}
			_0 = t.return;
		}
	}
	function w0(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				gv(e, n), r & 4 && n1(5, n);
				break;
			case 1:
				if (gv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						S4(n, n.return, e);
					}
					else {
						var i = ig(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							S4(n, n.return, e);
						}
					}
				}
				r & 64 && i1(n), r & 512 && o1(n, n.return);
				break;
			case 3:
				if (gv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						of(e, t);
					} catch (e) {
						S4(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && y1(n);
			case 26:
			case 5:
				gv(e, n), t === null && r & 4 && p1(n), r & 512 && o1(n, n.return);
				break;
			case 12:
				gv(e, n);
				break;
			case 31:
				gv(e, n), r & 4 && ov(e, n);
				break;
			case 13:
				gv(e, n), r & 4 && sv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = E4.bind(null, n), u8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || f0)) {
					var a = t !== null && t.memoizedState !== null || p0;
					t = f0, i = p0, f0 = r, (p0 = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), vv(e, n, r)) : gv(e, n), f0 = t, p0 = i;
				}
				break;
			case 30:
				gv(e, n), r & 512 && o1(n, n.return);
				break;
			case 7: r & 512 && o1(n, n.return);
			default: gv(e, n);
		}
	}
	function T0(e, t) {
		for (e = e.child; e !== null;) E0(e, t), e = e.sibling;
	}
	function E0(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					S4(e, e.return, t);
				}
				ev(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, G = !0;
				} catch (t) {
					S4(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? nb(s, !0) : nb(e.stateNode, !1);
				} catch (t) {
					S4(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && T0(e, t);
				break;
			default: T0(e, t);
		}
	}
	function ev(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						E0(n, r);
						break e;
					case 22:
						n.memoizedState === null && ev(n, r);
						break e;
					default: ev(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function tv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, tv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && Sn(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var nv = null, rv = !1;
	function iv(e, t, n) {
		for (n = n.child; n !== null;) av(e, t, n), n = n.sibling;
	}
	function av(e, t, n) {
		if (xt && typeof xt.onCommitFiberUnmount == "function") try {
			xt.onCommitFiberUnmount(bt, n);
		} catch {}
		switch (n.tag) {
			case 26:
				p0 || s1(n, t), iv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !p0 && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				p0 || s1(n, t), u1(n);
				var r = nv, i = rv;
				eb(n.type) && (nv = n.stateNode, rv = !1), iv(e, t, n), g8(n.stateNode, n.type, n.memoizedProps), nv = r, rv = i;
				break;
			case 5: p0 || s1(n, t), u1(n);
			case 6:
				if (n.tag === 6 && u1(n), r = nv, i = rv, nv = null, iv(e, t, n), nv = r, rv = i, nv !== null) {
					if (rv) try {
						(nv.nodeType === 9 ? nv.body : nv.nodeName === "HTML" ? nv.ownerDocument.body : nv).removeChild(n.stateNode), G = !0;
					} catch (e) {
						S4(n, t, e);
					}
					else try {
						nv.removeChild(n.stateNode), G = !0;
					} catch (e) {
						S4(n, t, e);
					}
				}
				break;
			case 18:
				nv !== null && (rv ? (e = nv, tb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), t7(e)) : tb(nv, n.stateNode));
				break;
			case 4:
				r = nv, i = rv, nv = n.stateNode.containerInfo, rv = !0, iv(e, t, n), nv = r, rv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				r1(2, n, t), p0 || r1(4, n, t), iv(e, t, n);
				break;
			case 1:
				p0 || (s1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && a1(n, t, r)), iv(e, t, n);
				break;
			case 21:
				iv(e, t, n);
				break;
			case 22:
				p0 = (r = p0) || n.memoizedState !== null, iv(e, t, n), p0 = r;
				break;
			case 30:
				s1(n, t), iv(e, t, n);
				break;
			case 7:
				p0 || s1(n, t), iv(e, t, n);
				break;
			default: iv(e, t, n);
		}
	}
	function ov(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				t7(e);
			} catch (e) {
				S4(t, t.return, e);
			}
		}
	}
	function sv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			t7(e);
		} catch (e) {
			S4(t, t.return, e);
		}
	}
	function cv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new g0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new g0()), t;
				default: throw Error(i(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = e3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function lv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (eb(l.type)) {
							nv = l.stateNode, rv = !1;
							break e;
						}
						break;
					case 5:
						nv = l.stateNode, rv = !1;
						break e;
					case 3:
					case 4:
						nv = l.stateNode.containerInfo, rv = !0;
						break e;
				}
				l = l.return;
			}
			if (nv === null) throw Error(i(160));
			av(s, c, o), nv = null, rv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) dv(t, e, n), t = t.sibling;
	}
	var uv = null;
	function dv(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				lv(t, e, n), fv(e), a & 4 && (r1(3, e, e.return), n1(3, e), r1(5, e, e.return));
				break;
			case 1:
				lv(t, e, n), fv(e), a & 512 && (p0 || r === null || s1(r, r.return)), a & 64 && f0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = uv, lv(t, e, n), fv(e), a & 512 && (p0 || r === null || s1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (f0) e.stateNode = v6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[bn] || r[mn] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), l6(r, t, n), r[mn] = e, er(r), t = r;
												break e;
											case "link":
												if (o = lx("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = lx("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[mn] = e, er(r), t = r;
									}
									e.stateNode = t;
								}
							} else f0 || ux(o, e.type, e.stateNode);
						} else e.stateNode = ix(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && m1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || p0 || t.parentNode.removeChild(t) : a.count--, n === null ? f0 || ux(o, e.type, e.stateNode) : ix(o, n, e.memoizedProps));
				}
				break;
			case 27:
				lv(t, e, n), fv(e), a & 512 && (p0 || r === null || s1(r, r.return)), r !== null && a & 4 && m1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = m0, m0 = !1, lv(t, e, n), m0 = o, fv(e), a & 512 && (p0 || r === null || s1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						Cr(t, ""), G = !0;
					} catch (t) {
						S4(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, m1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (h0 = !0);
				break;
			case 6:
				if (lv(t, e, n), fv(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, G = !0;
					} catch (t) {
						S4(e, e.return, t);
					}
				}
				break;
			case 3:
				if (G = !1, cx = null, o = uv, uv = b8(t.containerInfo), lv(t, e, n), uv = o, fv(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					t7(t.containerInfo);
				} catch (t) {
					S4(e, e.return, t);
				}
				h0 && (h0 = !1, pv(e)), G = !1;
				break;
			case 4:
				a = m0, m0 = f0, r = lr(), o = uv, uv = b8(e.stateNode.containerInfo), lv(t, e, n), fv(e), uv = o, G && y0 && (b0 = !0), G = r, m0 = a;
				break;
			case 12:
				lv(t, e, n), fv(e);
				break;
			case 31:
				lv(t, e, n), fv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, cv(e, t));
				break;
			case 13:
				lv(t, e, n), fv(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (Ty = pt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, cv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = f0, l = p0, u = m0;
				f0 = c || o, m0 = u || o, p0 = l || s, lv(t, e, n), p0 = l, m0 = u, f0 = c, fv(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || f0 || p0 || (t = s || p0, n = f0, r = p0, f0 = o || f0, p0 = t, _v(e, 2), f0 = n, p0 = r), !o && m0 || T0(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, cv(e, n));
				break;
			case 19:
				lv(t, e, n), fv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, cv(e, t));
				break;
			case 30:
				a & 512 && (p0 || r === null || s1(r, r.return)), a = lr(), o = y0, s = (n & 335544064) === n, c = e.memoizedProps, y0 = s && nc(c.default, c.update) !== "none", lv(t, e, n), fv(e), s && r !== null && G && (e.flags |= 4), y0 = o, G = a;
				break;
			case 21: break;
			case 7: a & 512 && (p0 || r === null || s1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: lv(t, e, n), fv(e);
		}
	}
	function fv(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (h1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (f1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (d1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						v1(e, g1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (Cr(l, ""), n.flags &= -33), v1(e, g1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						_1(e, g1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				S4(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function pv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			pv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, r5 = !0, t.reset(), r5 = !1), e = e.sibling;
		}
	}
	function mv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) hv(t, e), t = t.sibling;
		else d0(t, !1);
	}
	function hv(e, t) {
		var n = e.alternate;
		if (n === null) r0(e, !1);
		else switch (e.tag) {
			case 3:
				if (x0 = v0 = !1, w1(), mv(t, e), !v0 && !b0) {
					if ((e = C1) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						ib(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), x0 = !0;
				}
				C1 = null;
				break;
			case 5:
				mv(t, e);
				break;
			case 4:
				r = v0, v0 = !1, mv(t, e), v0 && (b0 = !0), v0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? mv(t, e) : r0(e, !1));
				break;
			case 30:
				r = v0, i = w1(), v0 = !1, mv(t, e), v0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = ec(a, o), o = ec(n.memoizedProps, o);
				var s = nc(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, T1 = 0, t = u0(e, n, t, o, s, a, !0), T1 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (_2(e, e.memoizedProps.onUpdate), C1 = i) : i !== null && (i.push.apply(i, C1), C1 = i), v0 = e.flags & 32 ? !0 : r;
				break;
			default: mv(t, e);
		}
	}
	function gv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) w0(e, t.alternate, t), t = t.sibling;
	}
	function _v(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					r1(4, n, n.return), _v(n, r);
					break;
				case 1:
					s1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && a1(n, n.return, i), _v(n, r);
					break;
				case 27: r & 2 && g8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					s1(n, n.return), n.tag !== 5 && n.tag !== 27 || u1(n), _v(n, r);
					break;
				case 6:
					u1(n);
					break;
				case 26:
					s1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || p0 || i.parentNode.removeChild(i), _v(n, r);
					break;
				case 22:
					n.memoizedState === null && _v(n, r);
					break;
				case 30:
					s1(n, n.return), _v(n, r);
					break;
				case 7: s1(n, n.return);
				default: _v(n, r);
			}
			e = e.sibling;
		}
	}
	function vv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					vv(i, a, n), n1(4, a);
					break;
				case 1:
					if (vv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						S4(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) af(l[i], c);
						} catch (e) {
							S4(r, r.return, e);
						}
					}
					s && o & 64 && i1(a), o1(a, a.return);
					break;
				case 27: n & 2 && y1(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || l1(a), vv(i, a, n), s && r === null && o & 4 && p1(a), o1(a, a.return);
					break;
				case 6:
					l1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || f0 || ux(b8(c.ownerDocument), a.type, c), vv(i, a, n), s && r === null && o & 4 && p1(a), o1(a, a.return);
					break;
				case 12:
					vv(i, a, n);
					break;
				case 31:
					vv(i, a, n), s && o & 4 && ov(i, a);
					break;
				case 13:
					vv(i, a, n), s && o & 4 && sv(i, a);
					break;
				case 22:
					a.memoizedState === null && vv(i, a, n), o1(a, a.return);
					break;
				case 30:
					vv(i, a, n), o1(a, a.return);
					break;
				case 7: o1(a, a.return);
				default: vv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function yv(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && gu(n));
	}
	function bv(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && gu(e));
	}
	function xv(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Sv(e, t, n, r), t = t.sibling;
		else i && l0(t);
	}
	function Sv(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && c0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				xv(e, t, n, r), a & 2048 && n1(9, t);
				break;
			case 1:
				xv(e, t, n, r);
				break;
			case 3:
				xv(e, t, n, r), i && x0 && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && gu(a)));
				break;
			case 12:
				if (a & 2048) {
					xv(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						S4(t, t.return, e);
					}
				} else xv(e, t, n, r);
				break;
			case 31:
			case 13:
				xv(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && c0(t), o._visibility & 2 ? xv(e, t, n, r) : (o._visibility |= 2, Cv(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && c0(s), o._visibility & 2 ? xv(e, t, n, r) : wv(e, t)), a & 2048 && yv(s, t);
				break;
			case 24:
				xv(e, t, n, r), a & 2048 && bv(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (t0(a.child, !0), t0(t.child, !0)), xv(e, t, n, r);
				break;
			default: xv(e, t, n, r);
		}
	}
	function Cv(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Cv(a, o, s, c, i), n1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Cv(a, o, s, c, i)) : u._visibility & 2 ? Cv(a, o, s, c, i) : wv(a, o), i && l & 2048 && yv(o.alternate, o);
					break;
				case 24:
					Cv(a, o, s, c, i), i && l & 2048 && bv(o.alternate, o);
					break;
				default: Cv(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function wv(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					wv(n, r), i & 2048 && yv(r.alternate, r);
					break;
				case 24:
					wv(n, r), i & 2048 && bv(r.alternate, r);
					break;
				default: wv(n, r);
			}
			t = t.sibling;
		}
	}
	var Tv = 8192;
	function Ev(e, t, n) {
		if (e.subtreeFlags & Tv) for (e = e.child; e !== null;) ey(e, t, n), e = e.sibling;
	}
	function ey(e, t, n) {
		switch (e.tag) {
			case 26:
				Ev(e, t, n), e.flags & Tv && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && mx(n, e)) : hx(n, uv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Ev(e, t, n), e.flags & Tv && (e = e.stateNode, (t & 335544128) === t && mx(n, e));
				break;
			case 3:
			case 4:
				var r = uv;
				uv = b8(e.stateNode.containerInfo), Ev(e, t, n), uv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = Tv, Tv = 16777216, Ev(e, t, n), Tv = r) : Ev(e, t, n));
				break;
			case 30:
				if ((e.flags & Tv) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, x1 === null && (x1 = /* @__PURE__ */ new Map()), x1.set(r, i);
				}
				Ev(e, t, n);
				break;
			default: Ev(e, t, n);
		}
	}
	function ty(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function ny(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				_0 = r, ay(r, e);
			}
			ty(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) ry(e), e = e.sibling;
	}
	function ry(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				ny(e), e.flags & 2048 && r1(9, e, e.return);
				break;
			case 3:
			case 12:
				ny(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, iy(e)) : ny(e);
				break;
			default: ny(e);
		}
	}
	function iy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				_0 = r, ay(r, e);
			}
			ty(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					r1(8, t, t.return), iy(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, iy(t));
					break;
				default: iy(t);
			}
			e = e.sibling;
		}
	}
	function ay(e, t) {
		for (; _0 !== null;) {
			var n = _0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					r1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: gu(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, _0 = r;
			else for (n = e; _0 !== null;) {
				r = _0;
				var i = r.sibling, a = r.return;
				if (tv(r), r === n) {
					_0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, _0 = i;
					break;
				}
				_0 = a;
			}
		}
	}
	var oy = {
		getCacheForType: function(e) {
			var t = cu(mu), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return cu(mu).controller.signal;
		}
	}, sy = typeof WeakMap == "function" ? WeakMap : Map, cy = 0, ly = null, Z = null, Q = 0, uy = 0, dy = null, fy = !1, py = !1, my = !1, hy = 0, gy = 0, _y = 0, vy = 0, yy = 0, by = 0, xy = 0, Sy = null, Cy = null, wy = !1, Ty = 0, Ey = 0, e2 = 1e400, t2 = null, n2 = null, r2 = 0, i2 = null, a2 = null, o2 = 0, s2 = 0, c2 = null, l2 = null, u2 = null, d2 = null, f2 = null, p2 = 0, m2 = null;
	function h2() {
		return cy & 2 && Q !== 0 ? Q & -Q : M.T === null ? dn() : m3();
	}
	function g2() {
		if (by === 0) {
			if (!(Q & 536870912) || Y) {
				var e = Et;
				!((Et <<= 1) & 3932160) && (Et = 262144), by = e;
			} else by = 536870912;
		}
		return (e = ff.current) !== null && (e.flags |= 32), by;
	}
	function _2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = db(ec(e.memoizedProps, n))), d2 === null && (d2 = []), d2.push(t.bind(null, r));
		}
	}
	function v2(e, t, n) {
		(e === ly && (uy === 2 || uy === 9) || e.cancelPendingCommit !== null) && (T2(e, 0), S2(e, Q, by, !1)), V(e, n), cy & 2 && e === ly || (e === ly && (!(cy & 2) && (vy |= n), gy === 4 && S2(e, Q, by, !1)), s3(e));
	}
	function y2(e, t, n) {
		if (cy & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || nn(e, t), a = r ? function(e, t) {
			var n = cy;
			cy |= 2;
			var r = t4(), a = n4();
			ly !== e || Q !== t ? (t2 = null, e2 = pt() + 500, T2(e, t)) : py = nn(e, t);
			e: do
				try {
					if (uy !== 0 && Z !== null) {
						t = Z;
						var o = dy;
						t: switch (uy) {
							case 1:
								uy = 0, dy = null, l4(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (sd(o)) {
									uy = 0, dy = null, c4(t);
									break;
								}
								t = function() {
									uy !== 2 && uy !== 9 || ly !== e || (uy = 7), s3(e);
								}, o.then(t, t);
								break e;
							case 3:
								uy = 7;
								break e;
							case 4:
								uy = 5;
								break e;
							case 7:
								sd(o) ? (uy = 0, dy = null, c4(t)) : (uy = 0, dy = null, l4(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (Z.tag) {
									case 26: s = Z.memoizedState;
									case 5:
									case 27:
										var c = Z;
										if (s ? fx(s) : c.stateNode.complete) {
											uy = 0, dy = null;
											var l = c.sibling;
											if (l !== null) Z = l;
											else {
												var u = c.return;
												u === null ? Z = null : (Z = u, u4(u));
											}
											break t;
										}
								}
								uy = 0, dy = null, l4(e, t, o, 5);
								break;
							case 6:
								uy = 0, dy = null, l4(e, t, o, 6);
								break;
							case 8:
								w2(), gy = 6;
								break e;
							default: throw Error(i(462));
						}
					}
					o4();
					break;
				} catch (t) {
					E2(e, t);
				}
			while (1);
			return eu = El = null, M.H = r, M.A = a, cy = n, Z === null ? (ly = null, Q = 0, sc(), gy) : 0;
		}(e, t) : i4(e, t, !0), o = r;
		do {
			if (a === 0) {
				py && !r && S2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !x2(n)) a = i4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = Sy;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (T2(c, s).flags |= 256), (s = i4(c, s, !1)) !== 2 && s !== 6) {
								if (my && !l) {
									c.errorRecoveryDisabledLanes |= o, vy |= o, a = 4;
									break e;
								}
								o = Cy, Cy = a, o !== null && (Cy === null ? Cy = o : Cy.push.apply(Cy, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					T2(e, 0), S2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							S2(r, t, by, !fy);
							break e;
						case 2:
							Cy = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = Ty + 300 - pt(), 10 < a)) {
						if (S2(r, t, by, !fy), tn(r, 0, !0) !== 0) break e;
						o2 = t, r.timeoutHandle = x6(b2.bind(null, r, n, Cy, t2, wy, t, by, vy, xy, fy, o, "Throttled", -0, 0), a);
						break e;
					}
					b2(r, n, Cy, t2, wy, t, by, vy, xy, fy, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		s3(e);
	}
	function b2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: ii
		}, x1 = null, ey(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = vx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? Ty - pt() : (a & 4194048) === a ? Ey - pt() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && xx(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && xx(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && gx === 0 && (gx = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && f6(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && f6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && xx(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > gx ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (o2 = a, e.cancelPendingCommit = m(f4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), S2(e, a, o, !l)) : f4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function x2(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!wo(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function S2(e, t, n, r) {
		t = rn(e, t), t &= ~yy, t &= ~vy, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ct(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && cn(e, n, t);
	}
	function C2() {
		return cy & 6 ? !0 : (c3(0, !1), !1);
	}
	function w2() {
		if (Z !== null) {
			if (uy === 0) var e = Z.return;
			else e = Z, eu = El = null, mp(e), pd = null, md = 0, e = Z;
			for (; e !== null;) t1(e.alternate, e), e = e.return;
			Z = null;
		}
	}
	function T2(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, S6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), o2 = 0, w2(), ly = e, Z = n = _c(e.current, null), Q = t, uy = 0, dy = null, fy = !1, py = nn(e, t), my = !1, xy = by = yy = vy = _y = gy = 0, Cy = Sy = null, wy = !1, hy = rn(e, t), sc(), n;
	}
	function E2(e, t) {
		X = null, M.H = Ch, t === rd || t === ad ? (t = dd(), uy = 3) : t === id ? (t = dd(), uy = 4) : uy = t === mg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, dy = t, Z === null && (gy = 1, cg(e, Tc(t, e.current)));
	}
	function e4() {
		var e = ff.current;
		return e === null ? !0 : (Q & 4194048) === Q ? pf === null : (Q & 62914560) === Q || Q & 536870912 ? e === pf : !1;
	}
	function t4() {
		var e = M.H;
		return M.H = Ch, e === null ? Ch : e;
	}
	function n4() {
		var e = M.A;
		return M.A = oy, e;
	}
	function r4() {
		gy = 4, fy || (Q & 4194048) !== Q && ff.current !== null || (py = !0), !(_y & 0x7ffffff) && !(vy & 0x7ffffff) || ly === null || S2(ly, Q, by, !1);
	}
	function i4(e, t, n) {
		var r = cy;
		cy |= 2;
		var i = t4(), a = n4();
		(ly !== e || Q !== t) && (t2 = null, T2(e, t)), t = !1;
		var o = gy;
		e: do
			try {
				if (uy !== 0 && Z !== null) {
					var s = Z, c = dy;
					switch (uy) {
						case 8:
							w2(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							ff.current === null && (t = !0);
							var l = uy;
							if (uy = 0, dy = null, l4(e, s, c, l), n && py) {
								o = 0;
								break e;
							}
							break;
						default: l = uy, uy = 0, dy = null, l4(e, s, c, l);
					}
				}
				a4(), o = gy;
				break;
			} catch (t) {
				E2(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, eu = El = null, cy = r, M.H = i, M.A = a, Z === null && (ly = null, Q = 0, sc()), o;
	}
	function a4() {
		for (; Z !== null;) s4(Z);
	}
	function o4() {
		for (; Z !== null && !dt();) s4(Z);
	}
	function s4(e) {
		var t = y_(e.alternate, e, hy);
		e.memoizedProps = e.pendingProps, t === null ? u4(e) : Z = t;
	}
	function c4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = t_(n, t, t.pendingProps, t.type, void 0, Q);
				break;
			case 11:
				t = t_(n, t, t.pendingProps, t.type.render, t.ref, Q);
				break;
			case 5:
				mp(t);
				var r = t;
				r === pl && (Y ? (bl(r), r.tag === 5 && r.stateNode != null && (ml = r.stateNode)) : (bl(r), Y = !0));
			default: t1(n, t), t = Z = vc(t, hy), t = y_(n, t, hy);
		}
		e.memoizedProps = e.pendingProps, t === null ? u4(e) : Z = t;
	}
	function l4(e, t, n, r) {
		eu = El = null, mp(t), pd = null, md = 0;
		var i = t.return;
		try {
			if (pg(e, i, t, n, Q)) {
				gy = 1, cg(e, Tc(n, e.current)), Z = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Z = i, t;
			gy = 1, cg(e, Tc(n, e.current)), Z = null;
			return;
		}
		t.flags & 32768 ? (Y || r === 1 ? e = !0 : py || Q & 536870912 ? e = !1 : (fy = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ff.current) !== null && r.tag === 13 && (r.flags |= 16384)), d4(t, e)) : u4(t);
	}
	function u4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				d4(t, fy);
				return;
			}
			e = t.return;
			var n = E_(t.alternate, t, hy);
			if (n !== null) {
				Z = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		gy === 0 && (gy = 5);
	}
	function d4(e, t) {
		do {
			var n = e1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Z = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				Z = e;
				return;
			}
			Z = e = n;
		} while (e !== null);
		gy = 6, Z = null;
	}
	function f4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			y4();
		while (r2 !== 0);
		if (cy & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === ly && (Z = ly = null, Q = 0), a2 = t, i2 = e, o2 = n, c2 = a, l2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (s2 = s, s |= oc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - Ct(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && cn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), d2 = null, (n & 335544064) === n ? (f2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (f2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return lt(e, t);
				}(gt, function() {
					return b4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), b1 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = M.T, M.T = null, i = N.p, N.p = 2, a = cy, cy |= 4;
					try {
						S0(e, t, n);
					} finally {
						cy = a, N.p = i, M.T = r;
					}
				}
				r2 = 1, b1 ? u2 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += px(f)) > gx) {
												s.length = o;
												break;
											}
											f = new Promise(lb.bind(f)), s.push(f);
										}
									}
								}
								if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
									return setTimeout(e, 500);
								})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
								if (i(), n) return n.finished.then(a, a);
								a();
							},
							types: n
						});
						l.__reactViewTransition = u;
						var d = [];
						return u.ready.then(function() {
							for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
								var n = e[t], r = n.effect, i = r.pseudoElement;
								if (i != null && i.startsWith("::view-transition")) {
									d.push(n), n = r.getKeyframes();
									for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
										var u = n[c], f = u.width;
										if (i === void 0) i = f;
										else if (i !== f) {
											s = !1;
											break;
										}
										if (f = u.height, a === void 0) a = f;
										else if (a !== f) {
											s = !1;
											break;
										}
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
								}
								e !== null && c(e);
							} finally {
								r(), i(), o();
							}
						}), u.finished.finally(function() {
							for (var e = 0; e < d.length; e++) d[e].cancel();
							l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
						}), u;
					} catch {
						return r(), i(), o(), null;
					}
				}(o, e.containerInfo, f2, h4, g4, m4, _4, b4, p4, null, null) : (h4(), g4(), _4());
			}(e, t, n, s, c, l, f);
		}
	}
	function p4(e) {
		r2 !== 0 && (0, i2.onRecoverableError)(e, { componentStack: null });
	}
	function m4() {
		r2 === 3 && (r2 = 0, hv(a2, i2), r2 = 4);
	}
	function h4() {
		if (r2 === 1) {
			r2 = 0;
			var e = i2, t = a2, n = o2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = M.T, M.T = null;
				var i = N.p;
				N.p = 2;
				var a = cy;
				cy |= 4;
				try {
					y0 = b0 = !1, dv(t, e, n), n = m6;
					var o = rs(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ns(s.ownerDocument.documentElement, s)) {
						if (c !== null && is(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ts(s, h), v = ts(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					r5 = !!p6, m6 = p6 = null;
				} finally {
					cy = a, N.p = i, M.T = r;
				}
			}
			e.current = t, r2 = 2;
		}
	}
	function g4() {
		if (r2 === 2) {
			r2 = 0;
			var e = i2, t = a2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = M.T, M.T = null;
				var r = N.p;
				N.p = 2;
				var i = cy;
				cy |= 4;
				try {
					w0(e, t.alternate, t);
				} finally {
					cy = i, N.p = r, M.T = n;
				}
			}
			r2 = 3;
		}
	}
	function _4() {
		if (r2 === 4 || r2 === 3) {
			r2 = 0;
			var e = u2;
			u2 = null, ft();
			var t = i2, n = a2, r = o2, i = l2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? r2 = 5 : (r2 = 0, a2 = i2 = null, v4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (n2 = null), U(r), n = n.stateNode, xt && typeof xt.onCommitFiberRoot == "function") try {
				xt.onCommitFiberRoot(bt, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = M.T, a = N.p, N.p = 2, M.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					M.T = n, N.p = a;
				}
			}
			if (i = d2, o = f2, f2 = null, i !== null && (d2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			o2 & 3 && y4(), s3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === m2 ? p2++ : (p2 = 0, m2 = t) : (p2 = 0, m2 = null), c3(0, !1);
		}
	}
	function v4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, gu(t));
	}
	function y4() {
		return u2 !== null && (u2.skipTransition(), u2 = null), h4(), g4(), _4(), b4();
	}
	function b4() {
		if (r2 !== 5) return !1;
		var e = i2, t = s2;
		s2 = 0;
		var n = U(o2), r = M.T, a = N.p;
		try {
			N.p = 32 > n ? 32 : n, M.T = null, n = c2, c2 = null;
			var o = i2, s = o2;
			if (r2 = 0, a2 = i2 = null, o2 = 0, cy & 6) throw Error(i(331));
			var c = cy;
			if (cy |= 4, ry(o.current), Sv(o, o.current, s, n), cy = c, c3(0, !1), xt && typeof xt.onPostCommitFiberRoot == "function") try {
				xt.onPostCommitFiberRoot(bt, o);
			} catch {}
			return !0;
		} finally {
			N.p = a, M.T = r, v4(e, t);
		}
	}
	function x4(e, t, n) {
		t = Tc(n, t), t = ug(e.stateNode, t, 2), (e = Td(e, t, 2)) !== null && (V(e, 2), s3(e));
	}
	function S4(e, t, n) {
		if (e.tag === 3) x4(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				x4(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (n2 === null || !n2.has(r))) {
					e = Tc(n, e), n = dg(2), (r = Td(t, n, 2)) !== null && (fg(n, r, t, e), V(r, 2), s3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function C4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new sy();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (my = !0, i.add(n), e = w4.bind(null, e, t, n), t.then(e, e));
	}
	function w4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, ly === e && (Q & n) === n && (gy === 4 || gy === 3 && (Q & 62914560) === Q && 300 > pt() - Ty ? cy & 2 ? yy |= n : T2(e, 0) : yy |= n, xy === Q && (xy = 0)), s3(e);
	}
	function T4(e, t) {
		t === 0 && (t = on()), (e = uc(e, t)) !== null && (V(e, t), s3(e));
	}
	function E4(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), T4(e, n);
	}
	function e3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), T4(e, n);
	}
	var t3 = null, n3 = null, r3 = !1, i3 = !1, a3 = !1, o3 = 0;
	function s3(e) {
		e !== n3 && e.next === null && (n3 === null ? t3 = n3 = e : n3 = n3.next = e), i3 = !0, r3 || (r3 = !0, T6(function() {
			cy & 6 ? lt(mt, l3) : u3();
		}));
	}
	function c3(e, t) {
		if (!a3 && i3) {
			a3 = !0;
			do
				for (var n = !1, r = t3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ct(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, p3(r, a));
						} else a = Q, !((a = tn(r, r === ly ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || nn(r, a) || (n = !0, p3(r, a));
					}
					r = r.next;
				}
			while (n);
			a3 = !1;
		}
	}
	function l3() {
		u3();
	}
	function u3() {
		i3 = r3 = !1;
		var e = 0;
		o3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== b6 && (b6 = e, !0) : (b6 = null, !1);
		}() && (e = o3);
		for (var t = pt(), n = null, r = t3; r !== null;) {
			var i = r.next, a = d3(r, t);
			a === 0 ? (r.next = null, n === null ? t3 = i : n.next = i, i === null && (n3 = n)) : (n = r, (e !== 0 || a & 3) && (i3 = !0)), r = i;
		}
		r2 !== 0 && r2 !== 5 || c3(e, !1), o3 !== 0 && (o3 = 0);
	}
	function d3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ct(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = an(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = ly, n = Q, n = tn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (uy === 2 || uy === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ut(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || nn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && ut(r), U(n)) {
				case 2:
				case 8:
					n = ht;
					break;
				case 32:
					n = gt;
					break;
				case 268435456:
					n = _t;
					break;
				default: n = gt;
			}
			return r = f3.bind(null, e), n = lt(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ut(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function f3(e, t) {
		if (r2 !== 0 && r2 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (y4() && e.callbackNode !== n) return null;
		var r = Q;
		return (r = tn(e, e === ly ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (y2(e, r, t), d3(e, pt()), e.callbackNode != null && e.callbackNode === n ? f3.bind(null, e) : null);
	}
	function p3(e, t) {
		if (y4()) return null;
		y2(e, t, !0);
	}
	function m3() {
		if (o3 === 0) {
			var e = xu;
			e === 0 && (e = Tt, !((Tt <<= 1) & 261888) && (Tt = 256)), o3 = e;
		}
		return o3;
	}
	function h3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ri(e);
	}
	for (var g3 = 0; g3 < ws.length; g3++) {
		var _3 = ws[g3];
		Ts(_3.toLowerCase(), "on" + (_3[0].toUpperCase() + _3.slice(1)));
	}
	Ts(gs, "onAnimationEnd"), Ts(_s, "onAnimationIteration"), Ts(vs, "onAnimationStart"), Ts("dblclick", "onDoubleClick"), Ts("focusin", "onFocus"), Ts("focusout", "onBlur"), Ts(ys, "onTransitionRun"), Ts(bs, "onTransitionStart"), Ts(xs, "onTransitionCancel"), Ts(Ss, "onTransitionEnd"), ar("onMouseEnter", ["mouseout", "mouseover"]), ar("onMouseLeave", ["mouseout", "mouseover"]), ar("onPointerEnter", ["pointerout", "pointerover"]), ar("onPointerLeave", ["pointerout", "pointerover"]), ir("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), ir("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), ir("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), ir("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), ir("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), ir("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var v3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), y3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(v3));
	function b3(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						rc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						rc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[gn];
		n === void 0 && (n = t[gn] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (w3(t, e, 2, !1), n.add(r));
	}
	function x3(e, t, n) {
		var r = 0;
		t && (r |= 4), w3(n, e, r, t);
	}
	var S3 = "_reactListening" + Math.random().toString(36).slice(2);
	function C3(e) {
		if (!e[S3]) {
			e[S3] = !0, nr.forEach(function(t) {
				t !== "selectionchange" && (y3.has(t) || x3(t, !1, e), x3(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[S3] || (t[S3] = !0, x3("selectionchange", !1, t));
		}
	}
	function w3(e, t, n, r) {
		switch (u5(t)) {
			case 2:
				var i = i5;
				break;
			case 8:
				i = a5;
				break;
			default: i = o5;
		}
		n = i.bind(null, t, n, e), i = void 0, !mi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function T3(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = Cn(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		di(function() {
			var r = o, i = oi(n), s = [];
			e: {
				var c = Cs.get(e);
				if (c !== void 0) {
					var l = Ti, u = e;
					switch (e) {
						case "keypress": if (bi(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = ga;
							break;
						case "focusin":
							u = "focus", l = sa;
							break;
						case "focusout":
							u = "blur", l = sa;
							break;
						case "beforeblur":
						case "afterblur":
							l = sa;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = aa;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = oa;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = ya;
							break;
						case gs:
						case _s:
						case vs:
							l = ca;
							break;
						case Ss:
							l = ba;
							break;
						case "scroll":
						case "scrollend":
							l = ea;
							break;
						case "wheel":
							l = xa;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = la;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = _a;
							break;
						case "submit":
							l = va;
							break;
						case "toggle":
						case "beforetoggle": l = Sa;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = fi(m, p)) != null && d.push(E3(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== ai && (u = n.relatedTarget || n.fromElement) && (Cn(u) || u[hn])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? Cn(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = aa, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = _a, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Tn(c), h = l == null ? u : Tn(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Cn(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? w(c, l, t6) : null, c !== null && n6(s, u, c, d, !1), l !== null && f !== null && n6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Tn(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = po;
					else if (oo(c)) {
						if (mo) _ = Co;
						else {
							_ = xo;
							var v = bo;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && ei(r.elementType) && (_ = po) : _ = So;
					if (_ &&= _(e, r)) {
						so(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Tn(r) : window, e) {
					case "focusin":
						(oo(v) || v.contentEditable === "true") && (os = v, ss = r, cs = null);
						break;
					case "focusout":
						cs = ss = os = null;
						break;
					case "mousedown":
						ls = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ls = !1, us(s, n, i);
						break;
					case "selectionchange": if (as) break;
					case "keydown":
					case "keyup": us(s, n, i);
				}
				var y;
				if (wa) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else ao ? ro(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (eo && n.locale !== "ko" && (ao || b !== "onCompositionStart" ? b === "onCompositionEnd" && ao && (y = yi()) : (gi = i, _i = "value" in gi ? gi.value : gi.textContent, ao = !0)), v = e6(r, b), 0 < v.length && (b = new ua(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = io(n)) !== null) && (b.data = y))), (y = Ea ? function(e, t) {
					switch (e) {
						case "compositionend": return io(t);
						case "keypress": return t.which === 32 ? (no = !0, to) : null;
						case "textInput": return (e = t.data) === to && no ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (ao) return e === "compositionend" || !wa && ro(e, t) ? (e = yi(), vi = _i = gi = null, ao = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return eo && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = e6(r, "onBeforeInput"), 0 < b.length && (v = new ua("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = h3((i[W] || null).action), o = r.submitter;
						o && (t = (t = o[W] || null) ? h3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new Ti("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (o3 !== 0) {
											var e = new FormData(i, o);
											lh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), lh(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(s, e, r, n, i);
			}
			b3(s, t);
		});
	}
	function E3(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function e6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = fi(e, n)) != null && r.unshift(E3(e, i, a)), (i = fi(e, t)) != null && r.push(E3(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function t6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function n6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = fi(n, a)) != null && o.unshift(E3(n, l, c)) : i || (l = fi(n, a)) != null && o.push(E3(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var r6 = /\r\n?/g, i6 = /\u0000|\uFFFD/g;
	function a6(e) {
		return (typeof e == "string" ? e : "" + e).replace(r6, "\n").replace(i6, "");
	}
	function o6(e, t) {
		return t = a6(t), a6(e) === t;
	}
	function s6(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || Cr(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && Cr(e, "" + r);
				else return;
				break;
			case "className":
				dr(e, "class", r);
				break;
			case "tabIndex":
				dr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				dr(e, n, r);
				break;
			case "style":
				Er(e, r, o);
				return;
			case "data": if (t !== "object") {
				dr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ri(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && s6(e, t, "name", a.name, a, null), s6(e, t, "formEncType", a.formEncType, a, null), s6(e, t, "formMethod", a.formMethod, a, null), s6(e, t, "formTarget", a.formTarget, a, null)) : (s6(e, t, "encType", a.encType, a, null), s6(e, t, "method", a.method, a, null), s6(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ri(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = ii);
				return;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = ri(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				$("beforetoggle", e), $("toggle", e), ur(e, "popover", r);
				break;
			case "xlinkActuate":
				fr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				fr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				fr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				fr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				fr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				fr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				fr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				fr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				fr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				ur(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = ti.get(n) || n, ur(e, n, r);
			else return;
		}
		G = !0;
	}
	function c6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Er(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") Cr(e, r);
				else if (typeof r == "number" || typeof r == "bigint") Cr(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = ii);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!rr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[W] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					G = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : ur(e, n, r);
				}
				return;
		}
		G = !0;
	}
	function l6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				$("error", e), $("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: s6(e, t, o, s, n, null);
					}
				}
				a && s6(e, t, "srcSet", n.srcSet, n, null), r && s6(e, t, "src", n.src, n, null);
				return;
			case "input":
				$("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: s6(e, t, r, d, n, null);
					}
				}
				br(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: s6(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && xr(e, !!r, n, !0) : xr(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: s6(e, t, s, c, n, null);
				}
				Sr(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : s6(e, t, l, r, n, null));
				return;
			case "dialog":
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < v3.length; r++) $(v3[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: s6(e, t, u, r, n, null);
				}
				return;
			default: if (ei(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && c6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && s6(e, t, c, r, n, null);
	}
	var u6 = {};
	function d6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || s6(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (G = !0), o = m;
							break;
						case "name":
							m !== f && (G = !0), a = m;
							break;
						case "checked":
							m !== f && (G = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (G = !0), d = m;
							break;
						case "value":
							m !== f && (G = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (G = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && s6(e, t, p, m, r, f);
					}
				}
				yr(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || s6(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (G = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (G = !0), c = o;
						break;
					case "multiple": o !== l && (G = !0), s = o;
					default: o !== l && s6(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? xr(e, !!n, n ? [] : "", !1) : xr(e, !!n, t, !0)) : xr(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: s6(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (G = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (G = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && s6(e, t, s, a, r, o);
				}
				q(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : s6(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (G = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : s6(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && s6(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: s6(e, t, u, p, r, m);
				}
				return;
			default: if (ei(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && c6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || c6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && s6(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || s6(e, t, f, p, r, m);
	}
	function f6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var p6 = null, m6 = null;
	function h6(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function g6(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function _6(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function v6(e, t, n, r) {
		return n = h6(n).createElement(e), n[mn] = r, n[W] = t, l6(n, e, t), er(n), n;
	}
	function y6(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var b6 = null, x6 = typeof setTimeout == "function" ? setTimeout : void 0, S6 = typeof clearTimeout == "function" ? clearTimeout : void 0, C6 = typeof Promise == "function" ? Promise : void 0, w6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : x6, T6 = typeof queueMicrotask == "function" ? queueMicrotask : C6 === void 0 ? x6 : function(e) {
		return C6.resolve(null).then(e).catch(E6);
	};
	function E6(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function eb(e) {
		return e === "head";
	}
	function tb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), t7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _8(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _8(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[bn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _8(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		t7(t);
	}
	function nb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function ib(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function ab(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function ob(e) {
		return ab(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return ab(t, n, e);
	}
	function cb(e) {
		return e.documentElement.clientHeight;
	}
	function lb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function ub(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function db(e) {
		return {
			name: e,
			group: new ub("group", e),
			imagePair: new ub("image-pair", e),
			old: new ub("old", e),
			new: new ub("new", e)
		};
	}
	function fb(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function pb(e, t, n, r) {
		return v(e).addEventListener(t, n, r), !1;
	}
	function mb(e, t, n, r) {
		return v(e).removeEventListener(t, n, r), !1;
	}
	function hb(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function gb(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function _b(e, t, n, r) {
		if (e.length === 0) return -1;
		r = gb(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && gb(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function vb(e, t) {
		return e.tag !== 6 && (e = v(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function yb(e, t) {
		return t.push(e), !1;
	}
	function bb(e, t) {
		return e.tag === 6 ? !1 : (e = v(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function xb(e, t) {
		return e.tag === 6 || (e = v(e), t.observe(e)), !1;
	}
	ub.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : T({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, ub.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, ub.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, fb.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (_b(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = hb(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), f(this._fragmentFiber.child, !1, pb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, fb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = _b(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = hb(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, mb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, fb.prototype.dispatchEvent = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return !0;
		t = v(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, fb.prototype.focus = function(e) {
		f(this._fragmentFiber.child, !0, vb, e, void 0, void 0);
	}, fb.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, yb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !vb(t[n], e); n--);
	}, fb.prototype.blur = function() {
		var e = m(this._fragmentFiber);
		e !== null && (e = v(e), (e = h6(e).activeElement) !== null && f(this._fragmentFiber.child, !1, bb, e, void 0, void 0));
	}, fb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, xb, e, void 0, void 0);
	}, fb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
			for (var n = t = 0; n < Cb.length; n++) {
				var r = Cb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Cb[t++] = r;
			}
			Cb.length = t;
		}
	};
	function Sb(e, t) {
		return e.tag === 6 || (e = v(e), t.unobserve(e)), !1;
	}
	var Cb = [], wb = !1;
	function Tb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = v(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function Eb(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	fb.prototype.getClientRects = function() {
		var e = [];
		return f(this._fragmentFiber.child, !1, Tb, e, void 0, void 0), e;
	}, fb.prototype.getRootNode = function(e) {
		var t = m(this._fragmentFiber);
		return t === null ? this : v(t).getRootNode(e);
	}, fb.prototype.compareDocumentPosition = function(e) {
		var t = m(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, yb, n, void 0, void 0);
		var r = v(t);
		if (n.length === 0) {
			if (n = r, h(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = g(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = v(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = v(n[0]), i = v(n[n.length - 1]);
		var a = h(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = Cn(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = m(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = w(n, a, C)) === null ? t = !1 : (f(t, !0, x, a, n), a = y, y = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = w(r, a, C)) === null ? t = !1 : (f(t, !0, S, a, r), a = y, b = y = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, fb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, yb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = g(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || m(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = v(r), Eb(e, n);
				return;
			}
			if ((r = v(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = v(a), Eb(a, n)) : v(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function e8(e, t) {
		return e = v(e), t8(e, t), !1;
	}
	function t8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function n8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Cb.length; i++) {
				var a = Cb[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Cb[r++] = a);
			}
			Cb.length = r, n.observe(e);
		}), t8(e, t));
	}
	function r8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				Cb.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), wb || (wb = !0, function(e) {
					w6(function() {
						w6(function(t) {
							return e(t);
						});
					});
				}(function() {
					wb = !1;
					var e = Cb;
					Cb = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function i8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					i8(n), Sn(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function a8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[bn]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = d8(e.nextSibling)) === null) break;
		}
		return null;
	}
	function o8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function s8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function c8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function l8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function u8(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function d8(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var f8 = null;
	function p8(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return d8(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function m8(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function h8(e, t, n) {
		switch (t = h6(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function g8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && s6(e, t, r, null, u6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ii && (e.onclick = null), Sn(e);
	}
	function _8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Sn(e);
	}
	var v8 = /* @__PURE__ */ new Map(), y8 = /* @__PURE__ */ new Set();
	function b8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var x8 = N.d;
	N.d = {
		f: function() {
			var e = x8.f(), t = C2();
			return e || t;
		},
		r: function(e) {
			var t = wn(e);
			t !== null && t.tag === 5 && t.type === "form" ? dh(t) : x8.r(e);
		},
		D: function(e) {
			x8.D(e), C8("dns-prefetch", e, null);
		},
		C: function(e, t) {
			x8.C(e, t), C8("preconnect", e, t);
		},
		L: function(e, t, n) {
			x8.L(e, t, n);
			var r = S8;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + vr(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + vr(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + vr(n.imageSizes) + "\"]")) : i += "[href=\"" + vr(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = T8(e);
						break;
					case "script": a = nx(e);
				}
				if (!(v8.has(a) || (e = T({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), v8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(E8(a)) || t === "script" && r.querySelector(rx(a))))) {
					var o = r.createElement("link");
					l6(o, "link", e), t === "style" && (o[xn] = !0, o.onload = o.onerror = function() {
						tr(o);
					}), er(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			x8.m(e, t);
			var n = S8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + vr(r) + "\"][href=\"" + vr(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = nx(e);
				}
				if (!v8.has(a) && (e = T({
					rel: "modulepreload",
					href: e
				}, t), v8.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(rx(a))) return;
					}
					r = n.createElement("link"), l6(r, "link", e), er(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			x8.X(e, t);
			var n = S8;
			if (n && e) {
				var r = En(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = T({
					src: e,
					async: !0
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), er(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			x8.S(e, t, n);
			var r = S8;
			if (r && e) {
				var i = En(r).hoistableStyles, a = T8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(E8(a))) s.loading = 5;
					else {
						e = T({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = v8.get(a)) && ox(e, n);
						var c = o = r.createElement("link");
						er(c), l6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, ax(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			x8.M(e, t);
			var n = S8;
			if (n && e) {
				var r = En(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = T({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), er(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var S8 = typeof document > "u" ? null : document;
	function C8(e, t, n) {
		var r = S8;
		if (r && typeof t == "string" && t) {
			var i = vr(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), y8.has(i) || (y8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), l6(t, "link", e), er(t), r.head.appendChild(t)));
		}
	}
	function w8(e, t, n, r) {
		var a = (a = Se.current) ? b8(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = T8(n.href), t = En(a).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = T8(n.href);
					var o = En(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(E8(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = v8.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, v8.set(e, o)), tx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = nx(n), t = En(a).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function T8(e) {
		return "href=\"" + vr(e) + "\"";
	}
	function E8(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function ex(e) {
		return T({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function tx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[xn]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[xn] = !0, t.onload = t.onerror = tr.bind(null, t), l6(t, "link", n), er(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function nx(e) {
		return "[src=\"" + vr(e) + "\"]";
	}
	function rx(e) {
		return "script[async]" + e;
	}
	function ix(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + vr(n.href) + "\"]");
				if (r) return t.instance = r, er(r), r;
				var a = T({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), er(r), l6(r, "style", a), ax(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = T8(n.href);
				var o = e.querySelector(E8(a));
				if (o) return t.state.loading |= 4, t.instance = o, er(o), o;
				r = ex(n), (a = v8.get(a)) && ox(r, a), o = (e.ownerDocument || e).createElement("link"), er(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), l6(o, "link", r), t.state.loading |= 4, ax(o, n.precedence, e), t.instance = o;
			case "script": return o = nx(n.src), (a = e.querySelector(rx(o))) ? (t.instance = a, er(a), a) : (r = n, (a = v8.get(o)) && (r = T({}, n), sx(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), er(a), l6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, ax(r, n.precedence, e));
		return t.instance;
	}
	function ax(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function ox(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var cx = null;
	function lx(e, t, n) {
		if (cx === null) {
			var r = /* @__PURE__ */ new Map(), i = cx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = cx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[bn] || a[mn] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function ux(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function dx(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function fx(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function px(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function mx(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += px(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
	}
	function hx(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = T8(r.href), a = t.querySelector(E8(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = vx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, er(a);
					return;
				}
				a = t.ownerDocument || t, r = ex(r), (i = v8.get(i)) && ox(r, i), a = a.createElement("link"), er(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), l6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = vx.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var gx = 0;
	function _x(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) xx(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function vx() {
		this.count--, _x(this);
	}
	function yx() {
		this.imgCount--, _x(this);
	}
	var bx = null;
	function xx(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, bx = /* @__PURE__ */ new Map(), t.forEach(Sx, e), bx = null, vx.call(e));
	}
	function Sx(e, t) {
		if (!(t.state.loading & 4)) {
			var n = bx.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), bx.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = vx.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var Cx = {
		$$typeof: ie,
		Provider: null,
		Consumer: null,
		_currentValue: _e,
		_currentValue2: _e,
		_threadCount: 0
	};
	function wx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = sn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = sn(0), this.hiddenUpdates = sn(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Tx(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = pc : pc;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = wd(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = Td(e, r, t)) !== null && (v2(n, e, t), Ed(n, e, t));
	}
	function Ex(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function e5(e, t) {
		Ex(e, t), (e = e.alternate) && Ex(e, t);
	}
	function t5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = uc(e, 67108864);
			t !== null && v2(t, e, 67108864), e5(e, 67108864);
		}
	}
	function n5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = h2();
			t = un(t);
			var n = uc(e, t);
			n !== null && v2(n, e, t), e5(e, t);
		}
	}
	var r5 = !0;
	function i5(e, t, n, r) {
		var i = M.T;
		M.T = null;
		var a = N.p;
		try {
			N.p = 2, o5(e, t, n, r);
		} finally {
			N.p = a, M.T = i;
		}
	}
	function a5(e, t, n, r) {
		var i = M.T;
		M.T = null;
		var a = N.p;
		try {
			N.p = 8, o5(e, t, n, r);
		} finally {
			N.p = a, M.T = i;
		}
	}
	function o5(e, t, n, r) {
		if (r5) {
			var i = s5(r);
			if (i === null) T3(e, t, r, c5, n), y5(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return f5 = b5(f5, e, t, n, r, i), !0;
					case "dragenter": return p5 = b5(p5, e, t, n, r, i), !0;
					case "mouseover": return m5 = b5(m5, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return h5.set(a, b5(h5.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, g5.set(a, b5(g5.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (y5(e, r), t & 4 && -1 < v5.indexOf(e)) {
				for (; i !== null;) {
					var a = wn(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = en(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ct(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									s3(a), !(cy & 6) && (e2 = pt() + 500, c3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = uc(a, 2)) !== null && v2(s, a, 2), C2(), e5(a, 2);
					}
					if ((a = s5(r)) === null && T3(e, t, r, c5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else T3(e, t, r, null, n);
		}
	}
	function s5(e) {
		return e = oi(e), l5(e);
	}
	var c5 = null;
	function l5(e) {
		if (c5 = null, (e = Cn(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return c5 = e, null;
	}
	function u5(e) {
		switch (e) {
			case "beforetoggle":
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
			case "seeked":
			case "submit":
			case "toggle":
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
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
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
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (L()) {
				case mt: return 2;
				case ht: return 8;
				case gt:
				case R: return 32;
				case _t: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var d5 = !1, f5 = null, p5 = null, m5 = null, h5 = /* @__PURE__ */ new Map(), g5 = /* @__PURE__ */ new Map(), _5 = [], v5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function y5(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				f5 = null;
				break;
			case "dragenter":
			case "dragleave":
				p5 = null;
				break;
			case "mouseover":
			case "mouseout":
				m5 = null;
				break;
			case "pointerover":
			case "pointerout":
				h5.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": g5.delete(t.pointerId);
		}
	}
	function b5(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = wn(t)) !== null && t5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function x5(e) {
		var t = Cn(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, fn(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, fn(e.priority, function() {
							n5(n);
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
	function S5(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = s5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				ai = r, n.target.dispatchEvent(r), ai = null;
			} else return (t = wn(n)) !== null && t5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function C5(e, t, n) {
		S5(e) && n.delete(t);
	}
	function w5() {
		d5 = !1, f5 !== null && S5(f5) && (f5 = null), p5 !== null && S5(p5) && (p5 = null), m5 !== null && S5(m5) && (m5 = null), h5.forEach(C5), g5.forEach(C5);
	}
	function T5(e, n) {
		e.blockedOn === n && (e.blockedOn = null, d5 || (d5 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, w5)));
	}
	var E5 = null;
	function e7(e) {
		E5 !== e && (E5 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			E5 === e && (E5 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (l5(r || n) === null) continue;
					break;
				}
				var a = wn(n);
				a !== null && (e.splice(t, 3), t -= 3, lh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function t7(e) {
		function t(t) {
			return T5(t, e);
		}
		f5 !== null && T5(f5, e), p5 !== null && T5(p5, e), m5 !== null && T5(m5, e), h5.forEach(t), g5.forEach(t);
		for (var n = 0; n < _5.length; n++) {
			var r = _5[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < _5.length && (n = _5[0]).blockedOn === null;) x5(n), n.blockedOn === null && _5.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[W] || null;
			if (typeof a == "function") o || e7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[W] || null) s = o.formAction;
					else if (l5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), e7(n);
			}
		}
	}
	function n7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function r7(e) {
		this._internalRoot = e;
	}
	function i7(e) {
		this._internalRoot = e;
	}
	i7.prototype.render = r7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		Tx(t.current, h2(), e, t, null, null);
	}, i7.prototype.unmount = r7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Tx(e.current, 2, null, e, null, null), C2(), t[hn] = null;
		}
	}, i7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = dn();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < _5.length && t !== 0 && t < _5[n].priority; n++);
			_5.splice(n, 0, e), n === 0 && x5(e);
		}
	};
	var a7 = n.version;
	if (a7 !== "19.3.1") throw Error(i(527, a7, "19.3.1"));
	N.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = a(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var o = n.return;
				if (o === null) break;
				var s = o.alternate;
				if (s === null) {
					if ((r = o.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (o.child === s.child) {
					for (s = o.child; s;) {
						if (s === n) return c(o), e;
						if (s === r) return c(o), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = o, r = s;
				else {
					for (var l = !1, u = o.child; u;) {
						if (u === n) {
							l = !0, n = o, r = s;
							break;
						}
						if (u === r) {
							l = !0, r = o, n = s;
							break;
						}
						u = u.sibling;
					}
					if (!l) {
						for (u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, r = o;
								break;
							}
							if (u === r) {
								l = !0, r = s, n = o;
								break;
							}
							u = u.sibling;
						}
						if (!l) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : u(e), e = e === null ? null : e.stateNode;
	};
	var o7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: M,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var s7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!s7.isDisabled && s7.supportsFiber) try {
			bt = s7.inject(o7), xt = s7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = ag, o = og, s = sg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new wx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = hc(3, null, null, t), e.current = a, a.stateNode = e, t = hu(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, Sd(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, n7), e[hn] = t.current, C3(e), new r7(t);
	};
})), 
// src/glass.css
h = (/* @__PURE__ */ e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = m();
})))(), 
// node_modules/@ui-sdk/core/dist/foundation/kernel/trusted.js
g = (e) => e.isTrusted, _ = /* @__PURE__ */ new WeakMap(), v = (e) => e.disabled || e.formDisabled, 
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
y = /* @__PURE__ */ new Set([
	"image-load",
	"image-error",
	"imperative",
	"item-removed",
	"unmount",
	"reset",
	"restore",
	"timeout",
	"resize",
	"page-hide"
]), b;
function x(e, t) {
	if (b === "agent") return b;
	if (y.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && b ? b : e;
	}
	return b ?? "programmatic";
}
function S(e, t) {
	let n = b;
	b = e;
	try {
		return t();
	} finally {
		b = n;
	}
}
var C = /* @__PURE__ */ new WeakSet(), w = /* @__PURE__ */ Symbol("canceled action");
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function T(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function E(e, t) {
	g(e) ? S("keyboard", () => t.click()) : t.click();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var ee = /* @__PURE__ */ new WeakMap(), te, D = !1, ne = 0;
function re(e) {
	te && te.starts.push(e);
}
function O(e) {
	let t = ee.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function ie(e) {
	let t = ee.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var ae = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), oe = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function se(e, t) {
	e?.[ae]?.(t);
}
function ce(e, t) {
	e?.[oe]?.(t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var le = /* @__PURE__ */ new WeakMap(), 
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
ue = /* @__PURE__ */ new Set(), 
// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
k = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), de = /* @__PURE__ */ new WeakMap();
function A(e) {
	if (de.has(e)) return de.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return de.set(e, n), n;
}
var fe = /* @__PURE__ */ new WeakMap();
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function pe(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var me = /* @__PURE__ */ new WeakSet();
function he(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || me.has(e) || me.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var ge = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function j(e, t) {
	return M(e, t, void 0);
}
function M(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(ge(e) && ge(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			if (e.length !== t.length || me.has(e) || me.has(t)) return !1;
			for (let n = 0; n < e.length; n++) if (!M(e[n], t[n], i)) return !1;
			return !0;
		}
		let n = Object.keys(e);
		if (n.length !== Object.keys(t).length) return !1;
		for (let r of n) if (!(r in t) || !M(e[r], t[r], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
var N = /* @__PURE__ */ new WeakMap(), _e = (e) => N.get(e).state(), ve = (e) => N.get(e).renders(), ye = (e, t) => {
	N.set(e, N.get(t));
}, P = (e) => N.get(e).touch(), 
// node_modules/@ui-sdk/core/dist/foundation/kernel/part.js
F = (e) => e.owner, I = (e) => F(e).slots[e.slot], be = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), xe = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function Se(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => Ce(t)), t.released.push(e);
	};
}
function Ce(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function we(e, t = e.props, n = e.store.get()) {
	let r = I(e), i = be(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = F(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), function(e, t) {
		let { owner: n } = e;
		if (!n.named?.size || !ut.some((e) => t[e])) return t;
		let r = function(e, t) {
			let n = ve(t);
			if (e.aliases?.version === n) return e.aliases.map;
			let r = /* @__PURE__ */ new Map();
			for (let t of e.named) {
				let e = dt(t);
				e !== void 0 && e !== t.own && r.set(e, t.own);
			}
			return e.aliases = {
				version: n,
				map: r
			}, r;
		}(n, e.store);
		if (!r.size) return t;
		let i = { ...t };
		for (let e of ut) {
			let t = i[e];
			t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
		}
		return i;
	}(e, l);
}
var Te = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-description",
	"title",
	"autocomplete",
	"autocapitalize",
	"autocorrect",
	"spellcheck",
	"inputmode",
	"enterkeyhint"
]);
function Ee(e, t = e.props, n = e.store.get()) {
	return I(e).state?.(n, be(e, t)) ?? {};
}
function et(e, t = e.props, n = e.store.get()) {
	return I(e).present?.(n, be(e, t)) ?? !0;
}
var tt = (e) => I(e).direct?.names, nt = (e, t = e.props) => I(e).selects?.selection(e, t) ?? "", rt = {};
function it(e, t, n = e.props) {
	let r = I(e).selects, i = [Se(e), r ? r.subscribe(e, t, n) : function(e, t, n) {
		return function(e, t, n) {
			let r = e.get(t);
			return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
				r.delete(n), !r.size && e.get(t) === r && e.delete(t);
			};
		}(N.get(e).skipping, t, n);
	}(e.store, rt, t)];
	return () => i.forEach((e) => e());
}
function at(e) {
	let { on: t, press: n } = I(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || mt(t) || (F(e).sleeping?.wake(), i(t, xe(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (F(e).sleeping?.wake(), n(xe(e), t));
	}), r;
}
function ot(e) {
	e.propsListeners?.forEach((e) => e());
}
var st = /* @__PURE__ */ new WeakMap();
function ct(e, t, n = { by: "core" }) {
	var r, i;
	let a = e, { parts: o } = a.owner, s = `${e.slot}:${e.key}`;
	!e.el && (o.get(s) ?? a) === a && (o.delete(s), o.set(s, a));
	let c = {};
	e.el = t, a.binding = c;
	let l = [Se(a)];
	r = I(e), (i = st.get(r)) === void 0 && (i = !!r.attrs && "hidden" in r.attrs(e.store.get(), be(e, e.props)), st.set(r, i)), i && function(e) {
		(function(e, t, n) {
			if (!e.head) return;
			let r = e.defaultView;
			A(e) === "" && r && "adoptedStyleSheets" in e ? function(e, t, n, r) {
				let i = k().get(e);
				i || k().set(e, i = /* @__PURE__ */ new Map());
				let a = i.get(n);
				a || i.set(n, a = {
					sheet: new t.CSSStyleSheet(),
					css: ""
				}), a.css !== r && (a.sheet.replaceSync(r), a.css = r), e.adoptedStyleSheets.includes(a.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, a.sheet]);
			}(e, r, t, n) : function(e, t, n) {
				let r = e.getElementById(t);
				if (r) {
					if (fe.get(r) === n) return;
					r.textContent !== n && (r.textContent = n), fe.set(r, n);
					return;
				}
				let i = e.createElement("style");
				i.id = t;
				let a = A(e);
				a && (i.nonce = a), i.textContent = n, fe.set(i, n);
				let o = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
				o.length ? o[o.length - 1].after(i) : e.head.prepend(i);
			}(e, t, n);
		})(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
	}(t.ownerDocument);
	for (let [r, i] of Object.entries(at(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && l.push(pe(t, r, i));
	let u = I(e);
	u.live && l.push(u.live.attach(e, t)), n.by === "framework" && u.direct && l.push(u.direct.attach(e, t));
	let d = u.asleep?.(t, e);
	d && l.push(d);
	let f = () => {
		let n = u.bind?.(t, e);
		n && l.push(n);
	}, { sleeping: p } = a.owner;
	return p && u.bind ? (p.binds.add(f), l.push(() => p.binds.delete(f))) : f(), u.attrs && typeof MutationObserver < "u" && l.push(function(e, t) {
		(t.hasAttribute("id") || e.own !== void 0) && ft(e);
		let n = new MutationObserver(() => ft(e));
		return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
	}(a, t)), () => {
		l.forEach((e) => e()), a.binding === c && (e.el = a.binding = void 0, a.own !== void 0 && ft(a));
	};
}
function lt(e, t) {
	if (e.ref) return e.ref;
	let n = null, r = () => {};
	return e.ref = (i) => {
		i !== n && (r(), n = i, r = i ? ct(e, i, t) : () => {});
	};
}
var ut = [
	"aria-activedescendant",
	"aria-controls",
	"aria-describedby",
	"aria-details",
	"aria-errormessage",
	"aria-flowto",
	"aria-labelledby",
	"aria-owns",
	"for",
	"headers"
], dt = (e) => I(e).attrs?.(e.store.get(), be(e, {
	...e.props,
	id: void 0
})).id;
function ft(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), function(e) {
		ue.add(e), queueMicrotask(() => {
			ue.delete(e) && e();
		});
	}(() => function(e, t) {
		let n = e.unread;
		e.unread = void 0;
		let r = e.renamed === !0;
		e.renamed = void 0;
		for (let e of n) r = L(e, e.el && pt(e.el)) || r;
		r && P(t);
	}(t, e.store))), t.unread.add(e);
}
var pt = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function L(e, t) {
	let n = dt(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function mt(e) {
	return (e.type === "keydown" || e.type === "keyup") && function(e) {
		let t = "nativeEvent" in e ? e.nativeEvent : e;
		return t.isComposing === !0 || t.keyCode === 229;
	}(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var ht = {}, gt = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new WeakMap(), _t = /* @__PURE__ */ new WeakMap(), vt = (e) => ve(e), 
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
yt = "pointer", bt = !1, xt = !1, St = "mouse", Ct = !1, z = () => Ct = !1, wt = null, Tt = () => wt = null;
function Et(e) {
	(e.key === "Enter" || e.key === " ") && (wt = e.target, setTimeout(Tt));
}
function B(e) {
	Et(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (yt = "keyboard");
}
function en(e) {
	if (yt = "pointer", !("pointerType" in e)) {
		Ct || (St = "touch");
		return;
	}
	Ct = !0, setTimeout(z);
	let t = e.pointerType;
	St = nn(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function tn() {
	bt || typeof document > "u" || (bt = !0, document.addEventListener("keydown", B, !0), document.addEventListener("keyup", Et, !0), document.addEventListener("pointerdown", en, !0), document.addEventListener("touchstart", en, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function nn(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
var rn = () => yt === "keyboard" ? "keyboard" : St, 
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
an = (e, t) => x(e, t && (() => function(e) {
	if (tn(), !e) return rn();
	if (!g(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return e.detail > 0 ? St : wt && wt.contains(e.target) ? "keyboard" : "virtual";
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? nn(e) ? "virtual" : t : "button" in e ? St : rn();
}(t))), on = 
// node_modules/@ui-sdk/core/dist/components/button/button.js
function(e) {
	let { store: t, options: n } = e, r = (bt || xt || (xt = !0, queueMicrotask(tn)), an), i = (n, r, i) => {
		he(t.get()[n], r) || (t.set({ [n]: r }), function(e, t, n, r) {
			r.source ?? x(r.reason), r.reason;
		}(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return function(e, t) {
		let n = () => {
			let t = e.options().pendingAnnouncement ?? "Loading";
			import("./announce-BfHl1ygg.js").then(({ announce: e }) => i && e(t), () => {});
		}, r, i = !1, a = e.store.subscribe(() => {
			let e = t();
			e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, 1e3)));
		});
		e.onDestroy(() => {
			i = !1, clearTimeout(r), a();
		});
	}(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (v(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), function(e, t, n) {
			let r = (e) => {
				n.failed(e);
			}, i = () => S(t, n.done), a;
			try {
				a = e({ source: t });
			} catch (e) {
				return r(e);
			}
			if (a !== w) {
				if (!((e) => !!e && typeof e.then == "function" && !C.has(e))(a)) return i();
				n.pending(!0), a.then(() => {
					n.pending(!1), i();
				}, (e) => {
					n.pending(!1), r(e);
				});
			}
		}(a, s, {
			pending: (e) => i("pending", e, s),
			done: () => {},
			failed: (e) => i("error", e, s)
		});
	} } };
}, sn = /* @__PURE__ */ (
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = function(e, t) {
			let n = e, r = 0, i = 0, a, o, s = !1, c, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = {
				get() {
					return c ?? p();
				},
				set(e, r = !1) {
					if (a && !r && !s) {
						let t = p();
						if (t !== n) {
							let n = { ...t };
							for (let t in e) delete n[t];
							f.set(n, !0);
						}
					}
					let i = [];
					for (let t in e) he(n[t], e[t]) || i.push(t);
					if (!i.length) return;
					let o = n;
					n = {
						...n,
						...e
					}, m(i, o, i.every((e) => t.includes(e)), r);
				},
				subscribe(e) {
					return l.add(e), () => {
						l.delete(e);
					};
				},
				setFanout(e) {
					d = e;
				},
				follow(e) {
					a = e;
				},
				view(e, t) {
					let n = c;
					c = e;
					try {
						return t();
					} finally {
						c = n;
					}
				}
			};
			function p() {
				if (!a || s) return n;
				s = !0;
				let e;
				try {
					e = a(n);
				} finally {
					s = !1;
				}
				if (!e) return n;
				if (o?.state === n && o.over === e) return o.result;
				let t = n;
				for (let r in e) if (!he(n[r], e[r])) {
					t = {
						...n,
						...e
					};
					break;
				}
				return o = {
					state: n,
					over: e,
					result: t
				}, t;
			}
			function m(e, t, n, a) {
				n || r++, a || i++;
				let o = (t) => t(n, a, e);
				l.forEach(o);
				for (let [t, n] of u) (!e.length || e.some((e) => !Object.hasOwn(t, e))) && n.forEach(o);
				d?.(e, t, o);
			}
			return N.set(f, {
				state: () => n,
				renders: () => r,
				writes: () => i,
				touch: () => m([], n, !1, !1),
				skipping: u
			}), f;
		}({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set(), f = {
			name: n,
			label: r,
			slots: u,
			parts: /* @__PURE__ */ new Map(),
			released: []
		}, { parts: p } = f;
		function m(e = {}) {
			return e.id ?? (e.value == null ? "" : String(e.value));
		}
		let h, g = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => p.values(),
			element: function(e, t) {
				if (t === void 0) {
					for (let t of p.values()) if (t.slot === e && t.el?.isConnected) return t.el;
					return;
				}
				let n = p.get(`${e}:${t}`)?.el;
				return n?.isConnected ? n : void 0;
			},
			props: (e, t = "") => {
				let n = h?.[e];
				return n && m(n) === t ? n : p.get(`${e}:${t}`)?.props;
			}
		}, _;
		function v() {
			_ = e.api(g), function(e, t) {
				let n = e.options().controller, r = !1;
				re(() => (r = !0, se(n, t), () => {
					r = !1, ce(n, t);
				})), e.onOptions(({ controller: e }) => {
					e !== n && (ce(n, t), n = e, r && se(e, t));
				});
			}(g, _);
		}
		function y() {
			let { sleeping: e } = f;
			if (e) {
				f.sleeping = void 0, function(e, t) {
					let n = te, r = { starts: [] };
					te = r;
					try {
						t();
					} finally {
						te = n;
					}
					let i = ee.get(e);
					if (i) {
						i.starts.push(...r.starts);
						for (let e of i.stops ? r.starts : []) {
							let t = e();
							t && i.stops.push(t);
						}
					}
				}(C, v);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? f.sleeping = {
			wake: y,
			binds: /* @__PURE__ */ new Set()
		} : v();
		let b = !1, x = (t, n) => function(e, t, n, r) {
			let i = le.get(e);
			if (!i) return n;
			let a = n ?? {};
			for (let o of i) {
				if (!n && o.from === "state") continue;
				let i = {
					...r,
					...a
				}, s = o.from === "state" ? e.view(i, () => o.derive(i)) : o.derive(a, r, t);
				a = { ...a };
				for (let e of o.keys) s && e in s ? a[e] = s[e] : o.from === "state" && (a[e] = i[e]);
			}
			return n || Object.keys(a).length ? a : void 0;
		}(s, t, e.sync?.(t), n), C = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return y(), _;
			},
			part: function(e, t = {}, n = !1) {
				let r = m(t), i = `${e}:${r}`, a = p.get(i);
				if (!a) p.set(i, a = {
					slot: e,
					key: r,
					id: o,
					get api() {
						return _;
					},
					store: s,
					props: t,
					el: void 0,
					owner: f,
					leases: 0
				}), n && function(e) {
					let { owner: t } = e;
					t.released.length || queueMicrotask(() => Ce(t)), t.released.push(e);
				}(a);
				else if (n) return a;
				return a.props = t, ot(a), a;
			},
			use: function(e) {
				d.has(e) || (d.add(e), Object.assign(u, e.slots), y(), e.extend?.(_));
			},
			preview(e) {
				let t = x({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!he(n[e], t[e])) return {
					...n,
					...t
				};
			},
			view(e, t, n) {
				let r = h;
				h = n;
				try {
					return s.view(e, t);
				} finally {
					h = r;
				}
			},
			setOptions(t) {
				let n = _e(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, f.sleeping && !e.asleep(a) && y();
				let r = x(a, n), i;
				{
					for (let e of l) i = e(a, r) ?? i;
					let e = _e(s) === n ? r : x(a, _e(s));
					e && S(i, () => s.set(e, !0));
				}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = _e(s), i) => {
					if (i) return x({
						...i,
						id: o
					}, r);
					if (b) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = x({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				b || (b = !0, function(e) {
					ie(e), ee.delete(e);
				}(C), function(e) {
					ne++;
					try {
						e();
					} finally {
						ne--;
					}
				}(() => c.forEach((e) => e())));
			}
		};
		return ye(C, s), function(e, t, n) {
			let r, i, a = () => {
				r?.(), r = void 0, i && gt.delete(i), i = void 0;
			};
			re(() => {
				if (ht.add) r = ht.add(e, t, n);
				else if (typeof document < "u" && (gt.add(i = new WeakRef(e)), R.set(e, () => r = ht.add?.(e, t, n)), gt.size % 1e3 == 0)) for (let e of gt) e.deref() || gt.delete(e);
				return a;
			});
		}(C, p, e), C;
	}, a = (e) => function(e) {
		let t = te, n = { starts: [] };
		te = n;
		let r;
		try {
			r = e();
		} finally {
			te = t;
		}
		return ee.set(r, n), t ? t.starts.push(() => (O(r), () => ie(r))) : !D && typeof document < "u" && O(r), r;
	}(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
})({
	name: "button",
	options: {
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		type: "string",
		pendingAnnouncement: "string",
		action: "action"
	},
	state: (e) => ({
		disabled: !!e.disabled,
		formDisabled: !1,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button",
		element: "unknown",
		pending: !1,
		error: void 0
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button"
	}),
	api: (e) => on(e),
	slots: (e) => ({ root: e({
		...function(e) {
			return {
				role: (t, n) => e(t, n) === "other" ? "button" : void 0,
				roles: ["button"]
			};
		}((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: v(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...function(e, t) {
				let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
				return {
					type: i ? t.type : void 0,
					disabled: i && a ? "" : void 0,
					"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
					tabindex: t.tabindex ?? o
				};
			}(e.element, {
				type: e.type,
				disabled: v(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !v(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": v(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => (e.target === t && T(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || E(e, t)) : e.key === " " && e.preventDefault()), void 0),
			keyup: (e, { el: t }) => (e.target === t && e.key === " " && T(t) === "other" && E(e, t), void 0)
		},
		bind(e, { store: t }) {
			return t.set({ element: T(e) }), ((e, t) => function(e, t) {
				let n, r, i = !0, a = () => {
					if (r) {
						r.disconnect();
						for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
							childList: !0,
							attributeFilter: ["disabled"]
						});
					}
					let i = (
					// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
					function(e) {
						for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
						return !1;
					})(e);
					i !== n && t(n = i);
				}, o = () => {
					i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), _.set(e, a));
				};
				return e.isConnected ? o() : queueMicrotask(o), () => {
					i = !1, r?.disconnect(), _.delete(e);
				};
			}(e, (e) => t.set({ formDisabled: e })))(e, t);
		}
	}) })
}), 
// node_modules/@ui-sdk/react/dist/render-element.js
V = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : o(i(e)), s(hn(n, "default", {
	value: e,
	enumerable: !0
}), e)))(d(), 1);
function cn(e) {
	return !!(e?.isDefaultPrevented?.() ?? e?.defaultPrevented);
}
function ln(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = H(i, r) : e === "ref" && i ? t.ref = dn(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), cn(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function H(e, t) {
	if (typeof e != "function" && typeof t != "function") return {
		...e,
		...t
	};
	let n = (e, t) => typeof e == "function" ? e(t) : e;
	return (r) => ({
		...n(e, r),
		...n(t, r)
	});
}
var un = /* @__PURE__ */ new WeakMap();
function U(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function dn(e, t) {
	if (!e || !t) return e ?? t;
	let n = un.get(e);
	n || un.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [U(e, n), U(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : U(r ? t : e, null));
	}, n.set(t, r)), r;
}
function fn(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) n = t = n._init(n._payload);
	return t;
}
function pn(e, t, n, r = {}) {
	if (typeof t.className == "function" && (t = {
		...t,
		className: t.className(r)
	}), typeof t.style == "function" && (t = {
		...t,
		style: t.style(r)
	}), typeof t.children == "function" && (t = {
		...t,
		children: t.children(r)
	}), typeof n == "function") return n(t, r);
	let i = fn(n);
	return i ? V.cloneElement(i, ln(t, i.props)) : V.createElement(e, t);
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var mn = /* @__PURE__ */ e(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// node_modules/@ui-sdk/react/dist/use-primitive.js
W = (/* @__PURE__ */ e(((e, t) => {
	t.exports = mn();
})))(), t = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), gn = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ t("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, _n = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), vn = /* @__PURE__ */ new Map();
function yn(e) {
	let t = vn.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return vn.size >= 500 && vn.clear(), vn.set(e, t), t;
}
var bn = /* @__PURE__ */ Object.assign(/* @__PURE__ */ t("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), xn = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(bn)
}, Sn = /* @__PURE__ */ new WeakMap(), Cn, wn = /* @__PURE__ */ new WeakMap();
function Tn(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => er(t, e);
	}
	return n();
}
function En(e) {
	let { instance: t } = e, n = t.get(), r = Sn.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = Tn(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function er(e, t, n) {
	let r = En(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var tr = /* @__PURE__ */ new WeakMap(), nr = (e) => !!tr.get(e)?.isConnected, rr = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), ir = /* @__PURE__ */ new Map(), ar, or = /* @__PURE__ */ new WeakMap();
function sr(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var cr = /* @__PURE__ */ new WeakMap(), G = /* @__PURE__ */ new WeakMap();
function lr(e, t, n, r = {}, i = "div") {
	var a;
	let o = typeof e == "function" ? e : e.primitive, { context: s, provides: c, keyed: l } = ((a = G.get(o)) || G.set(o, a = {
		context: V.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), a), u = V.useContext(s), d = typeof e == "function" ? u?.handle : e;
	if (!d) throw Error(`The ${o.name} ${t} part must be used inside its root.`);
	let { render: f, ...p } = r, m = V.useMemo(() => ({
		handle: d,
		around: {}
	}), [d]), h = u?.handle === d ? u : m, g = l.has(t) ? {
		...n,
		value: n.id
	} : n, _ = c.has(t) ? {
		handle: d,
		around: {
			...h.around,
			[t]: g
		},
		shown: {
			...h.shown,
			[t]: n
		}
	} : h, v = function(e, t, n, r) {
		let { instance: i } = e, [, a] = V.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = er(e, (t) => ({
			handle: e,
			around: r,
			props: n,
			snapshot: Ee(o, n, t),
			read: /* @__PURE__ */ new Set(),
			attrs: we(o, n, t),
			present: et(o, n, t),
			version: vt(i)
		}), r), c = new Proxy(s.snapshot, { get(e, t) {
			return typeof t == "string" && s.read.add(t), e[t];
		} }), l = V.useRef(s), u = Sn.get(e);
		u && !u.handed && u.pending.add(l);
		let d = V.useCallback((e, t = !1) => {
			let n = l.current;
			er(n.handle, (r) => {
				if (n.read.size) {
					let e = Ee(o, n.props, r);
					for (let t of n.read) if (!j(e[t], n.snapshot[t])) return n.snapshot = e, !0;
				}
				let a = et(o, n.props, r);
				return a === n.present ? vt(i) === n.version && !t ? !1 : (n.version = vt(i), a && !sr(we(o, n.props, r), n.attrs, e ? void 0 : tt(o))) : !0;
			}, n.around) && a();
		}, [i, o]);
		V.useLayoutEffect(() => {
			let e = o.props !== n && function(e, t) {
				for (let n in {
					...e,
					...t
				}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !he(e[n], t[n])) return !0;
				return !1;
			}(o.props, n);
			(function(e, t) {
				e.props !== t && (e.props = t, ot(e));
			})(o, n), u?.pending.delete(l), o.el && !nr(i) && tr.set(i, o.el), l.current = s, d(!0), e && cr.get(i)?.forEach((e) => e());
		});
		let f = nt(o, n);
		return V.useLayoutEffect(() => {
			let e = () => d(!0, !0), t = cr.get(i);
			t || cr.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
			let n = it(o, () => {
				Cn?.pending.has(l) || d(!1);
			}, l.current.props);
			return () => {
				t.delete(e), n();
			};
		}, [
			o,
			f,
			d
		]), c;
	}(d, t, n, _.shown), y = d.instance.part(t, n, !0);
	V.useLayoutEffect(() => () => lt(y, xn)(null), [y]);
	let b = er(d, (e) => {
		if (!et(y, n, e)) return;
		let t = fn(f), r = V.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? p : {
			...p,
			id: r
		};
		return function(e, t, n, r) {
			{
				let t = n.id;
				!e.el && typeof t == "string" && I(e).attrs && L(e, t) && (F(e).renamed = !0);
			}
			let i = {};
			for (let [t, n] of Object.entries(at(e))) {
				let e = bn[t];
				e && (i[e] = (e) => {
					n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
				});
			}
			return ln(i, n, function(e) {
				let t = {};
				for (let n in e) {
					let r = e[n];
					r !== void 0 && (t[gn[n] ?? n] = _n.has(n) ? !0 : n === "style" ? yn(r) : r);
				}
				return t;
			}(function(e, t) {
				let n;
				for (let r in e) e[r] !== void 0 && Te.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
				return n ?? e;
			}(we(e, t, r), (e) => n[gn[e] ?? e] != null)), {
				id: n.id,
				ref: function(e) {
					let t = or.get(e);
					if (t) return t;
					let n = lt(e, xn), r = !1;
					return t = (e) => {
						if (r = !e, e) return n(e);
						queueMicrotask(() => {
							r && n(null);
						});
					}, or.set(e, t), t;
				}(e)
			});
		}(y, n, i, e);
	}, _.shown), x = b ? pn(i, b, f, v) : null;
	return _ === u ? x : /* @__PURE__ */ W.jsx(s.Provider, {
		value: _,
		children: x
	});
}
// node_modules/@ui-sdk/react/dist/button.js
function ur({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = function(e, t) {
		let n = `ui-sdk-${V.useId()}`, r = (r = {}) => function(e) {
			let t = D;
			D = !0;
			try {
				return e();
			} finally {
				D = t;
			}
		}(() => e({
			...t,
			...r,
			controller: void 0,
			id: n
		})), [i, a] = V.useState(() => r());
		V.useLayoutEffect(() => O(i), [i]);
		let o = {
			...t,
			id: n
		}, s = function(e) {
			let t;
			for (let n in e) {
				let r = wn.get(e[n]);
				r && (t ??= []).push(r);
			}
			return t;
		}(t), c = i.get(), l = Tn(s, () => i.preview(o)), u = l && {
			options: o,
			outers: s,
			base: c,
			state: l,
			handed: !1,
			pending: /* @__PURE__ */ new Set()
		};
		V.useLayoutEffect(() => {
			{
				let e = i, t = o, n = u, r = s;
				n && (n.handed = !0);
				let a = Cn;
				Cn = n;
				try {
					Tn(r, () => e.setOptions(t));
				} finally {
					Cn = a;
				}
			}
		});
		let d = V.useRef({
			mounted: 0,
			destroyed: !1
		});
		V.useEffect(() => {
			let n = d.current;
			return n.mounted++, ir.delete(i), rr?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(function(e, t, n) {
				let r = function(e) {
					let t = _t.get(e);
					if (!t) {
						let { options: n, slots: r = {} } = e;
						t = {
							options: {
								debug: "boolean",
								...n
							},
							slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
						}, _t.set(e, t);
					}
					return t;
				}(e).options, i = t.get(), a = {};
				for (let e in i) {
					let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
					t in r && n[e] === void 0 && (a[t] = i[e]);
				}
				return a;
			}(e, i, t)))), () => {
				n.mounted--, queueMicrotask(() => {
					if (n.mounted || n.destroyed) return;
					ie(i);
					let e = () => {
						n.destroyed = !0, i.destroy();
					};
					tr.has(i) ? nr(i) ? function(e, t) {
						ir.set(e, t), ar ??= setInterval(() => {
							for (let [e, t] of ir) nr(e) || (ir.delete(e), t());
							ir.size || (clearInterval(ar), ar = void 0);
						}, 1e3);
					}(i, e) : e() : rr?.register(n, i, n);
				});
			};
		}, [i]), V.useEffect(() => function() {
			for (let e of ue) ue.delete(e), e();
		}());
		let f = V.useMemo(() => ({
			primitive: e,
			instance: i,
			get state() {
				return En(this);
			},
			get api() {
				return i.api;
			}
		}), [i]);
		if (!u) return f;
		let p = function(e, t) {
			let n = Object.defineProperties({}, {
				...Object.getOwnPropertyDescriptors(e),
				...Object.getOwnPropertyDescriptors(t),
				state: {
					get: () => En(n),
					enumerable: !0
				}
			}), r = Sn.get(e);
			return r && Sn.set(n, r), n;
		}(f, {});
		return Sn.set(p, u), p;
	}(sn, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return lr(c, "root", {}, {
		...s,
		render: (e, t) => pn("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
function dr(e, t, { omega: n, zeta: r }, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.max(1, Math.abs(t)), s = Math.abs(e.x - t) < 5e-4 * o && Math.abs(e.v) < .005 * o;
	return s && (e.x = t, e.v = 0), !s;
}
var fr = {
	amount: 3.55,
	stack: 3,
	select: .45,
	selectReach: 1.6,
	selectSpread: 1.2,
	selectLeave: .5,
	reach: 1.65,
	spread: 3,
	hold: .2,
	riseSpeed: 60,
	fadeSpeed: 5.5,
	spreadSpeed: 5,
	cover: .9,
	coverUntil: .1,
	coverFadeSpeed: 10,
	halo: .35
}, pr = {
	...fr,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, mr = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, n = {
	...fr,
	stack: 3.5,
	hold: .5
};
({ ...pr }), n.stack, n.hold;
var gr = {
	press: {
		omega: 16,
		zeta: .6
	},
	hoverX: {
		omega: 17,
		zeta: .42
	},
	hoverY: {
		omega: 12,
		zeta: .34
	},
	dropletOut: {
		omega: 5,
		zeta: .72
	},
	dropletIn: {
		omega: 13,
		zeta: .7
	},
	budBody: {
		omega: 9,
		zeta: .6
	},
	budOut: {
		omega: 10.8,
		zeta: .75
	},
	budIn: {
		omega: 31.46,
		zeta: 1
	},
	slide: {
		omega: 14,
		zeta: .75
	},
	drag: {
		omega: 40,
		zeta: .999
	}
};
function _r(e) {
	return Math.min(Math.max(1.2 * e, 2), 6);
}
var vr = /* @__PURE__ */ new WeakSet();
function yr(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var br = (e, t, n) => e + (t - e) * n, K = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), xr = (e, t, n) => {
	let r = K((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, q = (e, t, n) => [
	br(e[0], t[0], n),
	br(e[1], t[1], n),
	br(e[2], t[2], n)
], Sr = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, Cr = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function wr(e) {
	for (let t = e; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (Cr(e)) return e;
	}
	return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
var Tr = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], Er, ei = null, ti = [];
function ni() {
	return typeof window > "u" ? null : (Er === void 0 && (Er = function() {
		let e = document.createElement("canvas"), t = e.getContext("webgl2", {
			alpha: !0,
			premultipliedAlpha: !0,
			antialias: !1,
			depth: !1,
			stencil: !1
		});
		if (!t) return null;
		let n = (e, n) => {
			let r = t.createShader(e);
			return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
		}, r = t.getExtension("KHR_parallel_shader_compile"), i = n(t.VERTEX_SHADER, "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n");
		if (!i) return null;
		t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			3,
			-1,
			-1,
			3
		]), t.STATIC_DRAW), t.enableVertexAttribArray(0), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0);
		let a = () => {
			let e = document.createElement("canvas");
			return {
				canvas: e,
				ctx: e.getContext("2d")
			};
		}, o = (e) => {
			t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, e ? t.LINEAR_MIPMAP_LINEAR : t.LINEAR);
		}, s = (e) => {
			let n = t.createTexture();
			return t.bindTexture(t.TEXTURE_2D, n), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), o(e), e && t.generateMipmap(t.TEXTURE_2D), n;
		}, c = {
			clear: a(),
			face: a()
		}, l = (e, n, r, i) => e.tex && e.w === n && e.h === r ? (t.bindTexture(t.TEXTURE_2D, e.tex), !1) : (e.tex && t.deleteTexture(e.tex), e.tex = t.createTexture(), t.bindTexture(t.TEXTURE_2D, e.tex), o(i), t.texStorage2D(t.TEXTURE_2D, i ? Math.floor(Math.log2(Math.max(n, r))) + 1 : 1, t.RGBA8, n, r), e.w = n, e.h = r, !0), u = (e, n, r, i, a = r, o = c.clear) => {
			let s = n.width, u = n.height;
			if (l(e, s, u, r) && (i = null), i && o.ctx) {
				let e = Math.min(s, Math.max(o.canvas.width, i.w)), r = Math.min(u, Math.max(o.canvas.height, i.h));
				(o.canvas.width !== e || o.canvas.height !== r) && (o.canvas.width = e, o.canvas.height = r), i = {
					x: Math.min(i.x, s - e),
					y: Math.min(i.y, u - r),
					w: e,
					h: r
				};
				let a = o.ctx;
				a.globalCompositeOperation = "copy", a.imageSmoothingEnabled = !1, a.drawImage(n, i.x, i.y, i.w, i.h, 0, 0, i.w, i.h), t.texSubImage2D(t.TEXTURE_2D, 0, i.x, u - i.y - i.h, t.RGBA, t.UNSIGNED_BYTE, o.canvas);
			} else i = null, t.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, t.RGBA, t.UNSIGNED_BYTE, n);
			return a && t.generateMipmap(t.TEXTURE_2D), i ?? null;
		}, d = a(), f = a();
		if (!d.ctx || !f.ctx) return null;
		let p = /* @__PURE__ */ new Map(), m = 0, h = (e, t) => {
			let n = a();
			return n.canvas.width = e, n.canvas.height = t, n;
		}, g = (e, t, n, r, i) => {
			let a = `${e}x${t}|${n}x${r}`, o = p.get(a);
			if (!o) {
				if (p.size >= 12) {
					let e = "", t = 1e400;
					for (let [n, r] of p) r.used < t && ([e, t] = [n, r.used]);
					let n = p.get(e);
					for (let e of n ? [n.back, n.front] : []) e && (e.canvas.width = e.canvas.height = 0);
					p.delete(e);
				}
				p.set(a, o = {
					back: h(e, t),
					front: null,
					used: 0,
					of: i
				});
			}
			return n && !o.front && (o.front = h(n, r)), o.used = ++m, o;
		}, _ = { most: 2 }, v = (e, t) => {
			let n = e.refraction;
			if (!n || e.blob?.material || K(n.blurMix ?? 1) < 1) return 0;
			let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
			return r > 0 ? K(Math.floor(Math.log2(r * .8) - .5), 0, _.most) : 0;
		}, y = (e, t, n) => {
			let r = e.refraction;
			return r.tab ? !0 : n || e.face || e.frame || (r.blur ?? 0) > 0 || e.blob || (e.droplet?.r ?? 0) > 0 || e.droplets?.length || (r.radial ?? 0) > 0 || (r.bezel?.depth ?? 0) > 0 ? !1 : Math.max(r.blurCenter, r.blurEdge) + Math.log2(Math.max(e.unit * t / 2.27, .001)) < -.01;
		}, b = /* @__PURE__ */ new Map(), x = a();
		if (!x.ctx) return null;
		let S = [], C = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Set(), T = document.createElement("canvas"), E = T.getContext("2d", { willReadFrequently: !0 }), ee = (e) => {
			if (!E) return null;
			let t = Math.max(1, Math.round(e.width * .25)), n = Math.max(1, Math.round(e.height * .25));
			return (T.width < t || T.height < n) && (T.width = Math.max(T.width, t), T.height = Math.max(T.height, n)), E.globalCompositeOperation = "copy", E.imageSmoothingQuality = "high", E.drawImage(e, 0, 0, e.width, e.height, 0, 0, t, n), E.getImageData(0, 0, t, n).data;
		}, te = (e, t) => {
			if (e.length !== t.length) return !0;
			for (let n = 0; n < e.length; n++) if (Math.abs(e[n] - t[n]) > 2) return !0;
			return !1;
		}, D, ne = () => {
			if (D !== void 0) return D;
			D = null;
			let e = n(t.FRAGMENT_SHADER, "#version 300 es\nprecision highp float;\nuniform sampler2D uWas, uNext;\nuniform vec4 uMix;\nout vec4 o;\nvoid main() {\n  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;\n  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);\n}\n"), r = t.createProgram(), a = t.createFramebuffer();
			return !e || !r || !a ? null : (t.attachShader(r, i), t.attachShader(r, e), t.bindAttribLocation(r, 0, "a"), t.linkProgram(r), D = {
				program: r,
				at: null,
				fbo: a,
				sure: !1
			});
		}, re = () => {
			let e = ne();
			if (!e || e.sure) return !!e;
			if (t.getProgramParameter(e.program, t.LINK_STATUS)) {
				t.useProgram(e.program), t.uniform1i(t.getUniformLocation(e.program, "uWas"), 4), t.uniform1i(t.getUniformLocation(e.program, "uNext"), 5), e.at = t.getUniformLocation(e.program, "uMix");
				let n = {
					tex: null,
					w: 0,
					h: 0
				};
				t.activeTexture(t.TEXTURE5), l(n, 1, 1, !1), t.bindFramebuffer(t.FRAMEBUFFER, e.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, n.tex, 0), e.sure = t.checkFramebufferStatus(t.FRAMEBUFFER) === t.FRAMEBUFFER_COMPLETE;
				for (let e of [t.TEXTURE4, t.TEXTURE5]) t.activeTexture(e), t.bindTexture(t.TEXTURE_2D, se.front);
				e.sure && (t.viewport(0, 0, 1, 1), t.drawArrays(t.TRIANGLES, 0, 3)), t.deleteTexture(n.tex), t.bindFramebuffer(t.FRAMEBUFFER, null), t.useProgram(M?.program ?? null);
			}
			return e.sure || (D = null), e.sure;
		}, O = (e) => {
			[e.pic, e.next] = [e.next, e.pic], e.since = 0;
		}, ie = (e, n) => {
			if (!re()) return O(e);
			let r = D;
			t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, e.was.tex), t.activeTexture(t.TEXTURE5), t.bindTexture(t.TEXTURE_2D, e.next.tex), t.activeTexture(t.TEXTURE2), l(e.pic, e.w, e.h, !0), t.bindFramebuffer(t.FRAMEBUFFER, r.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, e.pic.tex, 0), t.viewport(0, 0, e.w, e.h), t.useProgram(r.program), t.uniform4f(r.at, e.dx, e.dy, n, 0), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.useProgram(M?.program ?? null), t.generateMipmap(t.TEXTURE_2D);
		}, ae = !1, oe = !1, se = {
			back: s(!0),
			front: s(!1)
		};
		for (let e of [
			t.TEXTURE1,
			t.TEXTURE2,
			t.TEXTURE3
		]) t.activeTexture(e), t.bindTexture(t.TEXTURE_2D, se.front);
		let ce = t.createTexture();
		t.activeTexture(t.TEXTURE6), t.bindTexture(t.TEXTURE_2D_ARRAY, ce), t.texStorage3D(t.TEXTURE_2D_ARRAY, 1, t.RGBA8, 1, 1, 3), t.activeTexture(t.TEXTURE0);
		let le = {
			reach: 48,
			after: 600
		};
		t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0);
		let ue = {
			area: 15e4,
			sigma: 5,
			texel: 2.5,
			most: 3
		}, k = {
			tex: null,
			fbo: null,
			w: 0,
			h: 0,
			broken: !1
		}, de = (e, n) => {
			if (k.broken) return !1;
			if (k.tex && k.w >= e && k.h >= n) return !0;
			let r = Math.max(k.w, e), i = Math.max(k.h, n);
			k.tex && t.deleteTexture(k.tex), k.tex = t.createTexture(), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, k.tex), o(!1), t.texStorage2D(t.TEXTURE_2D, 1, t.RGBA8, r, i);
			let a = !k.fbo;
			return k.fbo ??= t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, k.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, k.tex, 0), a && (k.broken = t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE), t.bindFramebuffer(t.FRAMEBUFFER, null), k.w = r, k.h = i, !k.broken;
		}, A = {
			face: 1,
			tab: 2,
			frame: 4,
			bend: 8,
			pass: 16,
			drops: 32,
			blob: 64,
			near: 128,
			lit: 256
		}, fe = [
			"FACE",
			"TAB",
			"FRAME",
			"BEND",
			"PASS",
			"DROPS",
			"BLOB",
			"NEAR",
			"LIT"
		], pe = A.face | A.tab | A.frame, me = (e) => r ? e | (e & pe ? A.face : A.lit) | (e & A.frame ? A.lit : 0) | (e & A.bend ? A.pass : 0) : e & pe ? 511 : 511 & ~pe, he = A.drops | A.blob | A.near, ge = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), M = null, N = (e) => {
			let t = 0;
			for (; e; e &= e - 1) t++;
			return t;
		}, _e = (e) => {
			let r = ge.get(e);
			if (r) return r;
			let a = n(t.FRAGMENT_SHADER, "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;\nuniform vec2 uAt;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\nuniform vec4 uCorners, uFieldCorners;\n#ifdef DROPS\nuniform vec3 uDrop;\nuniform vec4 uDrops[4];\nuniform float uDropCount;\n#endif\nuniform float uNever;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform vec4 uBlobLine;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\n#ifdef BEND\nuniform vec2 uRadial;\nuniform vec4 uBezel;\n#else\nconst vec2 uRadial = vec2(0.0);\nconst vec4 uBezel = vec4(0.0);\n#endif\nuniform float uBezelShine;\n#ifdef FACE\n#ifdef TAB\nuniform vec4 uTab;\n#else\nconst vec4 uTab = vec4(0.0, 0.0, 1.0, 0.0);\n#endif\nuniform vec4 uFace, uFaceBend, uFaceLight, uFaceCast;\nuniform float uFaceAim;\nuniform vec3 uFaceMore;\nuniform vec4 uFaceTint;\nuniform vec2 uFaceMade;\nuniform vec4 uFrame;\nuniform vec2 uFrameOn;\nuniform vec3 uKept;\nuniform highp sampler2DArray uKeptPic;\n#endif\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLook;\nuniform sampler2D uFrostPic;\n#ifdef PASS\nuniform vec4 uFrostPass;\n#else\nconst vec4 uFrostPass = vec4(0.0);\n#endif\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\nuniform float uNearFade;\nout vec4 outColor;\n\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n#ifdef FACE\nfloat tabProfile(float within, float band) {\n  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);\n  return 1.0 - sqrt(t * (2.0 - t));\n}\nfloat faceCover(float d, float px) {\n  return 1.0 - smoothstep(-0.8 * px, 0.8 * px, d);\n}\nfloat faceLine(float d, float width, float px) {\n  float line = 7.0 * (faceCover(d - width * 0.173, px) + faceCover(d - width * 0.827, px)) + 16.0 * faceCover(d - width * 0.5, px);\n  return max(line / 30.0 - faceCover(d, px), 0.0);\n}\nfloat faceEdge(float x) {\n  float a = abs(x) * 0.70710678;\n  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));\n  float t2 = t * t;\n  return 0.5 * (1.0 + sign(x) * (1.0 - 1.0 / (t2 * t2)));\n}\nfloat faceLuma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }\nvec3 faceFinish(vec3 seen, vec2 n, float d, float px, vec2 light, float follow) {\n  if (d <= -18.0 || follow < 0.0) return seen;\n  float depth = max(-d, 0.0);\n  vec2 from = normalize(mix(vec2(0.0, -1.0), uLightDir, follow) + vec2(1e-4, 0.0));\n  float facing = follow > 0.0 ? dot(n, from) : -n.y;\n  float flank = 1.0 - abs(facing);\n  float bump = depth < 7.0 ? smoothstep(0.0, 7.0, depth) : 1.0 - smoothstep(7.0, 18.0, depth);\n  seen *= 1.0 - 0.019 * (max(facing, 0.0) * bump + flank * (1.0 - smoothstep(5.0, 17.0, depth)));\n  float shine = abs(facing * facing * facing);\n  shine *= mix(1.0, facing > 0.0 ? 2.8 : 0.6, follow);\n  seen += (1.0 - seen) * light.y * shine * max(1.0 - depth / 6.0, 0.0);\n  return min(seen + light.x * shine * faceLine(-d, 1.02, px) / max(faceCover(d, px), 1e-4), vec3(1.0));\n}\nfloat faceHairline(vec3 page, vec2 n, float d, float px, vec2 dark) {\n  return faceLine(d, 0.85, px) * min(dark.x * mix(dark.y, 1.0, 1.0 - abs(n.y)) / max(faceLuma(page), 0.35), 0.9);\n}\nvec3 tabField(vec2 p, vec2 h) {\n  float r = min(h.x, h.y);\n  vec2 v = p - clamp(p, r - h, h - r);\n  float l = length(v);\n  return vec3(l > 1e-4 ? v / l : vec2(0.0, -1.0), l - r);\n}\nvec2 tabUv(vec2 p) {\n  return toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx * uFaceCast.w);\n}\nvec3 tabSeen(vec2 p, vec2 h) {\n  vec3 f = tabField(p, h);\n  if (f.z >= 0.0) return backdrop(tabUv(p), 0.0);\n  float within = -f.z;\n  float size = 2.0 * min(h.x, h.y);\n  float inner = min(60.0, 0.15 * size) * uTab.x * tabProfile(within, min(0.1 * size, 20.0) * uTab.x);\n  float below = 9.0 * uTab.y * tabProfile(within + inner, 36.0);\n  vec3 ground = backdrop(tabUv(p + f.xy * (below * uTab.x - inner)), 0.0);\n  float material = 0.2 * size * uTab.x * tabProfile(within, 0.16 * size);\n  float content = 17.5 * uTab.x * tabProfile(within + material, 11.2);\n  vec4 label = textureLod(uFront, tabUv((p - f.xy * (material + content)) / max(uTab.z, 1e-3)), 0.0);\n  label.rgb = min(label.rgb + label.a * uTab.w * 0.62 * max(ground - 0.06, 0.0), vec3(label.a));\n  return label.rgb + ground * (1.0 - label.a);\n}\nvec3 tabLens(vec2 p) {\n  vec2 h = uHalf / (uCssPx * uFaceCast.w);\n  float px = uDevicePx / (uCssPx * uFaceCast.w);\n  vec3 f = tabField(p, h);\n  vec2 n = f.xy;\n  float depth = max(-f.z, 0.0);\n  vec3 seen = tabSeen(p, h);\n  if (depth < 14.0) {\n    vec2 way = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n * (2.0 * min(h.x, h.y) * uTab.x / 57.0);\n    vec3 w1 = tabSeen(p + way, h);\n    vec3 c1 = tabSeen(p - way, h);\n    vec3 w2 = tabSeen(p + 2.0 * way, h);\n    vec3 c2 = tabSeen(p - 2.0 * way, h);\n    vec3 w3 = tabSeen(p + 3.0 * way, h);\n    vec3 c3 = tabSeen(p - 3.0 * way, h);\n    vec3 parted = vec3(\n      (w1.r + 2.0 * w2.r + 3.0 * w3.r) / 6.0,\n      (3.0 * seen.g + 2.0 * (w1.g + c1.g) + w2.g + c2.g) / 9.0,\n      (c1.b + 2.0 * c2.b + 3.0 * c3.b) / 6.0);\n    seen = mix(seen, parted, (1.0 - depth / 14.0) * smoothstep(0.0, px, depth) * uTab.x);\n  }\n  return seen;\n}\nvec4 tabFace(vec2 p) {\n  vec2 h = uHalf / uCssPx;\n  float px = uDevicePx / uCssPx;\n  vec3 f = tabField(p, h);\n  vec2 n = f.xy;\n  float d = f.z;\n  float cover = faceCover(d, px);\n  float dark = 0.0;\n  if (cover < 1.0) {\n    float sigma = mix(1.0, 3.0, uTab.x);\n    float drop = tabField(p - vec2(0.0, 8.0), h).z;\n    dark = 0.1 * uTab.x * (faceEdge((drop + 4.0) / sigma) - faceEdge(drop / sigma));\n    dark += min((1.45 + 0.6 * abs(n.y)) * faceHairline(backdrop(toUv(uCenter + vec2(uBodyX, 0.0) + p * uCssPx), 0.0), n, d, px, uFaceLight.zw), 0.95) * uTab.x * (1.0 - dark);\n  }\n  if (cover <= 0.0) return vec4(0.0, 0.0, 0.0, dark);\n  vec3 seen = tabLens(p / uFaceCast.w);\n  float depth = max(-d, 0.0);\n  float weight = uTab.x * (1.0 - smoothstep(0.16, 0.4, depth / min(h.x, h.y)));\n  if (weight > 0.0) {\n    vec3 lit = faceFinish(seen, n, d, px, uFaceLight.xy, uFaceAim);\n    lit *= 1.0 - min(faceLine(-d, px * 0.9, px) / max(cover, 1e-4), 1.0) * mix(0.16, 0.07 * (1.0 - abs(n.y)), uTab.w);\n    seen = mix(seen, lit, weight);\n  }\n  return vec4(seen * cover, cover + dark * (1.0 - cover));\n}\n#endif\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n#ifdef FACE\nvec2 squircleTurn(float s, float psi) {\n  float from = 1.5707963 - 0.7853982 * s;\n  if (s < 1e-3 || psi <= from) return vec2(1.0, 0.0);\n  float span = 1.5707963 + atan(s) - from;\n  float root = sqrt(1.0 + s * s);\n  float m1 = s * root * span;\n  float k1 = s * s * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));\n  float k2 = s * s * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));\n  float u = clamp((psi - from) / span, 0.0, 1.0);\n  float v = 1.0 - u;\n  float bump = u * u * v * v;\n  float bumps = 2.0 * u * v * v - 2.0 * u * u * v;\n  float at = 1.0 + u * u * ((3.0 - 2.0 * u) * (root - 1.0) + (u - 1.0) * m1) + k1 * bump + k2 * bump * u;\n  float slope = u * (6.0 * v * (root - 1.0) + (3.0 * u - 2.0) * m1) + k1 * bumps + k2 * (bumps * u + bump);\n  return vec2(at, slope / span);\n}\nfloat squircle(vec2 p, vec2 b, float r, float much) {\n  r = min(r, min(b.x, b.y));\n  vec2 q = abs(p) - b + r;\n  float edge = max(q.x, q.y) - r;\n  if (r < 1e-3) return edge;\n  vec2 s = clamp(b / r - 1.0, 0.0, 0.8125 * much);\n  float span = length(q);\n  if (span < 1e-4 || q.y < -s.y * q.x || q.x < -s.x * q.y) return edge;\n  float phi = atan(q.y, q.x);\n  bool top = phi > 0.7853982;\n  vec2 turn = squircleTurn(top ? s.x : s.y, top ? phi : 1.5707963 - phi);\n  float slope = turn.y / turn.x;\n  return max((span - r * turn.x) * inversesqrt(1.0 + slope * slope), edge);\n}\n#endif\nfloat bodyRect(vec2 p, vec4 r) {\n#ifdef FACE\n  if (uFaceMade.y > 0.0) return squircle(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z), uFaceMade.y);\n#endif\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n#ifdef DROPS\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n#endif\n  return body;\n}\nfloat blobRect(vec2 p) {\n#ifdef FACE\n  if (uFrameOn.y > 0.0) return squircle(p - uBlob.xy, uBlob.zw, uBlobShape.x, 1.0);\n#endif\n  return roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x);\n}\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n#ifdef BLOB\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(blobRect(p), s, blobSoft(p));\n#else\n  return s;\n#endif\n}\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n#if defined(NEAR) || defined(BLOB)\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n#else\n  if (uNever > 0.0) s = min(s, length(p) - uNever);\n#endif\n  return s;\n}\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n#ifdef BLOB\n  if (uBlobShape.y > 0.0) f = melt(blobRect(p), f, blobSoft(p));\n#endif\n#ifdef NEAR\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n#endif\n  return f;\n}\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, (gl_FragCoord.xy - uAt) * uFrostPass.zw).rgb;\n}\n\n#ifdef FACE\nvec4 spelled(float x) {\n  highp uint bits = floatBitsToUint(x);\n  return vec4(uvec4(bits, bits >> 8, bits >> 16, bits >> 24) & 255u) / 255.0;\n}\nfloat kept(int colour) {\n  highp uvec4 b = uvec4(texelFetch(uKeptPic, ivec3(ivec2(gl_FragCoord.xy - uAt - uKept.yz), colour), 0) * 255.0 + 0.5);\n  return uintBitsToFloat(b.x | b.y << 8 | b.z << 16 | b.w << 24);\n}\nvec3 faceFrost(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += pow(max(backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod), vec3(0.0)), vec3(uFaceBend.w)) * w;\n    total += w;\n  }\n  return pow(sum / total, vec3(1.0 / uFaceBend.w));\n}\nvec3 faceGlass(vec3 frost, vec2 local, vec2 n, float d) {\n  float px = uDevicePx / uCssPx;\n  float dist = d / uCssPx;\n  float within = max(-dist, 0.0);\n  float halfMin = min(uHalf.x, uHalf.y) / uCssPx;\n  float luma = faceLuma(frost);\n  float most = max(max(frost.r, frost.g), frost.b);\n  float chroma = most - min(min(frost.r, frost.g), frost.b);\n  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));\n  vec3 seen = uFace.x > 0.0 ? clamp(vec3(uFace.x + luma * (uFace.y - uFace.z * luma)) + (frost - luma) * saturation, 0.0, 1.0) : frost;\n  if (within < 1.0 && uFace.x > 0.0) {\n    float outer = max(16.0, halfMin * 0.5) * tabProfile(within, max(16.0, halfMin * 0.4));\n    seen = mix(seen, faceFrost(uCenter + local + n * outer * uCssPx, uFaceMore.y), 0.6 * (1.0 - within));\n  }\n  if (uFaceTint.a > 0.0) seen = mix(seen, clamp(uFaceTint.rgb * (0.75 + 0.5 * faceLuma(seen)), 0.0, 1.0), uFaceTint.a);\n  vec3 lit = faceFinish(seen, n, dist, px, uFaceLight.xy, uFaceAim);\n  bool crisp = uFaceMore.y <= 0.0;\n  float reach = min(crisp ? 5.0 : 12.0, 0.6 * halfMin);\n  if (within < reach && uFaceAim >= 0.0) {\n    float wash = 1.0 - within / reach;\n    vec2 edge = uCenter + local - n * d;\n    vec2 ray = n * 60.0 * uCssPx;\n    float soft = uFaceMore.y * 1.6;\n    vec3 nearby;\n    if (crisp) {\n      vec2 side = vec2(-ray.y, ray.x) * 0.1;\n      nearby = 0.24 * around(edge + ray * 0.24 - side, 0.0) + 0.22 * around(edge + ray * 0.4 + side, 0.0) + 0.2 * around(edge + ray * 0.57, 0.0) + 0.18 * around(edge + ray * 0.76 - side, 0.0) + 0.16 * around(edge + ray * 0.98 + side, 0.0);\n    } else {\n      vec3 far = around(edge + ray, soft);\n      nearby = max(0.42 * around(edge + ray * 0.33, soft) + 0.34 * around(edge + ray * 0.66, soft) + 0.24 * far, 0.62 * far);\n    }\n    float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);\n    if (hue > 0.008) {\n      vec3 delta = max(nearby - around(edge, soft), vec3(0.0));\n      float peak = max(max(delta.r, delta.g), delta.b);\n      if (peak > 0.0) {\n        float bevel = faceLine(-dist, 1.2, px) / max(faceCover(dist, px), 1e-4);\n        vec2 off = (local - n * d - vec2(uBodyX, 0.0)) / uHalf;\n        float glint = 1.0 - smoothstep(0.0, 0.75, abs(dot(off, vec2(-n.y, n.x))));\n        lit += (1.0 - lit) * delta * (crisp ? 0.55 : inversesqrt(0.05 + peak)) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + (0.66 + 0.2 * glint) * bevel);\n      }\n    }\n  }\n  return lit;\n}\n#endif\nvoid main() {\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = gl_FragCoord.xy - uAt;\n  if (pre) fc *= uFrostPass.y;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n#ifdef FACE\n  bool faced = uFaceBend.x > 0.0;\n  bool blends = faced && uFaceMore.x < 1.0;\n  if (faced && uTab.x > 0.0) {\n    outColor = pre ? vec4(0.0) : tabFace((local - vec2(uBodyX, 0.0)) / uCssPx);\n    return;\n  }\n#endif\n\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  float aa = max(fwidth(dist), 1e-4);\n#ifdef FACE\n  if (faced && !blends) aa = 0.8 * uDevicePx;\n#endif\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  float cover = 1.0;\n#ifdef NEAR\n  if (uNearCount > 0.0) {\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n  }\n#else\n  if (uNever > 0.0) cover *= uNever;\n#endif\n  bool bare = !pre && mask * cover < 1.0;\n\n  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));\n  float stacked = 0.0;\n#ifdef NEAR\n  if (bare && uNearCount > 0.0) {\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      vec4 n = uNear[i];\n      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;\n      float gapY = abs(n.y) - uHalf.y - n.w;\n      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));\n    }\n  }\n#endif\n  float sh = 0.0;\n  bool shaded = bare && (uShadow > 0.0 || uNearCount > 0.0);\n#ifdef FACE\n  if (faced && !blends) shaded = false;\n#endif\n  if (shaded) {\n    float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n    float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n    float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n    float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n    sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n    if (stacked > 0.0) {\n      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;\n      vec2 nearAt = local - vec2(0.0, uShadowOffset);\n      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);\n      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));\n      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));\n      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;\n      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);\n      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n      sh = mix(sh, own, stacked);\n    }\n  }\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n#ifdef FACE\n  if (faced && bare) {\n    float shade = uFaceCast.z * (1.0 - faceEdge(caster(local - vec2(0.0, uFaceCast.x * uCssPx)) / (uFaceCast.y * uCssPx)));\n    float d = dist / uCssPx;\n    if (d < 2.5 && uFaceLight.z > 0.0) {\n      float e = 0.5 * uCssPx;\n      vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n      shade += (1.0 - shade) * faceHairline(backdrop(toUv(uCenter + local), 0.0), n, d, uDevicePx / uCssPx, uFaceLight.zw);\n    }\n    outsideCol = mix(outsideCol, vec4(0.0, 0.0, 0.0, shade), uFaceMore.x);\n  }\n  float frameHere = uFrameOn.y > 0.0 ? max(uFrameOn.x, uBlobShape.y > 0.0 ? smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 0.0) : 0.0;\n  vec2 frameOut = vec2(0.0, -1.0);\n#ifdef FRAME\n  if (frameHere > 0.0 && dist > -18.0 * uCssPx && dist < 2.5 * uCssPx) {\n    float e = 0.5 * uCssPx;\n    frameOut = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);\n    float line = frameHere * faceHairline(backdrop(toUv(uCenter + local), 0.0), frameOut, dist / uCssPx, uDevicePx / uCssPx, uFrame.zw);\n    outsideCol = vec4(0.0, 0.0, 0.0, line) + outsideCol * (1.0 - line);\n  }\n#endif\n#endif\n\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  if (uNearCount > 0.0) {\n    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n#ifdef FACE\n  vec3 faceBody = vec3(0.0);\n  float faceShare = blends ? uFaceMore.x * (uBlobShape.y > 0.0 ? 1.0 - smoothstep(-2.0, uFaceMore.z, bodyRect(local - vec2(uBodyX, 0.0), uCorners)) : 1.0) : 1.0;\n  if (faced && faceShare > 0.0 && !(pre && blends)) {\n    float e = 0.5 * uCssPx;\n    vec2 n = normalize(vec2(shape(local + vec2(e, 0.0)) - shape(local - vec2(e, 0.0)), shape(local + vec2(0.0, e)) - shape(local - vec2(0.0, e))) + 1e-6);\n    float halfMin = min(uHalf.x, uHalf.y);\n    float pull = halfMin * uFaceBend.y * tabProfile(max(-dist, 0.0), clamp(uFaceBend.x * uCssPx, uCssPx, halfMin));\n    float deep = pre || blends ? 0.0 : frostDeep(dist);\n    vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n    if (uKept.x > 3.5) frost = vec3(kept(0), kept(1), kept(2));\n    else if (deep < 1.0) {\n      vec2 at = uCenter + local;\n      vec3 here = uFaceMore.y > 0.0 ? faceFrost(at - n * pull, uFaceMore.y) : backdrop(toUv(at - n * pull), 0.0);\n      float parted = uFaceMade.x * pull / max(halfMin * uFaceBend.y, 1e-3);\n      if (parted > 0.001) {\n        vec2 red = at - n * pull * (1.0 - parted);\n        vec2 blue = at - n * pull * (1.0 + parted);\n        here.r = uFaceMore.y > 0.0 ? faceFrost(red, uFaceMore.y).r : backdrop(toUv(red), 0.0).r;\n        here.b = uFaceMore.y > 0.0 ? faceFrost(blue, uFaceMore.y).b : backdrop(toUv(blue), 0.0).b;\n      }\n      frost = mix(here, frost, deep);\n    }\n    if (pre) {\n      outColor = vec4(frost, 1.0);\n      return;\n    }\n    if (uKept.x > 0.5 && uKept.x < 3.5) {\n      outColor = spelled(uKept.x < 1.5 ? frost.r : uKept.x < 2.5 ? frost.g : frost.b);\n      return;\n    }\n    vec3 face = faceGlass(frost * (1.0 - uFaceBend.z), local, n, dist);\n    faceBody = face;\n    if (uFaceAim >= 0.0) {\n      float glow = glowAt;\n      if (uNearCount > 0.0) glow = glow * ownLight + glowNear;\n      float faceL = max(faceLuma(face), 1e-4);\n      face *= pow(faceL, 1.0 / (1.0 + glow)) / faceL;\n      float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n      if (uNearCount > 0.0) white = white * ownLight + lightNear;\n      face = mix(face, vec3(1.0), min(white, 1.0));\n#ifdef LIT\n      if (!blends) {\n        outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);\n        return;\n      }\n      faceBody = face;\n#else\n      outColor = mix(outsideCol, vec4(clamp(face, 0.0, 1.0), 1.0), mask * cover);\n      return;\n#endif\n    }\n  }\n#endif\n\n#ifdef LIT\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n#ifdef FACE\n  if (faced && !blends) {\n    glass = faceBody;\n  } else if (uTab.x > 0.0) {\n    glass = tabLens((local - vec2(uBodyX, 0.0)) / (uCssPx * uFaceCast.w));\n  } else\n#endif\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n#ifdef FACE\n  if (blends && uFaceAim < 0.0) glass = mix(glass, faceBody, faceShare);\n#endif\n  float mirrorShare = 1.0;\n#ifdef NEAR\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n#endif\n\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n#ifdef FACE\n  if (frameHere > 0.0 && dist > -18.0 * uCssPx) {\n    float px = uDevicePx / uCssPx;\n    float d = dist / uCssPx;\n    vec3 framed = faceFinish(clamp(glass, 0.0, 1.0), frameOut, d, px, uFrame.xy, 0.0);\n    if (d > -12.0) {\n      float wash = 1.0 + min(d, 0.0) / 12.0;\n      vec2 edge = uCenter + local - frameOut * dist;\n      vec2 ray = frameOut * 24.0 * uCssPx;\n      float lod = log2(max(12.0 * uCssPx * uUnit, 1.0));\n      vec3 nearby = 0.4 * backdrop(toUv(edge + ray * 0.33), lod) + 0.35 * backdrop(toUv(edge + ray * 0.66), lod) + 0.25 * backdrop(toUv(edge + ray), lod);\n      vec3 delta = max(nearby - backdrop(toUv(edge), lod), vec3(0.0));\n      float peak = max(max(delta.r, delta.g), delta.b);\n      float hue = max(max(nearby.r, nearby.g), nearby.b) - min(min(nearby.r, nearby.g), nearby.b);\n      if (peak > 0.0 && hue > 0.008) {\n        float bevel = faceLine(-d, 1.2, px) / max(faceCover(d, px), 1e-4);\n        framed += (1.0 - framed) * delta * inversesqrt(0.05 + peak) * smoothstep(0.008, 0.075, hue) * (0.3 * wash * wash + 0.76 * bevel);\n      }\n    }\n    glass = mix(glass, framed, frameHere);\n  }\n  if (blends && uFaceAim >= 0.0) glass = mix(glass, faceBody, faceShare);\n#endif\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  vec4 fg = texture(uFront, (gl_FragCoord.xy - uAt) / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n#endif\n}\n".replace("\n", `
${fe.map((t, n) => e & 1 << n ? `#define ${t}
` : "").join("")}`)), o = t.createProgram();
			if (!a || !o) return;
			t.attachShader(o, i), t.attachShader(o, a), t.bindAttribLocation(o, 0, "a"), t.linkProgram(o);
			let s = {
				parts: e,
				started: o,
				shader: a
			};
			return ge.set(e, s), s;
		}, ve = (e) => !r || !!t.getProgramParameter(e, r.COMPLETION_STATUS_KHR), ye = (e) => e.ready !== void 0 || ve(e.started), P = (e) => {
			if (e.ready !== void 0) return e.ready;
			if (!t.getProgramParameter(e.started, t.LINK_STATUS)) return t.isContextLost() || console.warn("[liquid-glass] shader failed to compile", [i, e.shader].map((e) => t.getShaderInfoLog(e)).join(" ")), e.ready = null;
			j.clear();
			let n = e.started;
			return t.useProgram(n), t.uniform1i(t.getUniformLocation(n, "uBack"), 0), t.uniform1i(t.getUniformLocation(n, "uFront"), 1), t.uniform1i(t.getUniformLocation(n, "uAround"), 2), t.uniform1i(t.getUniformLocation(n, "uFrostPic"), 3), t.uniform1i(t.getUniformLocation(n, "uKeptPic"), 6), M = e.ready = {
				program: n,
				at: /* @__PURE__ */ new Map(),
				held: /* @__PURE__ */ new Map(),
				frostPassAt: t.getUniformLocation(n, "uFrostPass"),
				frostPassHeld: 0,
				keptAt: t.getUniformLocation(n, "uKept"),
				reads: !1,
				origin: t.getUniformLocation(n, "uAt"),
				warm: !1
			};
		}, F = (e, t) => {
			let n, r = 1e400;
			for (let i of ge.values()) {
				if ((i.parts & e) !== e || (i.parts ^ e) & A.face || !t(i)) continue;
				let a = 16 * N(i.parts & ~e & he) + N(i.parts & ~e);
				a < r && ([n, r] = [i, a]);
			}
			return n;
		}, I = (e) => (e.sync && t.getSyncParameter(e.sync, t.SYNC_STATUS) === t.SIGNALED && (t.deleteSync(e.sync), e.sync = null, j.clear()), e.ready === null || !!e.ready?.warm && !e.sync), be = (e) => {
			let t = j.get(e);
			if (t) return t;
			let n = F(e, (e) => !!e.ready && I(e)) ?? F(e, (e) => !!e.ready);
			for (; !n?.ready && (n = F(e, (e) => e.ready === void 0 && ve(e.started)) ?? F(e, (e) => e.ready === void 0) ?? (ge.has(e) ? void 0 : _e(e)));) P(n);
			let i = n?.ready ?? (e & pe ? be(me(e & ~pe)) : null);
			return i && (j.set(e, i), r && bt(e)), i;
		}, xe = (e) => {
			M !== e && (M = e, t.useProgram(e.program));
		}, Se = (e, t) => {
			let n = e.refraction, r = n && !e.blob?.material ? Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t : 0, i = r >= ue.sigma && 4 * e.hx * e.hy * t * t >= ue.area ? Math.min(ue.most, Math.floor(r / ue.texel)) : 0;
			return i >= 2 ? i : 0;
		}, Ce = (e, t, n) => {
			let r = e.refraction, i = 0;
			e.face && (i |= A.face), r?.tab && (i |= A.tab), e.frame && (i |= A.frame);
			let a = e.face?.bezel ?? 0, o = a > 0 && (e.face?.share ?? 1) >= 1;
			return !(o && e.face?.kitLight === void 0) && !(a > 0 && (r?.tab?.lift ?? 0) > 0) && (i |= A.lit), !o && ((r?.radial ?? 0) > 0 || (r?.bezel?.depth ?? 0) > 0) && (i |= A.bend), n && (i |= A.pass), ((e.droplet?.r ?? 0) > 0 || e.droplets?.length) && (i |= A.drops), e.blob && (i |= A.blob), t && (i |= A.near), me(i);
		}, we = [511, 511 & ~pe], Te = /* @__PURE__ */ new Set(), Ee = !1, et = [], tt = {
			wait: 100,
			calm: 1e3,
			most: 4e3,
			last: 2e3,
			tries: 30,
			load: 3e3
		}, nt = 0, rt = !1, it = (e) => !!F(e, (t) => t.ready !== null && !(t.parts & ~e & he)), at = (e) => {
			let n = P(e);
			if (n) {
				xe(n);
				for (let e of [
					t.TEXTURE2,
					t.TEXTURE1,
					t.TEXTURE0
				]) t.activeTexture(e), t.bindTexture(t.TEXTURE_2D, se.front);
				t.viewport(0, 0, 1, 1), t.drawArrays(t.TRIANGLES, 0, 3), e.sync = t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE, 0), t.flush(), n.warm = !0, j.clear();
			}
		}, ot = 0, st = 0, ct = (e) => {
			let { pointerType: t, buttons: n } = e;
			e.type === "pointermove" && t === "mouse" && !n ? st = performance.now() : ot = performance.now();
		}, lt = [
			"pointermove",
			"pointerdown",
			"touchmove",
			"wheel",
			"scroll",
			"keydown"
		], ut = (e) => {
			for (let t of lt) e ? window.addEventListener(t, ct, {
				passive: !0,
				capture: !0
			}) : window.removeEventListener(t, ct, { capture: !0 });
		}, dt = (e) => we.includes(e.parts), ft = 0, pt = () => {
			let e = [...ge.values()].filter((e) => e.sync || e.ready !== null && !e.ready?.warm && (ft < tt.tries || !dt(e)));
			return e.find((e) => e.sync) ?? e.find((e) => !dt(e) && ye(e)) ?? e.find((e) => !dt(e)) ?? e[0];
		}, L = () => r ? we.filter((e) => !ge.has(e)) : [], mt = () => [...z.keys()].some((e) => e.visible), ht = !1, gt, R = 0, _t = 0, vt = !1, yt = () => {
			if (cr || mt()) return;
			if (nt) {
				if (!rt || !et.length) return;
				clearTimeout(nt);
			}
			nt = 0;
			let e = pt();
			if (e !== gt && ([gt, R] = [e, performance.now()]), vt !== !!e && ut(vt = !!e), !e && !et.length && !L().length) return;
			let n = () => {
				if (nt = 0, cr) return ut(!1);
				if (mt()) return;
				if (document.hidden) return document.addEventListener("visibilitychange", yt, { once: !0 });
				D && !D.sure && ve(D.program) && re();
				let e = L();
				if (et.length) {
					for (let e of et.splice(0)) it(e) || _e(e);
					t.flush();
				} else if (e.length && [...ge.values()].every(ye)) e.forEach(_e), t.flush();
				else {
					let e = performance.now(), t = pt();
					if (t?.sync) I(t);
					else if (t && ye(t)) {
						_t ||= e;
						let n = e - (dt(t) ? Math.max(ot, st) : ot) > tt.calm;
						n && e - R > tt.calm && !ro && !document.getAnimations?.().some((e) => e.playState === "running" && e.playbackRate !== 0) ? at(t) : dt(t) ? ft += +!!n : (n && e - R > tt.most || !en() && e - _t < tt.load && !ro && e - ot > tt.wait) && at(t);
					}
				}
				yt();
			};
			rt = !et.length && !!e && dt(e) && !e.sync && ye(e);
			let r = tt.calm + Math.max(ot, st, R) - performance.now();
			nt = window.setTimeout(() => {
				rt = !1, typeof requestIdleCallback == "function" ? requestIdleCallback(n, { timeout: 1e3 }) : n();
			}, rt ? r > 0 ? r + tt.wait : tt.last : tt.wait);
		}, bt = (e) => {
			!et.includes(e) && !it(e) && et.push(e), yt();
		}, xt = (e) => me(e.reduce((e, t) => e | A[t], 0)), St = (e = [
			"face",
			"tab",
			"lit"
		], n = !1) => {
			let i = xt(e);
			if (n) return bt(i);
			Te.add(i), Ee || (Ee = !0, queueMicrotask(() => {
				Ee = !1;
				let e = [...Te];
				if (Te.clear(), !cr) {
					for (let t of [A.face, 0]) {
						let n = e.filter((e) => (e & A.face) === t), r = n.reduce((e, t) => e | t, 0);
						n.length && !F(r, (e) => e.ready !== null) && _e(r);
					}
					ne(), t.flush(), r && e.forEach(bt), yt();
				}
			}));
		}, Ct = {
			most: 2e4,
			after: 5e3
		}, z = /* @__PURE__ */ new Map(), wt = /* @__PURE__ */ new Map(), Tt = !1, Et = !1, B = (e) => {
			e.type === "pointerdown" && (Tt = !0);
			let t = e.target;
			if (t instanceof Node && [...z.keys()].some((e) => ni(e)?.contains(t)) && (Et = !0, J()), Tt && !z.size) for (let e of ["pointerdown", "keydown"]) window.removeEventListener(e, B, { capture: !0 });
		};
		for (let e of ["pointerdown", "keydown"]) window.addEventListener(e, B, {
			passive: !0,
			capture: !0
		});
		let en = () => Tt || navigator.userActivation?.hasBeenActive !== !1, tn = (e) => {
			if (!r || en() || e.parts?.includes("frame")) return !1;
			let t = performance.getEntriesByType("navigation")[0];
			return !t?.loadEventEnd || performance.now() - t.loadEventEnd < Ct.after;
		}, nn = (e) => F(e, (e) => !!e.ready && I(e)) ?? F(e, (e) => e.ready !== null), rn = (e) => z.get(e)?.need ?? xt(e.parts), an = (e) => {
			let t = nn(e);
			return !!t && !I(t);
		}, on = () => [...z.keys()].some((e) => e.visible && an(rn(e))), sn = (e, t) => {
			let n = z.get(e);
			return !n || !e.visible ? !1 : (n.since ||= t || 1, !Et && (an(rn(e)) || on()) && t - n.since < Ct.most ? !0 : (z.delete(e), wt.set(e, n), mt() || yt(), !1));
		}, V = (e, n) => {
			let r = wt.get(e);
			return !r || (wt.delete(e), Et || performance.now() - r.since >= Ct.most) || (!nn(n) && _e(n) && t.flush(), !an(n) && !on()) ? !1 : (r.need = n, z.set(e, r), e.dirty = !0, J(), !0);
		}, cn = ({ at: e, program: n }, r) => (e.has(r) || e.set(r, t.getUniformLocation(n, r)), e.get(r) ?? null), ln = [], H = [], un = [], U = (e, t, n, r, i) => {
			H.push(e), un.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), ln.push(t, n ?? 0, r ?? 0, i ?? 0);
		}, dn = (e) => {
			let { held: n } = e;
			for (let r = 0; r < H.length; r++) {
				let i = r * 4, a = ln[i], o = ln[i + 1], s = ln[i + 2], c = ln[i + 3], l = n.get(H[r]);
				if (l && l[0] === a && l[1] === o && l[2] === s && l[3] === c) continue;
				l ? [l[0], l[1], l[2], l[3]] = [
					a,
					o,
					s,
					c
				] : n.set(H[r], l = [
					a,
					o,
					s,
					c
				]);
				let u = cn(e, H[r]);
				u && (un[r] === 1 ? t.uniform1f(u, a) : un[r] === 2 ? t.uniform2f(u, a, o) : un[r] === 3 ? t.uniform3f(u, a, o, s) : t.uniform4f(u, a, o, s, c));
			}
		}, fn = /* @__PURE__ */ new WeakMap(), pn = /* @__PURE__ */ new Set(), mn = {
			step: 256,
			most: 2e6,
			side: 2048,
			patience: 12,
			rest: 1e3,
			fit: 64,
			spare: 1 / 3
		}, W = [], hn = {
			x: 0,
			y: 0,
			row: 0
		}, gn = [], _n = 0, vn = 0, yn = null, bn = !1, xn = !1, Sn = (e) => void (e.canvas.shows = {}), Cn = () => {
			for (let { v: t, x: n, y: r, w: i, h: a, only: o } of W) {
				delete t.canvas.settle, Sn(t), t.ctx.clearRect(0, 0, i, a);
				for (let i of o) t.ctx.drawImage(e, n + i.x, e.height - r - a + i.y, i.w, i.h, i.x, i.y, i.w, i.h);
			}
			W.length = 0, hn.x = hn.y = hn.row = 0;
		}, wn = (t, n) => {
			bn ||= t > e.width || n > e.height, e.width !== t && (e.width = t), e.height !== n && (e.height = n);
		}, Tn = (e, t = mn.step) => Math.ceil(e / t) * t, En = (t, n) => wn(Math.max(e.width, Tn(t)), Math.max(e.height, Tn(n))), er = (t, n = 1, r = e.width, i = mn.step) => {
			let a = 0, o = r;
			for (let e = 0; e < t.length; e += 2) a += t[e] * t[e + 1] * n, o = Math.max(o, t[e]);
			o = Tn(Math.max(o, Math.min(mn.side, Math.sqrt(a))), i);
			let s = 0, c = 0, l = 0;
			for (let e = 0; e < t.length * n; e += 2) {
				let n = e % t.length;
				s + t[n] > o && (c += l, s = l = 0), s += t[n], l = Math.max(l, t[n + 1]);
			}
			return {
				w: o,
				h: Math.min(c + l, mn.side, Math.floor(mn.most / o / i) * i)
			};
		}, tr = () => {
			let e = [...pn].filter((e) => e.visible && fn.get(e)?.clear === !1).map(({ canvas: e }) => ({
				w: e.width,
				h: e.height,
				b: e.getBoundingClientRect()
			})), t = [], n = 0;
			for (; e.length;) {
				let r = e.splice(-1), i = 0;
				for (let { w: t, h: n, b: a } of r) {
					i += t * n;
					for (let t = e.length; t--;) {
						let n = e[t].b;
						n.left < a.right && n.right > a.left && n.top < a.bottom && n.bottom > a.top && r.push(...e.splice(t, 1));
					}
				}
				i <= n || (n = i, t = r.flatMap(({ w: e, h: t }) => [e + e % 2, t + t % 2]));
			}
			return t;
		}, nr = (n, r) => {
			let i = n + n % 2, a = r + r % 2;
			if (gn.push(i, a), hn.x + i > e.width && (hn.y += hn.row, hn.x = hn.row = 0), i > e.width || hn.y + a > e.height) {
				if (W.length && (Cn(), ++_n > 1 && !ae)) {
					let { w: e, h: t } = er(gn, 2);
					En(e, t);
				}
				hn.x = hn.y = hn.row = 0, En(i, a);
			}
			W.length || t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR]);
			let o = {
				x: hn.x,
				y: hn.y
			};
			return hn.x += i, hn.row = Math.max(hn.row, a), o;
		}, rr = (e) => {
			Cn(), _n && e && (yn = er(gn)), bn && !e && (xn = !0), bn = !1, vn = _n ? vn + 1 : 0, yn && vn >= mn.patience && (En(yn.w, yn.h), yn = null), _n = gn.length = 0;
		}, ir = 0, ar = () => {
			if (ir = 0, cr || ro) return;
			let n = 2, r = 2, i = /* @__PURE__ */ new Set();
			for (let { canvas: e } of pn) n = Math.max(n, e.width), r = Math.max(r, e.height), i.add(`${e.width}x${e.height}`);
			if (xn && pn.size) {
				let t = er(tr(), 1, n, mn.fit), i = Tn(Math.max(r, t.h), mn.fit);
				(!(t.w <= e.width && i <= e.height) || t.w * i < e.width * e.height * (1 - mn.spare)) && wn(t.w, i);
			} else yn && En(yn.w, yn.h);
			yn = null, xn = bn = !1, (!pn.size || e.width * e.height > mn.most && Tn(n) * Tn(r) <= mn.most) && wn(Tn(n), Tn(r));
			for (let [e, t] of p) if (!i.has(t.of)) {
				for (let e of [t.back, t.front]) e && (e.canvas.width = e.canvas.height = 0);
				p.delete(e);
			}
			for (let [e, n] of b) fn.get(e)?.clear && (t.deleteTexture(n.back.tex), t.deleteTexture(n.front.tex), b.delete(e));
			for (let e of ma.keys()) ya(e);
			for (let e of C.values()) if (!e.since) for (let n of [e.was, e.next]) t.deleteTexture(n.tex), n.tex = null, n.w = n.h = 0;
			if (!pn.size) {
				for (let e of [
					c.clear,
					c.face,
					x
				]) e.canvas.width = e.canvas.height = 1;
				T.width = T.height = 1, k.tex && t.deleteTexture(k.tex), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, se.front), k.tex = null, k.w = k.h = 0;
			}
		}, or = () => {
			ir ||= window.setTimeout(ar, mn.rest);
		}, sr = window.matchMedia("(prefers-reduced-motion: reduce)"), cr = !1, G = document.createElement("canvas");
		G.width = G.height = 1;
		let lr = G.getContext("2d", { willReadFrequently: !0 }), ur = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, hr = /* @__PURE__ */ new Map(), gr = (e) => {
			if (!lr) return [
				1,
				1,
				1,
				1
			];
			let t = ur.test(e) && !/currentcolor/i.test(e), n = t ? hr.get(e) : void 0;
			if (n) return [
				n[0],
				n[1],
				n[2],
				n[3]
			];
			let r = document.createElement("span");
			r.style.color = e, document.body.appendChild(r);
			let i = getComputedStyle(r).color;
			r.remove(), lr.clearRect(0, 0, 1, 1), lr.fillStyle = i, lr.fillRect(0, 0, 1, 1);
			let [a, o, s, c] = lr.getImageData(0, 0, 1, 1).data;
			return t && (hr.size > 400 && hr.clear(), hr.set(e, [
				a / 255,
				o / 255,
				s / 255,
				c / 255
			])), [
				a / 255,
				o / 255,
				s / 255,
				c / 255
			];
		}, q = {
			x: 0,
			y: 0,
			active: !1,
			moved: !1,
			slid: !1,
			mix: 0
		}, Sr = {
			x: 0,
			y: 0,
			over: null,
			id: -1
		}, Cr = /* @__PURE__ */ new Map(), wr = !1, ni = (e) => e.canvas.parentElement, ri = (e) => !!e.blob && Math.abs(Sr.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(Sr.y - (e.sy + e.blob.y)) <= e.blob.hy, ii = (e, t) => {
			if ((Math.abs(Sr.x - t.sx) > t.hx || Math.abs(Sr.y - t.sy) > t.hy) && !ri(t)) return !1;
			if (t.free) return !0;
			let n = ni(e);
			return !!n && Sr.over instanceof Node && n.contains(Sr.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
		}, ai = (e) => {
			let t = ni(e);
			for (let [n, r] of Cr) {
				let i = ni(n);
				if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && ii(n, r)) return !1;
			}
			return !0;
		}, oi = (e) => {
			let t = Cr.get(e);
			return !t || e.follows || t.free || t.lent || t.press || t.key || q.mix > 0 || C.get(e)?.due ? !1 : !(Sr.over instanceof Node && ni(e)?.contains(Sr.over));
		}, si = (e, t, n) => {
			let r = Cr.get(e);
			if (!r) return !1;
			let i = r.press || r.key, a = +!!i;
			if (n) {
				let e = r.glow.x !== a;
				return r.glow.x = a, r.glow.v = 0, e;
			}
			return dr(r.glow, a, i ? {
				omega: 2 * Math.PI / .24,
				zeta: K(.8, .05, 1)
			} : {
				omega: 2 * Math.PI / .42,
				zeta: 1
			}, t);
		}, ci = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", li = /* @__PURE__ */ new Map(), ui = (e, t = !1) => {
			if (t) return {
				...ui(e),
				...mr
			};
			if (e <= 0) return fr;
			if (e >= 1) return pr;
			let n = { ...fr };
			for (let t of Object.keys(n)) n[t] = br(fr[t], pr[t], e);
			return n;
		}, di = (e, t, n, r, i, a = !1, o = !1) => {
			let s = ni(e);
			if (!s) return null;
			let c = li.get(e);
			c || li.set(e, c = {
				glow: {
					x: 0,
					v: 0
				},
				spread: {
					x: 0,
					v: 0
				},
				x: 0,
				y: 0,
				hold: 0,
				level: 0,
				small: 0,
				height: 0,
				by: -1,
				key: !1,
				choice: !1,
				halo: !1,
				brief: !1
			});
			let l = s.getBoundingClientRect();
			c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : K(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : K(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - xr(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
			let u = ui(c.small, c.brief), d = e.button === !0 ? 1 : e.flash ?? 1;
			return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : d), u.stack * d), c.hold = u.hold, J(), c;
		}, fi = (e, t, n) => {
			let r = li.get(e);
			if (!r) return !1;
			if (n) {
				let e = r.glow.x !== 0;
				return r.glow.x = r.glow.v = r.spread.x = r.spread.v = r.hold = 0, e;
			}
			let i = r.by !== -1 || r.key || r.hold > 0, a = r.hold > 0;
			r.hold = Math.max(0, r.hold - t);
			let o = ui(r.small, r.brief), s = dr(r.glow, i ? r.level : 0, {
				omega: i ? o.riseSpeed : o.fadeSpeed,
				zeta: 1
			}, t), c = dr(r.spread, i || r.glow.x > .004 ? 1 : 0, {
				omega: o.spreadSpeed,
				zeta: 1
			}, t);
			return a || s || c && r.glow.x > .004;
		}, pi = (e) => {
			let t = li.get(e);
			if (!t || t.glow.x <= .004) return;
			let n = ui(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = K(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
			return {
				x: t.x / r,
				y: t.y / r,
				r: t.height * a,
				amount: Math.max(0, t.glow.x) * n.amount,
				blob: 1,
				halo: t.halo ? {
					around: "body",
					amount: n.halo
				} : void 0
			};
		}, mi = /* @__PURE__ */ new Map(), hi = (e) => {
			let t = mi.get(e);
			return t || mi.set(e, t = {
				x: {
					x: 0,
					v: 0
				},
				y: {
					x: 0,
					v: 0
				},
				by: null,
				driftX: 0,
				driftY: 0,
				own: null,
				moved: "",
				scaled: ""
			}), t;
		}, gi = (e, t) => {
			let n = e.getBoundingClientRect();
			return {
				x: n.left + n.width / 2 - t.x.x,
				y: n.top + n.height / 2 - t.y.x
			};
		}, _i = (e, t) => {
			t.by = null, e.held = !1;
		}, vi = (e, t, n) => {
			let r = mi.get(e);
			if (!r && e.grow === void 0) return !1;
			let i = ni(e);
			if (!i) return !1;
			let a = r ?? hi(e);
			a.by && e.pull !== !0 && _i(e, a);
			let o = 1, s = 1, c = !1;
			if (n) a.x.x = a.x.v = a.y.x = a.y.v = a.driftX = a.driftY = 0;
			else if (a.by || a.x.x !== 0 || a.y.x !== 0 || a.x.v !== 0 || a.y.v !== 0 || a.driftX !== 0 || a.driftY !== 0) {
				let e = Math.max(i.offsetWidth, 1), n = Math.max(i.offsetHeight, 1), r = Math.max(e, n), l = r <= 72, u = 0, d = 0, f = a.by;
				if (f) {
					let o = gi(i, a), s = l ? f.nowX - f.x - (o.x - f.cx) : f.nowX - K(f.nowX, o.x - e / 2, o.x + e / 2), c = l ? f.nowY - f.y - (o.y - f.cy) : f.nowY - K(f.nowY, o.y - n / 2, o.y + n / 2), p = l ? 4 + .15 * r : Math.min(10, 3 + .04 * r);
					u = yr(s, p, .55), d = yr(c, p, .55), t > 0 && (a.driftX += ((o.x - f.lastX) / t - a.driftX) * Math.min(1, t * 12), a.driftY += ((o.y - f.lastY) / t - a.driftY) * Math.min(1, t * 12)), f.lastX = o.x, f.lastY = o.y;
				} else a.driftX = Math.abs(a.driftX) < 1 ? 0 : a.driftX * Math.exp(-t * 10), a.driftY = Math.abs(a.driftY) < 1 ? 0 : a.driftY * Math.exp(-t * 10);
				let p = f ? {
					omega: 2 * Math.PI / (.18 + 5e-4 * f.size),
					zeta: 1
				} : {
					omega: 2 * Math.PI / .5,
					zeta: 1 - .42
				}, m = dr(a.x, u, p, t), h = dr(a.y, d, p, t), g = l ? .2 : .12, _ = (e, t, n) => Math.min(g, .5 * Math.abs(e.x) / t + 7e-5 * Math.abs(e.v) + 5e-5 * Math.abs(n)), v = _(a.x, e, a.driftX), y = _(a.y, n, a.driftY);
				o = (1 + v) / Math.sqrt(1 + y), s = (1 + y) / Math.sqrt(1 + v), c = !!f || m || h || a.driftX !== 0 || a.driftY !== 0;
			}
			let l = Math.abs(a.x.x) > .01 || Math.abs(a.y.x) > .01, u = `${a.x.x.toFixed(3)}px`, d = `${a.y.x.toFixed(3)}px`, f = l ? a.own ? `calc(${a.own[0]} + ${u}) calc(${a.own[1] ?? "0px"} + ${d})` : `${u} ${d}` : "", p = e.grow ?? 1, m = Math.abs(o - 1) < 1e-4 && Math.abs(s - 1) < 1e-4, h = m ? p === 1 ? "" : p.toFixed(4) : `${(p * o).toFixed(5)} ${(p * s).toFixed(5)}`;
			(f !== a.moved || h !== a.scaled) && (c = !0), f !== a.moved && (i.style.translate = a.moved = f), h !== a.scaled && (i.style.scale = a.scaled = h);
			let g = e.pulled ??= {
				x: 0,
				y: 0,
				sx: 1,
				sy: 1
			};
			return g.x = l ? a.x.x : 0, g.y = l ? a.y.x : 0, g.sx = m ? 1 : o, g.sy = m ? 1 : s, c;
		}, yi = (e) => {
			let t = q.x - e.screenX, n = q.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight || e.face?.follow ? q.mix : 0;
			return {
				aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
				mix: i
			};
		}, bi = (e, t) => {
			let n = t.pointerLight === !1 ? 0 : K(e.glow.x);
			if (n <= 0) return null;
			let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = K(1.8 * (e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy)), 36, 180);
			return [
				e.x,
				e.y,
				i,
				n * K(br(.16, .3, xr(.25, .6, r)))
			];
		}, xi = Array.from({ length: 4 }, (e, t) => [
			"uNear",
			"uNearShape",
			"uNearTint",
			"uNearLine",
			"uNearLook",
			"uNearShade",
			"uNearMirror",
			"uNearGlow",
			"uNearLight"
		].map((e) => `${e}[${t}]`)), Si = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), Ci = xi[0].length * 4 + 2, wi = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * K((1 - (e.face?.kitLight ?? e.refraction.frost)) / .4) : 0, Ti = (e) => {
			let t = e.reflection ? K(e.reflection.height * .55, 24, 96) : 0;
			return {
				deep: .58 * Math.max(1, Math.min(e.hx, e.hy, t || 1e400)),
				reach: wi(e) > 0 && e.reflection ? t : 0,
				soft: +t
			};
		}, Ei = /* @__PURE__ */ new Set(), ea = /* @__PURE__ */ new Map(), ta = /* @__PURE__ */ new Set(), na = !1, ra = (e, t) => {
			let n = ni(e);
			if (!n || !t || t.width < 2 || t.height < 2) return null;
			let r = t.scale && t.scale > 0 ? t.scale : 1, i = Math.max(0, Math.min(t.radius, t.hx - .5, t.hy - .5)), a = t.refraction ? (t.band ?? 0) * t.unit : 0;
			return {
				v: e,
				m: t,
				host: n,
				g: r,
				sx: t.screenX,
				sy: t.screenY,
				x: t.screenX + t.bodyX * r,
				y: t.screenY,
				hx: Math.max(t.hx, .5 * t.unit) * r,
				hy: Math.max(t.hy, .5 * t.unit) * r,
				r: i * r,
				fr: Math.min(Math.max(i, a), Math.max(0, Math.min(t.hx, t.hy) - .5)) * r,
				rest: 120 * t.unit * r,
				du: t.unit * r
			};
		}, ia = (e) => e.dialog === void 0 ? e.dialog = e.host.closest("dialog, [role=\"dialog\"], [role=\"alertdialog\"]") : e.dialog, aa = (e) => Number.parseInt(getComputedStyle(e).zIndex) || 0, oa = (e, t, n, r, i) => {
			let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
			i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? K(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? K(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, yi(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
			let u = Ti(o), d = wi(e.m);
			i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? wi(o) / d : 0);
			let f = o.glow ?? pi(t.v);
			f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
			let p = Cr.get(t.v), m = p ? bi(p, o) : null;
			m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0);
			let [h, g] = [aa(e.host), aa(t.host)];
			i.push((h === g ? e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING : g > h) ? 1 : 0, r);
		}, sa = (e) => {
			let n = [], r = /* @__PURE__ */ new Set();
			for (let t of pn) {
				if (t.button !== !0 || !t.visible) continue;
				r.add(t);
				let i = e.get(t);
				i === void 0 && e.set(t, i = t.lens(!1));
				let a = ra(t, i);
				a && n.push(a);
			}
			ta = r;
			let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			for (let e of n) {
				let r = [];
				for (let t of n) {
					if (t === e) continue;
					let n = _r(Math.min(e.rest, t.rest));
					if (n <= 0) continue;
					let i = Math.max(Math.abs(t.x - e.x) - e.hx - t.hx, Math.abs(t.y - e.y) - e.hy - t.hy);
					if (i >= Math.max(n, 28) || ia(e) !== ia(t) || e.host.contains(t.host) || t.host.contains(e.host)) continue;
					if (i < 28) {
						let t = Ce(e.m, !0, !1);
						Ei.has(t) || (Ei.add(t), bt(t));
					}
					let a = n * (1 - xr(.5, 1, i / n));
					a > .05 && r.push({
						b: t,
						gap: i,
						k: a,
						join: (1 - xr(n / 4, n / 2, i)) * K(.07)
					});
				}
				r.sort((e, t) => e.gap - t.gap);
				let s = r.length ? z.get(e.v) : void 0;
				s && (s.need = Ce(e.m, !0, Se(e.m, Math.min(window.devicePixelRatio || 1, 2)) > 0), !nn(s.need) && _e(s.need) && t.flush());
				let c = [], l = [];
				for (let { b: t, k: n, join: i } of r.slice(0, 4)) oa(e, t, n, i, c), l.push(t.host);
				let u = ea.get(e.v);
				((u?.length ?? 0) !== c.length || c.some((e, t) => e !== u[t])) && i.add(e.v), c.length ? (ea.set(e.v, c), o.add(e.v)) : ea.delete(e.v);
				let d = e.v.near ?? [];
				(d.length !== l.length || l.some((e) => !d.includes(e))) && (e.v.near = l.length ? l : void 0, a.add(e.v));
			}
			for (let e of [...ea.keys()]) o.has(e) || (ea.delete(e), i.add(e));
			return {
				changed: i,
				regrouped: a
			};
		}, ca = {
			grain: 32,
			most: .85
		}, la = (e, t, n, r, i, a) => {
			let o = t.refraction;
			if (!o?.part || a || o.tab || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && ea.get(e)?.length) return null;
			let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), l = Math.max(t.hx, s / 2) + 2, u = Math.max(t.hy, s / 2) + 2, d = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, f = Math.log2(Math.max(s * n / 2.27, .001)), p = Math.max(o.blurCenter, o.blurEdge) + f;
			if (t.face) {
				let e = Math.max(0, t.face.frost ?? 0);
				d = Math.max(d, Math.max(16, Math.min(l, u) / 2) + 2.5 * e), p = Math.max(p, Math.log2(Math.max(e * .8 * n, 1)) - .5, Math.max(f, 0) + 1.4);
			}
			let m = 2 ** (Math.ceil(Math.max(p, 0)) + 2) + 4, h = (e, t, r) => {
				let i = Math.max(0, Math.floor(K(e * n, 0, r) - m)), a = Math.min(r, Math.ceil(K(t * n, 0, r) + m)), o = Math.min(r, Math.ceil((a - i) / ca.grain) * ca.grain);
				return [Math.max(0, Math.min(i, r - o)), o];
			}, [g, _] = h(t.cx + Math.min(0, c * (t.bodyX - l)) - d, t.cx + Math.max(0, c * (t.bodyX + l)) + d, r), [v, y] = h(t.cy - c * u - d, t.cy + c * u + d, i);
			return _ * y < ca.most * r * i ? {
				x: g,
				y: v,
				w: _,
				h: y
			} : null;
		}, ua = {
			pad: 3,
			most: .85
		}, da = (e, t, n, r, i, a) => {
			if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
			let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
			if (e.face) {
				let t = (2.6 * e.face.shadow.sigma + e.face.shadow.y + 3) / o;
				l = s + t, u = c + t, d = c + t;
			}
			if ((!e.face || (e.face.share ?? 1) < 1) && e.shadow * e.strength > 0) {
				let t = e.shadowSoftness, n = e.shadowOffset;
				if (!(t > 0) || !Number.isFinite(n)) return null;
				l = Math.max(l, s + 1.5 * t), u = Math.max(u, c + Math.max(0, t - n, 1.5 * t - 1.6 * n)), d = Math.max(d, c + Math.max(0, t + n, 1.5 * t + 1.6 * n));
			}
			let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - ua.pad), g = Math.min(n, Math.ceil((p + l) * f) + ua.pad), _ = Math.max(0, Math.floor((m - u) * f) - ua.pad), v = Math.min(r, Math.ceil((m + d) * f) + ua.pad);
			return g > h && v > _ && (g - h) * (v - _) < ua.most * n * r ? {
				x: h,
				y: _,
				w: g - h,
				h: v - _
			} : null;
		}, fa = (e, t, n) => {
			let r = (e, t, r) => K(Math.round(e * n), t, t + r);
			return e.map((e) => {
				let n = r(e.x, t.x, t.w), i = r(e.y, t.y, t.h);
				return {
					x: n,
					y: i,
					w: r(e.x + e.w, t.x, t.w) - n,
					h: r(e.y + e.h, t.y, t.h) - i
				};
			}).filter((e) => e.w > 0 && e.h > 0);
		}, pa = {
			after: 3,
			most: 25e5
		}, ma = /* @__PURE__ */ new Map(), ha = t.createFramebuffer(), ga = /* @__PURE__ */ new Set([
			"uFaceAim",
			"uLightDir",
			"uLightMix",
			"uGlow",
			"uGlowHalo",
			"uGlowBlob",
			"uLight",
			"uAroundBox",
			"uAroundScale",
			"uReach",
			...xi.flatMap((e) => e.filter((e) => /Glow|Light/.test(e)))
		]), _a = /* @__PURE__ */ new Set([...xi.flatMap((e) => e.filter((e) => /Look/.test(e)))]), va = (e) => {
			if (e.length !== ln.length) return !1;
			for (let t = 0; t < H.length; t++) {
				let n = t * 4;
				if ((e[n] !== ln[n] || e[n + 1] !== ln[n + 1] || e[n + 2] !== ln[n + 2] || e[n + 3] !== ln[n + 3] && !_a.has(H[t])) && !ga.has(H[t])) return !1;
			}
			return !0;
		}, ya = (e) => {
			let n = ma.get(e);
			n && (t.bindFramebuffer(t.FRAMEBUFFER, ha), t.framebufferTextureLayer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, null, 0, 0), t.bindFramebuffer(t.FRAMEBUFFER, null), t.activeTexture(t.TEXTURE6), t.bindTexture(t.TEXTURE_2D_ARRAY, ce), t.deleteTexture(n.tex), ma.delete(e));
		}, ba = (e, n, r, i, a, o) => {
			let s = o > 0 || !!n.blob || (n.droplet?.r ?? 0) > 0 || !!n.droplets?.length, c = Math.max(n.hx, n.unit / 2), l = Math.max(n.hy, n.unit / 2), u = (e) => Math.max(0, 2 * Math.floor(e / 2) - 2), d = s ? 0 : u((n.cx + n.bodyX - c) * r), f = s ? 0 : u(a - (n.cy + l) * r), p = (s ? i : Math.min(i, Math.ceil((n.cx + n.bodyX + c) * r) + 2)) - d, m = (s ? a : Math.min(a, Math.ceil(a - (n.cy - l) * r) + 2)) - f;
			if (!(p > 0 && m > 0)) return;
			let h = ma.get(e);
			if (h && (h.w !== p || h.h !== m)) ya(e);
			else if (h) return h.x = d, h.y = f, h;
			let g = p * m;
			for (let e of ma.values()) g += e.w * e.h;
			if (!(g > pa.most)) return h = {
				tex: t.createTexture(),
				x: d,
				y: f,
				w: p,
				h: m,
				colours: 0
			}, t.activeTexture(t.TEXTURE6), t.bindTexture(t.TEXTURE_2D_ARRAY, h.tex), t.texParameteri(t.TEXTURE_2D_ARRAY, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D_ARRAY, t.TEXTURE_MAG_FILTER, t.NEAREST), t.texStorage3D(t.TEXTURE_2D_ARRAY, 1, t.RGBA8, p, m, 3), ma.set(e, h), h;
		}, xa = (e, n, r, i, a = !1, o = !1) => {
			if (cr) return;
			e.canvas.settle && Cn();
			let s = i === void 0 ? e.lens(n) : i, l = fn.get(e);
			if (l || fn.set(e, l = {
				sent: [],
				box: "",
				still: 0
			}), !s || s.width < 2 || s.height < 2) {
				l.clear || (Sn(e), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height)), l.clear = !0, l.sent.length = 0;
				return;
			}
			if (!e.parts && !Et && mt()) return Et = e.dirty = !0, J();
			let d = Math.min(window.devicePixelRatio || 1, 2);
			if (wt.has(e) && V(e, Ce(s, e.button === !0 && !!ea.get(e)?.length, Se(s, d) > 0))) return;
			let p = `${s.left}|${s.top}|${s.width}|${s.height}`;
			if (p !== l.box) {
				l.box = p;
				let t = e.canvas.style;
				t.left = `${s.left}px`, t.top = `${s.top}px`, t.width = `${s.width}px`, t.height = `${s.height}px`;
			}
			let m = Math.max(2, Math.round(s.width * d)), h = Math.max(2, Math.round(s.height * d));
			(e.canvas.width !== m || e.canvas.height !== h) && (Sn(e), e.canvas.width = m, e.canvas.height = h, l.sent.length = 0);
			let _ = s.unit, T = s.refraction, E = !0, D, re, oe = !1, ue = !!T && T.front !== !1 && T.paint.length > 1, A = v(s, d), fe = T?.part ? la(e, s, d, m, h, A) : null;
			if (T) {
				(D = b.get(e)) || b.set(e, D = {
					back: {
						tex: null,
						w: 0,
						h: 0
					},
					front: {
						tex: null,
						w: 0,
						h: 0
					},
					w: 0,
					h: 0,
					skip: 0,
					at: 0,
					held: null,
					levels: !1,
					near: -1e400
				});
				let t = performance.now(), n = D.w === m && D.h === h && D.skip === A, i = ((e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h)(D.held, fe);
				q.active && Math.abs(q.x - s.screenX) <= s.width / 2 + le.reach && Math.abs(q.y - s.screenY) <= s.height / 2 + le.reach && (D.near = t);
				let c = o && t - D.near > le.after;
				if (!(E = !r && n && i && (a || c || t - D.at < 120))) {
					let e = A ? Math.max(2, Math.ceil(m / 2 ** A)) : m, r = A ? Math.max(2, Math.ceil(h / 2 ** A)) : h, a = g(e, r, ue ? m : 0, ue ? h : 0, `${m}x${h}`);
					a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), a.back.ctx.clearRect(0, 0, e, r), A ? a.back.ctx.setTransform(e / s.width, 0, 0, r / s.height, 0, 0) : a.back.ctx.setTransform(d, 0, 0, d, 0, 0), ue && a.front && (a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), a.front.ctx.clearRect(0, 0, m, h), a.front.ctx.setTransform(d, 0, 0, d, 0, 0));
					let o = n && i && (!ue || !!D.front.tex && D.front.w === m && D.front.h === h), c = T.paint(a.back.ctx, (a.front ?? f).ctx, o);
					E = (c === !1 || c === "same") && n && i, c === "same" && (D.at = t), E || (re = a, oe = ue && !(o && c === "back"), D.w = m, D.h = h, D.skip = A, D.at = t);
				}
			}
			ln.length = H.length = un.length = 0;
			let pe = T ? K((1 - (s.face?.kitLight ?? T.frost)) / .4) : 0, me = s.strength * Math.max(0, s.tune?.mirror ?? 1) * pe, he = !!s.face && s.face.kitLight === void 0, ge = he || me > .001 ? s.reflection : void 0;
			if (n && s.reflection && !ge) {
				let t = C.get(e);
				t && (t.due = !0);
			}
			let j, M = !1, N, _e = -1;
			if (ge) {
				let t = C.get(e);
				t || (ne(), C.set(e, t = {
					pic: {
						tex: null,
						w: 0,
						h: 0
					},
					was: {
						tex: null,
						w: 0,
						h: 0
					},
					next: {
						tex: null,
						w: 0,
						h: 0
					},
					since: 0,
					over: 0,
					even: !1,
					dx: 0,
					dy: 0,
					glance: null,
					w: 0,
					h: 0,
					at: 0,
					left: 0,
					top: 0,
					reach: 0,
					due: !0,
					timer: 0,
					busy: !1
				})), N = t;
				let i = t, a = K(ge.height * .55, he ? 84 : 24, Math.max(24, 96, he ? 84 : 0)), o = Math.max(2, Math.ceil((s.width + 2 * a) * .5)), c = Math.max(2, Math.ceil((s.height + 2 * a) * .5)), l = performance.now();
				if ((n || ge.live && r || t.w !== o || t.h !== c || t.reach !== a) && (t.due = !0), !(t.due && t.w && e.around === "moving" && !ge.live)) {
					if (t.due && t.w && ae && !ge.live && l - t.at < 2e3) t.busy = !0;
					else if (t.due && t.w && l - t.at < 400) t.timer || (t.timer = window.setTimeout(() => {
						i.timer = 0, C.get(e) === i && (e.repaint = !0, J());
					}, 400 - (l - t.at)));
					else if (t.due) {
						t.due = !1, (x.canvas.width !== o || x.canvas.height !== c) && (x.canvas.width = o, x.canvas.height = c);
						let e = x.ctx;
						e.setTransform(1, 0, 0, 1, 0, 0), e.clearRect(0, 0, o, c), e.setTransform(.5, 0, 0, .5, a * .5, a * .5), ge.paint(e, a), j = t, t.since && l - t.since >= t.over && O(t);
						let n = Math.max(0, ge.live ? 400 : 600), r = t.pic.tex !== null && t.w === o && t.h === c && t.reach === a, i = n > 0 ? ee(x.canvas) : null;
						r && i && t.glance && te(i, t.glance) && ne() ? (M = !0, t.since = l, t.over = n, t.even = !!ge.live, t.dx = (s.left - t.left) * .5 / o, t.dy = -(s.top - t.top) * .5 / c) : r || (t.since = 0), t.glance = i, t.w = o, t.h = c, t.at = l, t.left = s.left, t.top = s.top, t.reach = a, S.push(t), E = !1;
					}
				}
				if (t.since) {
					E = !1;
					let n = (l - t.since) / t.over;
					_e = n >= 1 ? 1 : t.even ? n : .5 - .5 * Math.cos(Math.PI * n), n < 1 && w.add(e);
				}
				U("uAroundBox", (t.left - s.left - t.reach) / _, (t.top - s.top - t.reach) / _, t.w / .5 / _, t.h / .5 / _), U("uAroundScale", .5 * _), U("uReach", a / _);
			} else U("uAroundBox", 0, 0, 1, 1), U("uAroundScale", 1), U("uReach", 0);
			U("uTextured", +!!T), U("uRefract", T?.refract ?? 0), U("uMag", T?.magnify ?? 0), U("uDisp", T?.dispersion ?? 0), U("uBlurCenter", T?.blurCenter ?? 0), U("uBlurEdge", T?.blurEdge ?? 0), U("uBlurShift", Math.log2(Math.max(_ * d / 2.27, .001))), U("uFrost", T?.frost ?? 0), U("uBackSkip", A), U("uFrostBlur", Math.max(0, T?.blur ?? 0) / _), U("uFrostMix", K(T?.blurMix ?? 1));
			let ve = Math.max(0, T?.radial ?? 0);
			U("uRadial", ve && ve * window.innerWidth / _, ve && ve * window.innerHeight / _);
			let ye = T?.bezel && T.bezel.depth > 0 ? T.bezel : void 0;
			U("uBezel", ye ? ye.depth / _ : 0, ye ? ye.bend / _ : 0, ye ? K(ye.zoom ?? 1, .25, 8) : 1, ye ? Math.max(0, ye.split ?? 0) : 0), U("uBezelShine", ye ? K(ye.shine ?? 0) : 0);
			let P = s.face;
			if (P || T?.tab || s.frame) {
				let e = s.frame;
				U("uFrame", e?.shine ?? 0, e?.sheen ?? 0, e?.hairline ?? 0, e?.hairlineCap ?? 0), U("uFrameOn", K(e?.body ?? 0), +!!e), U("uTab", T?.tab?.lift ?? 0, T?.tab?.size ?? 0, T?.tab?.zoom ?? 1, +!!T?.tab?.dark), U("uFace", P?.lift ?? 0, P?.gain ?? 0, P?.curve ?? 0, P?.saturation ?? 0), U("uFaceBend", P?.bezel ?? 0, P?.pull ?? 0, K(P?.dim ?? 0), P?.gamma ?? 1), U("uFaceLight", P?.shine ?? 0, P?.sheen ?? 0, P?.hairline ?? 0, P?.hairlineCap ?? 0), U("uFaceMore", K(P?.share ?? 1), Math.max(0, P?.frost ?? T?.blur ?? 0) / _, Math.max(1, P?.spread ?? 3) / _);
				let t = P?.tint;
				U("uFaceTint", t?.color[0] ?? 0, t?.color[1] ?? 0, t?.color[2] ?? 0, K(t?.alpha ?? 0)), U("uFaceMade", P?.split ?? 0, P?.squircle ? 1 : K(e?.body ?? 0)), U("uFaceAim", P?.kitLight === void 0 ? (P?.follow ?? 0) * yi(s).mix : -1), U("uFaceCast", P?.shadow.y ?? 0, P?.shadow.sigma ?? 1, P?.shadow.alpha ?? 0, T?.tab?.px ?? 1);
			}
			U("uCssPx", 1 / _), U("uSize", m, h), U("uRoom", Math.max(0, s.room?.x ?? 0) * d, Math.max(0, s.room?.top ?? 0) * d), U("uUnit", _ * d), U("uDevicePx", 1 / (_ * d)), U("uCenter", s.cx / _, s.cy / _), U("uHalf", Math.max(s.hx / _, .5), Math.max(s.hy / _, .5));
			let F = Math.max(0, Math.min(s.radius, s.hx - .5, s.hy - .5) / _);
			U("uRadius", F);
			let I = T ? ye ? ye.depth / _ : s.band ?? 0 : 0;
			U("uBand", I);
			let we = (e) => Math.min(Math.max(e, I), Math.max(0, (Math.min(s.hx, s.hy) - .5) / _));
			U("uFieldRadius", we(F));
			let [Te, Ee, et, tt] = s.corners ? s.corners.map((e) => Math.max(0, Math.min(e, s.hx - .5, s.hy - .5) / _)) : [
				F,
				F,
				F,
				F
			];
			U("uCorners", Te, Ee, et, tt), U("uFieldCorners", we(Te), we(Ee), we(et), we(tt)), U("uBodyX", s.bodyX / _), U("uDrop", (s.droplet?.x ?? 0) / _, (s.droplet?.r ?? 0) / _, (s.droplet?.k ?? 0) / _);
			let nt = s.droplets, rt = nt ? Math.min(Tr.length, nt.length) : 0;
			U("uDropCount", rt);
			for (let e = 0; e < rt; e++) U(Tr[e], nt[e].x / _, nt[e].y / _, nt[e].r / _, nt[e].k / _);
			let it = s.blob;
			U("uBlob", (it?.x ?? 0) / _, (it?.y ?? 0) / _, (it?.hx ?? 0) / _, (it?.hy ?? 0) / _), U("uBlobShape", (it?.r ?? 0) / _, (it?.k ?? 0) / _), U("uBlobNeck", (it?.neck?.x ?? 0) / _, (it?.neck?.w ?? 0) / _), U("uBlobFade", it?.fade?.amount ?? 0, it?.fade?.reach ?? .5);
			let at = it?.material;
			U("uBlobMat", K(at?.frost ?? 0), Math.max(0, at?.blur ?? 0) / _, Math.max(.05, at?.bendCurve ?? 1.6), .35 * Math.max(.05, at?.bendDepth ?? 1)), U("uBlobLine", Math.max(0, at?.borderWidth ?? 0) / _, K(at?.borderAlpha ?? 0), +!!at, K(at?.borderShade ?? 1));
			let ot = at?.color ?? s.color;
			U("uBlobLook", ot[0], ot[1], ot[2], Math.max(0, at?.saturation ?? s.tune?.saturation ?? 1)), U("uBevel", Math.max(s.bevel, 2));
			let st = s.tune ?? {};
			U("uRim", .55 * s.strength * (st.rim ?? 1)), U("uCaustic", .08 * s.strength * (st.caustic ?? 1)), U("uInner", .1 * s.strength * (st.inner ?? 1)), U("uTopRefl", .3 * s.strength * (st.reflection ?? 1)), U("uTopBase", .02 * s.strength * (st.reflection ?? 1)), U("uRimWidth", Math.max(.05, st.rimWidth ?? 1)), U("uFresnel", .02 * (st.fresnel ?? 1));
			let ct = s.reflection ? K(s.reflection.height * .55, 24, 96) : 0, lt = .58 * Math.max(1, Math.min(s.hx, s.hy, ct || 1e400)) / _;
			U("uMirror", K(1) * me, .7 * me, lt, K(.65)), U("uSoft", +ct / _), U("uSeen", .25, .35, .4, 1.8), U("uBounce", .6, K(1) * pe), U("uFall", 1), U("uUnder", .08, .24), U("uBendCurve", Math.max(.05, st.bendCurve ?? 1.6)), U("uEdgeBand", .35 * Math.max(.05, st.bendDepth ?? 1)), U("uSaturation", Math.max(0, st.saturation ?? 1)), U("uFrostEdge", Math.max(.05, st.frostEdge ?? 1)), U("uShadow", s.shadow * s.strength), U("uShadowSoft", s.shadowSoftness), U("uShadowOffset", s.shadowOffset), U("uShadowFlush", +!!s.shadowFlush), U("uSurface", ...s.surface), U("uColor", ...s.color), U("uEdgeClear", s.edgeClear), U("uBorder", ...s.border ?? s.color);
			let ut = s.outline && s.outline.alpha > 0 ? Math.max(0, s.outline.width) : 0;
			U("uBorderWidth", s.border ? (Math.max(0, s.borderWidth ?? 1) + ut) / _ : 0), U("uOutline", ...s.outline?.color ?? s.color, ut ? K(s.outline.alpha) : 0), U("uOutlineWidth", ut / _), U("uBorderAlpha", K(s.borderAlpha ?? 1));
			let { aim: dt, mix: ft } = yi(s);
			U("uLightDir", Math.cos(dt), Math.sin(dt)), U("uLightMix", ft);
			let pt = s.glow ?? pi(e);
			U("uGlow", (pt?.x ?? 0) / _, (pt?.y ?? 0) / _, (pt?.r ?? 0) / _, Math.max(0, pt?.amount ?? 0)), U("uGlowHalo", pt?.halo ? pt.halo.around === "blob" && it ? 2 : 1 : 0, K(pt?.halo?.amount ?? 0)), U("uGlowBlob", K(pt?.blob ?? 1));
			let L = Cr.get(e), ht = s.lightOf && s.lightOf !== e ? Cr.get(s.lightOf) : void 0;
			if (L && (L.lent = !!ht), ht) L = {
				...ht,
				x: ht.x + ht.sx - ht.bodyX - s.screenX,
				y: ht.y + ht.sy - s.screenY
			};
			else if (s.pointerLight !== !1) {
				if (!L) {
					let t = ni(e);
					L = {
						glow: {
							x: 0,
							v: 0
						},
						x: 0,
						y: 0,
						press: !1,
						key: !1,
						free: !!t && getComputedStyle(t).pointerEvents === "none",
						sx: 0,
						sy: 0,
						hx: 0,
						hy: 0,
						bodyX: 0,
						blob: null,
						onBlob: !1,
						lent: !1
					}, Cr.set(e, L);
				}
				L.sx = s.screenX + s.bodyX, L.sy = s.screenY, L.hx = s.hx, L.hy = s.hy, L.bodyX = s.bodyX, L.blob = it ? {
					x: it.x,
					y: it.y,
					hx: it.hx,
					hy: it.hy
				} : null;
				let t = L.press || Sr.id !== -1 && ii(e, L) && ai(e);
				t !== L.press && (wr = !0, t && (L.x = Sr.x - s.screenX, L.y = Sr.y - s.screenY, L.onBlob = ri(L) && (Math.abs(Sr.x - L.sx) > L.hx || Math.abs(Sr.y - L.sy) > L.hy))), L.press = t;
			}
			let gt = L ? bi(L, s) : null;
			gt ? U("uLight", gt[0] / _, gt[1] / _, gt[2] / _, gt[3]) : U("uLight", 0, 0, 1, 0);
			let R = e.button === !0 ? ea.get(e) : void 0, _t = R ? Math.min(4, R.length / Ci) : 0;
			U("uNearCount", _t), _t && U("uNearFade", 1);
			for (let e = 0; e < _t; e++) {
				let t = xi[e];
				for (let n = 0; n < t.length; n++) {
					let r = e * Ci + n * 4;
					U(t[n], R[r], R[r + 1], R[r + 2], R[r + 3]);
				}
				U(Si[e], R[e * Ci + Ci - 2], R[e * Ci + Ci - 1]);
			}
			for (let e of s.shows ?? []) U("uShows", e.x, e.y, e.w, e.h);
			if (E && l.sent.length === ln.length && ln.every((e, t) => e === l.sent[t])) return;
			l.still = !re && s.face && s.face.bezel > 0 && (s.face.share ?? 1) >= 1 && !((T?.tab?.lift ?? 0) > 0) && va(l.sent) ? l.still + 1 : 0, l.sent = ln.slice(), l.clear = !1;
			let vt = nr(m, h);
			t.activeTexture(t.TEXTURE0);
			let yt = !!T && !y(s, d, _t);
			D && re ? D.held = u(D.back, re.back.canvas, !0, fe, yt, s.face ? c.face : c.clear) : t.bindTexture(t.TEXTURE_2D, D?.back.tex ?? se.back), D?.back.tex && (yt && !re && !D.levels && (t.generateMipmap(t.TEXTURE_2D), l.still = 0), yt || re) && (D.levels = yt), t.activeTexture(t.TEXTURE1), D && re?.front && oe ? u(D.front, re.front.canvas, !1) : t.bindTexture(t.TEXTURE_2D, ue && D?.front.tex || se.front), j && M ? ([j.pic, j.was] = [j.was, j.pic], t.activeTexture(t.TEXTURE5), u(j.next, x.canvas, !0)) : j && (t.activeTexture(j.since ? t.TEXTURE5 : t.TEXTURE2), u(j.since ? j.next : j.pic, x.canvas, !0)), N?.since && (_e >= 1 ? O(N) : ie(N, _e)), t.activeTexture(t.TEXTURE2), t.bindTexture(t.TEXTURE_2D, N?.pic.tex || se.back);
			let bt = Se(s, d), xt = bt ? Math.ceil(m / bt) + 1 : 0, St = bt ? Math.ceil(h / bt) + 1 : 0, Ct = bt > 0 && de(xt, St), z = be(Ce(s, _t > 0, Ct));
			if (!z) return bo(t.isContextLost() ? void 0 : null);
			xe(z), dn(z);
			let Tt = ma.get(e);
			Tt && !l.still && (Tt.colours = 0);
			let B = l.still >= pa.after && z.keptAt ? ba(e, s, d, m, h, _t) : void 0, en = B?.colours === 3;
			if (z.reads && !en && (t.uniform3f(z.keptAt, 0, 0, 0), z.reads = !1), Ct && !en) {
				let e = 1 / (bt * k.w), n = 1 / (bt * k.h);
				t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, se.front), t.bindFramebuffer(t.FRAMEBUFFER, k.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR_ATTACHMENT0]), t.viewport(0, 0, xt, St), t.uniform4f(z.frostPassAt, 1, bt, e, n), t.uniform2f(z.origin, 0, 0), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.bindTexture(t.TEXTURE_2D, k.tex), t.uniform4f(z.frostPassAt, 2, bt, e, n), z.frostPassHeld = 2;
			} else z.frostPassHeld &&= (t.uniform4f(z.frostPassAt, 0, 1, 0, 0), 0);
			B && !en && (t.activeTexture(t.TEXTURE6), t.bindTexture(t.TEXTURE_2D_ARRAY, ce), t.bindFramebuffer(t.FRAMEBUFFER, ha), t.framebufferTextureLayer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, B.tex, 0, B.colours++), t.viewport(-B.x, -B.y, m, h), t.uniform3f(z.keptAt, B.colours, B.x, B.y), t.uniform2f(z.origin, -B.x, -B.y), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), z.reads = !0), (en || z.reads) && (en && (t.activeTexture(t.TEXTURE6), t.bindTexture(t.TEXTURE_2D_ARRAY, B.tex)), t.uniform3f(z.keptAt, en ? 4 : 0, B?.x ?? 0, B?.y ?? 0), z.reads = en);
			let tn = da(s, d, m, h, _t, !!pt?.halo) ?? {
				x: 0,
				y: 0,
				w: m,
				h
			}, nn = s.shows ? fa(s.shows, tn, d) : [tn];
			t.uniform2f(z.origin, vt.x, vt.y), t.viewport(vt.x, vt.y, m, h), t.enable(t.SCISSOR_TEST);
			for (let e of nn) t.scissor(vt.x + e.x, vt.y + h - e.y - e.h, e.w, e.h), t.drawArrays(t.TRIANGLES, 0, 3);
			t.disable(t.SCISSOR_TEST), z.warm = !0, W.push({
				v: e,
				...vt,
				w: m,
				h,
				only: nn
			}), e.canvas.settle = Cn, e.drawn?.();
		}, Sa = /* @__PURE__ */ new WeakSet(), Ca = (...e) => {
			try {
				xa(...e);
			} catch (t) {
				Sa.has(e[0]) || console.error("[liquid-glass] a glass could not be drawn", t), Sa.add(e[0]);
				let n = [
					c.clear.canvas,
					c.face.canvas,
					x.canvas,
					T
				];
				for (let e of p.values()) for (let t of [e.back, e.front]) t && n.push(t.canvas);
				for (let e of n) e.width = e.height = 0;
				c.clear = a(), c.face = a(), x = a(), T = document.createElement("canvas"), E = T.getContext("2d", { willReadFrequently: !0 }), p.clear();
			}
		}, wa = /* @__PURE__ */ new Set(), Ta = (e) => {
			let t = !1;
			for (let n of [...wa]) n(e) ? t = !0 : wa.delete(n);
			return t;
		}, Ea = !1, eo = 0, to = (e) => {
			let t = eo ? Math.min((e - eo) / 1e3, 1 / 30) : 1 / 60;
			eo = e, (Ea = Ta(t)) ? requestAnimationFrame(to) : eo = 0;
		}, no = () => {
			!Ea && wa.size && (Ea = !0, requestAnimationFrame(to));
		}, ro = 0, io = 0, ao = (e) => {
			if (ro = 0, cr) return;
			for (let e of z.keys()) {
				let t = e.visible ? nn(rn(e)) : void 0;
				t?.ready === void 0 && t && ye(t) && at(t);
			}
			wt.clear();
			let t = io ? Math.min((e - io) / 1e3, 1 / 30) : 1 / 60;
			io = e;
			let n = sr.matches, r = q.active && !n ? 1 : 0, i = q.mix;
			q.mix += (r - q.mix) * Math.min(1, t * 6), Math.abs(q.mix - r) < .002 && (q.mix = r);
			let a = q.moved || q.mix !== i, o = q.slid;
			q.moved = q.slid = !1;
			let s = q.mix !== r;
			ae = oe || s, Ta(t) && (s = ae = !0);
			let c = [], l = !1, u = !1, d = na;
			na = !1;
			for (let r of pn) {
				if (z.size && sn(r, e)) {
					r.visible && (u = !0);
					continue;
				}
				let i = r.step(t, n), f = vi(r, t, n), p = i || f, m = si(r, t, n), h = fi(r, t, n), g = m || h;
				(p || g) && (s = ae = !0);
				let _ = r.button === !0;
				_ && r.visible !== ta.has(r) && (d = !0);
				let v = w.delete(r);
				if (!r.visible) continue;
				let y = r.repaint === !0;
				if (r.around === "changed") {
					let e = C.get(r);
					e && l ? u = !0 : (r.around = void 0, e && (l = v = e.due = !0));
				}
				let b = o && !a && oi(r), x = a || o && !b;
				if (b && _ && (d = !0), p || g || r.dirty || y || x || v) {
					let e = !(p || g || r.dirty || y || x), t = r.dirty;
					r.dirty = !1, r.repaint = !1;
					let n = !(p || g || t || y);
					if (_ ? c.push({
						v: r,
						refresh: t,
						repaint: p || t || y,
						kept: e,
						lightOnly: n
					}) : Ca(r, t, p || t || y, void 0, e, n), cr) return;
				}
			}
			if (c.length || d) {
				let e = /* @__PURE__ */ new Map();
				for (let t of c) e.set(t.v, t.v.lens(t.refresh));
				let { changed: t, regrouped: n } = sa(e);
				for (let r of c) Ca(r.v, r.refresh, r.repaint || n.has(r.v), e.get(r.v), r.kept, r.lightOnly && !t.has(r.v) && !n.has(r.v));
				for (let r of t) r.visible && !z.has(r) && !c.some((e) => e.v === r) && Ca(r, !1, n.has(r), e.get(r));
			}
			if (rr(s), wr && (s = !0), wr = !1, s) for (let e of S) e.busy = !0;
			if (S.length = 0, oe = s, s) J();
			else {
				ro || (io = 0);
				let e = !1;
				for (let [t, n] of C) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
				e && J();
			}
			(w.size || u) && J(), ro || or();
			let f = z.size > 0 && mt();
			ht && !f && yt(), ht = f;
		}, J = () => {
			!ro && !cr && (ro = requestAnimationFrame(ao));
		}, oo = () => {
			for (let e of pn) e.dirty = !0;
			J();
		}, so = {
			at: 0,
			timer: 0,
			boxes: /* @__PURE__ */ new Set(),
			beside: /* @__PURE__ */ new Set()
		}, co = () => {
			let e = 120 - (performance.now() - so.at);
			if (e > 1) {
				so.timer = window.setTimeout(co, e);
				return;
			}
			so.timer = 0, so.boxes.clear();
			let t = !1;
			for (let e of so.beside) pn.has(e) && (e.around = "changed", t = !0);
			so.beside.clear(), t && J();
		};
		window.addEventListener("scroll", (e) => {
			let t = e.target instanceof Element ? e.target : null;
			if (t && C.size) {
				if (!so.boxes.has(t)) {
					so.boxes.add(t);
					let e;
					for (let [n, r] of C) {
						if (!n.visible || !r.w || so.beside.has(n) || t.contains(n.canvas)) continue;
						e ??= t.getBoundingClientRect();
						let i = n.canvas.getBoundingClientRect();
						e.right > i.left - r.reach && e.left < i.right + r.reach && e.bottom > i.top - r.reach && e.top < i.bottom + r.reach && (so.beside.add(n), n.around = "moving");
					}
				}
				so.at = e.timeStamp, so.timer ||= window.setTimeout(co, 120);
			}
		}, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointermove", (e) => {
			e.pointerType === "mouse" && (q.x = e.clientX, q.y = e.clientY, q.active = !0, q.moved = !0, J());
		}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
			q.active = !1, q.moved = !0, J();
		}), window.addEventListener("pointerdown", (e) => {
			if (e.button !== 0 || sr.matches || !(e.target instanceof Node) || vr.has(e)) return;
			let t = null, n = null;
			for (let r of pn) {
				let i = ni(r);
				if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
					if (mi.get(r)?.by) return;
					(!n || n.contains(i)) && (t = r, n = i);
				}
			}
			if (!t || !n) return;
			let r = hi(t);
			if (!r.moved) {
				let e = getComputedStyle(n).translate;
				r.own = !e || e === "none" ? null : e.split(" ");
			}
			let i = gi(n, r);
			r.by = {
				id: e.pointerId,
				x: e.clientX,
				y: e.clientY,
				nowX: e.clientX,
				nowY: e.clientY,
				cx: i.x,
				cy: i.y,
				lastX: i.x,
				lastY: i.y,
				size: Math.max(n.offsetWidth, n.offsetHeight)
			}, r.driftX = r.driftY = 0, t.held = !0, J();
		}, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointermove", (e) => {
			for (let t of mi.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, J());
		}, {
			passive: !0,
			capture: !0
		});
		let lo = (e) => {
			for (let [t, n] of mi) n.by?.id === e.pointerId && (_i(t, n), J());
		};
		window.addEventListener("pointerup", lo, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointercancel", lo, {
			passive: !0,
			capture: !0
		});
		let uo = () => {
			q.moved = !0, J();
		};
		window.addEventListener("pointermove", (e) => {
			e.pointerId === Sr.id && (Sr.x = e.clientX, Sr.y = e.clientY, Sr.over = e.target, q.slid = !0, J());
		}, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointerdown", (e) => {
			e.button === 0 && !vr.has(e) && (Sr.x = e.clientX, Sr.y = e.clientY, Sr.over = e.target, Sr.id = e.pointerId, uo());
		}, {
			passive: !0,
			capture: !0
		});
		let fo = (e) => {
			if (e.pointerId === Sr.id) {
				Sr.id = -1, Sr.over = null;
				for (let e of Cr.values()) e.press = !1;
				uo();
			}
		};
		window.addEventListener("pointerup", fo, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointercancel", fo, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointerdown", (e) => {
			if (e.button !== 0 || vr.has(e) || !(e.target instanceof Node)) return;
			let t = e.target instanceof Element ? e.target.closest(ci) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
			for (let t of pn) {
				let a = ni(t);
				a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 || t.flash ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
			}
			let a = r && di(r, e.clientX, e.clientY, r.button === !0 || r.flash ? void 0 : n ?? void 0);
			a && (a.by = e.pointerId);
		}, {
			passive: !0,
			capture: !0
		});
		let po = (e) => {
			for (let t of li.values()) t.by === e.pointerId && (t.by = -1, J());
		};
		window.addEventListener("pointerup", po, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointercancel", po, {
			passive: !0,
			capture: !0
		});
		let mo = (e) => {
			if (e.key !== " " && e.key !== "Enter") return;
			let t = e.type === "keydown";
			if (t && e.repeat) return;
			if (!t) {
				for (let e of li.values()) e.key = !1;
				return J();
			}
			let n = document.activeElement;
			if (!n) return;
			let r = n.closest(ci), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
			for (let e of pn) {
				let t = ni(e);
				if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
					if (e.button === !0) {
						if (!n.contains(e.canvas)) continue;
						let t = di(e);
						t && (t.key = !0);
					} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
				}
			}
			if (a && i) {
				let e = i.getBoundingClientRect(), t = di(a, e.left + e.width / 2, e.top + e.height / 2, i);
				t && (t.key = !0);
			}
			J();
		};
		window.addEventListener("keydown", mo, !0), window.addEventListener("keyup", mo, !0), window.addEventListener("focusout", () => {
			for (let e of li.values()) e.key = !1;
			J();
		}, !0);
		let ho = (e) => {
			if (e.key !== " " && e.key !== "Enter") return;
			let t = e.type === "keydown";
			if (t && e.repeat) return;
			let n = document.activeElement;
			for (let [e, r] of Cr) {
				let i = t && !r.free && !!n && n.contains(e.canvas);
				i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
			}
			J();
		};
		window.addEventListener("keydown", ho, !0), window.addEventListener("keyup", ho, !0), window.addEventListener("focusout", () => {
			for (let e of Cr.values()) e.key = !1;
			J();
		}, !0), new MutationObserver(oo).observe(document.documentElement, {
			attributes: !0,
			attributeFilter: [
				"class",
				"data-theme",
				"style"
			]
		}), new MutationObserver(oo).observe(document.body, {
			attributes: !0,
			attributeFilter: ["data-theme"],
			subtree: !0
		}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", oo), window.addEventListener("resize", oo, { passive: !0 });
		let go = /* @__PURE__ */ new WeakSet(), _o = () => {
			let e = a();
			return e.canvas.width = e.canvas.height = 1, e;
		}, vo = _o(), yo = null;
		ei = (e) => {
			if (go.has(e)) return !0;
			let n = t.getParameter(t.ACTIVE_TEXTURE);
			t.activeTexture(t.TEXTURE7), yo || t.bindTexture(t.TEXTURE_2D, yo = t.createTexture());
			try {
				return vo.ctx.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 1), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, vo.canvas), !t.isContextLost();
			} catch {
				return vo = _o(), !1;
			} finally {
				t.activeTexture(n);
			}
		};
		let bo = (e) => {
			if (!cr) {
				cr = !0, ei = null;
				for (let { v: e } of W) delete e.canvas.settle;
				W.length = 0;
				for (let e of pn) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
				for (let [e, t] of mi) {
					let n = ni(e);
					e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
				}
				mi.clear(), no(), Er = e;
			}
		};
		e.addEventListener("webglcontextlost", () => bo(void 0));
		for (let e of ti.splice(0)) St(e, !0);
		return r || St([]), {
			prepare: St,
			add: (e) => {
				pn.add(e), go.add(e.canvas), na = !0, e.parts && (St(e.parts), tn(e) && z.set(e, { since: 0 })), J();
			},
			remove: (e) => {
				e.canvas.settle && Cn(), delete e.canvas.shows, pn.delete(e), or(), z.delete(e) && yt(), Cr.delete(e), li.delete(e), e.button === !0 && (na = !0, J()), ea.delete(e), ta.delete(e), e.near = void 0;
				let n = mi.get(e);
				if (n) {
					mi.delete(e), e.held = !1;
					let t = ni(e);
					t && n.moved && (t.style.translate = ""), t && n.scaled && (t.style.scale = "");
				}
				let r = C.get(e);
				r && (C.delete(e), w.delete(e), clearTimeout(r.timer), t.deleteTexture(r.pic.tex), t.deleteTexture(r.was.tex), t.deleteTexture(r.next.tex)), ya(e);
				let i = b.get(e);
				i && (b.delete(e), t.deleteTexture(i.back.tex), t.deleteTexture(i.front.tex));
			},
			wake: J,
			light: (e, t) => {
				e.button === !0 || t?.press ? di(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : di(e, void 0, void 0, t?.on ?? ni(e) ?? void 0, void 0, !1, t?.brief);
			},
			lit: (e) => (li.get(e)?.glow.x ?? 0) > .004 || (Cr.get(e)?.glow.x ?? 0) > .004,
			drive: (e) => (wa.add(e), cr ? no() : J(), () => void wa.delete(e)),
			awaits: (e) => [...z.keys()].some((t) => t.visible && ni(t) === e),
			resolveColor: gr
		};
	}()), Er);
}
// src/components/liquid-glass/dom-snapshot.ts
var ri = [
	"TopLeft",
	"TopRight",
	"BottomRight",
	"BottomLeft"
];
function ii(e, t, n) {
	let r = e.borderRadius;
	if (r && !r.includes("%") && !r.includes(" ") && !r.includes("/")) return Math.min(parseFloat(r) || 0, t / 2, n / 2);
	let i = e.borderTopLeftRadius;
	return !i.includes("%") && !i.includes(" ") && i === e.borderTopRightRadius && i === e.borderBottomRightRadius && i === e.borderBottomLeftRadius ? Math.min(parseFloat(i) || 0, t / 2, n / 2) : ri.map((r) => {
		let [i = "0", a = i] = e[`border${r}Radius`].split(" ");
		return {
			x: Math.max(0, li(i, t)),
			y: Math.max(0, li(a, n))
		};
	});
}
var ai = (e) => typeof e == "number" ? e > 0 : e.some((e) => e.x > 0 && e.y > 0), oi = (e, t) => typeof e == "number" ? Math.max(0, e - t) : e.map((e) => ({
	x: Math.max(0, e.x - t),
	y: Math.max(0, e.y - t)
})), si = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function ci(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var li = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function ui(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? li(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function di(e, t, n) {
	let [r, i, a, o] = ci(e, " ");
	return o ? [r === "right" ? t - ui(i, t) : ui(i, t), a === "bottom" ? n - ui(o, n) : ui(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [ui(r, t), ui(i, n)]);
}
var fi = /* @__PURE__ */ new WeakMap(), pi = null;
function mi(e, t = "") {
	let n = e instanceof HTMLCanvasElement;
	if (n && ei) return ei(e);
	let r = n ? void 0 : fi.get(e);
	if (r && r.key === t) return r.ok;
	let i = !1;
	try {
		(pi ??= Object.assign(document.createElement("canvas"), {
			width: 1,
			height: 1
		}).getContext("2d", { willReadFrequently: !0 })) && (pi.drawImage(e, 0, 0, 1, 1), pi.getImageData(0, 0, 1, 1), i = !0);
	} catch {
		pi = null;
	}
	return n || fi.set(e, {
		key: t,
		ok: i
	}), i;
}
var hi = /* @__PURE__ */ new WeakMap();
function gi(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = hi.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		hi.set(e, t), e.addEventListener("load", () => {
			hi.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var _i = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, vi = /* @__PURE__ */ new Map();
function yi(e) {
	let t = vi.get(e);
	return t || (vi.size > 200 && vi.clear(), t = new Image(), _i(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, vi.set(e, t)), t;
}
function bi(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = di(o.objectPosition, i.w - c, i.h - l), f = ai(a) || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var xi = /* @__PURE__ */ new WeakMap(), Si = !1;
function Ci(e, t) {
	let n = [];
	for (let r of e) {
		let e = ci(r, " "), i = [];
		for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) i.unshift(e.pop());
		if (!e.length) continue;
		let a = e.join(" ").replace(/currentcolor/gi, t);
		i.length || n.push({
			color: a,
			at: null,
			px: !1
		});
		for (let e of i) n.push({
			color: a,
			at: parseFloat(e),
			px: e.endsWith("px")
		});
	}
	return n.length > 1 ? n : null;
}
function wi(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = ci(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
	if (r[2] === "linear") {
		let e = Math.PI, n = "", r = c;
		if (/^to\s/.test(s)) {
			let t = /top/.test(s) ? "t" : /bottom/.test(s) ? "b" : "", i = /left/.test(s) ? "l" : /right/.test(s) ? "r" : "";
			t && i ? n = t + i : e = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[t || i] ?? Math.PI, r = !0;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)) {
			let t = parseFloat(s);
			e = s.endsWith("turn") ? t * Math.PI * 2 : s.endsWith("grad") ? t * Math.PI / 200 : s.endsWith("rad") ? t : t * Math.PI / 180, r = !0;
		}
		let o = Ci(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = Ci(l ? a.slice(1) : a, t);
	return p && {
		kind: "radial",
		repeating: i,
		stops: p,
		circle: /circle/.test(u) || f.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(u)?.[0] ?? "farthest-corner",
		size: f,
		at: d
	};
}
var Ti = /* @__PURE__ */ new Map();
function Ei(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function ea(e, t, n, r = 1) {
	let i = e.map((e) => e.at === null ? null : e.px ? e.at / Math.max(t, 1e-6) : e.at / 100);
	i[0] === null && (i[0] = 0), i[i.length - 1] === null && (i[i.length - 1] = 1);
	for (let e = 1; e < i.length; e++) {
		if (i[e] === null) {
			let t = e;
			for (; i[t] === null;) t++;
			let n = i[e - 1], r = Math.max(i[t], n);
			for (let a = e; a < t; a++) i[a] = n + (r - n) * (a - e + 1) / (t - e + 1);
		}
		i[e] = Math.max(i[e], i[e - 1]);
	}
	let a = [];
	e.forEach((t, n) => {
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !si(t.color), l = c && !!o && si(o.color), u = c && !!s && si(s.color);
		l && a.push([r, Ei(o.color)]), u && a.push([r, Ei(s.color)]), !l && !u && a.push([r, t.color]);
	});
	let o = a[0][0], s = a[a.length - 1][0], c = s - o;
	if (n && c > 1e-4) {
		let e = Math.floor(-o / c), t = Math.ceil((r - o) / c) - e;
		if (t > 200) return null;
		let n = a;
		a = [];
		for (let r = e; r < e + t; r++) for (let [e, t] of n) a.push([e + r * c, t]);
		o += e * c, s = o + t * c;
	}
	let l = Math.max(s - o, .02 / Math.max(t, 1e-6));
	return {
		from: o,
		to: o + l,
		stops: a.map(([e, t]) => [Math.min(1, Math.max(0, (e - o) / l)), t])
	};
}
var ta = (e, t) => {
	for (let [n, r] of t) ma(n), ma(r), e.addColorStop(n, r);
};
function na(e, t, n, r) {
	if (t.kind === "linear") {
		let i = t.angle;
		if (t.corner) {
			let e = Math.atan2(r, n);
			i = {
				tr: e,
				br: Math.PI - e,
				bl: Math.PI + e,
				tl: -e
			}[t.corner] ?? e;
		}
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = ea(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		ta(d, c.stops), e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = di(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = li(t.size[0], n), u = t.size[1] ? li(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = ea(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	ta(p, d.stops), e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
var ra, ia = (e) => {
	e.restore(), ra = void 0;
};
function aa(e, t, n, r, i, a, o, s) {
	let c = t.textContent ?? "", l = c.replace(/\s+/g, " ").trim();
	if (!l) return;
	s.selectNodeContents(t);
	let u = [...s.getClientRects()].filter((e) => e.width > .5);
	if (!u.some(o)) return;
	let d = n.textTransform;
	d === "uppercase" ? l = l.toLocaleUpperCase(a) : d === "lowercase" ? l = l.toLocaleLowerCase(a) : d === "capitalize" && (l = l.replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()));
	let f = n.direction === "rtl";
	e.direction = f ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = n.color, e.textBaseline = "alphabetic";
	let p = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`, m = n.letterSpacing;
	if (ra?.font !== p || ra.spacing !== m) {
		e.font = p, "letterSpacing" in e && (e.letterSpacing = m === "normal" ? "0px" : m);
		let t = e.measureText("Hgİş");
		ra = {
			font: p,
			spacing: m,
			ascent: t.fontBoundingBoxAscent,
			descent: t.fontBoundingBoxDescent,
			space: e.measureText(" ").width
		};
	}
	let { ascent: h, descent: g, space: _ } = ra, v = l.split(" "), y = 0;
	return u.forEach((t, n) => {
		let a = "";
		if (n === u.length - 1) a = v.slice(y).join(" ");
		else for (; y < v.length;) {
			let n = a ? `${a} ${v[y]}` : v[y];
			if (a && e.measureText(n).width > t.width + 1) break;
			a = n, y++;
		}
		if (!a || !o(t)) return;
		let s = n === 0 && !f && /^\s/.test(c) && t.width - e.measureText(a).width > _ * .5 ? _ : 0, l = t.top - i + (t.height - (h + g)) / 2 + h;
		e.fillText(a, t.left - r + s, l);
	}), u;
}
var oa;
function sa(e, t) {
	let n = e.maskImage || e.webkitMaskImage;
	if (!n || n === "none" || !n.includes("gradient(") || ci(n, ",").length !== 1) return null;
	let r = e.maskSize || "auto", i = e.maskPosition || "0% 0%";
	if (r !== "auto" && r !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(i)) return null;
	let a = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n) ? t.w : t.h, o = n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g, (e, t, n, r) => `${a * Number(t) / 100 + (n === "-" ? -1 : 1) * Number(r)}px`);
	if (o.includes("calc(")) return null;
	let s = wi(o, e.color);
	return s && s.kind !== "url" ? s : null;
}
var ca = [], la = 0;
function ua(e, t, n, r) {
	let i = e.getTransform(), a = Math.max(0, Math.floor(t.x * i.a + i.e)), o = Math.max(0, Math.floor(t.y * i.d + i.f)), s = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * i.a + i.e)) - a, c = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * i.d + i.f)) - o;
	if (s < 1 || c < 1) return;
	let l = ca[la] ??= [document.createElement("canvas"), document.createElement("canvas")], [u, d] = l.map((e) => (e.width = s, e.height = c, e.getContext("2d")));
	if (!u || !d) return void r();
	u.drawImage(e.canvas, a, o, s, c, 0, 0, s, c), e.save(), e.beginPath(), e.rect(t.x, t.y, t.w, t.h), e.clip(), la++;
	try {
		r();
	} finally {
		la--, ia(e);
	}
	d.drawImage(e.canvas, a, o, s, c, 0, 0, s, c);
	try {
		for (let [e, r] of [[u, "destination-out"], [d, "destination-in"]]) e.globalCompositeOperation = r, e.setTransform(i.a, 0, 0, i.d, i.e - a + t.x * i.a, i.f - o + t.y * i.d), na(e, n, t.w, t.h), e.setTransform(1, 0, 0, 1, 0, 0), e.globalCompositeOperation = "source-over";
	} catch {
		return;
	}
	e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.filter = "none", e.clearRect(a, o, s, c), e.drawImage(l[0], a, o), e.globalCompositeOperation = "lighter", e.drawImage(l[1], a, o), e.restore();
}
var da, fa = 0, pa = !1, ma = (e) => {
	da && (da[fa] !== e && (da[fa] = e, pa = !1), fa++);
}, ha = /* @__PURE__ */ new WeakSet(), ga = (e) => typeof e != "object" || !e || ha.has(e) ? e : Array.isArray(e) ? JSON.stringify(e) : e instanceof CanvasGradient ? "gradient" : e.shows ?? NaN, _a, va;
function ya(e, t, n) {
	let r = t !== "static", i = (r || n) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return i ? [i < 0 ? 0 : 3, i] : [r || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
var ba = [
	"Top",
	"Right",
	"Bottom",
	"Left"
], xa = (e, t) => [2 * e[0] - t[0], 2 * e[1] - t[1]], Sa = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, Ca;
function wa(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l, seen: u } = n, d = r.left, f = r.top, p = [], m = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, h = function(e) {
		if (Ca?.of === e) return Ca.is;
		let t;
		try {
			t = Intl.getCanonicalLocales(e)[0];
		} catch {}
		return Ca = {
			of: e,
			is: t
		}, t;
	}(document.documentElement.lang), g = document.createRange();
	ra = void 0;
	let _ = (e) => {
		let t = u?.get(e);
		if (t) return t.rect;
		let n = e.getBoundingClientRect();
		return u?.set(e, { rect: n }), n;
	}, v = (e) => {
		let t = u?.get(e);
		return t ? t.style ??= getComputedStyle(e) : getComputedStyle(e);
	}, y = (t, n, r = !1, i = v(t), a = "", s) => {
		if (o?.(t)) return;
		let c = i.display;
		if (c === "none" || i.visibility === "hidden") return;
		let u = n * Number(i.opacity);
		if (u < .01) return;
		if (a === "fixed" || a === "sticky") {
			p.push({
				element: t,
				opacity: n
			}), l?.pinned.push(t);
			return;
		}
		let b = () => {
			let n = [];
			if (i.contentVisibility === "hidden") return;
			let r = t instanceof HTMLDetailsElement && !t.open ? t.querySelector(":scope > summary") : void 0;
			for (let e of t.childNodes) {
				if (r !== void 0 && e !== r) continue;
				if (!(e instanceof Element)) {
					e.nodeType === Node.TEXT_NODE && /\S/.test(e.nodeValue ?? "") && n.push({
						node: e,
						childStyle: null,
						position: "",
						layer: 1,
						z: 0
					});
					continue;
				}
				let t = _(e), i = Sa(t) || !m(t), a = t.width > 0 || t.height > 0;
				if (i && a && !l) continue;
				let o = v(e), s = o.position;
				(!i || s === "fixed" || s === "sticky" || !a && o.display === "contents") && n.push({
					node: e,
					childStyle: o,
					position: s,
					rect: t,
					layer: 1,
					z: 0
				});
			}
			if (n.length > 1) {
				let e = /flex|grid/.test(c);
				for (let t of n) t.childStyle && ([t.layer, t.z] = ya(t.childStyle, t.position, e));
				n.sort((e, t) => e.layer - t.layer || e.z - t.z);
			}
			for (let { node: t, childStyle: r, position: a, rect: o } of n) if (r) y(t, u, !1, r, a, o);
			else {
				e.globalAlpha = u;
				let n = aa(e, t, i, d, f, h, m, g), r = l?.within;
				r && !l.text && n && si(i.color) && (l.text = n.some((e) => Math.min(e.right, r.right) - Math.max(e.left, r.left) > 4 && Math.min(e.bottom, r.bottom) - Math.max(e.top, r.top) > 4));
			}
		};
		if (c === "contents") {
			b();
			return;
		}
		let S = s ?? _(t);
		if (Sa(S) || !m(S)) return;
		let C = i.backgroundImage;
		if (l) {
			if (r) l.touched = !0;
			else if (!l.loose) {
				let e = t.style;
				l.loose = i.animationName !== "none" || C !== "none" && i.backgroundAttachment.includes("fixed") || !!e && !!(e.transform || e.translate || e.rotate || e.scale);
			}
		}
		let w = {
			x: S.left - d,
			y: S.top - f,
			w: S.width,
			h: S.height
		}, T = function(e, t) {
			if (!e || e === "none") return null;
			let n = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
			if (n) {
				let e = new Path2D();
				return e.addPath(new Path2D(n[1]), new DOMMatrix().translate(t.x, t.y)), e;
			}
			let r = /^inset\((.*)\)$/s.exec(e);
			if (!r) return null;
			let [i, a = ""] = r[1].split(/\s+round\s+/), o = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0, s = i.trim().split(/\s+/), c = o(s[0], t.h), l = o(s[1] ?? s[0], t.w), u = o(s[2] ?? s[0], t.h), d = o(s[3] ?? s[1] ?? s[0], t.w), f = Math.max(0, t.w - d - l), p = Math.max(0, t.h - c - u), m = new Path2D();
			return m.roundRect(t.x + d, t.y + c, f, p, Math.min(a ? o(a.trim().split(/\s+/)[0], Math.min(f, p)) : 0, f / 2, p / 2)), m;
		}(i.clipPath, w);
		T && (e.save(), e.clip(T));
		try {
			let n = sa(i, w);
			n ? ua(e, w, n, () => x(t, i, C, S, w, u, b, c === "inline")) : x(t, i, C, S, w, u, b, c === "inline");
		} finally {
			T && ia(e);
		}
	}, b = (t, n, r, a) => {
		let o = t.backgroundColor, c = si(o), l = n !== "none", u = (c || l) && t.backgroundClip !== "text";
		if (u && c && (e.beginPath(), e.roundRect(r.x, r.y, r.w, r.h, a()), e.fillStyle = o, e.fill()), u && l) {
			let n = { ...r };
			i && (n.x = Math.max(r.x, i.left - d), n.y = Math.max(r.y, i.top - f), n.w = Math.min(r.x + r.w, i.right - d) - n.x, n.h = Math.min(r.y + r.h, i.bottom - f) - n.y);
			let o = t.backgroundAttachment.includes("fixed") ? {
				x: -d,
				y: -f,
				w: innerWidth,
				h: innerHeight
			} : r;
			e.save(), e.beginPath(), e.roundRect(r.x, r.y, r.w, r.h, a()), e.clip(), function(e, t, n, r, i) {
				let a = function(e) {
					let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = Ti.get(n);
					return r || (Ti.size > 300 && Ti.clear(), r = ci(t, ",").map((t) => wi(t, e.color)), Ti.set(n, r)), r;
				}(t), o = ci(t.backgroundSize, ","), s = ci(t.backgroundPosition, ","), c = ci(t.backgroundRepeat, ",");
				for (let t = a.length - 1; t >= 0; t--) {
					let l = a[t];
					if (!l) continue;
					let u = null, d = n.w, f = n.h;
					if (l.kind === "url") {
						if (u = yi(l.src), !gi(u, i) || !mi(u)) continue;
						d = u.naturalWidth, f = u.naturalHeight;
					}
					let p = o[t % o.length] ?? "auto";
					if (p === "cover" || p === "contain") {
						let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
						d *= e, f *= e;
					} else {
						let [e = "auto", t = "auto"] = ci(p, " "), r = d / f;
						e !== "auto" && (d = li(e, n.w)), t !== "auto" && (f = li(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
					}
					if (!(d >= .5 && f >= .5)) continue;
					let [m, h] = di(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, S = n.y + h, C = y ? Math.floor((r.x - x) / d) : 0, w = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, T = b ? Math.floor((r.y - S) / f) : 0, E = b ? Math.floor((r.y + r.h - S - .01) / f) : 0;
					if (!((w - C + 1) * (E - T + 1) > 400)) try {
						for (let t = T; t <= E; t++) for (let n = C; n <= w; n++) e.save(), e.translate(x + n * d, S + t * f), u ? e.drawImage(u, 0, 0, d, f) : na(e, l, d, f), e.restore();
					} catch {
						e.restore();
					}
				}
			}(e, t, o, n, s), e.restore();
		}
		if (t.borderWidth !== "0px") {
			let n = ba.map((e) => ({
				width: parseFloat(t[`border${e}Width`]) || 0,
				line: t[`border${e}Style`],
				color: t[`border${e}Color`]
			})), [i, o, s, c] = n.map((e) => e.width), l = n.every((e) => e.width === i && e.line === n[0].line && e.color === n[0].color), u = [
				[r.x, r.y],
				[r.x + r.w, r.y],
				[r.x + r.w, r.y + r.h],
				[r.x, r.y + r.h]
			], d = [
				[r.x + c, r.y + i],
				[r.x + r.w - o, r.y + i],
				[r.x + r.w - o, r.y + r.h - s],
				[r.x + c, r.y + r.h - s]
			];
			n.forEach(({ width: t, line: n, color: i }, o) => {
				if (!(!(t > 0) || n === "none" || !si(i) || l && o > 0)) {
					if (e.save(), e.beginPath(), l) e.roundRect(r.x + t / 2, r.y + t / 2, r.w - t, r.h - t, oi(a(), t / 2));
					else {
						let [t, n, i, s] = [
							u[o],
							u[(o + 1) % 4],
							d[(o + 1) % 4],
							d[o]
						];
						ai(a()) && (e.roundRect(r.x, r.y, r.w, r.h, a()), e.clip(), e.beginPath());
						for (let [r, a] of [
							xa(t, s),
							xa(n, i),
							xa(i, n),
							xa(s, t)
						]) e.lineTo(r, a);
						e.clip(), e.beginPath();
						let c = [(t[0] + s[0]) / 2, (t[1] + s[1]) / 2], l = [(n[0] + i[0]) / 2, (n[1] + i[1]) / 2];
						e.moveTo(...xa(c, l)), e.lineTo(...xa(l, c));
					}
					e.lineWidth = t, e.strokeStyle = i, e.setLineDash(n === "dashed" ? [4, 3] : []), e.stroke(), e.restore();
				}
			});
		}
	}, x = (n, r, i, a, o, l, u, p) => {
		let m, h = () => m ??= ii(r, a.width, a.height), g = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		g && function(e, t, n, r) {
			let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
			if (l < 1 || u < 1) return;
			let d = Math.ceil(r * a * 3);
			oa ??= document.createElement("canvas"), oa.width = l + 2 * d, oa.height = u + 2 * d;
			let f = oa.getContext("2d");
			f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(oa, d, d, 1, u, 0, d, d, u), f.drawImage(oa, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(oa, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(oa, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(oa, s - d, c - d), e.restore());
		}(e, o, h(), Number(g[1])), e.globalAlpha = l;
		let _ = p ? n.getClientRects() : void 0;
		if (_ && _.length > 1) {
			let t = (r.boxDecorationBreak || r.getPropertyValue("-webkit-box-decoration-break")) === "clone", n = r.direction === "rtl", a = 0;
			for (let e of _) a += e.width;
			let o = 0;
			for (let s of _) {
				let c = {
					x: s.left - d,
					y: s.top - f,
					w: s.width,
					h: s.height
				};
				e.save(), e.beginPath(), e.rect(c.x, c.y, c.w, c.h), e.clip(), t || (c.x -= n ? a - o - s.width : o, c.w = a), o += s.width;
				let l;
				b(r, i, c, () => l ??= ii(r, c.w, c.h)), e.restore();
			}
		} else b(r, i, o, h);
		if (n instanceof SVGSVGElement) {
			(function(e, t, n, r, i, a) {
				if (Si) return;
				let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = xi.get(t);
				if (!s || s.key !== o) {
					let e = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], a = [e, ...e.querySelectorAll("*")];
					i.forEach((e, t) => {
						let n = getComputedStyle(e), r = a[t];
						r.removeAttribute("class"), r.style.fill = n.fill, r.style.stroke = n.stroke, r.style.animation = "none";
					}), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(r.w)), e.setAttribute("height", String(r.h)), e.style.color = n;
					let c = new Image();
					c.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, s = {
						key: o,
						image: c
					}, xi.set(t, s), t.querySelector(":not(g, path, circle, ellipse, rect, line, polyline, polygon, title)") || ha.add(c);
				}
				gi(s.image, i) && (mi(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : Si = !0);
			})(e, n, r.color, o, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.settle?.(), n.width && n.height && mi(n) && e.drawImage(n, o.x, o.y, o.w, o.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && mi(n, t) ? n : yi(t);
			gi(i, s) && mi(i, t) && bi(e, i, i.naturalWidth, i.naturalHeight, o, h(), r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && mi(n, n.currentSrc) && bi(e, n, n.videoWidth, n.videoHeight, o, h(), r);
			return;
		}
		if (!n.firstChild) return;
		let v = n !== t && r.overflow !== "visible" && n !== document.body && n !== document.documentElement;
		v && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, h()), e.clip()), u(), v && ia(e);
	};
	y(t, 1);
	for (let e = 0; e < p.length; e++) {
		if (a) {
			let t = _(p[e].element);
			if (!(t.right > a.left && t.left < a.right && t.bottom > a.top && t.top < a.bottom)) continue;
		}
		y(p[e].element, p[e].opacity, !0);
	}
	e.globalAlpha = 1;
}
// src/components/liquid-glass/glass-adapt.ts
var Ta = {
	dim: .35,
	busy: .25,
	frost: 3
}, Ea = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, eo = (e) => Ea(.1, .4, e.detail), to, no = (e) => {
	let t = eo(e);
	return {
		dim: Ta.dim * Ea(.3, .75, Math.max(e.luma, 2 * e.bright)) + Ta.busy * t * Ea(.03, .2, e.bright),
		frost: Ta.frost * t
	};
}, ro = (e, t) => t === "light" ? e.luma < .6 || e.contrast > .32 ? "dark" : "light" : e.luma > .7 && e.contrast < .22 ? "light" : "dark", io = V.createContext(null);
function ao(e, t = "liquid") {
	let n = V.useContext(io);
	return e ?? n ?? t;
}
var J = {
	frost: 10,
	light: {
		gamma: 1.4,
		lift: 128 / 255,
		gain: .55,
		curve: .06,
		saturation: 1.2,
		shine: .198,
		sheen: .099,
		hairline: .38,
		hairlineCap: .3
	},
	dark: {
		gamma: .8,
		lift: 30 / 255,
		gain: .83,
		curve: .405,
		saturation: 1.3,
		shine: .275,
		sheen: .0825,
		hairline: .46,
		hairlineCap: 0
	},
	shadow: {
		control: {
			y: 7,
			sigma: 2.2,
			alpha: .012
		},
		panel: {
			y: 8,
			sigma: 12,
			alpha: .06
		},
		floating: {
			y: 8,
			sigma: 24,
			alpha: .12
		},
		floatingDark: {
			y: 8,
			sigma: 24,
			alpha: .18
		}
	}
}, oo = {
	bezel: .36,
	pull: 1.3,
	split: .22,
	light: {
		shine: .165,
		sheen: .099,
		hairline: .34,
		hairlineCap: .3
	},
	dark: {
		shine: .22,
		sheen: .0825,
		hairline: .34,
		hairlineCap: 0
	}
};
function so(e, t) {
	if (t < .45) return null;
	let n = .2126 * e[0] + .7152 * e[1] + .0722 * e[2];
	return n < .52 ? "light" : n > .78 ? "dark" : null;
}
function co(e, t = 1) {
	let { shine: n, sheen: r, hairline: i, hairlineCap: a } = e ? J.dark : J.light;
	return {
		shine: n,
		sheen: r,
		hairline: i,
		hairlineCap: a,
		body: t
	};
}
var lo = {
	follow: 1,
	shine: 1.5,
	dark: {
		gain: .62,
		curve: .34
	}
};
function uo(e, t, n, r, i = !1, a = .5) {
	let o = r ? J.dark : J.light, s = Math.max(1, Math.min(t, n)), c = K((s - 64) / 96), { control: l, panel: u, floating: d, floatingDark: f } = J.shadow, p = e === "hybrid", m = e === "clear", h = e === "frosted" ? K(a) - .5 : 0, g = 1 - (r ? .3 : .5) * h;
	return {
		...h ? {
			...o,
			lift: r ? o.lift : K(o.lift * (1 + .5 * h)),
			gain: o.gain * g,
			curve: o.curve * g,
			saturation: o.saturation * (1 - .4 * h)
		} : o,
		...h ? { frost: J.frost * (1 + .8 * h) } : void 0,
		...m ? {
			frost: 0,
			lift: 0,
			gain: 1,
			curve: 0,
			saturation: 1,
			split: oo.split
		} : void 0,
		...p && r ? lo.dark : void 0,
		shine: o.shine * (p ? lo.shine : 1),
		...m ? r ? oo.dark : oo.light : void 0,
		dark: r,
		follow: p && !r ? lo.follow : void 0,
		...p && r ? {
			kitLight: .6,
			hairline: 0
		} : void 0,
		bezel: Math.min(20, s * (m ? oo.bezel : .25)),
		pull: Math.min(m ? oo.pull : 1, 120 / s),
		shadow: i ? r ? f : d : {
			y: br(l.y, u.y, c),
			sigma: br(l.sigma, u.sigma, c),
			alpha: br(l.alpha, u.alpha, c)
		}
	};
}
var fo = /* @__PURE__ */ new WeakMap(), po = /* @__PURE__ */ new WeakMap(), mo = 0, ho = 0;
function go(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => go(e, t[n]));
	if (!V.isValidElement(e) || !V.isValidElement(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!go(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function _o({ children: e }) {
	let [t, n] = V.useState({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !go(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ W.jsx(W.Fragment, { children: e.map((e, t) => /* @__PURE__ */ W.jsx(_o, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ W.jsx(W.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ W.jsxs(W.Fragment, { children: [/* @__PURE__ */ W.jsx("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ W.jsx("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ W.jsx("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ W.jsx("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
function vo() {
	return /* @__PURE__ */ W.jsx("style", {
		href: "liquid-glass",
		precedence: "default",
		children: "\n[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}\n/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */\n@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}\n/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */\n/* No grey flash on a tap: the glass answers the press itself. */\n[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}\n[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}\n/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */\n[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}\n@keyframes glass-marquee{to{transform:translateX(-50%)}}\n[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}\n/* Swapped labels and icons rise from a soft blur; a check draws itself in. */\n@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}\n[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}\n/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */\n@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}\n[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}\n@keyframes glass-draw{from{stroke-dashoffset:25}}\n[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}\n@keyframes glass-spin{to{transform:rotate(1turn)}}\n[data-glass-spin]{animation:glass-spin .8s linear infinite}\n[data-glass-ready] [data-glass-fallback]{visibility:hidden}\n/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */\n[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}\n/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */\n@keyframes glass-fade{from{opacity:0}}\n@keyframes glass-breathe{50%{opacity:.35}}\n@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}\n"
	});
}
function yo({ material: e = "clear", droplet: t = "none", tint: n, blur: r, backdrop: i, live: a = !1, slack: o = 0, except: s, trigger: c, disabled: l = !1, swell: u = !0, flash: d = 0, pulse: f, pulseHold: p, pull: m = !0, restHeight: h, optics: g, surface: _, darkSurface: v, look: y, floating: b = !1 }) {
	let x = ao(_ === "clear" ? void 0 : _), S = _ === "clear" ? _ : x, C = e === "clear" && S !== "liquid" ? S : null, w = C && (v ?? C), T = C === "frosted" || C === "clear" ? y : void 0, E = T?.amount ?? .5, ee = T?.color ?? "", te = !!T?.adaptive, D = !!T, ne = n ?? .6, re = r ?? 0, O = !C && n === void 0 && r === void 0 && g?.dark?.tint === void 0, ie = V.useRef(null), ae = V.useRef(t);
	ae.current = t;
	let oe = Math.max(0, typeof o == "number" ? o : o.x ?? 0), se = Math.max(0, typeof o == "number" ? o : o.y ?? 0), ce = typeof o == "object" && !!o.fixedWidth, le = V.useRef({
		tint: ne,
		blur: re,
		covers: O,
		optics: g,
		restHeight: h,
		surfaced: C,
		surfacedDark: w,
		floating: b,
		amount: E,
		dye: ee,
		adaptive: te,
		squircle: D
	});
	le.current = {
		tint: ne,
		blur: re,
		covers: O,
		optics: g,
		restHeight: h,
		surfaced: C,
		surfacedDark: w,
		floating: b,
		amount: E,
		dye: ee,
		adaptive: te,
		squircle: D
	};
	let ue = V.useRef(null);
	V.useEffect(() => ue.current?.(), [
		t,
		ne,
		re,
		O,
		g,
		h,
		C,
		w,
		b,
		E,
		ee,
		te,
		D
	]);
	let k = V.useRef(null), de = V.useRef(p);
	de.current = p;
	let A = V.useRef(null), fe = V.useRef(t);
	V.useEffect(() => {
		let e = fe.current;
		fe.current = t, e !== t && e !== "none" && t !== "none" && A.current?.();
	}, [t]);
	let pe = V.useRef(f);
	return V.useEffect(() => {
		Object.is(pe.current, f) || (pe.current = f, k.current?.());
	}, [f]), V.useEffect(() => {
		let t = ie.current, n = t?.parentElement, r = t?.getContext("2d"), o = l ? null : ni();
		if (!t || !n || !r || !o) return;
		let f = e === "clear", p = 0, h = 0, g = !1, _ = null, v = null, y = [
			1,
			1,
			1
		], b = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], x = null, S = 1, C = null, w = !1, T, E = 1, ee = !1, te = !1, D = !1, ne = !1, re = !1, O = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: !0,
			fill: "",
			notes: [],
			taken: 0,
			others: 0,
			changes: 0,
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			painted: [],
			pins: [],
			rigid: !1,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			read: "",
			scrolled: !1,
			timer: 0,
			near: void 0
		}, fe = {
			x: 0,
			v: 0
		}, pe = {
			x: 0,
			v: 0
		}, me = {
			x: 0,
			v: 0
		}, he = {
			x: 1,
			v: 0
		}, ge = {
			x: 0,
			v: 0
		}, j = [], M = [], N = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (M[e] === i) return;
			M[e] = i;
			let a = j[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, _e = 0, ve = 0, ye = 0, P = 0, F = [], I = 0, be = 0, xe = 0, Se = !1, Ce = () => {
			Se = !1, ne ? (pe.v += 24, me.v += 20) : xe = .16;
		}, we = 0, Te = 0, Ee = "", et = "", tt = "", nt = 0, rt = (e) => {
			Ee !== e && (Ee = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, it = () => 1 + 12 / Math.max(p, 1), at = 0, ot = null, st = 0, ct = (e) => {
			e || ot === null ? (clearTimeout(st), st = 0, ot === null && (at = +!!e), ot !== +!!e && (e || ot !== null) && (R.dirty = !0), ot = +!!e, e && o.wake()) : ot && !st && (st = window.setTimeout(() => {
				st = 0, ot = 0, o.wake();
			}, 500));
		}, lt = null, ut = "", dt = 0, ft = 0, pt = null, L = "", mt = !1, ht = (e) => {
			clearTimeout(ft);
			let t = performance.now(), n = dt + 200 - t;
			if (n > 0) {
				ft = window.setTimeout(() => ht(e), n);
				return;
			}
			dt = t;
			let r = `${O.changes}|${e.x}|${e.y}|${p}|${h}|${e.a}|${e.d}|${O.fill}`;
			lt && r !== L && (L = r, pt = function(e, t, n, r) {
				to === void 0 && (to = document.createElement("canvas").getContext("2d", { willReadFrequently: !0 }));
				let i = Math.max(2, Math.min(384, Math.round(t.w / n))), a = Math.max(2, Math.min(384, Math.round(t.h / n)));
				if (!to) return null;
				(to.canvas.width < i || to.canvas.height < a) && (to.canvas.width = Math.max(to.canvas.width, i), to.canvas.height = Math.max(to.canvas.height, a)), to.fillStyle = r, to.fillRect(0, 0, i, a), to.drawImage(e, t.x, t.y, t.w, t.h, 0, 0, i, a);
				let o;
				try {
					o = to.getImageData(0, 0, i, a).data;
				} catch {
					return to = void 0, null;
				}
				let s = (e, t) => {
					let n = (Math.min(a - 1, t) * i + Math.min(i - 1, e)) * 4;
					return (.2126 * o[n] + .7152 * o[n + 1] + .0722 * o[n + 2]) / 255;
				}, c = 0, l = 0, u = 0, d = 0;
				for (let e = 0; e < 16; e++) for (let t = 0; t < 16; t++) {
					let n = Math.abs(Math.sin(t * 12.9898 + e * 78.233) * 43758.5453) % 1, r = Math.abs(Math.sin(t * 39.3468 + e * 11.135) * 43758.5453) % 1, o = Math.floor((t + n) / 16 * i), f = Math.floor((e + r) / 16 * a), p = s(o, f);
					d += Math.abs((s(o + 1, f) + s(o + 2, f)) / 2 - p) + Math.abs((s(o, f + 1) + s(o, f + 2)) / 2 - p), c += p, l += p * p, u += +(p >= .6);
				}
				let f = Math.min(2, Math.max(1, 1 / n)), p = c / 256;
				return {
					luma: p,
					contrast: Math.min(1, 2 * Math.sqrt(Math.max(0, l / 256 - p * p))),
					bright: u / 256,
					detail: Math.min(1, 2 * d * f / 256)
				};
			}(O.canvas, {
				x: e.x,
				y: e.y,
				w: p * e.a,
				h: h * e.d
			}, e.a, O.fill)), pt && lt?.read(pt) && (mt = !0, R.dirty = !0, o.wake());
		}, gt = () => {
			let e = T && so(T.color, T.alpha), t = e ? e === "light" ? "dark" : "light" : lt?.tone() ?? (w ? "dark" : "light");
			n.dataset.glassTone !== t && (n.dataset.glassTone = t);
		}, R = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: u,
			flash: d,
			pull: m && u,
			grow: 1,
			step: (e, t) => {
				let n = ot ?? 0, r = at !== n;
				r && (at += (n - at) * Math.min(1, e * (n ? 14 : 7)), t || Math.abs(n - at) < .004) && (at = n, R.dirty = !0);
				let i = !!lt?.step(e, t);
				if (lt && (i || mt) && (gt(), R.dirty = !0), mt = i, t) {
					fe.x = pe.x = me.x = fe.v = pe.v = me.v = 0, ge.x = g && ae.current === "apart" ? 1 : 0, ge.v = 0;
					for (let e of F) e.x = ge.x, e.v = 0;
					return I = +!ge.x, Te = +!!ne, be = xe = we = 0, Se = !1, rt(""), he.x = 1, R.grow = 1, E !== 1 && (R.dirty = !0), E = 1, !1;
				}
				let o = be > 0;
				be = Math.max(0, be - e);
				let s = xe > 0;
				xe = Math.max(0, xe - e);
				let c = ne || o || s ? 1 : 0, l = D || u && R.held === !0 || o, d = l ? Math.min(1.08, it()) : c ? Math.min(1.04, it()) : 1, m = dr(fe, +!!l, gr.press, e), _ = dr(pe, c, gr.hoverX, e), v = dr(me, c, gr.hoverY, e), y = dr(he, d, gr.press, e), b = ae.current === "apart" && R.visible && !D, x = j.length > 0, S = g ? dr(ge, +!!b, x ? b ? gr.budBody : gr.budIn : b ? gr.dropletOut : gr.dropletIn, e) : !1;
				P = x && b ? P + e : 0;
				for (let t = 0; t < j.length; t++) {
					let n = b && P >= .117 + (t ? .05 + (t - 1) * .02 : 0);
					(dr(F[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? gr.budOut : gr.budIn, e) || b && !n) && (S = !0);
				}
				I = K(I + (b ? -1 : 1) * e * 12), Se && (b || ge.x < .15) && Ce(), we = K(we + (+!!o - we) * Math.min(1, e * (o ? 30 : 5))), !o && we < .004 && (we = 0), Te = K(Te + (c - Te) * Math.min(1, e * (c > Te ? 4 : 12)));
				let C = we * .5 * 2 * .08;
				rt(we ? `${(1 + C * (pe.x - Te) * h / Math.max(p, 1)).toFixed(4)} ${(1 + C * (me.x - Te)).toFixed(4)}` : ""), R.grow = he.x;
				let w = 1 - E > .004;
				return E = w ? E + (1 - E) * Math.min(1, e * 14) : 1, m || _ || v || y || S || o || s || Se || we > 0 || w || r || i || f && a && R.visible;
			},
			lens: (e) => {
				if (e) {
					p = n.offsetWidth, h = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(p, h) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					_ = r >= Math.min(p, h) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					v = _ !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = g, s = ae.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					g = s.length > 0;
					let c = s.length === 1 ? s[0].dataset.glassDrop : "", l = c === "above" || c === "beside";
					j = s.length > 1 || l ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - p / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - h / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], M.length = 0, _e = j.length > 1 ? Math.max(0, p / 2 - (j[0].x - j[0].r - Math.max(0, j[1].x - j[1].r - j[0].x - j[0].r))) : 0, ve = c === "above" ? Math.max(0, -h / 2 - (j[0].y - j[0].r)) : 0, ye = c === "beside" ? j[0].x < 0 ? -Math.max(0, -p / 2 - (j[0].x - j[0].r)) : Math.max(0, j[0].x + j[0].r - p / 2) : 0, g !== a && o.wake();
					let u = o.resolveColor(wr(n.parentElement));
					if (y = [
						u[0],
						u[1],
						u[2]
					], f) {
						let e = le.current.optics, t = .2126 * y[0] + .7152 * y[1] + .0722 * y[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? o.resolveColor(r) : null, a = i ? [
							i[0],
							i[1],
							i[2]
						] : t > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						];
						w = (.2126 * a[0] + .7152 * a[1] + .0722 * a[2] > .5 ? "light" : "dark") == "dark";
						let { dye: s, adaptive: c, surfaced: l } = le.current, u = s ? o.resolveColor(s) : null;
						T = u ? {
							color: [
								u[0],
								u[1],
								u[2]
							],
							alpha: u[3]
						} : void 0;
						let d = c ? `${l}:${w}` : "";
						d !== ut && (ut = d, lt = d ? function(e, t) {
							let n = null, r = null, i = t ? "dark" : "light", a = +!!t, o = 0, s = (t) => {
								if (!n) return !0;
								if (!e) return Object.keys(t).some((e) => Math.abs(t[e] - n[e]) > .03);
								let [r, a] = [no(n), no(t)];
								return ro(t, i) !== ro(n, i) || Math.abs(a.dim - r.dim) >= .06 || Math.abs(a.frost - r.frost) >= 1;
							};
							return {
								read: (e) => s(e) ? (n = e, !0) : !1,
								step: (t, s) => {
									if (!n) return !1;
									let c = !r, l = !1;
									if (!r || s) r = n;
									else if (r !== n) {
										let i = 1 - Math.exp(-Math.min(t, .1) / (e ? .55 : .29)), a = { ...r };
										for (let e of Object.keys(a)) a[e] += (n[e] - a[e]) * i;
										l = Object.keys(a).some((e) => Math.abs(a[e] - n[e]) > .004), r = l ? a : n;
									}
									if (e) {
										let e = ro(n, i);
										o = e === i ? 0 : o + t, e !== i && (c || s || o >= .35) && (i = e, o = 0);
										let r = +(i === "dark");
										a = c || s ? r : a < r ? Math.min(r, a + t / .5) : Math.max(r, a - t / .5), l ||= a !== r || o > 0;
									}
									return l;
								},
								tone: () => e && n ? i : null,
								apply: (n, i = null) => {
									if (!r) return;
									let o = eo(r);
									if (e) {
										let e = no(r);
										n.frost = Math.max(n.frost ?? 0, Math.round(e.frost / 1.5) * 1.5);
										let t = i ? +(i === "light") : a;
										n.dim = e.dim * t * t * (3 - 2 * t);
										return;
									}
									let s = Math.round(o * 12) / 64;
									n.lift = n.lift * (1 - s) + ((i ? i === "light" : t) ? 0 : s), n.gain *= 1 - s, n.curve *= 1 - s, n.saturation *= 1 - s;
									let c = r.luma * (1 - o) * (1 - Ea(.1, .4, r.contrast));
									n.shadow = {
										...n.shadow,
										alpha: Math.min(1, n.shadow.alpha * (1 + 1.5 * o) * (1 - .5 * Ea(.6, .95, c)))
									};
								}
							};
						}(l === "clear", w) : null, d && (O.stale = !0), dt = 0), gt(), b = [a, a];
						let f = w ? {
							...e,
							...e?.dark
						} : e, p = f?.borderColor && (f.borderAlpha ?? 0) > 0 ? o.resolveColor(f.borderColor) : null;
						x = p ? [[
							p[0],
							p[1],
							p[2]
						], [
							p[0],
							p[1],
							p[2]
						]] : null, S = p ? K((f?.borderAlpha ?? 0) * p[3]) : 1;
						let m = (f?.outlineAlpha ?? 0) > 0 ? o.resolveColor(f?.outlineColor || "#000000") : null;
						C = m ? {
							color: [
								m[0],
								m[1],
								m[2]
							],
							alpha: K((f?.outlineAlpha ?? 0) * m[3])
						} : null, E = 1, te = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = o.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, s = o.resolveColor(r.borderTopColor), c = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let l = q(y, [
							i[0],
							i[1],
							i[2]
						], i[3]), u = a > 0 && s[3] > .02 ? q(l, [
							s[0],
							s[1],
							s[2]
						], s[3]) : null;
						ee = c || i[3] < .02 && !u;
						let d = te ? q(b[0], b[1], E) : l, f = te && x ? q(x[0], x[1], E) : u ?? l, p = te && (d.some((e, t) => Math.abs(e - l[t]) > .004) || !!x != !!u);
						b = [d, l], x = u ? [f, u] : null, E = +!p, te = !0, p && o.wake();
					}
				}
				if (p < 2 || h < 2) return null;
				if (ee) return re && (re = !1, delete n.dataset.glassReady), null;
				let r = K(fe.x, -.12, 1.15), c = Math.max(.5, he.x), l = br(1, Math.min(1.08, it()), r) / c, d = h * .08 / c, m = j.length > 0, D = g ? K(ge.x, 0, m ? 1.2 : 1.06) : 0, ne = m ? _e * D : h * 1.25 * D, ie = ve * (1 - D), ue = Math.abs(ye) * (1 - D), k = Math.sign(ye), de = Math.max(1, le.current.restHeight ?? h), A = h / 2 * l + d * me.x, P = (p / 2 - h / 2) * l + d * br(pe.x - me.x, pe.x * .5, xr(0, .15, D)), be = m ? Math.ceil((j[j.length - 1].x - (p / 2 - _e)) * .06) + 2 : 0, xe = Math.max(p / 2 * l + d * pe.x, !m && D > .001 ? P + A : 0), Se = R.pulled?.sx ?? 1, Ce = R.pulled?.sy ?? 1, we = nt > 0 ? nt : Se === 1 && Ce === 1 ? 0 : Math.max(p, h) <= 72 ? .2 : .12, Te = u ? Math.ceil(_r(h) / 4) + 3 : 0, Ee = le.current.optics, rt = (Ee?.shadow ?? 1) > 0, ot = (u ? 34 : 20.4) * Math.max(.05, Ee?.shadowSoftness ?? 1) * 1.5, st = ((u ? 22 : 11) * Math.max(0, Ee?.shadowOffset ?? 1) * 1.6 + ot) / 120, ft = rt && (Ee?.shadowSoftness ?? 1) > 1 ? Math.ceil(de * ot / 120) + 8 : 0, pt = Ee?.bendMode === "bezel" ? Ee.bendDepth === void 0 ? Math.min(.3 * Math.min(p, h), 36) : K(Ee.bendDepth) * Math.min(p, h) / 2 : 0, L = pt > 0 ? {
					depth: pt,
					bend: (Ee?.refraction ?? 2) * .5 * pt,
					zoom: Ee?.zoom,
					split: .2 * Math.max(0, Ee?.dispersion ?? .6),
					shine: Ee?.rimShine
				} : void 0, mt = L && L.bend < 0 ? Math.ceil(-L.bend) + 2 : 0, _t = w ? le.current.surfacedDark : le.current.surfaced, yt = _t && _t !== "liquid" ? uo(_t, p, de, w, le.current.floating, le.current.amount) : void 0;
				yt && le.current.squircle && (yt.squircle = !0, yt.tint = T, lt?.apply(yt, T && so(T.color, T.alpha)));
				let bt = yt ? Math.ceil(2.5 * Math.max(J.frost, yt.frost ?? 0, yt.shadow.sigma)) + 2 : 0, xt = !yt && Ee?.frame ? co(w) : void 0, St = xt ? ce ? 14 : 26 : 0, Ct = (e) => Math.max(8, bt, St, Math.ceil(xe * (1 + e) - p / 2 + 2), Te, be, ft, mt, ye ? Math.ceil(Math.abs(ye)) + 10 : 0), z = (e) => Math.max(10, bt, St, Math.ceil(A * (1 + e) - h / 2 + 2), Te, Math.ceil(ft / 3), mt, ve ? Math.ceil(ve) + 10 : 0), wt = Ct(we), Tt = z(we), Et = Math.max(yt ? bt + yt.shadow.y : rt ? Math.round(de * Math.max(.8, st + .08) + 4) + (ft ? 8 : 0) : Tt, mt), B = Tt + (oe > 0 || se > 0 ? (24 - (Math.ceil(h) + Tt + Et) % 24) % 24 : 0), en = we ? {
					x: wt - Ct(0),
					top: Tt - z(0)
				} : void 0, tn = oe > 0 && !ce ? (128 - (Math.ceil(p) + 2 * wt) % 128) % 128 : 0, nn = `${wt + p / 2}px ${B + h / 2}px`, rn = Se === 1 && Ce === 1 ? "" : `${(1 / Se).toFixed(6)} ${(1 / Ce).toFixed(6)}`;
				(rn !== et || rn && nn !== tt) && (t.style.transformOrigin = tt = nn, t.style.scale = et = rn);
				let an = n.getBoundingClientRect(), on = K(fe.x), sn = de / 120, V = br(50.4, 62, on), cn = _ === null ? 999 : _ * (A / (h / 2)), ln = v ? v.map((e) => e * (A / (h / 2))) : void 0, { optics: H, covers: un } = le.current, U = un || yt?.kitLight !== void 0 ? at : 0, dn = U ? br(le.current.tint, Math.max(le.current.tint, .85), U) : le.current.tint, fn = U ? br(le.current.blur, Math.max(le.current.blur, 3), U) : le.current.blur, pn = K(w ? H?.dark?.tint ?? dn : dn);
				yt?.kitLight !== void 0 && (yt.kitLight = pn);
				let mn = Math.max(K(H?.light ?? 1, 0, 3), 1e-4), W = h * .34 * Ce * xr(0, .15, D) * (1 - xr(.8, 1, D)), hn = Math.hypot(A * Ce, ne * l * Se / 2) - A * Ce, gn = m ? j.flatMap((e, t) => {
					let n = Math.min(F[t]?.x ?? 0, 1.06), r = br(.35, 1, xr(0, Math.min(1, .55 + t * .05), n)), i = br(br(j[0].x, e.x, K(.5)), e.x, n);
					if (N(t, i - e.x, r, K(n)), n <= .001) return [];
					let a = de * .26 * xr(0, .15, n) * (1 - xr(.8, 1, n));
					return [{
						x: i,
						y: e.y + ie / 2,
						r: e.r * r,
						k: a * (1 - .6 * I)
					}];
				}) : void 0, _n = e ? /* @__PURE__ */ new Map() : void 0;
				return {
					left: -wt - n.clientLeft,
					top: -B - n.clientTop,
					width: p + 2 * wt + tn,
					height: h + B + Et,
					room: en,
					unit: sn,
					cx: wt + p / 2,
					cy: B + h / 2 - ie / 2,
					hx: ((p / 2 - ne / 2) * l + d * pe.x) * Se + ue / 2,
					hy: A * Ce + ie / 2,
					radius: cn,
					corners: ln,
					bodyX: -ne / 2 * l * Se + k * ue / 2,
					droplets: gn,
					droplet: !m && D > .001 ? {
						x: P * Se,
						r: A * Ce,
						k: br(W, Math.min(W, 4 * hn), I)
					} : void 0,
					bevel: (_ === null ? V : Math.min(V, cn / sn * 1.2)) * Math.max(.05, H?.bevel ?? 1),
					band: _ === null || g ? void 0 : V * .35 * Math.max(.05, H?.bendDepth ?? 1),
					face: yt,
					frame: xt,
					shadow: .12 * br(.55, 1, on) * Math.max(0, H?.shadow ?? 1) / mn,
					shadowSoftness: 34 * br(.6, 1, on) * Math.max(.05, H?.shadowSoftness ?? 1),
					shadowOffset: 22 * br(.5, 1, on) * Math.max(0, H?.shadowOffset ?? 1),
					shadowFlush: H?.shadowFlush,
					strength: mn,
					tune: H && {
						rim: H.rim,
						rimWidth: H.rimWidth,
						fresnel: H.fresnel,
						inner: H.inner,
						reflection: H.reflection,
						caustic: H.caustic,
						mirror: H.mirror,
						bendCurve: H.bendCurve,
						bendDepth: H.bendDepth,
						saturation: H.saturation,
						frostEdge: H.frostEdge
					},
					color: q(b[0], b[1], E),
					border: x ? q(x[0], x[1], E) : void 0,
					borderAlpha: f ? S : void 0,
					borderWidth: f ? H?.borderWidth : void 0,
					outline: f && C ? {
						...C,
						width: Math.max(0, H?.outlineWidth ?? 1)
					} : void 0,
					surface: y,
					edgeClear: .2,
					cursorLight: H?.cursorLight ?? !0,
					pointerLight: H?.pointerLight ?? !0,
					reflection: f ? {
						height: de,
						live: a,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - p) / 2 - wt,
								top: r.top + (r.height - h) / 2 - B,
								width: p + 2 * wt + tn,
								height: h + B + Et
							};
							wa(e, (i ? n.closest(i) : null) ?? document.body, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!s && e.matches(s),
								onStale: vt,
								seen: _n,
								origin: a,
								region: {
									left: a.left - t,
									top: a.top - t,
									right: a.left + a.width + t,
									bottom: a.top + a.height + t
								}
							});
						}
					} : void 0,
					refraction: f ? {
						front: !1,
						paint: (e, t, r) => {
							e.translate(wt, B);
							let c = Sr(y), l = c !== O.fill;
							O.fill = c;
							let u = (i ? n.closest(i) : null) ?? document.body, d = n.getBoundingClientRect(), f = d.left + (d.width - p) / 2, m = d.top + (d.height - h) / 2, g = e.canvas, _ = `${g.width}:${g.height}:${Math.round(f * 2)}:${Math.round(m * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, v = performance.now();
							O.ctx ||= O.canvas.getContext("2d");
							let b = {
								left: f - wt,
								top: m - B,
								right: f + p + wt,
								bottom: m + h + Et
							}, x = f - O.lx + scrollX - O.sx, S = m - O.ly + scrollY - O.sy, C = O.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > b.left && t.left < b.right && t.bottom > b.top && t.top < b.bottom;
							}), w = scrollX === O.sx && scrollY === O.sy ? C.every((e) => O.painted.includes(e)) : O.rigid && !C.length && !O.pins.some((e) => e.right > x - wt && e.left < x + p + wt && e.bottom > S - B && e.top < S + h + Et), T = !a && w && O.size === `${g.width}:${g.height}` && Math.abs(x) < .05 && Math.abs(S) < .05, E = e.getTransform(), ee = _ !== O.key, te = !a && O.ex + O.ey > 0 && w && E.a === O.a && E.d === O.d && x - wt > O.box.left - .05 && S - B > O.box.top - .05 && x + p + wt < O.box.right + .05 && S + h + Et < O.box.bottom + .05, D = O.scrolled;
							O.scrolled = !1, O.near !== R.near && (O.near = R.near, O.stale = !0);
							let ne = v - O.at > (a ? 12 : 120), re = T && D, ie = !1, ae = !!O.ctx && (O.stale || (te ? l : ee && !T || ne && !re));
							if (clearTimeout(O.timer), O.timer = 0, O.ctx && ae) {
								O.stale = !1, O.key = _, O.at = v, O.size = `${g.width}:${g.height}`, O.lx = f, O.ly = m, O.sx = scrollX, O.sy = scrollY;
								let e = a ? 0 : oe, t = a ? 0 : se, r = Math.round(e * E.a), i = Math.round(t * E.d);
								O.ex = r, O.ey = i, O.a = E.a, O.d = E.d, O.e = E.e, O.f = E.f, O.box = {
									left: -wt - e,
									top: -B - t,
									right: p + wt + e,
									bottom: h + Et + t
								};
								let c = {
									left: b.left - e,
									top: b.top - t,
									right: b.right + e,
									bottom: b.bottom + t
								};
								(O.canvas.width !== g.width + 2 * r || O.canvas.height !== g.height + 2 * i) && (O.canvas.width = g.width + 2 * r, O.canvas.height = g.height + 2 * i);
								let l = O.others < 4 || O.taken % 24 < 2;
								O.taken++, l || (O.notes.length = 0);
								let d = l ? function(e, t) {
									return da && (da.length = 0), _a = e, da = t, fa = 0, pa = !0, ma(document.documentElement.lang), document.fonts?.forEach((e) => {
										ma(e), ma(e.status);
									}), va ??= function() {
										let e = {};
										for (let [t, { value: n, get: r, set: i }] of Object.entries(Object.getOwnPropertyDescriptors(CanvasRenderingContext2D.prototype))) typeof n == "function" ? e[t] = (...e) => {
											ma(t);
											for (let t of e) ma(ga(t));
											return n.apply(_a, e);
										} : r && Object.defineProperty(e, t, {
											get: () => r.call(_a),
											set: (e) => {
												ma(t), ma(ga(e)), i?.call(_a, e);
											}
										});
										return e;
									}();
								}(O.ctx, O.notes) : O.ctx;
								d.setTransform(1, 0, 0, 1, 0, 0), d.clearRect(0, 0, O.canvas.width, O.canvas.height), d.setTransform(E.a, E.b, E.c, E.d, E.e + r, E.f + i);
								let y = {
									pinned: [],
									touched: !1,
									loose: !1,
									text: !1,
									within: {
										left: f,
										top: m,
										right: f + p,
										bottom: m + h
									}
								};
								wa(d, u, {
									origin: {
										left: f,
										top: m
									},
									region: c,
									pinnedIn: b,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!R.near?.includes(e) || !!s && e.matches(s),
									onStale: () => {
										O.stale = !0, R.dirty = !0, o.wake();
									},
									found: y,
									seen: _n
								}), ie = l && function() {
									let e = pa && da?.length === fa;
									return da && (da.length = fa), da = void 0, e;
								}(), l && (O.others = ie ? 0 : O.others + 1), ie || O.changes++, (le.current.covers || le.current.surfaced === "hybrid") && ct(y.text), lt && ht({
									x: E.e + r,
									y: E.f + i,
									a: E.a,
									d: E.d
								}), O.pinned = y.pinned, O.rigid = !y.loose, O.painted = [], O.pins = [];
								for (let e of y.touched ? y.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > b.left && t.left < b.right && t.bottom > b.top && t.top < b.bottom && (O.painted.push(e), O.pins.push({
										left: t.left - f,
										top: t.top - m,
										right: t.right - f,
										bottom: t.bottom - m
									}));
								}
							}
							let ce = te && !ae, ue = ce ? -Math.round(O.ex + O.a * x + O.e - E.e) : -O.ex, k = ce ? -Math.round(O.ey + O.d * S + O.f - E.f) : -O.ey, de = `${g.width}:${g.height}:${ue}:${k}`, A = de !== O.read;
							O.read = de;
							let fe = l || A || ae && !ie;
							return (fe || !r) && (e.fillStyle = c, e.fillRect(-wt, -B, p + 2 * wt + tn, h + B + Et), e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.drawImage(O.canvas, ue, k), e.restore()), (ce ? !T || !D && v - O.at > 120 : re && ne && !ae) && function(e, t) {
								let n = () => {
									let r = Math.max(mo, ho + 120) - performance.now();
									if (r > 0) return e(window.setTimeout(n, r));
									mo = performance.now() + 50, e(0), t();
								};
								e(window.setTimeout(n, 120));
							}((e) => O.timer = e, () => {
								O.stale = !0, R.repaint = !0, o.wake();
							}), ce && A && (ho = v), fe || ie && "same";
						},
						refract: br(44, 37, on) * Math.max(0, H?.refraction ?? 1),
						magnify: Math.max(0, H?.magnify ?? 0),
						dispersion: Math.max(0, H?.dispersion ?? .12),
						blurCenter: Math.max(0, H?.clearBlur ?? .35),
						blurEdge: Math.max(0, H?.clearBlurEdge ?? 2.2),
						frost: yt ? 0 : pn,
						blur: yt ? yt.frost ?? J.frost : fn,
						blurMix: H?.frostMix,
						radial: H?.bendMode === "radial" ? .065 * Math.max(0, H?.refraction ?? 1) : void 0,
						bezel: L
					} : void 0,
					screenX: an.left + an.width / 2,
					screenY: an.top + an.height / 2,
					scale: an.width / Math.max(p * Se, .001)
				};
			},
			drawn: () => {
				re || (re = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, re || delete n.dataset.glassTone, R.grow = 1;
			}
		}, _t = () => n.matches(":disabled, [aria-disabled='true']"), vt = () => {
			R.dirty = !0, o.wake();
		};
		ue.current = vt, A.current = () => {
			u && !n.matches(":disabled") && (g && ae.current === "merged" && ge.x >= .15 ? Se = !0 : Ce(), vt());
		}, k.current = () => {
			u && !n.matches(":disabled") && (ne && (pe.v += 24, me.v += 20), be = Math.max(0, de.current ?? .16), o.light(R), vt());
		}, fo.set(n, () => {
			o.light(R), vt();
		}), po.set(n, (e, t, n) => {
			nt !== n && (R.dirty = !0), nt = n, R.pulled = {
				x: 0,
				y: 0,
				sx: e,
				sy: t
			}, R.repaint = !0, o.wake();
		});
		let yt = () => {
			fo.delete(n), po.delete(n);
		}, bt = () => {
			u && !_t() && (D = !0, o.wake());
		}, xt = () => {
			D = !1, o.wake();
		}, St = (e) => {
			u && e.pointerType === "mouse" && !_t() && (ne = !0, vt());
		}, Ct = () => {
			D = !1, ne = !1, vt();
		}, z = (c ? n.closest(c) : null) ?? n;
		z !== n && (R.pressArea = z), z.addEventListener("pointerdown", bt), z.addEventListener("pointerup", xt), z.addEventListener("pointercancel", xt), z.addEventListener("pointerenter", St), z.addEventListener("pointerleave", Ct);
		let wt = new IntersectionObserver((e) => {
			let t = e[e.length - 1];
			R.visible = t.isIntersecting;
			let { width: n, height: r } = t.boundingClientRect;
			f && R.parts && !R.parts.includes("pass") && n * r * Math.min(window.devicePixelRatio || 1, 2) ** 2 >= 12e4 && o.prepare(R.parts = [...R.parts, "pass"]), vt();
		});
		wt.observe(n);
		let Tt = new ResizeObserver(vt);
		Tt.observe(n), n.addEventListener("glass-measure", vt);
		let Et = new MutationObserver(vt);
		Et.observe(n, {
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		let B = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) O.scrolled = !0;
			else if (r.contains(n)) O.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			R.repaint = !0, o.wake();
		};
		f && addEventListener("scroll", B, {
			passive: !0,
			capture: !0
		});
		let en = [];
		if (f) {
			let { surfaced: e, surfacedDark: t, optics: r, squircle: i, restHeight: a } = le.current, s = !1;
			if (e === "hybrid") {
				let [e, t, r] = o.resolveColor(wr(n.parentElement));
				s = .2126 * e + .7152 * t + .0722 * r <= .5;
			}
			let c = s ? t : e, l = !!c && c !== "liquid";
			l ? en.push("face") : r?.frame && en.push("frame"), l && s && en.push("lit"), !l && r?.bendMode && r.bendMode !== "edge" && en.push("bend"), (i || r?.frame || r?.bendMode || a !== void 0) && en.push("pass");
		}
		let tn = ae.current === "merged" && !!n.querySelector(":scope > :is([data-glass-drop=\"beside\"], [data-glass-drop=\"above\"])");
		return R.parts = ae.current === "apart" || tn ? [...en, "drops"] : en, o.add(R), ae.current === "merged" && !tn && o.prepare([...en, "drops"], !0), () => {
			o.remove(R), clearTimeout(O.timer), clearTimeout(st), clearTimeout(ft), r.clearRect(0, 0, t.width, t.height), wt.disconnect(), Tt.disconnect(), n.removeEventListener("glass-measure", vt), Et.disconnect(), removeEventListener("scroll", B, { capture: !0 }), z.removeEventListener("pointerdown", bt), z.removeEventListener("pointerup", xt), z.removeEventListener("pointercancel", xt), z.removeEventListener("pointerenter", St), z.removeEventListener("pointerleave", Ct), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of j) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", ue.current = null, k.current = null, A.current = null, yt();
		};
	}, [
		e,
		i,
		a,
		oe,
		se,
		ce,
		s,
		c,
		l,
		u,
		d,
		m
	]), /* @__PURE__ */ W.jsxs(W.Fragment, { children: [/* @__PURE__ */ W.jsx(vo, {}), /* @__PURE__ */ W.jsx("canvas", {
		ref: ie,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: -1,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// src/components/liquid-glass/glass-button.tsx
var bo = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, xo = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function So({ children: e, material: t = "clear", surface: n, size: r = "md", icon: i, iconPosition: a = "end", tint: o, pull: s = !0, asChild: c = !1, tempo: l, className: u = "", type: d = "button", ...f }) {
	let p = c ? `${V.Children.only(e).props.className ?? ""} ${u}` : u, m = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(p) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${bo[r]} ${xo[t]}`, h = ao(n, o === void 0 && !p.includes("--glass-tint") ? "hybrid" : "liquid"), g = (e) => /* @__PURE__ */ W.jsxs(W.Fragment, { children: [
		/* @__PURE__ */ W.jsx(yo, {
			material: t,
			surface: h,
			tint: o,
			pull: s
		}),
		i && a === "start" && /* @__PURE__ */ W.jsx(_o, { children: i }),
		/* @__PURE__ */ W.jsx(_o, { children: e }),
		i && a === "end" && /* @__PURE__ */ W.jsx(_o, { children: i })
	] });
	if (c) {
		let t = V.Children.only(e);
		return V.cloneElement(t, {
			...f,
			"data-glass-host": "",
			"data-glass-tempo": l,
			className: `${m} ${t.props.className ?? ""} ${u}`
		}, g(t.props.children));
	}
	return /* @__PURE__ */ W.jsx(ur, {
		"data-glass-host": "",
		"data-glass-tempo": l,
		type: d,
		className: `${m} ${u}`,
		...f,
		children: g(e)
	});
}
function Co(e, t) {
	let n = document.createElement("span");
	n.className = "glass-host", e.replaceWith(n);
	let r = e.textContent ?? "", i = e.getAttribute("href") ?? "#";
	h.createRoot(n).render(/* @__PURE__ */ W.jsx(So, {
		asChild: !0,
		size: t.size,
		material: t.tinted ? "tinted" : "clear",
		className: t.tinted ? "bg-[#ec5c39] text-white" : "",
		children: /* @__PURE__ */ W.jsx("a", {
			href: i,
			children: r
		})
	}));
}
function r() {
	document.querySelectorAll("a.glass-cta").forEach((e) => Co(e, {
		size: "lg",
		tinted: !0
	})), document.querySelectorAll(".home-hero-actions a").forEach((e, t) => Co(e, {
		size: "xl",
		tinted: t === 3
	})), document.documentElement.classList.add("glass-ready");
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", r) : r();
