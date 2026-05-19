var Rx = Object.defineProperty;
var Vx = (i, a, l) =>
  a in i
    ? Rx(i, a, { enumerable: !0, configurable: !0, writable: !0, value: l })
    : (i[a] = l);
var it = (i, a, l) => Vx(i, typeof a != "symbol" ? a + "" : a, l);
(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) o(c);
  new MutationObserver((c) => {
    for (const h of c)
      if (h.type === "childList")
        for (const f of h.addedNodes)
          f.tagName === "LINK" && f.rel === "modulepreload" && o(f);
  }).observe(document, { childList: !0, subtree: !0 });
  function l(c) {
    const h = {};
    return (
      c.integrity && (h.integrity = c.integrity),
      c.referrerPolicy && (h.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (h.credentials = "include")
        : c.crossOrigin === "anonymous"
          ? (h.credentials = "omit")
          : (h.credentials = "same-origin"),
      h
    );
  }
  function o(c) {
    if (c.ep) return;
    c.ep = !0;
    const h = l(c);
    fetch(c.href, h);
  }
})();
function _x(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default")
    ? i.default
    : i;
}
var Xu = { exports: {} },
  ds = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var vp;
function Lx() {
  if (vp) return ds;
  vp = 1;
  var i = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.fragment");
  function l(o, c, h) {
    var f = null;
    if (
      (h !== void 0 && (f = "" + h),
      c.key !== void 0 && (f = "" + c.key),
      "key" in c)
    ) {
      h = {};
      for (var m in c) m !== "key" && (h[m] = c[m]);
    } else h = c;
    return (
      (c = h.ref),
      { $$typeof: i, type: o, key: f, ref: c !== void 0 ? c : null, props: h }
    );
  }
  return ((ds.Fragment = a), (ds.jsx = l), (ds.jsxs = l), ds);
}
var xp;
function Bx() {
  return (xp || ((xp = 1), (Xu.exports = Lx())), Xu.exports);
}
var p = Bx(),
  Qu = { exports: {} },
  ut = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var bp;
function kx() {
  if (bp) return ut;
  bp = 1;
  var i = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.portal"),
    l = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    h = Symbol.for("react.consumer"),
    f = Symbol.for("react.context"),
    m = Symbol.for("react.forward_ref"),
    y = Symbol.for("react.suspense"),
    g = Symbol.for("react.memo"),
    x = Symbol.for("react.lazy"),
    b = Symbol.for("react.activity"),
    S = Symbol.iterator;
  function M(A) {
    return A === null || typeof A != "object"
      ? null
      : ((A = (S && A[S]) || A["@@iterator"]),
        typeof A == "function" ? A : null);
  }
  var w = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    C = Object.assign,
    V = {};
  function _(A, k, Z) {
    ((this.props = A),
      (this.context = k),
      (this.refs = V),
      (this.updater = Z || w));
  }
  ((_.prototype.isReactComponent = {}),
    (_.prototype.setState = function (A, k) {
      if (typeof A != "object" && typeof A != "function" && A != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, A, k, "setState");
    }),
    (_.prototype.forceUpdate = function (A) {
      this.updater.enqueueForceUpdate(this, A, "forceUpdate");
    }));
  function q() {}
  q.prototype = _.prototype;
  function H(A, k, Z) {
    ((this.props = A),
      (this.context = k),
      (this.refs = V),
      (this.updater = Z || w));
  }
  var Y = (H.prototype = new q());
  ((Y.constructor = H), C(Y, _.prototype), (Y.isPureReactComponent = !0));
  var Q = Array.isArray;
  function nt() {}
  var J = { H: null, A: null, T: null, S: null },
    F = Object.prototype.hasOwnProperty;
  function W(A, k, Z) {
    var P = Z.ref;
    return {
      $$typeof: i,
      type: A,
      key: k,
      ref: P !== void 0 ? P : null,
      props: Z,
    };
  }
  function tt(A, k) {
    return W(A.type, k, A.props);
  }
  function ot(A) {
    return typeof A == "object" && A !== null && A.$$typeof === i;
  }
  function yt(A) {
    var k = { "=": "=0", ":": "=2" };
    return (
      "$" +
      A.replace(/[=:]/g, function (Z) {
        return k[Z];
      })
    );
  }
  var Bt = /\/+/g;
  function Yt(A, k) {
    return typeof A == "object" && A !== null && A.key != null
      ? yt("" + A.key)
      : k.toString(36);
  }
  function kt(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (
          (typeof A.status == "string"
            ? A.then(nt, nt)
            : ((A.status = "pending"),
              A.then(
                function (k) {
                  A.status === "pending" &&
                    ((A.status = "fulfilled"), (A.value = k));
                },
                function (k) {
                  A.status === "pending" &&
                    ((A.status = "rejected"), (A.reason = k));
                },
              )),
          A.status)
        ) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function R(A, k, Z, P, lt) {
    var ct = typeof A;
    (ct === "undefined" || ct === "boolean") && (A = null);
    var bt = !1;
    if (A === null) bt = !0;
    else
      switch (ct) {
        case "bigint":
        case "string":
        case "number":
          bt = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case i:
            case a:
              bt = !0;
              break;
            case x:
              return ((bt = A._init), R(bt(A._payload), k, Z, P, lt));
          }
      }
    if (bt)
      return (
        (lt = lt(A)),
        (bt = P === "" ? "." + Yt(A, 0) : P),
        Q(lt)
          ? ((Z = ""),
            bt != null && (Z = bt.replace(Bt, "$&/") + "/"),
            R(lt, k, Z, "", function (ba) {
              return ba;
            }))
          : lt != null &&
            (ot(lt) &&
              (lt = tt(
                lt,
                Z +
                  (lt.key == null || (A && A.key === lt.key)
                    ? ""
                    : ("" + lt.key).replace(Bt, "$&/") + "/") +
                  bt,
              )),
            k.push(lt)),
        1
      );
    bt = 0;
    var Gt = P === "" ? "." : P + ":";
    if (Q(A))
      for (var Ct = 0; Ct < A.length; Ct++)
        ((P = A[Ct]), (ct = Gt + Yt(P, Ct)), (bt += R(P, k, Z, ct, lt)));
    else if (((Ct = M(A)), typeof Ct == "function"))
      for (A = Ct.call(A), Ct = 0; !(P = A.next()).done; )
        ((P = P.value), (ct = Gt + Yt(P, Ct++)), (bt += R(P, k, Z, ct, lt)));
    else if (ct === "object") {
      if (typeof A.then == "function") return R(kt(A), k, Z, P, lt);
      throw (
        (k = String(A)),
        Error(
          "Objects are not valid as a React child (found: " +
            (k === "[object Object]"
              ? "object with keys {" + Object.keys(A).join(", ") + "}"
              : k) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return bt;
  }
  function X(A, k, Z) {
    if (A == null) return A;
    var P = [],
      lt = 0;
    return (
      R(A, P, "", "", function (ct) {
        return k.call(Z, ct, lt++);
      }),
      P
    );
  }
  function K(A) {
    if (A._status === -1) {
      var k = A._result;
      ((k = k()),
        k.then(
          function (Z) {
            (A._status === 0 || A._status === -1) &&
              ((A._status = 1), (A._result = Z));
          },
          function (Z) {
            (A._status === 0 || A._status === -1) &&
              ((A._status = 2), (A._result = Z));
          },
        ),
        A._status === -1 && ((A._status = 0), (A._result = k)));
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var rt =
      typeof reportError == "function"
        ? reportError
        : function (A) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var k = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof A == "object" &&
                  A !== null &&
                  typeof A.message == "string"
                    ? String(A.message)
                    : String(A),
                error: A,
              });
              if (!window.dispatchEvent(k)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", A);
              return;
            }
            console.error(A);
          },
    dt = {
      map: X,
      forEach: function (A, k, Z) {
        X(
          A,
          function () {
            k.apply(this, arguments);
          },
          Z,
        );
      },
      count: function (A) {
        var k = 0;
        return (
          X(A, function () {
            k++;
          }),
          k
        );
      },
      toArray: function (A) {
        return (
          X(A, function (k) {
            return k;
          }) || []
        );
      },
      only: function (A) {
        if (!ot(A))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return A;
      },
    };
  return (
    (ut.Activity = b),
    (ut.Children = dt),
    (ut.Component = _),
    (ut.Fragment = l),
    (ut.Profiler = c),
    (ut.PureComponent = H),
    (ut.StrictMode = o),
    (ut.Suspense = y),
    (ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J),
    (ut.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (A) {
        return J.H.useMemoCache(A);
      },
    }),
    (ut.cache = function (A) {
      return function () {
        return A.apply(null, arguments);
      };
    }),
    (ut.cacheSignal = function () {
      return null;
    }),
    (ut.cloneElement = function (A, k, Z) {
      if (A == null)
        throw Error(
          "The argument must be a React element, but you passed " + A + ".",
        );
      var P = C({}, A.props),
        lt = A.key;
      if (k != null)
        for (ct in (k.key !== void 0 && (lt = "" + k.key), k))
          !F.call(k, ct) ||
            ct === "key" ||
            ct === "__self" ||
            ct === "__source" ||
            (ct === "ref" && k.ref === void 0) ||
            (P[ct] = k[ct]);
      var ct = arguments.length - 2;
      if (ct === 1) P.children = Z;
      else if (1 < ct) {
        for (var bt = Array(ct), Gt = 0; Gt < ct; Gt++)
          bt[Gt] = arguments[Gt + 2];
        P.children = bt;
      }
      return W(A.type, lt, P);
    }),
    (ut.createContext = function (A) {
      return (
        (A = {
          $$typeof: f,
          _currentValue: A,
          _currentValue2: A,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (A.Provider = A),
        (A.Consumer = { $$typeof: h, _context: A }),
        A
      );
    }),
    (ut.createElement = function (A, k, Z) {
      var P,
        lt = {},
        ct = null;
      if (k != null)
        for (P in (k.key !== void 0 && (ct = "" + k.key), k))
          F.call(k, P) &&
            P !== "key" &&
            P !== "__self" &&
            P !== "__source" &&
            (lt[P] = k[P]);
      var bt = arguments.length - 2;
      if (bt === 1) lt.children = Z;
      else if (1 < bt) {
        for (var Gt = Array(bt), Ct = 0; Ct < bt; Ct++)
          Gt[Ct] = arguments[Ct + 2];
        lt.children = Gt;
      }
      if (A && A.defaultProps)
        for (P in ((bt = A.defaultProps), bt))
          lt[P] === void 0 && (lt[P] = bt[P]);
      return W(A, ct, lt);
    }),
    (ut.createRef = function () {
      return { current: null };
    }),
    (ut.forwardRef = function (A) {
      return { $$typeof: m, render: A };
    }),
    (ut.isValidElement = ot),
    (ut.lazy = function (A) {
      return { $$typeof: x, _payload: { _status: -1, _result: A }, _init: K };
    }),
    (ut.memo = function (A, k) {
      return { $$typeof: g, type: A, compare: k === void 0 ? null : k };
    }),
    (ut.startTransition = function (A) {
      var k = J.T,
        Z = {};
      J.T = Z;
      try {
        var P = A(),
          lt = J.S;
        (lt !== null && lt(Z, P),
          typeof P == "object" &&
            P !== null &&
            typeof P.then == "function" &&
            P.then(nt, rt));
      } catch (ct) {
        rt(ct);
      } finally {
        (k !== null && Z.types !== null && (k.types = Z.types), (J.T = k));
      }
    }),
    (ut.unstable_useCacheRefresh = function () {
      return J.H.useCacheRefresh();
    }),
    (ut.use = function (A) {
      return J.H.use(A);
    }),
    (ut.useActionState = function (A, k, Z) {
      return J.H.useActionState(A, k, Z);
    }),
    (ut.useCallback = function (A, k) {
      return J.H.useCallback(A, k);
    }),
    (ut.useContext = function (A) {
      return J.H.useContext(A);
    }),
    (ut.useDebugValue = function () {}),
    (ut.useDeferredValue = function (A, k) {
      return J.H.useDeferredValue(A, k);
    }),
    (ut.useEffect = function (A, k) {
      return J.H.useEffect(A, k);
    }),
    (ut.useEffectEvent = function (A) {
      return J.H.useEffectEvent(A);
    }),
    (ut.useId = function () {
      return J.H.useId();
    }),
    (ut.useImperativeHandle = function (A, k, Z) {
      return J.H.useImperativeHandle(A, k, Z);
    }),
    (ut.useInsertionEffect = function (A, k) {
      return J.H.useInsertionEffect(A, k);
    }),
    (ut.useLayoutEffect = function (A, k) {
      return J.H.useLayoutEffect(A, k);
    }),
    (ut.useMemo = function (A, k) {
      return J.H.useMemo(A, k);
    }),
    (ut.useOptimistic = function (A, k) {
      return J.H.useOptimistic(A, k);
    }),
    (ut.useReducer = function (A, k, Z) {
      return J.H.useReducer(A, k, Z);
    }),
    (ut.useRef = function (A) {
      return J.H.useRef(A);
    }),
    (ut.useState = function (A) {
      return J.H.useState(A);
    }),
    (ut.useSyncExternalStore = function (A, k, Z) {
      return J.H.useSyncExternalStore(A, k, Z);
    }),
    (ut.useTransition = function () {
      return J.H.useTransition();
    }),
    (ut.version = "19.2.4"),
    ut
  );
}
var Sp;
function kc() {
  return (Sp || ((Sp = 1), (Qu.exports = kx())), Qu.exports);
}
var G = kc();
const I0 = _x(G);
var Ku = { exports: {} },
  ms = {},
  Zu = { exports: {} },
  Ju = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Tp;
function Ux() {
  return (
    Tp ||
      ((Tp = 1),
      (function (i) {
        function a(R, X) {
          var K = R.length;
          R.push(X);
          t: for (; 0 < K; ) {
            var rt = (K - 1) >>> 1,
              dt = R[rt];
            if (0 < c(dt, X)) ((R[rt] = X), (R[K] = dt), (K = rt));
            else break t;
          }
        }
        function l(R) {
          return R.length === 0 ? null : R[0];
        }
        function o(R) {
          if (R.length === 0) return null;
          var X = R[0],
            K = R.pop();
          if (K !== X) {
            R[0] = K;
            t: for (var rt = 0, dt = R.length, A = dt >>> 1; rt < A; ) {
              var k = 2 * (rt + 1) - 1,
                Z = R[k],
                P = k + 1,
                lt = R[P];
              if (0 > c(Z, K))
                P < dt && 0 > c(lt, Z)
                  ? ((R[rt] = lt), (R[P] = K), (rt = P))
                  : ((R[rt] = Z), (R[k] = K), (rt = k));
              else if (P < dt && 0 > c(lt, K))
                ((R[rt] = lt), (R[P] = K), (rt = P));
              else break t;
            }
          }
          return X;
        }
        function c(R, X) {
          var K = R.sortIndex - X.sortIndex;
          return K !== 0 ? K : R.id - X.id;
        }
        if (
          ((i.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var h = performance;
          i.unstable_now = function () {
            return h.now();
          };
        } else {
          var f = Date,
            m = f.now();
          i.unstable_now = function () {
            return f.now() - m;
          };
        }
        var y = [],
          g = [],
          x = 1,
          b = null,
          S = 3,
          M = !1,
          w = !1,
          C = !1,
          V = !1,
          _ = typeof setTimeout == "function" ? setTimeout : null,
          q = typeof clearTimeout == "function" ? clearTimeout : null,
          H = typeof setImmediate < "u" ? setImmediate : null;
        function Y(R) {
          for (var X = l(g); X !== null; ) {
            if (X.callback === null) o(g);
            else if (X.startTime <= R)
              (o(g), (X.sortIndex = X.expirationTime), a(y, X));
            else break;
            X = l(g);
          }
        }
        function Q(R) {
          if (((C = !1), Y(R), !w))
            if (l(y) !== null) ((w = !0), nt || ((nt = !0), yt()));
            else {
              var X = l(g);
              X !== null && kt(Q, X.startTime - R);
            }
        }
        var nt = !1,
          J = -1,
          F = 5,
          W = -1;
        function tt() {
          return V ? !0 : !(i.unstable_now() - W < F);
        }
        function ot() {
          if (((V = !1), nt)) {
            var R = i.unstable_now();
            W = R;
            var X = !0;
            try {
              t: {
                ((w = !1), C && ((C = !1), q(J), (J = -1)), (M = !0));
                var K = S;
                try {
                  e: {
                    for (
                      Y(R), b = l(y);
                      b !== null && !(b.expirationTime > R && tt());
                    ) {
                      var rt = b.callback;
                      if (typeof rt == "function") {
                        ((b.callback = null), (S = b.priorityLevel));
                        var dt = rt(b.expirationTime <= R);
                        if (((R = i.unstable_now()), typeof dt == "function")) {
                          ((b.callback = dt), Y(R), (X = !0));
                          break e;
                        }
                        (b === l(y) && o(y), Y(R));
                      } else o(y);
                      b = l(y);
                    }
                    if (b !== null) X = !0;
                    else {
                      var A = l(g);
                      (A !== null && kt(Q, A.startTime - R), (X = !1));
                    }
                  }
                  break t;
                } finally {
                  ((b = null), (S = K), (M = !1));
                }
                X = void 0;
              }
            } finally {
              X ? yt() : (nt = !1);
            }
          }
        }
        var yt;
        if (typeof H == "function")
          yt = function () {
            H(ot);
          };
        else if (typeof MessageChannel < "u") {
          var Bt = new MessageChannel(),
            Yt = Bt.port2;
          ((Bt.port1.onmessage = ot),
            (yt = function () {
              Yt.postMessage(null);
            }));
        } else
          yt = function () {
            _(ot, 0);
          };
        function kt(R, X) {
          J = _(function () {
            R(i.unstable_now());
          }, X);
        }
        ((i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (R) {
            R.callback = null;
          }),
          (i.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (F = 0 < R ? Math.floor(1e3 / R) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return S;
          }),
          (i.unstable_next = function (R) {
            switch (S) {
              case 1:
              case 2:
              case 3:
                var X = 3;
                break;
              default:
                X = S;
            }
            var K = S;
            S = X;
            try {
              return R();
            } finally {
              S = K;
            }
          }),
          (i.unstable_requestPaint = function () {
            V = !0;
          }),
          (i.unstable_runWithPriority = function (R, X) {
            switch (R) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                R = 3;
            }
            var K = S;
            S = R;
            try {
              return X();
            } finally {
              S = K;
            }
          }),
          (i.unstable_scheduleCallback = function (R, X, K) {
            var rt = i.unstable_now();
            switch (
              (typeof K == "object" && K !== null
                ? ((K = K.delay),
                  (K = typeof K == "number" && 0 < K ? rt + K : rt))
                : (K = rt),
              R)
            ) {
              case 1:
                var dt = -1;
                break;
              case 2:
                dt = 250;
                break;
              case 5:
                dt = 1073741823;
                break;
              case 4:
                dt = 1e4;
                break;
              default:
                dt = 5e3;
            }
            return (
              (dt = K + dt),
              (R = {
                id: x++,
                callback: X,
                priorityLevel: R,
                startTime: K,
                expirationTime: dt,
                sortIndex: -1,
              }),
              K > rt
                ? ((R.sortIndex = K),
                  a(g, R),
                  l(y) === null &&
                    R === l(g) &&
                    (C ? (q(J), (J = -1)) : (C = !0), kt(Q, K - rt)))
                : ((R.sortIndex = dt),
                  a(y, R),
                  w || M || ((w = !0), nt || ((nt = !0), yt()))),
              R
            );
          }),
          (i.unstable_shouldYield = tt),
          (i.unstable_wrapCallback = function (R) {
            var X = S;
            return function () {
              var K = S;
              S = X;
              try {
                return R.apply(this, arguments);
              } finally {
                S = K;
              }
            };
          }));
      })(Ju)),
    Ju
  );
}
var wp;
function Hx() {
  return (wp || ((wp = 1), (Zu.exports = Ux())), Zu.exports);
}
var Fu = { exports: {} },
  ue = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ap;
function qx() {
  if (Ap) return ue;
  Ap = 1;
  var i = kc();
  function a(y) {
    var g = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        g += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return (
      "Minified React error #" +
      y +
      "; visit " +
      g +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function l() {}
  var o = {
      d: {
        f: l,
        r: function () {
          throw Error(a(522));
        },
        D: l,
        C: l,
        L: l,
        m: l,
        X: l,
        S: l,
        M: l,
      },
      p: 0,
      findDOMNode: null,
    },
    c = Symbol.for("react.portal");
  function h(y, g, x) {
    var b =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: b == null ? null : "" + b,
      children: y,
      containerInfo: g,
      implementation: x,
    };
  }
  var f = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(y, g) {
    if (y === "font") return "";
    if (typeof g == "string") return g === "use-credentials" ? g : "";
  }
  return (
    (ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (ue.createPortal = function (y, g) {
      var x =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!g || (g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11))
        throw Error(a(299));
      return h(y, g, null, x);
    }),
    (ue.flushSync = function (y) {
      var g = f.T,
        x = o.p;
      try {
        if (((f.T = null), (o.p = 2), y)) return y();
      } finally {
        ((f.T = g), (o.p = x), o.d.f());
      }
    }),
    (ue.preconnect = function (y, g) {
      typeof y == "string" &&
        (g
          ? ((g = g.crossOrigin),
            (g =
              typeof g == "string"
                ? g === "use-credentials"
                  ? g
                  : ""
                : void 0))
          : (g = null),
        o.d.C(y, g));
    }),
    (ue.prefetchDNS = function (y) {
      typeof y == "string" && o.d.D(y);
    }),
    (ue.preinit = function (y, g) {
      if (typeof y == "string" && g && typeof g.as == "string") {
        var x = g.as,
          b = m(x, g.crossOrigin),
          S = typeof g.integrity == "string" ? g.integrity : void 0,
          M = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
        x === "style"
          ? o.d.S(y, typeof g.precedence == "string" ? g.precedence : void 0, {
              crossOrigin: b,
              integrity: S,
              fetchPriority: M,
            })
          : x === "script" &&
            o.d.X(y, {
              crossOrigin: b,
              integrity: S,
              fetchPriority: M,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
      }
    }),
    (ue.preinitModule = function (y, g) {
      if (typeof y == "string")
        if (typeof g == "object" && g !== null) {
          if (g.as == null || g.as === "script") {
            var x = m(g.as, g.crossOrigin);
            o.d.M(y, {
              crossOrigin: x,
              integrity: typeof g.integrity == "string" ? g.integrity : void 0,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
          }
        } else g == null && o.d.M(y);
    }),
    (ue.preload = function (y, g) {
      if (
        typeof y == "string" &&
        typeof g == "object" &&
        g !== null &&
        typeof g.as == "string"
      ) {
        var x = g.as,
          b = m(x, g.crossOrigin);
        o.d.L(y, x, {
          crossOrigin: b,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          type: typeof g.type == "string" ? g.type : void 0,
          fetchPriority:
            typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
          referrerPolicy:
            typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
          imageSrcSet:
            typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
          imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
          media: typeof g.media == "string" ? g.media : void 0,
        });
      }
    }),
    (ue.preloadModule = function (y, g) {
      if (typeof y == "string")
        if (g) {
          var x = m(g.as, g.crossOrigin);
          o.d.m(y, {
            as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
            crossOrigin: x,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          });
        } else o.d.m(y);
    }),
    (ue.requestFormReset = function (y) {
      o.d.r(y);
    }),
    (ue.unstable_batchedUpdates = function (y, g) {
      return y(g);
    }),
    (ue.useFormState = function (y, g, x) {
      return f.H.useFormState(y, g, x);
    }),
    (ue.useFormStatus = function () {
      return f.H.useHostTransitionStatus();
    }),
    (ue.version = "19.2.4"),
    ue
  );
}
var Ep;
function Yx() {
  if (Ep) return Fu.exports;
  Ep = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (a) {
        console.error(a);
      }
  }
  return (i(), (Fu.exports = qx()), Fu.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Mp;
function Gx() {
  if (Mp) return ms;
  Mp = 1;
  var i = Hx(),
    a = kc(),
    l = Yx();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function h(t) {
    var e = t,
      n = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do ((e = t), (e.flags & 4098) !== 0 && (n = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? n : null;
  }
  function f(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (h(t) !== t) throw Error(o(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = h(t)), e === null)) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var n = t, s = e; ; ) {
      var r = n.return;
      if (r === null) break;
      var u = r.alternate;
      if (u === null) {
        if (((s = r.return), s !== null)) {
          n = s;
          continue;
        }
        break;
      }
      if (r.child === u.child) {
        for (u = r.child; u; ) {
          if (u === n) return (y(r), t);
          if (u === s) return (y(r), e);
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) ((n = r), (s = u));
      else {
        for (var d = !1, v = r.child; v; ) {
          if (v === n) {
            ((d = !0), (n = r), (s = u));
            break;
          }
          if (v === s) {
            ((d = !0), (s = r), (n = u));
            break;
          }
          v = v.sibling;
        }
        if (!d) {
          for (v = u.child; v; ) {
            if (v === n) {
              ((d = !0), (n = u), (s = r));
              break;
            }
            if (v === s) {
              ((d = !0), (s = u), (n = r));
              break;
            }
            v = v.sibling;
          }
          if (!d) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? t : e;
  }
  function x(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((e = x(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var b = Object.assign,
    S = Symbol.for("react.element"),
    M = Symbol.for("react.transitional.element"),
    w = Symbol.for("react.portal"),
    C = Symbol.for("react.fragment"),
    V = Symbol.for("react.strict_mode"),
    _ = Symbol.for("react.profiler"),
    q = Symbol.for("react.consumer"),
    H = Symbol.for("react.context"),
    Y = Symbol.for("react.forward_ref"),
    Q = Symbol.for("react.suspense"),
    nt = Symbol.for("react.suspense_list"),
    J = Symbol.for("react.memo"),
    F = Symbol.for("react.lazy"),
    W = Symbol.for("react.activity"),
    tt = Symbol.for("react.memo_cache_sentinel"),
    ot = Symbol.iterator;
  function yt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (ot && t[ot]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Bt = Symbol.for("react.client.reference");
  function Yt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Bt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case C:
        return "Fragment";
      case _:
        return "Profiler";
      case V:
        return "StrictMode";
      case Q:
        return "Suspense";
      case nt:
        return "SuspenseList";
      case W:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case w:
          return "Portal";
        case H:
          return t.displayName || "Context";
        case q:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case J:
          return (
            (e = t.displayName || null),
            e !== null ? e : Yt(t.type) || "Memo"
          );
        case F:
          ((e = t._payload), (t = t._init));
          try {
            return Yt(t(e));
          } catch {}
      }
    return null;
  }
  var kt = Array.isArray,
    R = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    X = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    K = { pending: !1, data: null, method: null, action: null },
    rt = [],
    dt = -1;
  function A(t) {
    return { current: t };
  }
  function k(t) {
    0 > dt || ((t.current = rt[dt]), (rt[dt] = null), dt--);
  }
  function Z(t, e) {
    (dt++, (rt[dt] = t.current), (t.current = e));
  }
  var P = A(null),
    lt = A(null),
    ct = A(null),
    bt = A(null);
  function Gt(t, e) {
    switch ((Z(ct, e), Z(lt, t), Z(P, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? qm(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = qm(e)), (t = Ym(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (k(P), Z(P, t));
  }
  function Ct() {
    (k(P), k(lt), k(ct));
  }
  function ba(t) {
    t.memoizedState !== null && Z(bt, t);
    var e = P.current,
      n = Ym(e, t.type);
    e !== n && (Z(lt, t), Z(P, n));
  }
  function Rs(t) {
    (lt.current === t && (k(P), k(lt)),
      bt.current === t && (k(bt), (us._currentValue = K)));
  }
  var Mo, yf;
  function ei(t) {
    if (Mo === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        ((Mo = (e && e[1]) || ""),
          (yf =
            -1 <
            n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Mo +
      t +
      yf
    );
  }
  var No = !1;
  function jo(t, e) {
    if (!t || No) return "";
    No = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var s = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var U = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(U.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(U, []);
                } catch (O) {
                  var z = O;
                }
                Reflect.construct(t, [], U);
              } else {
                try {
                  U.call();
                } catch (O) {
                  z = O;
                }
                t.call(U.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (O) {
                z = O;
              }
              (U = t()) &&
                typeof U.catch == "function" &&
                U.catch(function () {});
            }
          } catch (O) {
            if (O && z && typeof O.stack == "string") return [O.stack, z.stack];
          }
          return [null, null];
        },
      };
      s.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        s.DetermineComponentFrameRoot,
        "name",
      );
      r &&
        r.configurable &&
        Object.defineProperty(s.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = s.DetermineComponentFrameRoot(),
        d = u[0],
        v = u[1];
      if (d && v) {
        var T = d.split(`
`),
          D = v.split(`
`);
        for (
          r = s = 0;
          s < T.length && !T[s].includes("DetermineComponentFrameRoot");
        )
          s++;
        for (; r < D.length && !D[r].includes("DetermineComponentFrameRoot"); )
          r++;
        if (s === T.length || r === D.length)
          for (
            s = T.length - 1, r = D.length - 1;
            1 <= s && 0 <= r && T[s] !== D[r];
          )
            r--;
        for (; 1 <= s && 0 <= r; s--, r--)
          if (T[s] !== D[r]) {
            if (s !== 1 || r !== 1)
              do
                if ((s--, r--, 0 > r || T[s] !== D[r])) {
                  var L =
                    `
` + T[s].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      L.includes("<anonymous>") &&
                      (L = L.replace("<anonymous>", t.displayName)),
                    L
                  );
                }
              while (1 <= s && 0 <= r);
            break;
          }
      }
    } finally {
      ((No = !1), (Error.prepareStackTrace = n));
    }
    return (n = t ? t.displayName || t.name : "") ? ei(n) : "";
  }
  function cv(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return ei(t.type);
      case 16:
        return ei("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? ei("Suspense Fallback")
          : ei("Suspense");
      case 19:
        return ei("SuspenseList");
      case 0:
      case 15:
        return jo(t.type, !1);
      case 11:
        return jo(t.type.render, !1);
      case 1:
        return jo(t.type, !0);
      case 31:
        return ei("Activity");
      default:
        return "";
    }
  }
  function vf(t) {
    try {
      var e = "",
        n = null;
      do ((e += cv(t, n)), (n = t), (t = t.return));
      while (t);
      return e;
    } catch (s) {
      return (
        `
Error generating stack: ` +
        s.message +
        `
` +
        s.stack
      );
    }
  }
  var Do = Object.prototype.hasOwnProperty,
    zo = i.unstable_scheduleCallback,
    Co = i.unstable_cancelCallback,
    fv = i.unstable_shouldYield,
    hv = i.unstable_requestPaint,
    Se = i.unstable_now,
    dv = i.unstable_getCurrentPriorityLevel,
    xf = i.unstable_ImmediatePriority,
    bf = i.unstable_UserBlockingPriority,
    Vs = i.unstable_NormalPriority,
    mv = i.unstable_LowPriority,
    Sf = i.unstable_IdlePriority,
    pv = i.log,
    gv = i.unstable_setDisableYieldValue,
    Sa = null,
    Te = null;
  function wn(t) {
    if (
      (typeof pv == "function" && gv(t),
      Te && typeof Te.setStrictMode == "function")
    )
      try {
        Te.setStrictMode(Sa, t);
      } catch {}
  }
  var we = Math.clz32 ? Math.clz32 : xv,
    yv = Math.log,
    vv = Math.LN2;
  function xv(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((yv(t) / vv) | 0)) | 0);
  }
  var _s = 256,
    Ls = 262144,
    Bs = 4194304;
  function ni(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return 64;
      case 128:
        return 128;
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
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function ks(t, e, n) {
    var s = t.pendingLanes;
    if (s === 0) return 0;
    var r = 0,
      u = t.suspendedLanes,
      d = t.pingedLanes;
    t = t.warmLanes;
    var v = s & 134217727;
    return (
      v !== 0
        ? ((s = v & ~u),
          s !== 0
            ? (r = ni(s))
            : ((d &= v),
              d !== 0
                ? (r = ni(d))
                : n || ((n = v & ~t), n !== 0 && (r = ni(n)))))
        : ((v = s & ~u),
          v !== 0
            ? (r = ni(v))
            : d !== 0
              ? (r = ni(d))
              : n || ((n = s & ~t), n !== 0 && (r = ni(n)))),
      r === 0
        ? 0
        : e !== 0 &&
            e !== r &&
            (e & u) === 0 &&
            ((u = r & -r),
            (n = e & -e),
            u >= n || (u === 32 && (n & 4194048) !== 0))
          ? e
          : r
    );
  }
  function Ta(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function bv(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Tf() {
    var t = Bs;
    return ((Bs <<= 1), (Bs & 62914560) === 0 && (Bs = 4194304), t);
  }
  function Oo(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function wa(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Sv(t, e, n, s, r, u) {
    var d = t.pendingLanes;
    ((t.pendingLanes = n),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= n),
      (t.entangledLanes &= n),
      (t.errorRecoveryDisabledLanes &= n),
      (t.shellSuspendCounter = 0));
    var v = t.entanglements,
      T = t.expirationTimes,
      D = t.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var L = 31 - we(n),
        U = 1 << L;
      ((v[L] = 0), (T[L] = -1));
      var z = D[L];
      if (z !== null)
        for (D[L] = null, L = 0; L < z.length; L++) {
          var O = z[L];
          O !== null && (O.lane &= -536870913);
        }
      n &= ~U;
    }
    (s !== 0 && wf(t, s, 0),
      u !== 0 && r === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(d & ~e)));
  }
  function wf(t, e, n) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var s = 31 - we(e);
    ((t.entangledLanes |= e),
      (t.entanglements[s] = t.entanglements[s] | 1073741824 | (n & 261930)));
  }
  function Af(t, e) {
    var n = (t.entangledLanes |= e);
    for (t = t.entanglements; n; ) {
      var s = 31 - we(n),
        r = 1 << s;
      ((r & e) | (t[s] & e) && (t[s] |= e), (n &= ~r));
    }
  }
  function Ef(t, e) {
    var n = e & -e;
    return (
      (n = (n & 42) !== 0 ? 1 : Ro(n)),
      (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
    );
  }
  function Ro(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Vo(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Mf() {
    var t = X.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : fp(t.type));
  }
  function Nf(t, e) {
    var n = X.p;
    try {
      return ((X.p = t), e());
    } finally {
      X.p = n;
    }
  }
  var An = Math.random().toString(36).slice(2),
    ie = "__reactFiber$" + An,
    de = "__reactProps$" + An,
    Mi = "__reactContainer$" + An,
    _o = "__reactEvents$" + An,
    Tv = "__reactListeners$" + An,
    wv = "__reactHandles$" + An,
    jf = "__reactResources$" + An,
    Aa = "__reactMarker$" + An;
  function Lo(t) {
    (delete t[ie], delete t[de], delete t[_o], delete t[Tv], delete t[wv]);
  }
  function Ni(t) {
    var e = t[ie];
    if (e) return e;
    for (var n = t.parentNode; n; ) {
      if ((e = n[Mi] || n[ie])) {
        if (
          ((n = e.alternate),
          e.child !== null || (n !== null && n.child !== null))
        )
          for (t = Fm(t); t !== null; ) {
            if ((n = t[ie])) return n;
            t = Fm(t);
          }
        return e;
      }
      ((t = n), (n = t.parentNode));
    }
    return null;
  }
  function ji(t) {
    if ((t = t[ie] || t[Mi])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Ea(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Di(t) {
    var e = t[jf];
    return (
      e ||
        (e = t[jf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function ee(t) {
    t[Aa] = !0;
  }
  var Df = new Set(),
    zf = {};
  function ii(t, e) {
    (zi(t, e), zi(t + "Capture", e));
  }
  function zi(t, e) {
    for (zf[t] = e, t = 0; t < e.length; t++) Df.add(e[t]);
  }
  var Av = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Cf = {},
    Of = {};
  function Ev(t) {
    return Do.call(Of, t)
      ? !0
      : Do.call(Cf, t)
        ? !1
        : Av.test(t)
          ? (Of[t] = !0)
          : ((Cf[t] = !0), !1);
  }
  function Us(t, e, n) {
    if (Ev(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var s = e.toLowerCase().slice(0, 5);
            if (s !== "data-" && s !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + n);
      }
  }
  function Hs(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + n);
    }
  }
  function an(t, e, n, s) {
    if (s === null) t.removeAttribute(n);
    else {
      switch (typeof s) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, "" + s);
    }
  }
  function Ce(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Rf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Mv(t, e, n) {
    var s = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof s < "u" &&
      typeof s.get == "function" &&
      typeof s.set == "function"
    ) {
      var r = s.get,
        u = s.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return r.call(this);
          },
          set: function (d) {
            ((n = "" + d), u.call(this, d));
          },
        }),
        Object.defineProperty(t, e, { enumerable: s.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (d) {
            n = "" + d;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function Bo(t) {
    if (!t._valueTracker) {
      var e = Rf(t) ? "checked" : "value";
      t._valueTracker = Mv(t, e, "" + t[e]);
    }
  }
  function Vf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(),
      s = "";
    return (
      t && (s = Rf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = s),
      t !== n ? (e.setValue(t), !0) : !1
    );
  }
  function qs(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Nv = /[\n"\\]/g;
  function Oe(t) {
    return t.replace(Nv, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function ko(t, e, n, s, r, u, d, v) {
    ((t.name = ""),
      d != null &&
      typeof d != "function" &&
      typeof d != "symbol" &&
      typeof d != "boolean"
        ? (t.type = d)
        : t.removeAttribute("type"),
      e != null
        ? d === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Ce(e))
          : t.value !== "" + Ce(e) && (t.value = "" + Ce(e))
        : (d !== "submit" && d !== "reset") || t.removeAttribute("value"),
      e != null
        ? Uo(t, d, Ce(e))
        : n != null
          ? Uo(t, d, Ce(n))
          : s != null && t.removeAttribute("value"),
      r == null && u != null && (t.defaultChecked = !!u),
      r != null &&
        (t.checked = r && typeof r != "function" && typeof r != "symbol"),
      v != null &&
      typeof v != "function" &&
      typeof v != "symbol" &&
      typeof v != "boolean"
        ? (t.name = "" + Ce(v))
        : t.removeAttribute("name"));
  }
  function _f(t, e, n, s, r, u, d, v) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      e != null || n != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || e != null)) {
        Bo(t);
        return;
      }
      ((n = n != null ? "" + Ce(n) : ""),
        (e = e != null ? "" + Ce(e) : n),
        v || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((s = s ?? r),
      (s = typeof s != "function" && typeof s != "symbol" && !!s),
      (t.checked = v ? t.checked : !!s),
      (t.defaultChecked = !!s),
      d != null &&
        typeof d != "function" &&
        typeof d != "symbol" &&
        typeof d != "boolean" &&
        (t.name = d),
      Bo(t));
  }
  function Uo(t, e, n) {
    (e === "number" && qs(t.ownerDocument) === t) ||
      t.defaultValue === "" + n ||
      (t.defaultValue = "" + n);
  }
  function Ci(t, e, n, s) {
    if (((t = t.options), e)) {
      e = {};
      for (var r = 0; r < n.length; r++) e["$" + n[r]] = !0;
      for (n = 0; n < t.length; n++)
        ((r = e.hasOwnProperty("$" + t[n].value)),
          t[n].selected !== r && (t[n].selected = r),
          r && s && (t[n].defaultSelected = !0));
    } else {
      for (n = "" + Ce(n), e = null, r = 0; r < t.length; r++) {
        if (t[r].value === n) {
          ((t[r].selected = !0), s && (t[r].defaultSelected = !0));
          return;
        }
        e !== null || t[r].disabled || (e = t[r]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Lf(t, e, n) {
    if (
      e != null &&
      ((e = "" + Ce(e)), e !== t.value && (t.value = e), n == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Ce(n) : "";
  }
  function Bf(t, e, n, s) {
    if (e == null) {
      if (s != null) {
        if (n != null) throw Error(o(92));
        if (kt(s)) {
          if (1 < s.length) throw Error(o(93));
          s = s[0];
        }
        n = s;
      }
      (n == null && (n = ""), (e = n));
    }
    ((n = Ce(e)),
      (t.defaultValue = n),
      (s = t.textContent),
      s === n && s !== "" && s !== null && (t.value = s),
      Bo(t));
  }
  function Oi(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var jv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function kf(t, e, n) {
    var s = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? s
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : s
        ? t.setProperty(e, n)
        : typeof n != "number" || n === 0 || jv.has(e)
          ? e === "float"
            ? (t.cssFloat = n)
            : (t[e] = ("" + n).trim())
          : (t[e] = n + "px");
  }
  function Uf(t, e, n) {
    if (e != null && typeof e != "object") throw Error(o(62));
    if (((t = t.style), n != null)) {
      for (var s in n)
        !n.hasOwnProperty(s) ||
          (e != null && e.hasOwnProperty(s)) ||
          (s.indexOf("--") === 0
            ? t.setProperty(s, "")
            : s === "float"
              ? (t.cssFloat = "")
              : (t[s] = ""));
      for (var r in e)
        ((s = e[r]), e.hasOwnProperty(r) && n[r] !== s && kf(t, r, s));
    } else for (var u in e) e.hasOwnProperty(u) && kf(t, u, e[u]);
  }
  function Ho(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var Dv = new Map([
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
      ["xHeight", "x-height"],
    ]),
    zv =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ys(t) {
    return zv.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function sn() {}
  var qo = null;
  function Yo(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Ri = null,
    Vi = null;
  function Hf(t) {
    var e = ji(t);
    if (e && (t = e.stateNode)) {
      var n = t[de] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (ko(
              t,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name,
            ),
            (e = n.name),
            n.type === "radio" && e != null)
          ) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + Oe("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < n.length;
              e++
            ) {
              var s = n[e];
              if (s !== t && s.form === t.form) {
                var r = s[de] || null;
                if (!r) throw Error(o(90));
                ko(
                  s,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name,
                );
              }
            }
            for (e = 0; e < n.length; e++)
              ((s = n[e]), s.form === t.form && Vf(s));
          }
          break t;
        case "textarea":
          Lf(t, n.value, n.defaultValue);
          break t;
        case "select":
          ((e = n.value), e != null && Ci(t, !!n.multiple, e, !1));
      }
    }
  }
  var Go = !1;
  function qf(t, e, n) {
    if (Go) return t(e, n);
    Go = !0;
    try {
      var s = t(e);
      return s;
    } finally {
      if (
        ((Go = !1),
        (Ri !== null || Vi !== null) &&
          (Dl(), Ri && ((e = Ri), (t = Vi), (Vi = Ri = null), Hf(e), t)))
      )
        for (e = 0; e < t.length; e++) Hf(t[e]);
    }
  }
  function Ma(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var s = n[de] || null;
    if (s === null) return null;
    n = s[e];
    t: switch (e) {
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
        ((s = !s.disabled) ||
          ((t = t.type),
          (s = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !s));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function") throw Error(o(231, e, typeof n));
    return n;
  }
  var ln = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Xo = !1;
  if (ln)
    try {
      var Na = {};
      (Object.defineProperty(Na, "passive", {
        get: function () {
          Xo = !0;
        },
      }),
        window.addEventListener("test", Na, Na),
        window.removeEventListener("test", Na, Na));
    } catch {
      Xo = !1;
    }
  var En = null,
    Qo = null,
    Gs = null;
  function Yf() {
    if (Gs) return Gs;
    var t,
      e = Qo,
      n = e.length,
      s,
      r = "value" in En ? En.value : En.textContent,
      u = r.length;
    for (t = 0; t < n && e[t] === r[t]; t++);
    var d = n - t;
    for (s = 1; s <= d && e[n - s] === r[u - s]; s++);
    return (Gs = r.slice(t, 1 < s ? 1 - s : void 0));
  }
  function Xs(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Qs() {
    return !0;
  }
  function Gf() {
    return !1;
  }
  function me(t) {
    function e(n, s, r, u, d) {
      ((this._reactName = n),
        (this._targetInst = r),
        (this.type = s),
        (this.nativeEvent = u),
        (this.target = d),
        (this.currentTarget = null));
      for (var v in t)
        t.hasOwnProperty(v) && ((n = t[v]), (this[v] = n ? n(u) : u[v]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Qs
          : Gf),
        (this.isPropagationStopped = Gf),
        this
      );
    }
    return (
      b(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Qs));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Qs));
        },
        persist: function () {},
        isPersistent: Qs,
      }),
      e
    );
  }
  var ai = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ks = me(ai),
    ja = b({}, ai, { view: 0, detail: 0 }),
    Cv = me(ja),
    Ko,
    Zo,
    Da,
    Zs = b({}, ja, {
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
      getModifierState: Fo,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Da &&
              (Da && t.type === "mousemove"
                ? ((Ko = t.screenX - Da.screenX), (Zo = t.screenY - Da.screenY))
                : (Zo = Ko = 0),
              (Da = t)),
            Ko);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Zo;
      },
    }),
    Xf = me(Zs),
    Ov = b({}, Zs, { dataTransfer: 0 }),
    Rv = me(Ov),
    Vv = b({}, ja, { relatedTarget: 0 }),
    Jo = me(Vv),
    _v = b({}, ai, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Lv = me(_v),
    Bv = b({}, ai, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    kv = me(Bv),
    Uv = b({}, ai, { data: 0 }),
    Qf = me(Uv),
    Hv = {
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
      MozPrintableKey: "Unidentified",
    },
    qv = {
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
      224: "Meta",
    },
    Yv = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Gv(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = Yv[t])
        ? !!e[t]
        : !1;
  }
  function Fo() {
    return Gv;
  }
  var Xv = b({}, ja, {
      key: function (t) {
        if (t.key) {
          var e = Hv[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Xs(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? qv[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Fo,
      charCode: function (t) {
        return t.type === "keypress" ? Xs(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Xs(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    Qv = me(Xv),
    Kv = b({}, Zs, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Kf = me(Kv),
    Zv = b({}, ja, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Fo,
    }),
    Jv = me(Zv),
    Fv = b({}, ai, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Wv = me(Fv),
    Pv = b({}, Zs, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    $v = me(Pv),
    Iv = b({}, ai, { newState: 0, oldState: 0 }),
    t1 = me(Iv),
    e1 = [9, 13, 27, 32],
    Wo = ln && "CompositionEvent" in window,
    za = null;
  ln && "documentMode" in document && (za = document.documentMode);
  var n1 = ln && "TextEvent" in window && !za,
    Zf = ln && (!Wo || (za && 8 < za && 11 >= za)),
    Jf = " ",
    Ff = !1;
  function Wf(t, e) {
    switch (t) {
      case "keyup":
        return e1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Pf(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var _i = !1;
  function i1(t, e) {
    switch (t) {
      case "compositionend":
        return Pf(e);
      case "keypress":
        return e.which !== 32 ? null : ((Ff = !0), Jf);
      case "textInput":
        return ((t = e.data), t === Jf && Ff ? null : t);
      default:
        return null;
    }
  }
  function a1(t, e) {
    if (_i)
      return t === "compositionend" || (!Wo && Wf(t, e))
        ? ((t = Yf()), (Gs = Qo = En = null), (_i = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Zf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var s1 = {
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
    week: !0,
  };
  function $f(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!s1[t.type] : e === "textarea";
  }
  function If(t, e, n, s) {
    (Ri ? (Vi ? Vi.push(s) : (Vi = [s])) : (Ri = s),
      (e = Ll(e, "onChange")),
      0 < e.length &&
        ((n = new Ks("onChange", "change", null, n, s)),
        t.push({ event: n, listeners: e })));
  }
  var Ca = null,
    Oa = null;
  function l1(t) {
    _m(t, 0);
  }
  function Js(t) {
    var e = Ea(t);
    if (Vf(e)) return t;
  }
  function th(t, e) {
    if (t === "change") return e;
  }
  var eh = !1;
  if (ln) {
    var Po;
    if (ln) {
      var $o = "oninput" in document;
      if (!$o) {
        var nh = document.createElement("div");
        (nh.setAttribute("oninput", "return;"),
          ($o = typeof nh.oninput == "function"));
      }
      Po = $o;
    } else Po = !1;
    eh = Po && (!document.documentMode || 9 < document.documentMode);
  }
  function ih() {
    Ca && (Ca.detachEvent("onpropertychange", ah), (Oa = Ca = null));
  }
  function ah(t) {
    if (t.propertyName === "value" && Js(Oa)) {
      var e = [];
      (If(e, Oa, t, Yo(t)), qf(l1, e));
    }
  }
  function o1(t, e, n) {
    t === "focusin"
      ? (ih(), (Ca = e), (Oa = n), Ca.attachEvent("onpropertychange", ah))
      : t === "focusout" && ih();
  }
  function r1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Js(Oa);
  }
  function u1(t, e) {
    if (t === "click") return Js(e);
  }
  function c1(t, e) {
    if (t === "input" || t === "change") return Js(e);
  }
  function f1(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Ae = typeof Object.is == "function" ? Object.is : f1;
  function Ra(t, e) {
    if (Ae(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var n = Object.keys(t),
      s = Object.keys(e);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var r = n[s];
      if (!Do.call(e, r) || !Ae(t[r], e[r])) return !1;
    }
    return !0;
  }
  function sh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function lh(t, e) {
    var n = sh(t);
    t = 0;
    for (var s; n; ) {
      if (n.nodeType === 3) {
        if (((s = t + n.textContent.length), t <= e && s >= e))
          return { node: n, offset: e - t };
        t = s;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = sh(n);
    }
  }
  function oh(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? oh(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function rh(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = qs(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = qs(t.document);
    }
    return e;
  }
  function Io(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var h1 = ln && "documentMode" in document && 11 >= document.documentMode,
    Li = null,
    tr = null,
    Va = null,
    er = !1;
  function uh(t, e, n) {
    var s =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    er ||
      Li == null ||
      Li !== qs(s) ||
      ((s = Li),
      "selectionStart" in s && Io(s)
        ? (s = { start: s.selectionStart, end: s.selectionEnd })
        : ((s = (
            (s.ownerDocument && s.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (s = {
            anchorNode: s.anchorNode,
            anchorOffset: s.anchorOffset,
            focusNode: s.focusNode,
            focusOffset: s.focusOffset,
          })),
      (Va && Ra(Va, s)) ||
        ((Va = s),
        (s = Ll(tr, "onSelect")),
        0 < s.length &&
          ((e = new Ks("onSelect", "select", null, e, n)),
          t.push({ event: e, listeners: s }),
          (e.target = Li))));
  }
  function si(t, e) {
    var n = {};
    return (
      (n[t.toLowerCase()] = e.toLowerCase()),
      (n["Webkit" + t] = "webkit" + e),
      (n["Moz" + t] = "moz" + e),
      n
    );
  }
  var Bi = {
      animationend: si("Animation", "AnimationEnd"),
      animationiteration: si("Animation", "AnimationIteration"),
      animationstart: si("Animation", "AnimationStart"),
      transitionrun: si("Transition", "TransitionRun"),
      transitionstart: si("Transition", "TransitionStart"),
      transitioncancel: si("Transition", "TransitionCancel"),
      transitionend: si("Transition", "TransitionEnd"),
    },
    nr = {},
    ch = {};
  ln &&
    ((ch = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Bi.animationend.animation,
      delete Bi.animationiteration.animation,
      delete Bi.animationstart.animation),
    "TransitionEvent" in window || delete Bi.transitionend.transition);
  function li(t) {
    if (nr[t]) return nr[t];
    if (!Bi[t]) return t;
    var e = Bi[t],
      n;
    for (n in e) if (e.hasOwnProperty(n) && n in ch) return (nr[t] = e[n]);
    return t;
  }
  var fh = li("animationend"),
    hh = li("animationiteration"),
    dh = li("animationstart"),
    d1 = li("transitionrun"),
    m1 = li("transitionstart"),
    p1 = li("transitioncancel"),
    mh = li("transitionend"),
    ph = new Map(),
    ir =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  ir.push("scrollEnd");
  function Ge(t, e) {
    (ph.set(t, e), ii(e, [t]));
  }
  var Fs =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    Re = [],
    ki = 0,
    ar = 0;
  function Ws() {
    for (var t = ki, e = (ar = ki = 0); e < t; ) {
      var n = Re[e];
      Re[e++] = null;
      var s = Re[e];
      Re[e++] = null;
      var r = Re[e];
      Re[e++] = null;
      var u = Re[e];
      if (((Re[e++] = null), s !== null && r !== null)) {
        var d = s.pending;
        (d === null ? (r.next = r) : ((r.next = d.next), (d.next = r)),
          (s.pending = r));
      }
      u !== 0 && gh(n, r, u);
    }
  }
  function Ps(t, e, n, s) {
    ((Re[ki++] = t),
      (Re[ki++] = e),
      (Re[ki++] = n),
      (Re[ki++] = s),
      (ar |= s),
      (t.lanes |= s),
      (t = t.alternate),
      t !== null && (t.lanes |= s));
  }
  function sr(t, e, n, s) {
    return (Ps(t, e, n, s), $s(t));
  }
  function oi(t, e) {
    return (Ps(t, null, null, e), $s(t));
  }
  function gh(t, e, n) {
    t.lanes |= n;
    var s = t.alternate;
    s !== null && (s.lanes |= n);
    for (var r = !1, u = t.return; u !== null; )
      ((u.childLanes |= n),
        (s = u.alternate),
        s !== null && (s.childLanes |= n),
        u.tag === 22 &&
          ((t = u.stateNode), t === null || t._visibility & 1 || (r = !0)),
        (t = u),
        (u = u.return));
    return t.tag === 3
      ? ((u = t.stateNode),
        r &&
          e !== null &&
          ((r = 31 - we(n)),
          (t = u.hiddenUpdates),
          (s = t[r]),
          s === null ? (t[r] = [e]) : s.push(e),
          (e.lane = n | 536870912)),
        u)
      : null;
  }
  function $s(t) {
    if (50 < ns) throw ((ns = 0), (mu = null), Error(o(185)));
    for (var e = t.return; e !== null; ) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ui = {};
  function g1(t, e, n, s) {
    ((this.tag = t),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = s),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Ee(t, e, n, s) {
    return new g1(t, e, n, s);
  }
  function lr(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function on(t, e) {
    var n = t.alternate;
    return (
      n === null
        ? ((n = Ee(t.tag, e, t.key, t.mode)),
          (n.elementType = t.elementType),
          (n.type = t.type),
          (n.stateNode = t.stateNode),
          (n.alternate = t),
          (t.alternate = n))
        : ((n.pendingProps = e),
          (n.type = t.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = t.flags & 65011712),
      (n.childLanes = t.childLanes),
      (n.lanes = t.lanes),
      (n.child = t.child),
      (n.memoizedProps = t.memoizedProps),
      (n.memoizedState = t.memoizedState),
      (n.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (n.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (n.sibling = t.sibling),
      (n.index = t.index),
      (n.ref = t.ref),
      (n.refCleanup = t.refCleanup),
      n
    );
  }
  function yh(t, e) {
    t.flags &= 65011714;
    var n = t.alternate;
    return (
      n === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = n.childLanes),
          (t.lanes = n.lanes),
          (t.child = n.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = n.memoizedProps),
          (t.memoizedState = n.memoizedState),
          (t.updateQueue = n.updateQueue),
          (t.type = n.type),
          (e = n.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function Is(t, e, n, s, r, u) {
    var d = 0;
    if (((s = t), typeof t == "function")) lr(t) && (d = 1);
    else if (typeof t == "string")
      d = Sx(t, n, P.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case W:
          return ((t = Ee(31, n, e, r)), (t.elementType = W), (t.lanes = u), t);
        case C:
          return ri(n.children, r, u, e);
        case V:
          ((d = 8), (r |= 24));
          break;
        case _:
          return (
            (t = Ee(12, n, e, r | 2)),
            (t.elementType = _),
            (t.lanes = u),
            t
          );
        case Q:
          return ((t = Ee(13, n, e, r)), (t.elementType = Q), (t.lanes = u), t);
        case nt:
          return (
            (t = Ee(19, n, e, r)),
            (t.elementType = nt),
            (t.lanes = u),
            t
          );
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case H:
                d = 10;
                break t;
              case q:
                d = 9;
                break t;
              case Y:
                d = 11;
                break t;
              case J:
                d = 14;
                break t;
              case F:
                ((d = 16), (s = null));
                break t;
            }
          ((d = 29),
            (n = Error(o(130, t === null ? "null" : typeof t, ""))),
            (s = null));
      }
    return (
      (e = Ee(d, n, e, r)),
      (e.elementType = t),
      (e.type = s),
      (e.lanes = u),
      e
    );
  }
  function ri(t, e, n, s) {
    return ((t = Ee(7, t, s, e)), (t.lanes = n), t);
  }
  function or(t, e, n) {
    return ((t = Ee(6, t, null, e)), (t.lanes = n), t);
  }
  function vh(t) {
    var e = Ee(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function rr(t, e, n) {
    return (
      (e = Ee(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = n),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var xh = new WeakMap();
  function Ve(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = xh.get(t);
      return n !== void 0
        ? n
        : ((e = { value: t, source: e, stack: vf(e) }), xh.set(t, e), e);
    }
    return { value: t, source: e, stack: vf(e) };
  }
  var Hi = [],
    qi = 0,
    tl = null,
    _a = 0,
    _e = [],
    Le = 0,
    Mn = null,
    Fe = 1,
    We = "";
  function rn(t, e) {
    ((Hi[qi++] = _a), (Hi[qi++] = tl), (tl = t), (_a = e));
  }
  function bh(t, e, n) {
    ((_e[Le++] = Fe), (_e[Le++] = We), (_e[Le++] = Mn), (Mn = t));
    var s = Fe;
    t = We;
    var r = 32 - we(s) - 1;
    ((s &= ~(1 << r)), (n += 1));
    var u = 32 - we(e) + r;
    if (30 < u) {
      var d = r - (r % 5);
      ((u = (s & ((1 << d) - 1)).toString(32)),
        (s >>= d),
        (r -= d),
        (Fe = (1 << (32 - we(e) + r)) | (n << r) | s),
        (We = u + t));
    } else ((Fe = (1 << u) | (n << r) | s), (We = t));
  }
  function ur(t) {
    t.return !== null && (rn(t, 1), bh(t, 1, 0));
  }
  function cr(t) {
    for (; t === tl; )
      ((tl = Hi[--qi]), (Hi[qi] = null), (_a = Hi[--qi]), (Hi[qi] = null));
    for (; t === Mn; )
      ((Mn = _e[--Le]),
        (_e[Le] = null),
        (We = _e[--Le]),
        (_e[Le] = null),
        (Fe = _e[--Le]),
        (_e[Le] = null));
  }
  function Sh(t, e) {
    ((_e[Le++] = Fe),
      (_e[Le++] = We),
      (_e[Le++] = Mn),
      (Fe = e.id),
      (We = e.overflow),
      (Mn = t));
  }
  var ae = null,
    Vt = null,
    St = !1,
    Nn = null,
    Be = !1,
    fr = Error(o(519));
  function jn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (La(Ve(e, t)), fr);
  }
  function Th(t) {
    var e = t.stateNode,
      n = t.type,
      s = t.memoizedProps;
    switch (((e[ie] = t), (e[de] = s), n)) {
      case "dialog":
        (pt("cancel", e), pt("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        pt("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < as.length; n++) pt(as[n], e);
        break;
      case "source":
        pt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (pt("error", e), pt("load", e));
        break;
      case "details":
        pt("toggle", e);
        break;
      case "input":
        (pt("invalid", e),
          _f(
            e,
            s.value,
            s.defaultValue,
            s.checked,
            s.defaultChecked,
            s.type,
            s.name,
            !0,
          ));
        break;
      case "select":
        pt("invalid", e);
        break;
      case "textarea":
        (pt("invalid", e), Bf(e, s.value, s.defaultValue, s.children));
    }
    ((n = s.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
      e.textContent === "" + n ||
      s.suppressHydrationWarning === !0 ||
      Um(e.textContent, n)
        ? (s.popover != null && (pt("beforetoggle", e), pt("toggle", e)),
          s.onScroll != null && pt("scroll", e),
          s.onScrollEnd != null && pt("scrollend", e),
          s.onClick != null && (e.onclick = sn),
          (e = !0))
        : (e = !1),
      e || jn(t, !0));
  }
  function wh(t) {
    for (ae = t.return; ae; )
      switch (ae.tag) {
        case 5:
        case 31:
        case 13:
          Be = !1;
          return;
        case 27:
        case 3:
          Be = !0;
          return;
        default:
          ae = ae.return;
      }
  }
  function Yi(t) {
    if (t !== ae) return !1;
    if (!St) return (wh(t), (St = !0), !1);
    var e = t.tag,
      n;
    if (
      ((n = e !== 3 && e !== 27) &&
        ((n = e === 5) &&
          ((n = t.type),
          (n =
            !(n !== "form" && n !== "button") || Du(t.type, t.memoizedProps))),
        (n = !n)),
      n && Vt && jn(t),
      wh(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Vt = Jm(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Vt = Jm(t);
    } else
      e === 27
        ? ((e = Vt), Yn(t.type) ? ((t = Vu), (Vu = null), (Vt = t)) : (Vt = e))
        : (Vt = ae ? Ue(t.stateNode.nextSibling) : null);
    return !0;
  }
  function ui() {
    ((Vt = ae = null), (St = !1));
  }
  function hr() {
    var t = Nn;
    return (
      t !== null &&
        (ve === null ? (ve = t) : ve.push.apply(ve, t), (Nn = null)),
      t
    );
  }
  function La(t) {
    Nn === null ? (Nn = [t]) : Nn.push(t);
  }
  var dr = A(null),
    ci = null,
    un = null;
  function Dn(t, e, n) {
    (Z(dr, e._currentValue), (e._currentValue = n));
  }
  function cn(t) {
    ((t._currentValue = dr.current), k(dr));
  }
  function mr(t, e, n) {
    for (; t !== null; ) {
      var s = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), s !== null && (s.childLanes |= e))
          : s !== null && (s.childLanes & e) !== e && (s.childLanes |= e),
        t === n)
      )
        break;
      t = t.return;
    }
  }
  function pr(t, e, n, s) {
    var r = t.child;
    for (r !== null && (r.return = t); r !== null; ) {
      var u = r.dependencies;
      if (u !== null) {
        var d = r.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var v = u;
          u = r;
          for (var T = 0; T < e.length; T++)
            if (v.context === e[T]) {
              ((u.lanes |= n),
                (v = u.alternate),
                v !== null && (v.lanes |= n),
                mr(u.return, n, t),
                s || (d = null));
              break t;
            }
          u = v.next;
        }
      } else if (r.tag === 18) {
        if (((d = r.return), d === null)) throw Error(o(341));
        ((d.lanes |= n),
          (u = d.alternate),
          u !== null && (u.lanes |= n),
          mr(d, n, t),
          (d = null));
      } else d = r.child;
      if (d !== null) d.return = r;
      else
        for (d = r; d !== null; ) {
          if (d === t) {
            d = null;
            break;
          }
          if (((r = d.sibling), r !== null)) {
            ((r.return = d.return), (d = r));
            break;
          }
          d = d.return;
        }
      r = d;
    }
  }
  function Gi(t, e, n, s) {
    t = null;
    for (var r = e, u = !1; r !== null; ) {
      if (!u) {
        if ((r.flags & 524288) !== 0) u = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var d = r.alternate;
        if (d === null) throw Error(o(387));
        if (((d = d.memoizedProps), d !== null)) {
          var v = r.type;
          Ae(r.pendingProps.value, d.value) ||
            (t !== null ? t.push(v) : (t = [v]));
        }
      } else if (r === bt.current) {
        if (((d = r.alternate), d === null)) throw Error(o(387));
        d.memoizedState.memoizedState !== r.memoizedState.memoizedState &&
          (t !== null ? t.push(us) : (t = [us]));
      }
      r = r.return;
    }
    (t !== null && pr(e, t, n, s), (e.flags |= 262144));
  }
  function el(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ae(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function fi(t) {
    ((ci = t),
      (un = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function se(t) {
    return Ah(ci, t);
  }
  function nl(t, e) {
    return (ci === null && fi(t), Ah(t, e));
  }
  function Ah(t, e) {
    var n = e._currentValue;
    if (((e = { context: e, memoizedValue: n, next: null }), un === null)) {
      if (t === null) throw Error(o(308));
      ((un = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else un = un.next = e;
    return n;
  }
  var y1 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (n, s) {
                  t.push(s);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (n) {
                  return n();
                }));
            };
          },
    v1 = i.unstable_scheduleCallback,
    x1 = i.unstable_NormalPriority,
    Zt = {
      $$typeof: H,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function gr() {
    return { controller: new y1(), data: new Map(), refCount: 0 };
  }
  function Ba(t) {
    (t.refCount--,
      t.refCount === 0 &&
        v1(x1, function () {
          t.controller.abort();
        }));
  }
  var ka = null,
    yr = 0,
    Xi = 0,
    Qi = null;
  function b1(t, e) {
    if (ka === null) {
      var n = (ka = []);
      ((yr = 0),
        (Xi = bu()),
        (Qi = {
          status: "pending",
          value: void 0,
          then: function (s) {
            n.push(s);
          },
        }));
    }
    return (yr++, e.then(Eh, Eh), e);
  }
  function Eh() {
    if (--yr === 0 && ka !== null) {
      Qi !== null && (Qi.status = "fulfilled");
      var t = ka;
      ((ka = null), (Xi = 0), (Qi = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function S1(t, e) {
    var n = [],
      s = {
        status: "pending",
        value: null,
        reason: null,
        then: function (r) {
          n.push(r);
        },
      };
    return (
      t.then(
        function () {
          ((s.status = "fulfilled"), (s.value = e));
          for (var r = 0; r < n.length; r++) (0, n[r])(e);
        },
        function (r) {
          for (s.status = "rejected", s.reason = r, r = 0; r < n.length; r++)
            (0, n[r])(void 0);
        },
      ),
      s
    );
  }
  var Mh = R.S;
  R.S = function (t, e) {
    ((um = Se()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        b1(t, e),
      Mh !== null && Mh(t, e));
  };
  var hi = A(null);
  function vr() {
    var t = hi.current;
    return t !== null ? t : Ot.pooledCache;
  }
  function il(t, e) {
    e === null ? Z(hi, hi.current) : Z(hi, e.pool);
  }
  function Nh() {
    var t = vr();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Ki = Error(o(460)),
    xr = Error(o(474)),
    al = Error(o(542)),
    sl = { then: function () {} };
  function jh(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function Dh(t, e, n) {
    switch (
      ((n = t[n]),
      n === void 0 ? t.push(e) : n !== e && (e.then(sn, sn), (e = n)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), Ch(t), t);
      default:
        if (typeof e.status == "string") e.then(sn, sn);
        else {
          if (((t = Ot), t !== null && 100 < t.shellSuspendCounter))
            throw Error(o(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (s) {
                if (e.status === "pending") {
                  var r = e;
                  ((r.status = "fulfilled"), (r.value = s));
                }
              },
              function (s) {
                if (e.status === "pending") {
                  var r = e;
                  ((r.status = "rejected"), (r.reason = s));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), Ch(t), t);
        }
        throw ((mi = e), Ki);
    }
  }
  function di(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function"
        ? ((mi = n), Ki)
        : n;
    }
  }
  var mi = null;
  function zh() {
    if (mi === null) throw Error(o(459));
    var t = mi;
    return ((mi = null), t);
  }
  function Ch(t) {
    if (t === Ki || t === al) throw Error(o(483));
  }
  var Zi = null,
    Ua = 0;
  function ll(t) {
    var e = Ua;
    return ((Ua += 1), Zi === null && (Zi = []), Dh(Zi, t, e));
  }
  function Ha(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function ol(t, e) {
    throw e.$$typeof === S
      ? Error(o(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          o(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function Oh(t) {
    function e(N, E) {
      if (t) {
        var j = N.deletions;
        j === null ? ((N.deletions = [E]), (N.flags |= 16)) : j.push(E);
      }
    }
    function n(N, E) {
      if (!t) return null;
      for (; E !== null; ) (e(N, E), (E = E.sibling));
      return null;
    }
    function s(N) {
      for (var E = new Map(); N !== null; )
        (N.key !== null ? E.set(N.key, N) : E.set(N.index, N), (N = N.sibling));
      return E;
    }
    function r(N, E) {
      return ((N = on(N, E)), (N.index = 0), (N.sibling = null), N);
    }
    function u(N, E, j) {
      return (
        (N.index = j),
        t
          ? ((j = N.alternate),
            j !== null
              ? ((j = j.index), j < E ? ((N.flags |= 67108866), E) : j)
              : ((N.flags |= 67108866), E))
          : ((N.flags |= 1048576), E)
      );
    }
    function d(N) {
      return (t && N.alternate === null && (N.flags |= 67108866), N);
    }
    function v(N, E, j, B) {
      return E === null || E.tag !== 6
        ? ((E = or(j, N.mode, B)), (E.return = N), E)
        : ((E = r(E, j)), (E.return = N), E);
    }
    function T(N, E, j, B) {
      var at = j.type;
      return at === C
        ? L(N, E, j.props.children, B, j.key)
        : E !== null &&
            (E.elementType === at ||
              (typeof at == "object" &&
                at !== null &&
                at.$$typeof === F &&
                di(at) === E.type))
          ? ((E = r(E, j.props)), Ha(E, j), (E.return = N), E)
          : ((E = Is(j.type, j.key, j.props, null, N.mode, B)),
            Ha(E, j),
            (E.return = N),
            E);
    }
    function D(N, E, j, B) {
      return E === null ||
        E.tag !== 4 ||
        E.stateNode.containerInfo !== j.containerInfo ||
        E.stateNode.implementation !== j.implementation
        ? ((E = rr(j, N.mode, B)), (E.return = N), E)
        : ((E = r(E, j.children || [])), (E.return = N), E);
    }
    function L(N, E, j, B, at) {
      return E === null || E.tag !== 7
        ? ((E = ri(j, N.mode, B, at)), (E.return = N), E)
        : ((E = r(E, j)), (E.return = N), E);
    }
    function U(N, E, j) {
      if (
        (typeof E == "string" && E !== "") ||
        typeof E == "number" ||
        typeof E == "bigint"
      )
        return ((E = or("" + E, N.mode, j)), (E.return = N), E);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case M:
            return (
              (j = Is(E.type, E.key, E.props, null, N.mode, j)),
              Ha(j, E),
              (j.return = N),
              j
            );
          case w:
            return ((E = rr(E, N.mode, j)), (E.return = N), E);
          case F:
            return ((E = di(E)), U(N, E, j));
        }
        if (kt(E) || yt(E))
          return ((E = ri(E, N.mode, j, null)), (E.return = N), E);
        if (typeof E.then == "function") return U(N, ll(E), j);
        if (E.$$typeof === H) return U(N, nl(N, E), j);
        ol(N, E);
      }
      return null;
    }
    function z(N, E, j, B) {
      var at = E !== null ? E.key : null;
      if (
        (typeof j == "string" && j !== "") ||
        typeof j == "number" ||
        typeof j == "bigint"
      )
        return at !== null ? null : v(N, E, "" + j, B);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case M:
            return j.key === at ? T(N, E, j, B) : null;
          case w:
            return j.key === at ? D(N, E, j, B) : null;
          case F:
            return ((j = di(j)), z(N, E, j, B));
        }
        if (kt(j) || yt(j)) return at !== null ? null : L(N, E, j, B, null);
        if (typeof j.then == "function") return z(N, E, ll(j), B);
        if (j.$$typeof === H) return z(N, E, nl(N, j), B);
        ol(N, j);
      }
      return null;
    }
    function O(N, E, j, B, at) {
      if (
        (typeof B == "string" && B !== "") ||
        typeof B == "number" ||
        typeof B == "bigint"
      )
        return ((N = N.get(j) || null), v(E, N, "" + B, at));
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case M:
            return (
              (N = N.get(B.key === null ? j : B.key) || null),
              T(E, N, B, at)
            );
          case w:
            return (
              (N = N.get(B.key === null ? j : B.key) || null),
              D(E, N, B, at)
            );
          case F:
            return ((B = di(B)), O(N, E, j, B, at));
        }
        if (kt(B) || yt(B))
          return ((N = N.get(j) || null), L(E, N, B, at, null));
        if (typeof B.then == "function") return O(N, E, j, ll(B), at);
        if (B.$$typeof === H) return O(N, E, j, nl(E, B), at);
        ol(E, B);
      }
      return null;
    }
    function $(N, E, j, B) {
      for (
        var at = null, Tt = null, et = E, ht = (E = 0), xt = null;
        et !== null && ht < j.length;
        ht++
      ) {
        et.index > ht ? ((xt = et), (et = null)) : (xt = et.sibling);
        var wt = z(N, et, j[ht], B);
        if (wt === null) {
          et === null && (et = xt);
          break;
        }
        (t && et && wt.alternate === null && e(N, et),
          (E = u(wt, E, ht)),
          Tt === null ? (at = wt) : (Tt.sibling = wt),
          (Tt = wt),
          (et = xt));
      }
      if (ht === j.length) return (n(N, et), St && rn(N, ht), at);
      if (et === null) {
        for (; ht < j.length; ht++)
          ((et = U(N, j[ht], B)),
            et !== null &&
              ((E = u(et, E, ht)),
              Tt === null ? (at = et) : (Tt.sibling = et),
              (Tt = et)));
        return (St && rn(N, ht), at);
      }
      for (et = s(et); ht < j.length; ht++)
        ((xt = O(et, N, ht, j[ht], B)),
          xt !== null &&
            (t &&
              xt.alternate !== null &&
              et.delete(xt.key === null ? ht : xt.key),
            (E = u(xt, E, ht)),
            Tt === null ? (at = xt) : (Tt.sibling = xt),
            (Tt = xt)));
      return (
        t &&
          et.forEach(function (Zn) {
            return e(N, Zn);
          }),
        St && rn(N, ht),
        at
      );
    }
    function st(N, E, j, B) {
      if (j == null) throw Error(o(151));
      for (
        var at = null,
          Tt = null,
          et = E,
          ht = (E = 0),
          xt = null,
          wt = j.next();
        et !== null && !wt.done;
        ht++, wt = j.next()
      ) {
        et.index > ht ? ((xt = et), (et = null)) : (xt = et.sibling);
        var Zn = z(N, et, wt.value, B);
        if (Zn === null) {
          et === null && (et = xt);
          break;
        }
        (t && et && Zn.alternate === null && e(N, et),
          (E = u(Zn, E, ht)),
          Tt === null ? (at = Zn) : (Tt.sibling = Zn),
          (Tt = Zn),
          (et = xt));
      }
      if (wt.done) return (n(N, et), St && rn(N, ht), at);
      if (et === null) {
        for (; !wt.done; ht++, wt = j.next())
          ((wt = U(N, wt.value, B)),
            wt !== null &&
              ((E = u(wt, E, ht)),
              Tt === null ? (at = wt) : (Tt.sibling = wt),
              (Tt = wt)));
        return (St && rn(N, ht), at);
      }
      for (et = s(et); !wt.done; ht++, wt = j.next())
        ((wt = O(et, N, ht, wt.value, B)),
          wt !== null &&
            (t &&
              wt.alternate !== null &&
              et.delete(wt.key === null ? ht : wt.key),
            (E = u(wt, E, ht)),
            Tt === null ? (at = wt) : (Tt.sibling = wt),
            (Tt = wt)));
      return (
        t &&
          et.forEach(function (Ox) {
            return e(N, Ox);
          }),
        St && rn(N, ht),
        at
      );
    }
    function Dt(N, E, j, B) {
      if (
        (typeof j == "object" &&
          j !== null &&
          j.type === C &&
          j.key === null &&
          (j = j.props.children),
        typeof j == "object" && j !== null)
      ) {
        switch (j.$$typeof) {
          case M:
            t: {
              for (var at = j.key; E !== null; ) {
                if (E.key === at) {
                  if (((at = j.type), at === C)) {
                    if (E.tag === 7) {
                      (n(N, E.sibling),
                        (B = r(E, j.props.children)),
                        (B.return = N),
                        (N = B));
                      break t;
                    }
                  } else if (
                    E.elementType === at ||
                    (typeof at == "object" &&
                      at !== null &&
                      at.$$typeof === F &&
                      di(at) === E.type)
                  ) {
                    (n(N, E.sibling),
                      (B = r(E, j.props)),
                      Ha(B, j),
                      (B.return = N),
                      (N = B));
                    break t;
                  }
                  n(N, E);
                  break;
                } else e(N, E);
                E = E.sibling;
              }
              j.type === C
                ? ((B = ri(j.props.children, N.mode, B, j.key)),
                  (B.return = N),
                  (N = B))
                : ((B = Is(j.type, j.key, j.props, null, N.mode, B)),
                  Ha(B, j),
                  (B.return = N),
                  (N = B));
            }
            return d(N);
          case w:
            t: {
              for (at = j.key; E !== null; ) {
                if (E.key === at)
                  if (
                    E.tag === 4 &&
                    E.stateNode.containerInfo === j.containerInfo &&
                    E.stateNode.implementation === j.implementation
                  ) {
                    (n(N, E.sibling),
                      (B = r(E, j.children || [])),
                      (B.return = N),
                      (N = B));
                    break t;
                  } else {
                    n(N, E);
                    break;
                  }
                else e(N, E);
                E = E.sibling;
              }
              ((B = rr(j, N.mode, B)), (B.return = N), (N = B));
            }
            return d(N);
          case F:
            return ((j = di(j)), Dt(N, E, j, B));
        }
        if (kt(j)) return $(N, E, j, B);
        if (yt(j)) {
          if (((at = yt(j)), typeof at != "function")) throw Error(o(150));
          return ((j = at.call(j)), st(N, E, j, B));
        }
        if (typeof j.then == "function") return Dt(N, E, ll(j), B);
        if (j.$$typeof === H) return Dt(N, E, nl(N, j), B);
        ol(N, j);
      }
      return (typeof j == "string" && j !== "") ||
        typeof j == "number" ||
        typeof j == "bigint"
        ? ((j = "" + j),
          E !== null && E.tag === 6
            ? (n(N, E.sibling), (B = r(E, j)), (B.return = N), (N = B))
            : (n(N, E), (B = or(j, N.mode, B)), (B.return = N), (N = B)),
          d(N))
        : n(N, E);
    }
    return function (N, E, j, B) {
      try {
        Ua = 0;
        var at = Dt(N, E, j, B);
        return ((Zi = null), at);
      } catch (et) {
        if (et === Ki || et === al) throw et;
        var Tt = Ee(29, et, null, N.mode);
        return ((Tt.lanes = B), (Tt.return = N), Tt);
      } finally {
      }
    };
  }
  var pi = Oh(!0),
    Rh = Oh(!1),
    zn = !1;
  function br(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function Sr(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function Cn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function On(t, e, n) {
    var s = t.updateQueue;
    if (s === null) return null;
    if (((s = s.shared), (At & 2) !== 0)) {
      var r = s.pending;
      return (
        r === null ? (e.next = e) : ((e.next = r.next), (r.next = e)),
        (s.pending = e),
        (e = $s(t)),
        gh(t, null, n),
        e
      );
    }
    return (Ps(t, s, e, n), $s(t));
  }
  function qa(t, e, n) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194048) !== 0))
    ) {
      var s = e.lanes;
      ((s &= t.pendingLanes), (n |= s), (e.lanes = n), Af(t, n));
    }
  }
  function Tr(t, e) {
    var n = t.updateQueue,
      s = t.alternate;
    if (s !== null && ((s = s.updateQueue), n === s)) {
      var r = null,
        u = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null,
          };
          (u === null ? (r = u = d) : (u = u.next = d), (n = n.next));
        } while (n !== null);
        u === null ? (r = u = e) : (u = u.next = e);
      } else r = u = e;
      ((n = {
        baseState: s.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: u,
        shared: s.shared,
        callbacks: s.callbacks,
      }),
        (t.updateQueue = n));
      return;
    }
    ((t = n.lastBaseUpdate),
      t === null ? (n.firstBaseUpdate = e) : (t.next = e),
      (n.lastBaseUpdate = e));
  }
  var wr = !1;
  function Ya() {
    if (wr) {
      var t = Qi;
      if (t !== null) throw t;
    }
  }
  function Ga(t, e, n, s) {
    wr = !1;
    var r = t.updateQueue;
    zn = !1;
    var u = r.firstBaseUpdate,
      d = r.lastBaseUpdate,
      v = r.shared.pending;
    if (v !== null) {
      r.shared.pending = null;
      var T = v,
        D = T.next;
      ((T.next = null), d === null ? (u = D) : (d.next = D), (d = T));
      var L = t.alternate;
      L !== null &&
        ((L = L.updateQueue),
        (v = L.lastBaseUpdate),
        v !== d &&
          (v === null ? (L.firstBaseUpdate = D) : (v.next = D),
          (L.lastBaseUpdate = T)));
    }
    if (u !== null) {
      var U = r.baseState;
      ((d = 0), (L = D = T = null), (v = u));
      do {
        var z = v.lane & -536870913,
          O = z !== v.lane;
        if (O ? (vt & z) === z : (s & z) === z) {
          (z !== 0 && z === Xi && (wr = !0),
            L !== null &&
              (L = L.next =
                {
                  lane: 0,
                  tag: v.tag,
                  payload: v.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var $ = t,
              st = v;
            z = e;
            var Dt = n;
            switch (st.tag) {
              case 1:
                if ((($ = st.payload), typeof $ == "function")) {
                  U = $.call(Dt, U, z);
                  break t;
                }
                U = $;
                break t;
              case 3:
                $.flags = ($.flags & -65537) | 128;
              case 0:
                if (
                  (($ = st.payload),
                  (z = typeof $ == "function" ? $.call(Dt, U, z) : $),
                  z == null)
                )
                  break t;
                U = b({}, U, z);
                break t;
              case 2:
                zn = !0;
            }
          }
          ((z = v.callback),
            z !== null &&
              ((t.flags |= 64),
              O && (t.flags |= 8192),
              (O = r.callbacks),
              O === null ? (r.callbacks = [z]) : O.push(z)));
        } else
          ((O = {
            lane: z,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null,
          }),
            L === null ? ((D = L = O), (T = U)) : (L = L.next = O),
            (d |= z));
        if (((v = v.next), v === null)) {
          if (((v = r.shared.pending), v === null)) break;
          ((O = v),
            (v = O.next),
            (O.next = null),
            (r.lastBaseUpdate = O),
            (r.shared.pending = null));
        }
      } while (!0);
      (L === null && (T = U),
        (r.baseState = T),
        (r.firstBaseUpdate = D),
        (r.lastBaseUpdate = L),
        u === null && (r.shared.lanes = 0),
        (Bn |= d),
        (t.lanes = d),
        (t.memoizedState = U));
    }
  }
  function Vh(t, e) {
    if (typeof t != "function") throw Error(o(191, t));
    t.call(e);
  }
  function _h(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++) Vh(n[t], e);
  }
  var Ji = A(null),
    rl = A(0);
  function Lh(t, e) {
    ((t = xn), Z(rl, t), Z(Ji, e), (xn = t | e.baseLanes));
  }
  function Ar() {
    (Z(rl, xn), Z(Ji, Ji.current));
  }
  function Er() {
    ((xn = rl.current), k(Ji), k(rl));
  }
  var Me = A(null),
    ke = null;
  function Rn(t) {
    var e = t.alternate;
    (Z(Xt, Xt.current & 1),
      Z(Me, t),
      ke === null &&
        (e === null || Ji.current !== null || e.memoizedState !== null) &&
        (ke = t));
  }
  function Mr(t) {
    (Z(Xt, Xt.current), Z(Me, t), ke === null && (ke = t));
  }
  function Bh(t) {
    t.tag === 22
      ? (Z(Xt, Xt.current), Z(Me, t), ke === null && (ke = t))
      : Vn();
  }
  function Vn() {
    (Z(Xt, Xt.current), Z(Me, Me.current));
  }
  function Ne(t) {
    (k(Me), ke === t && (ke = null), k(Xt));
  }
  var Xt = A(0);
  function ul(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && ((n = n.dehydrated), n === null || Ou(n) || Ru(n)))
          return e;
      } else if (
        e.tag === 19 &&
        (e.memoizedProps.revealOrder === "forwards" ||
          e.memoizedProps.revealOrder === "backwards" ||
          e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          e.memoizedProps.revealOrder === "together")
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var fn = 0,
    ft = null,
    Nt = null,
    Jt = null,
    cl = !1,
    Fi = !1,
    gi = !1,
    fl = 0,
    Xa = 0,
    Wi = null,
    T1 = 0;
  function Ut() {
    throw Error(o(321));
  }
  function Nr(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ae(t[n], e[n])) return !1;
    return !0;
  }
  function jr(t, e, n, s, r, u) {
    return (
      (fn = u),
      (ft = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (R.H = t === null || t.memoizedState === null ? bd : Gr),
      (gi = !1),
      (u = n(s, r)),
      (gi = !1),
      Fi && (u = Uh(e, n, s, r)),
      kh(t),
      u
    );
  }
  function kh(t) {
    R.H = Za;
    var e = Nt !== null && Nt.next !== null;
    if (((fn = 0), (Jt = Nt = ft = null), (cl = !1), (Xa = 0), (Wi = null), e))
      throw Error(o(300));
    t === null ||
      Ft ||
      ((t = t.dependencies), t !== null && el(t) && (Ft = !0));
  }
  function Uh(t, e, n, s) {
    ft = t;
    var r = 0;
    do {
      if ((Fi && (Wi = null), (Xa = 0), (Fi = !1), 25 <= r))
        throw Error(o(301));
      if (((r += 1), (Jt = Nt = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((R.H = Sd), (u = e(n, s)));
    } while (Fi);
    return u;
  }
  function w1() {
    var t = R.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Qa(e) : e),
      (t = t.useState()[0]),
      (Nt !== null ? Nt.memoizedState : null) !== t && (ft.flags |= 1024),
      e
    );
  }
  function Dr() {
    var t = fl !== 0;
    return ((fl = 0), t);
  }
  function zr(t, e, n) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~n));
  }
  function Cr(t) {
    if (cl) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      cl = !1;
    }
    ((fn = 0), (Jt = Nt = ft = null), (Fi = !1), (Xa = fl = 0), (Wi = null));
  }
  function ce() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Jt === null ? (ft.memoizedState = Jt = t) : (Jt = Jt.next = t), Jt);
  }
  function Qt() {
    if (Nt === null) {
      var t = ft.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Nt.next;
    var e = Jt === null ? ft.memoizedState : Jt.next;
    if (e !== null) ((Jt = e), (Nt = t));
    else {
      if (t === null)
        throw ft.alternate === null ? Error(o(467)) : Error(o(310));
      ((Nt = t),
        (t = {
          memoizedState: Nt.memoizedState,
          baseState: Nt.baseState,
          baseQueue: Nt.baseQueue,
          queue: Nt.queue,
          next: null,
        }),
        Jt === null ? (ft.memoizedState = Jt = t) : (Jt = Jt.next = t));
    }
    return Jt;
  }
  function hl() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Qa(t) {
    var e = Xa;
    return (
      (Xa += 1),
      Wi === null && (Wi = []),
      (t = Dh(Wi, t, e)),
      (e = ft),
      (Jt === null ? e.memoizedState : Jt.next) === null &&
        ((e = e.alternate),
        (R.H = e === null || e.memoizedState === null ? bd : Gr)),
      t
    );
  }
  function dl(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Qa(t);
      if (t.$$typeof === H) return se(t);
    }
    throw Error(o(438, String(t)));
  }
  function Or(t) {
    var e = null,
      n = ft.updateQueue;
    if ((n !== null && (e = n.memoCache), e == null)) {
      var s = ft.alternate;
      s !== null &&
        ((s = s.updateQueue),
        s !== null &&
          ((s = s.memoCache),
          s != null &&
            (e = {
              data: s.data.map(function (r) {
                return r.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      n === null && ((n = hl()), (ft.updateQueue = n)),
      (n.memoCache = e),
      (n = e.data[e.index]),
      n === void 0)
    )
      for (n = e.data[e.index] = Array(t), s = 0; s < t; s++) n[s] = tt;
    return (e.index++, n);
  }
  function hn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ml(t) {
    var e = Qt();
    return Rr(e, Nt, t);
  }
  function Rr(t, e, n) {
    var s = t.queue;
    if (s === null) throw Error(o(311));
    s.lastRenderedReducer = n;
    var r = t.baseQueue,
      u = s.pending;
    if (u !== null) {
      if (r !== null) {
        var d = r.next;
        ((r.next = u.next), (u.next = d));
      }
      ((e.baseQueue = r = u), (s.pending = null));
    }
    if (((u = t.baseState), r === null)) t.memoizedState = u;
    else {
      e = r.next;
      var v = (d = null),
        T = null,
        D = e,
        L = !1;
      do {
        var U = D.lane & -536870913;
        if (U !== D.lane ? (vt & U) === U : (fn & U) === U) {
          var z = D.revertLane;
          if (z === 0)
            (T !== null &&
              (T = T.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: D.action,
                  hasEagerState: D.hasEagerState,
                  eagerState: D.eagerState,
                  next: null,
                }),
              U === Xi && (L = !0));
          else if ((fn & z) === z) {
            ((D = D.next), z === Xi && (L = !0));
            continue;
          } else
            ((U = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null,
            }),
              T === null ? ((v = T = U), (d = u)) : (T = T.next = U),
              (ft.lanes |= z),
              (Bn |= z));
          ((U = D.action),
            gi && n(u, U),
            (u = D.hasEagerState ? D.eagerState : n(u, U)));
        } else
          ((z = {
            lane: U,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null,
          }),
            T === null ? ((v = T = z), (d = u)) : (T = T.next = z),
            (ft.lanes |= U),
            (Bn |= U));
        D = D.next;
      } while (D !== null && D !== e);
      if (
        (T === null ? (d = u) : (T.next = v),
        !Ae(u, t.memoizedState) && ((Ft = !0), L && ((n = Qi), n !== null)))
      )
        throw n;
      ((t.memoizedState = u),
        (t.baseState = d),
        (t.baseQueue = T),
        (s.lastRenderedState = u));
    }
    return (r === null && (s.lanes = 0), [t.memoizedState, s.dispatch]);
  }
  function Vr(t) {
    var e = Qt(),
      n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var s = n.dispatch,
      r = n.pending,
      u = e.memoizedState;
    if (r !== null) {
      n.pending = null;
      var d = (r = r.next);
      do ((u = t(u, d.action)), (d = d.next));
      while (d !== r);
      (Ae(u, e.memoizedState) || (Ft = !0),
        (e.memoizedState = u),
        e.baseQueue === null && (e.baseState = u),
        (n.lastRenderedState = u));
    }
    return [u, s];
  }
  function Hh(t, e, n) {
    var s = ft,
      r = Qt(),
      u = St;
    if (u) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var d = !Ae((Nt || r).memoizedState, n);
    if (
      (d && ((r.memoizedState = n), (Ft = !0)),
      (r = r.queue),
      Br(Gh.bind(null, s, r, t), [t]),
      r.getSnapshot !== e || d || (Jt !== null && Jt.memoizedState.tag & 1))
    ) {
      if (
        ((s.flags |= 2048),
        Pi(9, { destroy: void 0 }, Yh.bind(null, s, r, n, e), null),
        Ot === null)
      )
        throw Error(o(349));
      u || (fn & 127) !== 0 || qh(s, e, n);
    }
    return n;
  }
  function qh(t, e, n) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: n }),
      (e = ft.updateQueue),
      e === null
        ? ((e = hl()), (ft.updateQueue = e), (e.stores = [t]))
        : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t)));
  }
  function Yh(t, e, n, s) {
    ((e.value = n), (e.getSnapshot = s), Xh(e) && Qh(t));
  }
  function Gh(t, e, n) {
    return n(function () {
      Xh(e) && Qh(t);
    });
  }
  function Xh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ae(t, n);
    } catch {
      return !0;
    }
  }
  function Qh(t) {
    var e = oi(t, 2);
    e !== null && xe(e, t, 2);
  }
  function _r(t) {
    var e = ce();
    if (typeof t == "function") {
      var n = t;
      if (((t = n()), gi)) {
        wn(!0);
        try {
          n();
        } finally {
          wn(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: hn,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Kh(t, e, n, s) {
    return ((t.baseState = n), Rr(t, Nt, typeof s == "function" ? s : hn));
  }
  function A1(t, e, n, s, r) {
    if (yl(t)) throw Error(o(485));
    if (((t = e.action), t !== null)) {
      var u = {
        payload: r,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (d) {
          u.listeners.push(d);
        },
      };
      (R.T !== null ? n(!0) : (u.isTransition = !1),
        s(u),
        (n = e.pending),
        n === null
          ? ((u.next = e.pending = u), Zh(e, u))
          : ((u.next = n.next), (e.pending = n.next = u)));
    }
  }
  function Zh(t, e) {
    var n = e.action,
      s = e.payload,
      r = t.state;
    if (e.isTransition) {
      var u = R.T,
        d = {};
      R.T = d;
      try {
        var v = n(r, s),
          T = R.S;
        (T !== null && T(d, v), Jh(t, e, v));
      } catch (D) {
        Lr(t, e, D);
      } finally {
        (u !== null && d.types !== null && (u.types = d.types), (R.T = u));
      }
    } else
      try {
        ((u = n(r, s)), Jh(t, e, u));
      } catch (D) {
        Lr(t, e, D);
      }
  }
  function Jh(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
          function (s) {
            Fh(t, e, s);
          },
          function (s) {
            return Lr(t, e, s);
          },
        )
      : Fh(t, e, n);
  }
  function Fh(t, e, n) {
    ((e.status = "fulfilled"),
      (e.value = n),
      Wh(e),
      (t.state = n),
      (e = t.pending),
      e !== null &&
        ((n = e.next),
        n === e ? (t.pending = null) : ((n = n.next), (e.next = n), Zh(t, n))));
  }
  function Lr(t, e, n) {
    var s = t.pending;
    if (((t.pending = null), s !== null)) {
      s = s.next;
      do ((e.status = "rejected"), (e.reason = n), Wh(e), (e = e.next));
      while (e !== s);
    }
    t.action = null;
  }
  function Wh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Ph(t, e) {
    return e;
  }
  function $h(t, e) {
    if (St) {
      var n = Ot.formState;
      if (n !== null) {
        t: {
          var s = ft;
          if (St) {
            if (Vt) {
              e: {
                for (var r = Vt, u = Be; r.nodeType !== 8; ) {
                  if (!u) {
                    r = null;
                    break e;
                  }
                  if (((r = Ue(r.nextSibling)), r === null)) {
                    r = null;
                    break e;
                  }
                }
                ((u = r.data), (r = u === "F!" || u === "F" ? r : null));
              }
              if (r) {
                ((Vt = Ue(r.nextSibling)), (s = r.data === "F!"));
                break t;
              }
            }
            jn(s);
          }
          s = !1;
        }
        s && (e = n[0]);
      }
    }
    return (
      (n = ce()),
      (n.memoizedState = n.baseState = e),
      (s = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ph,
        lastRenderedState: e,
      }),
      (n.queue = s),
      (n = yd.bind(null, ft, s)),
      (s.dispatch = n),
      (s = _r(!1)),
      (u = Yr.bind(null, ft, !1, s.queue)),
      (s = ce()),
      (r = { state: e, dispatch: null, action: t, pending: null }),
      (s.queue = r),
      (n = A1.bind(null, ft, r, u, n)),
      (r.dispatch = n),
      (s.memoizedState = t),
      [e, n, !1]
    );
  }
  function Ih(t) {
    var e = Qt();
    return td(e, Nt, t);
  }
  function td(t, e, n) {
    if (
      ((e = Rr(t, e, Ph)[0]),
      (t = ml(hn)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var s = Qa(e);
      } catch (d) {
        throw d === Ki ? al : d;
      }
    else s = e;
    e = Qt();
    var r = e.queue,
      u = r.dispatch;
    return (
      n !== e.memoizedState &&
        ((ft.flags |= 2048),
        Pi(9, { destroy: void 0 }, E1.bind(null, r, n), null)),
      [s, u, t]
    );
  }
  function E1(t, e) {
    t.action = e;
  }
  function ed(t) {
    var e = Qt(),
      n = Nt;
    if (n !== null) return td(e, n, t);
    (Qt(), (e = e.memoizedState), (n = Qt()));
    var s = n.queue.dispatch;
    return ((n.memoizedState = t), [e, s, !1]);
  }
  function Pi(t, e, n, s) {
    return (
      (t = { tag: t, create: n, deps: s, inst: e, next: null }),
      (e = ft.updateQueue),
      e === null && ((e = hl()), (ft.updateQueue = e)),
      (n = e.lastEffect),
      n === null
        ? (e.lastEffect = t.next = t)
        : ((s = n.next), (n.next = t), (t.next = s), (e.lastEffect = t)),
      t
    );
  }
  function nd() {
    return Qt().memoizedState;
  }
  function pl(t, e, n, s) {
    var r = ce();
    ((ft.flags |= t),
      (r.memoizedState = Pi(
        1 | e,
        { destroy: void 0 },
        n,
        s === void 0 ? null : s,
      )));
  }
  function gl(t, e, n, s) {
    var r = Qt();
    s = s === void 0 ? null : s;
    var u = r.memoizedState.inst;
    Nt !== null && s !== null && Nr(s, Nt.memoizedState.deps)
      ? (r.memoizedState = Pi(e, u, n, s))
      : ((ft.flags |= t), (r.memoizedState = Pi(1 | e, u, n, s)));
  }
  function id(t, e) {
    pl(8390656, 8, t, e);
  }
  function Br(t, e) {
    gl(2048, 8, t, e);
  }
  function M1(t) {
    ft.flags |= 4;
    var e = ft.updateQueue;
    if (e === null) ((e = hl()), (ft.updateQueue = e), (e.events = [t]));
    else {
      var n = e.events;
      n === null ? (e.events = [t]) : n.push(t);
    }
  }
  function ad(t) {
    var e = Qt().memoizedState;
    return (
      M1({ ref: e, nextImpl: t }),
      function () {
        if ((At & 2) !== 0) throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function sd(t, e) {
    return gl(4, 2, t, e);
  }
  function ld(t, e) {
    return gl(4, 4, t, e);
  }
  function od(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function () {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function rd(t, e, n) {
    ((n = n != null ? n.concat([t]) : null), gl(4, 4, od.bind(null, e, t), n));
  }
  function kr() {}
  function ud(t, e) {
    var n = Qt();
    e = e === void 0 ? null : e;
    var s = n.memoizedState;
    return e !== null && Nr(e, s[1]) ? s[0] : ((n.memoizedState = [t, e]), t);
  }
  function cd(t, e) {
    var n = Qt();
    e = e === void 0 ? null : e;
    var s = n.memoizedState;
    if (e !== null && Nr(e, s[1])) return s[0];
    if (((s = t()), gi)) {
      wn(!0);
      try {
        t();
      } finally {
        wn(!1);
      }
    }
    return ((n.memoizedState = [s, e]), s);
  }
  function Ur(t, e, n) {
    return n === void 0 || ((fn & 1073741824) !== 0 && (vt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = n), (t = fm()), (ft.lanes |= t), (Bn |= t), n);
  }
  function fd(t, e, n, s) {
    return Ae(n, e)
      ? n
      : Ji.current !== null
        ? ((t = Ur(t, n, s)), Ae(t, e) || (Ft = !0), t)
        : (fn & 42) === 0 || ((fn & 1073741824) !== 0 && (vt & 261930) === 0)
          ? ((Ft = !0), (t.memoizedState = n))
          : ((t = fm()), (ft.lanes |= t), (Bn |= t), e);
  }
  function hd(t, e, n, s, r) {
    var u = X.p;
    X.p = u !== 0 && 8 > u ? u : 8;
    var d = R.T,
      v = {};
    ((R.T = v), Yr(t, !1, e, n));
    try {
      var T = r(),
        D = R.S;
      if (
        (D !== null && D(v, T),
        T !== null && typeof T == "object" && typeof T.then == "function")
      ) {
        var L = S1(T, s);
        Ka(t, e, L, ze(t));
      } else Ka(t, e, s, ze(t));
    } catch (U) {
      Ka(t, e, { then: function () {}, status: "rejected", reason: U }, ze());
    } finally {
      ((X.p = u),
        d !== null && v.types !== null && (d.types = v.types),
        (R.T = d));
    }
  }
  function N1() {}
  function Hr(t, e, n, s) {
    if (t.tag !== 5) throw Error(o(476));
    var r = dd(t).queue;
    hd(
      t,
      r,
      e,
      K,
      n === null
        ? N1
        : function () {
            return (md(t), n(s));
          },
    );
  }
  function dd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: K,
      baseState: K,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: hn,
        lastRenderedState: K,
      },
      next: null,
    };
    var n = {};
    return (
      (e.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: hn,
          lastRenderedState: n,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function md(t) {
    var e = dd(t);
    (e.next === null && (e = t.alternate.memoizedState),
      Ka(t, e.next.queue, {}, ze()));
  }
  function qr() {
    return se(us);
  }
  function pd() {
    return Qt().memoizedState;
  }
  function gd() {
    return Qt().memoizedState;
  }
  function j1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = ze();
          t = Cn(n);
          var s = On(e, t, n);
          (s !== null && (xe(s, e, n), qa(s, e, n)),
            (e = { cache: gr() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function D1(t, e, n) {
    var s = ze();
    ((n = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      yl(t)
        ? vd(e, n)
        : ((n = sr(t, e, n, s)), n !== null && (xe(n, t, s), xd(n, e, s))));
  }
  function yd(t, e, n) {
    var s = ze();
    Ka(t, e, n, s);
  }
  function Ka(t, e, n, s) {
    var r = {
      lane: s,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (yl(t)) vd(e, r);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = e.lastRenderedReducer), u !== null)
      )
        try {
          var d = e.lastRenderedState,
            v = u(d, n);
          if (((r.hasEagerState = !0), (r.eagerState = v), Ae(v, d)))
            return (Ps(t, e, r, 0), Ot === null && Ws(), !1);
        } catch {
        } finally {
        }
      if (((n = sr(t, e, r, s)), n !== null))
        return (xe(n, t, s), xd(n, e, s), !0);
    }
    return !1;
  }
  function Yr(t, e, n, s) {
    if (
      ((s = {
        lane: 2,
        revertLane: bu(),
        gesture: null,
        action: s,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      yl(t))
    ) {
      if (e) throw Error(o(479));
    } else ((e = sr(t, n, s, 2)), e !== null && xe(e, t, 2));
  }
  function yl(t) {
    var e = t.alternate;
    return t === ft || (e !== null && e === ft);
  }
  function vd(t, e) {
    Fi = cl = !0;
    var n = t.pending;
    (n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
      (t.pending = e));
  }
  function xd(t, e, n) {
    if ((n & 4194048) !== 0) {
      var s = e.lanes;
      ((s &= t.pendingLanes), (n |= s), (e.lanes = n), Af(t, n));
    }
  }
  var Za = {
    readContext: se,
    use: dl,
    useCallback: Ut,
    useContext: Ut,
    useEffect: Ut,
    useImperativeHandle: Ut,
    useLayoutEffect: Ut,
    useInsertionEffect: Ut,
    useMemo: Ut,
    useReducer: Ut,
    useRef: Ut,
    useState: Ut,
    useDebugValue: Ut,
    useDeferredValue: Ut,
    useTransition: Ut,
    useSyncExternalStore: Ut,
    useId: Ut,
    useHostTransitionStatus: Ut,
    useFormState: Ut,
    useActionState: Ut,
    useOptimistic: Ut,
    useMemoCache: Ut,
    useCacheRefresh: Ut,
  };
  Za.useEffectEvent = Ut;
  var bd = {
      readContext: se,
      use: dl,
      useCallback: function (t, e) {
        return ((ce().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: se,
      useEffect: id,
      useImperativeHandle: function (t, e, n) {
        ((n = n != null ? n.concat([t]) : null),
          pl(4194308, 4, od.bind(null, e, t), n));
      },
      useLayoutEffect: function (t, e) {
        return pl(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        pl(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var n = ce();
        e = e === void 0 ? null : e;
        var s = t();
        if (gi) {
          wn(!0);
          try {
            t();
          } finally {
            wn(!1);
          }
        }
        return ((n.memoizedState = [s, e]), s);
      },
      useReducer: function (t, e, n) {
        var s = ce();
        if (n !== void 0) {
          var r = n(e);
          if (gi) {
            wn(!0);
            try {
              n(e);
            } finally {
              wn(!1);
            }
          }
        } else r = e;
        return (
          (s.memoizedState = s.baseState = r),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: r,
          }),
          (s.queue = t),
          (t = t.dispatch = D1.bind(null, ft, t)),
          [s.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = ce();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = _r(t);
        var e = t.queue,
          n = yd.bind(null, ft, e);
        return ((e.dispatch = n), [t.memoizedState, n]);
      },
      useDebugValue: kr,
      useDeferredValue: function (t, e) {
        var n = ce();
        return Ur(n, t, e);
      },
      useTransition: function () {
        var t = _r(!1);
        return (
          (t = hd.bind(null, ft, t.queue, !0, !1)),
          (ce().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, n) {
        var s = ft,
          r = ce();
        if (St) {
          if (n === void 0) throw Error(o(407));
          n = n();
        } else {
          if (((n = e()), Ot === null)) throw Error(o(349));
          (vt & 127) !== 0 || qh(s, e, n);
        }
        r.memoizedState = n;
        var u = { value: n, getSnapshot: e };
        return (
          (r.queue = u),
          id(Gh.bind(null, s, u, t), [t]),
          (s.flags |= 2048),
          Pi(9, { destroy: void 0 }, Yh.bind(null, s, u, n, e), null),
          n
        );
      },
      useId: function () {
        var t = ce(),
          e = Ot.identifierPrefix;
        if (St) {
          var n = We,
            s = Fe;
          ((n = (s & ~(1 << (32 - we(s) - 1))).toString(32) + n),
            (e = "_" + e + "R_" + n),
            (n = fl++),
            0 < n && (e += "H" + n.toString(32)),
            (e += "_"));
        } else ((n = T1++), (e = "_" + e + "r_" + n.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: qr,
      useFormState: $h,
      useActionState: $h,
      useOptimistic: function (t) {
        var e = ce();
        e.memoizedState = e.baseState = t;
        var n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = n),
          (e = Yr.bind(null, ft, !0, n)),
          (n.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Or,
      useCacheRefresh: function () {
        return (ce().memoizedState = j1.bind(null, ft));
      },
      useEffectEvent: function (t) {
        var e = ce(),
          n = { impl: t };
        return (
          (e.memoizedState = n),
          function () {
            if ((At & 2) !== 0) throw Error(o(440));
            return n.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Gr = {
      readContext: se,
      use: dl,
      useCallback: ud,
      useContext: se,
      useEffect: Br,
      useImperativeHandle: rd,
      useInsertionEffect: sd,
      useLayoutEffect: ld,
      useMemo: cd,
      useReducer: ml,
      useRef: nd,
      useState: function () {
        return ml(hn);
      },
      useDebugValue: kr,
      useDeferredValue: function (t, e) {
        var n = Qt();
        return fd(n, Nt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ml(hn)[0],
          e = Qt().memoizedState;
        return [typeof t == "boolean" ? t : Qa(t), e];
      },
      useSyncExternalStore: Hh,
      useId: pd,
      useHostTransitionStatus: qr,
      useFormState: Ih,
      useActionState: Ih,
      useOptimistic: function (t, e) {
        var n = Qt();
        return Kh(n, Nt, t, e);
      },
      useMemoCache: Or,
      useCacheRefresh: gd,
    };
  Gr.useEffectEvent = ad;
  var Sd = {
    readContext: se,
    use: dl,
    useCallback: ud,
    useContext: se,
    useEffect: Br,
    useImperativeHandle: rd,
    useInsertionEffect: sd,
    useLayoutEffect: ld,
    useMemo: cd,
    useReducer: Vr,
    useRef: nd,
    useState: function () {
      return Vr(hn);
    },
    useDebugValue: kr,
    useDeferredValue: function (t, e) {
      var n = Qt();
      return Nt === null ? Ur(n, t, e) : fd(n, Nt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Vr(hn)[0],
        e = Qt().memoizedState;
      return [typeof t == "boolean" ? t : Qa(t), e];
    },
    useSyncExternalStore: Hh,
    useId: pd,
    useHostTransitionStatus: qr,
    useFormState: ed,
    useActionState: ed,
    useOptimistic: function (t, e) {
      var n = Qt();
      return Nt !== null
        ? Kh(n, Nt, t, e)
        : ((n.baseState = t), [t, n.queue.dispatch]);
    },
    useMemoCache: Or,
    useCacheRefresh: gd,
  };
  Sd.useEffectEvent = ad;
  function Xr(t, e, n, s) {
    ((e = t.memoizedState),
      (n = n(s, e)),
      (n = n == null ? e : b({}, e, n)),
      (t.memoizedState = n),
      t.lanes === 0 && (t.updateQueue.baseState = n));
  }
  var Qr = {
    enqueueSetState: function (t, e, n) {
      t = t._reactInternals;
      var s = ze(),
        r = Cn(s);
      ((r.payload = e),
        n != null && (r.callback = n),
        (e = On(t, r, s)),
        e !== null && (xe(e, t, s), qa(e, t, s)));
    },
    enqueueReplaceState: function (t, e, n) {
      t = t._reactInternals;
      var s = ze(),
        r = Cn(s);
      ((r.tag = 1),
        (r.payload = e),
        n != null && (r.callback = n),
        (e = On(t, r, s)),
        e !== null && (xe(e, t, s), qa(e, t, s)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var n = ze(),
        s = Cn(n);
      ((s.tag = 2),
        e != null && (s.callback = e),
        (e = On(t, s, n)),
        e !== null && (xe(e, t, n), qa(e, t, n)));
    },
  };
  function Td(t, e, n, s, r, u, d) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(s, u, d)
        : e.prototype && e.prototype.isPureReactComponent
          ? !Ra(n, s) || !Ra(r, u)
          : !0
    );
  }
  function wd(t, e, n, s) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(n, s),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(n, s),
      e.state !== t && Qr.enqueueReplaceState(e, e.state, null));
  }
  function yi(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var s in e) s !== "ref" && (n[s] = e[s]);
    }
    if ((t = t.defaultProps)) {
      n === e && (n = b({}, n));
      for (var r in t) n[r] === void 0 && (n[r] = t[r]);
    }
    return n;
  }
  function Ad(t) {
    Fs(t);
  }
  function Ed(t) {
    console.error(t);
  }
  function Md(t) {
    Fs(t);
  }
  function vl(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (s) {
      setTimeout(function () {
        throw s;
      });
    }
  }
  function Nd(t, e, n) {
    try {
      var s = t.onCaughtError;
      s(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (r) {
      setTimeout(function () {
        throw r;
      });
    }
  }
  function Kr(t, e, n) {
    return (
      (n = Cn(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        vl(t, e);
      }),
      n
    );
  }
  function jd(t) {
    return ((t = Cn(t)), (t.tag = 3), t);
  }
  function Dd(t, e, n, s) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var u = s.value;
      ((t.payload = function () {
        return r(u);
      }),
        (t.callback = function () {
          Nd(e, n, s);
        }));
    }
    var d = n.stateNode;
    d !== null &&
      typeof d.componentDidCatch == "function" &&
      (t.callback = function () {
        (Nd(e, n, s),
          typeof r != "function" &&
            (kn === null ? (kn = new Set([this])) : kn.add(this)));
        var v = s.stack;
        this.componentDidCatch(s.value, {
          componentStack: v !== null ? v : "",
        });
      });
  }
  function z1(t, e, n, s, r) {
    if (
      ((n.flags |= 32768),
      s !== null && typeof s == "object" && typeof s.then == "function")
    ) {
      if (
        ((e = n.alternate),
        e !== null && Gi(e, n, r, !0),
        (n = Me.current),
        n !== null)
      ) {
        switch (n.tag) {
          case 31:
          case 13:
            return (
              ke === null ? zl() : n.alternate === null && Ht === 0 && (Ht = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = r),
              s === sl
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null ? (n.updateQueue = new Set([s])) : e.add(s),
                  yu(t, s, r)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              s === sl
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([s]),
                      }),
                      (n.updateQueue = e))
                    : ((n = e.retryQueue),
                      n === null ? (e.retryQueue = new Set([s])) : n.add(s)),
                  yu(t, s, r)),
              !1
            );
        }
        throw Error(o(435, n.tag));
      }
      return (yu(t, s, r), zl(), !1);
    }
    if (St)
      return (
        (e = Me.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = r),
            s !== fr && ((t = Error(o(422), { cause: s })), La(Ve(t, n))))
          : (s !== fr && ((e = Error(o(423), { cause: s })), La(Ve(e, n))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (r &= -r),
            (t.lanes |= r),
            (s = Ve(s, n)),
            (r = Kr(t.stateNode, s, r)),
            Tr(t, r),
            Ht !== 4 && (Ht = 2)),
        !1
      );
    var u = Error(o(520), { cause: s });
    if (
      ((u = Ve(u, n)),
      es === null ? (es = [u]) : es.push(u),
      Ht !== 4 && (Ht = 2),
      e === null)
    )
      return !0;
    ((s = Ve(s, n)), (n = e));
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (t = r & -r),
            (n.lanes |= t),
            (t = Kr(n.stateNode, s, t)),
            Tr(n, t),
            !1
          );
        case 1:
          if (
            ((e = n.type),
            (u = n.stateNode),
            (n.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (kn === null || !kn.has(u)))))
          )
            return (
              (n.flags |= 65536),
              (r &= -r),
              (n.lanes |= r),
              (r = jd(r)),
              Dd(r, t, n, s),
              Tr(n, r),
              !1
            );
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Zr = Error(o(461)),
    Ft = !1;
  function le(t, e, n, s) {
    e.child = t === null ? Rh(e, null, n, s) : pi(e, t.child, n, s);
  }
  function zd(t, e, n, s, r) {
    n = n.render;
    var u = e.ref;
    if ("ref" in s) {
      var d = {};
      for (var v in s) v !== "ref" && (d[v] = s[v]);
    } else d = s;
    return (
      fi(e),
      (s = jr(t, e, n, d, u, r)),
      (v = Dr()),
      t !== null && !Ft
        ? (zr(t, e, r), dn(t, e, r))
        : (St && v && ur(e), (e.flags |= 1), le(t, e, s, r), e.child)
    );
  }
  function Cd(t, e, n, s, r) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" &&
        !lr(u) &&
        u.defaultProps === void 0 &&
        n.compare === null
        ? ((e.tag = 15), (e.type = u), Od(t, e, u, s, r))
        : ((t = Is(n.type, null, s, e, e.mode, r)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((u = t.child), !eu(t, r))) {
      var d = u.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Ra), n(d, s) && t.ref === e.ref)
      )
        return dn(t, e, r);
    }
    return (
      (e.flags |= 1),
      (t = on(u, s)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function Od(t, e, n, s, r) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Ra(u, s) && t.ref === e.ref)
        if (((Ft = !1), (e.pendingProps = s = u), eu(t, r)))
          (t.flags & 131072) !== 0 && (Ft = !0);
        else return ((e.lanes = t.lanes), dn(t, e, r));
    }
    return Jr(t, e, n, s, r);
  }
  function Rd(t, e, n, s) {
    var r = s.children,
      u = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      s.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | n : n), t !== null)) {
          for (s = e.child = t.child, r = 0; s !== null; )
            ((r = r | s.lanes | s.childLanes), (s = s.sibling));
          s = r & ~u;
        } else ((s = 0), (e.child = null));
        return Vd(t, e, u, n, s);
      }
      if ((n & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && il(e, u !== null ? u.cachePool : null),
          u !== null ? Lh(e, u) : Ar(),
          Bh(e));
      else
        return (
          (s = e.lanes = 536870912),
          Vd(t, e, u !== null ? u.baseLanes | n : n, n, s)
        );
    } else
      u !== null
        ? (il(e, u.cachePool), Lh(e, u), Vn(), (e.memoizedState = null))
        : (t !== null && il(e, null), Ar(), Vn());
    return (le(t, e, r, n), e.child);
  }
  function Ja(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function Vd(t, e, n, s, r) {
    var u = vr();
    return (
      (u = u === null ? null : { parent: Zt._currentValue, pool: u }),
      (e.memoizedState = { baseLanes: n, cachePool: u }),
      t !== null && il(e, null),
      Ar(),
      Bh(e),
      t !== null && Gi(t, e, s, !0),
      (e.childLanes = r),
      null
    );
  }
  function xl(t, e) {
    return (
      (e = Sl({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function _d(t, e, n) {
    return (
      pi(e, t.child, null, n),
      (t = xl(e, e.pendingProps)),
      (t.flags |= 2),
      Ne(e),
      (e.memoizedState = null),
      t
    );
  }
  function C1(t, e, n) {
    var s = e.pendingProps,
      r = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (St) {
        if (s.mode === "hidden")
          return ((t = xl(e, s)), (e.lanes = 536870912), Ja(null, t));
        if (
          (Mr(e),
          (t = Vt)
            ? ((t = Zm(t, Be)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Mn !== null ? { id: Fe, overflow: We } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = vh(t)),
                (n.return = e),
                (e.child = n),
                (ae = e),
                (Vt = null)))
            : (t = null),
          t === null)
        )
          throw jn(e);
        return ((e.lanes = 536870912), null);
      }
      return xl(e, s);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var d = u.dehydrated;
      if ((Mr(e), r))
        if (e.flags & 256) ((e.flags &= -257), (e = _d(t, e, n)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(o(558));
      else if (
        (Ft || Gi(t, e, n, !1), (r = (n & t.childLanes) !== 0), Ft || r)
      ) {
        if (
          ((s = Ot),
          s !== null && ((d = Ef(s, n)), d !== 0 && d !== u.retryLane))
        )
          throw ((u.retryLane = d), oi(t, d), xe(s, t, d), Zr);
        (zl(), (e = _d(t, e, n)));
      } else
        ((t = u.treeContext),
          (Vt = Ue(d.nextSibling)),
          (ae = e),
          (St = !0),
          (Nn = null),
          (Be = !1),
          t !== null && Sh(e, t),
          (e = xl(e, s)),
          (e.flags |= 4096));
      return e;
    }
    return (
      (t = on(t.child, { mode: s.mode, children: s.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function bl(t, e) {
    var n = e.ref;
    if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Jr(t, e, n, s, r) {
    return (
      fi(e),
      (n = jr(t, e, n, s, void 0, r)),
      (s = Dr()),
      t !== null && !Ft
        ? (zr(t, e, r), dn(t, e, r))
        : (St && s && ur(e), (e.flags |= 1), le(t, e, n, r), e.child)
    );
  }
  function Ld(t, e, n, s, r, u) {
    return (
      fi(e),
      (e.updateQueue = null),
      (n = Uh(e, s, n, r)),
      kh(t),
      (s = Dr()),
      t !== null && !Ft
        ? (zr(t, e, u), dn(t, e, u))
        : (St && s && ur(e), (e.flags |= 1), le(t, e, n, u), e.child)
    );
  }
  function Bd(t, e, n, s, r) {
    if ((fi(e), e.stateNode === null)) {
      var u = Ui,
        d = n.contextType;
      (typeof d == "object" && d !== null && (u = se(d)),
        (u = new n(s, u)),
        (e.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Qr),
        (e.stateNode = u),
        (u._reactInternals = e),
        (u = e.stateNode),
        (u.props = s),
        (u.state = e.memoizedState),
        (u.refs = {}),
        br(e),
        (d = n.contextType),
        (u.context = typeof d == "object" && d !== null ? se(d) : Ui),
        (u.state = e.memoizedState),
        (d = n.getDerivedStateFromProps),
        typeof d == "function" && (Xr(e, n, d, s), (u.state = e.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((d = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          d !== u.state && Qr.enqueueReplaceState(u, u.state, null),
          Ga(e, s, u, r),
          Ya(),
          (u.state = e.memoizedState)),
        typeof u.componentDidMount == "function" && (e.flags |= 4194308),
        (s = !0));
    } else if (t === null) {
      u = e.stateNode;
      var v = e.memoizedProps,
        T = yi(n, v);
      u.props = T;
      var D = u.context,
        L = n.contextType;
      ((d = Ui), typeof L == "object" && L !== null && (d = se(L)));
      var U = n.getDerivedStateFromProps;
      ((L =
        typeof U == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (v = e.pendingProps !== v),
        L ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((v || D !== d) && wd(e, u, s, d)),
        (zn = !1));
      var z = e.memoizedState;
      ((u.state = z),
        Ga(e, s, u, r),
        Ya(),
        (D = e.memoizedState),
        v || z !== D || zn
          ? (typeof U == "function" && (Xr(e, n, U, s), (D = e.memoizedState)),
            (T = zn || Td(e, n, T, s, z, D, d))
              ? (L ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = s),
                (e.memoizedState = D)),
            (u.props = s),
            (u.state = D),
            (u.context = d),
            (s = T))
          : (typeof u.componentDidMount == "function" && (e.flags |= 4194308),
            (s = !1)));
    } else {
      ((u = e.stateNode),
        Sr(t, e),
        (d = e.memoizedProps),
        (L = yi(n, d)),
        (u.props = L),
        (U = e.pendingProps),
        (z = u.context),
        (D = n.contextType),
        (T = Ui),
        typeof D == "object" && D !== null && (T = se(D)),
        (v = n.getDerivedStateFromProps),
        (D =
          typeof v == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((d !== U || z !== T) && wd(e, u, s, T)),
        (zn = !1),
        (z = e.memoizedState),
        (u.state = z),
        Ga(e, s, u, r),
        Ya());
      var O = e.memoizedState;
      d !== U ||
      z !== O ||
      zn ||
      (t !== null && t.dependencies !== null && el(t.dependencies))
        ? (typeof v == "function" && (Xr(e, n, v, s), (O = e.memoizedState)),
          (L =
            zn ||
            Td(e, n, L, s, z, O, T) ||
            (t !== null && t.dependencies !== null && el(t.dependencies)))
            ? (D ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(s, O, T),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(s, O, T)),
              typeof u.componentDidUpdate == "function" && (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (d === t.memoizedProps && z === t.memoizedState) ||
                (e.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (d === t.memoizedProps && z === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = s),
              (e.memoizedState = O)),
          (u.props = s),
          (u.state = O),
          (u.context = T),
          (s = L))
        : (typeof u.componentDidUpdate != "function" ||
            (d === t.memoizedProps && z === t.memoizedState) ||
            (e.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (d === t.memoizedProps && z === t.memoizedState) ||
            (e.flags |= 1024),
          (s = !1));
    }
    return (
      (u = s),
      bl(t, e),
      (s = (e.flags & 128) !== 0),
      u || s
        ? ((u = e.stateNode),
          (n =
            s && typeof n.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (e.flags |= 1),
          t !== null && s
            ? ((e.child = pi(e, t.child, null, r)),
              (e.child = pi(e, null, n, r)))
            : le(t, e, n, r),
          (e.memoizedState = u.state),
          (t = e.child))
        : (t = dn(t, e, r)),
      t
    );
  }
  function kd(t, e, n, s) {
    return (ui(), (e.flags |= 256), le(t, e, n, s), e.child);
  }
  var Fr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Wr(t) {
    return { baseLanes: t, cachePool: Nh() };
  }
  function Pr(t, e, n) {
    return ((t = t !== null ? t.childLanes & ~n : 0), e && (t |= De), t);
  }
  function Ud(t, e, n) {
    var s = e.pendingProps,
      r = !1,
      u = (e.flags & 128) !== 0,
      d;
    if (
      ((d = u) ||
        (d =
          t !== null && t.memoizedState === null ? !1 : (Xt.current & 2) !== 0),
      d && ((r = !0), (e.flags &= -129)),
      (d = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (St) {
        if (
          (r ? Rn(e) : Vn(),
          (t = Vt)
            ? ((t = Zm(t, Be)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Mn !== null ? { id: Fe, overflow: We } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = vh(t)),
                (n.return = e),
                (e.child = n),
                (ae = e),
                (Vt = null)))
            : (t = null),
          t === null)
        )
          throw jn(e);
        return (Ru(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      var v = s.children;
      return (
        (s = s.fallback),
        r
          ? (Vn(),
            (r = e.mode),
            (v = Sl({ mode: "hidden", children: v }, r)),
            (s = ri(s, r, n, null)),
            (v.return = e),
            (s.return = e),
            (v.sibling = s),
            (e.child = v),
            (s = e.child),
            (s.memoizedState = Wr(n)),
            (s.childLanes = Pr(t, d, n)),
            (e.memoizedState = Fr),
            Ja(null, s))
          : (Rn(e), $r(e, v))
      );
    }
    var T = t.memoizedState;
    if (T !== null && ((v = T.dehydrated), v !== null)) {
      if (u)
        e.flags & 256
          ? (Rn(e), (e.flags &= -257), (e = Ir(t, e, n)))
          : e.memoizedState !== null
            ? (Vn(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (Vn(),
              (v = s.fallback),
              (r = e.mode),
              (s = Sl({ mode: "visible", children: s.children }, r)),
              (v = ri(v, r, n, null)),
              (v.flags |= 2),
              (s.return = e),
              (v.return = e),
              (s.sibling = v),
              (e.child = s),
              pi(e, t.child, null, n),
              (s = e.child),
              (s.memoizedState = Wr(n)),
              (s.childLanes = Pr(t, d, n)),
              (e.memoizedState = Fr),
              (e = Ja(null, s)));
      else if ((Rn(e), Ru(v))) {
        if (((d = v.nextSibling && v.nextSibling.dataset), d)) var D = d.dgst;
        ((d = D),
          (s = Error(o(419))),
          (s.stack = ""),
          (s.digest = d),
          La({ value: s, source: null, stack: null }),
          (e = Ir(t, e, n)));
      } else if (
        (Ft || Gi(t, e, n, !1), (d = (n & t.childLanes) !== 0), Ft || d)
      ) {
        if (
          ((d = Ot),
          d !== null && ((s = Ef(d, n)), s !== 0 && s !== T.retryLane))
        )
          throw ((T.retryLane = s), oi(t, s), xe(d, t, s), Zr);
        (Ou(v) || zl(), (e = Ir(t, e, n)));
      } else
        Ou(v)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = T.treeContext),
            (Vt = Ue(v.nextSibling)),
            (ae = e),
            (St = !0),
            (Nn = null),
            (Be = !1),
            t !== null && Sh(e, t),
            (e = $r(e, s.children)),
            (e.flags |= 4096));
      return e;
    }
    return r
      ? (Vn(),
        (v = s.fallback),
        (r = e.mode),
        (T = t.child),
        (D = T.sibling),
        (s = on(T, { mode: "hidden", children: s.children })),
        (s.subtreeFlags = T.subtreeFlags & 65011712),
        D !== null ? (v = on(D, v)) : ((v = ri(v, r, n, null)), (v.flags |= 2)),
        (v.return = e),
        (s.return = e),
        (s.sibling = v),
        (e.child = s),
        Ja(null, s),
        (s = e.child),
        (v = t.child.memoizedState),
        v === null
          ? (v = Wr(n))
          : ((r = v.cachePool),
            r !== null
              ? ((T = Zt._currentValue),
                (r = r.parent !== T ? { parent: T, pool: T } : r))
              : (r = Nh()),
            (v = { baseLanes: v.baseLanes | n, cachePool: r })),
        (s.memoizedState = v),
        (s.childLanes = Pr(t, d, n)),
        (e.memoizedState = Fr),
        Ja(t.child, s))
      : (Rn(e),
        (n = t.child),
        (t = n.sibling),
        (n = on(n, { mode: "visible", children: s.children })),
        (n.return = e),
        (n.sibling = null),
        t !== null &&
          ((d = e.deletions),
          d === null ? ((e.deletions = [t]), (e.flags |= 16)) : d.push(t)),
        (e.child = n),
        (e.memoizedState = null),
        n);
  }
  function $r(t, e) {
    return (
      (e = Sl({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function Sl(t, e) {
    return ((t = Ee(22, t, null, e)), (t.lanes = 0), t);
  }
  function Ir(t, e, n) {
    return (
      pi(e, t.child, null, n),
      (t = $r(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function Hd(t, e, n) {
    t.lanes |= e;
    var s = t.alternate;
    (s !== null && (s.lanes |= e), mr(t.return, e, n));
  }
  function tu(t, e, n, s, r, u) {
    var d = t.memoizedState;
    d === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: s,
          tail: n,
          tailMode: r,
          treeForkCount: u,
        })
      : ((d.isBackwards = e),
        (d.rendering = null),
        (d.renderingStartTime = 0),
        (d.last = s),
        (d.tail = n),
        (d.tailMode = r),
        (d.treeForkCount = u));
  }
  function qd(t, e, n) {
    var s = e.pendingProps,
      r = s.revealOrder,
      u = s.tail;
    s = s.children;
    var d = Xt.current,
      v = (d & 2) !== 0;
    if (
      (v ? ((d = (d & 1) | 2), (e.flags |= 128)) : (d &= 1),
      Z(Xt, d),
      le(t, e, s, n),
      (s = St ? _a : 0),
      !v && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && Hd(t, n, e);
        else if (t.tag === 19) Hd(t, n, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (r) {
      case "forwards":
        for (n = e.child, r = null; n !== null; )
          ((t = n.alternate),
            t !== null && ul(t) === null && (r = n),
            (n = n.sibling));
        ((n = r),
          n === null
            ? ((r = e.child), (e.child = null))
            : ((r = n.sibling), (n.sibling = null)),
          tu(e, !1, r, n, u, s));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, r = e.child, e.child = null; r !== null; ) {
          if (((t = r.alternate), t !== null && ul(t) === null)) {
            e.child = r;
            break;
          }
          ((t = r.sibling), (r.sibling = n), (n = r), (r = t));
        }
        tu(e, !0, n, null, u, s);
        break;
      case "together":
        tu(e, !1, null, null, void 0, s);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function dn(t, e, n) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Bn |= e.lanes),
      (n & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Gi(t, e, n, !1), (n & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(o(153));
    if (e.child !== null) {
      for (
        t = e.child, n = on(t, t.pendingProps), e.child = n, n.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (n = n.sibling = on(t, t.pendingProps)),
          (n.return = e));
      n.sibling = null;
    }
    return e.child;
  }
  function eu(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && el(t)));
  }
  function O1(t, e, n) {
    switch (e.tag) {
      case 3:
        (Gt(e, e.stateNode.containerInfo),
          Dn(e, Zt, t.memoizedState.cache),
          ui());
        break;
      case 27:
      case 5:
        ba(e);
        break;
      case 4:
        Gt(e, e.stateNode.containerInfo);
        break;
      case 10:
        Dn(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), Mr(e), null);
        break;
      case 13:
        var s = e.memoizedState;
        if (s !== null)
          return s.dehydrated !== null
            ? (Rn(e), (e.flags |= 128), null)
            : (n & e.child.childLanes) !== 0
              ? Ud(t, e, n)
              : (Rn(e), (t = dn(t, e, n)), t !== null ? t.sibling : null);
        Rn(e);
        break;
      case 19:
        var r = (t.flags & 128) !== 0;
        if (
          ((s = (n & e.childLanes) !== 0),
          s || (Gi(t, e, n, !1), (s = (n & e.childLanes) !== 0)),
          r)
        ) {
          if (s) return qd(t, e, n);
          e.flags |= 128;
        }
        if (
          ((r = e.memoizedState),
          r !== null &&
            ((r.rendering = null), (r.tail = null), (r.lastEffect = null)),
          Z(Xt, Xt.current),
          s)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), Rd(t, e, n, e.pendingProps));
      case 24:
        Dn(e, Zt, t.memoizedState.cache);
    }
    return dn(t, e, n);
  }
  function Yd(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Ft = !0;
      else {
        if (!eu(t, n) && (e.flags & 128) === 0) return ((Ft = !1), O1(t, e, n));
        Ft = (t.flags & 131072) !== 0;
      }
    else ((Ft = !1), St && (e.flags & 1048576) !== 0 && bh(e, _a, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var s = e.pendingProps;
          if (((t = di(e.elementType)), (e.type = t), typeof t == "function"))
            lr(t)
              ? ((s = yi(t, s)), (e.tag = 1), (e = Bd(null, e, t, s, n)))
              : ((e.tag = 0), (e = Jr(null, e, t, s, n)));
          else {
            if (t != null) {
              var r = t.$$typeof;
              if (r === Y) {
                ((e.tag = 11), (e = zd(null, e, t, s, n)));
                break t;
              } else if (r === J) {
                ((e.tag = 14), (e = Cd(null, e, t, s, n)));
                break t;
              }
            }
            throw ((e = Yt(t) || t), Error(o(306, e, "")));
          }
        }
        return e;
      case 0:
        return Jr(t, e, e.type, e.pendingProps, n);
      case 1:
        return ((s = e.type), (r = yi(s, e.pendingProps)), Bd(t, e, s, r, n));
      case 3:
        t: {
          if ((Gt(e, e.stateNode.containerInfo), t === null))
            throw Error(o(387));
          s = e.pendingProps;
          var u = e.memoizedState;
          ((r = u.element), Sr(t, e), Ga(e, s, null, n));
          var d = e.memoizedState;
          if (
            ((s = d.cache),
            Dn(e, Zt, s),
            s !== u.cache && pr(e, [Zt], n, !0),
            Ya(),
            (s = d.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: s, isDehydrated: !1, cache: d.cache }),
              (e.updateQueue.baseState = u),
              (e.memoizedState = u),
              e.flags & 256)
            ) {
              e = kd(t, e, s, n);
              break t;
            } else if (s !== r) {
              ((r = Ve(Error(o(424)), e)), La(r), (e = kd(t, e, s, n)));
              break t;
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                Vt = Ue(t.firstChild),
                  ae = e,
                  St = !0,
                  Nn = null,
                  Be = !0,
                  n = Rh(e, null, s, n),
                  e.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
            }
          else {
            if ((ui(), s === r)) {
              e = dn(t, e, n);
              break t;
            }
            le(t, e, s, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          bl(t, e),
          t === null
            ? (n = Im(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = n)
              : St ||
                ((n = e.type),
                (t = e.pendingProps),
                (s = Bl(ct.current).createElement(n)),
                (s[ie] = e),
                (s[de] = t),
                oe(s, n, t),
                ee(s),
                (e.stateNode = s))
            : (e.memoizedState = Im(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          ba(e),
          t === null &&
            St &&
            ((s = e.stateNode = Wm(e.type, e.pendingProps, ct.current)),
            (ae = e),
            (Be = !0),
            (r = Vt),
            Yn(e.type) ? ((Vu = r), (Vt = Ue(s.firstChild))) : (Vt = r)),
          le(t, e, e.pendingProps.children, n),
          bl(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            St &&
            ((r = s = Vt) &&
              ((s = rx(s, e.type, e.pendingProps, Be)),
              s !== null
                ? ((e.stateNode = s),
                  (ae = e),
                  (Vt = Ue(s.firstChild)),
                  (Be = !1),
                  (r = !0))
                : (r = !1)),
            r || jn(e)),
          ba(e),
          (r = e.type),
          (u = e.pendingProps),
          (d = t !== null ? t.memoizedProps : null),
          (s = u.children),
          Du(r, u) ? (s = null) : d !== null && Du(r, d) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((r = jr(t, e, w1, null, null, n)), (us._currentValue = r)),
          bl(t, e),
          le(t, e, s, n),
          e.child
        );
      case 6:
        return (
          t === null &&
            St &&
            ((t = n = Vt) &&
              ((n = ux(n, e.pendingProps, Be)),
              n !== null
                ? ((e.stateNode = n), (ae = e), (Vt = null), (t = !0))
                : (t = !1)),
            t || jn(e)),
          null
        );
      case 13:
        return Ud(t, e, n);
      case 4:
        return (
          Gt(e, e.stateNode.containerInfo),
          (s = e.pendingProps),
          t === null ? (e.child = pi(e, null, s, n)) : le(t, e, s, n),
          e.child
        );
      case 11:
        return zd(t, e, e.type, e.pendingProps, n);
      case 7:
        return (le(t, e, e.pendingProps, n), e.child);
      case 8:
        return (le(t, e, e.pendingProps.children, n), e.child);
      case 12:
        return (le(t, e, e.pendingProps.children, n), e.child);
      case 10:
        return (
          (s = e.pendingProps),
          Dn(e, e.type, s.value),
          le(t, e, s.children, n),
          e.child
        );
      case 9:
        return (
          (r = e.type._context),
          (s = e.pendingProps.children),
          fi(e),
          (r = se(r)),
          (s = s(r)),
          (e.flags |= 1),
          le(t, e, s, n),
          e.child
        );
      case 14:
        return Cd(t, e, e.type, e.pendingProps, n);
      case 15:
        return Od(t, e, e.type, e.pendingProps, n);
      case 19:
        return qd(t, e, n);
      case 31:
        return C1(t, e, n);
      case 22:
        return Rd(t, e, n, e.pendingProps);
      case 24:
        return (
          fi(e),
          (s = se(Zt)),
          t === null
            ? ((r = vr()),
              r === null &&
                ((r = Ot),
                (u = gr()),
                (r.pooledCache = u),
                u.refCount++,
                u !== null && (r.pooledCacheLanes |= n),
                (r = u)),
              (e.memoizedState = { parent: s, cache: r }),
              br(e),
              Dn(e, Zt, r))
            : ((t.lanes & n) !== 0 && (Sr(t, e), Ga(e, null, null, n), Ya()),
              (r = t.memoizedState),
              (u = e.memoizedState),
              r.parent !== s
                ? ((r = { parent: s, cache: s }),
                  (e.memoizedState = r),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = r),
                  Dn(e, Zt, s))
                : ((s = u.cache),
                  Dn(e, Zt, s),
                  s !== r.cache && pr(e, [Zt], n, !0))),
          le(t, e, e.pendingProps.children, n),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function mn(t) {
    t.flags |= 4;
  }
  function nu(t, e, n, s, r) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (r & 335544128) === r))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (pm()) t.flags |= 8192;
        else throw ((mi = sl), xr);
    } else t.flags &= -16777217;
  }
  function Gd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !ap(e)))
      if (pm()) t.flags |= 8192;
      else throw ((mi = sl), xr);
  }
  function Tl(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Tf() : 536870912), (t.lanes |= e), (ea |= e)));
  }
  function Fa(t, e) {
    if (!St)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var n = null; e !== null; )
            (e.alternate !== null && (n = e), (e = e.sibling));
          n === null ? (t.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = t.tail;
          for (var s = null; n !== null; )
            (n.alternate !== null && (s = n), (n = n.sibling));
          s === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (s.sibling = null);
      }
  }
  function _t(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      n = 0,
      s = 0;
    if (e)
      for (var r = t.child; r !== null; )
        ((n |= r.lanes | r.childLanes),
          (s |= r.subtreeFlags & 65011712),
          (s |= r.flags & 65011712),
          (r.return = t),
          (r = r.sibling));
    else
      for (r = t.child; r !== null; )
        ((n |= r.lanes | r.childLanes),
          (s |= r.subtreeFlags),
          (s |= r.flags),
          (r.return = t),
          (r = r.sibling));
    return ((t.subtreeFlags |= s), (t.childLanes = n), e);
  }
  function R1(t, e, n) {
    var s = e.pendingProps;
    switch ((cr(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (_t(e), null);
      case 1:
        return (_t(e), null);
      case 3:
        return (
          (n = e.stateNode),
          (s = null),
          t !== null && (s = t.memoizedState.cache),
          e.memoizedState.cache !== s && (e.flags |= 2048),
          cn(Zt),
          Ct(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (t === null || t.child === null) &&
            (Yi(e)
              ? mn(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), hr())),
          _t(e),
          null
        );
      case 26:
        var r = e.type,
          u = e.memoizedState;
        return (
          t === null
            ? (mn(e),
              u !== null ? (_t(e), Gd(e, u)) : (_t(e), nu(e, r, null, s, n)))
            : u
              ? u !== t.memoizedState
                ? (mn(e), _t(e), Gd(e, u))
                : (_t(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== s && mn(e),
                _t(e),
                nu(e, r, t, s, n)),
          null
        );
      case 27:
        if (
          (Rs(e),
          (n = ct.current),
          (r = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== s && mn(e);
        else {
          if (!s) {
            if (e.stateNode === null) throw Error(o(166));
            return (_t(e), null);
          }
          ((t = P.current),
            Yi(e) ? Th(e) : ((t = Wm(r, s, n)), (e.stateNode = t), mn(e)));
        }
        return (_t(e), null);
      case 5:
        if ((Rs(e), (r = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== s && mn(e);
        else {
          if (!s) {
            if (e.stateNode === null) throw Error(o(166));
            return (_t(e), null);
          }
          if (((u = P.current), Yi(e))) Th(e);
          else {
            var d = Bl(ct.current);
            switch (u) {
              case 1:
                u = d.createElementNS("http://www.w3.org/2000/svg", r);
                break;
              case 2:
                u = d.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                break;
              default:
                switch (r) {
                  case "svg":
                    u = d.createElementNS("http://www.w3.org/2000/svg", r);
                    break;
                  case "math":
                    u = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r,
                    );
                    break;
                  case "script":
                    ((u = d.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof s.is == "string"
                        ? d.createElement("select", { is: s.is })
                        : d.createElement("select")),
                      s.multiple
                        ? (u.multiple = !0)
                        : s.size && (u.size = s.size));
                    break;
                  default:
                    u =
                      typeof s.is == "string"
                        ? d.createElement(r, { is: s.is })
                        : d.createElement(r);
                }
            }
            ((u[ie] = e), (u[de] = s));
            t: for (d = e.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6) u.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                ((d.child.return = d), (d = d.child));
                continue;
              }
              if (d === e) break t;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === e) break t;
                d = d.return;
              }
              ((d.sibling.return = d.return), (d = d.sibling));
            }
            e.stateNode = u;
            t: switch ((oe(u, r, s), r)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                s = !!s.autoFocus;
                break t;
              case "img":
                s = !0;
                break t;
              default:
                s = !1;
            }
            s && mn(e);
          }
        }
        return (
          _t(e),
          nu(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, n),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== s && mn(e);
        else {
          if (typeof s != "string" && e.stateNode === null) throw Error(o(166));
          if (((t = ct.current), Yi(e))) {
            if (
              ((t = e.stateNode),
              (n = e.memoizedProps),
              (s = null),
              (r = ae),
              r !== null)
            )
              switch (r.tag) {
                case 27:
                case 5:
                  s = r.memoizedProps;
              }
            ((t[ie] = e),
              (t = !!(
                t.nodeValue === n ||
                (s !== null && s.suppressHydrationWarning === !0) ||
                Um(t.nodeValue, n)
              )),
              t || jn(e, !0));
          } else
            ((t = Bl(t).createTextNode(s)), (t[ie] = e), (e.stateNode = t));
        }
        return (_t(e), null);
      case 31:
        if (((n = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((s = Yi(e)), n !== null)) {
            if (t === null) {
              if (!s) throw Error(o(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(o(557));
              t[ie] = e;
            } else
              (ui(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (_t(e), (t = !1));
          } else
            ((n = hr()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (t = !0));
          if (!t) return e.flags & 256 ? (Ne(e), e) : (Ne(e), null);
          if ((e.flags & 128) !== 0) throw Error(o(558));
        }
        return (_t(e), null);
      case 13:
        if (
          ((s = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((r = Yi(e)), s !== null && s.dehydrated !== null)) {
            if (t === null) {
              if (!r) throw Error(o(318));
              if (
                ((r = e.memoizedState),
                (r = r !== null ? r.dehydrated : null),
                !r)
              )
                throw Error(o(317));
              r[ie] = e;
            } else
              (ui(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (_t(e), (r = !1));
          } else
            ((r = hr()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = r),
              (r = !0));
          if (!r) return e.flags & 256 ? (Ne(e), e) : (Ne(e), null);
        }
        return (
          Ne(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = n), e)
            : ((n = s !== null),
              (t = t !== null && t.memoizedState !== null),
              n &&
                ((s = e.child),
                (r = null),
                s.alternate !== null &&
                  s.alternate.memoizedState !== null &&
                  s.alternate.memoizedState.cachePool !== null &&
                  (r = s.alternate.memoizedState.cachePool.pool),
                (u = null),
                s.memoizedState !== null &&
                  s.memoizedState.cachePool !== null &&
                  (u = s.memoizedState.cachePool.pool),
                u !== r && (s.flags |= 2048)),
              n !== t && n && (e.child.flags |= 8192),
              Tl(e, e.updateQueue),
              _t(e),
              null)
        );
      case 4:
        return (Ct(), t === null && Au(e.stateNode.containerInfo), _t(e), null);
      case 10:
        return (cn(e.type), _t(e), null);
      case 19:
        if ((k(Xt), (s = e.memoizedState), s === null)) return (_t(e), null);
        if (((r = (e.flags & 128) !== 0), (u = s.rendering), u === null))
          if (r) Fa(s, !1);
          else {
            if (Ht !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((u = ul(t)), u !== null)) {
                  for (
                    e.flags |= 128,
                      Fa(s, !1),
                      t = u.updateQueue,
                      e.updateQueue = t,
                      Tl(e, t),
                      e.subtreeFlags = 0,
                      t = n,
                      n = e.child;
                    n !== null;
                  )
                    (yh(n, t), (n = n.sibling));
                  return (
                    Z(Xt, (Xt.current & 1) | 2),
                    St && rn(e, s.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            s.tail !== null &&
              Se() > Nl &&
              ((e.flags |= 128), (r = !0), Fa(s, !1), (e.lanes = 4194304));
          }
        else {
          if (!r)
            if (((t = ul(u)), t !== null)) {
              if (
                ((e.flags |= 128),
                (r = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Tl(e, t),
                Fa(s, !0),
                s.tail === null &&
                  s.tailMode === "hidden" &&
                  !u.alternate &&
                  !St)
              )
                return (_t(e), null);
            } else
              2 * Se() - s.renderingStartTime > Nl &&
                n !== 536870912 &&
                ((e.flags |= 128), (r = !0), Fa(s, !1), (e.lanes = 4194304));
          s.isBackwards
            ? ((u.sibling = e.child), (e.child = u))
            : ((t = s.last),
              t !== null ? (t.sibling = u) : (e.child = u),
              (s.last = u));
        }
        return s.tail !== null
          ? ((t = s.tail),
            (s.rendering = t),
            (s.tail = t.sibling),
            (s.renderingStartTime = Se()),
            (t.sibling = null),
            (n = Xt.current),
            Z(Xt, r ? (n & 1) | 2 : n & 1),
            St && rn(e, s.treeForkCount),
            t)
          : (_t(e), null);
      case 22:
      case 23:
        return (
          Ne(e),
          Er(),
          (s = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== s && (e.flags |= 8192)
            : s && (e.flags |= 8192),
          s
            ? (n & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (_t(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : _t(e),
          (n = e.updateQueue),
          n !== null && Tl(e, n.retryQueue),
          (n = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          (s = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (s = e.memoizedState.cachePool.pool),
          s !== n && (e.flags |= 2048),
          t !== null && k(hi),
          null
        );
      case 24:
        return (
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          cn(Zt),
          _t(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, e.tag));
  }
  function V1(t, e) {
    switch ((cr(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          cn(Zt),
          Ct(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Rs(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((Ne(e), e.alternate === null)) throw Error(o(340));
          ui();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (Ne(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(o(340));
          ui();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (k(Xt), null);
      case 4:
        return (Ct(), null);
      case 10:
        return (cn(e.type), null);
      case 22:
      case 23:
        return (
          Ne(e),
          Er(),
          t !== null && k(hi),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (cn(Zt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Xd(t, e) {
    switch ((cr(e), e.tag)) {
      case 3:
        (cn(Zt), Ct());
        break;
      case 26:
      case 27:
      case 5:
        Rs(e);
        break;
      case 4:
        Ct();
        break;
      case 31:
        e.memoizedState !== null && Ne(e);
        break;
      case 13:
        Ne(e);
        break;
      case 19:
        k(Xt);
        break;
      case 10:
        cn(e.type);
        break;
      case 22:
      case 23:
        (Ne(e), Er(), t !== null && k(hi));
        break;
      case 24:
        cn(Zt);
    }
  }
  function Wa(t, e) {
    try {
      var n = e.updateQueue,
        s = n !== null ? n.lastEffect : null;
      if (s !== null) {
        var r = s.next;
        n = r;
        do {
          if ((n.tag & t) === t) {
            s = void 0;
            var u = n.create,
              d = n.inst;
            ((s = u()), (d.destroy = s));
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (v) {
      Mt(e, e.return, v);
    }
  }
  function _n(t, e, n) {
    try {
      var s = e.updateQueue,
        r = s !== null ? s.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        s = u;
        do {
          if ((s.tag & t) === t) {
            var d = s.inst,
              v = d.destroy;
            if (v !== void 0) {
              ((d.destroy = void 0), (r = e));
              var T = n,
                D = v;
              try {
                D();
              } catch (L) {
                Mt(r, T, L);
              }
            }
          }
          s = s.next;
        } while (s !== u);
      }
    } catch (L) {
      Mt(e, e.return, L);
    }
  }
  function Qd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        _h(e, n);
      } catch (s) {
        Mt(t, t.return, s);
      }
    }
  }
  function Kd(t, e, n) {
    ((n.props = yi(t.type, t.memoizedProps)), (n.state = t.memoizedState));
    try {
      n.componentWillUnmount();
    } catch (s) {
      Mt(t, e, s);
    }
  }
  function Pa(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var s = t.stateNode;
            break;
          case 30:
            s = t.stateNode;
            break;
          default:
            s = t.stateNode;
        }
        typeof n == "function" ? (t.refCleanup = n(s)) : (n.current = s);
      }
    } catch (r) {
      Mt(t, e, r);
    }
  }
  function Pe(t, e) {
    var n = t.ref,
      s = t.refCleanup;
    if (n !== null)
      if (typeof s == "function")
        try {
          s();
        } catch (r) {
          Mt(t, e, r);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Mt(t, e, r);
        }
      else n.current = null;
  }
  function Zd(t) {
    var e = t.type,
      n = t.memoizedProps,
      s = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && s.focus();
          break t;
        case "img":
          n.src ? (s.src = n.src) : n.srcSet && (s.srcset = n.srcSet);
      }
    } catch (r) {
      Mt(t, t.return, r);
    }
  }
  function iu(t, e, n) {
    try {
      var s = t.stateNode;
      (nx(s, t.type, n, e), (s[de] = e));
    } catch (r) {
      Mt(t, t.return, r);
    }
  }
  function Jd(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Yn(t.type)) ||
      t.tag === 4
    );
  }
  function au(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || Jd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && Yn(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function su(t, e, n) {
    var s = t.tag;
    if (s === 5 || s === 6)
      ((t = t.stateNode),
        e
          ? (n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n
            ).insertBefore(t, e)
          : ((e =
              n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                  ? n.ownerDocument.body
                  : n),
            e.appendChild(t),
            (n = n._reactRootContainer),
            n != null || e.onclick !== null || (e.onclick = sn)));
    else if (
      s !== 4 &&
      (s === 27 && Yn(t.type) && ((n = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (su(t, e, n), t = t.sibling; t !== null; )
        (su(t, e, n), (t = t.sibling));
  }
  function wl(t, e, n) {
    var s = t.tag;
    if (s === 5 || s === 6)
      ((t = t.stateNode), e ? n.insertBefore(t, e) : n.appendChild(t));
    else if (
      s !== 4 &&
      (s === 27 && Yn(t.type) && (n = t.stateNode), (t = t.child), t !== null)
    )
      for (wl(t, e, n), t = t.sibling; t !== null; )
        (wl(t, e, n), (t = t.sibling));
  }
  function Fd(t) {
    var e = t.stateNode,
      n = t.memoizedProps;
    try {
      for (var s = t.type, r = e.attributes; r.length; )
        e.removeAttributeNode(r[0]);
      (oe(e, s, n), (e[ie] = t), (e[de] = n));
    } catch (u) {
      Mt(t, t.return, u);
    }
  }
  var pn = !1,
    Wt = !1,
    lu = !1,
    Wd = typeof WeakSet == "function" ? WeakSet : Set,
    ne = null;
  function _1(t, e) {
    if (((t = t.containerInfo), (Nu = Xl), (t = rh(t)), Io(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var s = n.getSelection && n.getSelection();
          if (s && s.rangeCount !== 0) {
            n = s.anchorNode;
            var r = s.anchorOffset,
              u = s.focusNode;
            s = s.focusOffset;
            try {
              (n.nodeType, u.nodeType);
            } catch {
              n = null;
              break t;
            }
            var d = 0,
              v = -1,
              T = -1,
              D = 0,
              L = 0,
              U = t,
              z = null;
            e: for (;;) {
              for (
                var O;
                U !== n || (r !== 0 && U.nodeType !== 3) || (v = d + r),
                  U !== u || (s !== 0 && U.nodeType !== 3) || (T = d + s),
                  U.nodeType === 3 && (d += U.nodeValue.length),
                  (O = U.firstChild) !== null;
              )
                ((z = U), (U = O));
              for (;;) {
                if (U === t) break e;
                if (
                  (z === n && ++D === r && (v = d),
                  z === u && ++L === s && (T = d),
                  (O = U.nextSibling) !== null)
                )
                  break;
                ((U = z), (z = U.parentNode));
              }
              U = O;
            }
            n = v === -1 || T === -1 ? null : { start: v, end: T };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      ju = { focusedElem: t, selectionRange: n }, Xl = !1, ne = e;
      ne !== null;
    )
      if (
        ((e = ne), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = e), (ne = t));
      else
        for (; ne !== null; ) {
          switch (((e = ne), (u = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (n = 0; n < t.length; n++)
                  ((r = t[n]), (r.ref.impl = r.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && u !== null) {
                ((t = void 0),
                  (n = e),
                  (r = u.memoizedProps),
                  (u = u.memoizedState),
                  (s = n.stateNode));
                try {
                  var $ = yi(n.type, r);
                  ((t = s.getSnapshotBeforeUpdate($, u)),
                    (s.__reactInternalSnapshotBeforeUpdate = t));
                } catch (st) {
                  Mt(n, n.return, st);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (n = t.nodeType), n === 9)
                )
                  Cu(t);
                else if (n === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Cu(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(o(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (ne = t));
            break;
          }
          ne = e.return;
        }
  }
  function Pd(t, e, n) {
    var s = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        (yn(t, n), s & 4 && Wa(5, n));
        break;
      case 1:
        if ((yn(t, n), s & 4))
          if (((t = n.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (d) {
              Mt(n, n.return, d);
            }
          else {
            var r = yi(n.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(r, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (d) {
              Mt(n, n.return, d);
            }
          }
        (s & 64 && Qd(n), s & 512 && Pa(n, n.return));
        break;
      case 3:
        if ((yn(t, n), s & 64 && ((t = n.updateQueue), t !== null))) {
          if (((e = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            _h(t, e);
          } catch (d) {
            Mt(n, n.return, d);
          }
        }
        break;
      case 27:
        e === null && s & 4 && Fd(n);
      case 26:
      case 5:
        (yn(t, n), e === null && s & 4 && Zd(n), s & 512 && Pa(n, n.return));
        break;
      case 12:
        yn(t, n);
        break;
      case 31:
        (yn(t, n), s & 4 && tm(t, n));
        break;
      case 13:
        (yn(t, n),
          s & 4 && em(t, n),
          s & 64 &&
            ((t = n.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((n = X1.bind(null, n)), cx(t, n)))));
        break;
      case 22:
        if (((s = n.memoizedState !== null || pn), !s)) {
          ((e = (e !== null && e.memoizedState !== null) || Wt), (r = pn));
          var u = Wt;
          ((pn = s),
            (Wt = e) && !u ? vn(t, n, (n.subtreeFlags & 8772) !== 0) : yn(t, n),
            (pn = r),
            (Wt = u));
        }
        break;
      case 30:
        break;
      default:
        yn(t, n);
    }
  }
  function $d(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), $d(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Lo(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Lt = null,
    pe = !1;
  function gn(t, e, n) {
    for (n = n.child; n !== null; ) (Id(t, e, n), (n = n.sibling));
  }
  function Id(t, e, n) {
    if (Te && typeof Te.onCommitFiberUnmount == "function")
      try {
        Te.onCommitFiberUnmount(Sa, n);
      } catch {}
    switch (n.tag) {
      case 26:
        (Wt || Pe(n, e),
          gn(t, e, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n)));
        break;
      case 27:
        Wt || Pe(n, e);
        var s = Lt,
          r = pe;
        (Yn(n.type) && ((Lt = n.stateNode), (pe = !1)),
          gn(t, e, n),
          ls(n.stateNode),
          (Lt = s),
          (pe = r));
        break;
      case 5:
        Wt || Pe(n, e);
      case 6:
        if (
          ((s = Lt),
          (r = pe),
          (Lt = null),
          gn(t, e, n),
          (Lt = s),
          (pe = r),
          Lt !== null)
        )
          if (pe)
            try {
              (Lt.nodeType === 9
                ? Lt.body
                : Lt.nodeName === "HTML"
                  ? Lt.ownerDocument.body
                  : Lt
              ).removeChild(n.stateNode);
            } catch (u) {
              Mt(n, e, u);
            }
          else
            try {
              Lt.removeChild(n.stateNode);
            } catch (u) {
              Mt(n, e, u);
            }
        break;
      case 18:
        Lt !== null &&
          (pe
            ? ((t = Lt),
              Qm(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                n.stateNode,
              ),
              ua(t))
            : Qm(Lt, n.stateNode));
        break;
      case 4:
        ((s = Lt),
          (r = pe),
          (Lt = n.stateNode.containerInfo),
          (pe = !0),
          gn(t, e, n),
          (Lt = s),
          (pe = r));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (_n(2, n, e), Wt || _n(4, n, e), gn(t, e, n));
        break;
      case 1:
        (Wt ||
          (Pe(n, e),
          (s = n.stateNode),
          typeof s.componentWillUnmount == "function" && Kd(n, e, s)),
          gn(t, e, n));
        break;
      case 21:
        gn(t, e, n);
        break;
      case 22:
        ((Wt = (s = Wt) || n.memoizedState !== null), gn(t, e, n), (Wt = s));
        break;
      default:
        gn(t, e, n);
    }
  }
  function tm(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        ua(t);
      } catch (n) {
        Mt(e, e.return, n);
      }
    }
  }
  function em(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        ua(t);
      } catch (n) {
        Mt(e, e.return, n);
      }
  }
  function L1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new Wd()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Wd()),
          e
        );
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Al(t, e) {
    var n = L1(t);
    e.forEach(function (s) {
      if (!n.has(s)) {
        n.add(s);
        var r = Q1.bind(null, t, s);
        s.then(r, r);
      }
    });
  }
  function ge(t, e) {
    var n = e.deletions;
    if (n !== null)
      for (var s = 0; s < n.length; s++) {
        var r = n[s],
          u = t,
          d = e,
          v = d;
        t: for (; v !== null; ) {
          switch (v.tag) {
            case 27:
              if (Yn(v.type)) {
                ((Lt = v.stateNode), (pe = !1));
                break t;
              }
              break;
            case 5:
              ((Lt = v.stateNode), (pe = !1));
              break t;
            case 3:
            case 4:
              ((Lt = v.stateNode.containerInfo), (pe = !0));
              break t;
          }
          v = v.return;
        }
        if (Lt === null) throw Error(o(160));
        (Id(u, d, r),
          (Lt = null),
          (pe = !1),
          (u = r.alternate),
          u !== null && (u.return = null),
          (r.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; ) (nm(e, t), (e = e.sibling));
  }
  var Xe = null;
  function nm(t, e) {
    var n = t.alternate,
      s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (ge(e, t),
          ye(t),
          s & 4 && (_n(3, t, t.return), Wa(3, t), _n(5, t, t.return)));
        break;
      case 1:
        (ge(e, t),
          ye(t),
          s & 512 && (Wt || n === null || Pe(n, n.return)),
          s & 64 &&
            pn &&
            ((t = t.updateQueue),
            t !== null &&
              ((s = t.callbacks),
              s !== null &&
                ((n = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = n === null ? s : n.concat(s))))));
        break;
      case 26:
        var r = Xe;
        if (
          (ge(e, t),
          ye(t),
          s & 512 && (Wt || n === null || Pe(n, n.return)),
          s & 4)
        ) {
          var u = n !== null ? n.memoizedState : null;
          if (((s = t.memoizedState), n === null))
            if (s === null)
              if (t.stateNode === null) {
                t: {
                  ((s = t.type),
                    (n = t.memoizedProps),
                    (r = r.ownerDocument || r));
                  e: switch (s) {
                    case "title":
                      ((u = r.getElementsByTagName("title")[0]),
                        (!u ||
                          u[Aa] ||
                          u[ie] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = r.createElement(s)),
                          r.head.insertBefore(
                            u,
                            r.querySelector("head > title"),
                          )),
                        oe(u, s, n),
                        (u[ie] = t),
                        ee(u),
                        (s = u));
                      break t;
                    case "link":
                      var d = np("link", "href", r).get(s + (n.href || ""));
                      if (d) {
                        for (var v = 0; v < d.length; v++)
                          if (
                            ((u = d[v]),
                            u.getAttribute("href") ===
                              (n.href == null || n.href === ""
                                ? null
                                : n.href) &&
                              u.getAttribute("rel") ===
                                (n.rel == null ? null : n.rel) &&
                              u.getAttribute("title") ===
                                (n.title == null ? null : n.title) &&
                              u.getAttribute("crossorigin") ===
                                (n.crossOrigin == null ? null : n.crossOrigin))
                          ) {
                            d.splice(v, 1);
                            break e;
                          }
                      }
                      ((u = r.createElement(s)),
                        oe(u, s, n),
                        r.head.appendChild(u));
                      break;
                    case "meta":
                      if (
                        (d = np("meta", "content", r).get(
                          s + (n.content || ""),
                        ))
                      ) {
                        for (v = 0; v < d.length; v++)
                          if (
                            ((u = d[v]),
                            u.getAttribute("content") ===
                              (n.content == null ? null : "" + n.content) &&
                              u.getAttribute("name") ===
                                (n.name == null ? null : n.name) &&
                              u.getAttribute("property") ===
                                (n.property == null ? null : n.property) &&
                              u.getAttribute("http-equiv") ===
                                (n.httpEquiv == null ? null : n.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (n.charSet == null ? null : n.charSet))
                          ) {
                            d.splice(v, 1);
                            break e;
                          }
                      }
                      ((u = r.createElement(s)),
                        oe(u, s, n),
                        r.head.appendChild(u));
                      break;
                    default:
                      throw Error(o(468, s));
                  }
                  ((u[ie] = t), ee(u), (s = u));
                }
                t.stateNode = s;
              } else ip(r, t.type, t.stateNode);
            else t.stateNode = ep(r, s, t.memoizedProps);
          else
            u !== s
              ? (u === null
                  ? n.stateNode !== null &&
                    ((n = n.stateNode), n.parentNode.removeChild(n))
                  : u.count--,
                s === null
                  ? ip(r, t.type, t.stateNode)
                  : ep(r, s, t.memoizedProps))
              : s === null &&
                t.stateNode !== null &&
                iu(t, t.memoizedProps, n.memoizedProps);
        }
        break;
      case 27:
        (ge(e, t),
          ye(t),
          s & 512 && (Wt || n === null || Pe(n, n.return)),
          n !== null && s & 4 && iu(t, t.memoizedProps, n.memoizedProps));
        break;
      case 5:
        if (
          (ge(e, t),
          ye(t),
          s & 512 && (Wt || n === null || Pe(n, n.return)),
          t.flags & 32)
        ) {
          r = t.stateNode;
          try {
            Oi(r, "");
          } catch ($) {
            Mt(t, t.return, $);
          }
        }
        (s & 4 &&
          t.stateNode != null &&
          ((r = t.memoizedProps), iu(t, r, n !== null ? n.memoizedProps : r)),
          s & 1024 && (lu = !0));
        break;
      case 6:
        if ((ge(e, t), ye(t), s & 4)) {
          if (t.stateNode === null) throw Error(o(162));
          ((s = t.memoizedProps), (n = t.stateNode));
          try {
            n.nodeValue = s;
          } catch ($) {
            Mt(t, t.return, $);
          }
        }
        break;
      case 3:
        if (
          ((Hl = null),
          (r = Xe),
          (Xe = kl(e.containerInfo)),
          ge(e, t),
          (Xe = r),
          ye(t),
          s & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            ua(e.containerInfo);
          } catch ($) {
            Mt(t, t.return, $);
          }
        lu && ((lu = !1), im(t));
        break;
      case 4:
        ((s = Xe),
          (Xe = kl(t.stateNode.containerInfo)),
          ge(e, t),
          ye(t),
          (Xe = s));
        break;
      case 12:
        (ge(e, t), ye(t));
        break;
      case 31:
        (ge(e, t),
          ye(t),
          s & 4 &&
            ((s = t.updateQueue),
            s !== null && ((t.updateQueue = null), Al(t, s))));
        break;
      case 13:
        (ge(e, t),
          ye(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (Ml = Se()),
          s & 4 &&
            ((s = t.updateQueue),
            s !== null && ((t.updateQueue = null), Al(t, s))));
        break;
      case 22:
        r = t.memoizedState !== null;
        var T = n !== null && n.memoizedState !== null,
          D = pn,
          L = Wt;
        if (
          ((pn = D || r),
          (Wt = L || T),
          ge(e, t),
          (Wt = L),
          (pn = D),
          ye(t),
          s & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = r ? e._visibility & -2 : e._visibility | 1,
              r && (n === null || T || pn || Wt || vi(t)),
              n = null,
              e = t;
            ;
          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (n === null) {
                T = n = e;
                try {
                  if (((u = T.stateNode), r))
                    ((d = u.style),
                      typeof d.setProperty == "function"
                        ? d.setProperty("display", "none", "important")
                        : (d.display = "none"));
                  else {
                    v = T.stateNode;
                    var U = T.memoizedProps.style,
                      z =
                        U != null && U.hasOwnProperty("display")
                          ? U.display
                          : null;
                    v.style.display =
                      z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch ($) {
                  Mt(T, T.return, $);
                }
              }
            } else if (e.tag === 6) {
              if (n === null) {
                T = e;
                try {
                  T.stateNode.nodeValue = r ? "" : T.memoizedProps;
                } catch ($) {
                  Mt(T, T.return, $);
                }
              }
            } else if (e.tag === 18) {
              if (n === null) {
                T = e;
                try {
                  var O = T.stateNode;
                  r ? Km(O, !0) : Km(T.stateNode, !1);
                } catch ($) {
                  Mt(T, T.return, $);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              (n === e && (n = null), (e = e.return));
            }
            (n === e && (n = null),
              (e.sibling.return = e.return),
              (e = e.sibling));
          }
        s & 4 &&
          ((s = t.updateQueue),
          s !== null &&
            ((n = s.retryQueue),
            n !== null && ((s.retryQueue = null), Al(t, n))));
        break;
      case 19:
        (ge(e, t),
          ye(t),
          s & 4 &&
            ((s = t.updateQueue),
            s !== null && ((t.updateQueue = null), Al(t, s))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (ge(e, t), ye(t));
    }
  }
  function ye(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, s = t.return; s !== null; ) {
          if (Jd(s)) {
            n = s;
            break;
          }
          s = s.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var r = n.stateNode,
              u = au(t);
            wl(t, u, r);
            break;
          case 5:
            var d = n.stateNode;
            n.flags & 32 && (Oi(d, ""), (n.flags &= -33));
            var v = au(t);
            wl(t, v, d);
            break;
          case 3:
          case 4:
            var T = n.stateNode.containerInfo,
              D = au(t);
            su(t, D, T);
            break;
          default:
            throw Error(o(161));
        }
      } catch (L) {
        Mt(t, t.return, L);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function im(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        (im(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function yn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) (Pd(t, e.alternate, e), (e = e.sibling));
  }
  function vi(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (_n(4, e, e.return), vi(e));
          break;
        case 1:
          Pe(e, e.return);
          var n = e.stateNode;
          (typeof n.componentWillUnmount == "function" && Kd(e, e.return, n),
            vi(e));
          break;
        case 27:
          ls(e.stateNode);
        case 26:
        case 5:
          (Pe(e, e.return), vi(e));
          break;
        case 22:
          e.memoizedState === null && vi(e);
          break;
        case 30:
          vi(e);
          break;
        default:
          vi(e);
      }
      t = t.sibling;
    }
  }
  function vn(t, e, n) {
    for (n = n && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var s = e.alternate,
        r = t,
        u = e,
        d = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (vn(r, u, n), Wa(4, u));
          break;
        case 1:
          if (
            (vn(r, u, n),
            (s = u),
            (r = s.stateNode),
            typeof r.componentDidMount == "function")
          )
            try {
              r.componentDidMount();
            } catch (D) {
              Mt(s, s.return, D);
            }
          if (((s = u), (r = s.updateQueue), r !== null)) {
            var v = s.stateNode;
            try {
              var T = r.shared.hiddenCallbacks;
              if (T !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < T.length; r++)
                  Vh(T[r], v);
            } catch (D) {
              Mt(s, s.return, D);
            }
          }
          (n && d & 64 && Qd(u), Pa(u, u.return));
          break;
        case 27:
          Fd(u);
        case 26:
        case 5:
          (vn(r, u, n), n && s === null && d & 4 && Zd(u), Pa(u, u.return));
          break;
        case 12:
          vn(r, u, n);
          break;
        case 31:
          (vn(r, u, n), n && d & 4 && tm(r, u));
          break;
        case 13:
          (vn(r, u, n), n && d & 4 && em(r, u));
          break;
        case 22:
          (u.memoizedState === null && vn(r, u, n), Pa(u, u.return));
          break;
        case 30:
          break;
        default:
          vn(r, u, n);
      }
      e = e.sibling;
    }
  }
  function ou(t, e) {
    var n = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (n = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== n && (t != null && t.refCount++, n != null && Ba(n)));
  }
  function ru(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Ba(t)));
  }
  function Qe(t, e, n, s) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (am(t, e, n, s), (e = e.sibling));
  }
  function am(t, e, n, s) {
    var r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Qe(t, e, n, s), r & 2048 && Wa(9, e));
        break;
      case 1:
        Qe(t, e, n, s);
        break;
      case 3:
        (Qe(t, e, n, s),
          r & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && Ba(t))));
        break;
      case 12:
        if (r & 2048) {
          (Qe(t, e, n, s), (t = e.stateNode));
          try {
            var u = e.memoizedProps,
              d = u.id,
              v = u.onPostCommit;
            typeof v == "function" &&
              v(
                d,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (T) {
            Mt(e, e.return, T);
          }
        } else Qe(t, e, n, s);
        break;
      case 31:
        Qe(t, e, n, s);
        break;
      case 13:
        Qe(t, e, n, s);
        break;
      case 23:
        break;
      case 22:
        ((u = e.stateNode),
          (d = e.alternate),
          e.memoizedState !== null
            ? u._visibility & 2
              ? Qe(t, e, n, s)
              : $a(t, e)
            : u._visibility & 2
              ? Qe(t, e, n, s)
              : ((u._visibility |= 2),
                $i(t, e, n, s, (e.subtreeFlags & 10256) !== 0 || !1)),
          r & 2048 && ou(d, e));
        break;
      case 24:
        (Qe(t, e, n, s), r & 2048 && ru(e.alternate, e));
        break;
      default:
        Qe(t, e, n, s);
    }
  }
  function $i(t, e, n, s, r) {
    for (
      r = r && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var u = t,
        d = e,
        v = n,
        T = s,
        D = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          ($i(u, d, v, T, r), Wa(8, d));
          break;
        case 23:
          break;
        case 22:
          var L = d.stateNode;
          (d.memoizedState !== null
            ? L._visibility & 2
              ? $i(u, d, v, T, r)
              : $a(u, d)
            : ((L._visibility |= 2), $i(u, d, v, T, r)),
            r && D & 2048 && ou(d.alternate, d));
          break;
        case 24:
          ($i(u, d, v, T, r), r && D & 2048 && ru(d.alternate, d));
          break;
        default:
          $i(u, d, v, T, r);
      }
      e = e.sibling;
    }
  }
  function $a(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t,
          s = e,
          r = s.flags;
        switch (s.tag) {
          case 22:
            ($a(n, s), r & 2048 && ou(s.alternate, s));
            break;
          case 24:
            ($a(n, s), r & 2048 && ru(s.alternate, s));
            break;
          default:
            $a(n, s);
        }
        e = e.sibling;
      }
  }
  var Ia = 8192;
  function Ii(t, e, n) {
    if (t.subtreeFlags & Ia)
      for (t = t.child; t !== null; ) (sm(t, e, n), (t = t.sibling));
  }
  function sm(t, e, n) {
    switch (t.tag) {
      case 26:
        (Ii(t, e, n),
          t.flags & Ia &&
            t.memoizedState !== null &&
            Tx(n, Xe, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        Ii(t, e, n);
        break;
      case 3:
      case 4:
        var s = Xe;
        ((Xe = kl(t.stateNode.containerInfo)), Ii(t, e, n), (Xe = s));
        break;
      case 22:
        t.memoizedState === null &&
          ((s = t.alternate),
          s !== null && s.memoizedState !== null
            ? ((s = Ia), (Ia = 16777216), Ii(t, e, n), (Ia = s))
            : Ii(t, e, n));
        break;
      default:
        Ii(t, e, n);
    }
  }
  function lm(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function ts(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var s = e[n];
          ((ne = s), rm(s, t));
        }
      lm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) (om(t), (t = t.sibling));
  }
  function om(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (ts(t), t.flags & 2048 && _n(9, t, t.return));
        break;
      case 3:
        ts(t);
        break;
      case 12:
        ts(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), El(t))
          : ts(t);
        break;
      default:
        ts(t);
    }
  }
  function El(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var s = e[n];
          ((ne = s), rm(s, t));
        }
      lm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (_n(8, e, e.return), El(e));
          break;
        case 22:
          ((n = e.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), El(e)));
          break;
        default:
          El(e);
      }
      t = t.sibling;
    }
  }
  function rm(t, e) {
    for (; ne !== null; ) {
      var n = ne;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          _n(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var s = n.memoizedState.cachePool.pool;
            s != null && s.refCount++;
          }
          break;
        case 24:
          Ba(n.memoizedState.cache);
      }
      if (((s = n.child), s !== null)) ((s.return = n), (ne = s));
      else
        t: for (n = t; ne !== null; ) {
          s = ne;
          var r = s.sibling,
            u = s.return;
          if (($d(s), s === n)) {
            ne = null;
            break t;
          }
          if (r !== null) {
            ((r.return = u), (ne = r));
            break t;
          }
          ne = u;
        }
    }
  }
  var B1 = {
      getCacheForType: function (t) {
        var e = se(Zt),
          n = e.data.get(t);
        return (n === void 0 && ((n = t()), e.data.set(t, n)), n);
      },
      cacheSignal: function () {
        return se(Zt).controller.signal;
      },
    },
    k1 = typeof WeakMap == "function" ? WeakMap : Map,
    At = 0,
    Ot = null,
    mt = null,
    vt = 0,
    Et = 0,
    je = null,
    Ln = !1,
    ta = !1,
    uu = !1,
    xn = 0,
    Ht = 0,
    Bn = 0,
    xi = 0,
    cu = 0,
    De = 0,
    ea = 0,
    es = null,
    ve = null,
    fu = !1,
    Ml = 0,
    um = 0,
    Nl = 1 / 0,
    jl = null,
    kn = null,
    It = 0,
    Un = null,
    na = null,
    bn = 0,
    hu = 0,
    du = null,
    cm = null,
    ns = 0,
    mu = null;
  function ze() {
    return (At & 2) !== 0 && vt !== 0 ? vt & -vt : R.T !== null ? bu() : Mf();
  }
  function fm() {
    if (De === 0)
      if ((vt & 536870912) === 0 || St) {
        var t = Ls;
        ((Ls <<= 1), (Ls & 3932160) === 0 && (Ls = 262144), (De = t));
      } else De = 536870912;
    return ((t = Me.current), t !== null && (t.flags |= 32), De);
  }
  function xe(t, e, n) {
    (((t === Ot && (Et === 2 || Et === 9)) || t.cancelPendingCommit !== null) &&
      (ia(t, 0), Hn(t, vt, De, !1)),
      wa(t, n),
      ((At & 2) === 0 || t !== Ot) &&
        (t === Ot &&
          ((At & 2) === 0 && (xi |= n), Ht === 4 && Hn(t, vt, De, !1)),
        $e(t)));
  }
  function hm(t, e, n) {
    if ((At & 6) !== 0) throw Error(o(327));
    var s = (!n && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Ta(t, e),
      r = s ? q1(t, e) : gu(t, e, !0),
      u = s;
    do {
      if (r === 0) {
        ta && !s && Hn(t, e, 0, !1);
        break;
      } else {
        if (((n = t.current.alternate), u && !U1(n))) {
          ((r = gu(t, e, !1)), (u = !1));
          continue;
        }
        if (r === 2) {
          if (((u = e), t.errorRecoveryDisabledLanes & u)) var d = 0;
          else
            ((d = t.pendingLanes & -536870913),
              (d = d !== 0 ? d : d & 536870912 ? 536870912 : 0));
          if (d !== 0) {
            e = d;
            t: {
              var v = t;
              r = es;
              var T = v.current.memoizedState.isDehydrated;
              if ((T && (ia(v, d).flags |= 256), (d = gu(v, d, !1)), d !== 2)) {
                if (uu && !T) {
                  ((v.errorRecoveryDisabledLanes |= u), (xi |= u), (r = 4));
                  break t;
                }
                ((u = ve),
                  (ve = r),
                  u !== null &&
                    (ve === null ? (ve = u) : ve.push.apply(ve, u)));
              }
              r = d;
            }
            if (((u = !1), r !== 2)) continue;
          }
        }
        if (r === 1) {
          (ia(t, 0), Hn(t, e, 0, !0));
          break;
        }
        t: {
          switch (((s = t), (u = r), u)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Hn(s, e, De, !Ln);
              break t;
            case 2:
              ve = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && ((r = Ml + 300 - Se()), 10 < r)) {
            if ((Hn(s, e, De, !Ln), ks(s, 0, !0) !== 0)) break t;
            ((bn = e),
              (s.timeoutHandle = Gm(
                dm.bind(
                  null,
                  s,
                  n,
                  ve,
                  jl,
                  fu,
                  e,
                  De,
                  xi,
                  ea,
                  Ln,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                r,
              )));
            break t;
          }
          dm(s, n, ve, jl, fu, e, De, xi, ea, Ln, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    $e(t);
  }
  function dm(t, e, n, s, r, u, d, v, T, D, L, U, z, O) {
    if (
      ((t.timeoutHandle = -1),
      (U = e.subtreeFlags),
      U & 8192 || (U & 16785408) === 16785408)
    ) {
      ((U = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: sn,
      }),
        sm(e, u, U));
      var $ =
        (u & 62914560) === u ? Ml - Se() : (u & 4194048) === u ? um - Se() : 0;
      if ((($ = wx(U, $)), $ !== null)) {
        ((bn = u),
          (t.cancelPendingCommit = $(
            Sm.bind(null, t, e, u, n, s, r, d, v, T, L, U, null, z, O),
          )),
          Hn(t, u, d, !D));
        return;
      }
    }
    Sm(t, e, u, n, s, r, d, v, T);
  }
  function U1(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        e.flags & 16384 &&
        ((n = e.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var s = 0; s < n.length; s++) {
          var r = n[s],
            u = r.getSnapshot;
          r = r.value;
          try {
            if (!Ae(u(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
        ((n.return = e), (e = n));
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function Hn(t, e, n, s) {
    ((e &= ~cu),
      (e &= ~xi),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      s && (t.warmLanes |= e),
      (s = t.expirationTimes));
    for (var r = e; 0 < r; ) {
      var u = 31 - we(r),
        d = 1 << u;
      ((s[u] = -1), (r &= ~d));
    }
    n !== 0 && wf(t, n, e);
  }
  function Dl() {
    return (At & 6) === 0 ? (is(0), !1) : !0;
  }
  function pu() {
    if (mt !== null) {
      if (Et === 0) var t = mt.return;
      else ((t = mt), (un = ci = null), Cr(t), (Zi = null), (Ua = 0), (t = mt));
      for (; t !== null; ) (Xd(t.alternate, t), (t = t.return));
      mt = null;
    }
  }
  function ia(t, e) {
    var n = t.timeoutHandle;
    (n !== -1 && ((t.timeoutHandle = -1), sx(n)),
      (n = t.cancelPendingCommit),
      n !== null && ((t.cancelPendingCommit = null), n()),
      (bn = 0),
      pu(),
      (Ot = t),
      (mt = n = on(t.current, null)),
      (vt = e),
      (Et = 0),
      (je = null),
      (Ln = !1),
      (ta = Ta(t, e)),
      (uu = !1),
      (ea = De = cu = xi = Bn = Ht = 0),
      (ve = es = null),
      (fu = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var s = t.entangledLanes;
    if (s !== 0)
      for (t = t.entanglements, s &= e; 0 < s; ) {
        var r = 31 - we(s),
          u = 1 << r;
        ((e |= t[r]), (s &= ~u));
      }
    return ((xn = e), Ws(), n);
  }
  function mm(t, e) {
    ((ft = null),
      (R.H = Za),
      e === Ki || e === al
        ? ((e = zh()), (Et = 3))
        : e === xr
          ? ((e = zh()), (Et = 4))
          : (Et =
              e === Zr
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (je = e),
      mt === null && ((Ht = 1), vl(t, Ve(e, t.current))));
  }
  function pm() {
    var t = Me.current;
    return t === null
      ? !0
      : (vt & 4194048) === vt
        ? ke === null
        : (vt & 62914560) === vt || (vt & 536870912) !== 0
          ? t === ke
          : !1;
  }
  function gm() {
    var t = R.H;
    return ((R.H = Za), t === null ? Za : t);
  }
  function ym() {
    var t = R.A;
    return ((R.A = B1), t);
  }
  function zl() {
    ((Ht = 4),
      Ln || ((vt & 4194048) !== vt && Me.current !== null) || (ta = !0),
      ((Bn & 134217727) === 0 && (xi & 134217727) === 0) ||
        Ot === null ||
        Hn(Ot, vt, De, !1));
  }
  function gu(t, e, n) {
    var s = At;
    At |= 2;
    var r = gm(),
      u = ym();
    ((Ot !== t || vt !== e) && ((jl = null), ia(t, e)), (e = !1));
    var d = Ht;
    t: do
      try {
        if (Et !== 0 && mt !== null) {
          var v = mt,
            T = je;
          switch (Et) {
            case 8:
              (pu(), (d = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Me.current === null && (e = !0);
              var D = Et;
              if (((Et = 0), (je = null), aa(t, v, T, D), n && ta)) {
                d = 0;
                break t;
              }
              break;
            default:
              ((D = Et), (Et = 0), (je = null), aa(t, v, T, D));
          }
        }
        (H1(), (d = Ht));
        break;
      } catch (L) {
        mm(t, L);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (un = ci = null),
      (At = s),
      (R.H = r),
      (R.A = u),
      mt === null && ((Ot = null), (vt = 0), Ws()),
      d
    );
  }
  function H1() {
    for (; mt !== null; ) vm(mt);
  }
  function q1(t, e) {
    var n = At;
    At |= 2;
    var s = gm(),
      r = ym();
    Ot !== t || vt !== e
      ? ((jl = null), (Nl = Se() + 500), ia(t, e))
      : (ta = Ta(t, e));
    t: do
      try {
        if (Et !== 0 && mt !== null) {
          e = mt;
          var u = je;
          e: switch (Et) {
            case 1:
              ((Et = 0), (je = null), aa(t, e, u, 1));
              break;
            case 2:
            case 9:
              if (jh(u)) {
                ((Et = 0), (je = null), xm(e));
                break;
              }
              ((e = function () {
                ((Et !== 2 && Et !== 9) || Ot !== t || (Et = 7), $e(t));
              }),
                u.then(e, e));
              break t;
            case 3:
              Et = 7;
              break t;
            case 4:
              Et = 5;
              break t;
            case 7:
              jh(u)
                ? ((Et = 0), (je = null), xm(e))
                : ((Et = 0), (je = null), aa(t, e, u, 7));
              break;
            case 5:
              var d = null;
              switch (mt.tag) {
                case 26:
                  d = mt.memoizedState;
                case 5:
                case 27:
                  var v = mt;
                  if (d ? ap(d) : v.stateNode.complete) {
                    ((Et = 0), (je = null));
                    var T = v.sibling;
                    if (T !== null) mt = T;
                    else {
                      var D = v.return;
                      D !== null ? ((mt = D), Cl(D)) : (mt = null);
                    }
                    break e;
                  }
              }
              ((Et = 0), (je = null), aa(t, e, u, 5));
              break;
            case 6:
              ((Et = 0), (je = null), aa(t, e, u, 6));
              break;
            case 8:
              (pu(), (Ht = 6));
              break t;
            default:
              throw Error(o(462));
          }
        }
        Y1();
        break;
      } catch (L) {
        mm(t, L);
      }
    while (!0);
    return (
      (un = ci = null),
      (R.H = s),
      (R.A = r),
      (At = n),
      mt !== null ? 0 : ((Ot = null), (vt = 0), Ws(), Ht)
    );
  }
  function Y1() {
    for (; mt !== null && !fv(); ) vm(mt);
  }
  function vm(t) {
    var e = Yd(t.alternate, t, xn);
    ((t.memoizedProps = t.pendingProps), e === null ? Cl(t) : (mt = e));
  }
  function xm(t) {
    var e = t,
      n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ld(n, e, e.pendingProps, e.type, void 0, vt);
        break;
      case 11:
        e = Ld(n, e, e.pendingProps, e.type.render, e.ref, vt);
        break;
      case 5:
        Cr(e);
      default:
        (Xd(n, e), (e = mt = yh(e, xn)), (e = Yd(n, e, xn)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Cl(t) : (mt = e));
  }
  function aa(t, e, n, s) {
    ((un = ci = null), Cr(e), (Zi = null), (Ua = 0));
    var r = e.return;
    try {
      if (z1(t, r, e, n, vt)) {
        ((Ht = 1), vl(t, Ve(n, t.current)), (mt = null));
        return;
      }
    } catch (u) {
      if (r !== null) throw ((mt = r), u);
      ((Ht = 1), vl(t, Ve(n, t.current)), (mt = null));
      return;
    }
    e.flags & 32768
      ? (St || s === 1
          ? (t = !0)
          : ta || (vt & 536870912) !== 0
            ? (t = !1)
            : ((Ln = t = !0),
              (s === 2 || s === 9 || s === 3 || s === 6) &&
                ((s = Me.current),
                s !== null && s.tag === 13 && (s.flags |= 16384))),
        bm(e, t))
      : Cl(e);
  }
  function Cl(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        bm(e, Ln);
        return;
      }
      t = e.return;
      var n = R1(e.alternate, e, xn);
      if (n !== null) {
        mt = n;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        mt = e;
        return;
      }
      mt = e = t;
    } while (e !== null);
    Ht === 0 && (Ht = 5);
  }
  function bm(t, e) {
    do {
      var n = V1(t.alternate, t);
      if (n !== null) {
        ((n.flags &= 32767), (mt = n));
        return;
      }
      if (
        ((n = t.return),
        n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        mt = t;
        return;
      }
      mt = t = n;
    } while (t !== null);
    ((Ht = 6), (mt = null));
  }
  function Sm(t, e, n, s, r, u, d, v, T) {
    t.cancelPendingCommit = null;
    do Ol();
    while (It !== 0);
    if ((At & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      if (
        ((u = e.lanes | e.childLanes),
        (u |= ar),
        Sv(t, n, u, d, v, T),
        t === Ot && ((mt = Ot = null), (vt = 0)),
        (na = e),
        (Un = t),
        (bn = n),
        (hu = u),
        (du = r),
        (cm = s),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            K1(Vs, function () {
              return (Mm(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (s = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || s)
      ) {
        ((s = R.T), (R.T = null), (r = X.p), (X.p = 2), (d = At), (At |= 4));
        try {
          _1(t, e, n);
        } finally {
          ((At = d), (X.p = r), (R.T = s));
        }
      }
      ((It = 1), Tm(), wm(), Am());
    }
  }
  function Tm() {
    if (It === 1) {
      It = 0;
      var t = Un,
        e = na,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        ((n = R.T), (R.T = null));
        var s = X.p;
        X.p = 2;
        var r = At;
        At |= 4;
        try {
          nm(e, t);
          var u = ju,
            d = rh(t.containerInfo),
            v = u.focusedElem,
            T = u.selectionRange;
          if (
            d !== v &&
            v &&
            v.ownerDocument &&
            oh(v.ownerDocument.documentElement, v)
          ) {
            if (T !== null && Io(v)) {
              var D = T.start,
                L = T.end;
              if ((L === void 0 && (L = D), "selectionStart" in v))
                ((v.selectionStart = D),
                  (v.selectionEnd = Math.min(L, v.value.length)));
              else {
                var U = v.ownerDocument || document,
                  z = (U && U.defaultView) || window;
                if (z.getSelection) {
                  var O = z.getSelection(),
                    $ = v.textContent.length,
                    st = Math.min(T.start, $),
                    Dt = T.end === void 0 ? st : Math.min(T.end, $);
                  !O.extend && st > Dt && ((d = Dt), (Dt = st), (st = d));
                  var N = lh(v, st),
                    E = lh(v, Dt);
                  if (
                    N &&
                    E &&
                    (O.rangeCount !== 1 ||
                      O.anchorNode !== N.node ||
                      O.anchorOffset !== N.offset ||
                      O.focusNode !== E.node ||
                      O.focusOffset !== E.offset)
                  ) {
                    var j = U.createRange();
                    (j.setStart(N.node, N.offset),
                      O.removeAllRanges(),
                      st > Dt
                        ? (O.addRange(j), O.extend(E.node, E.offset))
                        : (j.setEnd(E.node, E.offset), O.addRange(j)));
                  }
                }
              }
            }
            for (U = [], O = v; (O = O.parentNode); )
              O.nodeType === 1 &&
                U.push({ element: O, left: O.scrollLeft, top: O.scrollTop });
            for (
              typeof v.focus == "function" && v.focus(), v = 0;
              v < U.length;
              v++
            ) {
              var B = U[v];
              ((B.element.scrollLeft = B.left), (B.element.scrollTop = B.top));
            }
          }
          ((Xl = !!Nu), (ju = Nu = null));
        } finally {
          ((At = r), (X.p = s), (R.T = n));
        }
      }
      ((t.current = e), (It = 2));
    }
  }
  function wm() {
    if (It === 2) {
      It = 0;
      var t = Un,
        e = na,
        n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        ((n = R.T), (R.T = null));
        var s = X.p;
        X.p = 2;
        var r = At;
        At |= 4;
        try {
          Pd(t, e.alternate, e);
        } finally {
          ((At = r), (X.p = s), (R.T = n));
        }
      }
      It = 3;
    }
  }
  function Am() {
    if (It === 4 || It === 3) {
      ((It = 0), hv());
      var t = Un,
        e = na,
        n = bn,
        s = cm;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (It = 5)
        : ((It = 0), (na = Un = null), Em(t, t.pendingLanes));
      var r = t.pendingLanes;
      if (
        (r === 0 && (kn = null),
        Vo(n),
        (e = e.stateNode),
        Te && typeof Te.onCommitFiberRoot == "function")
      )
        try {
          Te.onCommitFiberRoot(Sa, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (s !== null) {
        ((e = R.T), (r = X.p), (X.p = 2), (R.T = null));
        try {
          for (var u = t.onRecoverableError, d = 0; d < s.length; d++) {
            var v = s[d];
            u(v.value, { componentStack: v.stack });
          }
        } finally {
          ((R.T = e), (X.p = r));
        }
      }
      ((bn & 3) !== 0 && Ol(),
        $e(t),
        (r = t.pendingLanes),
        (n & 261930) !== 0 && (r & 42) !== 0
          ? t === mu
            ? ns++
            : ((ns = 0), (mu = t))
          : (ns = 0),
        is(0));
    }
  }
  function Em(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ba(e)));
  }
  function Ol() {
    return (Tm(), wm(), Am(), Mm());
  }
  function Mm() {
    if (It !== 5) return !1;
    var t = Un,
      e = hu;
    hu = 0;
    var n = Vo(bn),
      s = R.T,
      r = X.p;
    try {
      ((X.p = 32 > n ? 32 : n), (R.T = null), (n = du), (du = null));
      var u = Un,
        d = bn;
      if (((It = 0), (na = Un = null), (bn = 0), (At & 6) !== 0))
        throw Error(o(331));
      var v = At;
      if (
        ((At |= 4),
        om(u.current),
        am(u, u.current, d, n),
        (At = v),
        is(0, !1),
        Te && typeof Te.onPostCommitFiberRoot == "function")
      )
        try {
          Te.onPostCommitFiberRoot(Sa, u);
        } catch {}
      return !0;
    } finally {
      ((X.p = r), (R.T = s), Em(t, e));
    }
  }
  function Nm(t, e, n) {
    ((e = Ve(n, e)),
      (e = Kr(t.stateNode, e, 2)),
      (t = On(t, e, 2)),
      t !== null && (wa(t, 2), $e(t)));
  }
  function Mt(t, e, n) {
    if (t.tag === 3) Nm(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Nm(e, t, n);
          break;
        } else if (e.tag === 1) {
          var s = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof s.componentDidCatch == "function" &&
              (kn === null || !kn.has(s)))
          ) {
            ((t = Ve(n, t)),
              (n = jd(2)),
              (s = On(e, n, 2)),
              s !== null && (Dd(n, s, e, t), wa(s, 2), $e(s)));
            break;
          }
        }
        e = e.return;
      }
  }
  function yu(t, e, n) {
    var s = t.pingCache;
    if (s === null) {
      s = t.pingCache = new k1();
      var r = new Set();
      s.set(e, r);
    } else ((r = s.get(e)), r === void 0 && ((r = new Set()), s.set(e, r)));
    r.has(n) ||
      ((uu = !0), r.add(n), (t = G1.bind(null, t, e, n)), e.then(t, t));
  }
  function G1(t, e, n) {
    var s = t.pingCache;
    (s !== null && s.delete(e),
      (t.pingedLanes |= t.suspendedLanes & n),
      (t.warmLanes &= ~n),
      Ot === t &&
        (vt & n) === n &&
        (Ht === 4 || (Ht === 3 && (vt & 62914560) === vt && 300 > Se() - Ml)
          ? (At & 2) === 0 && ia(t, 0)
          : (cu |= n),
        ea === vt && (ea = 0)),
      $e(t));
  }
  function jm(t, e) {
    (e === 0 && (e = Tf()), (t = oi(t, e)), t !== null && (wa(t, e), $e(t)));
  }
  function X1(t) {
    var e = t.memoizedState,
      n = 0;
    (e !== null && (n = e.retryLane), jm(t, n));
  }
  function Q1(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var s = t.stateNode,
          r = t.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        s = t.stateNode;
        break;
      case 22:
        s = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    (s !== null && s.delete(e), jm(t, n));
  }
  function K1(t, e) {
    return zo(t, e);
  }
  var Rl = null,
    sa = null,
    vu = !1,
    Vl = !1,
    xu = !1,
    qn = 0;
  function $e(t) {
    (t !== sa &&
      t.next === null &&
      (sa === null ? (Rl = sa = t) : (sa = sa.next = t)),
      (Vl = !0),
      vu || ((vu = !0), J1()));
  }
  function is(t, e) {
    if (!xu && Vl) {
      xu = !0;
      do
        for (var n = !1, s = Rl; s !== null; ) {
          if (t !== 0) {
            var r = s.pendingLanes;
            if (r === 0) var u = 0;
            else {
              var d = s.suspendedLanes,
                v = s.pingedLanes;
              ((u = (1 << (31 - we(42 | t) + 1)) - 1),
                (u &= r & ~(d & ~v)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((n = !0), Om(s, u));
          } else
            ((u = vt),
              (u = ks(
                s,
                s === Ot ? u : 0,
                s.cancelPendingCommit !== null || s.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Ta(s, u) || ((n = !0), Om(s, u)));
          s = s.next;
        }
      while (n);
      xu = !1;
    }
  }
  function Z1() {
    Dm();
  }
  function Dm() {
    Vl = vu = !1;
    var t = 0;
    qn !== 0 && ax() && (t = qn);
    for (var e = Se(), n = null, s = Rl; s !== null; ) {
      var r = s.next,
        u = zm(s, e);
      (u === 0
        ? ((s.next = null),
          n === null ? (Rl = r) : (n.next = r),
          r === null && (sa = n))
        : ((n = s), (t !== 0 || (u & 3) !== 0) && (Vl = !0)),
        (s = r));
    }
    ((It !== 0 && It !== 5) || is(t), qn !== 0 && (qn = 0));
  }
  function zm(t, e) {
    for (
      var n = t.suspendedLanes,
        s = t.pingedLanes,
        r = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var d = 31 - we(u),
        v = 1 << d,
        T = r[d];
      (T === -1
        ? ((v & n) === 0 || (v & s) !== 0) && (r[d] = bv(v, e))
        : T <= e && (t.expiredLanes |= v),
        (u &= ~v));
    }
    if (
      ((e = Ot),
      (n = vt),
      (n = ks(
        t,
        t === e ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (s = t.callbackNode),
      n === 0 ||
        (t === e && (Et === 2 || Et === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        s !== null && s !== null && Co(s),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((n & 3) === 0 || Ta(t, n)) {
      if (((e = n & -n), e === t.callbackPriority)) return e;
      switch ((s !== null && Co(s), Vo(n))) {
        case 2:
        case 8:
          n = bf;
          break;
        case 32:
          n = Vs;
          break;
        case 268435456:
          n = Sf;
          break;
        default:
          n = Vs;
      }
      return (
        (s = Cm.bind(null, t)),
        (n = zo(n, s)),
        (t.callbackPriority = e),
        (t.callbackNode = n),
        e
      );
    }
    return (
      s !== null && s !== null && Co(s),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function Cm(t, e) {
    if (It !== 0 && It !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var n = t.callbackNode;
    if (Ol() && t.callbackNode !== n) return null;
    var s = vt;
    return (
      (s = ks(
        t,
        t === Ot ? s : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      s === 0
        ? null
        : (hm(t, s, e),
          zm(t, Se()),
          t.callbackNode != null && t.callbackNode === n
            ? Cm.bind(null, t)
            : null)
    );
  }
  function Om(t, e) {
    if (Ol()) return null;
    hm(t, e, !0);
  }
  function J1() {
    lx(function () {
      (At & 6) !== 0 ? zo(xf, Z1) : Dm();
    });
  }
  function bu() {
    if (qn === 0) {
      var t = Xi;
      (t === 0 && ((t = _s), (_s <<= 1), (_s & 261888) === 0 && (_s = 256)),
        (qn = t));
    }
    return qn;
  }
  function Rm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Ys("" + t);
  }
  function Vm(t, e) {
    var n = e.ownerDocument.createElement("input");
    return (
      (n.name = e.name),
      (n.value = e.value),
      t.id && n.setAttribute("form", t.id),
      e.parentNode.insertBefore(n, e),
      (t = new FormData(t)),
      n.parentNode.removeChild(n),
      t
    );
  }
  function F1(t, e, n, s, r) {
    if (e === "submit" && n && n.stateNode === r) {
      var u = Rm((r[de] || null).action),
        d = s.submitter;
      d &&
        ((e = (e = d[de] || null)
          ? Rm(e.formAction)
          : d.getAttribute("formAction")),
        e !== null && ((u = e), (d = null)));
      var v = new Ks("action", "action", null, s, r);
      t.push({
        event: v,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (s.defaultPrevented) {
                if (qn !== 0) {
                  var T = d ? Vm(r, d) : new FormData(r);
                  Hr(
                    n,
                    { pending: !0, data: T, method: r.method, action: u },
                    null,
                    T,
                  );
                }
              } else
                typeof u == "function" &&
                  (v.preventDefault(),
                  (T = d ? Vm(r, d) : new FormData(r)),
                  Hr(
                    n,
                    { pending: !0, data: T, method: r.method, action: u },
                    u,
                    T,
                  ));
            },
            currentTarget: r,
          },
        ],
      });
    }
  }
  for (var Su = 0; Su < ir.length; Su++) {
    var Tu = ir[Su],
      W1 = Tu.toLowerCase(),
      P1 = Tu[0].toUpperCase() + Tu.slice(1);
    Ge(W1, "on" + P1);
  }
  (Ge(fh, "onAnimationEnd"),
    Ge(hh, "onAnimationIteration"),
    Ge(dh, "onAnimationStart"),
    Ge("dblclick", "onDoubleClick"),
    Ge("focusin", "onFocus"),
    Ge("focusout", "onBlur"),
    Ge(d1, "onTransitionRun"),
    Ge(m1, "onTransitionStart"),
    Ge(p1, "onTransitionCancel"),
    Ge(mh, "onTransitionEnd"),
    zi("onMouseEnter", ["mouseout", "mouseover"]),
    zi("onMouseLeave", ["mouseout", "mouseover"]),
    zi("onPointerEnter", ["pointerout", "pointerover"]),
    zi("onPointerLeave", ["pointerout", "pointerover"]),
    ii(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    ii(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    ii("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ii(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    ii(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    ii(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var as =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    $1 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(as),
    );
  function _m(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var s = t[n],
        r = s.event;
      s = s.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var d = s.length - 1; 0 <= d; d--) {
            var v = s[d],
              T = v.instance,
              D = v.currentTarget;
            if (((v = v.listener), T !== u && r.isPropagationStopped()))
              break t;
            ((u = v), (r.currentTarget = D));
            try {
              u(r);
            } catch (L) {
              Fs(L);
            }
            ((r.currentTarget = null), (u = T));
          }
        else
          for (d = 0; d < s.length; d++) {
            if (
              ((v = s[d]),
              (T = v.instance),
              (D = v.currentTarget),
              (v = v.listener),
              T !== u && r.isPropagationStopped())
            )
              break t;
            ((u = v), (r.currentTarget = D));
            try {
              u(r);
            } catch (L) {
              Fs(L);
            }
            ((r.currentTarget = null), (u = T));
          }
      }
    }
  }
  function pt(t, e) {
    var n = e[_o];
    n === void 0 && (n = e[_o] = new Set());
    var s = t + "__bubble";
    n.has(s) || (Lm(e, t, 2, !1), n.add(s));
  }
  function wu(t, e, n) {
    var s = 0;
    (e && (s |= 4), Lm(n, t, s, e));
  }
  var _l = "_reactListening" + Math.random().toString(36).slice(2);
  function Au(t) {
    if (!t[_l]) {
      ((t[_l] = !0),
        Df.forEach(function (n) {
          n !== "selectionchange" && ($1.has(n) || wu(n, !1, t), wu(n, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[_l] || ((e[_l] = !0), wu("selectionchange", !1, e));
    }
  }
  function Lm(t, e, n, s) {
    switch (fp(e)) {
      case 2:
        var r = Mx;
        break;
      case 8:
        r = Nx;
        break;
      default:
        r = Uu;
    }
    ((n = r.bind(null, e, n, t)),
      (r = void 0),
      !Xo ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (r = !0),
      s
        ? r !== void 0
          ? t.addEventListener(e, n, { capture: !0, passive: r })
          : t.addEventListener(e, n, !0)
        : r !== void 0
          ? t.addEventListener(e, n, { passive: r })
          : t.addEventListener(e, n, !1));
  }
  function Eu(t, e, n, s, r) {
    var u = s;
    if ((e & 1) === 0 && (e & 2) === 0 && s !== null)
      t: for (;;) {
        if (s === null) return;
        var d = s.tag;
        if (d === 3 || d === 4) {
          var v = s.stateNode.containerInfo;
          if (v === r) break;
          if (d === 4)
            for (d = s.return; d !== null; ) {
              var T = d.tag;
              if ((T === 3 || T === 4) && d.stateNode.containerInfo === r)
                return;
              d = d.return;
            }
          for (; v !== null; ) {
            if (((d = Ni(v)), d === null)) return;
            if (((T = d.tag), T === 5 || T === 6 || T === 26 || T === 27)) {
              s = u = d;
              continue t;
            }
            v = v.parentNode;
          }
        }
        s = s.return;
      }
    qf(function () {
      var D = u,
        L = Yo(n),
        U = [];
      t: {
        var z = ph.get(t);
        if (z !== void 0) {
          var O = Ks,
            $ = t;
          switch (t) {
            case "keypress":
              if (Xs(n) === 0) break t;
            case "keydown":
            case "keyup":
              O = Qv;
              break;
            case "focusin":
              (($ = "focus"), (O = Jo));
              break;
            case "focusout":
              (($ = "blur"), (O = Jo));
              break;
            case "beforeblur":
            case "afterblur":
              O = Jo;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              O = Xf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              O = Rv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              O = Jv;
              break;
            case fh:
            case hh:
            case dh:
              O = Lv;
              break;
            case mh:
              O = Wv;
              break;
            case "scroll":
            case "scrollend":
              O = Cv;
              break;
            case "wheel":
              O = $v;
              break;
            case "copy":
            case "cut":
            case "paste":
              O = kv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              O = Kf;
              break;
            case "toggle":
            case "beforetoggle":
              O = t1;
          }
          var st = (e & 4) !== 0,
            Dt = !st && (t === "scroll" || t === "scrollend"),
            N = st ? (z !== null ? z + "Capture" : null) : z;
          st = [];
          for (var E = D, j; E !== null; ) {
            var B = E;
            if (
              ((j = B.stateNode),
              (B = B.tag),
              (B !== 5 && B !== 26 && B !== 27) ||
                j === null ||
                N === null ||
                ((B = Ma(E, N)), B != null && st.push(ss(E, B, j))),
              Dt)
            )
              break;
            E = E.return;
          }
          0 < st.length &&
            ((z = new O(z, $, null, n, L)),
            U.push({ event: z, listeners: st }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((z = t === "mouseover" || t === "pointerover"),
            (O = t === "mouseout" || t === "pointerout"),
            z &&
              n !== qo &&
              ($ = n.relatedTarget || n.fromElement) &&
              (Ni($) || $[Mi]))
          )
            break t;
          if (
            (O || z) &&
            ((z =
              L.window === L
                ? L
                : (z = L.ownerDocument)
                  ? z.defaultView || z.parentWindow
                  : window),
            O
              ? (($ = n.relatedTarget || n.toElement),
                (O = D),
                ($ = $ ? Ni($) : null),
                $ !== null &&
                  ((Dt = h($)),
                  (st = $.tag),
                  $ !== Dt || (st !== 5 && st !== 27 && st !== 6)) &&
                  ($ = null))
              : ((O = null), ($ = D)),
            O !== $)
          ) {
            if (
              ((st = Xf),
              (B = "onMouseLeave"),
              (N = "onMouseEnter"),
              (E = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((st = Kf),
                (B = "onPointerLeave"),
                (N = "onPointerEnter"),
                (E = "pointer")),
              (Dt = O == null ? z : Ea(O)),
              (j = $ == null ? z : Ea($)),
              (z = new st(B, E + "leave", O, n, L)),
              (z.target = Dt),
              (z.relatedTarget = j),
              (B = null),
              Ni(L) === D &&
                ((st = new st(N, E + "enter", $, n, L)),
                (st.target = j),
                (st.relatedTarget = Dt),
                (B = st)),
              (Dt = B),
              O && $)
            )
              e: {
                for (st = I1, N = O, E = $, j = 0, B = N; B; B = st(B)) j++;
                B = 0;
                for (var at = E; at; at = st(at)) B++;
                for (; 0 < j - B; ) ((N = st(N)), j--);
                for (; 0 < B - j; ) ((E = st(E)), B--);
                for (; j--; ) {
                  if (N === E || (E !== null && N === E.alternate)) {
                    st = N;
                    break e;
                  }
                  ((N = st(N)), (E = st(E)));
                }
                st = null;
              }
            else st = null;
            (O !== null && Bm(U, z, O, st, !1),
              $ !== null && Dt !== null && Bm(U, Dt, $, st, !0));
          }
        }
        t: {
          if (
            ((z = D ? Ea(D) : window),
            (O = z.nodeName && z.nodeName.toLowerCase()),
            O === "select" || (O === "input" && z.type === "file"))
          )
            var Tt = th;
          else if ($f(z))
            if (eh) Tt = c1;
            else {
              Tt = r1;
              var et = o1;
            }
          else
            ((O = z.nodeName),
              !O ||
              O.toLowerCase() !== "input" ||
              (z.type !== "checkbox" && z.type !== "radio")
                ? D && Ho(D.elementType) && (Tt = th)
                : (Tt = u1));
          if (Tt && (Tt = Tt(t, D))) {
            If(U, Tt, n, L);
            break t;
          }
          (et && et(t, z, D),
            t === "focusout" &&
              D &&
              z.type === "number" &&
              D.memoizedProps.value != null &&
              Uo(z, "number", z.value));
        }
        switch (((et = D ? Ea(D) : window), t)) {
          case "focusin":
            ($f(et) || et.contentEditable === "true") &&
              ((Li = et), (tr = D), (Va = null));
            break;
          case "focusout":
            Va = tr = Li = null;
            break;
          case "mousedown":
            er = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((er = !1), uh(U, n, L));
            break;
          case "selectionchange":
            if (h1) break;
          case "keydown":
          case "keyup":
            uh(U, n, L);
        }
        var ht;
        if (Wo)
          t: {
            switch (t) {
              case "compositionstart":
                var xt = "onCompositionStart";
                break t;
              case "compositionend":
                xt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                xt = "onCompositionUpdate";
                break t;
            }
            xt = void 0;
          }
        else
          _i
            ? Wf(t, n) && (xt = "onCompositionEnd")
            : t === "keydown" &&
              n.keyCode === 229 &&
              (xt = "onCompositionStart");
        (xt &&
          (Zf &&
            n.locale !== "ko" &&
            (_i || xt !== "onCompositionStart"
              ? xt === "onCompositionEnd" && _i && (ht = Yf())
              : ((En = L),
                (Qo = "value" in En ? En.value : En.textContent),
                (_i = !0))),
          (et = Ll(D, xt)),
          0 < et.length &&
            ((xt = new Qf(xt, t, null, n, L)),
            U.push({ event: xt, listeners: et }),
            ht
              ? (xt.data = ht)
              : ((ht = Pf(n)), ht !== null && (xt.data = ht)))),
          (ht = n1 ? i1(t, n) : a1(t, n)) &&
            ((xt = Ll(D, "onBeforeInput")),
            0 < xt.length &&
              ((et = new Qf("onBeforeInput", "beforeinput", null, n, L)),
              U.push({ event: et, listeners: xt }),
              (et.data = ht))),
          F1(U, t, D, n, L));
      }
      _m(U, e);
    });
  }
  function ss(t, e, n) {
    return { instance: t, listener: e, currentTarget: n };
  }
  function Ll(t, e) {
    for (var n = e + "Capture", s = []; t !== null; ) {
      var r = t,
        u = r.stateNode;
      if (
        ((r = r.tag),
        (r !== 5 && r !== 26 && r !== 27) ||
          u === null ||
          ((r = Ma(t, n)),
          r != null && s.unshift(ss(t, r, u)),
          (r = Ma(t, e)),
          r != null && s.push(ss(t, r, u))),
        t.tag === 3)
      )
        return s;
      t = t.return;
    }
    return [];
  }
  function I1(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Bm(t, e, n, s, r) {
    for (var u = e._reactName, d = []; n !== null && n !== s; ) {
      var v = n,
        T = v.alternate,
        D = v.stateNode;
      if (((v = v.tag), T !== null && T === s)) break;
      ((v !== 5 && v !== 26 && v !== 27) ||
        D === null ||
        ((T = D),
        r
          ? ((D = Ma(n, u)), D != null && d.unshift(ss(n, D, T)))
          : r || ((D = Ma(n, u)), D != null && d.push(ss(n, D, T)))),
        (n = n.return));
    }
    d.length !== 0 && t.push({ event: e, listeners: d });
  }
  var tx = /\r\n?/g,
    ex = /\u0000|\uFFFD/g;
  function km(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        tx,
        `
`,
      )
      .replace(ex, "");
  }
  function Um(t, e) {
    return ((e = km(e)), km(t) === e);
  }
  function jt(t, e, n, s, r, u) {
    switch (n) {
      case "children":
        typeof s == "string"
          ? e === "body" || (e === "textarea" && s === "") || Oi(t, s)
          : (typeof s == "number" || typeof s == "bigint") &&
            e !== "body" &&
            Oi(t, "" + s);
        break;
      case "className":
        Hs(t, "class", s);
        break;
      case "tabIndex":
        Hs(t, "tabindex", s);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Hs(t, n, s);
        break;
      case "style":
        Uf(t, s, u);
        break;
      case "data":
        if (e !== "object") {
          Hs(t, "data", s);
          break;
        }
      case "src":
      case "href":
        if (s === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (
          s == null ||
          typeof s == "function" ||
          typeof s == "symbol" ||
          typeof s == "boolean"
        ) {
          t.removeAttribute(n);
          break;
        }
        ((s = Ys("" + s)), t.setAttribute(n, s));
        break;
      case "action":
      case "formAction":
        if (typeof s == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (n === "formAction"
              ? (e !== "input" && jt(t, e, "name", r.name, r, null),
                jt(t, e, "formEncType", r.formEncType, r, null),
                jt(t, e, "formMethod", r.formMethod, r, null),
                jt(t, e, "formTarget", r.formTarget, r, null))
              : (jt(t, e, "encType", r.encType, r, null),
                jt(t, e, "method", r.method, r, null),
                jt(t, e, "target", r.target, r, null)));
        if (s == null || typeof s == "symbol" || typeof s == "boolean") {
          t.removeAttribute(n);
          break;
        }
        ((s = Ys("" + s)), t.setAttribute(n, s));
        break;
      case "onClick":
        s != null && (t.onclick = sn);
        break;
      case "onScroll":
        s != null && pt("scroll", t);
        break;
      case "onScrollEnd":
        s != null && pt("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s)) throw Error(o(61));
          if (((n = s.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            t.innerHTML = n;
          }
        }
        break;
      case "multiple":
        t.multiple = s && typeof s != "function" && typeof s != "symbol";
        break;
      case "muted":
        t.muted = s && typeof s != "function" && typeof s != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          s == null ||
          typeof s == "function" ||
          typeof s == "boolean" ||
          typeof s == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((n = Ys("" + s)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        s != null && typeof s != "function" && typeof s != "symbol"
          ? t.setAttribute(n, "" + s)
          : t.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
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
        s && typeof s != "function" && typeof s != "symbol"
          ? t.setAttribute(n, "")
          : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        s === !0
          ? t.setAttribute(n, "")
          : s !== !1 &&
              s != null &&
              typeof s != "function" &&
              typeof s != "symbol"
            ? t.setAttribute(n, s)
            : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        !isNaN(s) &&
        1 <= s
          ? t.setAttribute(n, s)
          : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        s == null || typeof s == "function" || typeof s == "symbol" || isNaN(s)
          ? t.removeAttribute(n)
          : t.setAttribute(n, s);
        break;
      case "popover":
        (pt("beforetoggle", t), pt("toggle", t), Us(t, "popover", s));
        break;
      case "xlinkActuate":
        an(t, "http://www.w3.org/1999/xlink", "xlink:actuate", s);
        break;
      case "xlinkArcrole":
        an(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", s);
        break;
      case "xlinkRole":
        an(t, "http://www.w3.org/1999/xlink", "xlink:role", s);
        break;
      case "xlinkShow":
        an(t, "http://www.w3.org/1999/xlink", "xlink:show", s);
        break;
      case "xlinkTitle":
        an(t, "http://www.w3.org/1999/xlink", "xlink:title", s);
        break;
      case "xlinkType":
        an(t, "http://www.w3.org/1999/xlink", "xlink:type", s);
        break;
      case "xmlBase":
        an(t, "http://www.w3.org/XML/1998/namespace", "xml:base", s);
        break;
      case "xmlLang":
        an(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", s);
        break;
      case "xmlSpace":
        an(t, "http://www.w3.org/XML/1998/namespace", "xml:space", s);
        break;
      case "is":
        Us(t, "is", s);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")) &&
          ((n = Dv.get(n) || n), Us(t, n, s));
    }
  }
  function Mu(t, e, n, s, r, u) {
    switch (n) {
      case "style":
        Uf(t, s, u);
        break;
      case "dangerouslySetInnerHTML":
        if (s != null) {
          if (typeof s != "object" || !("__html" in s)) throw Error(o(61));
          if (((n = s.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            t.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof s == "string"
          ? Oi(t, s)
          : (typeof s == "number" || typeof s == "bigint") && Oi(t, "" + s);
        break;
      case "onScroll":
        s != null && pt("scroll", t);
        break;
      case "onScrollEnd":
        s != null && pt("scrollend", t);
        break;
      case "onClick":
        s != null && (t.onclick = sn);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!zf.hasOwnProperty(n))
          t: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((r = n.endsWith("Capture")),
              (e = n.slice(2, r ? n.length - 7 : void 0)),
              (u = t[de] || null),
              (u = u != null ? u[n] : null),
              typeof u == "function" && t.removeEventListener(e, u, r),
              typeof s == "function")
            ) {
              (typeof u != "function" &&
                u !== null &&
                (n in t
                  ? (t[n] = null)
                  : t.hasAttribute(n) && t.removeAttribute(n)),
                t.addEventListener(e, s, r));
              break t;
            }
            n in t
              ? (t[n] = s)
              : s === !0
                ? t.setAttribute(n, "")
                : Us(t, n, s);
          }
    }
  }
  function oe(t, e, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (pt("error", t), pt("load", t));
        var s = !1,
          r = !1,
          u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var d = n[u];
            if (d != null)
              switch (u) {
                case "src":
                  s = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  jt(t, e, u, d, n, null);
              }
          }
        (r && jt(t, e, "srcSet", n.srcSet, n, null),
          s && jt(t, e, "src", n.src, n, null));
        return;
      case "input":
        pt("invalid", t);
        var v = (u = d = r = null),
          T = null,
          D = null;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var L = n[s];
            if (L != null)
              switch (s) {
                case "name":
                  r = L;
                  break;
                case "type":
                  d = L;
                  break;
                case "checked":
                  T = L;
                  break;
                case "defaultChecked":
                  D = L;
                  break;
                case "value":
                  u = L;
                  break;
                case "defaultValue":
                  v = L;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (L != null) throw Error(o(137, e));
                  break;
                default:
                  jt(t, e, s, L, n, null);
              }
          }
        _f(t, u, v, T, D, d, r, !1);
        return;
      case "select":
        (pt("invalid", t), (s = d = u = null));
        for (r in n)
          if (n.hasOwnProperty(r) && ((v = n[r]), v != null))
            switch (r) {
              case "value":
                u = v;
                break;
              case "defaultValue":
                d = v;
                break;
              case "multiple":
                s = v;
              default:
                jt(t, e, r, v, n, null);
            }
        ((e = u),
          (n = d),
          (t.multiple = !!s),
          e != null ? Ci(t, !!s, e, !1) : n != null && Ci(t, !!s, n, !0));
        return;
      case "textarea":
        (pt("invalid", t), (u = r = s = null));
        for (d in n)
          if (n.hasOwnProperty(d) && ((v = n[d]), v != null))
            switch (d) {
              case "value":
                s = v;
                break;
              case "defaultValue":
                r = v;
                break;
              case "children":
                u = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(o(91));
                break;
              default:
                jt(t, e, d, v, n, null);
            }
        Bf(t, s, r, u);
        return;
      case "option":
        for (T in n)
          if (n.hasOwnProperty(T) && ((s = n[T]), s != null))
            switch (T) {
              case "selected":
                t.selected =
                  s && typeof s != "function" && typeof s != "symbol";
                break;
              default:
                jt(t, e, T, s, n, null);
            }
        return;
      case "dialog":
        (pt("beforetoggle", t),
          pt("toggle", t),
          pt("cancel", t),
          pt("close", t));
        break;
      case "iframe":
      case "object":
        pt("load", t);
        break;
      case "video":
      case "audio":
        for (s = 0; s < as.length; s++) pt(as[s], t);
        break;
      case "image":
        (pt("error", t), pt("load", t));
        break;
      case "details":
        pt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (pt("error", t), pt("load", t));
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
        for (D in n)
          if (n.hasOwnProperty(D) && ((s = n[D]), s != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                jt(t, e, D, s, n, null);
            }
        return;
      default:
        if (Ho(e)) {
          for (L in n)
            n.hasOwnProperty(L) &&
              ((s = n[L]), s !== void 0 && Mu(t, e, L, s, n, void 0));
          return;
        }
    }
    for (v in n)
      n.hasOwnProperty(v) && ((s = n[v]), s != null && jt(t, e, v, s, n, null));
  }
  function nx(t, e, n, s) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var r = null,
          u = null,
          d = null,
          v = null,
          T = null,
          D = null,
          L = null;
        for (O in n) {
          var U = n[O];
          if (n.hasOwnProperty(O) && U != null)
            switch (O) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = U;
              default:
                s.hasOwnProperty(O) || jt(t, e, O, null, s, U);
            }
        }
        for (var z in s) {
          var O = s[z];
          if (((U = n[z]), s.hasOwnProperty(z) && (O != null || U != null)))
            switch (z) {
              case "type":
                u = O;
                break;
              case "name":
                r = O;
                break;
              case "checked":
                D = O;
                break;
              case "defaultChecked":
                L = O;
                break;
              case "value":
                d = O;
                break;
              case "defaultValue":
                v = O;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (O != null) throw Error(o(137, e));
                break;
              default:
                O !== U && jt(t, e, z, O, s, U);
            }
        }
        ko(t, d, v, T, D, L, u, r);
        return;
      case "select":
        O = d = v = z = null;
        for (u in n)
          if (((T = n[u]), n.hasOwnProperty(u) && T != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                O = T;
              default:
                s.hasOwnProperty(u) || jt(t, e, u, null, s, T);
            }
        for (r in s)
          if (
            ((u = s[r]),
            (T = n[r]),
            s.hasOwnProperty(r) && (u != null || T != null))
          )
            switch (r) {
              case "value":
                z = u;
                break;
              case "defaultValue":
                v = u;
                break;
              case "multiple":
                d = u;
              default:
                u !== T && jt(t, e, r, u, s, T);
            }
        ((e = v),
          (n = d),
          (s = O),
          z != null
            ? Ci(t, !!n, z, !1)
            : !!s != !!n &&
              (e != null ? Ci(t, !!n, e, !0) : Ci(t, !!n, n ? [] : "", !1)));
        return;
      case "textarea":
        O = z = null;
        for (v in n)
          if (
            ((r = n[v]),
            n.hasOwnProperty(v) && r != null && !s.hasOwnProperty(v))
          )
            switch (v) {
              case "value":
                break;
              case "children":
                break;
              default:
                jt(t, e, v, null, s, r);
            }
        for (d in s)
          if (
            ((r = s[d]),
            (u = n[d]),
            s.hasOwnProperty(d) && (r != null || u != null))
          )
            switch (d) {
              case "value":
                z = r;
                break;
              case "defaultValue":
                O = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                r !== u && jt(t, e, d, r, s, u);
            }
        Lf(t, z, O);
        return;
      case "option":
        for (var $ in n)
          if (
            ((z = n[$]),
            n.hasOwnProperty($) && z != null && !s.hasOwnProperty($))
          )
            switch ($) {
              case "selected":
                t.selected = !1;
                break;
              default:
                jt(t, e, $, null, s, z);
            }
        for (T in s)
          if (
            ((z = s[T]),
            (O = n[T]),
            s.hasOwnProperty(T) && z !== O && (z != null || O != null))
          )
            switch (T) {
              case "selected":
                t.selected =
                  z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                jt(t, e, T, z, s, O);
            }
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
        for (var st in n)
          ((z = n[st]),
            n.hasOwnProperty(st) &&
              z != null &&
              !s.hasOwnProperty(st) &&
              jt(t, e, st, null, s, z));
        for (D in s)
          if (
            ((z = s[D]),
            (O = n[D]),
            s.hasOwnProperty(D) && z !== O && (z != null || O != null))
          )
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(o(137, e));
                break;
              default:
                jt(t, e, D, z, s, O);
            }
        return;
      default:
        if (Ho(e)) {
          for (var Dt in n)
            ((z = n[Dt]),
              n.hasOwnProperty(Dt) &&
                z !== void 0 &&
                !s.hasOwnProperty(Dt) &&
                Mu(t, e, Dt, void 0, s, z));
          for (L in s)
            ((z = s[L]),
              (O = n[L]),
              !s.hasOwnProperty(L) ||
                z === O ||
                (z === void 0 && O === void 0) ||
                Mu(t, e, L, z, s, O));
          return;
        }
    }
    for (var N in n)
      ((z = n[N]),
        n.hasOwnProperty(N) &&
          z != null &&
          !s.hasOwnProperty(N) &&
          jt(t, e, N, null, s, z));
    for (U in s)
      ((z = s[U]),
        (O = n[U]),
        !s.hasOwnProperty(U) ||
          z === O ||
          (z == null && O == null) ||
          jt(t, e, U, z, s, O));
  }
  function Hm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function ix() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, n = performance.getEntriesByType("resource"), s = 0;
        s < n.length;
        s++
      ) {
        var r = n[s],
          u = r.transferSize,
          d = r.initiatorType,
          v = r.duration;
        if (u && v && Hm(d)) {
          for (d = 0, v = r.responseEnd, s += 1; s < n.length; s++) {
            var T = n[s],
              D = T.startTime;
            if (D > v) break;
            var L = T.transferSize,
              U = T.initiatorType;
            L &&
              Hm(U) &&
              ((T = T.responseEnd), (d += L * (T < v ? 1 : (v - D) / (T - D))));
          }
          if ((--s, (e += (8 * (u + d)) / (r.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var Nu = null,
    ju = null;
  function Bl(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function qm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ym(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Du(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var zu = null;
  function ax() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === zu
        ? !1
        : ((zu = t), !0)
      : ((zu = null), !1);
  }
  var Gm = typeof setTimeout == "function" ? setTimeout : void 0,
    sx = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Xm = typeof Promise == "function" ? Promise : void 0,
    lx =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Xm < "u"
          ? function (t) {
              return Xm.resolve(null).then(t).catch(ox);
            }
          : Gm;
  function ox(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Yn(t) {
    return t === "head";
  }
  function Qm(t, e) {
    var n = e,
      s = 0;
    do {
      var r = n.nextSibling;
      if ((t.removeChild(n), r && r.nodeType === 8))
        if (((n = r.data), n === "/$" || n === "/&")) {
          if (s === 0) {
            (t.removeChild(r), ua(e));
            return;
          }
          s--;
        } else if (
          n === "$" ||
          n === "$?" ||
          n === "$~" ||
          n === "$!" ||
          n === "&"
        )
          s++;
        else if (n === "html") ls(t.ownerDocument.documentElement);
        else if (n === "head") {
          ((n = t.ownerDocument.head), ls(n));
          for (var u = n.firstChild; u; ) {
            var d = u.nextSibling,
              v = u.nodeName;
            (u[Aa] ||
              v === "SCRIPT" ||
              v === "STYLE" ||
              (v === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              n.removeChild(u),
              (u = d));
          }
        } else n === "body" && ls(t.ownerDocument.body);
      n = r;
    } while (n);
    ua(e);
  }
  function Km(t, e) {
    var n = t;
    t = 0;
    do {
      var s = n.nextSibling;
      if (
        (n.nodeType === 1
          ? e
            ? ((n._stashedDisplay = n.style.display),
              (n.style.display = "none"))
            : ((n.style.display = n._stashedDisplay || ""),
              n.getAttribute("style") === "" && n.removeAttribute("style"))
          : n.nodeType === 3 &&
            (e
              ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
              : (n.nodeValue = n._stashedText || "")),
        s && s.nodeType === 8)
      )
        if (((n = s.data), n === "/$")) {
          if (t === 0) break;
          t--;
        } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || t++;
      n = s;
    } while (n);
  }
  function Cu(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (((e = e.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Cu(n), Lo(n));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function rx(t, e, n, s) {
    for (; t.nodeType === 1; ) {
      var r = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!s && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (s) {
        if (!t[Aa])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== r.rel ||
                t.getAttribute("href") !==
                  (r.href == null || r.href === "" ? null : r.href) ||
                t.getAttribute("crossorigin") !==
                  (r.crossOrigin == null ? null : r.crossOrigin) ||
                t.getAttribute("title") !== (r.title == null ? null : r.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (r.src == null ? null : r.src) ||
                  t.getAttribute("type") !== (r.type == null ? null : r.type) ||
                  t.getAttribute("crossorigin") !==
                    (r.crossOrigin == null ? null : r.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = Ue(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function ux(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !n) ||
        ((t = Ue(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Zm(t, e) {
    for (; t.nodeType !== 8; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Ue(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Ou(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ru(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function cx(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading") e();
    else {
      var s = function () {
        (e(), n.removeEventListener("DOMContentLoaded", s));
      };
      (n.addEventListener("DOMContentLoaded", s), (t._reactRetry = s));
    }
  }
  function Ue(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Vu = null;
  function Jm(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0) return Ue(t.nextSibling);
          e--;
        } else
          (n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Fm(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else (n !== "/$" && n !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Wm(t, e, n) {
    switch (((e = Bl(n)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(o(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(o(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function ls(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
    Lo(t);
  }
  var He = new Map(),
    Pm = new Set();
  function kl(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var Sn = X.d;
  X.d = { f: fx, r: hx, D: dx, C: mx, L: px, m: gx, X: vx, S: yx, M: xx };
  function fx() {
    var t = Sn.f(),
      e = Dl();
    return t || e;
  }
  function hx(t) {
    var e = ji(t);
    e !== null && e.tag === 5 && e.type === "form" ? md(e) : Sn.r(t);
  }
  var la = typeof document > "u" ? null : document;
  function $m(t, e, n) {
    var s = la;
    if (s && typeof e == "string" && e) {
      var r = Oe(e);
      ((r = 'link[rel="' + t + '"][href="' + r + '"]'),
        typeof n == "string" && (r += '[crossorigin="' + n + '"]'),
        Pm.has(r) ||
          (Pm.add(r),
          (t = { rel: t, crossOrigin: n, href: e }),
          s.querySelector(r) === null &&
            ((e = s.createElement("link")),
            oe(e, "link", t),
            ee(e),
            s.head.appendChild(e))));
    }
  }
  function dx(t) {
    (Sn.D(t), $m("dns-prefetch", t, null));
  }
  function mx(t, e) {
    (Sn.C(t, e), $m("preconnect", t, e));
  }
  function px(t, e, n) {
    Sn.L(t, e, n);
    var s = la;
    if (s && t && e) {
      var r = 'link[rel="preload"][as="' + Oe(e) + '"]';
      e === "image" && n && n.imageSrcSet
        ? ((r += '[imagesrcset="' + Oe(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
            (r += '[imagesizes="' + Oe(n.imageSizes) + '"]'))
        : (r += '[href="' + Oe(t) + '"]');
      var u = r;
      switch (e) {
        case "style":
          u = oa(t);
          break;
        case "script":
          u = ra(t);
      }
      He.has(u) ||
        ((t = b(
          {
            rel: "preload",
            href: e === "image" && n && n.imageSrcSet ? void 0 : t,
            as: e,
          },
          n,
        )),
        He.set(u, t),
        s.querySelector(r) !== null ||
          (e === "style" && s.querySelector(os(u))) ||
          (e === "script" && s.querySelector(rs(u))) ||
          ((e = s.createElement("link")),
          oe(e, "link", t),
          ee(e),
          s.head.appendChild(e)));
    }
  }
  function gx(t, e) {
    Sn.m(t, e);
    var n = la;
    if (n && t) {
      var s = e && typeof e.as == "string" ? e.as : "script",
        r =
          'link[rel="modulepreload"][as="' + Oe(s) + '"][href="' + Oe(t) + '"]',
        u = r;
      switch (s) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = ra(t);
      }
      if (
        !He.has(u) &&
        ((t = b({ rel: "modulepreload", href: t }, e)),
        He.set(u, t),
        n.querySelector(r) === null)
      ) {
        switch (s) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(rs(u))) return;
        }
        ((s = n.createElement("link")),
          oe(s, "link", t),
          ee(s),
          n.head.appendChild(s));
      }
    }
  }
  function yx(t, e, n) {
    Sn.S(t, e, n);
    var s = la;
    if (s && t) {
      var r = Di(s).hoistableStyles,
        u = oa(t);
      e = e || "default";
      var d = r.get(u);
      if (!d) {
        var v = { loading: 0, preload: null };
        if ((d = s.querySelector(os(u)))) v.loading = 5;
        else {
          ((t = b({ rel: "stylesheet", href: t, "data-precedence": e }, n)),
            (n = He.get(u)) && _u(t, n));
          var T = (d = s.createElement("link"));
          (ee(T),
            oe(T, "link", t),
            (T._p = new Promise(function (D, L) {
              ((T.onload = D), (T.onerror = L));
            })),
            T.addEventListener("load", function () {
              v.loading |= 1;
            }),
            T.addEventListener("error", function () {
              v.loading |= 2;
            }),
            (v.loading |= 4),
            Ul(d, e, s));
        }
        ((d = { type: "stylesheet", instance: d, count: 1, state: v }),
          r.set(u, d));
      }
    }
  }
  function vx(t, e) {
    Sn.X(t, e);
    var n = la;
    if (n && t) {
      var s = Di(n).hoistableScripts,
        r = ra(t),
        u = s.get(r);
      u ||
        ((u = n.querySelector(rs(r))),
        u ||
          ((t = b({ src: t, async: !0 }, e)),
          (e = He.get(r)) && Lu(t, e),
          (u = n.createElement("script")),
          ee(u),
          oe(u, "link", t),
          n.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        s.set(r, u));
    }
  }
  function xx(t, e) {
    Sn.M(t, e);
    var n = la;
    if (n && t) {
      var s = Di(n).hoistableScripts,
        r = ra(t),
        u = s.get(r);
      u ||
        ((u = n.querySelector(rs(r))),
        u ||
          ((t = b({ src: t, async: !0, type: "module" }, e)),
          (e = He.get(r)) && Lu(t, e),
          (u = n.createElement("script")),
          ee(u),
          oe(u, "link", t),
          n.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        s.set(r, u));
    }
  }
  function Im(t, e, n, s) {
    var r = (r = ct.current) ? kl(r) : null;
    if (!r) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((e = oa(n.href)),
            (n = Di(r).hoistableStyles),
            (s = n.get(e)),
            s ||
              ((s = { type: "style", instance: null, count: 0, state: null }),
              n.set(e, s)),
            s)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          t = oa(n.href);
          var u = Di(r).hoistableStyles,
            d = u.get(t);
          if (
            (d ||
              ((r = r.ownerDocument || r),
              (d = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, d),
              (u = r.querySelector(os(t))) &&
                !u._p &&
                ((d.instance = u), (d.state.loading = 5)),
              He.has(t) ||
                ((n = {
                  rel: "preload",
                  as: "style",
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                }),
                He.set(t, n),
                u || bx(r, t, n, d.state))),
            e && s === null)
          )
            throw Error(o(528, ""));
          return d;
        }
        if (e && s !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (e = n.async),
          (n = n.src),
          typeof n == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = ra(n)),
              (n = Di(r).hoistableScripts),
              (s = n.get(e)),
              s ||
                ((s = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                n.set(e, s)),
              s)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, t));
    }
  }
  function oa(t) {
    return 'href="' + Oe(t) + '"';
  }
  function os(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function tp(t) {
    return b({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function bx(t, e, n, s) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (s.loading = 1)
      : ((e = t.createElement("link")),
        (s.preload = e),
        e.addEventListener("load", function () {
          return (s.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (s.loading |= 2);
        }),
        oe(e, "link", n),
        ee(e),
        t.head.appendChild(e));
  }
  function ra(t) {
    return '[src="' + Oe(t) + '"]';
  }
  function rs(t) {
    return "script[async]" + t;
  }
  function ep(t, e, n) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var s = t.querySelector('style[data-href~="' + Oe(n.href) + '"]');
          if (s) return ((e.instance = s), ee(s), s);
          var r = b({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null,
          });
          return (
            (s = (t.ownerDocument || t).createElement("style")),
            ee(s),
            oe(s, "style", r),
            Ul(s, n.precedence, t),
            (e.instance = s)
          );
        case "stylesheet":
          r = oa(n.href);
          var u = t.querySelector(os(r));
          if (u) return ((e.state.loading |= 4), (e.instance = u), ee(u), u);
          ((s = tp(n)),
            (r = He.get(r)) && _u(s, r),
            (u = (t.ownerDocument || t).createElement("link")),
            ee(u));
          var d = u;
          return (
            (d._p = new Promise(function (v, T) {
              ((d.onload = v), (d.onerror = T));
            })),
            oe(u, "link", s),
            (e.state.loading |= 4),
            Ul(u, n.precedence, t),
            (e.instance = u)
          );
        case "script":
          return (
            (u = ra(n.src)),
            (r = t.querySelector(rs(u)))
              ? ((e.instance = r), ee(r), r)
              : ((s = n),
                (r = He.get(u)) && ((s = b({}, n)), Lu(s, r)),
                (t = t.ownerDocument || t),
                (r = t.createElement("script")),
                ee(r),
                oe(r, "link", s),
                t.head.appendChild(r),
                (e.instance = r))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((s = e.instance), (e.state.loading |= 4), Ul(s, n.precedence, t));
    return e.instance;
  }
  function Ul(t, e, n) {
    for (
      var s = n.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        r = s.length ? s[s.length - 1] : null,
        u = r,
        d = 0;
      d < s.length;
      d++
    ) {
      var v = s[d];
      if (v.dataset.precedence === e) u = v;
      else if (u !== r) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((e = n.nodeType === 9 ? n.head : n), e.insertBefore(t, e.firstChild));
  }
  function _u(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function Lu(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Hl = null;
  function np(t, e, n) {
    if (Hl === null) {
      var s = new Map(),
        r = (Hl = new Map());
      r.set(n, s);
    } else ((r = Hl), (s = r.get(n)), s || ((s = new Map()), r.set(n, s)));
    if (s.has(t)) return s;
    for (
      s.set(t, null), n = n.getElementsByTagName(t), r = 0;
      r < n.length;
      r++
    ) {
      var u = n[r];
      if (
        !(
          u[Aa] ||
          u[ie] ||
          (t === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var d = u.getAttribute(e) || "";
        d = t + d;
        var v = s.get(d);
        v ? v.push(u) : s.set(d, [u]);
      }
    }
    return s;
  }
  function ip(t, e, n) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        n,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function Sx(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        switch (e.rel) {
          case "stylesheet":
            return (
              (t = e.disabled),
              typeof e.precedence == "string" && t == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function ap(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Tx(t, e, n, s) {
    if (
      n.type === "stylesheet" &&
      (typeof s.media != "string" || matchMedia(s.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var r = oa(s.href),
          u = e.querySelector(os(r));
        if (u) {
          ((e = u._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = ql.bind(t)), e.then(t, t)),
            (n.state.loading |= 4),
            (n.instance = u),
            ee(u));
          return;
        }
        ((u = e.ownerDocument || e),
          (s = tp(s)),
          (r = He.get(r)) && _u(s, r),
          (u = u.createElement("link")),
          ee(u));
        var d = u;
        ((d._p = new Promise(function (v, T) {
          ((d.onload = v), (d.onerror = T));
        })),
          oe(u, "link", s),
          (n.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(n, e),
        (e = n.state.preload) &&
          (n.state.loading & 3) === 0 &&
          (t.count++,
          (n = ql.bind(t)),
          e.addEventListener("load", n),
          e.addEventListener("error", n)));
    }
  }
  var Bu = 0;
  function wx(t, e) {
    return (
      t.stylesheets && t.count === 0 && Gl(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (n) {
            var s = setTimeout(function () {
              if ((t.stylesheets && Gl(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Bu === 0 && (Bu = 62500 * ix());
            var r = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Gl(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > Bu ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = n),
              function () {
                ((t.unsuspend = null), clearTimeout(s), clearTimeout(r));
              }
            );
          }
        : null
    );
  }
  function ql() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Gl(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var Yl = null;
  function Gl(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (Yl = new Map()),
        e.forEach(Ax, t),
        (Yl = null),
        ql.call(t)));
  }
  function Ax(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Yl.get(t);
      if (n) var s = n.get(null);
      else {
        ((n = new Map()), Yl.set(t, n));
        for (
          var r = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < r.length;
          u++
        ) {
          var d = r[u];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") &&
            (n.set(d.dataset.precedence, d), (s = d));
        }
        s && n.set(null, s);
      }
      ((r = e.instance),
        (d = r.getAttribute("data-precedence")),
        (u = n.get(d) || s),
        u === s && n.set(null, r),
        n.set(d, r),
        this.count++,
        (s = ql.bind(this)),
        r.addEventListener("load", s),
        r.addEventListener("error", s),
        u
          ? u.parentNode.insertBefore(r, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(r, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var us = {
    $$typeof: H,
    Provider: null,
    Consumer: null,
    _currentValue: K,
    _currentValue2: K,
    _threadCount: 0,
  };
  function Ex(t, e, n, s, r, u, d, v, T) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Oo(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Oo(0)),
      (this.hiddenUpdates = Oo(null)),
      (this.identifierPrefix = s),
      (this.onUncaughtError = r),
      (this.onCaughtError = u),
      (this.onRecoverableError = d),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = T),
      (this.incompleteTransitions = new Map()));
  }
  function sp(t, e, n, s, r, u, d, v, T, D, L, U) {
    return (
      (t = new Ex(t, e, n, d, T, D, L, U, v)),
      (e = 1),
      u === !0 && (e |= 24),
      (u = Ee(3, null, null, e)),
      (t.current = u),
      (u.stateNode = t),
      (e = gr()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (u.memoizedState = { element: s, isDehydrated: n, cache: e }),
      br(u),
      t
    );
  }
  function lp(t) {
    return t ? ((t = Ui), t) : Ui;
  }
  function op(t, e, n, s, r, u) {
    ((r = lp(r)),
      s.context === null ? (s.context = r) : (s.pendingContext = r),
      (s = Cn(e)),
      (s.payload = { element: n }),
      (u = u === void 0 ? null : u),
      u !== null && (s.callback = u),
      (n = On(t, s, e)),
      n !== null && (xe(n, t, e), qa(n, t, e)));
  }
  function rp(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function ku(t, e) {
    (rp(t, e), (t = t.alternate) && rp(t, e));
  }
  function up(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = oi(t, 67108864);
      (e !== null && xe(e, t, 67108864), ku(t, 67108864));
    }
  }
  function cp(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ze();
      e = Ro(e);
      var n = oi(t, e);
      (n !== null && xe(n, t, e), ku(t, e));
    }
  }
  var Xl = !0;
  function Mx(t, e, n, s) {
    var r = R.T;
    R.T = null;
    var u = X.p;
    try {
      ((X.p = 2), Uu(t, e, n, s));
    } finally {
      ((X.p = u), (R.T = r));
    }
  }
  function Nx(t, e, n, s) {
    var r = R.T;
    R.T = null;
    var u = X.p;
    try {
      ((X.p = 8), Uu(t, e, n, s));
    } finally {
      ((X.p = u), (R.T = r));
    }
  }
  function Uu(t, e, n, s) {
    if (Xl) {
      var r = Hu(s);
      if (r === null) (Eu(t, e, s, Ql, n), hp(t, s));
      else if (Dx(r, t, e, n, s)) s.stopPropagation();
      else if ((hp(t, s), e & 4 && -1 < jx.indexOf(t))) {
        for (; r !== null; ) {
          var u = ji(r);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var d = ni(u.pendingLanes);
                  if (d !== 0) {
                    var v = u;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; d; ) {
                      var T = 1 << (31 - we(d));
                      ((v.entanglements[1] |= T), (d &= ~T));
                    }
                    ($e(u), (At & 6) === 0 && ((Nl = Se() + 500), is(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((v = oi(u, 2)), v !== null && xe(v, u, 2), Dl(), ku(u, 2));
            }
          if (((u = Hu(s)), u === null && Eu(t, e, s, Ql, n), u === r)) break;
          r = u;
        }
        r !== null && s.stopPropagation();
      } else Eu(t, e, s, null, n);
    }
  }
  function Hu(t) {
    return ((t = Yo(t)), qu(t));
  }
  var Ql = null;
  function qu(t) {
    if (((Ql = null), (t = Ni(t)), t !== null)) {
      var e = h(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (((t = f(e)), t !== null)) return t;
          t = null;
        } else if (n === 31) {
          if (((t = m(e)), t !== null)) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((Ql = t), null);
  }
  function fp(t) {
    switch (t) {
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
      case "resize":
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
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (dv()) {
          case xf:
            return 2;
          case bf:
            return 8;
          case Vs:
          case mv:
            return 32;
          case Sf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Yu = !1,
    Gn = null,
    Xn = null,
    Qn = null,
    cs = new Map(),
    fs = new Map(),
    Kn = [],
    jx =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function hp(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Gn = null;
        break;
      case "dragenter":
      case "dragleave":
        Xn = null;
        break;
      case "mouseover":
      case "mouseout":
        Qn = null;
        break;
      case "pointerover":
      case "pointerout":
        cs.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fs.delete(e.pointerId);
    }
  }
  function hs(t, e, n, s, r, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: e,
          domEventName: n,
          eventSystemFlags: s,
          nativeEvent: u,
          targetContainers: [r],
        }),
        e !== null && ((e = ji(e)), e !== null && up(e)),
        t)
      : ((t.eventSystemFlags |= s),
        (e = t.targetContainers),
        r !== null && e.indexOf(r) === -1 && e.push(r),
        t);
  }
  function Dx(t, e, n, s, r) {
    switch (e) {
      case "focusin":
        return ((Gn = hs(Gn, t, e, n, s, r)), !0);
      case "dragenter":
        return ((Xn = hs(Xn, t, e, n, s, r)), !0);
      case "mouseover":
        return ((Qn = hs(Qn, t, e, n, s, r)), !0);
      case "pointerover":
        var u = r.pointerId;
        return (cs.set(u, hs(cs.get(u) || null, t, e, n, s, r)), !0);
      case "gotpointercapture":
        return (
          (u = r.pointerId),
          fs.set(u, hs(fs.get(u) || null, t, e, n, s, r)),
          !0
        );
    }
    return !1;
  }
  function dp(t) {
    var e = Ni(t.target);
    if (e !== null) {
      var n = h(e);
      if (n !== null) {
        if (((e = n.tag), e === 13)) {
          if (((e = f(n)), e !== null)) {
            ((t.blockedOn = e),
              Nf(t.priority, function () {
                cp(n);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = m(n)), e !== null)) {
            ((t.blockedOn = e),
              Nf(t.priority, function () {
                cp(n);
              }));
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Kl(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Hu(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var s = new n.constructor(n.type, n);
        ((qo = s), n.target.dispatchEvent(s), (qo = null));
      } else return ((e = ji(n)), e !== null && up(e), (t.blockedOn = n), !1);
      e.shift();
    }
    return !0;
  }
  function mp(t, e, n) {
    Kl(t) && n.delete(e);
  }
  function zx() {
    ((Yu = !1),
      Gn !== null && Kl(Gn) && (Gn = null),
      Xn !== null && Kl(Xn) && (Xn = null),
      Qn !== null && Kl(Qn) && (Qn = null),
      cs.forEach(mp),
      fs.forEach(mp));
  }
  function Zl(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Yu ||
        ((Yu = !0),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, zx)));
  }
  var Jl = null;
  function pp(t) {
    Jl !== t &&
      ((Jl = t),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        Jl === t && (Jl = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e],
            s = t[e + 1],
            r = t[e + 2];
          if (typeof s != "function") {
            if (qu(s || n) === null) continue;
            break;
          }
          var u = ji(n);
          u !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Hr(u, { pending: !0, data: r, method: n.method, action: s }, s, r));
        }
      }));
  }
  function ua(t) {
    function e(T) {
      return Zl(T, t);
    }
    (Gn !== null && Zl(Gn, t),
      Xn !== null && Zl(Xn, t),
      Qn !== null && Zl(Qn, t),
      cs.forEach(e),
      fs.forEach(e));
    for (var n = 0; n < Kn.length; n++) {
      var s = Kn[n];
      s.blockedOn === t && (s.blockedOn = null);
    }
    for (; 0 < Kn.length && ((n = Kn[0]), n.blockedOn === null); )
      (dp(n), n.blockedOn === null && Kn.shift());
    if (((n = (t.ownerDocument || t).$$reactFormReplay), n != null))
      for (s = 0; s < n.length; s += 3) {
        var r = n[s],
          u = n[s + 1],
          d = r[de] || null;
        if (typeof u == "function") d || pp(n);
        else if (d) {
          var v = null;
          if (u && u.hasAttribute("formAction")) {
            if (((r = u), (d = u[de] || null))) v = d.formAction;
            else if (qu(r) !== null) continue;
          } else v = d.action;
          (typeof v == "function" ? (n[s + 1] = v) : (n.splice(s, 3), (s -= 3)),
            pp(n));
        }
      }
  }
  function gp() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (d) {
              return (r = d);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (r !== null && (r(), (r = null)), s || setTimeout(n, 20));
    }
    function n() {
      if (!s && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var s = !1,
        r = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(n, 100),
        function () {
          ((s = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            r !== null && (r(), (r = null)));
        }
      );
    }
  }
  function Gu(t) {
    this._internalRoot = t;
  }
  ((Fl.prototype.render = Gu.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(o(409));
      var n = e.current,
        s = ze();
      op(n, s, t, e, null, null);
    }),
    (Fl.prototype.unmount = Gu.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (op(t.current, 2, null, t, null, null), Dl(), (e[Mi] = null));
        }
      }));
  function Fl(t) {
    this._internalRoot = t;
  }
  Fl.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Mf();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < Kn.length && e !== 0 && e < Kn[n].priority; n++);
      (Kn.splice(n, 0, t), n === 0 && dp(t));
    }
  };
  var yp = a.version;
  if (yp !== "19.2.4") throw Error(o(527, yp, "19.2.4"));
  X.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(o(188))
        : ((t = Object.keys(t).join(",")), Error(o(268, t)));
    return (
      (t = g(e)),
      (t = t !== null ? x(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var Cx = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.2.4",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wl.isDisabled && Wl.supportsFiber)
      try {
        ((Sa = Wl.inject(Cx)), (Te = Wl));
      } catch {}
  }
  return (
    (ms.createRoot = function (t, e) {
      if (!c(t)) throw Error(o(299));
      var n = !1,
        s = "",
        r = Ad,
        u = Ed,
        d = Md;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (n = !0),
          e.identifierPrefix !== void 0 && (s = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (r = e.onUncaughtError),
          e.onCaughtError !== void 0 && (u = e.onCaughtError),
          e.onRecoverableError !== void 0 && (d = e.onRecoverableError)),
        (e = sp(t, 1, !1, null, null, n, s, null, r, u, d, gp)),
        (t[Mi] = e.current),
        Au(t),
        new Gu(e)
      );
    }),
    (ms.hydrateRoot = function (t, e, n) {
      if (!c(t)) throw Error(o(299));
      var s = !1,
        r = "",
        u = Ad,
        d = Ed,
        v = Md,
        T = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (s = !0),
          n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (u = n.onUncaughtError),
          n.onCaughtError !== void 0 && (d = n.onCaughtError),
          n.onRecoverableError !== void 0 && (v = n.onRecoverableError),
          n.formState !== void 0 && (T = n.formState)),
        (e = sp(t, 1, !0, e, n ?? null, s, r, T, u, d, v, gp)),
        (e.context = lp(null)),
        (n = e.current),
        (s = ze()),
        (s = Ro(s)),
        (r = Cn(s)),
        (r.callback = null),
        On(n, r, s),
        (n = s),
        (e.current.lanes = n),
        wa(e, n),
        $e(e),
        (t[Mi] = e.current),
        Au(t),
        new Fl(e)
      );
    }),
    (ms.version = "19.2.4"),
    ms
  );
}
var Np;
function Xx() {
  if (Np) return Ku.exports;
  Np = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (a) {
        console.error(a);
      }
  }
  return (i(), (Ku.exports = Gx()), Ku.exports);
}
var Qx = Xx();
const Kx = () => "ontouchstart" in window || navigator.maxTouchPoints > 0,
  Zx = () => (
    G.useEffect(() => {
      if (Kx()) return;
      const i = (a) => {
        const l = document.createElement("div");
        ((l.className = "clicker"),
          (l.style.left = `${a.pageX}px`),
          (l.style.top = `${a.pageY}px`),
          document.body.appendChild(l),
          requestAnimationFrame(() => {
            (l.classList.add("is-active"),
              l.addEventListener(
                "transitionend",
                () => {
                  l.remove();
                },
                { once: !0 },
              ));
          }));
      };
      return (
        document.addEventListener("mousedown", i),
        () => document.removeEventListener("mousedown", i)
      );
    }, []),
    null
  ),
  Uc = G.createContext({});
function Ns(i) {
  const a = G.useRef(null);
  return (a.current === null && (a.current = i()), a.current);
}
const Jx = typeof window < "u",
  Hc = Jx ? G.useLayoutEffect : G.useEffect,
  vo = G.createContext(null);
function qc(i, a) {
  i.indexOf(a) === -1 && i.push(a);
}
function ma(i, a) {
  const l = i.indexOf(a);
  l > -1 && i.splice(l, 1);
}
const nn = (i, a, l) => (l > a ? a : l < i ? i : l);
let Yc = () => {};
const $n = {},
  tg = (i) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i);
function eg(i) {
  return typeof i == "object" && i !== null;
}
const ng = (i) => /^0[^.\s]+$/u.test(i);
function ig(i) {
  let a;
  return () => (a === void 0 && (a = i()), a);
}
const Ye = (i) => i,
  Fx = (i, a) => (l) => a(i(l)),
  js = (...i) => i.reduce(Fx),
  pa = (i, a, l) => {
    const o = a - i;
    return o === 0 ? 1 : (l - i) / o;
  };
class Gc {
  constructor() {
    this.subscriptions = [];
  }
  add(a) {
    return (qc(this.subscriptions, a), () => ma(this.subscriptions, a));
  }
  notify(a, l, o) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1) this.subscriptions[0](a, l, o);
      else
        for (let h = 0; h < c; h++) {
          const f = this.subscriptions[h];
          f && f(a, l, o);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const be = (i) => i * 1e3,
  qe = (i) => i / 1e3;
function ag(i, a) {
  return a ? i * (1e3 / a) : 0;
}
const Wx = (i, a, l) => {
    const o = a - i;
    return ((((l - i) % o) + o) % o) + i;
  },
  sg = (i, a, l) =>
    (((1 - 3 * l + 3 * a) * i + (3 * l - 6 * a)) * i + 3 * a) * i,
  Px = 1e-7,
  $x = 12;
function Ix(i, a, l, o, c) {
  let h,
    f,
    m = 0;
  do ((f = a + (l - a) / 2), (h = sg(f, o, c) - i), h > 0 ? (l = f) : (a = f));
  while (Math.abs(h) > Px && ++m < $x);
  return f;
}
function Ds(i, a, l, o) {
  if (i === a && l === o) return Ye;
  const c = (h) => Ix(h, 0, 1, i, l);
  return (h) => (h === 0 || h === 1 ? h : sg(c(h), a, o));
}
const lg = (i) => (a) => (a <= 0.5 ? i(2 * a) / 2 : (2 - i(2 * (1 - a))) / 2),
  og = (i) => (a) => 1 - i(1 - a),
  rg = Ds(0.33, 1.53, 0.69, 0.99),
  Xc = og(rg),
  ug = lg(Xc),
  cg = (i) =>
    i >= 1
      ? 1
      : (i *= 2) < 1
        ? 0.5 * Xc(i)
        : 0.5 * (2 - Math.pow(2, -10 * (i - 1))),
  Qc = (i) => 1 - Math.sin(Math.acos(i)),
  fg = og(Qc),
  hg = lg(Qc),
  tb = Ds(0.42, 0, 1, 1),
  eb = Ds(0, 0, 0.58, 1),
  dg = Ds(0.42, 0, 0.58, 1),
  mg = (i) => Array.isArray(i) && typeof i[0] != "number";
function pg(i, a) {
  return mg(i) ? i[Wx(0, i.length, a)] : i;
}
const gg = (i) => Array.isArray(i) && typeof i[0] == "number",
  nb = {
    linear: Ye,
    easeIn: tb,
    easeInOut: dg,
    easeOut: eb,
    circIn: Qc,
    circInOut: hg,
    circOut: fg,
    backIn: Xc,
    backInOut: ug,
    backOut: rg,
    anticipate: cg,
  },
  ib = (i) => typeof i == "string",
  jp = (i) => {
    if (gg(i)) {
      Yc(i.length === 4);
      const [a, l, o, c] = i;
      return Ds(a, l, o, c);
    } else if (ib(i)) return nb[i];
    return i;
  },
  Pl = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function ab(i, a) {
  let l = new Set(),
    o = new Set(),
    c = !1,
    h = !1;
  const f = new WeakSet();
  let m = { delta: 0, timestamp: 0, isProcessing: !1 };
  function y(x) {
    (f.has(x) && (g.schedule(x), i()), x(m));
  }
  const g = {
    schedule: (x, b = !1, S = !1) => {
      const w = S && c ? l : o;
      return (b && f.add(x), w.add(x), x);
    },
    cancel: (x) => {
      (o.delete(x), f.delete(x));
    },
    process: (x) => {
      if (((m = x), c)) {
        h = !0;
        return;
      }
      c = !0;
      const b = l;
      ((l = o),
        (o = b),
        l.forEach(y),
        l.clear(),
        (c = !1),
        h && ((h = !1), g.process(x)));
    },
  };
  return g;
}
const sb = 40;
function yg(i, a) {
  let l = !1,
    o = !0;
  const c = { delta: 0, timestamp: 0, isProcessing: !1 },
    h = () => (l = !0),
    f = Pl.reduce((H, Y) => ((H[Y] = ab(h)), H), {}),
    {
      setup: m,
      read: y,
      resolveKeyframes: g,
      preUpdate: x,
      update: b,
      preRender: S,
      render: M,
      postRender: w,
    } = f,
    C = () => {
      const H = $n.useManualTiming,
        Y = H ? c.timestamp : performance.now();
      ((l = !1),
        H ||
          (c.delta = o ? 1e3 / 60 : Math.max(Math.min(Y - c.timestamp, sb), 1)),
        (c.timestamp = Y),
        (c.isProcessing = !0),
        m.process(c),
        y.process(c),
        g.process(c),
        x.process(c),
        b.process(c),
        S.process(c),
        M.process(c),
        w.process(c),
        (c.isProcessing = !1),
        l && a && ((o = !1), i(C)));
    },
    V = () => {
      ((l = !0), (o = !0), c.isProcessing || i(C));
    };
  return {
    schedule: Pl.reduce((H, Y) => {
      const Q = f[Y];
      return (
        (H[Y] = (nt, J = !1, F = !1) => (l || V(), Q.schedule(nt, J, F))),
        H
      );
    }, {}),
    cancel: (H) => {
      for (let Y = 0; Y < Pl.length; Y++) f[Pl[Y]].cancel(H);
    },
    state: c,
    steps: f,
  };
}
const {
  schedule: zt,
  cancel: Tn,
  state: re,
  steps: Wu,
} = yg(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ye, !0);
let no;
function lb() {
  no = void 0;
}
const fe = {
    now: () => (
      no === void 0 &&
        fe.set(
          re.isProcessing || $n.useManualTiming
            ? re.timestamp
            : performance.now(),
        ),
      no
    ),
    set: (i) => {
      ((no = i), queueMicrotask(lb));
    },
  },
  vg = (i) => (a) => typeof a == "string" && a.startsWith(i),
  xg = vg("--"),
  ob = vg("var(--"),
  Kc = (i) => (ob(i) ? rb.test(i.split("/*")[0].trim()) : !1),
  rb =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Dp(i) {
  return typeof i != "string" ? !1 : i.split("/*")[0].includes("var(--");
}
const ya = {
    test: (i) => typeof i == "number",
    parse: parseFloat,
    transform: (i) => i,
  },
  Ts = { ...ya, transform: (i) => nn(0, 1, i) },
  $l = { ...ya, default: 1 },
  ys = (i) => Math.round(i * 1e5) / 1e5,
  Zc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function ub(i) {
  return i == null;
}
const cb =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Jc = (i, a) => (l) =>
    !!(
      (typeof l == "string" && cb.test(l) && l.startsWith(i)) ||
      (a && !ub(l) && Object.prototype.hasOwnProperty.call(l, a))
    ),
  bg = (i, a, l) => (o) => {
    if (typeof o != "string") return o;
    const [c, h, f, m] = o.match(Zc);
    return {
      [i]: parseFloat(c),
      [a]: parseFloat(h),
      [l]: parseFloat(f),
      alpha: m !== void 0 ? parseFloat(m) : 1,
    };
  },
  fb = (i) => nn(0, 255, i),
  Pu = { ...ya, transform: (i) => Math.round(fb(i)) },
  Ti = {
    test: Jc("rgb", "red"),
    parse: bg("red", "green", "blue"),
    transform: ({ red: i, green: a, blue: l, alpha: o = 1 }) =>
      "rgba(" +
      Pu.transform(i) +
      ", " +
      Pu.transform(a) +
      ", " +
      Pu.transform(l) +
      ", " +
      ys(Ts.transform(o)) +
      ")",
  };
function hb(i) {
  let a = "",
    l = "",
    o = "",
    c = "";
  return (
    i.length > 5
      ? ((a = i.substring(1, 3)),
        (l = i.substring(3, 5)),
        (o = i.substring(5, 7)),
        (c = i.substring(7, 9)))
      : ((a = i.substring(1, 2)),
        (l = i.substring(2, 3)),
        (o = i.substring(3, 4)),
        (c = i.substring(4, 5)),
        (a += a),
        (l += l),
        (o += o),
        (c += c)),
    {
      red: parseInt(a, 16),
      green: parseInt(l, 16),
      blue: parseInt(o, 16),
      alpha: c ? parseInt(c, 16) / 255 : 1,
    }
  );
}
const dc = { test: Jc("#"), parse: hb, transform: Ti.transform },
  zs = (i) => ({
    test: (a) =>
      typeof a == "string" && a.endsWith(i) && a.split(" ").length === 1,
    parse: parseFloat,
    transform: (a) => `${a}${i}`,
  }),
  Fn = zs("deg"),
  en = zs("%"),
  I = zs("px"),
  db = zs("vh"),
  mb = zs("vw"),
  zp = {
    ...en,
    parse: (i) => en.parse(i) / 100,
    transform: (i) => en.transform(i * 100),
  },
  fa = {
    test: Jc("hsl", "hue"),
    parse: bg("hue", "saturation", "lightness"),
    transform: ({ hue: i, saturation: a, lightness: l, alpha: o = 1 }) =>
      "hsla(" +
      Math.round(i) +
      ", " +
      en.transform(ys(a)) +
      ", " +
      en.transform(ys(l)) +
      ", " +
      ys(Ts.transform(o)) +
      ")",
  },
  $t = {
    test: (i) => Ti.test(i) || dc.test(i) || fa.test(i),
    parse: (i) =>
      Ti.test(i) ? Ti.parse(i) : fa.test(i) ? fa.parse(i) : dc.parse(i),
    transform: (i) =>
      typeof i == "string"
        ? i
        : i.hasOwnProperty("red")
          ? Ti.transform(i)
          : fa.transform(i),
    getAnimatableNone: (i) => {
      const a = $t.parse(i);
      return ((a.alpha = 0), $t.transform(a));
    },
  },
  pb =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function gb(i) {
  var a, l;
  return (
    isNaN(i) &&
    typeof i == "string" &&
    (((a = i.match(Zc)) == null ? void 0 : a.length) || 0) +
      (((l = i.match(pb)) == null ? void 0 : l.length) || 0) >
      0
  );
}
const Sg = "number",
  Tg = "color",
  yb = "var",
  vb = "var(",
  Cp = "${}",
  xb =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ga(i) {
  const a = i.toString(),
    l = [],
    o = { color: [], number: [], var: [] },
    c = [];
  let h = 0;
  const m = a
    .replace(
      xb,
      (y) => (
        $t.test(y)
          ? (o.color.push(h), c.push(Tg), l.push($t.parse(y)))
          : y.startsWith(vb)
            ? (o.var.push(h), c.push(yb), l.push(y))
            : (o.number.push(h), c.push(Sg), l.push(parseFloat(y))),
        ++h,
        Cp
      ),
    )
    .split(Cp);
  return { values: l, split: m, indexes: o, types: c };
}
function bb(i) {
  return ga(i).values;
}
function wg({ split: i, types: a }) {
  const l = i.length;
  return (o) => {
    let c = "";
    for (let h = 0; h < l; h++)
      if (((c += i[h]), o[h] !== void 0)) {
        const f = a[h];
        f === Sg
          ? (c += ys(o[h]))
          : f === Tg
            ? (c += $t.transform(o[h]))
            : (c += o[h]);
      }
    return c;
  };
}
function Sb(i) {
  return wg(ga(i));
}
const Tb = (i) =>
    typeof i == "number" ? 0 : $t.test(i) ? $t.getAnimatableNone(i) : i,
  wb = (i, a) =>
    typeof i == "number"
      ? a != null && a.trim().endsWith("/")
        ? i
        : 0
      : Tb(i);
function Ab(i) {
  const a = ga(i);
  return wg(a)(a.values.map((o, c) => wb(o, a.split[c])));
}
const Je = {
  test: gb,
  parse: bb,
  createTransformer: Sb,
  getAnimatableNone: Ab,
};
function $u(i, a, l) {
  return (
    l < 0 && (l += 1),
    l > 1 && (l -= 1),
    l < 1 / 6
      ? i + (a - i) * 6 * l
      : l < 1 / 2
        ? a
        : l < 2 / 3
          ? i + (a - i) * (2 / 3 - l) * 6
          : i
  );
}
function Eb({ hue: i, saturation: a, lightness: l, alpha: o }) {
  ((i /= 360), (a /= 100), (l /= 100));
  let c = 0,
    h = 0,
    f = 0;
  if (!a) c = h = f = l;
  else {
    const m = l < 0.5 ? l * (1 + a) : l + a - l * a,
      y = 2 * l - m;
    ((c = $u(y, m, i + 1 / 3)), (h = $u(y, m, i)), (f = $u(y, m, i - 1 / 3)));
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(h * 255),
    blue: Math.round(f * 255),
    alpha: o,
  };
}
function co(i, a) {
  return (l) => (l > 0 ? a : i);
}
const Rt = (i, a, l) => i + (a - i) * l,
  Iu = (i, a, l) => {
    const o = i * i,
      c = l * (a * a - o) + o;
    return c < 0 ? 0 : Math.sqrt(c);
  },
  Mb = [dc, Ti, fa],
  Nb = (i) => Mb.find((a) => a.test(i));
function Op(i) {
  const a = Nb(i);
  if (!a) return !1;
  let l = a.parse(i);
  return (a === fa && (l = Eb(l)), l);
}
const Rp = (i, a) => {
    const l = Op(i),
      o = Op(a);
    if (!l || !o) return co(i, a);
    const c = { ...l };
    return (h) => (
      (c.red = Iu(l.red, o.red, h)),
      (c.green = Iu(l.green, o.green, h)),
      (c.blue = Iu(l.blue, o.blue, h)),
      (c.alpha = Rt(l.alpha, o.alpha, h)),
      Ti.transform(c)
    );
  },
  mc = new Set(["none", "hidden"]);
function jb(i, a) {
  return mc.has(i) ? (l) => (l <= 0 ? i : a) : (l) => (l >= 1 ? a : i);
}
function Db(i, a) {
  return (l) => Rt(i, a, l);
}
function Fc(i) {
  return typeof i == "number"
    ? Db
    : typeof i == "string"
      ? Kc(i)
        ? co
        : $t.test(i)
          ? Rp
          : Ob
      : Array.isArray(i)
        ? Ag
        : typeof i == "object"
          ? $t.test(i)
            ? Rp
            : zb
          : co;
}
function Ag(i, a) {
  const l = [...i],
    o = l.length,
    c = i.map((h, f) => Fc(h)(h, a[f]));
  return (h) => {
    for (let f = 0; f < o; f++) l[f] = c[f](h);
    return l;
  };
}
function zb(i, a) {
  const l = { ...i, ...a },
    o = {};
  for (const c in l)
    i[c] !== void 0 && a[c] !== void 0 && (o[c] = Fc(i[c])(i[c], a[c]));
  return (c) => {
    for (const h in o) l[h] = o[h](c);
    return l;
  };
}
function Cb(i, a) {
  const l = [],
    o = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < a.values.length; c++) {
    const h = a.types[c],
      f = i.indexes[h][o[h]],
      m = i.values[f] ?? 0;
    ((l[c] = m), o[h]++);
  }
  return l;
}
const Ob = (i, a) => {
  const l = Je.createTransformer(a),
    o = ga(i),
    c = ga(a);
  return o.indexes.var.length === c.indexes.var.length &&
    o.indexes.color.length === c.indexes.color.length &&
    o.indexes.number.length >= c.indexes.number.length
    ? (mc.has(i) && !c.values.length) || (mc.has(a) && !o.values.length)
      ? jb(i, a)
      : js(Ag(Cb(o, c), c.values), l)
    : co(i, a);
};
function Eg(i, a, l) {
  return typeof i == "number" && typeof a == "number" && typeof l == "number"
    ? Rt(i, a, l)
    : Fc(i)(i, a);
}
const Rb = (i) => {
    const a = ({ timestamp: l }) => i(l);
    return {
      start: (l = !0) => zt.update(a, l),
      stop: () => Tn(a),
      now: () => (re.isProcessing ? re.timestamp : fe.now()),
    };
  },
  Mg = (i, a, l = 10) => {
    let o = "";
    const c = Math.max(Math.round(a / l), 2);
    for (let h = 0; h < c; h++)
      o += Math.round(i(h / (c - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${o.substring(0, o.length - 2)})`;
  },
  fo = 2e4;
function Wc(i) {
  let a = 0;
  const l = 50;
  let o = i.next(a);
  for (; !o.done && a < fo; ) ((a += l), (o = i.next(a)));
  return a >= fo ? 1 / 0 : a;
}
function Ng(i, a = 100, l) {
  const o = l({ ...i, keyframes: [0, a] }),
    c = Math.min(Wc(o), fo);
  return {
    type: "keyframes",
    ease: (h) => o.next(c * h).value / a,
    duration: qe(c),
  };
}
const qt = {
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  duration: 800,
  bounce: 0.3,
  visualDuration: 0.3,
  restSpeed: { granular: 0.01, default: 2 },
  restDelta: { granular: 0.005, default: 0.5 },
  minDuration: 0.01,
  maxDuration: 10,
  minDamping: 0.05,
  maxDamping: 1,
};
function pc(i, a) {
  return i * Math.sqrt(1 - a * a);
}
const Vb = 12;
function _b(i, a, l) {
  let o = l;
  for (let c = 1; c < Vb; c++) o = o - i(o) / a(o);
  return o;
}
const tc = 0.001;
function Lb({
  duration: i = qt.duration,
  bounce: a = qt.bounce,
  velocity: l = qt.velocity,
  mass: o = qt.mass,
}) {
  let c,
    h,
    f = 1 - a;
  ((f = nn(qt.minDamping, qt.maxDamping, f)),
    (i = nn(qt.minDuration, qt.maxDuration, qe(i))),
    f < 1
      ? ((c = (g) => {
          const x = g * f,
            b = x * i,
            S = x - l,
            M = pc(g, f),
            w = Math.exp(-b);
          return tc - (S / M) * w;
        }),
        (h = (g) => {
          const b = g * f * i,
            S = b * l + l,
            M = Math.pow(f, 2) * Math.pow(g, 2) * i,
            w = Math.exp(-b),
            C = pc(Math.pow(g, 2), f);
          return ((-c(g) + tc > 0 ? -1 : 1) * ((S - M) * w)) / C;
        }))
      : ((c = (g) => {
          const x = Math.exp(-g * i),
            b = (g - l) * i + 1;
          return -tc + x * b;
        }),
        (h = (g) => {
          const x = Math.exp(-g * i),
            b = (l - g) * (i * i);
          return x * b;
        })));
  const m = 5 / i,
    y = _b(c, h, m);
  if (((i = be(i)), isNaN(y)))
    return { stiffness: qt.stiffness, damping: qt.damping, duration: i };
  {
    const g = Math.pow(y, 2) * o;
    return { stiffness: g, damping: f * 2 * Math.sqrt(o * g), duration: i };
  }
}
const Bb = ["duration", "bounce"],
  kb = ["stiffness", "damping", "mass"];
function Vp(i, a) {
  return a.some((l) => i[l] !== void 0);
}
function Ub(i) {
  let a = {
    velocity: qt.velocity,
    stiffness: qt.stiffness,
    damping: qt.damping,
    mass: qt.mass,
    isResolvedFromDuration: !1,
    ...i,
  };
  if (!Vp(i, kb) && Vp(i, Bb))
    if (((a.velocity = 0), i.visualDuration)) {
      const l = i.visualDuration,
        o = (2 * Math.PI) / (l * 1.2),
        c = o * o,
        h = 2 * nn(0.05, 1, 1 - (i.bounce || 0)) * Math.sqrt(c);
      a = { ...a, mass: qt.mass, stiffness: c, damping: h };
    } else {
      const l = Lb({ ...i, velocity: 0 });
      ((a = { ...a, ...l, mass: qt.mass }), (a.isResolvedFromDuration = !0));
    }
  return a;
}
function ws(i = qt.visualDuration, a = qt.bounce) {
  const l =
    typeof i != "object"
      ? { visualDuration: i, keyframes: [0, 1], bounce: a }
      : i;
  let { restSpeed: o, restDelta: c } = l;
  const h = l.keyframes[0],
    f = l.keyframes[l.keyframes.length - 1],
    m = { done: !1, value: h },
    {
      stiffness: y,
      damping: g,
      mass: x,
      duration: b,
      velocity: S,
      isResolvedFromDuration: M,
    } = Ub({ ...l, velocity: -qe(l.velocity || 0) }),
    w = S || 0,
    C = g / (2 * Math.sqrt(y * x)),
    V = f - h,
    _ = qe(Math.sqrt(y / x)),
    q = Math.abs(V) < 5;
  (o || (o = q ? qt.restSpeed.granular : qt.restSpeed.default),
    c || (c = q ? qt.restDelta.granular : qt.restDelta.default));
  let H, Y, Q, nt, J, F;
  if (C < 1)
    ((Q = pc(_, C)),
      (nt = (w + C * _ * V) / Q),
      (H = (tt) => {
        const ot = Math.exp(-C * _ * tt);
        return f - ot * (nt * Math.sin(Q * tt) + V * Math.cos(Q * tt));
      }),
      (J = C * _ * nt + V * Q),
      (F = C * _ * V - nt * Q),
      (Y = (tt) =>
        Math.exp(-C * _ * tt) * (J * Math.sin(Q * tt) + F * Math.cos(Q * tt))));
  else if (C === 1) {
    H = (ot) => f - Math.exp(-_ * ot) * (V + (w + _ * V) * ot);
    const tt = w + _ * V;
    Y = (ot) => Math.exp(-_ * ot) * (_ * tt * ot - w);
  } else {
    const tt = _ * Math.sqrt(C * C - 1);
    H = (Yt) => {
      const kt = Math.exp(-C * _ * Yt),
        R = Math.min(tt * Yt, 300);
      return (
        f - (kt * ((w + C * _ * V) * Math.sinh(R) + tt * V * Math.cosh(R))) / tt
      );
    };
    const ot = (w + C * _ * V) / tt,
      yt = C * _ * ot - V * tt,
      Bt = C * _ * V - ot * tt;
    Y = (Yt) => {
      const kt = Math.exp(-C * _ * Yt),
        R = Math.min(tt * Yt, 300);
      return kt * (yt * Math.sinh(R) + Bt * Math.cosh(R));
    };
  }
  const W = {
    calculatedDuration: (M && b) || null,
    velocity: (tt) => be(Y(tt)),
    next: (tt) => {
      if (!M && C < 1) {
        const yt = Math.exp(-C * _ * tt),
          Bt = Math.sin(Q * tt),
          Yt = Math.cos(Q * tt),
          kt = f - yt * (nt * Bt + V * Yt),
          R = be(yt * (J * Bt + F * Yt));
        return (
          (m.done = Math.abs(R) <= o && Math.abs(f - kt) <= c),
          (m.value = m.done ? f : kt),
          m
        );
      }
      const ot = H(tt);
      if (M) m.done = tt >= b;
      else {
        const yt = be(Y(tt));
        m.done = Math.abs(yt) <= o && Math.abs(f - ot) <= c;
      }
      return ((m.value = m.done ? f : ot), m);
    },
    toString: () => {
      const tt = Math.min(Wc(W), fo),
        ot = Mg((yt) => W.next(tt * yt).value, tt, 30);
      return tt + "ms " + ot;
    },
    toTransition: () => {},
  };
  return W;
}
ws.applyToOptions = (i) => {
  const a = Ng(i, 100, ws);
  return (
    (i.ease = a.ease),
    (i.duration = be(a.duration)),
    (i.type = "keyframes"),
    i
  );
};
const Hb = 5;
function jg(i, a, l) {
  const o = Math.max(a - Hb, 0);
  return ag(l - i(o), a - o);
}
function gc({
  keyframes: i,
  velocity: a = 0,
  power: l = 0.8,
  timeConstant: o = 325,
  bounceDamping: c = 10,
  bounceStiffness: h = 500,
  modifyTarget: f,
  min: m,
  max: y,
  restDelta: g = 0.5,
  restSpeed: x,
}) {
  const b = i[0],
    S = { done: !1, value: b },
    M = (F) => (m !== void 0 && F < m) || (y !== void 0 && F > y),
    w = (F) =>
      m === void 0
        ? y
        : y === void 0 || Math.abs(m - F) < Math.abs(y - F)
          ? m
          : y;
  let C = l * a;
  const V = b + C,
    _ = f === void 0 ? V : f(V);
  _ !== V && (C = _ - b);
  const q = (F) => -C * Math.exp(-F / o),
    H = (F) => _ + q(F),
    Y = (F) => {
      const W = q(F),
        tt = H(F);
      ((S.done = Math.abs(W) <= g), (S.value = S.done ? _ : tt));
    };
  let Q, nt;
  const J = (F) => {
    M(S.value) &&
      ((Q = F),
      (nt = ws({
        keyframes: [S.value, w(S.value)],
        velocity: jg(H, F, S.value),
        damping: c,
        stiffness: h,
        restDelta: g,
        restSpeed: x,
      })));
  };
  return (
    J(0),
    {
      calculatedDuration: null,
      next: (F) => {
        let W = !1;
        return (
          !nt && Q === void 0 && ((W = !0), Y(F), J(F)),
          Q !== void 0 && F >= Q ? nt.next(F - Q) : (!W && Y(F), S)
        );
      },
    }
  );
}
function qb(i, a, l) {
  const o = [],
    c = l || $n.mix || Eg,
    h = i.length - 1;
  for (let f = 0; f < h; f++) {
    let m = c(i[f], i[f + 1]);
    if (a) {
      const y = Array.isArray(a) ? a[f] || Ye : a;
      m = js(y, m);
    }
    o.push(m);
  }
  return o;
}
function Dg(i, a, { clamp: l = !0, ease: o, mixer: c } = {}) {
  const h = i.length;
  if ((Yc(h === a.length), h === 1)) return () => a[0];
  if (h === 2 && a[0] === a[1]) return () => a[1];
  const f = i[0] === i[1];
  i[0] > i[h - 1] && ((i = [...i].reverse()), (a = [...a].reverse()));
  const m = qb(a, o, c),
    y = m.length,
    g = (x) => {
      if (f && x < i[0]) return a[0];
      let b = 0;
      if (y > 1) for (; b < i.length - 2 && !(x < i[b + 1]); b++);
      const S = pa(i[b], i[b + 1], x);
      return m[b](S);
    };
  return l ? (x) => g(nn(i[0], i[h - 1], x)) : g;
}
function zg(i, a) {
  const l = i[i.length - 1];
  for (let o = 1; o <= a; o++) {
    const c = pa(0, a, o);
    i.push(Rt(l, 1, c));
  }
}
function Cg(i) {
  const a = [0];
  return (zg(a, i.length - 1), a);
}
function Yb(i, a) {
  return i.map((l) => l * a);
}
function Gb(i, a) {
  return i.map(() => a || dg).splice(0, i.length - 1);
}
function vs({
  duration: i = 300,
  keyframes: a,
  times: l,
  ease: o = "easeInOut",
}) {
  const c = mg(o) ? o.map(jp) : jp(o),
    h = { done: !1, value: a[0] },
    f = Yb(l && l.length === a.length ? l : Cg(a), i),
    m = Dg(f, a, { ease: Array.isArray(c) ? c : Gb(a, c) });
  return {
    calculatedDuration: i,
    next: (y) => ((h.value = m(y)), (h.done = y >= i), h),
  };
}
const Xb = (i) => i !== null;
function xo(i, { repeat: a, repeatType: l = "loop" }, o, c = 1) {
  const h = i.filter(Xb),
    m = c < 0 || (a && l !== "loop" && a % 2 === 1) ? 0 : h.length - 1;
  return !m || o === void 0 ? h[m] : o;
}
const Qb = { decay: gc, inertia: gc, tween: vs, keyframes: vs, spring: ws };
function Og(i) {
  typeof i.type == "string" && (i.type = Qb[i.type]);
}
class Pc {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((a) => {
      this.resolve = a;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(a, l) {
    return this.finished.then(a, l);
  }
}
const Kb = (i) => i / 100;
class ho extends Pc {
  constructor(a) {
    (super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.delayState = { done: !1, value: void 0 }),
      (this.stop = () => {
        var o, c;
        const { motionValue: l } = this.options;
        (l && l.updatedAt !== fe.now() && this.tick(fe.now()),
          (this.isStopped = !0),
          this.state !== "idle" &&
            (this.teardown(),
            (c = (o = this.options).onStop) == null || c.call(o)));
      }),
      (this.options = a),
      this.initAnimation(),
      this.play(),
      a.autoplay === !1 && this.pause());
  }
  initAnimation() {
    const { options: a } = this;
    Og(a);
    const {
      type: l = vs,
      repeat: o = 0,
      repeatDelay: c = 0,
      repeatType: h,
      velocity: f = 0,
    } = a;
    let { keyframes: m } = a;
    const y = l || vs;
    y !== vs &&
      typeof m[0] != "number" &&
      ((this.mixKeyframes = js(Kb, Eg(m[0], m[1]))), (m = [0, 100]));
    const g = y({ ...a, keyframes: m });
    (h === "mirror" &&
      (this.mirroredGenerator = y({
        ...a,
        keyframes: [...m].reverse(),
        velocity: -f,
      })),
      g.calculatedDuration === null && (g.calculatedDuration = Wc(g)));
    const { calculatedDuration: x } = g;
    ((this.calculatedDuration = x),
      (this.resolvedDuration = x + c),
      (this.totalDuration = this.resolvedDuration * (o + 1) - c),
      (this.generator = g));
  }
  updateTime(a) {
    const l = Math.round(a - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = l);
  }
  tick(a, l = !1) {
    const {
      generator: o,
      totalDuration: c,
      mixKeyframes: h,
      mirroredGenerator: f,
      resolvedDuration: m,
      calculatedDuration: y,
    } = this;
    if (this.startTime === null) return o.next(0);
    const {
      delay: g = 0,
      keyframes: x,
      repeat: b,
      repeatType: S,
      repeatDelay: M,
      type: w,
      onUpdate: C,
      finalKeyframe: V,
    } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, a))
      : this.speed < 0 &&
        (this.startTime = Math.min(a - c / this.speed, this.startTime)),
      l ? (this.currentTime = a) : this.updateTime(a));
    const _ = this.currentTime - g * (this.playbackSpeed >= 0 ? 1 : -1),
      q = this.playbackSpeed >= 0 ? _ < 0 : _ > c;
    ((this.currentTime = Math.max(_, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = c));
    let H = this.currentTime,
      Y = o;
    if (b) {
      const F = Math.min(this.currentTime, c) / m;
      let W = Math.floor(F),
        tt = F % 1;
      (!tt && F >= 1 && (tt = 1),
        tt === 1 && W--,
        (W = Math.min(W, b + 1)),
        !!(W % 2) &&
          (S === "reverse"
            ? ((tt = 1 - tt), M && (tt -= M / m))
            : S === "mirror" && (Y = f)),
        (H = nn(0, 1, tt) * m));
    }
    let Q;
    (q
      ? ((this.delayState.value = x[0]), (Q = this.delayState))
      : (Q = Y.next(H)),
      h && !q && (Q.value = h(Q.value)));
    let { done: nt } = Q;
    !q &&
      y !== null &&
      (nt =
        this.playbackSpeed >= 0
          ? this.currentTime >= c
          : this.currentTime <= 0);
    const J =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && nt));
    return (
      J && w !== gc && (Q.value = xo(x, this.options, V, this.speed)),
      C && C(Q.value),
      J && this.finish(),
      Q
    );
  }
  then(a, l) {
    return this.finished.then(a, l);
  }
  get duration() {
    return qe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + qe(a);
  }
  get time() {
    return qe(this.currentTime);
  }
  set time(a) {
    ((a = be(a)),
      (this.currentTime = a),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = a)
        : this.driver &&
          (this.startTime = this.driver.now() - a / this.playbackSpeed),
      this.driver
        ? this.driver.start(!1)
        : ((this.startTime = 0),
          (this.state = "paused"),
          (this.holdTime = a),
          this.tick(a)));
  }
  getGeneratorVelocity() {
    const a = this.currentTime;
    if (a <= 0) return this.options.velocity || 0;
    if (this.generator.velocity) return this.generator.velocity(a);
    const l = this.generator.next(a).value;
    return jg((o) => this.generator.next(o).value, a, l);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(a) {
    const l = this.playbackSpeed !== a;
    (l && this.driver && this.updateTime(fe.now()),
      (this.playbackSpeed = a),
      l && this.driver && (this.time = qe(this.currentTime)));
  }
  play() {
    var c, h;
    if (this.isStopped) return;
    const { driver: a = Rb, startTime: l } = this.options;
    (this.driver || (this.driver = a((f) => this.tick(f))),
      (h = (c = this.options).onPlay) == null || h.call(c));
    const o = this.driver.now();
    (this.state === "finished"
      ? (this.updateFinished(), (this.startTime = o))
      : this.holdTime !== null
        ? (this.startTime = o - this.holdTime)
        : this.startTime || (this.startTime = l ?? o),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start());
  }
  pause() {
    ((this.state = "paused"),
      this.updateTime(fe.now()),
      (this.holdTime = this.currentTime));
  }
  complete() {
    (this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null));
  }
  finish() {
    var a, l;
    (this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      (l = (a = this.options).onComplete) == null || l.call(a));
  }
  cancel() {
    var a, l;
    ((this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      (l = (a = this.options).onCancel) == null || l.call(a));
  }
  teardown() {
    ((this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null));
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(a) {
    return ((this.startTime = 0), this.tick(a, !0));
  }
  attachTimeline(a) {
    var l;
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      (l = this.driver) == null || l.stop(),
      a.observe(this)
    );
  }
}
function Zb(i) {
  for (let a = 1; a < i.length; a++) i[a] ?? (i[a] = i[a - 1]);
}
const wi = (i) => (i * 180) / Math.PI,
  yc = (i) => {
    const a = wi(Math.atan2(i[1], i[0]));
    return vc(a);
  },
  Jb = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (i) => (Math.abs(i[0]) + Math.abs(i[3])) / 2,
    rotate: yc,
    rotateZ: yc,
    skewX: (i) => wi(Math.atan(i[1])),
    skewY: (i) => wi(Math.atan(i[2])),
    skew: (i) => (Math.abs(i[1]) + Math.abs(i[2])) / 2,
  },
  vc = (i) => ((i = i % 360), i < 0 && (i += 360), i),
  _p = yc,
  Lp = (i) => Math.sqrt(i[0] * i[0] + i[1] * i[1]),
  Bp = (i) => Math.sqrt(i[4] * i[4] + i[5] * i[5]),
  Fb = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: Lp,
    scaleY: Bp,
    scale: (i) => (Lp(i) + Bp(i)) / 2,
    rotateX: (i) => vc(wi(Math.atan2(i[6], i[5]))),
    rotateY: (i) => vc(wi(Math.atan2(-i[2], i[0]))),
    rotateZ: _p,
    rotate: _p,
    skewX: (i) => wi(Math.atan(i[4])),
    skewY: (i) => wi(Math.atan(i[1])),
    skew: (i) => (Math.abs(i[1]) + Math.abs(i[4])) / 2,
  };
function xc(i) {
  return i.includes("scale") ? 1 : 0;
}
function bc(i, a) {
  if (!i || i === "none") return xc(a);
  const l = i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, c;
  if (l) ((o = Fb), (c = l));
  else {
    const m = i.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((o = Jb), (c = m));
  }
  if (!c) return xc(a);
  const h = o[a],
    f = c[1].split(",").map(Pb);
  return typeof h == "function" ? h(f) : f[h];
}
const Wb = (i, a) => {
  const { transform: l = "none" } = getComputedStyle(i);
  return bc(l, a);
};
function Pb(i) {
  return parseFloat(i.trim());
}
const va = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  xa = new Set(va),
  kp = (i) => i === ya || i === I,
  $b = new Set(["x", "y", "z"]),
  Ib = va.filter((i) => !$b.has(i));
function t2(i) {
  const a = [];
  return (
    Ib.forEach((l) => {
      const o = i.getValue(l);
      o !== void 0 &&
        (a.push([l, o.get()]), o.set(l.startsWith("scale") ? 1 : 0));
    }),
    a
  );
}
const Pn = {
  width: (
    { x: i },
    { paddingLeft: a = "0", paddingRight: l = "0", boxSizing: o },
  ) => {
    const c = i.max - i.min;
    return o === "border-box" ? c : c - parseFloat(a) - parseFloat(l);
  },
  height: (
    { y: i },
    { paddingTop: a = "0", paddingBottom: l = "0", boxSizing: o },
  ) => {
    const c = i.max - i.min;
    return o === "border-box" ? c : c - parseFloat(a) - parseFloat(l);
  },
  top: (i, { top: a }) => parseFloat(a),
  left: (i, { left: a }) => parseFloat(a),
  bottom: ({ y: i }, { top: a }) => parseFloat(a) + (i.max - i.min),
  right: ({ x: i }, { left: a }) => parseFloat(a) + (i.max - i.min),
  x: (i, { transform: a }) => bc(a, "x"),
  y: (i, { transform: a }) => bc(a, "y"),
};
Pn.translateX = Pn.x;
Pn.translateY = Pn.y;
const Ai = new Set();
let Sc = !1,
  Tc = !1,
  wc = !1;
function Rg() {
  if (Tc) {
    const i = Array.from(Ai).filter((o) => o.needsMeasurement),
      a = new Set(i.map((o) => o.element)),
      l = new Map();
    (a.forEach((o) => {
      const c = t2(o);
      c.length && (l.set(o, c), o.render());
    }),
      i.forEach((o) => o.measureInitialState()),
      a.forEach((o) => {
        o.render();
        const c = l.get(o);
        c &&
          c.forEach(([h, f]) => {
            var m;
            (m = o.getValue(h)) == null || m.set(f);
          });
      }),
      i.forEach((o) => o.measureEndState()),
      i.forEach((o) => {
        o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
      }));
  }
  ((Tc = !1), (Sc = !1), Ai.forEach((i) => i.complete(wc)), Ai.clear());
}
function Vg() {
  Ai.forEach((i) => {
    (i.readKeyframes(), i.needsMeasurement && (Tc = !0));
  });
}
function e2() {
  ((wc = !0), Vg(), Rg(), (wc = !1));
}
class $c {
  constructor(a, l, o, c, h, f = !1) {
    ((this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...a]),
      (this.onComplete = l),
      (this.name = o),
      (this.motionValue = c),
      (this.element = h),
      (this.isAsync = f));
  }
  scheduleResolve() {
    ((this.state = "scheduled"),
      this.isAsync
        ? (Ai.add(this),
          Sc || ((Sc = !0), zt.read(Vg), zt.resolveKeyframes(Rg)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: a,
      name: l,
      element: o,
      motionValue: c,
    } = this;
    if (a[0] === null) {
      const h = c == null ? void 0 : c.get(),
        f = a[a.length - 1];
      if (h !== void 0) a[0] = h;
      else if (o && l) {
        const m = o.readValue(l, f);
        m != null && (a[0] = m);
      }
      (a[0] === void 0 && (a[0] = f), c && h === void 0 && c.set(a[0]));
    }
    Zb(a);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(a = !1) {
    ((this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, a),
      Ai.delete(this));
  }
  cancel() {
    this.state === "scheduled" && (Ai.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const n2 = (i) => i.startsWith("--");
function _g(i, a, l) {
  n2(a) ? i.style.setProperty(a, l) : (i.style[a] = l);
}
const i2 = {};
function Lg(i, a) {
  const l = ig(i);
  return () => i2[a] ?? l();
}
const a2 = Lg(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  Bg = Lg(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  gs = ([i, a, l, o]) => `cubic-bezier(${i}, ${a}, ${l}, ${o})`,
  Up = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: gs([0, 0.65, 0.55, 1]),
    circOut: gs([0.55, 0, 1, 0.45]),
    backIn: gs([0.31, 0.01, 0.66, -0.59]),
    backOut: gs([0.33, 1.53, 0.69, 0.99]),
  };
function kg(i, a) {
  if (i)
    return typeof i == "function"
      ? Bg()
        ? Mg(i, a)
        : "ease-out"
      : gg(i)
        ? gs(i)
        : Array.isArray(i)
          ? i.map((l) => kg(l, a) || Up.easeOut)
          : Up[i];
}
function s2(
  i,
  a,
  l,
  {
    delay: o = 0,
    duration: c = 300,
    repeat: h = 0,
    repeatType: f = "loop",
    ease: m = "easeOut",
    times: y,
  } = {},
  g = void 0,
) {
  const x = { [a]: l };
  y && (x.offset = y);
  const b = kg(m, c);
  Array.isArray(b) && (x.easing = b);
  const S = {
    delay: o,
    duration: c,
    easing: Array.isArray(b) ? "linear" : b,
    fill: "both",
    iterations: h + 1,
    direction: f === "reverse" ? "alternate" : "normal",
  };
  return (g && (S.pseudoElement = g), i.animate(x, S));
}
function Ic(i) {
  return typeof i == "function" && "applyToOptions" in i;
}
function l2({ type: i, ...a }) {
  return Ic(i) && Bg()
    ? i.applyToOptions(a)
    : (a.duration ?? (a.duration = 300), a.ease ?? (a.ease = "easeOut"), a);
}
class Ug extends Pc {
  constructor(a) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !a)
    )
      return;
    const {
      element: l,
      name: o,
      keyframes: c,
      pseudoElement: h,
      allowFlatten: f = !1,
      finalKeyframe: m,
      onComplete: y,
    } = a;
    ((this.isPseudoElement = !!h),
      (this.allowFlatten = f),
      (this.options = a),
      Yc(typeof a.type != "string"));
    const g = l2(a);
    ((this.animation = s2(l, o, c, g, h)),
      g.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !h)) {
          const x = xo(c, this.options, m, this.speed);
          (this.updateMotionValue && this.updateMotionValue(x),
            _g(l, o, x),
            this.animation.cancel());
        }
        (y == null || y(), this.notifyFinished());
      }));
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var a, l;
    (l = (a = this.animation).finish) == null || l.call(a);
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: a } = this;
    a === "idle" ||
      a === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    var l, o, c;
    const a = (l = this.options) == null ? void 0 : l.element;
    !this.isPseudoElement &&
      a != null &&
      a.isConnected &&
      ((c = (o = this.animation).commitStyles) == null || c.call(o));
  }
  get duration() {
    var l, o;
    const a =
      ((o =
        (l = this.animation.effect) == null ? void 0 : l.getComputedTiming) ==
      null
        ? void 0
        : o.call(l).duration) || 0;
    return qe(Number(a));
  }
  get iterationDuration() {
    const { delay: a = 0 } = this.options || {};
    return this.duration + qe(a);
  }
  get time() {
    return qe(Number(this.animation.currentTime) || 0);
  }
  set time(a) {
    const l = this.finishedTime !== null;
    ((this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = be(a)),
      l && this.animation.pause());
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(a) {
    (a < 0 && (this.finishedTime = null), (this.animation.playbackRate = a));
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(a) {
    this.manualStartTime = this.animation.startTime = a;
  }
  attachTimeline({ timeline: a, rangeStart: l, rangeEnd: o, observe: c }) {
    var h;
    return (
      this.allowFlatten &&
        ((h = this.animation.effect) == null ||
          h.updateTiming({ easing: "linear" })),
      (this.animation.onfinish = null),
      a && a2()
        ? ((this.animation.timeline = a),
          l && (this.animation.rangeStart = l),
          o && (this.animation.rangeEnd = o),
          Ye)
        : c(this)
    );
  }
}
const Hg = { anticipate: cg, backInOut: ug, circInOut: hg };
function o2(i) {
  return i in Hg;
}
function r2(i) {
  typeof i.ease == "string" && o2(i.ease) && (i.ease = Hg[i.ease]);
}
const ec = 10;
class u2 extends Ug {
  constructor(a) {
    (r2(a),
      Og(a),
      super(a),
      a.startTime !== void 0 &&
        a.autoplay !== !1 &&
        (this.startTime = a.startTime),
      (this.options = a));
  }
  updateMotionValue(a) {
    const {
      motionValue: l,
      onUpdate: o,
      onComplete: c,
      element: h,
      ...f
    } = this.options;
    if (!l) return;
    if (a !== void 0) {
      l.set(a);
      return;
    }
    const m = new ho({ ...f, autoplay: !1 }),
      y = Math.max(ec, fe.now() - this.startTime),
      g = nn(0, ec, y - ec),
      x = m.sample(y).value,
      { name: b } = this.options;
    (h && b && _g(h, b, x),
      l.setWithVelocity(m.sample(Math.max(0, y - g)).value, x, g),
      m.stop());
  }
}
const Hp = (i, a) =>
  a === "zIndex"
    ? !1
    : !!(
        typeof i == "number" ||
        Array.isArray(i) ||
        (typeof i == "string" &&
          (Je.test(i) || i === "0") &&
          !i.startsWith("url("))
      );
function c2(i) {
  const a = i[0];
  if (i.length === 1) return !0;
  for (let l = 0; l < i.length; l++) if (i[l] !== a) return !0;
}
function f2(i, a, l, o) {
  const c = i[0];
  if (c === null) return !1;
  if (a === "display" || a === "visibility") return !0;
  const h = i[i.length - 1],
    f = Hp(c, a),
    m = Hp(h, a);
  return !f || !m ? !1 : c2(i) || ((l === "spring" || Ic(l)) && o);
}
function Ac(i) {
  ((i.duration = 0), (i.type = "keyframes"));
}
const qg = new Set(["opacity", "clipPath", "filter", "transform"]),
  h2 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function d2(i) {
  for (let a = 0; a < i.length; a++)
    if (typeof i[a] == "string" && h2.test(i[a])) return !0;
  return !1;
}
const m2 = new Set([
    "color",
    "backgroundColor",
    "outlineColor",
    "fill",
    "stroke",
    "borderColor",
    "borderTopColor",
    "borderRightColor",
    "borderBottomColor",
    "borderLeftColor",
  ]),
  p2 = ig(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function g2(i) {
  var b;
  const {
    motionValue: a,
    name: l,
    repeatDelay: o,
    repeatType: c,
    damping: h,
    type: f,
    keyframes: m,
  } = i;
  if (
    !(
      ((b = a == null ? void 0 : a.owner) == null
        ? void 0
        : b.current) instanceof HTMLElement
    )
  )
    return !1;
  const { onUpdate: g, transformTemplate: x } = a.owner.getProps();
  return (
    p2() &&
    l &&
    (qg.has(l) || (m2.has(l) && d2(m))) &&
    (l !== "transform" || !x) &&
    !g &&
    !o &&
    c !== "mirror" &&
    h !== 0 &&
    f !== "inertia"
  );
}
const y2 = 40;
class v2 extends Pc {
  constructor({
    autoplay: a = !0,
    delay: l = 0,
    type: o = "keyframes",
    repeat: c = 0,
    repeatDelay: h = 0,
    repeatType: f = "loop",
    keyframes: m,
    name: y,
    motionValue: g,
    element: x,
    ...b
  }) {
    var w;
    (super(),
      (this.stop = () => {
        var C, V;
        (this._animation &&
          (this._animation.stop(),
          (C = this.stopTimeline) == null || C.call(this)),
          (V = this.keyframeResolver) == null || V.cancel());
      }),
      (this.createdAt = fe.now()));
    const S = {
        autoplay: a,
        delay: l,
        type: o,
        repeat: c,
        repeatDelay: h,
        repeatType: f,
        name: y,
        motionValue: g,
        element: x,
        ...b,
      },
      M = (x == null ? void 0 : x.KeyframeResolver) || $c;
    ((this.keyframeResolver = new M(
      m,
      (C, V, _) => this.onKeyframesResolved(C, V, S, !_),
      y,
      g,
      x,
    )),
      (w = this.keyframeResolver) == null || w.scheduleResolve());
  }
  onKeyframesResolved(a, l, o, c) {
    var _, q;
    this.keyframeResolver = void 0;
    const {
      name: h,
      type: f,
      velocity: m,
      delay: y,
      isHandoff: g,
      onUpdate: x,
    } = o;
    this.resolvedAt = fe.now();
    let b = !0;
    f2(a, h, f, m) ||
      ((b = !1),
      ($n.instantAnimations || !y) && (x == null || x(xo(a, o, l))),
      (a[0] = a[a.length - 1]),
      Ac(o),
      (o.repeat = 0));
    const M = {
        startTime: c
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > y2
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: l,
        ...o,
        keyframes: a,
      },
      w = b && !g && g2(M),
      C =
        (q = (_ = M.motionValue) == null ? void 0 : _.owner) == null
          ? void 0
          : q.current;
    let V;
    if (w)
      try {
        V = new u2({ ...M, element: C });
      } catch {
        V = new ho(M);
      }
    else V = new ho(M);
    (V.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(Ye),
      this.pendingTimeline &&
        ((this.stopTimeline = V.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = V));
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(a, l) {
    return this.finished.finally(a).then(() => {});
  }
  get animation() {
    var a;
    return (
      this._animation ||
        ((a = this.keyframeResolver) == null || a.resume(), e2()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(a) {
    this.animation.time = a;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(a) {
    this.animation.speed = a;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(a) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(a))
        : (this.pendingTimeline = a),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var a;
    (this._animation && this.animation.cancel(),
      (a = this.keyframeResolver) == null || a.cancel());
  }
}
class x2 {
  constructor(a) {
    ((this.stop = () => this.runAll("stop")),
      (this.animations = a.filter(Boolean)));
  }
  get finished() {
    return Promise.all(this.animations.map((a) => a.finished));
  }
  getAll(a) {
    return this.animations[0][a];
  }
  setAll(a, l) {
    for (let o = 0; o < this.animations.length; o++) this.animations[o][a] = l;
  }
  attachTimeline(a) {
    const l = this.animations.map((o) => o.attachTimeline(a));
    return () => {
      l.forEach((o, c) => {
        (o && o(), this.animations[c].stop());
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(a) {
    this.setAll("time", a);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(a) {
    this.setAll("speed", a);
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return qp(this.animations, "duration");
  }
  get iterationDuration() {
    return qp(this.animations, "iterationDuration");
  }
  runAll(a) {
    this.animations.forEach((l) => l[a]());
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
function qp(i, a) {
  let l = 0;
  for (let o = 0; o < i.length; o++) {
    const c = i[o][a];
    c !== null && c > l && (l = c);
  }
  return l;
}
class b2 extends x2 {
  then(a, l) {
    return this.finished.finally(a).then(() => {});
  }
}
function Yg(i, a, l, o = 0, c = 1) {
  const h = Array.from(i)
      .sort((g, x) => g.sortNodePosition(x))
      .indexOf(a),
    f = i.size,
    m = (f - 1) * o;
  return typeof l == "function" ? l(h, f) : c === 1 ? h * o : m - h * o;
}
const S2 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function T2(i) {
  const a = S2.exec(i);
  if (!a) return [,];
  const [, l, o, c] = a;
  return [`--${l ?? o}`, c];
}
function Gg(i, a, l = 1) {
  const [o, c] = T2(i);
  if (!o) return;
  const h = window.getComputedStyle(a).getPropertyValue(o);
  if (h) {
    const f = h.trim();
    return tg(f) ? parseFloat(f) : f;
  }
  return Kc(c) ? Gg(c, a, l + 1) : c;
}
const w2 = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  A2 = (i) => ({
    type: "spring",
    stiffness: 550,
    damping: i === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  E2 = { type: "keyframes", duration: 0.8 },
  M2 = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  N2 = (i, { keyframes: a }) =>
    a.length > 2
      ? E2
      : xa.has(i)
        ? i.startsWith("scale")
          ? A2(a[1])
          : w2
        : M2;
function Xg(i, a) {
  if (i != null && i.inherit && a) {
    const { inherit: l, ...o } = i;
    return { ...a, ...o };
  }
  return i;
}
function tf(i, a) {
  const l =
    (i == null ? void 0 : i[a]) ?? (i == null ? void 0 : i.default) ?? i;
  return l !== i ? Xg(l, i) : l;
}
const j2 = new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
]);
function D2(i) {
  for (const a in i) if (!j2.has(a)) return !0;
  return !1;
}
const ef =
  (i, a, l, o = {}, c, h) =>
  (f) => {
    const m = tf(o, i) || {},
      y = m.delay || o.delay || 0;
    let { elapsed: g = 0 } = o;
    g = g - be(y);
    const x = {
      keyframes: Array.isArray(l) ? l : [null, l],
      ease: "easeOut",
      velocity: a.getVelocity(),
      ...m,
      delay: -g,
      onUpdate: (S) => {
        (a.set(S), m.onUpdate && m.onUpdate(S));
      },
      onComplete: () => {
        (f(), m.onComplete && m.onComplete());
      },
      name: i,
      motionValue: a,
      element: h ? void 0 : c,
    };
    (D2(m) || Object.assign(x, N2(i, x)),
      x.duration && (x.duration = be(x.duration)),
      x.repeatDelay && (x.repeatDelay = be(x.repeatDelay)),
      x.from !== void 0 && (x.keyframes[0] = x.from));
    let b = !1;
    if (
      ((x.type === !1 || (x.duration === 0 && !x.repeatDelay)) &&
        (Ac(x), x.delay === 0 && (b = !0)),
      ($n.instantAnimations ||
        $n.skipAnimations ||
        (c != null && c.shouldSkipAnimations)) &&
        ((b = !0), Ac(x), (x.delay = 0)),
      (x.allowFlatten = !m.type && !m.ease),
      b && !h && a.get() !== void 0)
    ) {
      const S = xo(x.keyframes, m);
      if (S !== void 0) {
        zt.update(() => {
          (x.onUpdate(S), x.onComplete());
        });
        return;
      }
    }
    return m.isSync ? new ho(x) : new v2(x);
  };
function Yp(i) {
  const a = [{}, {}];
  return (
    i == null ||
      i.values.forEach((l, o) => {
        ((a[0][o] = l.get()), (a[1][o] = l.getVelocity()));
      }),
    a
  );
}
function nf(i, a, l, o) {
  if (typeof a == "function") {
    const [c, h] = Yp(o);
    a = a(l !== void 0 ? l : i.custom, c, h);
  }
  if (
    (typeof a == "string" && (a = i.variants && i.variants[a]),
    typeof a == "function")
  ) {
    const [c, h] = Yp(o);
    a = a(l !== void 0 ? l : i.custom, c, h);
  }
  return a;
}
function Ei(i, a, l) {
  const o = i.getProps();
  return nf(o, a, l !== void 0 ? l : o.custom, i);
}
const Qg = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...va,
  ]),
  Gp = 30,
  z2 = (i) => !isNaN(parseFloat(i)),
  xs = { current: void 0 };
class C2 {
  constructor(a, l = {}) {
    ((this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (o) => {
        var h;
        const c = fe.now();
        if (
          (this.updatedAt !== c && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(o),
          this.current !== this.prev &&
            ((h = this.events.change) == null || h.notify(this.current),
            this.dependents))
        )
          for (const f of this.dependents) f.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(a),
      (this.owner = l.owner));
  }
  setCurrent(a) {
    ((this.current = a),
      (this.updatedAt = fe.now()),
      this.canTrackVelocity === null &&
        a !== void 0 &&
        (this.canTrackVelocity = z2(this.current)));
  }
  setPrevFrameValue(a = this.current) {
    ((this.prevFrameValue = a), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(a) {
    return this.on("change", a);
  }
  on(a, l) {
    this.events[a] || (this.events[a] = new Gc());
    const o = this.events[a].add(l);
    return a === "change"
      ? () => {
          (o(),
            zt.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : o;
  }
  clearListeners() {
    for (const a in this.events) this.events[a].clear();
  }
  attach(a, l) {
    ((this.passiveEffect = a), (this.stopPassiveEffect = l));
  }
  set(a) {
    this.passiveEffect
      ? this.passiveEffect(a, this.updateAndNotify)
      : this.updateAndNotify(a);
  }
  setWithVelocity(a, l, o) {
    (this.set(l),
      (this.prev = void 0),
      (this.prevFrameValue = a),
      (this.prevUpdatedAt = this.updatedAt - o));
  }
  jump(a, l = !0) {
    (this.updateAndNotify(a),
      (this.prev = a),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      l && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  dirty() {
    var a;
    (a = this.events.change) == null || a.notify(this.current);
  }
  addDependent(a) {
    (this.dependents || (this.dependents = new Set()), this.dependents.add(a));
  }
  removeDependent(a) {
    this.dependents && this.dependents.delete(a);
  }
  get() {
    return (xs.current && xs.current.push(this), this.current);
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const a = fe.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      a - this.updatedAt > Gp
    )
      return 0;
    const l = Math.min(this.updatedAt - this.prevUpdatedAt, Gp);
    return ag(parseFloat(this.current) - parseFloat(this.prevFrameValue), l);
  }
  start(a) {
    return (
      this.stop(),
      new Promise((l) => {
        ((this.hasAnimated = !0),
          (this.animation = a(l)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete &&
          this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    var a, l;
    ((a = this.dependents) == null || a.clear(),
      (l = this.events.destroy) == null || l.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function In(i, a) {
  return new C2(i, a);
}
const Ec = (i) => Array.isArray(i);
function O2(i, a, l) {
  i.hasValue(a) ? i.getValue(a).set(l) : i.addValue(a, In(l));
}
function R2(i) {
  return Ec(i) ? i[i.length - 1] || 0 : i;
}
function V2(i, a) {
  const l = Ei(i, a);
  let { transitionEnd: o = {}, transition: c = {}, ...h } = l || {};
  h = { ...h, ...o };
  for (const f in h) {
    const m = R2(h[f]);
    O2(i, f, m);
  }
}
const te = (i) => !!(i && i.getVelocity);
function _2(i) {
  return !!(te(i) && i.add);
}
function Mc(i, a) {
  const l = i.getValue("willChange");
  if (_2(l)) return l.add(a);
  if (!l && $n.WillChange) {
    const o = new $n.WillChange("auto");
    (i.addValue("willChange", o), o.add(a));
  }
}
function af(i) {
  return i.replace(/([A-Z])/g, (a) => `-${a.toLowerCase()}`);
}
const L2 = "framerAppearId",
  Kg = "data-" + af(L2);
function Zg(i) {
  return i.props[Kg];
}
function B2({ protectedKeys: i, needsAnimating: a }, l) {
  const o = i.hasOwnProperty(l) && a[l] !== !0;
  return ((a[l] = !1), o);
}
function sf(i, a, { delay: l = 0, transitionOverride: o, type: c } = {}) {
  let { transition: h, transitionEnd: f, ...m } = a;
  const y = i.getDefaultTransition();
  h = h ? Xg(h, y) : y;
  const g = h == null ? void 0 : h.reduceMotion;
  o && (h = o);
  const x = [],
    b = c && i.animationState && i.animationState.getState()[c];
  for (const S in m) {
    const M = i.getValue(S, i.latestValues[S] ?? null),
      w = m[S];
    if (w === void 0 || (b && B2(b, S))) continue;
    const C = { delay: l, ...tf(h || {}, S) },
      V = M.get();
    if (
      V !== void 0 &&
      !M.isAnimating() &&
      !Array.isArray(w) &&
      w === V &&
      !C.velocity
    ) {
      zt.update(() => M.set(w));
      continue;
    }
    let _ = !1;
    if (window.MotionHandoffAnimation) {
      const Y = Zg(i);
      if (Y) {
        const Q = window.MotionHandoffAnimation(Y, S, zt);
        Q !== null && ((C.startTime = Q), (_ = !0));
      }
    }
    Mc(i, S);
    const q = g ?? i.shouldReduceMotion;
    M.start(ef(S, M, w, q && Qg.has(S) ? { type: !1 } : C, i, _));
    const H = M.animation;
    H && x.push(H);
  }
  if (f) {
    const S = () =>
      zt.update(() => {
        f && V2(i, f);
      });
    x.length ? Promise.all(x).then(S) : S();
  }
  return x;
}
function Nc(i, a, l = {}) {
  var y;
  const o = Ei(
    i,
    a,
    l.type === "exit"
      ? (y = i.presenceContext) == null
        ? void 0
        : y.custom
      : void 0,
  );
  let { transition: c = i.getDefaultTransition() || {} } = o || {};
  l.transitionOverride && (c = l.transitionOverride);
  const h = o ? () => Promise.all(sf(i, o, l)) : () => Promise.resolve(),
    f =
      i.variantChildren && i.variantChildren.size
        ? (g = 0) => {
            const {
              delayChildren: x = 0,
              staggerChildren: b,
              staggerDirection: S,
            } = c;
            return k2(i, a, g, x, b, S, l);
          }
        : () => Promise.resolve(),
    { when: m } = c;
  if (m) {
    const [g, x] = m === "beforeChildren" ? [h, f] : [f, h];
    return g().then(() => x());
  } else return Promise.all([h(), f(l.delay)]);
}
function k2(i, a, l = 0, o = 0, c = 0, h = 1, f) {
  const m = [];
  for (const y of i.variantChildren)
    (y.notify("AnimationStart", a),
      m.push(
        Nc(y, a, {
          ...f,
          delay:
            l +
            (typeof o == "function" ? 0 : o) +
            Yg(i.variantChildren, y, o, c, h),
        }).then(() => y.notify("AnimationComplete", a)),
      ));
  return Promise.all(m);
}
function U2(i, a, l = {}) {
  i.notify("AnimationStart", a);
  let o;
  if (Array.isArray(a)) {
    const c = a.map((h) => Nc(i, h, l));
    o = Promise.all(c);
  } else if (typeof a == "string") o = Nc(i, a, l);
  else {
    const c = typeof a == "function" ? Ei(i, a, l.custom) : a;
    o = Promise.all(sf(i, c, l));
  }
  return o.then(() => {
    i.notify("AnimationComplete", a);
  });
}
const H2 = { test: (i) => i === "auto", parse: (i) => i },
  Jg = (i) => (a) => a.test(i),
  Fg = [ya, I, en, Fn, mb, db, H2],
  Xp = (i) => Fg.find(Jg(i));
function q2(i) {
  return typeof i == "number"
    ? i === 0
    : i !== null
      ? i === "none" || i === "0" || ng(i)
      : !0;
}
const Y2 = new Set(["brightness", "contrast", "saturate", "opacity"]);
function G2(i) {
  const [a, l] = i.slice(0, -1).split("(");
  if (a === "drop-shadow") return i;
  const [o] = l.match(Zc) || [];
  if (!o) return i;
  const c = l.replace(o, "");
  let h = Y2.has(a) ? 1 : 0;
  return (o !== l && (h *= 100), a + "(" + h + c + ")");
}
const X2 = /\b([a-z-]*)\(.*?\)/gu,
  jc = {
    ...Je,
    getAnimatableNone: (i) => {
      const a = i.match(X2);
      return a ? a.map(G2).join(" ") : i;
    },
  },
  Dc = {
    ...Je,
    getAnimatableNone: (i) => {
      const a = Je.parse(i);
      return Je.createTransformer(i)(
        a.map((o) =>
          typeof o == "number"
            ? 0
            : typeof o == "object"
              ? { ...o, alpha: 1 }
              : o,
        ),
      );
    },
  },
  Qp = { ...ya, transform: Math.round },
  Q2 = {
    rotate: Fn,
    rotateX: Fn,
    rotateY: Fn,
    rotateZ: Fn,
    scale: $l,
    scaleX: $l,
    scaleY: $l,
    scaleZ: $l,
    skew: Fn,
    skewX: Fn,
    skewY: Fn,
    distance: I,
    translateX: I,
    translateY: I,
    translateZ: I,
    x: I,
    y: I,
    z: I,
    perspective: I,
    transformPerspective: I,
    opacity: Ts,
    originX: zp,
    originY: zp,
    originZ: I,
  },
  lf = {
    borderWidth: I,
    borderTopWidth: I,
    borderRightWidth: I,
    borderBottomWidth: I,
    borderLeftWidth: I,
    borderRadius: I,
    borderTopLeftRadius: I,
    borderTopRightRadius: I,
    borderBottomRightRadius: I,
    borderBottomLeftRadius: I,
    width: I,
    maxWidth: I,
    height: I,
    maxHeight: I,
    top: I,
    right: I,
    bottom: I,
    left: I,
    inset: I,
    insetBlock: I,
    insetBlockStart: I,
    insetBlockEnd: I,
    insetInline: I,
    insetInlineStart: I,
    insetInlineEnd: I,
    padding: I,
    paddingTop: I,
    paddingRight: I,
    paddingBottom: I,
    paddingLeft: I,
    paddingBlock: I,
    paddingBlockStart: I,
    paddingBlockEnd: I,
    paddingInline: I,
    paddingInlineStart: I,
    paddingInlineEnd: I,
    margin: I,
    marginTop: I,
    marginRight: I,
    marginBottom: I,
    marginLeft: I,
    marginBlock: I,
    marginBlockStart: I,
    marginBlockEnd: I,
    marginInline: I,
    marginInlineStart: I,
    marginInlineEnd: I,
    fontSize: I,
    backgroundPositionX: I,
    backgroundPositionY: I,
    ...Q2,
    zIndex: Qp,
    fillOpacity: Ts,
    strokeOpacity: Ts,
    numOctaves: Qp,
  },
  K2 = {
    ...lf,
    color: $t,
    backgroundColor: $t,
    outlineColor: $t,
    fill: $t,
    stroke: $t,
    borderColor: $t,
    borderTopColor: $t,
    borderRightColor: $t,
    borderBottomColor: $t,
    borderLeftColor: $t,
    filter: jc,
    WebkitFilter: jc,
    mask: Dc,
    WebkitMask: Dc,
  },
  Wg = (i) => K2[i],
  Z2 = new Set([jc, Dc]);
function Pg(i, a) {
  let l = Wg(i);
  return (
    Z2.has(l) || (l = Je),
    l.getAnimatableNone ? l.getAnimatableNone(a) : void 0
  );
}
const J2 = new Set(["auto", "none", "0"]);
function F2(i, a, l) {
  let o = 0,
    c;
  for (; o < i.length && !c; ) {
    const h = i[o];
    (typeof h == "string" && !J2.has(h) && ga(h).values.length && (c = i[o]),
      o++);
  }
  if (c && l) for (const h of a) i[h] = Pg(l, c);
}
class W2 extends $c {
  constructor(a, l, o, c, h) {
    super(a, l, o, c, h, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: a, element: l, name: o } = this;
    if (!l || !l.current) return;
    super.readKeyframes();
    for (let x = 0; x < a.length; x++) {
      let b = a[x];
      if (typeof b == "string" && ((b = b.trim()), Kc(b))) {
        const S = Gg(b, l.current);
        (S !== void 0 && (a[x] = S),
          x === a.length - 1 && (this.finalKeyframe = b));
      }
    }
    if ((this.resolveNoneKeyframes(), !Qg.has(o) || a.length !== 2)) return;
    const [c, h] = a,
      f = Xp(c),
      m = Xp(h),
      y = Dp(c),
      g = Dp(h);
    if (y !== g && Pn[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (f !== m)
      if (kp(f) && kp(m))
        for (let x = 0; x < a.length; x++) {
          const b = a[x];
          typeof b == "string" && (a[x] = parseFloat(b));
        }
      else Pn[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: a, name: l } = this,
      o = [];
    for (let c = 0; c < a.length; c++) (a[c] === null || q2(a[c])) && o.push(c);
    o.length && F2(a, o, l);
  }
  measureInitialState() {
    const { element: a, unresolvedKeyframes: l, name: o } = this;
    if (!a || !a.current) return;
    (o === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Pn[o](
        a.measureViewportBox(),
        window.getComputedStyle(a.current),
      )),
      (l[0] = this.measuredOrigin));
    const c = l[l.length - 1];
    c !== void 0 && a.getValue(o, c).jump(c, !1);
  }
  measureEndState() {
    var m;
    const { element: a, name: l, unresolvedKeyframes: o } = this;
    if (!a || !a.current) return;
    const c = a.getValue(l);
    c && c.jump(this.measuredOrigin, !1);
    const h = o.length - 1,
      f = o[h];
    ((o[h] = Pn[l](a.measureViewportBox(), window.getComputedStyle(a.current))),
      f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f),
      (m = this.removedTransforms) != null &&
        m.length &&
        this.removedTransforms.forEach(([y, g]) => {
          a.getValue(y).set(g);
        }),
      this.resolveNoneKeyframes());
  }
}
function bo(i, a, l) {
  if (i == null) return [];
  if (i instanceof EventTarget) return [i];
  if (typeof i == "string") {
    let o = document;
    a && (o = a.current);
    const c = (l == null ? void 0 : l[i]) ?? o.querySelectorAll(i);
    return c ? Array.from(c) : [];
  }
  return Array.from(i).filter((o) => o != null);
}
const $g = (i, a) => (a && typeof i == "number" ? a.transform(i) : i);
function io(i) {
  return eg(i) && "offsetHeight" in i && !("ownerSVGElement" in i);
}
const { schedule: of } = yg(queueMicrotask, !1),
  Ze = { x: !1, y: !1 };
function Ig() {
  return Ze.x || Ze.y;
}
function P2(i) {
  return i === "x" || i === "y"
    ? Ze[i]
      ? null
      : ((Ze[i] = !0),
        () => {
          Ze[i] = !1;
        })
    : Ze.x || Ze.y
      ? null
      : ((Ze.x = Ze.y = !0),
        () => {
          Ze.x = Ze.y = !1;
        });
}
function ty(i, a) {
  const l = bo(i),
    o = new AbortController(),
    c = { passive: !0, ...a, signal: o.signal };
  return [l, c, () => o.abort()];
}
function $2(i) {
  return !(i.pointerType === "touch" || Ig());
}
function I2(i, a, l = {}) {
  const [o, c, h] = ty(i, l);
  return (
    o.forEach((f) => {
      let m = !1,
        y = !1,
        g;
      const x = () => {
          f.removeEventListener("pointerleave", w);
        },
        b = (V) => {
          (g && (g(V), (g = void 0)), x());
        },
        S = (V) => {
          ((m = !1),
            window.removeEventListener("pointerup", S),
            window.removeEventListener("pointercancel", S),
            y && ((y = !1), b(V)));
        },
        M = () => {
          ((m = !0),
            window.addEventListener("pointerup", S, c),
            window.addEventListener("pointercancel", S, c));
        },
        w = (V) => {
          if (V.pointerType !== "touch") {
            if (m) {
              y = !0;
              return;
            }
            b(V);
          }
        },
        C = (V) => {
          if (!$2(V)) return;
          y = !1;
          const _ = a(f, V);
          typeof _ == "function" &&
            ((g = _), f.addEventListener("pointerleave", w, c));
        };
      (f.addEventListener("pointerenter", C, c),
        f.addEventListener("pointerdown", M, c));
    }),
    h
  );
}
const ey = (i, a) => (a ? (i === a ? !0 : ey(i, a.parentElement)) : !1),
  rf = (i) =>
    i.pointerType === "mouse"
      ? typeof i.button != "number" || i.button <= 0
      : i.isPrimary !== !1,
  tS = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function eS(i) {
  return tS.has(i.tagName) || i.isContentEditable === !0;
}
const nS = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function iS(i) {
  return nS.has(i.tagName) || i.isContentEditable === !0;
}
const ao = new WeakSet();
function Kp(i) {
  return (a) => {
    a.key === "Enter" && i(a);
  };
}
function nc(i, a) {
  i.dispatchEvent(
    new PointerEvent("pointer" + a, { isPrimary: !0, bubbles: !0 }),
  );
}
const aS = (i, a) => {
  const l = i.currentTarget;
  if (!l) return;
  const o = Kp(() => {
    if (ao.has(l)) return;
    nc(l, "down");
    const c = Kp(() => {
        nc(l, "up");
      }),
      h = () => nc(l, "cancel");
    (l.addEventListener("keyup", c, a), l.addEventListener("blur", h, a));
  });
  (l.addEventListener("keydown", o, a),
    l.addEventListener("blur", () => l.removeEventListener("keydown", o), a));
};
function Zp(i) {
  return rf(i) && !Ig();
}
const Jp = new WeakSet();
function sS(i, a, l = {}) {
  const [o, c, h] = ty(i, l),
    f = (m) => {
      const y = m.currentTarget;
      if (!Zp(m) || Jp.has(m)) return;
      (ao.add(y), l.stopPropagation && Jp.add(m));
      const g = a(y, m),
        x = (M, w) => {
          (window.removeEventListener("pointerup", b),
            window.removeEventListener("pointercancel", S),
            ao.has(y) && ao.delete(y),
            Zp(M) && typeof g == "function" && g(M, { success: w }));
        },
        b = (M) => {
          x(
            M,
            y === window ||
              y === document ||
              l.useGlobalTarget ||
              ey(y, M.target),
          );
        },
        S = (M) => {
          x(M, !1);
        };
      (window.addEventListener("pointerup", b, c),
        window.addEventListener("pointercancel", S, c));
    };
  return (
    o.forEach((m) => {
      ((l.useGlobalTarget ? window : m).addEventListener("pointerdown", f, c),
        io(m) &&
          (m.addEventListener("focus", (g) => aS(g, c)),
          !eS(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0)));
    }),
    h
  );
}
function So(i) {
  return eg(i) && "ownerSVGElement" in i;
}
const so = new WeakMap();
let Wn;
const ny = (i, a, l) => (o, c) =>
    c && c[0]
      ? c[0][i + "Size"]
      : So(o) && "getBBox" in o
        ? o.getBBox()[a]
        : o[l],
  lS = ny("inline", "width", "offsetWidth"),
  oS = ny("block", "height", "offsetHeight");
function rS({ target: i, borderBoxSize: a }) {
  var l;
  (l = so.get(i)) == null ||
    l.forEach((o) => {
      o(i, {
        get width() {
          return lS(i, a);
        },
        get height() {
          return oS(i, a);
        },
      });
    });
}
function uS(i) {
  i.forEach(rS);
}
function cS() {
  typeof ResizeObserver > "u" || (Wn = new ResizeObserver(uS));
}
function fS(i, a) {
  Wn || cS();
  const l = bo(i);
  return (
    l.forEach((o) => {
      let c = so.get(o);
      (c || ((c = new Set()), so.set(o, c)),
        c.add(a),
        Wn == null || Wn.observe(o));
    }),
    () => {
      l.forEach((o) => {
        const c = so.get(o);
        (c == null || c.delete(a),
          (c != null && c.size) || Wn == null || Wn.unobserve(o));
      });
    }
  );
}
const lo = new Set();
let ha;
function hS() {
  ((ha = () => {
    const i = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    lo.forEach((a) => a(i));
  }),
    window.addEventListener("resize", ha));
}
function dS(i) {
  return (
    lo.add(i),
    ha || hS(),
    () => {
      (lo.delete(i),
        !lo.size &&
          typeof ha == "function" &&
          (window.removeEventListener("resize", ha), (ha = void 0)));
    }
  );
}
function Fp(i, a) {
  return typeof i == "function" ? dS(i) : fS(i, a);
}
function iy(i) {
  return So(i) && i.tagName === "svg";
}
function mS(...i) {
  const a = !Array.isArray(i[0]),
    l = a ? 0 : -1,
    o = i[0 + l],
    c = i[1 + l],
    h = i[2 + l],
    f = i[3 + l],
    m = Dg(c, h, f);
  return a ? m(o) : m;
}
const pS = [...Fg, $t, Je],
  gS = (i) => pS.find(Jg(i)),
  Wp = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  da = () => ({ x: Wp(), y: Wp() }),
  Pp = () => ({ min: 0, max: 0 }),
  Pt = () => ({ x: Pp(), y: Pp() }),
  As = new WeakMap();
function To(i) {
  return i !== null && typeof i == "object" && typeof i.start == "function";
}
function Es(i) {
  return typeof i == "string" || Array.isArray(i);
}
const uf = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  cf = ["initial", ...uf];
function wo(i) {
  return To(i.animate) || cf.some((a) => Es(i[a]));
}
function ay(i) {
  return !!(wo(i) || i.variants);
}
function yS(i, a, l) {
  for (const o in a) {
    const c = a[o],
      h = l[o];
    if (te(c)) i.addValue(o, c);
    else if (te(h)) i.addValue(o, In(c, { owner: i }));
    else if (h !== c)
      if (i.hasValue(o)) {
        const f = i.getValue(o);
        f.liveStyle === !0 ? f.jump(c) : f.hasAnimated || f.set(c);
      } else {
        const f = i.getStaticValue(o);
        i.addValue(o, In(f !== void 0 ? f : c, { owner: i }));
      }
  }
  for (const o in l) a[o] === void 0 && i.removeValue(o);
  return a;
}
const zc = { current: null },
  sy = { current: !1 },
  vS = typeof window < "u";
function xS() {
  if (((sy.current = !0), !!vS))
    if (window.matchMedia) {
      const i = window.matchMedia("(prefers-reduced-motion)"),
        a = () => (zc.current = i.matches);
      (i.addEventListener("change", a), a());
    } else zc.current = !1;
}
const $p = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let mo = {};
function ly(i) {
  mo = i;
}
function bS() {
  return mo;
}
class oy {
  scrapeMotionValuesFromProps(a, l, o) {
    return {};
  }
  constructor(
    {
      parent: a,
      props: l,
      presenceContext: o,
      reducedMotionConfig: c,
      skipAnimations: h,
      blockInitialAnimation: f,
      visualState: m,
    },
    y = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.shouldSkipAnimations = !1),
      (this.values = new Map()),
      (this.KeyframeResolver = $c),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.hasBeenMounted = !1),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection,
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const M = fe.now();
        this.renderScheduledAt < M &&
          ((this.renderScheduledAt = M), zt.render(this.render, !1, !0));
      }));
    const { latestValues: g, renderState: x } = m;
    ((this.latestValues = g),
      (this.baseTarget = { ...g }),
      (this.initialValues = l.initial ? { ...g } : {}),
      (this.renderState = x),
      (this.parent = a),
      (this.props = l),
      (this.presenceContext = o),
      (this.depth = a ? a.depth + 1 : 0),
      (this.reducedMotionConfig = c),
      (this.skipAnimationsConfig = h),
      (this.options = y),
      (this.blockInitialAnimation = !!f),
      (this.isControllingVariants = wo(l)),
      (this.isVariantNode = ay(l)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(a && a.current)));
    const { willChange: b, ...S } = this.scrapeMotionValuesFromProps(
      l,
      {},
      this,
    );
    for (const M in S) {
      const w = S[M];
      g[M] !== void 0 && te(w) && w.set(g[M]);
    }
  }
  mount(a) {
    var l, o;
    if (this.hasBeenMounted)
      for (const c in this.initialValues)
        ((l = this.values.get(c)) == null || l.jump(this.initialValues[c]),
          (this.latestValues[c] = this.initialValues[c]));
    ((this.current = a),
      As.set(a, this),
      this.projection && !this.projection.instance && this.projection.mount(a),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((c, h) => this.bindToMotionValue(h, c)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
          ? (this.shouldReduceMotion = !0)
          : (sy.current || xS(), (this.shouldReduceMotion = zc.current)),
      (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
      (o = this.parent) == null || o.addChild(this),
      this.update(this.props, this.presenceContext),
      (this.hasBeenMounted = !0));
  }
  unmount() {
    var a;
    (this.projection && this.projection.unmount(),
      Tn(this.notifyUpdate),
      Tn(this.render),
      this.valueSubscriptions.forEach((l) => l()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      (a = this.parent) == null || a.removeChild(this));
    for (const l in this.events) this.events[l].clear();
    for (const l in this.features) {
      const o = this.features[l];
      o && (o.unmount(), (o.isMounted = !1));
    }
    this.current = null;
  }
  addChild(a) {
    (this.children.add(a),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(a));
  }
  removeChild(a) {
    (this.children.delete(a),
      this.enteringChildren && this.enteringChildren.delete(a));
  }
  bindToMotionValue(a, l) {
    if (
      (this.valueSubscriptions.has(a) && this.valueSubscriptions.get(a)(),
      l.accelerate && qg.has(a) && this.current instanceof HTMLElement)
    ) {
      const {
          factory: f,
          keyframes: m,
          times: y,
          ease: g,
          duration: x,
        } = l.accelerate,
        b = new Ug({
          element: this.current,
          name: a,
          keyframes: m,
          times: y,
          ease: g,
          duration: be(x),
        }),
        S = f(b);
      this.valueSubscriptions.set(a, () => {
        (S(), b.cancel());
      });
      return;
    }
    const o = xa.has(a);
    o && this.onBindTransform && this.onBindTransform();
    const c = l.on("change", (f) => {
      ((this.latestValues[a] = f),
        this.props.onUpdate && zt.preRender(this.notifyUpdate),
        o && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender());
    });
    let h;
    (typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (h = window.MotionCheckAppearSync(this, a, l)),
      this.valueSubscriptions.set(a, () => {
        (c(), h && h(), l.owner && l.stop());
      }));
  }
  sortNodePosition(a) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== a.type
      ? 0
      : this.sortInstanceNodePosition(this.current, a.current);
  }
  updateFeatures() {
    let a = "animation";
    for (a in mo) {
      const l = mo[a];
      if (!l) continue;
      const { isEnabled: o, Feature: c } = l;
      if (
        (!this.features[a] &&
          c &&
          o(this.props) &&
          (this.features[a] = new c(this)),
        this.features[a])
      ) {
        const h = this.features[a];
        h.isMounted ? h.update() : (h.mount(), (h.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Pt();
  }
  getStaticValue(a) {
    return this.latestValues[a];
  }
  setStaticValue(a, l) {
    this.latestValues[a] = l;
  }
  update(a, l) {
    ((a.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = a),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = l));
    for (let o = 0; o < $p.length; o++) {
      const c = $p[o];
      this.propEventSubscriptions[c] &&
        (this.propEventSubscriptions[c](),
        delete this.propEventSubscriptions[c]);
      const h = "on" + c,
        f = a[h];
      f && (this.propEventSubscriptions[c] = this.on(c, f));
    }
    ((this.prevMotionValues = yS(
      this,
      this.scrapeMotionValuesFromProps(a, this.prevProps || {}, this),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue());
  }
  getProps() {
    return this.props;
  }
  getVariant(a) {
    return this.props.variants ? this.props.variants[a] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  addVariantChild(a) {
    const l = this.getClosestVariantNode();
    if (l)
      return (
        l.variantChildren && l.variantChildren.add(a),
        () => l.variantChildren.delete(a)
      );
  }
  addValue(a, l) {
    const o = this.values.get(a);
    l !== o &&
      (o && this.removeValue(a),
      this.bindToMotionValue(a, l),
      this.values.set(a, l),
      (this.latestValues[a] = l.get()));
  }
  removeValue(a) {
    this.values.delete(a);
    const l = this.valueSubscriptions.get(a);
    (l && (l(), this.valueSubscriptions.delete(a)),
      delete this.latestValues[a],
      this.removeValueFromRenderState(a, this.renderState));
  }
  hasValue(a) {
    return this.values.has(a);
  }
  getValue(a, l) {
    if (this.props.values && this.props.values[a]) return this.props.values[a];
    let o = this.values.get(a);
    return (
      o === void 0 &&
        l !== void 0 &&
        ((o = In(l === null ? void 0 : l, { owner: this })),
        this.addValue(a, o)),
      o
    );
  }
  readValue(a, l) {
    let o =
      this.latestValues[a] !== void 0 || !this.current
        ? this.latestValues[a]
        : (this.getBaseTargetFromProps(this.props, a) ??
          this.readValueFromInstance(this.current, a, this.options));
    return (
      o != null &&
        (typeof o == "string" && (tg(o) || ng(o))
          ? (o = parseFloat(o))
          : !gS(o) && Je.test(l) && (o = Pg(a, l)),
        this.setBaseTarget(a, te(o) ? o.get() : o)),
      te(o) ? o.get() : o
    );
  }
  setBaseTarget(a, l) {
    this.baseTarget[a] = l;
  }
  getBaseTarget(a) {
    var h;
    const { initial: l } = this.props;
    let o;
    if (typeof l == "string" || typeof l == "object") {
      const f = nf(
        this.props,
        l,
        (h = this.presenceContext) == null ? void 0 : h.custom,
      );
      f && (o = f[a]);
    }
    if (l && o !== void 0) return o;
    const c = this.getBaseTargetFromProps(this.props, a);
    return c !== void 0 && !te(c)
      ? c
      : this.initialValues[a] !== void 0 && o === void 0
        ? void 0
        : this.baseTarget[a];
  }
  on(a, l) {
    return (
      this.events[a] || (this.events[a] = new Gc()),
      this.events[a].add(l)
    );
  }
  notify(a, ...l) {
    this.events[a] && this.events[a].notify(...l);
  }
  scheduleRenderMicrotask() {
    of.render(this.render);
  }
}
class ry extends oy {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = W2));
  }
  sortInstanceNodePosition(a, l) {
    return a.compareDocumentPosition(l) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(a, l) {
    const o = a.style;
    return o ? o[l] : void 0;
  }
  removeValueFromRenderState(a, { vars: l, style: o }) {
    (delete l[a], delete o[a]);
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: a } = this.props;
    te(a) &&
      (this.childSubscription = a.on("change", (l) => {
        this.current && (this.current.textContent = `${l}`);
      }));
  }
}
class ti {
  constructor(a) {
    ((this.isMounted = !1), (this.node = a));
  }
  update() {}
}
function uy({ top: i, left: a, right: l, bottom: o }) {
  return { x: { min: a, max: l }, y: { min: i, max: o } };
}
function SS({ x: i, y: a }) {
  return { top: a.min, right: i.max, bottom: a.max, left: i.min };
}
function TS(i, a) {
  if (!a) return i;
  const l = a({ x: i.left, y: i.top }),
    o = a({ x: i.right, y: i.bottom });
  return { top: l.y, left: l.x, bottom: o.y, right: o.x };
}
function ic(i) {
  return i === void 0 || i === 1;
}
function Cc({ scale: i, scaleX: a, scaleY: l }) {
  return !ic(i) || !ic(a) || !ic(l);
}
function Si(i) {
  return (
    Cc(i) ||
    cy(i) ||
    i.z ||
    i.rotate ||
    i.rotateX ||
    i.rotateY ||
    i.skewX ||
    i.skewY
  );
}
function cy(i) {
  return Ip(i.x) || Ip(i.y);
}
function Ip(i) {
  return i && i !== "0%";
}
function po(i, a, l) {
  const o = i - l,
    c = a * o;
  return l + c;
}
function t0(i, a, l, o, c) {
  return (c !== void 0 && (i = po(i, c, o)), po(i, l, o) + a);
}
function Oc(i, a = 0, l = 1, o, c) {
  ((i.min = t0(i.min, a, l, o, c)), (i.max = t0(i.max, a, l, o, c)));
}
function fy(i, { x: a, y: l }) {
  (Oc(i.x, a.translate, a.scale, a.originPoint),
    Oc(i.y, l.translate, l.scale, l.originPoint));
}
const e0 = 0.999999999999,
  n0 = 1.0000000000001;
function wS(i, a, l, o = !1) {
  var m;
  const c = l.length;
  if (!c) return;
  a.x = a.y = 1;
  let h, f;
  for (let y = 0; y < c; y++) {
    ((h = l[y]), (f = h.projectionDelta));
    const { visualElement: g } = h.options;
    (g && g.props.style && g.props.style.display === "contents") ||
      (o &&
        h.options.layoutScroll &&
        h.scroll &&
        h !== h.root &&
        (tn(i.x, -h.scroll.offset.x), tn(i.y, -h.scroll.offset.y)),
      f && ((a.x *= f.x.scale), (a.y *= f.y.scale), fy(i, f)),
      o &&
        Si(h.latestValues) &&
        oo(i, h.latestValues, (m = h.layout) == null ? void 0 : m.layoutBox));
  }
  (a.x < n0 && a.x > e0 && (a.x = 1), a.y < n0 && a.y > e0 && (a.y = 1));
}
function tn(i, a) {
  ((i.min += a), (i.max += a));
}
function i0(i, a, l, o, c = 0.5) {
  const h = Rt(i.min, i.max, c);
  Oc(i, a, l, h, o);
}
function a0(i, a) {
  return typeof i == "string" ? (parseFloat(i) / 100) * (a.max - a.min) : i;
}
function oo(i, a, l) {
  const o = l ?? i;
  (i0(i.x, a0(a.x, o.x), a.scaleX, a.scale, a.originX),
    i0(i.y, a0(a.y, o.y), a.scaleY, a.scale, a.originY));
}
function hy(i, a) {
  return uy(TS(i.getBoundingClientRect(), a));
}
function AS(i, a, l) {
  const o = hy(i, l),
    { scroll: c } = a;
  return (c && (tn(o.x, c.offset.x), tn(o.y, c.offset.y)), o);
}
const ES = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  MS = va.length;
function NS(i, a, l) {
  let o = "",
    c = !0;
  for (let h = 0; h < MS; h++) {
    const f = va[h],
      m = i[f];
    if (m === void 0) continue;
    let y = !0;
    if (typeof m == "number") y = m === (f.startsWith("scale") ? 1 : 0);
    else {
      const g = parseFloat(m);
      y = f.startsWith("scale") ? g === 1 : g === 0;
    }
    if (!y || l) {
      const g = $g(m, lf[f]);
      if (!y) {
        c = !1;
        const x = ES[f] || f;
        o += `${x}(${g}) `;
      }
      l && (a[f] = g);
    }
  }
  return ((o = o.trim()), l ? (o = l(a, c ? "" : o)) : c && (o = "none"), o);
}
function ff(i, a, l) {
  const { style: o, vars: c, transformOrigin: h } = i;
  let f = !1,
    m = !1;
  for (const y in a) {
    const g = a[y];
    if (xa.has(y)) {
      f = !0;
      continue;
    } else if (xg(y)) {
      c[y] = g;
      continue;
    } else {
      const x = $g(g, lf[y]);
      y.startsWith("origin") ? ((m = !0), (h[y] = x)) : (o[y] = x);
    }
  }
  if (
    (a.transform ||
      (f || l
        ? (o.transform = NS(a, i.transform, l))
        : o.transform && (o.transform = "none")),
    m)
  ) {
    const { originX: y = "50%", originY: g = "50%", originZ: x = 0 } = h;
    o.transformOrigin = `${y} ${g} ${x}`;
  }
}
function dy(i, { style: a, vars: l }, o, c) {
  const h = i.style;
  let f;
  for (f in a) h[f] = a[f];
  c == null || c.applyProjectionStyles(h, o);
  for (f in l) h.setProperty(f, l[f]);
}
function s0(i, a) {
  return a.max === a.min ? 0 : (i / (a.max - a.min)) * 100;
}
const ps = {
    correct: (i, a) => {
      if (!a.target) return i;
      if (typeof i == "string")
        if (I.test(i)) i = parseFloat(i);
        else return i;
      const l = s0(i, a.target.x),
        o = s0(i, a.target.y);
      return `${l}% ${o}%`;
    },
  },
  jS = {
    correct: (i, { treeScale: a, projectionDelta: l }) => {
      const o = i,
        c = Je.parse(i);
      if (c.length > 5) return o;
      const h = Je.createTransformer(i),
        f = typeof c[0] != "number" ? 1 : 0,
        m = l.x.scale * a.x,
        y = l.y.scale * a.y;
      ((c[0 + f] /= m), (c[1 + f] /= y));
      const g = Rt(m, y, 0.5);
      return (
        typeof c[2 + f] == "number" && (c[2 + f] /= g),
        typeof c[3 + f] == "number" && (c[3 + f] /= g),
        h(c)
      );
    },
  },
  Rc = {
    borderRadius: {
      ...ps,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: ps,
    borderTopRightRadius: ps,
    borderBottomLeftRadius: ps,
    borderBottomRightRadius: ps,
    boxShadow: jS,
  };
function my(i, { layout: a, layoutId: l }) {
  return (
    xa.has(i) ||
    i.startsWith("origin") ||
    ((a || l !== void 0) && (!!Rc[i] || i === "opacity"))
  );
}
function hf(i, a, l) {
  var f;
  const o = i.style,
    c = a == null ? void 0 : a.style,
    h = {};
  if (!o) return h;
  for (const m in o)
    (te(o[m]) ||
      (c && te(c[m])) ||
      my(m, i) ||
      ((f = l == null ? void 0 : l.getValue(m)) == null
        ? void 0
        : f.liveStyle) !== void 0) &&
      (h[m] = o[m]);
  return h;
}
function DS(i) {
  return window.getComputedStyle(i);
}
class py extends ry {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = dy));
  }
  readValueFromInstance(a, l) {
    var o;
    if (xa.has(l))
      return (o = this.projection) != null && o.isProjecting ? xc(l) : Wb(a, l);
    {
      const c = DS(a),
        h = (xg(l) ? c.getPropertyValue(l) : c[l]) || 0;
      return typeof h == "string" ? h.trim() : h;
    }
  }
  measureInstanceViewportBox(a, { transformPagePoint: l }) {
    return hy(a, l);
  }
  build(a, l, o) {
    ff(a, l, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(a, l, o) {
    return hf(a, l, o);
  }
}
function zS(i, a) {
  return i in a;
}
class CS extends oy {
  constructor() {
    (super(...arguments), (this.type = "object"));
  }
  readValueFromInstance(a, l) {
    if (zS(l, a)) {
      const o = a[l];
      if (typeof o == "string" || typeof o == "number") return o;
    }
  }
  getBaseTargetFromProps() {}
  removeValueFromRenderState(a, l) {
    delete l.output[a];
  }
  measureInstanceViewportBox() {
    return Pt();
  }
  build(a, l) {
    Object.assign(a.output, l);
  }
  renderInstance(a, { output: l }) {
    Object.assign(a, l);
  }
  sortInstanceNodePosition() {
    return 0;
  }
}
const OS = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  RS = { offset: "strokeDashoffset", array: "strokeDasharray" };
function VS(i, a, l = 1, o = 0, c = !0) {
  i.pathLength = 1;
  const h = c ? OS : RS;
  ((i[h.offset] = `${-o}`), (i[h.array] = `${a} ${l}`));
}
const _S = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function gy(
  i,
  {
    attrX: a,
    attrY: l,
    attrScale: o,
    pathLength: c,
    pathSpacing: h = 1,
    pathOffset: f = 0,
    ...m
  },
  y,
  g,
  x,
) {
  if ((ff(i, m, g), y)) {
    i.style.viewBox && (i.attrs.viewBox = i.style.viewBox);
    return;
  }
  ((i.attrs = i.style), (i.style = {}));
  const { attrs: b, style: S } = i;
  (b.transform && ((S.transform = b.transform), delete b.transform),
    (S.transform || b.transformOrigin) &&
      ((S.transformOrigin = b.transformOrigin ?? "50% 50%"),
      delete b.transformOrigin),
    S.transform &&
      ((S.transformBox = (x == null ? void 0 : x.transformBox) ?? "fill-box"),
      delete b.transformBox));
  for (const M of _S) b[M] !== void 0 && ((S[M] = b[M]), delete b[M]);
  (a !== void 0 && (b.x = a),
    l !== void 0 && (b.y = l),
    o !== void 0 && (b.scale = o),
    c !== void 0 && VS(b, c, h, f, !1));
}
const yy = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  vy = (i) => typeof i == "string" && i.toLowerCase() === "svg";
function LS(i, a, l, o) {
  dy(i, a, void 0, o);
  for (const c in a.attrs) i.setAttribute(yy.has(c) ? c : af(c), a.attrs[c]);
}
function xy(i, a, l) {
  const o = hf(i, a, l);
  for (const c in i)
    if (te(i[c]) || te(a[c])) {
      const h =
        va.indexOf(c) !== -1
          ? "attr" + c.charAt(0).toUpperCase() + c.substring(1)
          : c;
      o[h] = i[c];
    }
  return o;
}
class by extends ry {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Pt));
  }
  getBaseTargetFromProps(a, l) {
    return a[l];
  }
  readValueFromInstance(a, l) {
    if (xa.has(l)) {
      const o = Wg(l);
      return (o && o.default) || 0;
    }
    return ((l = yy.has(l) ? l : af(l)), a.getAttribute(l));
  }
  scrapeMotionValuesFromProps(a, l, o) {
    return xy(a, l, o);
  }
  build(a, l, o) {
    gy(a, l, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(a, l, o, c) {
    LS(a, l, o, c);
  }
  mount(a) {
    ((this.isSVGTag = vy(a.tagName)), super.mount(a));
  }
}
const BS = cf.length;
function Sy(i) {
  if (!i) return;
  if (!i.isControllingVariants) {
    const l = i.parent ? Sy(i.parent) || {} : {};
    return (i.props.initial !== void 0 && (l.initial = i.props.initial), l);
  }
  const a = {};
  for (let l = 0; l < BS; l++) {
    const o = cf[l],
      c = i.props[o];
    (Es(c) || c === !1) && (a[o] = c);
  }
  return a;
}
function Ty(i, a) {
  if (!Array.isArray(a)) return !1;
  const l = a.length;
  if (l !== i.length) return !1;
  for (let o = 0; o < l; o++) if (a[o] !== i[o]) return !1;
  return !0;
}
const kS = [...uf].reverse(),
  US = uf.length;
function HS(i) {
  return (a) =>
    Promise.all(a.map(({ animation: l, options: o }) => U2(i, l, o)));
}
function qS(i) {
  let a = HS(i),
    l = l0(),
    o = !0,
    c = !1;
  const h = (g) => (x, b) => {
    var M;
    const S = Ei(
      i,
      b,
      g === "exit"
        ? (M = i.presenceContext) == null
          ? void 0
          : M.custom
        : void 0,
    );
    if (S) {
      const { transition: w, transitionEnd: C, ...V } = S;
      x = { ...x, ...V, ...C };
    }
    return x;
  };
  function f(g) {
    a = g(i);
  }
  function m(g) {
    const { props: x } = i,
      b = Sy(i.parent) || {},
      S = [],
      M = new Set();
    let w = {},
      C = 1 / 0;
    for (let _ = 0; _ < US; _++) {
      const q = kS[_],
        H = l[q],
        Y = x[q] !== void 0 ? x[q] : b[q],
        Q = Es(Y),
        nt = q === g ? H.isActive : null;
      nt === !1 && (C = _);
      let J = Y === b[q] && Y !== x[q] && Q;
      if (
        (J && (o || c) && i.manuallyAnimateOnMount && (J = !1),
        (H.protectedKeys = { ...w }),
        (!H.isActive && nt === null) ||
          (!Y && !H.prevProp) ||
          To(Y) ||
          typeof Y == "boolean")
      )
        continue;
      if (q === "exit" && H.isActive && nt !== !0) {
        H.prevResolvedValues && (w = { ...w, ...H.prevResolvedValues });
        continue;
      }
      const F = YS(H.prevProp, Y);
      let W = F || (q === g && H.isActive && !J && Q) || (_ > C && Q),
        tt = !1;
      const ot = Array.isArray(Y) ? Y : [Y];
      let yt = ot.reduce(h(q), {});
      nt === !1 && (yt = {});
      const { prevResolvedValues: Bt = {} } = H,
        Yt = { ...Bt, ...yt },
        kt = (K) => {
          ((W = !0),
            M.has(K) && ((tt = !0), M.delete(K)),
            (H.needsAnimating[K] = !0));
          const rt = i.getValue(K);
          rt && (rt.liveStyle = !1);
        };
      for (const K in Yt) {
        const rt = yt[K],
          dt = Bt[K];
        if (w.hasOwnProperty(K)) continue;
        let A = !1;
        (Ec(rt) && Ec(dt) ? (A = !Ty(rt, dt)) : (A = rt !== dt),
          A
            ? rt != null
              ? kt(K)
              : M.add(K)
            : rt !== void 0 && M.has(K)
              ? kt(K)
              : (H.protectedKeys[K] = !0));
      }
      ((H.prevProp = Y),
        (H.prevResolvedValues = yt),
        H.isActive && (w = { ...w, ...yt }),
        (o || c) && i.blockInitialAnimation && (W = !1));
      const R = J && F;
      W &&
        (!R || tt) &&
        S.push(
          ...ot.map((K) => {
            const rt = { type: q };
            if (
              typeof K == "string" &&
              (o || c) &&
              !R &&
              i.manuallyAnimateOnMount &&
              i.parent
            ) {
              const { parent: dt } = i,
                A = Ei(dt, K);
              if (dt.enteringChildren && A) {
                const { delayChildren: k } = A.transition || {};
                rt.delay = Yg(dt.enteringChildren, i, k);
              }
            }
            return { animation: K, options: rt };
          }),
        );
    }
    if (M.size) {
      const _ = {};
      if (typeof x.initial != "boolean") {
        const q = Ei(i, Array.isArray(x.initial) ? x.initial[0] : x.initial);
        q && q.transition && (_.transition = q.transition);
      }
      (M.forEach((q) => {
        const H = i.getBaseTarget(q),
          Y = i.getValue(q);
        (Y && (Y.liveStyle = !0), (_[q] = H ?? null));
      }),
        S.push({ animation: _ }));
    }
    let V = !!S.length;
    return (
      o &&
        (x.initial === !1 || x.initial === x.animate) &&
        !i.manuallyAnimateOnMount &&
        (V = !1),
      (o = !1),
      (c = !1),
      V ? a(S) : Promise.resolve()
    );
  }
  function y(g, x) {
    var S;
    if (l[g].isActive === x) return Promise.resolve();
    ((S = i.variantChildren) == null ||
      S.forEach((M) => {
        var w;
        return (w = M.animationState) == null ? void 0 : w.setActive(g, x);
      }),
      (l[g].isActive = x));
    const b = m(g);
    for (const M in l) l[M].protectedKeys = {};
    return b;
  }
  return {
    animateChanges: m,
    setActive: y,
    setAnimateFunction: f,
    getState: () => l,
    reset: () => {
      ((l = l0()), (c = !0));
    },
  };
}
function YS(i, a) {
  return typeof a == "string" ? a !== i : Array.isArray(a) ? !Ty(a, i) : !1;
}
function bi(i = !1) {
  return {
    isActive: i,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function l0() {
  return {
    animate: bi(!0),
    whileInView: bi(),
    whileHover: bi(),
    whileTap: bi(),
    whileDrag: bi(),
    whileFocus: bi(),
    exit: bi(),
  };
}
function Vc(i, a) {
  ((i.min = a.min), (i.max = a.max));
}
function Ke(i, a) {
  (Vc(i.x, a.x), Vc(i.y, a.y));
}
function o0(i, a) {
  ((i.translate = a.translate),
    (i.scale = a.scale),
    (i.originPoint = a.originPoint),
    (i.origin = a.origin));
}
const wy = 1e-4,
  GS = 1 - wy,
  XS = 1 + wy,
  Ay = 0.01,
  QS = 0 - Ay,
  KS = 0 + Ay;
function he(i) {
  return i.max - i.min;
}
function ZS(i, a, l) {
  return Math.abs(i - a) <= l;
}
function r0(i, a, l, o = 0.5) {
  ((i.origin = o),
    (i.originPoint = Rt(a.min, a.max, i.origin)),
    (i.scale = he(l) / he(a)),
    (i.translate = Rt(l.min, l.max, i.origin) - i.originPoint),
    ((i.scale >= GS && i.scale <= XS) || isNaN(i.scale)) && (i.scale = 1),
    ((i.translate >= QS && i.translate <= KS) || isNaN(i.translate)) &&
      (i.translate = 0));
}
function bs(i, a, l, o) {
  (r0(i.x, a.x, l.x, o ? o.originX : void 0),
    r0(i.y, a.y, l.y, o ? o.originY : void 0));
}
function u0(i, a, l, o = 0) {
  const c = o ? Rt(l.min, l.max, o) : l.min;
  ((i.min = c + a.min), (i.max = i.min + he(a)));
}
function JS(i, a, l, o) {
  (u0(i.x, a.x, l.x, o == null ? void 0 : o.x),
    u0(i.y, a.y, l.y, o == null ? void 0 : o.y));
}
function c0(i, a, l, o = 0) {
  const c = o ? Rt(l.min, l.max, o) : l.min;
  ((i.min = a.min - c), (i.max = i.min + he(a)));
}
function go(i, a, l, o) {
  (c0(i.x, a.x, l.x, o == null ? void 0 : o.x),
    c0(i.y, a.y, l.y, o == null ? void 0 : o.y));
}
function f0(i, a, l, o, c) {
  return (
    (i -= a),
    (i = po(i, 1 / l, o)),
    c !== void 0 && (i = po(i, 1 / c, o)),
    i
  );
}
function FS(i, a = 0, l = 1, o = 0.5, c, h = i, f = i) {
  if (
    (en.test(a) &&
      ((a = parseFloat(a)), (a = Rt(f.min, f.max, a / 100) - f.min)),
    typeof a != "number")
  )
    return;
  let m = Rt(h.min, h.max, o);
  (i === h && (m -= a),
    (i.min = f0(i.min, a, l, m, c)),
    (i.max = f0(i.max, a, l, m, c)));
}
function h0(i, a, [l, o, c], h, f) {
  FS(i, a[l], a[o], a[c], a.scale, h, f);
}
const WS = ["x", "scaleX", "originX"],
  PS = ["y", "scaleY", "originY"];
function d0(i, a, l, o) {
  (h0(i.x, a, WS, l ? l.x : void 0, o ? o.x : void 0),
    h0(i.y, a, PS, l ? l.y : void 0, o ? o.y : void 0));
}
function m0(i) {
  return i.translate === 0 && i.scale === 1;
}
function Ey(i) {
  return m0(i.x) && m0(i.y);
}
function p0(i, a) {
  return i.min === a.min && i.max === a.max;
}
function $S(i, a) {
  return p0(i.x, a.x) && p0(i.y, a.y);
}
function g0(i, a) {
  return (
    Math.round(i.min) === Math.round(a.min) &&
    Math.round(i.max) === Math.round(a.max)
  );
}
function My(i, a) {
  return g0(i.x, a.x) && g0(i.y, a.y);
}
function y0(i) {
  return he(i.x) / he(i.y);
}
function v0(i, a) {
  return (
    i.translate === a.translate &&
    i.scale === a.scale &&
    i.originPoint === a.originPoint
  );
}
function Ie(i) {
  return [i("x"), i("y")];
}
function IS(i, a, l) {
  let o = "";
  const c = i.x.translate / a.x,
    h = i.y.translate / a.y,
    f = (l == null ? void 0 : l.z) || 0;
  if (
    ((c || h || f) && (o = `translate3d(${c}px, ${h}px, ${f}px) `),
    (a.x !== 1 || a.y !== 1) && (o += `scale(${1 / a.x}, ${1 / a.y}) `),
    l)
  ) {
    const {
      transformPerspective: g,
      rotate: x,
      rotateX: b,
      rotateY: S,
      skewX: M,
      skewY: w,
    } = l;
    (g && (o = `perspective(${g}px) ${o}`),
      x && (o += `rotate(${x}deg) `),
      b && (o += `rotateX(${b}deg) `),
      S && (o += `rotateY(${S}deg) `),
      M && (o += `skewX(${M}deg) `),
      w && (o += `skewY(${w}deg) `));
  }
  const m = i.x.scale * a.x,
    y = i.y.scale * a.y;
  return ((m !== 1 || y !== 1) && (o += `scale(${m}, ${y})`), o || "none");
}
const Ny = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomLeftRadius",
    "borderBottomRightRadius",
  ],
  tT = Ny.length,
  x0 = (i) => (typeof i == "string" ? parseFloat(i) : i),
  b0 = (i) => typeof i == "number" || I.test(i);
function eT(i, a, l, o, c, h) {
  c
    ? ((i.opacity = Rt(0, l.opacity ?? 1, nT(o))),
      (i.opacityExit = Rt(a.opacity ?? 1, 0, iT(o))))
    : h && (i.opacity = Rt(a.opacity ?? 1, l.opacity ?? 1, o));
  for (let f = 0; f < tT; f++) {
    const m = Ny[f];
    let y = S0(a, m),
      g = S0(l, m);
    if (y === void 0 && g === void 0) continue;
    (y || (y = 0),
      g || (g = 0),
      y === 0 || g === 0 || b0(y) === b0(g)
        ? ((i[m] = Math.max(Rt(x0(y), x0(g), o), 0)),
          (en.test(g) || en.test(y)) && (i[m] += "%"))
        : (i[m] = g));
  }
  (a.rotate || l.rotate) && (i.rotate = Rt(a.rotate || 0, l.rotate || 0, o));
}
function S0(i, a) {
  return i[a] !== void 0 ? i[a] : i.borderRadius;
}
const nT = jy(0, 0.5, fg),
  iT = jy(0.5, 0.95, Ye);
function jy(i, a, l) {
  return (o) => (o < i ? 0 : o > a ? 1 : l(pa(i, a, o)));
}
function Dy(i, a, l) {
  const o = te(i) ? i : In(i);
  return (o.start(ef("", o, a, l)), o.animation);
}
function Ms(i, a, l, o = { passive: !0 }) {
  return (i.addEventListener(a, l, o), () => i.removeEventListener(a, l));
}
const aT = (i, a) => i.depth - a.depth;
class sT {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(a) {
    (qc(this.children, a), (this.isDirty = !0));
  }
  remove(a) {
    (ma(this.children, a), (this.isDirty = !0));
  }
  forEach(a) {
    (this.isDirty && this.children.sort(aT),
      (this.isDirty = !1),
      this.children.forEach(a));
  }
}
function lT(i, a) {
  const l = fe.now(),
    o = ({ timestamp: c }) => {
      const h = c - l;
      h >= a && (Tn(o), i(h - a));
    };
  return (zt.setup(o, !0), () => Tn(o));
}
function ro(i) {
  return te(i) ? i.get() : i;
}
class oT {
  constructor() {
    this.members = [];
  }
  add(a) {
    qc(this.members, a);
    for (let l = this.members.length - 1; l >= 0; l--) {
      const o = this.members[l];
      if (o === a || o === this.lead || o === this.prevLead) continue;
      const c = o.instance;
      (!c || c.isConnected === !1) &&
        !o.snapshot &&
        (ma(this.members, o), o.unmount());
    }
    a.scheduleRender();
  }
  remove(a) {
    if (
      (ma(this.members, a),
      a === this.prevLead && (this.prevLead = void 0),
      a === this.lead)
    ) {
      const l = this.members[this.members.length - 1];
      l && this.promote(l);
    }
  }
  relegate(a) {
    var l;
    for (let o = this.members.indexOf(a) - 1; o >= 0; o--) {
      const c = this.members[o];
      if (
        c.isPresent !== !1 &&
        ((l = c.instance) == null ? void 0 : l.isConnected) !== !1
      )
        return (this.promote(c), !0);
    }
    return !1;
  }
  promote(a, l) {
    var c;
    const o = this.lead;
    if (a !== o && ((this.prevLead = o), (this.lead = a), a.show(), o)) {
      (o.updateSnapshot(), a.scheduleRender());
      const { layoutDependency: h } = o.options,
        { layoutDependency: f } = a.options;
      ((h === void 0 || h !== f) &&
        ((a.resumeFrom = o),
        l && (o.preserveOpacity = !0),
        o.snapshot &&
          ((a.snapshot = o.snapshot),
          (a.snapshot.latestValues = o.animationValues || o.latestValues)),
        (c = a.root) != null && c.isUpdating && (a.isLayoutDirty = !0)),
        a.options.crossfade === !1 && o.hide());
    }
  }
  exitAnimationComplete() {
    this.members.forEach((a) => {
      var l, o, c, h, f;
      ((o = (l = a.options).onExitComplete) == null || o.call(l),
        (f =
          (c = a.resumingFrom) == null
            ? void 0
            : (h = c.options).onExitComplete) == null || f.call(h));
    });
  }
  scheduleRender() {
    this.members.forEach((a) => a.instance && a.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    var a;
    (a = this.lead) != null && a.snapshot && (this.lead.snapshot = void 0);
  }
}
const uo = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  ac = ["", "X", "Y", "Z"],
  rT = 1e3;
let uT = 0;
function sc(i, a, l, o) {
  const { latestValues: c } = a;
  c[i] && ((l[i] = c[i]), a.setStaticValue(i, 0), o && (o[i] = 0));
}
function zy(i) {
  if (((i.hasCheckedOptimisedAppear = !0), i.root === i)) return;
  const { visualElement: a } = i.options;
  if (!a) return;
  const l = Zg(a);
  if (window.MotionHasOptimisedAnimation(l, "transform")) {
    const { layout: c, layoutId: h } = i.options;
    window.MotionCancelOptimisedAnimation(l, "transform", zt, !(c || h));
  }
  const { parent: o } = i;
  o && !o.hasCheckedOptimisedAppear && zy(o);
}
function Cy({
  attachResizeListener: i,
  defaultParent: a,
  measureScroll: l,
  checkIsScrollRoot: o,
  resetTransform: c,
}) {
  return class {
    constructor(f = {}, m = a == null ? void 0 : a()) {
      ((this.id = uT++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            this.nodes.forEach(hT),
            this.nodes.forEach(vT),
            this.nodes.forEach(xT),
            this.nodes.forEach(dT));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = f),
        (this.root = m ? m.root || m : this),
        (this.path = m ? [...m.path, m] : []),
        (this.parent = m),
        (this.depth = m ? m.depth + 1 : 0));
      for (let y = 0; y < this.path.length; y++)
        this.path[y].shouldResetTransform = !0;
      this.root === this && (this.nodes = new sT());
    }
    addEventListener(f, m) {
      return (
        this.eventHandlers.has(f) || this.eventHandlers.set(f, new Gc()),
        this.eventHandlers.get(f).add(m)
      );
    }
    notifyListeners(f, ...m) {
      const y = this.eventHandlers.get(f);
      y && y.notify(...m);
    }
    hasListeners(f) {
      return this.eventHandlers.has(f);
    }
    mount(f) {
      if (this.instance) return;
      ((this.isSVG = So(f) && !iy(f)), (this.instance = f));
      const { layoutId: m, layout: y, visualElement: g } = this.options;
      if (
        (g && !g.current && g.mount(f),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (y || m) && (this.isLayoutDirty = !0),
        i)
      ) {
        let x,
          b = 0;
        const S = () => (this.root.updateBlockedByResize = !1);
        (zt.read(() => {
          b = window.innerWidth;
        }),
          i(f, () => {
            const M = window.innerWidth;
            M !== b &&
              ((b = M),
              (this.root.updateBlockedByResize = !0),
              x && x(),
              (x = lT(S, 250)),
              uo.hasAnimatedSinceResize &&
                ((uo.hasAnimatedSinceResize = !1), this.nodes.forEach(A0)));
          }));
      }
      (m && this.root.registerSharedNode(m, this),
        this.options.animate !== !1 &&
          g &&
          (m || y) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: x,
              hasLayoutChanged: b,
              hasRelativeLayoutChanged: S,
              layout: M,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const w =
                  this.options.transition || g.getDefaultTransition() || AT,
                { onLayoutAnimationStart: C, onLayoutAnimationComplete: V } =
                  g.getProps(),
                _ = !this.targetLayout || !My(this.targetLayout, M),
                q = !b && S;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                q ||
                (b && (_ || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const H = { ...tf(w, "layout"), onPlay: C, onComplete: V };
                ((g.shouldReduceMotion || this.options.layoutRoot) &&
                  ((H.delay = 0), (H.type = !1)),
                  this.startAnimation(H),
                  this.setAnimationOrigin(x, q));
              } else
                (b || A0(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = M;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      const f = this.getStack();
      (f && f.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        Tn(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(bT),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: f } = this.options;
      return f && f.getProps().transformTemplate;
    }
    willUpdate(f = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          zy(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let x = 0; x < this.path.length; x++) {
        const b = this.path[x];
        ((b.shouldResetTransform = !0),
          (typeof b.latestValues.x == "string" ||
            typeof b.latestValues.y == "string") &&
            (b.isLayoutDirty = !0),
          b.updateScroll("snapshot"),
          b.options.layoutRoot && b.willUpdate(!1));
      }
      const { layoutId: m, layout: y } = this.options;
      if (m === void 0 && !y) return;
      const g = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = g
        ? g(this.latestValues, "")
        : void 0),
        this.updateSnapshot(),
        f && this.notifyListeners("willUpdate"));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        const y = this.updateBlockedByResize;
        (this.unblockUpdate(),
          (this.updateBlockedByResize = !1),
          this.clearAllSnapshots(),
          y && this.nodes.forEach(pT),
          this.nodes.forEach(T0));
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(w0);
        return;
      }
      ((this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(gT),
            this.nodes.forEach(yT),
            this.nodes.forEach(cT),
            this.nodes.forEach(fT))
          : this.nodes.forEach(w0),
        this.clearAllSnapshots());
      const m = fe.now();
      ((re.delta = nn(0, 1e3 / 60, m - re.timestamp)),
        (re.timestamp = m),
        (re.isProcessing = !0),
        Wu.update.process(re),
        Wu.preRender.process(re),
        Wu.render.process(re),
        (re.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), of.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(mT), this.sharedNodes.forEach(ST));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        zt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      zt.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !he(this.snapshot.measuredBox.x) &&
          !he(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let y = 0; y < this.path.length; y++) this.path[y].updateScroll();
      const f = this.layout;
      ((this.layout = this.measure(!1)),
        this.layoutVersion++,
        this.layoutCorrected || (this.layoutCorrected = Pt()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox));
      const { visualElement: m } = this.options;
      m &&
        m.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          f ? f.layoutBox : void 0,
        );
    }
    updateScroll(f = "measure") {
      let m = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === f &&
          (m = !1),
        m && this.instance)
      ) {
        const y = o(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: f,
          isRoot: y,
          offset: l(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : y,
        };
      }
    }
    resetTransform() {
      if (!c) return;
      const f =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        m = this.projectionDelta && !Ey(this.projectionDelta),
        y = this.getTransformTemplate(),
        g = y ? y(this.latestValues, "") : void 0,
        x = g !== this.prevTransformTemplateValue;
      f &&
        this.instance &&
        (m || Si(this.latestValues) || x) &&
        (c(this.instance, g),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(f = !0) {
      const m = this.measurePageBox();
      let y = this.removeElementScroll(m);
      return (
        f && (y = this.removeTransform(y)),
        ET(y),
        {
          animationId: this.root.animationId,
          measuredBox: m,
          layoutBox: y,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      var g;
      const { visualElement: f } = this.options;
      if (!f) return Pt();
      const m = f.measureViewportBox();
      if (
        !(
          ((g = this.scroll) == null ? void 0 : g.wasRoot) || this.path.some(MT)
        )
      ) {
        const { scroll: x } = this.root;
        x && (tn(m.x, x.offset.x), tn(m.y, x.offset.y));
      }
      return m;
    }
    removeElementScroll(f) {
      var y;
      const m = Pt();
      if ((Ke(m, f), (y = this.scroll) != null && y.wasRoot)) return m;
      for (let g = 0; g < this.path.length; g++) {
        const x = this.path[g],
          { scroll: b, options: S } = x;
        x !== this.root &&
          b &&
          S.layoutScroll &&
          (b.wasRoot && Ke(m, f), tn(m.x, b.offset.x), tn(m.y, b.offset.y));
      }
      return m;
    }
    applyTransform(f, m = !1, y) {
      var x, b;
      const g = y || Pt();
      Ke(g, f);
      for (let S = 0; S < this.path.length; S++) {
        const M = this.path[S];
        (!m &&
          M.options.layoutScroll &&
          M.scroll &&
          M !== M.root &&
          (tn(g.x, -M.scroll.offset.x), tn(g.y, -M.scroll.offset.y)),
          Si(M.latestValues) &&
            oo(
              g,
              M.latestValues,
              (x = M.layout) == null ? void 0 : x.layoutBox,
            ));
      }
      return (
        Si(this.latestValues) &&
          oo(
            g,
            this.latestValues,
            (b = this.layout) == null ? void 0 : b.layoutBox,
          ),
        g
      );
    }
    removeTransform(f) {
      var y;
      const m = Pt();
      Ke(m, f);
      for (let g = 0; g < this.path.length; g++) {
        const x = this.path[g];
        if (!Si(x.latestValues)) continue;
        let b;
        (x.instance &&
          (Cc(x.latestValues) && x.updateSnapshot(),
          (b = Pt()),
          Ke(b, x.measurePageBox())),
          d0(
            m,
            x.latestValues,
            (y = x.snapshot) == null ? void 0 : y.layoutBox,
            b,
          ));
      }
      return (Si(this.latestValues) && d0(m, this.latestValues), m);
    }
    setTargetDelta(f) {
      ((this.targetDelta = f),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(f) {
      this.options = {
        ...this.options,
        ...f,
        crossfade: f.crossfade !== void 0 ? f.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== re.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(f = !1) {
      var M;
      const m = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = m.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = m.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = m.isSharedProjectionDirty));
      const y = !!this.resumingFrom || this !== m;
      if (
        !(
          f ||
          (y && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          ((M = this.parent) != null && M.isProjectionDirty) ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: x, layoutId: b } = this.options;
      if (!this.layout || !(x || b)) return;
      this.resolvedRelativeTargetAt = re.timestamp;
      const S = this.getClosestProjectingParent();
      (S &&
        this.linkedParentVersion !== S.layoutVersion &&
        !S.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (this.options.layoutAnchor !== !1 && S && S.layout
            ? this.createRelativeTarget(
                S,
                this.layout.layoutBox,
                S.layout.layoutBox,
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = Pt()), (this.targetWithTransforms = Pt())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              JS(
                this.target,
                this.relativeTarget,
                this.relativeParent.target,
                this.options.layoutAnchor || void 0,
              ))
            : this.targetDelta
              ? (this.resumingFrom
                  ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                  : Ke(this.target, this.layout.layoutBox),
                fy(this.target, this.targetDelta))
              : Ke(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            this.options.layoutAnchor !== !1 &&
            S &&
            !!S.resumingFrom == !!this.resumingFrom &&
            !S.options.layoutScroll &&
            S.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(S, this.target, S.target)
              : (this.relativeParent = this.relativeTarget = void 0))));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          Cc(this.parent.latestValues) ||
          cy(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(f, m, y) {
      ((this.relativeParent = f),
        (this.linkedParentVersion = f.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = Pt()),
        (this.relativeTargetOrigin = Pt()),
        go(
          this.relativeTargetOrigin,
          m,
          y,
          this.options.layoutAnchor || void 0,
        ),
        Ke(this.relativeTarget, this.relativeTargetOrigin));
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      var w;
      const f = this.getLead(),
        m = !!this.resumingFrom || this !== f;
      let y = !0;
      if (
        ((this.isProjectionDirty ||
          ((w = this.parent) != null && w.isProjectionDirty)) &&
          (y = !1),
        m &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (y = !1),
        this.resolvedRelativeTargetAt === re.timestamp && (y = !1),
        y)
      )
        return;
      const { layout: g, layoutId: x } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(g || x))
      )
        return;
      Ke(this.layoutCorrected, this.layout.layoutBox);
      const b = this.treeScale.x,
        S = this.treeScale.y;
      (wS(this.layoutCorrected, this.treeScale, this.path, m),
        f.layout &&
          !f.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((f.target = f.layout.layoutBox), (f.targetWithTransforms = Pt())));
      const { target: M } = f;
      if (!M) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (o0(this.prevProjectionDelta.x, this.projectionDelta.x),
          o0(this.prevProjectionDelta.y, this.projectionDelta.y)),
        bs(this.projectionDelta, this.layoutCorrected, M, this.latestValues),
        (this.treeScale.x !== b ||
          this.treeScale.y !== S ||
          !v0(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !v0(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", M)));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(f = !0) {
      var m;
      if (((m = this.options.visualElement) == null || m.scheduleRender(), f)) {
        const y = this.getStack();
        y && y.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = da()),
        (this.projectionDelta = da()),
        (this.projectionDeltaWithTransform = da()));
    }
    setAnimationOrigin(f, m = !1) {
      const y = this.snapshot,
        g = y ? y.latestValues : {},
        x = { ...this.latestValues },
        b = da();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !m));
      const S = Pt(),
        M = y ? y.source : void 0,
        w = this.layout ? this.layout.source : void 0,
        C = M !== w,
        V = this.getStack(),
        _ = !V || V.members.length <= 1,
        q = !!(C && !_ && this.options.crossfade === !0 && !this.path.some(wT));
      this.animationProgress = 0;
      let H;
      ((this.mixTargetDelta = (Y) => {
        const Q = Y / 1e3;
        (E0(b.x, f.x, Q),
          E0(b.y, f.y, Q),
          this.setTargetDelta(b),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (go(
              S,
              this.layout.layoutBox,
              this.relativeParent.layout.layoutBox,
              this.options.layoutAnchor || void 0,
            ),
            TT(this.relativeTarget, this.relativeTargetOrigin, S, Q),
            H && $S(this.relativeTarget, H) && (this.isProjectionDirty = !1),
            H || (H = Pt()),
            Ke(H, this.relativeTarget)),
          C &&
            ((this.animationValues = x), eT(x, g, this.latestValues, Q, q, _)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = Q));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(f) {
      var m, y, g;
      (this.notifyListeners("animationStart"),
        (m = this.currentAnimation) == null || m.stop(),
        (g = (y = this.resumingFrom) == null ? void 0 : y.currentAnimation) ==
          null || g.stop(),
        this.pendingAnimation &&
          (Tn(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = zt.update(() => {
          ((uo.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = In(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = Dy(this.motionValue, [0, 1e3], {
              ...f,
              velocity: 0,
              isSync: !0,
              onUpdate: (x) => {
                (this.mixTargetDelta(x), f.onUpdate && f.onUpdate(x));
              },
              onStop: () => {},
              onComplete: () => {
                (f.onComplete && f.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const f = this.getStack();
      (f && f.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete"));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(rT),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const f = this.getLead();
      let {
        targetWithTransforms: m,
        target: y,
        layout: g,
        latestValues: x,
      } = f;
      if (!(!m || !y || !g)) {
        if (
          this !== f &&
          this.layout &&
          g &&
          Oy(this.options.animationType, this.layout.layoutBox, g.layoutBox)
        ) {
          y = this.target || Pt();
          const b = he(this.layout.layoutBox.x);
          ((y.x.min = f.target.x.min), (y.x.max = y.x.min + b));
          const S = he(this.layout.layoutBox.y);
          ((y.y.min = f.target.y.min), (y.y.max = y.y.min + S));
        }
        (Ke(m, y),
          oo(m, x),
          bs(this.projectionDeltaWithTransform, this.layoutCorrected, m, x));
      }
    }
    registerSharedNode(f, m) {
      (this.sharedNodes.has(f) || this.sharedNodes.set(f, new oT()),
        this.sharedNodes.get(f).add(m));
      const g = m.options.initialPromotionConfig;
      m.promote({
        transition: g ? g.transition : void 0,
        preserveFollowOpacity:
          g && g.shouldPreserveFollowOpacity
            ? g.shouldPreserveFollowOpacity(m)
            : void 0,
      });
    }
    isLead() {
      const f = this.getStack();
      return f ? f.lead === this : !0;
    }
    getLead() {
      var m;
      const { layoutId: f } = this.options;
      return f
        ? ((m = this.getStack()) == null ? void 0 : m.lead) || this
        : this;
    }
    getPrevLead() {
      var m;
      const { layoutId: f } = this.options;
      return f ? ((m = this.getStack()) == null ? void 0 : m.prevLead) : void 0;
    }
    getStack() {
      const { layoutId: f } = this.options;
      if (f) return this.root.sharedNodes.get(f);
    }
    promote({ needsReset: f, transition: m, preserveFollowOpacity: y } = {}) {
      const g = this.getStack();
      (g && g.promote(this, y),
        f && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        m && this.setOptions({ transition: m }));
    }
    relegate() {
      const f = this.getStack();
      return f ? f.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: f } = this.options;
      if (!f) return;
      let m = !1;
      const { latestValues: y } = f;
      if (
        ((y.z ||
          y.rotate ||
          y.rotateX ||
          y.rotateY ||
          y.rotateZ ||
          y.skewX ||
          y.skewY) &&
          (m = !0),
        !m)
      )
        return;
      const g = {};
      y.z && sc("z", f, g, this.animationValues);
      for (let x = 0; x < ac.length; x++)
        (sc(`rotate${ac[x]}`, f, g, this.animationValues),
          sc(`skew${ac[x]}`, f, g, this.animationValues));
      f.render();
      for (const x in g)
        (f.setStaticValue(x, g[x]),
          this.animationValues && (this.animationValues[x] = g[x]));
      f.scheduleRender();
    }
    applyProjectionStyles(f, m) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        f.visibility = "hidden";
        return;
      }
      const y = this.getTransformTemplate();
      if (this.needsReset) {
        ((this.needsReset = !1),
          (f.visibility = ""),
          (f.opacity = ""),
          (f.pointerEvents = ro(m == null ? void 0 : m.pointerEvents) || ""),
          (f.transform = y ? y(this.latestValues, "") : "none"));
        return;
      }
      const g = this.getLead();
      if (!this.projectionDelta || !this.layout || !g.target) {
        (this.options.layoutId &&
          ((f.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (f.pointerEvents = ro(m == null ? void 0 : m.pointerEvents) || "")),
          this.hasProjected &&
            !Si(this.latestValues) &&
            ((f.transform = y ? y({}, "") : "none"), (this.hasProjected = !1)));
        return;
      }
      f.visibility = "";
      const x = g.animationValues || g.latestValues;
      this.applyTransformsToTarget();
      let b = IS(this.projectionDeltaWithTransform, this.treeScale, x);
      (y && (b = y(x, b)), (f.transform = b));
      const { x: S, y: M } = this.projectionDelta;
      ((f.transformOrigin = `${S.origin * 100}% ${M.origin * 100}% 0`),
        g.animationValues
          ? (f.opacity =
              g === this
                ? (x.opacity ?? this.latestValues.opacity ?? 1)
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : x.opacityExit)
          : (f.opacity =
              g === this
                ? x.opacity !== void 0
                  ? x.opacity
                  : ""
                : x.opacityExit !== void 0
                  ? x.opacityExit
                  : 0));
      for (const w in Rc) {
        if (x[w] === void 0) continue;
        const { correct: C, applyTo: V, isCSSVariable: _ } = Rc[w],
          q = b === "none" ? x[w] : C(x[w], g);
        if (V) {
          const H = V.length;
          for (let Y = 0; Y < H; Y++) f[V[Y]] = q;
        } else
          _ ? (this.options.visualElement.renderState.vars[w] = q) : (f[w] = q);
      }
      this.options.layoutId &&
        (f.pointerEvents =
          g === this ? ro(m == null ? void 0 : m.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((f) => {
        var m;
        return (m = f.currentAnimation) == null ? void 0 : m.stop();
      }),
        this.root.nodes.forEach(T0),
        this.root.sharedNodes.clear());
    }
  };
}
function cT(i) {
  i.updateLayout();
}
function fT(i) {
  var l;
  const a = ((l = i.resumeFrom) == null ? void 0 : l.snapshot) || i.snapshot;
  if (i.isLead() && i.layout && a && i.hasListeners("didUpdate")) {
    const { layoutBox: o, measuredBox: c } = i.layout,
      { animationType: h } = i.options,
      f = a.source !== i.layout.source;
    if (h === "size")
      Ie((b) => {
        const S = f ? a.measuredBox[b] : a.layoutBox[b],
          M = he(S);
        ((S.min = o[b].min), (S.max = S.min + M));
      });
    else if (h === "x" || h === "y") {
      const b = h === "x" ? "y" : "x";
      Vc(f ? a.measuredBox[b] : a.layoutBox[b], o[b]);
    } else
      Oy(h, a.layoutBox, o) &&
        Ie((b) => {
          const S = f ? a.measuredBox[b] : a.layoutBox[b],
            M = he(o[b]);
          ((S.max = S.min + M),
            i.relativeTarget &&
              !i.currentAnimation &&
              ((i.isProjectionDirty = !0),
              (i.relativeTarget[b].max = i.relativeTarget[b].min + M)));
        });
    const m = da();
    bs(m, o, a.layoutBox);
    const y = da();
    f ? bs(y, i.applyTransform(c, !0), a.measuredBox) : bs(y, o, a.layoutBox);
    const g = !Ey(m);
    let x = !1;
    if (!i.resumeFrom) {
      const b = i.getClosestProjectingParent();
      if (b && !b.resumeFrom) {
        const { snapshot: S, layout: M } = b;
        if (S && M) {
          const w = i.options.layoutAnchor || void 0,
            C = Pt();
          go(C, a.layoutBox, S.layoutBox, w);
          const V = Pt();
          (go(V, o, M.layoutBox, w),
            My(C, V) || (x = !0),
            b.options.layoutRoot &&
              ((i.relativeTarget = V),
              (i.relativeTargetOrigin = C),
              (i.relativeParent = b)));
        }
      }
    }
    i.notifyListeners("didUpdate", {
      layout: o,
      snapshot: a,
      delta: y,
      layoutDelta: m,
      hasLayoutChanged: g,
      hasRelativeLayoutChanged: x,
    });
  } else if (i.isLead()) {
    const { onExitComplete: o } = i.options;
    o && o();
  }
  i.options.transition = void 0;
}
function hT(i) {
  i.parent &&
    (i.isProjecting() || (i.isProjectionDirty = i.parent.isProjectionDirty),
    i.isSharedProjectionDirty ||
      (i.isSharedProjectionDirty = !!(
        i.isProjectionDirty ||
        i.parent.isProjectionDirty ||
        i.parent.isSharedProjectionDirty
      )),
    i.isTransformDirty || (i.isTransformDirty = i.parent.isTransformDirty));
}
function dT(i) {
  i.isProjectionDirty = i.isSharedProjectionDirty = i.isTransformDirty = !1;
}
function mT(i) {
  i.clearSnapshot();
}
function T0(i) {
  i.clearMeasurements();
}
function pT(i) {
  ((i.isLayoutDirty = !0), i.updateLayout());
}
function w0(i) {
  i.isLayoutDirty = !1;
}
function gT(i) {
  i.isAnimationBlocked &&
    i.layout &&
    !i.isLayoutDirty &&
    ((i.snapshot = i.layout), (i.isLayoutDirty = !0));
}
function yT(i) {
  const { visualElement: a } = i.options;
  (a && a.getProps().onBeforeLayoutMeasure && a.notify("BeforeLayoutMeasure"),
    i.resetTransform());
}
function A0(i) {
  (i.finishAnimation(),
    (i.targetDelta = i.relativeTarget = i.target = void 0),
    (i.isProjectionDirty = !0));
}
function vT(i) {
  i.resolveTargetDelta();
}
function xT(i) {
  i.calcProjection();
}
function bT(i) {
  i.resetSkewAndRotation();
}
function ST(i) {
  i.removeLeadSnapshot();
}
function E0(i, a, l) {
  ((i.translate = Rt(a.translate, 0, l)),
    (i.scale = Rt(a.scale, 1, l)),
    (i.origin = a.origin),
    (i.originPoint = a.originPoint));
}
function M0(i, a, l, o) {
  ((i.min = Rt(a.min, l.min, o)), (i.max = Rt(a.max, l.max, o)));
}
function TT(i, a, l, o) {
  (M0(i.x, a.x, l.x, o), M0(i.y, a.y, l.y, o));
}
function wT(i) {
  return i.animationValues && i.animationValues.opacityExit !== void 0;
}
const AT = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  N0 = (i) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(i),
  j0 = N0("applewebkit/") && !N0("chrome/") ? Math.round : Ye;
function D0(i) {
  ((i.min = j0(i.min)), (i.max = j0(i.max)));
}
function ET(i) {
  (D0(i.x), D0(i.y));
}
function Oy(i, a, l) {
  return (
    i === "position" || (i === "preserve-aspect" && !ZS(y0(a), y0(l), 0.2))
  );
}
function MT(i) {
  var a;
  return i !== i.root && ((a = i.scroll) == null ? void 0 : a.wasRoot);
}
const NT = Cy({
    attachResizeListener: (i, a) => Ms(i, "resize", a),
    measureScroll: () => {
      var i, a;
      return {
        x:
          document.documentElement.scrollLeft ||
          ((i = document.body) == null ? void 0 : i.scrollLeft) ||
          0,
        y:
          document.documentElement.scrollTop ||
          ((a = document.body) == null ? void 0 : a.scrollTop) ||
          0,
      };
    },
    checkIsScrollRoot: () => !0,
  }),
  lc = { current: void 0 },
  Ry = Cy({
    measureScroll: (i) => ({ x: i.scrollLeft, y: i.scrollTop }),
    defaultParent: () => {
      if (!lc.current) {
        const i = new NT({});
        (i.mount(window), i.setOptions({ layoutScroll: !0 }), (lc.current = i));
      }
      return lc.current;
    },
    resetTransform: (i, a) => {
      i.style.transform = a !== void 0 ? a : "none";
    },
    checkIsScrollRoot: (i) => window.getComputedStyle(i).position === "fixed",
  }),
  Ao = G.createContext({
    transformPagePoint: (i) => i,
    isStatic: !1,
    reducedMotion: "never",
  });
function z0(i, a) {
  if (typeof i == "function") return i(a);
  i != null && (i.current = a);
}
function jT(...i) {
  return (a) => {
    let l = !1;
    const o = i.map((c) => {
      const h = z0(c, a);
      return (!l && typeof h == "function" && (l = !0), h);
    });
    if (l)
      return () => {
        for (let c = 0; c < o.length; c++) {
          const h = o[c];
          typeof h == "function" ? h() : z0(i[c], null);
        }
      };
  };
}
function DT(...i) {
  return G.useCallback(jT(...i), i);
}
class zT extends G.Component {
  getSnapshotBeforeUpdate(a) {
    const l = this.props.childRef.current;
    if (
      io(l) &&
      a.isPresent &&
      !this.props.isPresent &&
      this.props.pop !== !1
    ) {
      const o = l.offsetParent,
        c = (io(o) && o.offsetWidth) || 0,
        h = (io(o) && o.offsetHeight) || 0,
        f = getComputedStyle(l),
        m = this.props.sizeRef.current;
      ((m.height = parseFloat(f.height)),
        (m.width = parseFloat(f.width)),
        (m.top = l.offsetTop),
        (m.left = l.offsetLeft),
        (m.right = c - m.width - m.left),
        (m.bottom = h - m.height - m.top));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function CT({
  children: i,
  isPresent: a,
  anchorX: l,
  anchorY: o,
  root: c,
  pop: h,
}) {
  var S;
  const f = G.useId(),
    m = G.useRef(null),
    y = G.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
    { nonce: g } = G.useContext(Ao),
    x =
      ((S = i.props) == null ? void 0 : S.ref) ?? (i == null ? void 0 : i.ref),
    b = DT(m, x);
  return (
    G.useInsertionEffect(() => {
      const {
        width: M,
        height: w,
        top: C,
        left: V,
        right: _,
        bottom: q,
      } = y.current;
      if (a || h === !1 || !m.current || !M || !w) return;
      const H = l === "left" ? `left: ${V}` : `right: ${_}`,
        Y = o === "bottom" ? `bottom: ${q}` : `top: ${C}`;
      m.current.dataset.motionPopId = f;
      const Q = document.createElement("style");
      g && (Q.nonce = g);
      const nt = c ?? document.head;
      return (
        nt.appendChild(Q),
        Q.sheet &&
          Q.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${M}px !important;
            height: ${w}px !important;
            ${H}px !important;
            ${Y}px !important;
          }
        `),
        () => {
          var J;
          ((J = m.current) == null || J.removeAttribute("data-motion-pop-id"),
            nt.contains(Q) && nt.removeChild(Q));
        }
      );
    }, [a]),
    p.jsx(zT, {
      isPresent: a,
      childRef: m,
      sizeRef: y,
      pop: h,
      children: h === !1 ? i : G.cloneElement(i, { ref: b }),
    })
  );
}
const OT = ({
  children: i,
  initial: a,
  isPresent: l,
  onExitComplete: o,
  custom: c,
  presenceAffectsLayout: h,
  mode: f,
  anchorX: m,
  anchorY: y,
  root: g,
}) => {
  const x = Ns(RT),
    b = G.useId();
  let S = !0,
    M = G.useMemo(
      () => (
        (S = !1),
        {
          id: b,
          initial: a,
          isPresent: l,
          custom: c,
          onExitComplete: (w) => {
            x.set(w, !0);
            for (const C of x.values()) if (!C) return;
            o && o();
          },
          register: (w) => (x.set(w, !1), () => x.delete(w)),
        }
      ),
      [l, x, o],
    );
  return (
    h && S && (M = { ...M }),
    G.useMemo(() => {
      x.forEach((w, C) => x.set(C, !1));
    }, [l]),
    G.useEffect(() => {
      !l && !x.size && o && o();
    }, [l]),
    (i = p.jsx(CT, {
      pop: f === "popLayout",
      isPresent: l,
      anchorX: m,
      anchorY: y,
      root: g,
      children: i,
    })),
    p.jsx(vo.Provider, { value: M, children: i })
  );
};
function RT() {
  return new Map();
}
function Vy(i = !0) {
  const a = G.useContext(vo);
  if (a === null) return [!0, null];
  const { isPresent: l, onExitComplete: o, register: c } = a,
    h = G.useId();
  G.useEffect(() => {
    if (i) return c(h);
  }, [i]);
  const f = G.useCallback(() => i && o && o(h), [h, o, i]);
  return !l && o ? [!1, f] : [!0];
}
const Il = (i) => i.key || "";
function C0(i) {
  const a = [];
  return (
    G.Children.forEach(i, (l) => {
      G.isValidElement(l) && a.push(l);
    }),
    a
  );
}
const Cs = ({
    children: i,
    custom: a,
    initial: l = !0,
    onExitComplete: o,
    presenceAffectsLayout: c = !0,
    mode: h = "sync",
    propagate: f = !1,
    anchorX: m = "left",
    anchorY: y = "top",
    root: g,
  }) => {
    const [x, b] = Vy(f),
      S = G.useMemo(() => C0(i), [i]),
      M = f && !x ? [] : S.map(Il),
      w = G.useRef(!0),
      C = G.useRef(S),
      V = Ns(() => new Map()),
      _ = G.useRef(new Set()),
      [q, H] = G.useState(S),
      [Y, Q] = G.useState(S);
    Hc(() => {
      ((w.current = !1), (C.current = S));
      for (let F = 0; F < Y.length; F++) {
        const W = Il(Y[F]);
        M.includes(W)
          ? (V.delete(W), _.current.delete(W))
          : V.get(W) !== !0 && V.set(W, !1);
      }
    }, [Y, M.length, M.join("-")]);
    const nt = [];
    if (S !== q) {
      let F = [...S];
      for (let W = 0; W < Y.length; W++) {
        const tt = Y[W],
          ot = Il(tt);
        M.includes(ot) || (F.splice(W, 0, tt), nt.push(tt));
      }
      return (h === "wait" && nt.length && (F = nt), Q(C0(F)), H(S), null);
    }
    const { forceRender: J } = G.useContext(Uc);
    return p.jsx(p.Fragment, {
      children: Y.map((F) => {
        const W = Il(F),
          tt = f && !x ? !1 : S === Y || M.includes(W),
          ot = () => {
            if (_.current.has(W)) return;
            if (V.has(W)) (_.current.add(W), V.set(W, !0));
            else return;
            let yt = !0;
            (V.forEach((Bt) => {
              Bt || (yt = !1);
            }),
              yt &&
                (J == null || J(),
                Q(C.current),
                f && (b == null || b()),
                o && o()));
          };
        return p.jsx(
          OT,
          {
            isPresent: tt,
            initial: !w.current || l ? void 0 : !1,
            custom: a,
            presenceAffectsLayout: c,
            mode: h,
            root: g,
            onExitComplete: tt ? void 0 : ot,
            anchorX: m,
            anchorY: y,
            children: F,
          },
          W,
        );
      }),
    });
  },
  _y = G.createContext({ strict: !1 }),
  O0 = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let R0 = !1;
function VT() {
  if (R0) return;
  const i = {};
  for (const a in O0) i[a] = { isEnabled: (l) => O0[a].some((o) => !!l[o]) };
  (ly(i), (R0 = !0));
}
function Ly() {
  return (VT(), bS());
}
function _T(i) {
  const a = Ly();
  for (const l in i) a[l] = { ...a[l], ...i[l] };
  ly(a);
}
const LT = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport",
]);
function yo(i) {
  return (
    i.startsWith("while") ||
    (i.startsWith("drag") && i !== "draggable") ||
    i.startsWith("layout") ||
    i.startsWith("onTap") ||
    i.startsWith("onPan") ||
    i.startsWith("onLayout") ||
    LT.has(i)
  );
}
let By = (i) => !yo(i);
function BT(i) {
  typeof i == "function" && (By = (a) => (a.startsWith("on") ? !yo(a) : i(a)));
}
try {
  BT(require("@emotion/is-prop-valid").default);
} catch {}
function kT(i, a, l) {
  const o = {};
  for (const c in i)
    (c === "values" && typeof i.values == "object") ||
      te(i[c]) ||
      ((By(c) ||
        (l === !0 && yo(c)) ||
        (!a && !yo(c)) ||
        (i.draggable && c.startsWith("onDrag"))) &&
        (o[c] = i[c]));
  return o;
}
const Eo = G.createContext({});
function UT(i, a) {
  if (wo(i)) {
    const { initial: l, animate: o } = i;
    return {
      initial: l === !1 || Es(l) ? l : void 0,
      animate: Es(o) ? o : void 0,
    };
  }
  return i.inherit !== !1 ? a : {};
}
function HT(i) {
  const { initial: a, animate: l } = UT(i, G.useContext(Eo));
  return G.useMemo(() => ({ initial: a, animate: l }), [V0(a), V0(l)]);
}
function V0(i) {
  return Array.isArray(i) ? i.join(" ") : i;
}
const df = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function ky(i, a, l) {
  for (const o in a) !te(a[o]) && !my(o, l) && (i[o] = a[o]);
}
function qT({ transformTemplate: i }, a) {
  return G.useMemo(() => {
    const l = df();
    return (ff(l, a, i), Object.assign({}, l.vars, l.style));
  }, [a]);
}
function YT(i, a) {
  const l = i.style || {},
    o = {};
  return (ky(o, l, i), Object.assign(o, qT(i, a)), o);
}
function GT(i, a) {
  const l = {},
    o = YT(i, a);
  return (
    i.drag &&
      i.dragListener !== !1 &&
      ((l.draggable = !1),
      (o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none"),
      (o.touchAction =
        i.drag === !0 ? "none" : `pan-${i.drag === "x" ? "y" : "x"}`)),
    i.tabIndex === void 0 &&
      (i.onTap || i.onTapStart || i.whileTap) &&
      (l.tabIndex = 0),
    (l.style = o),
    l
  );
}
const Uy = () => ({ ...df(), attrs: {} });
function XT(i, a, l, o) {
  const c = G.useMemo(() => {
    const h = Uy();
    return (
      gy(h, a, vy(o), i.transformTemplate, i.style),
      { ...h.attrs, style: { ...h.style } }
    );
  }, [a]);
  if (i.style) {
    const h = {};
    (ky(h, i.style, i), (c.style = { ...h, ...c.style }));
  }
  return c;
}
const QT = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function mf(i) {
  return typeof i != "string" || i.includes("-")
    ? !1
    : !!(QT.indexOf(i) > -1 || /[A-Z]/u.test(i));
}
function KT(i, a, l, { latestValues: o }, c, h = !1, f) {
  const y = ((f ?? mf(i)) ? XT : GT)(a, o, c, i),
    g = kT(a, typeof i == "string", h),
    x = i !== G.Fragment ? { ...g, ...y, ref: l } : {},
    { children: b } = a,
    S = G.useMemo(() => (te(b) ? b.get() : b), [b]);
  return G.createElement(i, { ...x, children: S });
}
function ZT({ scrapeMotionValuesFromProps: i, createRenderState: a }, l, o, c) {
  return { latestValues: JT(l, o, c, i), renderState: a() };
}
function JT(i, a, l, o) {
  const c = {},
    h = o(i, {});
  for (const S in h) c[S] = ro(h[S]);
  let { initial: f, animate: m } = i;
  const y = wo(i),
    g = ay(i);
  a &&
    g &&
    !y &&
    i.inherit !== !1 &&
    (f === void 0 && (f = a.initial), m === void 0 && (m = a.animate));
  let x = l ? l.initial === !1 : !1;
  x = x || f === !1;
  const b = x ? m : f;
  if (b && typeof b != "boolean" && !To(b)) {
    const S = Array.isArray(b) ? b : [b];
    for (let M = 0; M < S.length; M++) {
      const w = nf(i, S[M]);
      if (w) {
        const { transitionEnd: C, transition: V, ..._ } = w;
        for (const q in _) {
          let H = _[q];
          if (Array.isArray(H)) {
            const Y = x ? H.length - 1 : 0;
            H = H[Y];
          }
          H !== null && (c[q] = H);
        }
        for (const q in C) c[q] = C[q];
      }
    }
  }
  return c;
}
const Hy = (i) => (a, l) => {
    const o = G.useContext(Eo),
      c = G.useContext(vo),
      h = () => ZT(i, a, o, c);
    return l ? h() : Ns(h);
  },
  FT = Hy({ scrapeMotionValuesFromProps: hf, createRenderState: df }),
  WT = Hy({ scrapeMotionValuesFromProps: xy, createRenderState: Uy }),
  PT = Symbol.for("motionComponentSymbol");
function $T(i, a, l) {
  const o = G.useRef(l);
  G.useInsertionEffect(() => {
    o.current = l;
  });
  const c = G.useRef(null);
  return G.useCallback(
    (h) => {
      var m;
      h && ((m = i.onMount) == null || m.call(i, h));
      const f = o.current;
      if (typeof f == "function")
        if (h) {
          const y = f(h);
          typeof y == "function" && (c.current = y);
        } else c.current ? (c.current(), (c.current = null)) : f(h);
      else f && (f.current = h);
      a && (h ? a.mount(h) : a.unmount());
    },
    [a],
  );
}
const qy = G.createContext({});
function ca(i) {
  return (
    i &&
    typeof i == "object" &&
    Object.prototype.hasOwnProperty.call(i, "current")
  );
}
function IT(i, a, l, o, c, h) {
  var H, Y;
  const { visualElement: f } = G.useContext(Eo),
    m = G.useContext(_y),
    y = G.useContext(vo),
    g = G.useContext(Ao),
    x = g.reducedMotion,
    b = g.skipAnimations,
    S = G.useRef(null),
    M = G.useRef(!1);
  ((o = o || m.renderer),
    !S.current &&
      o &&
      ((S.current = o(i, {
        visualState: a,
        parent: f,
        props: l,
        presenceContext: y,
        blockInitialAnimation: y ? y.initial === !1 : !1,
        reducedMotionConfig: x,
        skipAnimations: b,
        isSVG: h,
      })),
      M.current && S.current && (S.current.manuallyAnimateOnMount = !0)));
  const w = S.current,
    C = G.useContext(qy);
  w &&
    !w.projection &&
    c &&
    (w.type === "html" || w.type === "svg") &&
    tw(S.current, l, c, C);
  const V = G.useRef(!1);
  G.useInsertionEffect(() => {
    w && V.current && w.update(l, y);
  });
  const _ = l[Kg],
    q = G.useRef(
      !!_ &&
        typeof window < "u" &&
        !((H = window.MotionHandoffIsComplete) != null && H.call(window, _)) &&
        ((Y = window.MotionHasOptimisedAnimation) == null
          ? void 0
          : Y.call(window, _)),
    );
  return (
    Hc(() => {
      ((M.current = !0),
        w &&
          ((V.current = !0),
          (window.MotionIsMounted = !0),
          w.updateFeatures(),
          w.scheduleRenderMicrotask(),
          q.current && w.animationState && w.animationState.animateChanges()));
    }),
    G.useEffect(() => {
      w &&
        (!q.current && w.animationState && w.animationState.animateChanges(),
        q.current &&
          (queueMicrotask(() => {
            var Q;
            (Q = window.MotionHandoffMarkAsComplete) == null ||
              Q.call(window, _);
          }),
          (q.current = !1)),
        (w.enteringChildren = void 0));
    }),
    w
  );
}
function tw(i, a, l, o) {
  const {
    layoutId: c,
    layout: h,
    drag: f,
    dragConstraints: m,
    layoutScroll: y,
    layoutRoot: g,
    layoutAnchor: x,
    layoutCrossfade: b,
  } = a;
  ((i.projection = new l(
    i.latestValues,
    a["data-framer-portal-id"] ? void 0 : Yy(i.parent),
  )),
    i.projection.setOptions({
      layoutId: c,
      layout: h,
      alwaysMeasureLayout: !!f || (m && ca(m)),
      visualElement: i,
      animationType: typeof h == "string" ? h : "both",
      initialPromotionConfig: o,
      crossfade: b,
      layoutScroll: y,
      layoutRoot: g,
      layoutAnchor: x,
    }));
}
function Yy(i) {
  if (i) return i.options.allowProjection !== !1 ? i.projection : Yy(i.parent);
}
function oc(i, { forwardMotionProps: a = !1, type: l } = {}, o, c) {
  o && _T(o);
  const h = l ? l === "svg" : mf(i),
    f = h ? WT : FT;
  function m(g, x) {
    let b;
    const S = { ...G.useContext(Ao), ...g, layoutId: ew(g) },
      { isStatic: M } = S,
      w = HT(g),
      C = f(g, M);
    if (!M && typeof window < "u") {
      nw();
      const V = iw(S);
      ((b = V.MeasureLayout),
        (w.visualElement = IT(i, C, S, c, V.ProjectionNode, h)));
    }
    return p.jsxs(Eo.Provider, {
      value: w,
      children: [
        b && w.visualElement
          ? p.jsx(b, { visualElement: w.visualElement, ...S })
          : null,
        KT(i, g, $T(C, w.visualElement, x), C, M, a, h),
      ],
    });
  }
  m.displayName = `motion.${typeof i == "string" ? i : `create(${i.displayName ?? i.name ?? ""})`}`;
  const y = G.forwardRef(m);
  return ((y[PT] = i), y);
}
function ew({ layoutId: i }) {
  const a = G.useContext(Uc).id;
  return a && i !== void 0 ? a + "-" + i : i;
}
function nw(i, a) {
  G.useContext(_y).strict;
}
function iw(i) {
  const a = Ly(),
    { drag: l, layout: o } = a;
  if (!l && !o) return {};
  const c = { ...l, ...o };
  return {
    MeasureLayout:
      (l != null && l.isEnabled(i)) || (o != null && o.isEnabled(i))
        ? c.MeasureLayout
        : void 0,
    ProjectionNode: c.ProjectionNode,
  };
}
function aw(i, a) {
  if (typeof Proxy > "u") return oc;
  const l = new Map(),
    o = (h, f) => oc(h, f, i, a),
    c = (h, f) => o(h, f);
  return new Proxy(c, {
    get: (h, f) =>
      f === "create"
        ? o
        : (l.has(f) || l.set(f, oc(f, void 0, i, a)), l.get(f)),
  });
}
const sw = (i, a) =>
  (a.isSVG ?? mf(i))
    ? new by(a)
    : new py(a, { allowProjection: i !== G.Fragment });
class lw extends ti {
  constructor(a) {
    (super(a), a.animationState || (a.animationState = qS(a)));
  }
  updateAnimationControlsSubscription() {
    const { animate: a } = this.node.getProps();
    To(a) && (this.unmountControls = a.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: a } = this.node.getProps(),
      { animate: l } = this.node.prevProps || {};
    a !== l && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var a;
    (this.node.animationState.reset(),
      (a = this.unmountControls) == null || a.call(this));
  }
}
let ow = 0;
class rw extends ti {
  constructor() {
    (super(...arguments), (this.id = ow++), (this.isExitComplete = !1));
  }
  update() {
    var h;
    if (!this.node.presenceContext) return;
    const { isPresent: a, onExitComplete: l } = this.node.presenceContext,
      { isPresent: o } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || a === o) return;
    if (a && o === !1) {
      if (this.isExitComplete) {
        const { initial: f, custom: m } = this.node.getProps();
        if (typeof f == "string") {
          const y = Ei(this.node, f, m);
          if (y) {
            const { transition: g, transitionEnd: x, ...b } = y;
            for (const S in b)
              (h = this.node.getValue(S)) == null || h.jump(b[S]);
          }
        }
        (this.node.animationState.reset(),
          this.node.animationState.animateChanges());
      } else this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const c = this.node.animationState.setActive("exit", !a);
    l &&
      !a &&
      c.then(() => {
        ((this.isExitComplete = !0), l(this.id));
      });
  }
  mount() {
    const { register: a, onExitComplete: l } = this.node.presenceContext || {};
    (l && l(this.id), a && (this.unmount = a(this.id)));
  }
  unmount() {}
}
const uw = { animation: { Feature: lw }, exit: { Feature: rw } };
function Os(i) {
  return { point: { x: i.pageX, y: i.pageY } };
}
const cw = (i) => (a) => rf(a) && i(a, Os(a));
function Ss(i, a, l, o) {
  return Ms(i, a, cw(l), o);
}
const Gy = ({ current: i }) => (i ? i.ownerDocument.defaultView : null),
  _0 = (i, a) => Math.abs(i - a);
function fw(i, a) {
  const l = _0(i.x, a.x),
    o = _0(i.y, a.y);
  return Math.sqrt(l ** 2 + o ** 2);
}
const L0 = new Set(["auto", "scroll"]);
class Xy {
  constructor(
    a,
    l,
    {
      transformPagePoint: o,
      contextWindow: c = window,
      dragSnapToOrigin: h = !1,
      distanceThreshold: f = 3,
      element: m,
    } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.lastRawMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (M) => {
        this.handleScroll(M.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        this.lastRawMoveEventInfo &&
          (this.lastMoveEventInfo = to(
            this.lastRawMoveEventInfo,
            this.transformPagePoint,
          ));
        const M = rc(this.lastMoveEventInfo, this.history),
          w = this.startEvent !== null,
          C = fw(M.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!w && !C) return;
        const { point: V } = M,
          { timestamp: _ } = re;
        this.history.push({ ...V, timestamp: _ });
        const { onStart: q, onMove: H } = this.handlers;
        (w ||
          (q && q(this.lastMoveEvent, M),
          (this.startEvent = this.lastMoveEvent)),
          H && H(this.lastMoveEvent, M));
      }),
      (this.handlePointerMove = (M, w) => {
        ((this.lastMoveEvent = M),
          (this.lastRawMoveEventInfo = w),
          (this.lastMoveEventInfo = to(w, this.transformPagePoint)),
          zt.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (M, w) => {
        this.end();
        const { onEnd: C, onSessionEnd: V, resumeAnimation: _ } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && _ && _(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const q = rc(
          M.type === "pointercancel"
            ? this.lastMoveEventInfo
            : to(w, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && C && C(M, q), V && V(M, q));
      }),
      !rf(a))
    )
      return;
    ((this.dragSnapToOrigin = h),
      (this.handlers = l),
      (this.transformPagePoint = o),
      (this.distanceThreshold = f),
      (this.contextWindow = c || window));
    const y = Os(a),
      g = to(y, this.transformPagePoint),
      { point: x } = g,
      { timestamp: b } = re;
    this.history = [{ ...x, timestamp: b }];
    const { onSessionStart: S } = l;
    (S && S(a, rc(g, this.history)),
      (this.removeListeners = js(
        Ss(this.contextWindow, "pointermove", this.handlePointerMove),
        Ss(this.contextWindow, "pointerup", this.handlePointerUp),
        Ss(this.contextWindow, "pointercancel", this.handlePointerUp),
      )),
      m && this.startScrollTracking(m));
  }
  startScrollTracking(a) {
    let l = a.parentElement;
    for (; l; ) {
      const o = getComputedStyle(l);
      ((L0.has(o.overflowX) || L0.has(o.overflowY)) &&
        this.scrollPositions.set(l, { x: l.scrollLeft, y: l.scrollTop }),
        (l = l.parentElement));
    }
    (this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, { capture: !0 }),
      window.addEventListener("scroll", this.onWindowScroll),
      (this.removeScrollListeners = () => {
        (window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll));
      }));
  }
  handleScroll(a) {
    const l = this.scrollPositions.get(a);
    if (!l) return;
    const o = a === window,
      c = o
        ? { x: window.scrollX, y: window.scrollY }
        : { x: a.scrollLeft, y: a.scrollTop },
      h = { x: c.x - l.x, y: c.y - l.y };
    (h.x === 0 && h.y === 0) ||
      (o
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += h.x),
          (this.lastMoveEventInfo.point.y += h.y))
        : this.history.length > 0 &&
          ((this.history[0].x -= h.x), (this.history[0].y -= h.y)),
      this.scrollPositions.set(a, c),
      zt.update(this.updatePoint, !0));
  }
  updateHandlers(a) {
    this.handlers = a;
  }
  end() {
    (this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      Tn(this.updatePoint));
  }
}
function to(i, a) {
  return a ? { point: a(i.point) } : i;
}
function B0(i, a) {
  return { x: i.x - a.x, y: i.y - a.y };
}
function rc({ point: i }, a) {
  return {
    point: i,
    delta: B0(i, Qy(a)),
    offset: B0(i, hw(a)),
    velocity: dw(a, 0.1),
  };
}
function hw(i) {
  return i[0];
}
function Qy(i) {
  return i[i.length - 1];
}
function dw(i, a) {
  if (i.length < 2) return { x: 0, y: 0 };
  let l = i.length - 1,
    o = null;
  const c = Qy(i);
  for (; l >= 0 && ((o = i[l]), !(c.timestamp - o.timestamp > be(a))); ) l--;
  if (!o) return { x: 0, y: 0 };
  o === i[0] &&
    i.length > 2 &&
    c.timestamp - o.timestamp > be(a) * 2 &&
    (o = i[1]);
  const h = qe(c.timestamp - o.timestamp);
  if (h === 0) return { x: 0, y: 0 };
  const f = { x: (c.x - o.x) / h, y: (c.y - o.y) / h };
  return (f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f);
}
function mw(i, { min: a, max: l }, o) {
  return (
    a !== void 0 && i < a
      ? (i = o ? Rt(a, i, o.min) : Math.max(i, a))
      : l !== void 0 && i > l && (i = o ? Rt(l, i, o.max) : Math.min(i, l)),
    i
  );
}
function k0(i, a, l) {
  return {
    min: a !== void 0 ? i.min + a : void 0,
    max: l !== void 0 ? i.max + l - (i.max - i.min) : void 0,
  };
}
function pw(i, { top: a, left: l, bottom: o, right: c }) {
  return { x: k0(i.x, l, c), y: k0(i.y, a, o) };
}
function U0(i, a) {
  let l = a.min - i.min,
    o = a.max - i.max;
  return (
    a.max - a.min < i.max - i.min && ([l, o] = [o, l]),
    { min: l, max: o }
  );
}
function gw(i, a) {
  return { x: U0(i.x, a.x), y: U0(i.y, a.y) };
}
function yw(i, a) {
  let l = 0.5;
  const o = he(i),
    c = he(a);
  return (
    c > o
      ? (l = pa(a.min, a.max - o, i.min))
      : o > c && (l = pa(i.min, i.max - c, a.min)),
    nn(0, 1, l)
  );
}
function vw(i, a) {
  const l = {};
  return (
    a.min !== void 0 && (l.min = a.min - i.min),
    a.max !== void 0 && (l.max = a.max - i.min),
    l
  );
}
const _c = 0.35;
function xw(i = _c) {
  return (
    i === !1 ? (i = 0) : i === !0 && (i = _c),
    { x: H0(i, "left", "right"), y: H0(i, "top", "bottom") }
  );
}
function H0(i, a, l) {
  return { min: q0(i, a), max: q0(i, l) };
}
function q0(i, a) {
  return typeof i == "number" ? i : i[a] || 0;
}
const bw = new WeakMap();
class Sw {
  constructor(a) {
    ((this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Pt()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = a));
  }
  start(a, { snapToCursor: l = !1, distanceThreshold: o } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1) return;
    const h = (b) => {
        (l && this.snapToCursor(Os(b).point), this.stopAnimation());
      },
      f = (b, S) => {
        const { drag: M, dragPropagation: w, onDragStart: C } = this.getProps();
        if (
          M &&
          !w &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = P2(M)),
          !this.openDragLock)
        )
          return;
        ((this.latestPointerEvent = b),
          (this.latestPanInfo = S),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          Ie((_) => {
            let q = this.getAxisMotionValue(_).get() || 0;
            if (en.test(q)) {
              const { projection: H } = this.visualElement;
              if (H && H.layout) {
                const Y = H.layout.layoutBox[_];
                Y && (q = he(Y) * (parseFloat(q) / 100));
              }
            }
            this.originPoint[_] = q;
          }),
          C && zt.update(() => C(b, S), !1, !0),
          Mc(this.visualElement, "transform"));
        const { animationState: V } = this.visualElement;
        V && V.setActive("whileDrag", !0);
      },
      m = (b, S) => {
        ((this.latestPointerEvent = b), (this.latestPanInfo = S));
        const {
          dragPropagation: M,
          dragDirectionLock: w,
          onDirectionLock: C,
          onDrag: V,
        } = this.getProps();
        if (!M && !this.openDragLock) return;
        const { offset: _ } = S;
        if (w && this.currentDirection === null) {
          ((this.currentDirection = ww(_)),
            this.currentDirection !== null && C && C(this.currentDirection));
          return;
        }
        (this.updateAxis("x", S.point, _),
          this.updateAxis("y", S.point, _),
          this.visualElement.render(),
          V && zt.update(() => V(b, S), !1, !0));
      },
      y = (b, S) => {
        ((this.latestPointerEvent = b),
          (this.latestPanInfo = S),
          this.stop(b, S),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null));
      },
      g = () => {
        const { dragSnapToOrigin: b } = this.getProps();
        (b || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      },
      { dragSnapToOrigin: x } = this.getProps();
    this.panSession = new Xy(
      a,
      {
        onSessionStart: h,
        onStart: f,
        onMove: m,
        onSessionEnd: y,
        resumeAnimation: g,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: x,
        distanceThreshold: o,
        contextWindow: Gy(this.visualElement),
        element: this.visualElement.current,
      },
    );
  }
  stop(a, l) {
    const o = a || this.latestPointerEvent,
      c = l || this.latestPanInfo,
      h = this.isDragging;
    if ((this.cancel(), !h || !c || !o)) return;
    const { velocity: f } = c;
    this.startAnimation(f);
    const { onDragEnd: m } = this.getProps();
    m && zt.postRender(() => m(o, c));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: a, animationState: l } = this.visualElement;
    (a && (a.isAnimationBlocked = !1), this.endPanSession());
    const { dragPropagation: o } = this.getProps();
    (!o &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      l && l.setActive("whileDrag", !1));
  }
  endPanSession() {
    (this.panSession && this.panSession.end(), (this.panSession = void 0));
  }
  updateAxis(a, l, o) {
    const { drag: c } = this.getProps();
    if (!o || !eo(a, c, this.currentDirection)) return;
    const h = this.getAxisMotionValue(a);
    let f = this.originPoint[a] + o[a];
    (this.constraints &&
      this.constraints[a] &&
      (f = mw(f, this.constraints[a], this.elastic[a])),
      h.set(f));
  }
  resolveConstraints() {
    var h;
    const { dragConstraints: a, dragElastic: l } = this.getProps(),
      o =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : (h = this.visualElement.projection) == null
            ? void 0
            : h.layout,
      c = this.constraints;
    (a && ca(a)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : a && o
        ? (this.constraints = pw(o.layoutBox, a))
        : (this.constraints = !1),
      (this.elastic = xw(l)),
      c !== this.constraints &&
        !ca(a) &&
        o &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        Ie((f) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(f) &&
            (this.constraints[f] = vw(o.layoutBox[f], this.constraints[f]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: a, onMeasureDragConstraints: l } = this.getProps();
    if (!a || !ca(a)) return !1;
    const o = a.current,
      { projection: c } = this.visualElement;
    if (!c || !c.layout) return !1;
    const h = AS(o, c.root, this.visualElement.getTransformPagePoint());
    let f = gw(c.layout.layoutBox, h);
    if (l) {
      const m = l(SS(f));
      ((this.hasMutatedConstraints = !!m), m && (f = uy(m)));
    }
    return f;
  }
  startAnimation(a) {
    const {
        drag: l,
        dragMomentum: o,
        dragElastic: c,
        dragTransition: h,
        dragSnapToOrigin: f,
        onDragTransitionEnd: m,
      } = this.getProps(),
      y = this.constraints || {},
      g = Ie((x) => {
        if (!eo(x, l, this.currentDirection)) return;
        let b = (y && y[x]) || {};
        (f === !0 || f === x) && (b = { min: 0, max: 0 });
        const S = c ? 200 : 1e6,
          M = c ? 40 : 1e7,
          w = {
            type: "inertia",
            velocity: o ? a[x] : 0,
            bounceStiffness: S,
            bounceDamping: M,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...h,
            ...b,
          };
        return this.startAxisValueAnimation(x, w);
      });
    return Promise.all(g).then(m);
  }
  startAxisValueAnimation(a, l) {
    const o = this.getAxisMotionValue(a);
    return (
      Mc(this.visualElement, a),
      o.start(ef(a, o, 0, l, this.visualElement, !1))
    );
  }
  stopAnimation() {
    Ie((a) => this.getAxisMotionValue(a).stop());
  }
  getAxisMotionValue(a) {
    const l = `_drag${a.toUpperCase()}`,
      o = this.visualElement.getProps(),
      c = o[l];
    return (
      c ||
      this.visualElement.getValue(a, (o.initial ? o.initial[a] : void 0) || 0)
    );
  }
  snapToCursor(a) {
    Ie((l) => {
      const { drag: o } = this.getProps();
      if (!eo(l, o, this.currentDirection)) return;
      const { projection: c } = this.visualElement,
        h = this.getAxisMotionValue(l);
      if (c && c.layout) {
        const { min: f, max: m } = c.layout.layoutBox[l],
          y = h.get() || 0;
        h.set(a[l] - Rt(f, m, 0.5) + y);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: a, dragConstraints: l } = this.getProps(),
      { projection: o } = this.visualElement;
    if (!ca(l) || !o || !this.constraints) return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    Ie((f) => {
      const m = this.getAxisMotionValue(f);
      if (m && this.constraints !== !1) {
        const y = m.get();
        c[f] = yw({ min: y, max: y }, this.constraints[f]);
      }
    });
    const { transformTemplate: h } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = h ? h({}, "") : "none"),
      o.root && o.root.updateScroll(),
      o.updateLayout(),
      (this.constraints = !1),
      this.resolveConstraints(),
      Ie((f) => {
        if (!eo(f, a, null)) return;
        const m = this.getAxisMotionValue(f),
          { min: y, max: g } = this.constraints[f];
        m.set(Rt(y, g, c[f]));
      }),
      this.visualElement.render());
  }
  addListeners() {
    if (!this.visualElement.current) return;
    bw.set(this.visualElement, this);
    const a = this.visualElement.current,
      l = Ss(a, "pointerdown", (g) => {
        const { drag: x, dragListener: b = !0 } = this.getProps(),
          S = g.target,
          M = S !== a && iS(S);
        x && b && !M && this.start(g);
      });
    let o;
    const c = () => {
        const { dragConstraints: g } = this.getProps();
        ca(g) &&
          g.current &&
          ((this.constraints = this.resolveRefConstraints()),
          o ||
            (o = Tw(a, g.current, () =>
              this.scalePositionWithinConstraints(),
            )));
      },
      { projection: h } = this.visualElement,
      f = h.addEventListener("measure", c);
    (h && !h.layout && (h.root && h.root.updateScroll(), h.updateLayout()),
      zt.read(c));
    const m = Ms(window, "resize", () => this.scalePositionWithinConstraints()),
      y = h.addEventListener(
        "didUpdate",
        ({ delta: g, hasLayoutChanged: x }) => {
          this.isDragging &&
            x &&
            (Ie((b) => {
              const S = this.getAxisMotionValue(b);
              S &&
                ((this.originPoint[b] += g[b].translate),
                S.set(S.get() + g[b].translate));
            }),
            this.visualElement.render());
        },
      );
    return () => {
      (m(), l(), f(), y && y(), o && o());
    };
  }
  getProps() {
    const a = this.visualElement.getProps(),
      {
        drag: l = !1,
        dragDirectionLock: o = !1,
        dragPropagation: c = !1,
        dragConstraints: h = !1,
        dragElastic: f = _c,
        dragMomentum: m = !0,
      } = a;
    return {
      ...a,
      drag: l,
      dragDirectionLock: o,
      dragPropagation: c,
      dragConstraints: h,
      dragElastic: f,
      dragMomentum: m,
    };
  }
}
function Y0(i) {
  let a = !0;
  return () => {
    if (a) {
      a = !1;
      return;
    }
    i();
  };
}
function Tw(i, a, l) {
  const o = Fp(i, Y0(l)),
    c = Fp(a, Y0(l));
  return () => {
    (o(), c());
  };
}
function eo(i, a, l) {
  return (a === !0 || a === i) && (l === null || l === i);
}
function ww(i, a = 10) {
  let l = null;
  return (Math.abs(i.y) > a ? (l = "y") : Math.abs(i.x) > a && (l = "x"), l);
}
class Aw extends ti {
  constructor(a) {
    (super(a),
      (this.removeGroupControls = Ye),
      (this.removeListeners = Ye),
      (this.controls = new Sw(a)));
  }
  mount() {
    const { dragControls: a } = this.node.getProps();
    (a && (this.removeGroupControls = a.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Ye));
  }
  update() {
    const { dragControls: a } = this.node.getProps(),
      { dragControls: l } = this.node.prevProps || {};
    a !== l &&
      (this.removeGroupControls(),
      a && (this.removeGroupControls = a.subscribe(this.controls)));
  }
  unmount() {
    (this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession());
  }
}
const uc = (i) => (a, l) => {
  i && zt.update(() => i(a, l), !1, !0);
};
class Ew extends ti {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = Ye));
  }
  onPointerDown(a) {
    this.session = new Xy(a, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Gy(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: a,
      onPanStart: l,
      onPan: o,
      onPanEnd: c,
    } = this.node.getProps();
    return {
      onSessionStart: uc(a),
      onStart: uc(l),
      onMove: uc(o),
      onEnd: (h, f) => {
        (delete this.session, c && zt.postRender(() => c(h, f)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Ss(this.node.current, "pointerdown", (a) =>
      this.onPointerDown(a),
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
let cc = !1;
class Mw extends G.Component {
  componentDidMount() {
    const {
        visualElement: a,
        layoutGroup: l,
        switchLayoutGroup: o,
        layoutId: c,
      } = this.props,
      { projection: h } = a;
    (h &&
      (l.group && l.group.add(h),
      o && o.register && c && o.register(h),
      cc && h.root.didUpdate(),
      h.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      h.setOptions({
        ...h.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      (uo.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(a) {
    const {
        layoutDependency: l,
        visualElement: o,
        drag: c,
        isPresent: h,
      } = this.props,
      { projection: f } = o;
    return (
      f &&
        ((f.isPresent = h),
        a.layoutDependency !== l &&
          f.setOptions({ ...f.options, layoutDependency: l }),
        (cc = !0),
        c || a.layoutDependency !== l || l === void 0 || a.isPresent !== h
          ? f.willUpdate()
          : this.safeToRemove(),
        a.isPresent !== h &&
          (h
            ? f.promote()
            : f.relegate() ||
              zt.postRender(() => {
                const m = f.getStack();
                (!m || !m.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { visualElement: a, layoutAnchor: l } = this.props,
      { projection: o } = a;
    o &&
      ((o.options.layoutAnchor = l),
      o.root.didUpdate(),
      of.postRender(() => {
        !o.currentAnimation && o.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: a,
        layoutGroup: l,
        switchLayoutGroup: o,
      } = this.props,
      { projection: c } = a;
    ((cc = !0),
      c &&
        (c.scheduleCheckAfterUnmount(),
        l && l.group && l.group.remove(c),
        o && o.deregister && o.deregister(c)));
  }
  safeToRemove() {
    const { safeToRemove: a } = this.props;
    a && a();
  }
  render() {
    return null;
  }
}
function Ky(i) {
  const [a, l] = Vy(),
    o = G.useContext(Uc);
  return p.jsx(Mw, {
    ...i,
    layoutGroup: o,
    switchLayoutGroup: G.useContext(qy),
    isPresent: a,
    safeToRemove: l,
  });
}
const Nw = {
  pan: { Feature: Ew },
  drag: { Feature: Aw, ProjectionNode: Ry, MeasureLayout: Ky },
};
function G0(i, a, l) {
  const { props: o } = i;
  i.animationState &&
    o.whileHover &&
    i.animationState.setActive("whileHover", l === "Start");
  const c = "onHover" + l,
    h = o[c];
  h && zt.postRender(() => h(a, Os(a)));
}
class jw extends ti {
  mount() {
    const { current: a } = this.node;
    a &&
      (this.unmount = I2(
        a,
        (l, o) => (G0(this.node, o, "Start"), (c) => G0(this.node, c, "End")),
      ));
  }
  unmount() {}
}
class Dw extends ti {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let a = !1;
    try {
      a = this.node.current.matches(":focus-visible");
    } catch {
      a = !0;
    }
    !a ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = js(
      Ms(this.node.current, "focus", () => this.onFocus()),
      Ms(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
function X0(i, a, l) {
  const { props: o } = i;
  if (i.current instanceof HTMLButtonElement && i.current.disabled) return;
  i.animationState &&
    o.whileTap &&
    i.animationState.setActive("whileTap", l === "Start");
  const c = "onTap" + (l === "End" ? "" : l),
    h = o[c];
  h && zt.postRender(() => h(a, Os(a)));
}
class zw extends ti {
  mount() {
    const { current: a } = this.node;
    if (!a) return;
    const { globalTapTarget: l, propagate: o } = this.node.props;
    this.unmount = sS(
      a,
      (c, h) => (
        X0(this.node, h, "Start"),
        (f, { success: m }) => X0(this.node, f, m ? "End" : "Cancel")
      ),
      {
        useGlobalTarget: l,
        stopPropagation: (o == null ? void 0 : o.tap) === !1,
      },
    );
  }
  unmount() {}
}
const Lc = new WeakMap(),
  fc = new WeakMap(),
  Cw = (i) => {
    const a = Lc.get(i.target);
    a && a(i);
  },
  Ow = (i) => {
    i.forEach(Cw);
  };
function Rw({ root: i, ...a }) {
  const l = i || document;
  fc.has(l) || fc.set(l, {});
  const o = fc.get(l),
    c = JSON.stringify(a);
  return (
    o[c] || (o[c] = new IntersectionObserver(Ow, { root: i, ...a })),
    o[c]
  );
}
function Vw(i, a, l) {
  const o = Rw(a);
  return (
    Lc.set(i, l),
    o.observe(i),
    () => {
      (Lc.delete(i), o.unobserve(i));
    }
  );
}
const _w = { some: 0, all: 1 };
class Lw extends ti {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    var y;
    (y = this.stopObserver) == null || y.call(this);
    const { viewport: a = {} } = this.node.getProps(),
      { root: l, margin: o, amount: c = "some", once: h } = a,
      f = {
        root: l ? l.current : void 0,
        rootMargin: o,
        threshold: typeof c == "number" ? c : _w[c],
      },
      m = (g) => {
        const { isIntersecting: x } = g;
        if (
          this.isInView === x ||
          ((this.isInView = x), h && !x && this.hasEnteredView)
        )
          return;
        (x && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", x));
        const { onViewportEnter: b, onViewportLeave: S } = this.node.getProps(),
          M = x ? b : S;
        M && M(g);
      };
    this.stopObserver = Vw(this.node.current, f, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: a, prevProps: l } = this.node;
    ["amount", "margin", "root"].some(Bw(a, l)) && this.startObserver();
  }
  unmount() {
    var a;
    ((a = this.stopObserver) == null || a.call(this),
      (this.hasEnteredView = !1),
      (this.isInView = !1));
  }
}
function Bw({ viewport: i = {} }, { viewport: a = {} } = {}) {
  return (l) => i[l] !== a[l];
}
const kw = {
    inView: { Feature: Lw },
    tap: { Feature: zw },
    focus: { Feature: Dw },
    hover: { Feature: jw },
  },
  Uw = { layout: { ProjectionNode: Ry, MeasureLayout: Ky } },
  Hw = { ...uw, ...kw, ...Nw, ...Uw },
  Kt = aw(Hw, sw);
function Zy(i) {
  const a = Ns(() => In(i)),
    { isStatic: l } = G.useContext(Ao);
  if (l) {
    const [, o] = G.useState(i);
    G.useEffect(() => a.on("change", o), []);
  }
  return a;
}
function Jy(i, a) {
  const l = Zy(a()),
    o = () => l.set(a());
  return (
    o(),
    Hc(() => {
      const c = () => zt.preRender(o, !1, !0),
        h = i.map((f) => f.on("change", c));
      return () => {
        (h.forEach((f) => f()), Tn(o));
      };
    }),
    l
  );
}
function qw(i) {
  ((xs.current = []), i());
  const a = Jy(xs.current, i);
  return ((xs.current = void 0), a);
}
function Yw(i, a, l, o) {
  if (typeof i == "function") return qw(i);
  const h = typeof a == "function" ? a : mS(a, l, o),
    f = Array.isArray(i) ? Q0(i, h) : Q0([i], ([y]) => h(y)),
    m = Array.isArray(i) ? void 0 : i.accelerate;
  return (
    m &&
      !m.isTransformed &&
      typeof a != "function" &&
      Array.isArray(l) &&
      (o == null ? void 0 : o.clamp) !== !1 &&
      (f.accelerate = { ...m, times: a, keyframes: l, isTransformed: !0 }),
    f
  );
}
function Q0(i, a) {
  const l = Ns(() => []);
  return Jy(i, () => {
    l.length = 0;
    const o = i.length;
    for (let c = 0; c < o; c++) l[c] = i[c].get();
    return a(l);
  });
}
function pf(i) {
  return typeof i == "object" && !Array.isArray(i);
}
function Fy(i, a, l, o) {
  return i == null
    ? []
    : typeof i == "string" && pf(a)
      ? bo(i, l, o)
      : i instanceof NodeList
        ? Array.from(i)
        : Array.isArray(i)
          ? i.filter((c) => c != null)
          : [i];
}
function Gw(i, a, l) {
  return i * (a + 1);
}
function K0(i, a, l, o) {
  return typeof a == "number"
    ? a
    : a.startsWith("-") || a.startsWith("+")
      ? Math.max(0, i + parseFloat(a))
      : a === "<"
        ? l
        : a.startsWith("<")
          ? Math.max(0, l + parseFloat(a.slice(1)))
          : (o.get(a) ?? i);
}
function Xw(i, a, l) {
  for (let o = 0; o < i.length; o++) {
    const c = i[o];
    c.at > a && c.at < l && (ma(i, c), o--);
  }
}
function Qw(i, a, l, o, c, h) {
  Xw(i, c, h);
  for (let f = 0; f < a.length; f++)
    i.push({ value: a[f], at: Rt(c, h, o[f]), easing: pg(l, f) });
}
function Kw(i, a) {
  for (let l = 0; l < i.length; l++) i[l] = i[l] / (a + 1);
}
function Zw(i, a) {
  return i.at === a.at
    ? i.value === null
      ? 1
      : a.value === null
        ? -1
        : 0
    : i.at - a.at;
}
const Jw = "easeInOut";
function Fw(i, { defaultTransition: a = {}, ...l } = {}, o, c) {
  const h = a.duration || 0.3,
    f = new Map(),
    m = new Map(),
    y = {},
    g = new Map();
  let x = 0,
    b = 0,
    S = 0;
  for (let M = 0; M < i.length; M++) {
    const w = i[M];
    if (typeof w == "string") {
      g.set(w, b);
      continue;
    } else if (!Array.isArray(w)) {
      g.set(w.name, K0(b, w.at, x, g));
      continue;
    }
    let [C, V, _ = {}] = w;
    _.at !== void 0 && (b = K0(b, _.at, x, g));
    let q = 0;
    const H = (Y, Q, nt, J = 0, F = 0) => {
      const W = Ww(Y),
        {
          delay: tt = 0,
          times: ot = Cg(W),
          type: yt = a.type || "keyframes",
          repeat: Bt,
          repeatType: Yt,
          repeatDelay: kt = 0,
          ...R
        } = Q;
      let { ease: X = a.ease || "easeOut", duration: K } = Q;
      const rt = typeof tt == "function" ? tt(J, F) : tt,
        dt = W.length,
        A = Ic(yt) ? yt : c == null ? void 0 : c[yt || "keyframes"];
      if (dt <= 2 && A) {
        let lt = 100;
        if (dt === 2 && Iw(W)) {
          const Gt = W[1] - W[0];
          lt = Math.abs(Gt);
        }
        const ct = { ...a, ...R };
        K !== void 0 && (ct.duration = be(K));
        const bt = Ng(ct, lt, A);
        ((X = bt.ease), (K = bt.duration));
      }
      K ?? (K = h);
      const k = b + rt;
      ot.length === 1 && ot[0] === 0 && (ot[1] = 1);
      const Z = ot.length - W.length;
      if ((Z > 0 && zg(ot, Z), W.length === 1 && W.unshift(null), Bt)) {
        K = Gw(K, Bt);
        const lt = [...W],
          ct = [...ot];
        X = Array.isArray(X) ? [...X] : [X];
        const bt = [...X];
        for (let Gt = 0; Gt < Bt; Gt++) {
          W.push(...lt);
          for (let Ct = 0; Ct < lt.length; Ct++)
            (ot.push(ct[Ct] + (Gt + 1)),
              X.push(Ct === 0 ? "linear" : pg(bt, Ct - 1)));
        }
        Kw(ot, Bt);
      }
      const P = k + K;
      (Qw(nt, W, X, ot, k, P), (q = Math.max(rt + K, q)), (S = Math.max(P, S)));
    };
    if (te(C)) {
      const Y = Z0(C, m);
      H(V, _, J0("default", Y));
    } else {
      const Y = Fy(C, V, o, y),
        Q = Y.length;
      for (let nt = 0; nt < Q; nt++) {
        ((V = V), (_ = _));
        const J = Y[nt],
          F = Z0(J, m);
        for (const W in V) H(V[W], Pw(_, W), J0(W, F), nt, Q);
      }
    }
    ((x = b), (b += q));
  }
  return (
    m.forEach((M, w) => {
      for (const C in M) {
        const V = M[C];
        V.sort(Zw);
        const _ = [],
          q = [],
          H = [];
        for (let J = 0; J < V.length; J++) {
          const { at: F, value: W, easing: tt } = V[J];
          (_.push(W), q.push(pa(0, S, F)), H.push(tt || "easeOut"));
        }
        (q[0] !== 0 && (q.unshift(0), _.unshift(_[0]), H.unshift(Jw)),
          q[q.length - 1] !== 1 && (q.push(1), _.push(null)),
          f.has(w) || f.set(w, { keyframes: {}, transition: {} }));
        const Y = f.get(w);
        Y.keyframes[C] = _;
        const { type: Q, ...nt } = a;
        Y.transition[C] = { ...nt, duration: S, ease: H, times: q, ...l };
      }
    }),
    f
  );
}
function Z0(i, a) {
  return (!a.has(i) && a.set(i, {}), a.get(i));
}
function J0(i, a) {
  return (a[i] || (a[i] = []), a[i]);
}
function Ww(i) {
  return Array.isArray(i) ? i : [i];
}
function Pw(i, a) {
  return i && i[a] ? { ...i, ...i[a] } : { ...i };
}
const $w = (i) => typeof i == "number",
  Iw = (i) => i.every($w);
function t5(i) {
  const a = {
      presenceContext: null,
      props: {},
      visualState: {
        renderState: {
          transform: {},
          transformOrigin: {},
          style: {},
          vars: {},
          attrs: {},
        },
        latestValues: {},
      },
    },
    l = So(i) && !iy(i) ? new by(a) : new py(a);
  (l.mount(i), As.set(i, l));
}
function e5(i) {
  const a = {
      presenceContext: null,
      props: {},
      visualState: { renderState: { output: {} }, latestValues: {} },
    },
    l = new CS(a);
  (l.mount(i), As.set(i, l));
}
function n5(i, a) {
  return te(i) || typeof i == "number" || (typeof i == "string" && !pf(a));
}
function Wy(i, a, l, o) {
  const c = [];
  if (n5(i, a)) c.push(Dy(i, (pf(a) && a.default) || a, l && (l.default || l)));
  else {
    if (i == null) return c;
    const h = Fy(i, a, o),
      f = h.length;
    for (let m = 0; m < f; m++) {
      const y = h[m],
        g = y instanceof Element ? t5 : e5;
      As.has(y) || g(y);
      const x = As.get(y),
        b = { ...l };
      ("delay" in b &&
        typeof b.delay == "function" &&
        (b.delay = b.delay(m, f)),
        c.push(...sf(x, { ...a, transition: b }, {})));
    }
  }
  return c;
}
function i5(i, a, l) {
  const o = [],
    c = i.map((f) => {
      if (Array.isArray(f) && typeof f[0] == "function") {
        const m = f[0],
          y = In(0);
        return (
          y.on("change", m),
          f.length === 1
            ? [y, [0, 1]]
            : f.length === 2
              ? [y, [0, 1], f[1]]
              : [y, f[1], f[2]]
        );
      }
      return f;
    });
  return (
    Fw(c, a, l, { spring: ws }).forEach(
      ({ keyframes: f, transition: m }, y) => {
        o.push(...Wy(y, f, m));
      },
    ),
    o
  );
}
function a5(i) {
  return Array.isArray(i) && i.some(Array.isArray);
}
function s5(i = {}) {
  const { scope: a, reduceMotion: l } = i;
  function o(c, h, f) {
    let m = [],
      y;
    if (a5(c)) {
      const { onComplete: x, ...b } = h || {};
      (typeof x == "function" && (y = x),
        (m = i5(c, l !== void 0 ? { reduceMotion: l, ...b } : b, a)));
    } else {
      const { onComplete: x, ...b } = f || {};
      (typeof x == "function" && (y = x),
        (m = Wy(c, h, l !== void 0 ? { reduceMotion: l, ...b } : b, a)));
    }
    const g = new b2(m);
    return (
      y && g.finished.then(y),
      a &&
        (a.animations.push(g),
        g.finished.then(() => {
          ma(a.animations, g);
        })),
      g
    );
  }
  return o;
}
const l5 = s5(),
  o5 = { some: 0, all: 1 };
function r5(i, a, { root: l, margin: o, amount: c = "some" } = {}) {
  const h = bo(i),
    f = new WeakMap(),
    m = (g) => {
      g.forEach((x) => {
        const b = f.get(x.target);
        if (x.isIntersecting !== !!b)
          if (x.isIntersecting) {
            const S = a(x.target, x);
            typeof S == "function" ? f.set(x.target, S) : y.unobserve(x.target);
          } else typeof b == "function" && (b(x), f.delete(x.target));
      });
    },
    y = new IntersectionObserver(m, {
      root: l,
      rootMargin: o,
      threshold: typeof c == "number" ? c : o5[c],
    });
  return (h.forEach((g) => y.observe(g)), () => y.disconnect());
}
function u5(
  i,
  { root: a, margin: l, amount: o, once: c = !1, initial: h = !1 } = {},
) {
  const [f, m] = G.useState(h);
  return (
    G.useEffect(() => {
      if (!i.current || (c && f)) return;
      const y = () => (m(!0), c ? void 0 : () => m(!1)),
        g = { root: (a && a.current) || void 0, margin: l, amount: o };
      return r5(i.current, y, g);
    }, [a, i, l, c, o]),
    f
  );
}
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const c5 = (i) => i.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  f5 = (i) =>
    i.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, l, o) =>
      o ? o.toUpperCase() : l.toLowerCase(),
    ),
  F0 = (i) => {
    const a = f5(i);
    return a.charAt(0).toUpperCase() + a.slice(1);
  },
  Py = (...i) =>
    i
      .filter((a, l, o) => !!a && a.trim() !== "" && o.indexOf(a) === l)
      .join(" ")
      .trim(),
  h5 = (i) => {
    for (const a in i)
      if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
  };
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var d5 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const m5 = G.forwardRef(
  (
    {
      color: i = "currentColor",
      size: a = 24,
      strokeWidth: l = 2,
      absoluteStrokeWidth: o,
      className: c = "",
      children: h,
      iconNode: f,
      ...m
    },
    y,
  ) =>
    G.createElement(
      "svg",
      {
        ref: y,
        ...d5,
        width: a,
        height: a,
        stroke: i,
        strokeWidth: o ? (Number(l) * 24) / Number(a) : l,
        className: Py("lucide", c),
        ...(!h && !h5(m) && { "aria-hidden": "true" }),
        ...m,
      },
      [
        ...f.map(([g, x]) => G.createElement(g, x)),
        ...(Array.isArray(h) ? h : [h]),
      ],
    ),
);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const gt = (i, a) => {
  const l = G.forwardRef(({ className: o, ...c }, h) =>
    G.createElement(m5, {
      ref: h,
      iconNode: a,
      className: Py(`lucide-${c5(F0(i))}`, `lucide-${i}`, o),
      ...c,
    }),
  );
  return ((l.displayName = F0(i)), l);
};
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const p5 = [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse",
      },
    ],
  ],
  g5 = gt("activity", p5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const y5 = [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }],
  ],
  v5 = gt("arrow-left", y5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const x5 = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
  ],
  b5 = gt("arrow-right", x5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const S5 = [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv",
      },
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
  ],
  $y = gt("award", S5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const T5 = [
    ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" },
    ],
  ],
  w5 = gt("briefcase", T5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const A5 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  E5 = gt("check", A5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const M5 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]],
  N5 = gt("chevron-up", M5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const j5 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
  ],
  D5 = gt("circle-alert", j5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const z5 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
  ],
  C5 = gt("circle-check", z5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const O5 = [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }],
  ],
  R5 = gt("code-xml", O5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const V5 = [
    [
      "path",
      {
        d: "M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5",
        key: "laymnq",
      },
    ],
    ["path", { d: "M8.5 8.5v.01", key: "ue8clq" }],
    ["path", { d: "M16 15.5v.01", key: "14dtrp" }],
    ["path", { d: "M12 12v.01", key: "u5ubse" }],
    ["path", { d: "M11 17v.01", key: "1hyl5a" }],
    ["path", { d: "M7 14v.01", key: "uct60s" }],
  ],
  _5 = gt("cookie", V5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const L5 = [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }],
  ],
  Iy = gt("database", L5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const B5 = [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
  ],
  k5 = gt("download", B5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const U5 = [
    [
      "path",
      {
        d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
        key: "1jg4f8",
      },
    ],
  ],
  H5 = gt("facebook", U5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const q5 = [
    [
      "path",
      {
        d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        key: "tonef",
      },
    ],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }],
  ],
  tv = gt("github", q5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Y5 = [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        key: "j76jl0",
      },
    ],
    ["path", { d: "M22 10v6", key: "1lu8f3" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }],
  ],
  G5 = gt("graduation-cap", Y5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const X5 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
    ],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ],
  ev = gt("globe", X5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Q5 = [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f",
      },
    ],
    ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
  ],
  nv = gt("linkedin", Q5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const K5 = [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    [
      "rect",
      { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
    ],
  ],
  iv = gt("mail", K5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Z5 = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ],
  av = gt("map-pin", Z5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const J5 = [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }],
  ],
  F5 = gt("menu", J5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const W5 = [
    [
      "path",
      {
        d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
        key: "1sd12s",
      },
    ],
  ],
  P5 = gt("message-circle", W5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $5 = [
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" },
    ],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }],
  ],
  sv = gt("monitor", $5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const I5 = [
    [
      "rect",
      { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
    ],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M9 21V9", key: "1oto5p" }],
  ],
  tA = gt("panels-top-left", I5);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const eA = [
    [
      "path",
      {
        d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "rib7q0",
      },
    ],
    [
      "path",
      {
        d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "1ymkrd",
      },
    ],
  ],
  nA = gt("quote", eA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const iA = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ],
  aA = gt("search", iA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const sA = [
    ["path", { d: "m13.5 8.5-5 5", key: "1cs55j" }],
    ["path", { d: "m8.5 8.5 5 5", key: "a8mexj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
  ],
  lA = gt("search-x", sA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const oA = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  rA = gt("send", oA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uA = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y",
      },
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
  ],
  cA = gt("shield-check", uA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fA = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y",
      },
    ],
  ],
  lv = gt("shield", fA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hA = [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr",
      },
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }],
  ],
  Bc = gt("sparkles", hA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dA = [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s",
      },
    ],
  ],
  mA = gt("star", dA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pA = [
    ["path", { d: "M12 19h8", key: "baeox8" }],
    ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }],
  ],
  gA = gt("terminal", pA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const yA = [
    [
      "path",
      {
        d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
        key: "pff0z6",
      },
    ],
  ],
  vA = gt("twitter", yA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const xA = [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
  ],
  bA = gt("user", xA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const SA = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  ov = gt("x", SA);
/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this sohurce tree.
 */ const TA = [
    [
      "path",
      {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db",
      },
    ],
  ],
  gf = gt("zap", TA),
  wA = ({ onShowResume: i }) => {
    const [a, l] = G.useState(!1),
      [o, c] = G.useState(!1);
    G.useEffect(() => {
      const f = () => c(window.scrollY > 20);
      return (
        window.addEventListener("scroll", f, { passive: !0 }),
        () => window.removeEventListener("scroll", f)
      );
    }, []);
    const h = [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Skills", href: "#arsenal" },
      { label: "Portfolio", href: "#portfolio" },
    ];
    return p.jsx("nav", {
      className: "fixed top-0 left-0 right-0 z-50 will-change-transform",
      style: { transform: "translate3d(0, 0, 0)" },
      children: p.jsxs("div", {
        className: `mx-auto transition-all duration-500 ${o ? "mt-3 w-[94%] max-w-6xl" : "mt-5 w-[96%] max-w-7xl"}`,
        children: [
          p.jsxs("div", {
            className: `relative px-6 sm:px-10 flex items-center justify-between transition-all duration-500 ${o ? "h-18 rounded-[28px]" : "h-22 rounded-[32px]"}`,
            style: {
              background: "rgba(255,255,255,0.72)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.25)",
              boxShadow: o
                ? "0 8px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.5)"
                : "0 12px 60px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.03), inset 0 1px 0 rgba(255,255,255,0.6)",
            },
            children: [
              p.jsx("div", {
                className:
                  "absolute inset-0 rounded-[inherit] dark:bg-slate-900/70 dark:border dark:border-white/10 pointer-events-none",
              }),
              p.jsxs("div", {
                className: "relative z-10 flex items-center gap-4",
                children: [
                  p.jsxs("div", {
                    className: "relative group",
                    children: [
                      p.jsx("div", {
                        className:
                          "absolute -inset-1.5 bg-gradient-to-br from-accent/30 to-blue-400/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                      }),
                      p.jsx("img", {
                        src: "https://nexdeve.com/logo.png",
                        alt: "Avi Sarder Logo",
                        loading: "eager",
                        className: `relative rounded-2xl shadow-xl shadow-accent/15 ring-2 ring-white/50 dark:ring-white/10 transition-all duration-500 object-cover ${o ? "w-11 h-11" : "w-[52px] h-[52px]"}`,
                        referrerPolicy: "no-referrer",
                      }),
                      p.jsx("div", {
                        className:
                          "absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-white dark:border-slate-900 shadow-sm",
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "flex flex-col",
                    children: [
                      p.jsxs("span", {
                        className: `font-mono font-black tracking-tighter text-slate-900 dark:text-white leading-none transition-all duration-500 ${o ? "text-2xl" : "text-[28px]"}`,
                        children: [
                          "Avi Sarder",
                          p.jsx("span", {
                            className: "text-accent",
                            children: ".",
                          }),
                        ],
                      }),
                      p.jsx("span", {
                        className:
                          "text-[9px] font-bold uppercase tracking-[0.35em] text-slate-400 dark:text-white/30 mt-0.5 hidden sm:block",
                        children: "AloneSaru",
                      }),
                    ],
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "relative z-10 hidden lg:flex items-center gap-1",
                children: [
                  h.map((f) =>
                    p.jsx(
                      "a",
                      {
                        href: f.href,
                        className: `relative px-5 py-2.5 font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-white/50 hover:text-accent dark:hover:text-accent transition-all duration-200 rounded-xl hover:bg-accent/5 dark:hover:bg-accent/10 ${o ? "text-[13px]" : "text-[14px]"}`,
                        children: f.label,
                      },
                      f.href,
                    ),
                  ),
                  p.jsx("button", {
                    onClick: i,
                    className: `relative px-5 py-2.5 font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-white/50 hover:text-accent dark:hover:text-accent transition-all duration-200 rounded-xl hover:bg-accent/5 dark:hover:bg-accent/10 ${o ? "text-[13px]" : "text-[14px]"}`,
                    children: "Resume",
                  }),
                  p.jsxs("a", {
                    href: "https://t.me/Avi Sarderowner",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: `relative ml-3 bg-accent text-white font-black uppercase tracking-wider hover:bg-accent-hover transition-all duration-300 shadow-xl shadow-accent/25 hover:shadow-accent/40 hover:scale-[1.04] active:scale-95 flex items-center gap-2 ${o ? "px-7 py-3 rounded-2xl text-[13px]" : "px-8 py-3.5 rounded-2xl text-sm"}`,
                    children: [
                      p.jsx(Bc, { size: 14, className: "opacity-70" }),
                      "Contact",
                    ],
                  }),
                ],
              }),
              p.jsx("button", {
                onClick: () => l(!a),
                className:
                  "relative z-10 lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-100/80 dark:bg-white/10 hover:bg-accent/10 transition-colors",
                children: a
                  ? p.jsx(ov, {
                      size: 24,
                      className: "text-slate-700 dark:text-white",
                    })
                  : p.jsx(F5, {
                      size: 24,
                      className: "text-slate-700 dark:text-white",
                    }),
              }),
            ],
          }),
          p.jsx(Cs, {
            children:
              a &&
              p.jsxs(Kt.div, {
                initial: { opacity: 0, y: -16, scale: 0.98 },
                animate: { opacity: 1, y: 0, scale: 1 },
                exit: { opacity: 0, y: -16, scale: 0.98 },
                transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
                className: "lg:hidden mt-3 rounded-[28px] overflow-hidden",
                style: {
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(24px) saturate(180%)",
                  WebkitBackdropFilter: "blur(24px) saturate(180%)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  boxShadow:
                    "0 20px 60px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.06)",
                },
                children: [
                  p.jsx("div", {
                    className:
                      "absolute inset-0 rounded-[inherit] dark:bg-slate-900/85 dark:border dark:border-white/10 pointer-events-none",
                  }),
                  p.jsxs("div", {
                    className: "relative z-10 p-6 sm:p-8 flex flex-col gap-1",
                    children: [
                      h.map((f) =>
                        p.jsxs(
                          "a",
                          {
                            href: f.href,
                            onClick: () => l(!1),
                            className:
                              "flex items-center gap-4 px-5 py-4 text-lg font-extrabold uppercase tracking-[0.15em] text-slate-700 dark:text-white/70 hover:text-accent hover:bg-accent/5 dark:hover:bg-accent/10 rounded-2xl transition-all",
                            children: [
                              p.jsx("span", {
                                className:
                                  "w-1.5 h-1.5 rounded-full bg-accent/40",
                              }),
                              f.label,
                            ],
                          },
                          f.href,
                        ),
                      ),
                      p.jsxs("button", {
                        onClick: () => {
                          (l(!1), i());
                        },
                        className:
                          "flex items-center gap-4 px-5 py-4 text-lg font-extrabold uppercase tracking-[0.15em] text-slate-700 dark:text-white/70 hover:text-accent hover:bg-accent/5 dark:hover:bg-accent/10 rounded-2xl transition-all text-left",
                        children: [
                          p.jsx("span", {
                            className: "w-1.5 h-1.5 rounded-full bg-accent/40",
                          }),
                          "Resume",
                        ],
                      }),
                      p.jsxs("a", {
                        href: "https://t.me/Avi Sarderowner",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        onClick: () => l(!1),
                        className:
                          "mt-4 py-5 bg-accent text-white text-center rounded-2xl font-black text-lg uppercase tracking-wider shadow-2xl shadow-accent/30 hover:bg-accent-hover transition-all flex items-center justify-center gap-3",
                        children: [p.jsx(Bc, { size: 18 }), "Contact Me"],
                      }),
                    ],
                  }),
                ],
              }),
          }),
        ],
      }),
    });
  },
  AA = [
    { label: "Years Exp", value: "6+" },
    { label: "Projects", value: "500+" },
    { label: "Followers", value: "100k+" },
    { label: "Support", value: "24/7" },
  ],
  EA = ({ onShowResume: i }) =>
    p.jsxs("section", {
      className:
        "flex flex-col lg:flex-row items-center gap-16 md:gap-20 pt-32 md:pt-48 pb-20",
      children: [
        p.jsxs(Kt.div, {
          initial: { opacity: 0, x: -40 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !0 },
          transition: { duration: 1 },
          className: "flex-1 space-y-10",
          children: [
            p.jsxs("div", {
              className:
                "inline-flex items-center gap-3 px-5 py-2 rounded-full bg-accent/5 border border-accent/20 text-accent text-[11px] font-mono uppercase tracking-[0.3em]",
              children: [
                p.jsx("span", {
                  className:
                    "w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_10px_#1877f2]",
                }),
                "System Online",
              ],
            }),
            p.jsxs("div", {
              className: "space-y-3",
              children: [
                p.jsx("div", {
                  className:
                    "text-xs font-mono text-slate-400 dark:text-white/20 uppercase tracking-[0.5em]",
                  children: "// Available for work",
                }),
                p.jsxs("h1", {
                  className:
                    "text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-bold tracking-tighter leading-[0.85] text-slate-900 dark:text-white",
                  children: [
                    p.jsx("span", {
                      className: "text-accent",
                      children: "I build",
                    }),
                    " ",
                    p.jsx("br", {}),
                    p.jsx("span", {
                      className: "text-slate-800 dark:text-white/90",
                      children: "Digital Products",
                    }),
                    " ",
                    p.jsx("br", {}),
                    p.jsx("span", {
                      className: "text-accent",
                      children: "that empower.",
                    }),
                  ],
                }),
                p.jsxs("p", {
                  className:
                    "text-xl md:text-2xl font-medium text-slate-600 dark:text-white/40 mt-6",
                  children: [
                    "I am a ",
                    p.jsx("span", {
                      className: "text-accent",
                      children: "SEO Article Writer",
                    }),
                    ".",
                  ],
                }),
              ],
            }),
            p.jsxs("p", {
              className:
                "text-lg md:text-xl text-slate-500 dark:text-white/35 max-w-xl leading-relaxed font-light",
              children: [
                "Hi, I'm ",
                p.jsx("span", {
                  className: "font-bold text-slate-800 dark:text-white",
                  children: "Avi Sarder",
                }),
                ". I transform complex problems into simple, beautiful, and intuitive designs. Specialized in Blogger themes and high-performance web applications.",
              ],
            }),
            p.jsxs("div", {
              className: "flex flex-wrap gap-5",
              children: [
                p.jsxs("a", {
                  href: "#portfolio",
                  className:
                    "group flex items-center gap-3 px-10 py-5 bg-accent text-white rounded-2xl font-bold hover:bg-accent-hover transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(24,119,242,0.25)]",
                  children: [
                    p.jsx("span", { children: "Check My Work" }),
                    p.jsx(b5, {
                      size: 22,
                      className:
                        "group-hover:translate-x-1 transition-transform",
                    }),
                  ],
                }),
                p.jsx("button", {
                  onClick: i,
                  className:
                    "flex items-center gap-3 px-10 py-5 bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 hover:border-accent/30 hover:bg-accent/5 rounded-2xl transition-all hover:scale-105 active:scale-95 dark:text-white",
                  children: p.jsx("span", { children: "Download Resume" }),
                }),
              ],
            }),
            p.jsx("div", {
              className:
                "grid grid-cols-2 sm:grid-cols-4 gap-8 pt-12 border-t border-slate-100 dark:border-white/5",
              children: AA.map((a, l) =>
                p.jsxs(
                  "div",
                  {
                    className: "space-y-1",
                    children: [
                      p.jsx("div", {
                        className:
                          "text-2xl md:text-4xl font-bold tracking-tighter text-accent",
                        children: a.value,
                      }),
                      p.jsx("div", {
                        className:
                          "text-[10px] uppercase tracking-widest text-slate-400 dark:text-white/25 font-semibold",
                        children: a.label,
                      }),
                    ],
                  },
                  l,
                ),
              ),
            }),
          ],
        }),
        p.jsx(Kt.div, {
          initial: { opacity: 0, scale: 0.95 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: !0 },
          transition: { duration: 1.2, delay: 0.2 },
          className:
            "flex-1 relative w-full lg:min-h-[600px] flex items-center justify-center",
          children: p.jsxs("div", {
            className: "relative w-full max-w-2xl",
            children: [
              p.jsx("div", {
                className:
                  "absolute inset-0 bg-accent/20 blur-[80px] rounded-full animate-pulse will-change-transform",
              }),
              p.jsx("div", {
                className:
                  "absolute -inset-4 bg-gradient-to-tr from-accent/10 to-transparent blur-xl rounded-[60px]",
              }),
              p.jsxs("div", {
                className:
                  "relative rounded-[40px] md:rounded-[60px] overflow-hidden border border-slate-200 dark:border-white/10 shadow-[0_0_100px_rgba(24,119,242,0.15)] video-card bg-slate-900",
                children: [
                  p.jsxs("video", {
                    autoPlay: !0,
                    loop: !0,
                    muted: !0,
                    playsInline: !0,
                    poster: "https://Avi Sarder.com/logo.png",
                    className: "w-full h-full object-cover relative z-10",
                    children: [
                      p.jsx("source", {
                        src: "https://nexdeve.com/nexdeve.mp4",
                        type: "video/mp4",
                      }),
                      "Your browser does not support the video tag.",
                    ],
                  }),
                  p.jsx("div", {
                    className:
                      "absolute inset-0 bg-gradient-to-t from-dark-bg/40 via-transparent to-transparent z-20 pointer-events-none",
                  }),
                  p.jsx("div", {
                    className:
                      "absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[40px] md:rounded-[60px] z-30 pointer-events-none",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  MA = [
    { label: "App Development", value: 99 },
    { label: "Web Development", value: 99 },
    { label: "SEO Optimization", value: 99 },
  ],
  hc = ({ value: i, suffix: a = "" }) => {
    const l = Zy(0),
      o = Yw(l, (f) => Math.round(f) + a),
      c = I0.useRef(null),
      h = u5(c, { once: !0 });
    return (
      G.useEffect(() => {
        if (h) return l5(l, i, { duration: 2, ease: "easeOut" }).stop;
      }, [h, l, i]),
      p.jsx(Kt.div, { ref: c, children: o })
    );
  },
  NA = () =>
    p.jsxs("section", {
      id: "about",
      className: "py-24 space-y-20",
      children: [
        p.jsxs("div", {
          className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
          children: [
            p.jsxs(Kt.div, {
              initial: { opacity: 0, x: -40 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: !0 },
              className: "space-y-8",
              children: [
                p.jsxs("div", {
                  className:
                    "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/8 text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-[0.3em]",
                  children: [
                    p.jsx(bA, { size: 14, className: "text-accent" }),
                    "Introduction",
                  ],
                }),
                p.jsxs("h2", {
                  className:
                    "text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white",
                  children: [
                    "Crafting Digital ",
                    p.jsx("br", {}),
                    p.jsx("span", {
                      className: "text-accent",
                      children: "Masterpieces",
                    }),
                  ],
                }),
                p.jsxs("p", {
                  className:
                    "text-lg text-slate-600 dark:text-white/40 leading-relaxed",
                  children: [
                    "I'm ",
                    p.jsx("span", {
                      className: "font-bold text-slate-900 dark:text-white",
                      children: "Avi Sarder",
                    }),
                    ", a passionate developer and digital strategist based in Bhola, Barisal. I bridge the gap between complex backend logic and elegant frontend design.",
                  ],
                }),
                p.jsx("p", {
                  className:
                    "text-lg text-slate-600 dark:text-white/40 leading-relaxed",
                  children:
                    "My mission is simple: to help businesses and bloggers succeed by building high-performance tools and crafting compelling, SEO-optimized articles that drive organic growth and establish authority.",
                }),
                p.jsxs("div", {
                  className: "grid grid-cols-3 gap-6 pt-4",
                  children: [
                    p.jsxs("div", {
                      className: "space-y-1",
                      children: [
                        p.jsx("div", {
                          className: "text-3xl font-bold text-accent",
                          children: p.jsx(hc, { value: 6, suffix: "+" }),
                        }),
                        p.jsx("div", {
                          className:
                            "text-[10px] uppercase tracking-widest text-slate-400 font-bold",
                          children: "Years Exp.",
                        }),
                      ],
                    }),
                    p.jsxs("div", {
                      className: "space-y-1",
                      children: [
                        p.jsx("div", {
                          className: "text-3xl font-bold text-accent",
                          children: p.jsx(hc, { value: 500, suffix: "+" }),
                        }),
                        p.jsx("div", {
                          className:
                            "text-[10px] uppercase tracking-widest text-slate-400 font-bold",
                          children: "Projects",
                        }),
                      ],
                    }),
                    p.jsxs("div", {
                      className: "space-y-1",
                      children: [
                        p.jsx("div", {
                          className: "text-3xl font-bold text-accent",
                          children: p.jsx(hc, { value: 100, suffix: "k+" }),
                        }),
                        p.jsx("div", {
                          className:
                            "text-[10px] uppercase tracking-widest text-slate-400 font-bold",
                          children: "Followers",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            p.jsxs(Kt.div, {
              initial: { opacity: 0, x: 40 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: !0 },
              className:
                "glass-panel p-10 rounded-[40px] space-y-10 border-slate-100 dark:border-white/5",
              children: [
                p.jsxs("div", {
                  className: "space-y-2",
                  children: [
                    p.jsx("h3", {
                      className:
                        "text-2xl font-bold text-slate-900 dark:text-white",
                      children: "Core Competencies",
                    }),
                    p.jsx("p", {
                      className: "text-sm text-slate-500 dark:text-white/30",
                      children: "Mastered skills that drive results.",
                    }),
                  ],
                }),
                p.jsx("div", {
                  className: "space-y-8",
                  children: MA.map((i, a) =>
                    p.jsxs(
                      "div",
                      {
                        className: "space-y-3",
                        children: [
                          p.jsxs("div", {
                            className: "flex justify-between items-end",
                            children: [
                              p.jsx("span", {
                                className:
                                  "text-sm font-bold text-slate-700 dark:text-white/70",
                                children: i.label,
                              }),
                              p.jsxs("span", {
                                className: "text-xs font-mono text-accent",
                                children: [i.value, "%"],
                              }),
                            ],
                          }),
                          p.jsx("div", {
                            className:
                              "h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden",
                            children: p.jsx(Kt.div, {
                              initial: { width: 0 },
                              whileInView: { width: `${i.value}%` },
                              viewport: { once: !0 },
                              transition: { duration: 1.5, ease: "easeOut" },
                              className:
                                "h-full bg-accent rounded-full shadow-[0_0_10px_#1877f2]",
                            }),
                          }),
                        ],
                      },
                      a,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        p.jsxs("div", {
          className: "space-y-12",
          children: [
            p.jsxs("div", {
              className: "space-y-4 text-center",
              children: [
                p.jsxs("div", {
                  className:
                    "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/8 text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-[0.3em]",
                  children: [
                    p.jsx($y, { size: 14, className: "text-accent" }),
                    "Career Path",
                  ],
                }),
                p.jsx("h2", {
                  className:
                    "text-3xl md:text-5xl font-bold tracking-tighter text-slate-900 dark:text-white",
                  children: "My Professional Journey",
                }),
              ],
            }),
            p.jsx("div", {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
              children: [
                {
                  year: "2026",
                  role: "Principal Architect",
                  company: "Self-Employed",
                },
                { year: "2025", role: "Senior Designer", company: "Freelance" },
                {
                  year: "2024",
                  role: "Lead Developer",
                  company: "Blogger Themes",
                },
                { year: "2023", role: "SEO Specialist", company: "Freelance" },
              ].map((i, a) =>
                p.jsxs(
                  Kt.div,
                  {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: !0 },
                    transition: { delay: a * 0.1 },
                    className:
                      "glass-panel p-8 rounded-3xl border-slate-100 dark:border-white/5 space-y-4 group hover:border-accent/20 transition-all",
                    children: [
                      p.jsx("div", {
                        className:
                          "text-xs font-mono text-accent font-bold bg-accent/5 px-3 py-1 rounded-full inline-block",
                        children: i.year,
                      }),
                      p.jsxs("div", {
                        className: "space-y-1",
                        children: [
                          p.jsx("h4", {
                            className:
                              "font-bold text-slate-900 dark:text-white group-hover:text-accent transition-colors",
                            children: i.role,
                          }),
                          p.jsx("p", {
                            className:
                              "text-xs text-slate-400 uppercase tracking-widest font-bold",
                            children: i.company,
                          }),
                        ],
                      }),
                    ],
                  },
                  a,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  jA = [
    {
      title: "Web Development",
      desc: "Full stack web apps using React, Next.js & Node.js. Fast, responsive, and SEO optimized.",
      icon: ev,
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Blogger Customization",
      desc: "Expert Blogger theme development and customization. High performance and unique designs.",
      icon: sv,
      color: "from-orange-500/20 to-amber-500/20",
    },
    {
      title: "SEO Optimization",
      desc: "Technical SEO and content strategy to drive organic growth and establish authority.",
      icon: gf,
      color: "from-yellow-500/20 to-amber-500/20",
    },
    {
      title: "Article Writing",
      desc: "High-quality, SEO-optimized articles that engage readers and rank on search engines.",
      icon: gA,
      color: "from-emerald-500/20 to-teal-500/20",
    },
    {
      title: "Security & Protection",
      desc: "Military-grade protection for apps. Anti-DDoS, APK Obfuscation, and Firewall configuration.",
      icon: lv,
      color: "from-red-500/20 to-orange-500/20",
    },
    {
      title: "Automation Bots",
      desc: "Advanced Telegram/Discord bots for business. Auto-reply, payment handling, and management.",
      icon: Iy,
      color: "from-purple-500/20 to-pink-500/20",
    },
  ],
  DA = () =>
    p.jsxs("section", {
      id: "services",
      className: "space-y-20 py-20",
      children: [
        p.jsxs(Kt.div, {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0 },
          className: "text-center space-y-5",
          children: [
            p.jsxs("div", {
              className:
                "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/8 text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-[0.3em] mx-auto",
              children: [
                p.jsx(Bc, { size: 14, className: "text-accent" }),
                "What We Offer",
              ],
            }),
            p.jsx("h2", {
              className:
                "text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-slate-900 dark:text-white",
              children: "Premium Services",
            }),
            p.jsx("p", {
              className:
                "text-slate-500 dark:text-white/30 max-w-2xl mx-auto text-lg",
              children:
                "High-performance solutions tailored for maximum security and efficiency.",
            }),
          ],
        }),
        p.jsx("div", {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          children: jA.map((i, a) =>
            p.jsxs(
              Kt.div,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { delay: a * 0.1 },
                className:
                  "glass-panel p-10 group relative overflow-hidden border-slate-100 dark:border-white/5 hover:border-accent/20 transition-all duration-500 rounded-2xl",
                children: [
                  p.jsx("div", {
                    className: `absolute inset-0 bg-gradient-to-br ${i.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`,
                  }),
                  p.jsxs("div", {
                    className: "relative z-10 flex flex-col gap-6",
                    children: [
                      p.jsx("div", {
                        className:
                          "w-14 h-14 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/8 flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-500 shadow-sm",
                        children: p.jsx(i.icon, { size: 24 }),
                      }),
                      p.jsxs("div", {
                        className: "space-y-3",
                        children: [
                          p.jsx("h3", {
                            className:
                              "text-xl font-bold tracking-tight group-hover:text-accent transition-colors text-slate-800 dark:text-white",
                            children: i.title,
                          }),
                          p.jsx("p", {
                            className:
                              "text-slate-500 dark:text-white/35 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-white/55 transition-colors",
                            children: i.desc,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              a,
            ),
          ),
        }),
      ],
    }),
  zA = {
    Frontend: {
      icon: ev,
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "JavaScript (ES6+)",
        "Framer Motion",
      ],
    },
    Backend: {
      icon: Iy,
      skills: [
        "Node.js",
        "Express",
        "PHP",
        "Laravel",
        "MongoDB",
        "PostgreSQL",
        "Firebase",
        "REST APIs",
      ],
    },
    "Blogger & SEO": {
      icon: sv,
      skills: [
        "Blogger/XML",
        "Theme Customization",
        "Technical SEO",
        "Content Strategy",
        "Article Writing",
        "Google Search Console",
        "Analytics",
      ],
    },
    Tools: {
      icon: gf,
      skills: [
        "GitHub",
        "VS Code",
        "Postman",
        "Figma",
        "Selenium",
        "Puppeteer",
        "Malware Removal",
        "DDoS Mitigation",
      ],
    },
  },
  CA = () =>
    p.jsxs("section", {
      id: "arsenal",
      className: "space-y-20 py-20",
      children: [
        p.jsxs(Kt.div, {
          initial: { opacity: 0, x: -40 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !0 },
          className:
            "flex flex-col md:flex-row md:items-end justify-between gap-8",
          children: [
            p.jsxs("div", {
              className: "space-y-4",
              children: [
                p.jsxs("div", {
                  className:
                    "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/8 text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-[0.3em]",
                  children: [
                    p.jsx(R5, { size: 14, className: "text-accent" }),
                    "Tech Stack",
                  ],
                }),
                p.jsx("h2", {
                  className:
                    "text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-slate-900 dark:text-white",
                  children: "Expert Arsenal",
                }),
                p.jsx("p", {
                  className:
                    "text-slate-500 dark:text-white/30 text-xl max-w-2xl",
                  children:
                    "Advanced technologies mastered for high-performance and secure solutions.",
                }),
              ],
            }),
            p.jsxs("div", {
              className:
                "flex items-center gap-3 text-xs font-mono text-accent uppercase tracking-[0.2em] bg-accent/5 px-4 py-2 rounded-full border border-accent/10",
              children: [
                p.jsx(g5, { size: 14, className: "animate-pulse" }),
                "Active",
              ],
            }),
          ],
        }),
        p.jsx("div", {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6",
          children: Object.entries(zA).map(([i, a], l) =>
            p.jsxs(
              Kt.div,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { delay: l * 0.1 },
                className:
                  "glass-panel p-8 flex flex-col h-full border-slate-100 dark:border-white/5 group/card hover:border-accent/15 transition-colors duration-300 rounded-2xl",
                children: [
                  p.jsxs("div", {
                    className: "flex items-center justify-between mb-8",
                    children: [
                      p.jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [
                          p.jsx("div", {
                            className:
                              "w-10 h-10 rounded-xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent group-hover/card:scale-110 transition-transform duration-300",
                            children: p.jsx(a.icon, { size: 20 }),
                          }),
                          p.jsx("h3", {
                            className:
                              "text-sm font-mono text-accent uppercase tracking-widest font-bold",
                            children: i,
                          }),
                        ],
                      }),
                      p.jsx("span", {
                        className:
                          "text-[10px] text-slate-400 dark:text-white/20 font-mono bg-slate-50 dark:bg-white/3 px-2.5 py-1 rounded-full border border-slate-100 dark:border-white/5",
                        children: a.skills.length,
                      }),
                    ],
                  }),
                  p.jsx("div", {
                    className: "flex flex-wrap gap-2",
                    children: a.skills.map((o) =>
                      p.jsx(
                        "span",
                        {
                          className:
                            "px-3 py-1.5 rounded-lg bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 text-[10px] md:text-xs font-mono text-slate-500 dark:text-white/40 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-300 shadow-sm",
                          children: o,
                        },
                        o,
                      ),
                    ),
                  }),
                ],
              },
              i,
            ),
          ),
        }),
      ],
    }),
  OA = [
    {
      id: 1,
      title: "Al Safwah Kitchens KSA",
      desc: "Premium business website for a leading kitchen brand, focused on lead generation.",
      longDesc:
        "A high-end corporate website developed for Al Safwah Kitchens in Saudi Arabia. The project focused on creating a luxurious digital presence that showcases their premium kitchen designs while optimizing for local SEO and lead conversion. Features include a dynamic product gallery, interactive contact forms, and a fully responsive design tailored for high-end clientele.",
      tags: ["HTML5", "Bootstrap", "JS"],
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Bootstrap 5",
        "PHP",
        "MySQL",
        "Google Maps API",
      ],
      category: "Web Development",
      image: "https://picsum.photos/seed/kitchen/800/600",
      gallery: [
        "https://picsum.photos/seed/kitchen1/800/600",
        "https://picsum.photos/seed/kitchen2/800/600",
        "https://picsum.photos/seed/kitchen3/800/600",
      ],
      link: "https://alsafwahkitchens.com",
      github: "#",
    },
    {
      id: 2,
      title: "Connect Me Template",
      desc: "Social portfolio template with Neumorphism design system for creators.",
      longDesc:
        "Connect Me is a specialized Blogger template designed for influencers and digital creators. It utilizes a modern Neumorphism UI style to provide a unique, tactile feel. The template is highly customizable via the Blogger layout editor and includes built-in SEO optimization, lightning-fast load times, and deep social media integration.",
      tags: ["Blogger", "CSS3", "jQuery"],
      technologies: [
        "XML",
        "CSS3",
        "jQuery",
        "Blogger API",
        "JSON-LD",
        "SVG Icons",
      ],
      category: "App Development",
      image: "https://picsum.photos/seed/connect/800/600",
      gallery: [
        "https://picsum.photos/seed/connect1/800/600",
        "https://picsum.photos/seed/connect2/800/600",
        "https://picsum.photos/seed/connect3/800/600",
      ],
      link: "https://connectme-demo.blogspot.com",
      github: "https://github.com/Avi Sarderowner/connect-me",
    },
    {
      id: 3,
      title: "Aura Minimalist Theme",
      desc: "Lightning-fast, typography-focused minimalist theme optimized for Core Web Vitals.",
      longDesc:
        "Aura is a premium Blogger theme built for professional writers and bloggers who prioritize content and speed. It achieves a perfect 100/100 score on Google PageSpeed Insights. The theme features a clean, minimalist aesthetic with a focus on readability, dark mode support, and advanced SEO features that help content rank higher in search results.",
      tags: ["XML", "SEO", "Speed"],
      technologies: [
        "XML",
        "Vanilla JS",
        "Critical CSS",
        "Schema.org Markup",
        "WebP Support",
      ],
      category: "SEO Optimization",
      image: "https://picsum.photos/seed/aura/800/600",
      gallery: [
        "https://picsum.photos/seed/aura1/800/600",
        "https://picsum.photos/seed/aura2/800/600",
        "https://picsum.photos/seed/aura3/800/600",
      ],
      link: "https://aura-demo.blogspot.com",
      github: "#",
    },
    {
      id: 4,
      title: "NexGuard Security Suite",
      desc: "Advanced malware detection and removal tool for web applications.",
      longDesc:
        "NexGuard is a comprehensive security suite designed to protect web applications from common vulnerabilities and malware. It features real-time scanning, automated DDoS mitigation, and a detailed reporting dashboard. The tool was built to address the growing need for accessible yet powerful security solutions for small to medium-sized businesses.",
      tags: ["Security", "Python", "Node.js"],
      technologies: [
        "Python",
        "Node.js",
        "Redis",
        "Docker",
        "Shell Scripting",
        "React",
      ],
      category: "Web Development",
      image: "https://picsum.photos/seed/security/800/600",
      gallery: [
        "https://picsum.photos/seed/security1/800/600",
        "https://picsum.photos/seed/security2/800/600",
        "https://picsum.photos/seed/security3/800/600",
      ],
      link: "#",
      github: "https://github.com/Avi Sarderowner/nexguard",
    },
  ],
  RA = ["All", "App Development", "Web Development", "SEO Optimization"],
  VA = () => {
    const [i, a] = G.useState(""),
      [l, o] = G.useState("All"),
      c = OA.filter((h) => {
        const f =
            h.title.toLowerCase().includes(i.toLowerCase()) ||
            h.tags.some((y) => y.toLowerCase().includes(i.toLowerCase())),
          m = l === "All" || h.category === l;
        return f && m;
      });
    return p.jsxs("section", {
      id: "portfolio",
      className: "py-24 space-y-16",
      children: [
        p.jsx("div", {
          className:
            "flex flex-col md:flex-row md:items-end justify-between gap-8",
          children: p.jsxs("div", {
            className: "space-y-4",
            children: [
              p.jsxs("div", {
                className:
                  "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/8 text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-[0.3em]",
                children: [
                  p.jsx(tA, { size: 14, className: "text-accent" }),
                  "Our Masterpieces",
                ],
              }),
              p.jsx("h2", {
                className:
                  "text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white",
                children: "Selected Works",
              }),
              p.jsx("p", {
                className:
                  "text-slate-500 dark:text-white/30 text-xl max-w-2xl",
                children:
                  "Explore my latest projects, ranging from high-performance business websites to custom Blogger themes and tools.",
              }),
            ],
          }),
        }),
        p.jsxs("div", {
          className: "space-y-8",
          children: [
            p.jsxs("div", {
              className:
                "flex flex-col md:flex-row gap-6 items-center justify-between",
              children: [
                p.jsxs("div", {
                  className: "relative w-full md:w-96 group",
                  children: [
                    p.jsx(aA, {
                      className:
                        "absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors",
                      size: 18,
                    }),
                    p.jsx("input", {
                      type: "text",
                      placeholder:
                        "Search projects by name, tag, or technology...",
                      value: i,
                      onChange: (h) => a(h.target.value),
                      className:
                        "w-full pl-12 pr-4 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:border-accent/50 transition-all text-sm shadow-sm",
                    }),
                  ],
                }),
                p.jsx("div", {
                  className: "flex flex-wrap gap-2",
                  children: RA.map((h) =>
                    p.jsx(
                      "button",
                      {
                        onClick: () => o(h),
                        className: `px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${l === h ? "bg-accent text-white shadow-lg shadow-accent/20" : "bg-white dark:bg-white/5 text-slate-500 dark:text-white/40 border border-slate-200 dark:border-white/10 hover:border-accent/30"}`,
                        children: h,
                      },
                      h,
                    ),
                  ),
                }),
              ],
            }),
            p.jsx("div", {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
              children: p.jsx(Cs, {
                mode: "popLayout",
                children: c.map((h) =>
                  p.jsxs(
                    Kt.div,
                    {
                      layout: !0,
                      initial: { opacity: 0, scale: 0.9 },
                      animate: { opacity: 1, scale: 1 },
                      exit: { opacity: 0, scale: 0.9 },
                      transition: { duration: 0.4 },
                      className:
                        "glass-panel group overflow-hidden rounded-3xl border-slate-100 dark:border-white/5 hover:border-accent/20 transition-all duration-500",
                      children: [
                        p.jsxs("div", {
                          className: "relative aspect-[4/3] overflow-hidden",
                          children: [
                            p.jsx("img", {
                              src: h.image,
                              alt: h.title,
                              loading: "lazy",
                              className:
                                "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700",
                              referrerPolicy: "no-referrer",
                            }),
                            p.jsx("div", {
                              className:
                                "absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8",
                              children: p.jsx("div", {
                                className: "flex gap-4",
                                children: p.jsx("div", {
                                  className:
                                    "w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent transition-colors",
                                  children: p.jsx(gf, { size: 20 }),
                                }),
                              }),
                            }),
                          ],
                        }),
                        p.jsxs("div", {
                          className: "p-8 space-y-4",
                          children: [
                            p.jsx("div", {
                              className: "flex flex-wrap gap-2",
                              children: h.tags.map((f) =>
                                p.jsxs(
                                  "span",
                                  {
                                    className:
                                      "text-[10px] font-mono text-accent bg-accent/5 px-2 py-1 rounded-md border border-accent/10",
                                    children: ["#", f],
                                  },
                                  f,
                                ),
                              ),
                            }),
                            p.jsx("h3", {
                              className:
                                "text-xl font-bold text-slate-900 dark:text-white group-hover:text-accent transition-colors",
                              children: h.title,
                            }),
                            p.jsx("p", {
                              className:
                                "text-sm text-slate-500 dark:text-white/30 line-clamp-2",
                              children: h.desc,
                            }),
                          ],
                        }),
                      ],
                    },
                    h.id,
                  ),
                ),
              }),
            }),
            c.length === 0 &&
              p.jsxs(Kt.div, {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                className: "text-center py-20 space-y-4",
                children: [
                  p.jsx("div", {
                    className:
                      "w-20 h-20 bg-slate-50 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto text-slate-300",
                    children: p.jsx(lA, { size: 40 }),
                  }),
                  p.jsx("h3", {
                    className:
                      "text-2xl font-bold text-slate-900 dark:text-white",
                    children: "No Projects Found",
                  }),
                  p.jsx("p", {
                    className: "text-slate-500 dark:text-white/30",
                    children: "Try adjusting your search or filter criteria.",
                  }),
                ],
              }),
          ],
        }),
      ],
    });
  },
  _A = [
    {
      name: "Alex Johnson",
      role: "CEO, TechFlow",
      text: "Avi Sarder transformed our app's security. Their reverse engineering skills are unmatched. The attention to detail and professional approach made a huge difference in our project's success.",
      rating: 5,
      avatar: "https://picsum.photos/seed/alex/100/100",
    },
    {
      name: "Sarah Chen",
      role: "Product Manager",
      text: "The automation bots they built saved us 20+ hours a week. Highly professional team with deep technical knowledge. They delivered exactly what we needed on time.",
      rating: 5,
      avatar: "https://picsum.photos/seed/sarah/100/100",
    },
    {
      name: "Michael Smith",
      role: "Independent Dev",
      text: "Malware removal was fast and thorough. My site is now cleaner and faster than ever. I highly recommend their services for anyone dealing with security issues.",
      rating: 5,
      avatar: "https://picsum.photos/seed/michael/100/100",
    },
    {
      name: "Elena Rodriguez",
      role: "Startup Founder",
      text: "Incredible attention to detail. The Flutter app they developed is flawless and performs beautifully across all devices. A truly talented team of developers.",
      rating: 5,
      avatar: "https://picsum.photos/seed/elena/100/100",
    },
    {
      name: "David Kim",
      role: "Security Lead",
      text: "Their penetration testing report was the most detailed I've ever seen. Outstanding work that helped us identify and fix critical vulnerabilities before they could be exploited.",
      rating: 5,
      avatar: "https://picsum.photos/seed/david/100/100",
    },
    {
      name: "James Wilson",
      role: "Blogger",
      text: "The custom Blogger theme they created is stunning and incredibly fast. My traffic has increased significantly since the redesign. Excellent SEO optimization as well.",
      rating: 5,
      avatar: "https://picsum.photos/seed/james/100/100",
    },
  ],
  LA = () =>
    p.jsxs("section", {
      id: "testimonials",
      className: "py-24 space-y-16",
      children: [
        p.jsxs("div", {
          className: "text-center space-y-4",
          children: [
            p.jsxs("div", {
              className:
                "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/8 text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-[0.3em]",
              children: [
                p.jsx(nA, { size: 14, className: "text-accent" }),
                "Testimonials",
              ],
            }),
            p.jsx("h2", {
              className:
                "text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white",
              children: "Client Success Stories",
            }),
            p.jsx("p", {
              className:
                "text-slate-500 dark:text-white/30 text-xl max-w-2xl mx-auto",
              children:
                "Trusted by companies and individuals worldwide for elite security and full-stack solutions.",
            }),
          ],
        }),
        p.jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
          children: _A.map((i, a) =>
            p.jsxs(
              Kt.div,
              {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { delay: a * 0.1 },
                className:
                  "glass-panel p-8 rounded-[32px] border-slate-100 dark:border-white/5 flex flex-col justify-between group hover:border-accent/20 transition-all",
                children: [
                  p.jsxs("div", {
                    className: "space-y-6",
                    children: [
                      p.jsx("div", {
                        className: "flex items-center gap-1",
                        children: [...Array(i.rating)].map((l, o) =>
                          p.jsx(
                            mA,
                            { size: 16, className: "fill-accent text-accent" },
                            o,
                          ),
                        ),
                      }),
                      p.jsxs("p", {
                        className:
                          "text-slate-600 dark:text-white/50 leading-relaxed italic",
                        children: ['"', i.text, '"'],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className:
                      "flex items-center gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-white/5",
                    children: [
                      p.jsx("div", {
                        className:
                          "w-12 h-12 rounded-full overflow-hidden border-2 border-accent/10",
                        children: p.jsx("img", {
                          src: i.avatar,
                          alt: i.name,
                          className: "w-full h-full object-cover",
                          loading: "lazy",
                          referrerPolicy: "no-referrer",
                        }),
                      }),
                      p.jsxs("div", {
                        children: [
                          p.jsx("h4", {
                            className:
                              "font-bold text-slate-900 dark:text-white group-hover:text-accent transition-colors",
                            children: i.name,
                          }),
                          p.jsx("p", {
                            className:
                              "text-xs text-slate-400 dark:text-white/30 font-bold uppercase tracking-widest",
                            children: i.role,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              a,
            ),
          ),
        }),
      ],
    }),
  BA = () => {
    const [i, a] = G.useState({
        name: "",
        email: "",
        subject: "",
        message: "",
      }),
      [l, o] = G.useState("idle"),
      c = async (f) => {
        (f.preventDefault(), o("loading"));
        try {
          (
            await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(i),
            })
          ).ok
            ? (o("success"),
              a({ name: "", email: "", subject: "", message: "" }),
              setTimeout(() => o("idle"), 5e3))
            : (o("error"), setTimeout(() => o("idle"), 5e3));
        } catch (m) {
          (console.error("Submission error:", m),
            o("error"),
            setTimeout(() => o("idle"), 5e3));
        }
      },
      h = (f) => {
        a((m) => ({ ...m, [f.target.name]: f.target.value }));
      };
    return p.jsx("section", {
      id: "contact",
      className: "py-24",
      children: p.jsxs("div", {
        className:
          "glass-panel p-10 md:p-20 rounded-[40px] border-slate-100 dark:border-white/5 relative overflow-hidden",
        children: [
          p.jsx("div", {
            className:
              "absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[120px] -mr-48 -mt-48 rounded-full",
          }),
          p.jsx("div", {
            className:
              "absolute bottom-0 left-0 w-96 h-96 bg-accent/5 blur-[120px] -ml-48 -mb-48 rounded-full",
          }),
          p.jsxs("div", {
            className:
              "relative z-10 flex flex-col lg:flex-row gap-16 items-start",
            children: [
              p.jsxs("div", {
                className: "flex-1 space-y-12",
                children: [
                  p.jsxs("div", {
                    className: "space-y-6",
                    children: [
                      p.jsxs("div", {
                        className: "flex items-center gap-4",
                        children: [
                          p.jsx("img", {
                            src: "https://Avi Sarder.com/logo.png",
                            alt: "Avi Sarder Logo",
                            loading: "lazy",
                            className:
                              "w-12 h-12 rounded-xl shadow-lg shadow-accent/10",
                            referrerPolicy: "no-referrer",
                          }),
                          p.jsxs("div", {
                            className:
                              "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/8 text-xs font-mono text-slate-400 dark:text-white/30 uppercase tracking-[0.3em]",
                            children: [
                              p.jsx(P5, { size: 14, className: "text-accent" }),
                              "Connect With Me",
                            ],
                          }),
                        ],
                      }),
                      p.jsxs("h2", {
                        className:
                          "text-4xl md:text-6xl font-bold tracking-tighter text-slate-900 dark:text-white",
                        children: [
                          "Let's talk about your ",
                          p.jsx("br", {}),
                          p.jsx("span", {
                            className: "text-accent text-5xl md:text-7xl",
                            children: "next project.",
                          }),
                        ],
                      }),
                      p.jsx("p", {
                        className:
                          "text-slate-500 dark:text-white/35 text-xl leading-relaxed max-w-xl",
                        children:
                          "I'm currently available for freelance projects and open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "space-y-8",
                    children: [
                      p.jsxs("div", {
                        className: "flex items-center gap-6 group",
                        children: [
                          p.jsx("div", {
                            className:
                              "w-14 h-14 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform shadow-sm",
                            children: p.jsx(av, { size: 24 }),
                          }),
                          p.jsxs("div", {
                            children: [
                              p.jsx("div", {
                                className:
                                  "text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1",
                                children: "Location",
                              }),
                              p.jsx("div", {
                                className:
                                  "text-lg font-bold text-slate-800 dark:text-white",
                                children: "Bangladesh",
                              }),
                            ],
                          }),
                        ],
                      }),
                      p.jsxs("div", {
                        className: "flex items-center gap-6 group",
                        children: [
                          p.jsx("a", {
                            href: "mailto:Avi Sarderowner@gmail.com",
                            className:
                              "w-14 h-14 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform shadow-sm",
                            children: p.jsx(iv, { size: 24 }),
                          }),
                          p.jsxs("div", {
                            children: [
                              p.jsx("div", {
                                className:
                                  "text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1",
                                children: "Email Me",
                              }),
                              p.jsx("div", {
                                className:
                                  "text-lg font-bold text-slate-800 dark:text-white",
                                children: "Avi Sarderowner@gmail.com",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              p.jsx("div", {
                className:
                  "w-full lg:w-[500px] glass-panel p-8 md:p-10 rounded-[32px] border-slate-100 dark:border-white/5 bg-white/50 dark:bg-white/5 shadow-xl",
                children: p.jsxs("form", {
                  onSubmit: c,
                  className: "space-y-6",
                  children: [
                    p.jsxs("div", {
                      className: "space-y-2",
                      children: [
                        p.jsx("label", {
                          className:
                            "text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-2",
                          children: "Your Name",
                        }),
                        p.jsx("input", {
                          type: "text",
                          name: "name",
                          value: i.name,
                          onChange: h,
                          required: !0,
                          placeholder: "Enter your name...",
                          className:
                            "w-full px-6 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:border-accent/50 transition-all text-sm shadow-sm",
                        }),
                      ],
                    }),
                    p.jsxs("div", {
                      className: "space-y-2",
                      children: [
                        p.jsx("label", {
                          className:
                            "text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-2",
                          children: "Email Address",
                        }),
                        p.jsx("input", {
                          type: "email",
                          name: "email",
                          value: i.email,
                          onChange: h,
                          required: !0,
                          placeholder: "Enter your email...",
                          className:
                            "w-full px-6 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:border-accent/50 transition-all text-sm shadow-sm",
                        }),
                      ],
                    }),
                    p.jsxs("div", {
                      className: "space-y-2",
                      children: [
                        p.jsx("label", {
                          className:
                            "text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-2",
                          children: "Subject",
                        }),
                        p.jsx("input", {
                          type: "text",
                          name: "subject",
                          value: i.subject,
                          onChange: h,
                          required: !0,
                          placeholder: "What is this about?",
                          className:
                            "w-full px-6 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:border-accent/50 transition-all text-sm shadow-sm",
                        }),
                      ],
                    }),
                    p.jsxs("div", {
                      className: "space-y-2",
                      children: [
                        p.jsx("label", {
                          className:
                            "text-[10px] uppercase tracking-widest text-slate-400 font-bold ml-2",
                          children: "Your Message",
                        }),
                        p.jsx("textarea", {
                          rows: 4,
                          name: "message",
                          value: i.message,
                          onChange: h,
                          required: !0,
                          placeholder: "Tell me about your project...",
                          className:
                            "w-full px-6 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:border-accent/50 transition-all text-sm shadow-sm resize-none",
                        }),
                      ],
                    }),
                    p.jsx("button", {
                      disabled: l === "loading",
                      className:
                        "w-full py-5 bg-accent text-white rounded-2xl font-bold hover:bg-accent-hover transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed",
                      children:
                        l === "loading"
                          ? p.jsx("div", {
                              className:
                                "w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin",
                            })
                          : l === "success"
                            ? p.jsxs("span", {
                                className: "flex items-center gap-2",
                                children: [
                                  "Sent Successfully ",
                                  p.jsx(C5, { size: 18 }),
                                ],
                              })
                            : l === "error"
                              ? p.jsxs("span", {
                                  className: "flex items-center gap-2",
                                  children: [
                                    "Failed to Send ",
                                    p.jsx(D5, { size: 18 }),
                                  ],
                                })
                              : p.jsxs(p.Fragment, {
                                  children: [
                                    "Send Message",
                                    p.jsx(rA, {
                                      size: 18,
                                      className:
                                        "group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform",
                                    }),
                                  ],
                                }),
                    }),
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
    });
  },
  kA = () =>
    p.jsx("footer", {
      className: "py-16 border-t border-slate-100 dark:border-white/5",
      children: p.jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-3 gap-12 items-center",
        children: [
          p.jsxs("div", {
            className: "space-y-4",
            children: [
              p.jsxs("div", {
                className: "flex items-center gap-3",
                children: [
                  p.jsx("img", {
                    src: "https://Avi Sarder.com/logo.png",
                    alt: "Logo",
                    loading: "lazy",
                    className: "w-8 h-8 rounded-lg",
                    referrerPolicy: "no-referrer",
                  }),
                  p.jsxs("span", {
                    className:
                      "font-mono font-bold tracking-tighter text-xl text-slate-900 dark:text-white",
                    children: [
                      "Avi Sarder",
                      p.jsx("span", {
                        className: "text-accent",
                        children: ".",
                      }),
                    ],
                  }),
                ],
              }),
              p.jsx("p", {
                className:
                  "text-sm text-slate-500 dark:text-white/30 leading-relaxed max-w-xs",
                children:
                  "Transforming ideas into digital reality. Creating high-performance websites and unique digital experiences that leave a lasting impression.",
              }),
            ],
          }),
          p.jsx("div", {
            className: "flex justify-center gap-6",
            children: [
              { icon: H5, href: "https://www.facebook.com/nex.deve.584941" },
              { icon: vA, href: "https://x.com/Avi Sarderowner" },
              {
                icon: nv,
                href: "https://www.linkedin.com/in/nex-deve-b892643b5/",
              },
              { icon: tv, href: "https://github.com/Avi Sarderowner" },
            ].map((i, a) =>
              p.jsx(
                "a",
                {
                  href: i.href,
                  target: "_blank",
                  className:
                    "w-12 h-12 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 flex items-center justify-center text-slate-400 hover:text-accent hover:border-accent/30 transition-all shadow-sm",
                  children: p.jsx(i.icon, { size: 20 }),
                },
                a,
              ),
            ),
          }),
          p.jsxs("div", {
            className: "text-right space-y-2",
            children: [
              p.jsx("p", {
                className:
                  "text-sm text-slate-400 dark:text-white/20 font-mono uppercase tracking-widest",
                children: "© 2026 Avi Sarder. All Rights Reserved.",
              }),
              p.jsxs("div", {
                className:
                  "flex justify-end gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-400",
                children: [
                  p.jsx("a", {
                    href: "#",
                    className: "hover:text-accent transition-colors",
                    children: "Privacy Policy",
                  }),
                  p.jsx("a", {
                    href: "#",
                    className: "hover:text-accent transition-colors",
                    children: "Terms of Service",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  UA = () => window.innerWidth < 768,
  HA = () => {
    const i = G.useRef(null);
    return (
      G.useEffect(() => {
        if (UA()) return;
        const a = i.current;
        if (!a) return;
        const l = a.getContext("2d", { alpha: !0 });
        if (!l) return;
        let o = (a.width = window.innerWidth),
          c = (a.height = window.innerHeight),
          h,
          f;
        const m = () => {
          (f && window.cancelAnimationFrame(f),
            (f = window.requestAnimationFrame(() => {
              ((o = a.width = window.innerWidth),
                (c = a.height = window.innerHeight));
            })));
        };
        window.addEventListener("resize", m, { passive: !0 });
        class y {
          constructor(w, C) {
            ((this.x = w),
              (this.y = C),
              (this.segments = [{ x: w, y: C }]),
              (this.opacity = 1),
              (this.hue = Math.random() > 0.5 ? 210 : 190),
              (this.width = 0.5 + Math.random() * 1),
              this.generate());
          }
          generate() {
            let w = this.x,
              C = this.y;
            const V = 6 + Math.random() * 6;
            for (let _ = 0; _ < V; _++)
              ((w += (Math.random() - 0.5) * 30),
                (C += Math.random() * (c / V)),
                this.segments.push({ x: w, y: C }));
          }
          draw(w) {
            (w.beginPath(),
              (w.strokeStyle = `hsla(${this.hue}, 100%, 75%, ${this.opacity})`),
              (w.lineWidth = this.width),
              w.moveTo(this.segments[0].x, this.segments[0].y));
            for (let C = 1; C < this.segments.length; C++)
              w.lineTo(this.segments[C].x, this.segments[C].y);
            w.stroke();
          }
        }
        let g = [],
          x = 0;
        const b = 1e3 / 30,
          S = (M) => {
            if (((h = requestAnimationFrame(S)), document.hidden)) return;
            const w = M - x;
            w < b ||
              ((x = M - (w % b)),
              l.clearRect(0, 0, o, c),
              Math.random() < 0.003 && g.push(new y(Math.random() * o, 0)),
              (g = g.filter(
                (C) => (
                  (C.opacity -= 0.05),
                  C.opacity <= 0 ? !1 : (C.draw(l), !0)
                ),
              )));
          };
        return (
          (h = requestAnimationFrame(S)),
          () => {
            (cancelAnimationFrame(h),
              window.removeEventListener("resize", m),
              f && window.cancelAnimationFrame(f));
          }
        );
      }, []),
      p.jsx("canvas", {
        ref: i,
        className:
          "fixed inset-0 z-[-1] pointer-events-none opacity-[0.15] dark:opacity-40 will-change-transform",
      })
    );
  },
  qA = [
    {
      role: "Principal Solutions Architect",
      period: "2026 - Present",
      company: "Self-Employed",
      desc: "Leading technical strategy for next-gen web platforms. Overseeing deployment of automation tools and scalable architecture.",
    },
    {
      role: "Senior Product Designer",
      period: "2025",
      company: "Freelance",
      desc: "Developed premium UI kits and automation tools. Focused on UX, accessibility, and high-performance design systems.",
    },
    {
      role: "Founder & Lead Developer",
      period: "2024",
      company: "Blogger Themes",
      desc: "Created high-performance Blogger themes used by thousands globally. Managed full development lifecycle and customer support.",
    },
    {
      role: "SEO Specialist & Writer",
      period: "2023",
      company: "Freelance",
      desc: "Mastered technical SEO and content strategy, including writing high-quality articles, to help websites rank higher and drive organic traffic.",
    },
  ],
  YA = [
    { name: "HTML & CSS", level: 99 },
    { name: "JavaScript & TypeScript", level: 99 },
    { name: "PHP & Python", level: 99 },
    { name: "Ruby & Java", level: 99 },
    { name: "C, C++, C#", level: 99 },
    { name: "Go, Rust, Swift", level: 99 },
    { name: "Kotlin & Dart", level: 99 },
    { name: "R, MATLAB, Julia", level: 99 },
    { name: "Scala & Groovy", level: 99 },
    { name: "Objective-C & VB.NET", level: 99 },
    { name: "Assembly & Bash", level: 99 },
    { name: "PowerShell & Perl", level: 99 },
    { name: "Lua & Haskell", level: 99 },
    { name: "Elixir & Erlang", level: 99 },
    { name: "F#, OCaml, Scheme", level: 99 },
    { name: "Lisp & Prolog", level: 99 },
    { name: "Fortran & COBOL", level: 99 },
    { name: "Solidity & V", level: 99 },
    { name: "Nim, Crystal, Zig", level: 99 },
    { name: "React, Angular, Vue", level: 99 },
    { name: "Svelte, Next.js, Nuxt", level: 99 },
    { name: "Node.js, Deno, Bun", level: 99 },
    { name: "Express, NestJS, Django", level: 99 },
    { name: "Laravel, Rails, Spring", level: 99 },
    { name: "Flutter, React Native", level: 99 },
    { name: "Unity & Unreal Engine", level: 99 },
    { name: "TensorFlow & PyTorch", level: 99 },
    { name: "Docker & Kubernetes", level: 99 },
    { name: "AWS, GCP, Azure", level: 99 },
    { name: "MySQL, Postgre, Mongo", level: 99 },
    { name: "Firebase & Supabase", level: 99 },
    { name: "Blogger/XML & SEO", level: 99 },
    { name: "Hacking & Security", level: 99 },
  ],
  GA = ({ onClose: i }) =>
    p.jsx(Kt.div, {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className:
        "fixed inset-0 z-[100] bg-white dark:bg-dark-bg overflow-y-auto p-6 md:p-12 print:relative print:p-0 print:overflow-visible print:bg-white print:text-black resume-container",
      "data-lenis-prevent": !0,
      children: p.jsxs("div", {
        className: "max-w-4xl mx-auto space-y-12 pb-20",
        children: [
          p.jsxs("div", {
            className:
              "flex justify-between items-center sticky top-0 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md py-4 z-10 border-b border-slate-100 dark:border-white/5 print:hidden",
            children: [
              p.jsxs("button", {
                onClick: i,
                className:
                  "flex items-center gap-2 text-slate-500 hover:text-accent transition-colors font-bold text-sm",
                children: [p.jsx(v5, { size: 18 }), "Back to Home"],
              }),
              p.jsxs("button", {
                onClick: () => window.print(),
                className:
                  "flex items-center gap-2 px-6 py-2.5 bg-accent text-white rounded-xl font-bold text-sm shadow-lg shadow-accent/20 hover:scale-105 transition-transform",
                children: [p.jsx(k5, { size: 18 }), "Save as PDF / Print"],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-12",
            children: [
              p.jsxs("div", {
                className: "md:col-span-1 space-y-10",
                children: [
                  p.jsxs("div", {
                    className: "space-y-6",
                    children: [
                      p.jsx("div", {
                        className:
                          "w-48 h-48 rounded-[40px] overflow-hidden border-4 border-slate-50 shadow-2xl",
                        children: p.jsx("img", {
                          src: "https://Avi Sarder.com/logo.png",
                          alt: "Avi Sarder",
                          loading: "lazy",
                          className: "w-full h-full object-cover",
                          referrerPolicy: "no-referrer",
                        }),
                      }),
                      p.jsxs("div", {
                        className: "space-y-2",
                        children: [
                          p.jsx("h1", {
                            className:
                              "text-4xl font-bold text-slate-900 dark:text-white",
                            children: "Avi Sarder",
                          }),
                          p.jsx("p", {
                            className:
                              "text-accent font-bold tracking-widest text-xs uppercase",
                            children: "Full Stack Developer & SEO Strategist",
                          }),
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "space-y-6",
                    children: [
                      p.jsx("h3", {
                        className:
                          "text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2",
                        children: "Contact",
                      }),
                      p.jsxs("div", {
                        className: "space-y-4",
                        children: [
                          p.jsxs("a", {
                            href: "mailto:Avi Sarderowner@gmail.com",
                            className:
                              "flex items-center gap-3 text-slate-600 dark:text-white/60 hover:text-accent transition-colors text-sm",
                            children: [
                              p.jsx(iv, { size: 16 }),
                              "Avi Sarderowner@gmail.com",
                            ],
                          }),
                          p.jsxs("div", {
                            className:
                              "flex items-center gap-3 text-slate-600 dark:text-white/60 text-sm",
                            children: [
                              p.jsx(av, { size: 16 }),
                              "Dhaka, Bangladesh",
                            ],
                          }),
                          p.jsxs("a", {
                            href: "https://github.com/Avi Sarderowner",
                            target: "_blank",
                            className:
                              "flex items-center gap-3 text-slate-600 dark:text-white/60 hover:text-accent transition-colors text-sm",
                            children: [
                              p.jsx(tv, { size: 16 }),
                              "github.com/Avi Sarderowner",
                            ],
                          }),
                          p.jsxs("a", {
                            href: "https://www.linkedin.com/in/nex-deve-b892643b5/",
                            target: "_blank",
                            className:
                              "flex items-center gap-3 text-slate-600 dark:text-white/60 hover:text-accent transition-colors text-sm",
                            children: [
                              p.jsx(nv, { size: 16 }),
                              "linkedin.com/Avi Sarder",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "space-y-6",
                    children: [
                      p.jsx("h3", {
                        className:
                          "text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2",
                        children: "Core Skills",
                      }),
                      p.jsx("div", {
                        className: "space-y-6",
                        children: YA.map((a) =>
                          p.jsxs(
                            "div",
                            {
                              className: "space-y-2",
                              children: [
                                p.jsxs("div", {
                                  className:
                                    "flex justify-between text-[10px] font-bold text-slate-700 dark:text-white/70 uppercase",
                                  children: [
                                    p.jsx("span", { children: a.name }),
                                    p.jsxs("span", {
                                      children: [a.level, "%"],
                                    }),
                                  ],
                                }),
                                p.jsx("div", {
                                  className:
                                    "h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden",
                                  children: p.jsx(Kt.div, {
                                    initial: { width: 0 },
                                    whileInView: { width: `${a.level}%` },
                                    viewport: { once: !0 },
                                    transition: {
                                      duration: 1.5,
                                      ease: "easeOut",
                                    },
                                    className:
                                      "h-full bg-accent rounded-full print:!w-[99%]",
                                  }),
                                }),
                              ],
                            },
                            a.name,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "md:col-span-2 space-y-12",
                children: [
                  p.jsxs("div", {
                    className: "space-y-4",
                    children: [
                      p.jsxs("h3", {
                        className:
                          "text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3",
                        children: [
                          p.jsx($y, { className: "text-accent" }),
                          "Professional Profile",
                        ],
                      }),
                      p.jsx("p", {
                        className:
                          "text-slate-600 dark:text-white/40 leading-relaxed text-lg",
                        children:
                          "Visionary Tech Innovator and Full-Stack Developer with over 5 years of experience in crafting high-performance digital solutions. Specializing in the Blogger ecosystem, modern web applications (React, Next.js), and SEO strategies, including expert article writing.",
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "space-y-8",
                    children: [
                      p.jsxs("h3", {
                        className:
                          "text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3",
                        children: [
                          p.jsx(w5, { className: "text-accent" }),
                          "Experience",
                        ],
                      }),
                      p.jsx("div", {
                        className: "space-y-10",
                        children: qA.map((a, l) =>
                          p.jsxs(
                            "div",
                            {
                              className:
                                "relative pl-8 border-l-2 border-slate-100 dark:border-white/5 space-y-2",
                              children: [
                                p.jsx("div", {
                                  className:
                                    "absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-white dark:border-dark-bg",
                                }),
                                p.jsxs("div", {
                                  className: "flex justify-between items-start",
                                  children: [
                                    p.jsx("h4", {
                                      className:
                                        "text-xl font-bold text-slate-800 dark:text-white",
                                      children: a.role,
                                    }),
                                    p.jsx("span", {
                                      className:
                                        "text-xs font-mono text-accent bg-accent/5 px-3 py-1 rounded-full",
                                      children: a.period,
                                    }),
                                  ],
                                }),
                                p.jsx("div", {
                                  className:
                                    "text-sm font-bold text-slate-400 uppercase tracking-widest",
                                  children: a.company,
                                }),
                                p.jsx("p", {
                                  className:
                                    "text-slate-500 dark:text-white/30 text-sm leading-relaxed",
                                  children: a.desc,
                                }),
                              ],
                            },
                            l,
                          ),
                        ),
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "space-y-8",
                    children: [
                      p.jsxs("h3", {
                        className:
                          "text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3",
                        children: [
                          p.jsx(G5, { className: "text-accent" }),
                          "Education",
                        ],
                      }),
                      p.jsxs("div", {
                        className: "space-y-6",
                        children: [
                          p.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              p.jsx("h4", {
                                className:
                                  "text-lg font-bold text-slate-800 dark:text-white",
                                children: "Full Stack Web Development",
                              }),
                              p.jsx("p", {
                                className: "text-sm text-slate-500",
                                children:
                                  "Self Taught & Certified (2019 - Present)",
                              }),
                            ],
                          }),
                          p.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              p.jsx("h4", {
                                className:
                                  "text-lg font-bold text-slate-800 dark:text-white",
                                children: "Higher Secondary Certificate",
                              }),
                              p.jsx("p", {
                                className: "text-sm text-slate-500",
                                children: "Science Group (Completed 2018)",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  XA = () => {
    const [i, a] = G.useState(!1);
    G.useEffect(() => {
      if (!localStorage.getItem("cookie-consent")) {
        const h = setTimeout(() => a(!0), 2e3);
        return () => clearTimeout(h);
      }
    }, []);
    const l = () => {
        (localStorage.setItem("cookie-consent", "accepted"), a(!1));
      },
      o = () => {
        (localStorage.setItem("cookie-consent", "declined"), a(!1));
      };
    return p.jsx(Cs, {
      children:
        i &&
        p.jsx(Kt.div, {
          initial: { y: 100, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: 100, opacity: 0 },
          className:
            "fixed bottom-6 left-6 right-6 z-[200] md:left-auto md:right-12 md:w-[400px]",
          children: p.jsxs("div", {
            className:
              "glass-panel p-6 rounded-[32px] border-slate-100 dark:border-white/10 shadow-2xl relative overflow-hidden group",
            children: [
              p.jsx("div", {
                className:
                  "absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl -mr-16 -mt-16 rounded-full group-hover:bg-accent/10 transition-colors",
              }),
              p.jsxs("div", {
                className: "relative z-10 space-y-5",
                children: [
                  p.jsxs("div", {
                    className: "flex items-center gap-4",
                    children: [
                      p.jsx("div", {
                        className:
                          "w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent",
                        children: p.jsx(_5, { size: 24 }),
                      }),
                      p.jsxs("div", {
                        children: [
                          p.jsx("h4", {
                            className:
                              "font-bold text-slate-900 dark:text-white",
                            children: "Cookie Consent",
                          }),
                          p.jsx("p", {
                            className:
                              "text-[10px] uppercase tracking-widest text-slate-400 font-bold",
                            children: "Privacy & Experience",
                          }),
                        ],
                      }),
                    ],
                  }),
                  p.jsx("p", {
                    className:
                      "text-sm text-slate-500 dark:text-white/40 leading-relaxed",
                    children:
                      'We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.',
                  }),
                  p.jsxs("div", {
                    className: "flex gap-3",
                    children: [
                      p.jsxs("button", {
                        onClick: l,
                        className:
                          "flex-1 py-3 bg-accent text-white rounded-xl font-bold text-sm hover:bg-accent-hover transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2",
                        children: [p.jsx(E5, { size: 16 }), "Accept"],
                      }),
                      p.jsxs("button", {
                        onClick: o,
                        className:
                          "px-6 py-3 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-white/60 rounded-xl font-bold text-sm hover:bg-slate-200 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2",
                        children: [p.jsx(ov, { size: 16 }), "Decline"],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className:
                      "flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-tighter",
                    children: [
                      p.jsx(cA, { size: 12, className: "text-accent" }),
                      "Your data is secure with Avi Sarder",
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
    });
  },
  QA = () => {
    const [i, a] = G.useState(!1),
      l = G.useRef(!1);
    G.useEffect(() => {
      const c = () => {
        l.current ||
          ((l.current = !0),
          requestAnimationFrame(() => {
            (a(window.pageYOffset > 300), (l.current = !1));
          }));
      };
      return (
        window.addEventListener("scroll", c, { passive: !0 }),
        () => window.removeEventListener("scroll", c)
      );
    }, []);
    const o = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    return p.jsx(Cs, {
      children:
        i &&
        p.jsx(Kt.button, {
          initial: { opacity: 0, scale: 0.5, y: 20 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.5, y: 20 },
          onClick: o,
          className:
            "fixed bottom-8 right-8 z-[90] p-4 bg-accent text-white rounded-2xl shadow-2xl shadow-accent/20 hover:bg-accent-hover transition-colors group",
          "aria-label": "Scroll to top",
          children: p.jsx(N5, {
            size: 24,
            className: "group-hover:-translate-y-1 transition-transform",
          }),
        }),
    });
  };
var W0 = "1.3.21";
function rv(i, a, l) {
  return Math.max(i, Math.min(a, l));
}
function KA(i, a, l) {
  return (1 - l) * i + l * a;
}
function ZA(i, a, l, o) {
  return KA(i, a, 1 - Math.exp(-l * o));
}
function JA(i, a) {
  return ((i % a) + a) % a;
}
var FA = class {
  constructor() {
    it(this, "isRunning", !1);
    it(this, "value", 0);
    it(this, "from", 0);
    it(this, "to", 0);
    it(this, "currentTime", 0);
    it(this, "lerp");
    it(this, "duration");
    it(this, "easing");
    it(this, "onUpdate");
  }
  advance(i) {
    var l;
    if (!this.isRunning) return;
    let a = !1;
    if (this.duration && this.easing) {
      this.currentTime += i;
      const o = rv(0, this.currentTime / this.duration, 1);
      a = o >= 1;
      const c = a ? 1 : this.easing(o);
      this.value = this.from + (this.to - this.from) * c;
    } else
      this.lerp
        ? ((this.value = ZA(this.value, this.to, this.lerp * 60, i)),
          Math.round(this.value) === this.to &&
            ((this.value = this.to), (a = !0)))
        : ((this.value = this.to), (a = !0));
    (a && this.stop(),
      (l = this.onUpdate) == null || l.call(this, this.value, a));
  }
  stop() {
    this.isRunning = !1;
  }
  fromTo(i, a, { lerp: l, duration: o, easing: c, onStart: h, onUpdate: f }) {
    ((this.from = this.value = i),
      (this.to = a),
      (this.lerp = l),
      (this.duration = o),
      (this.easing = c),
      (this.currentTime = 0),
      (this.isRunning = !0),
      h == null || h(),
      (this.onUpdate = f));
  }
};
function WA(i, a) {
  let l;
  return function (...o) {
    (clearTimeout(l),
      (l = setTimeout(() => {
        ((l = void 0), i.apply(this, o));
      }, a)));
  };
}
var PA = class {
    constructor(i, a, { autoResize: l = !0, debounce: o = 250 } = {}) {
      it(this, "width", 0);
      it(this, "height", 0);
      it(this, "scrollHeight", 0);
      it(this, "scrollWidth", 0);
      it(this, "debouncedResize");
      it(this, "wrapperResizeObserver");
      it(this, "contentResizeObserver");
      it(this, "resize", () => {
        (this.onWrapperResize(), this.onContentResize());
      });
      it(this, "onWrapperResize", () => {
        this.wrapper instanceof Window
          ? ((this.width = window.innerWidth),
            (this.height = window.innerHeight))
          : ((this.width = this.wrapper.clientWidth),
            (this.height = this.wrapper.clientHeight));
      });
      it(this, "onContentResize", () => {
        this.wrapper instanceof Window
          ? ((this.scrollHeight = this.content.scrollHeight),
            (this.scrollWidth = this.content.scrollWidth))
          : ((this.scrollHeight = this.wrapper.scrollHeight),
            (this.scrollWidth = this.wrapper.scrollWidth));
      });
      ((this.wrapper = i),
        (this.content = a),
        l &&
          ((this.debouncedResize = WA(this.resize, o)),
          this.wrapper instanceof Window
            ? window.addEventListener("resize", this.debouncedResize)
            : ((this.wrapperResizeObserver = new ResizeObserver(
                this.debouncedResize,
              )),
              this.wrapperResizeObserver.observe(this.wrapper)),
          (this.contentResizeObserver = new ResizeObserver(
            this.debouncedResize,
          )),
          this.contentResizeObserver.observe(this.content)),
        this.resize());
    }
    destroy() {
      var i, a;
      ((i = this.wrapperResizeObserver) == null || i.disconnect(),
        (a = this.contentResizeObserver) == null || a.disconnect(),
        this.wrapper === window &&
          this.debouncedResize &&
          window.removeEventListener("resize", this.debouncedResize));
    }
    get limit() {
      return {
        x: this.scrollWidth - this.width,
        y: this.scrollHeight - this.height,
      };
    }
  },
  uv = class {
    constructor() {
      it(this, "events", {});
    }
    emit(i, ...a) {
      var o;
      const l = this.events[i] || [];
      for (let c = 0, h = l.length; c < h; c++)
        (o = l[c]) == null || o.call(l, ...a);
    }
    on(i, a) {
      return (
        this.events[i] ? this.events[i].push(a) : (this.events[i] = [a]),
        () => {
          var l;
          this.events[i] =
            (l = this.events[i]) == null ? void 0 : l.filter((o) => a !== o);
        }
      );
    }
    off(i, a) {
      var l;
      this.events[i] =
        (l = this.events[i]) == null ? void 0 : l.filter((o) => a !== o);
    }
    destroy() {
      this.events = {};
    }
  };
const $A = 100 / 6,
  Jn = { passive: !1 };
function P0(i, a) {
  return i === 1 ? $A : i === 2 ? a : 1;
}
var IA = class {
  constructor(i, a = { wheelMultiplier: 1, touchMultiplier: 1 }) {
    it(this, "touchStart", { x: 0, y: 0 });
    it(this, "lastDelta", { x: 0, y: 0 });
    it(this, "window", { width: 0, height: 0 });
    it(this, "emitter", new uv());
    it(this, "onTouchStart", (i) => {
      const { clientX: a, clientY: l } = i.targetTouches
        ? i.targetTouches[0]
        : i;
      ((this.touchStart.x = a),
        (this.touchStart.y = l),
        (this.lastDelta = { x: 0, y: 0 }),
        this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: i }));
    });
    it(this, "onTouchMove", (i) => {
      const { clientX: a, clientY: l } = i.targetTouches
          ? i.targetTouches[0]
          : i,
        o = -(a - this.touchStart.x) * this.options.touchMultiplier,
        c = -(l - this.touchStart.y) * this.options.touchMultiplier;
      ((this.touchStart.x = a),
        (this.touchStart.y = l),
        (this.lastDelta = { x: o, y: c }),
        this.emitter.emit("scroll", { deltaX: o, deltaY: c, event: i }));
    });
    it(this, "onTouchEnd", (i) => {
      this.emitter.emit("scroll", {
        deltaX: this.lastDelta.x,
        deltaY: this.lastDelta.y,
        event: i,
      });
    });
    it(this, "onWheel", (i) => {
      let { deltaX: a, deltaY: l, deltaMode: o } = i;
      const c = P0(o, this.window.width),
        h = P0(o, this.window.height);
      ((a *= c),
        (l *= h),
        (a *= this.options.wheelMultiplier),
        (l *= this.options.wheelMultiplier),
        this.emitter.emit("scroll", { deltaX: a, deltaY: l, event: i }));
    });
    it(this, "onWindowResize", () => {
      this.window = { width: window.innerWidth, height: window.innerHeight };
    });
    ((this.element = i),
      (this.options = a),
      window.addEventListener("resize", this.onWindowResize),
      this.onWindowResize(),
      this.element.addEventListener("wheel", this.onWheel, Jn),
      this.element.addEventListener("touchstart", this.onTouchStart, Jn),
      this.element.addEventListener("touchmove", this.onTouchMove, Jn),
      this.element.addEventListener("touchend", this.onTouchEnd, Jn));
  }
  on(i, a) {
    return this.emitter.on(i, a);
  }
  destroy() {
    (this.emitter.destroy(),
      window.removeEventListener("resize", this.onWindowResize),
      this.element.removeEventListener("wheel", this.onWheel, Jn),
      this.element.removeEventListener("touchstart", this.onTouchStart, Jn),
      this.element.removeEventListener("touchmove", this.onTouchMove, Jn),
      this.element.removeEventListener("touchend", this.onTouchEnd, Jn));
  }
};
const $0 = (i) => Math.min(1, 1.001 - 2 ** (-10 * i));
var t3 = class {
  constructor({
    wrapper: i = window,
    content: a = document.documentElement,
    eventsTarget: l = i,
    smoothWheel: o = !0,
    syncTouch: c = !1,
    syncTouchLerp: h = 0.075,
    touchInertiaExponent: f = 1.7,
    duration: m,
    easing: y,
    lerp: g = 0.1,
    infinite: x = !1,
    orientation: b = "vertical",
    gestureOrientation: S = b === "horizontal" ? "both" : "vertical",
    touchMultiplier: M = 1,
    wheelMultiplier: w = 1,
    autoResize: C = !0,
    prevent: V,
    virtualScroll: _,
    overscroll: q = !0,
    autoRaf: H = !1,
    anchors: Y = !1,
    autoToggle: Q = !1,
    allowNestedScroll: nt = !1,
    __experimental__naiveDimensions: J = !1,
    naiveDimensions: F = J,
    stopInertiaOnNavigate: W = !1,
  } = {}) {
    it(this, "_isScrolling", !1);
    it(this, "_isStopped", !1);
    it(this, "_isLocked", !1);
    it(this, "_preventNextNativeScrollEvent", !1);
    it(this, "_resetVelocityTimeout", null);
    it(this, "_rafId", null);
    it(this, "isTouching");
    it(this, "time", 0);
    it(this, "userData", {});
    it(this, "lastVelocity", 0);
    it(this, "velocity", 0);
    it(this, "direction", 0);
    it(this, "options");
    it(this, "targetScroll");
    it(this, "animatedScroll");
    it(this, "animate", new FA());
    it(this, "emitter", new uv());
    it(this, "dimensions");
    it(this, "virtualScroll");
    it(this, "onScrollEnd", (i) => {
      i instanceof CustomEvent ||
        ((this.isScrolling === "smooth" || this.isScrolling === !1) &&
          i.stopPropagation());
    });
    it(this, "dispatchScrollendEvent", () => {
      this.options.wrapper.dispatchEvent(
        new CustomEvent("scrollend", {
          bubbles: this.options.wrapper === window,
          detail: { lenisScrollEnd: !0 },
        }),
      );
    });
    it(this, "onTransitionEnd", (i) => {
      var a;
      (a = i.propertyName) != null &&
        a.includes("overflow") &&
        i.target === this.rootElement &&
        this.checkOverflow();
    });
    it(this, "onClick", (i) => {
      const a = i
          .composedPath()
          .filter((o) => o instanceof HTMLAnchorElement && o.href)
          .map((o) => new URL(o.href)),
        l = new URL(window.location.href);
      if (this.options.anchors) {
        const o = a.find(
          (c) => l.host === c.host && l.pathname === c.pathname && c.hash,
        );
        if (o) {
          const c =
              typeof this.options.anchors == "object" && this.options.anchors
                ? this.options.anchors
                : void 0,
            h = `#${o.hash.split("#")[1]}`;
          this.scrollTo(h, c);
          return;
        }
      }
      if (
        this.options.stopInertiaOnNavigate &&
        a.some((o) => l.host === o.host && l.pathname !== o.pathname)
      ) {
        this.reset();
        return;
      }
    });
    it(this, "onPointerDown", (i) => {
      i.button === 1 && this.reset();
    });
    it(this, "onVirtualScroll", (i) => {
      if (
        typeof this.options.virtualScroll == "function" &&
        this.options.virtualScroll(i) === !1
      )
        return;
      const { deltaX: a, deltaY: l, event: o } = i;
      if (
        (this.emitter.emit("virtual-scroll", {
          deltaX: a,
          deltaY: l,
          event: o,
        }),
        o.ctrlKey || o.lenisStopPropagation)
      )
        return;
      const c = o.type.includes("touch"),
        h = o.type.includes("wheel");
      this.isTouching = o.type === "touchstart" || o.type === "touchmove";
      const f = a === 0 && l === 0;
      if (
        this.options.syncTouch &&
        c &&
        o.type === "touchstart" &&
        f &&
        !this.isStopped &&
        !this.isLocked
      ) {
        this.reset();
        return;
      }
      const m =
        (this.options.gestureOrientation === "vertical" && l === 0) ||
        (this.options.gestureOrientation === "horizontal" && a === 0);
      if (f || m) return;
      let y = o.composedPath();
      y = y.slice(0, y.indexOf(this.rootElement));
      const g = this.options.prevent,
        x = Math.abs(a) >= Math.abs(l) ? "horizontal" : "vertical";
      if (
        y.find((w) => {
          var C, V, _, q, H;
          return (
            w instanceof HTMLElement &&
            ((typeof g == "function" && (g == null ? void 0 : g(w))) ||
              ((C = w.hasAttribute) == null
                ? void 0
                : C.call(w, "data-lenis-prevent")) ||
              (x === "vertical" &&
                ((V = w.hasAttribute) == null
                  ? void 0
                  : V.call(w, "data-lenis-prevent-vertical"))) ||
              (x === "horizontal" &&
                ((_ = w.hasAttribute) == null
                  ? void 0
                  : _.call(w, "data-lenis-prevent-horizontal"))) ||
              (c &&
                ((q = w.hasAttribute) == null
                  ? void 0
                  : q.call(w, "data-lenis-prevent-touch"))) ||
              (h &&
                ((H = w.hasAttribute) == null
                  ? void 0
                  : H.call(w, "data-lenis-prevent-wheel"))) ||
              (this.options.allowNestedScroll &&
                this.hasNestedScroll(w, { deltaX: a, deltaY: l })))
          );
        })
      )
        return;
      if (this.isStopped || this.isLocked) {
        o.cancelable && o.preventDefault();
        return;
      }
      if (!((this.options.syncTouch && c) || (this.options.smoothWheel && h))) {
        ((this.isScrolling = "native"),
          this.animate.stop(),
          (o.lenisStopPropagation = !0));
        return;
      }
      let b = l;
      (this.options.gestureOrientation === "both"
        ? (b = Math.abs(l) > Math.abs(a) ? l : a)
        : this.options.gestureOrientation === "horizontal" && (b = a),
        (!this.options.overscroll ||
          this.options.infinite ||
          (this.options.wrapper !== window &&
            this.limit > 0 &&
            ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
              (this.animatedScroll === 0 && l > 0) ||
              (this.animatedScroll === this.limit && l < 0)))) &&
          (o.lenisStopPropagation = !0),
        o.cancelable && o.preventDefault());
      const S = c && this.options.syncTouch,
        M = c && o.type === "touchend";
      (M &&
        (b =
          Math.sign(this.velocity) *
          Math.abs(this.velocity) ** this.options.touchInertiaExponent),
        this.scrollTo(this.targetScroll + b, {
          programmatic: !1,
          ...(S
            ? { lerp: M ? this.options.syncTouchLerp : 1 }
            : {
                lerp: this.options.lerp,
                duration: this.options.duration,
                easing: this.options.easing,
              }),
        }));
    });
    it(this, "onNativeScroll", () => {
      if (
        (this._resetVelocityTimeout !== null &&
          (clearTimeout(this._resetVelocityTimeout),
          (this._resetVelocityTimeout = null)),
        this._preventNextNativeScrollEvent)
      ) {
        this._preventNextNativeScrollEvent = !1;
        return;
      }
      if (this.isScrolling === !1 || this.isScrolling === "native") {
        const i = this.animatedScroll;
        ((this.animatedScroll = this.targetScroll = this.actualScroll),
          (this.lastVelocity = this.velocity),
          (this.velocity = this.animatedScroll - i),
          (this.direction = Math.sign(this.animatedScroll - i)),
          this.isStopped || (this.isScrolling = "native"),
          this.emit(),
          this.velocity !== 0 &&
            (this._resetVelocityTimeout = setTimeout(() => {
              ((this.lastVelocity = this.velocity),
                (this.velocity = 0),
                (this.isScrolling = !1),
                this.emit());
            }, 400)));
      }
    });
    it(this, "raf", (i) => {
      const a = i - (this.time || i);
      ((this.time = i),
        this.animate.advance(a * 0.001),
        this.options.autoRaf &&
          (this._rafId = requestAnimationFrame(this.raf)));
    });
    ((window.lenisVersion = W0),
      window.lenis || (window.lenis = {}),
      (window.lenis.version = W0),
      b === "horizontal" && (window.lenis.horizontal = !0),
      c === !0 && (window.lenis.touch = !0),
      (!i || i === document.documentElement) && (i = window),
      typeof m == "number" && typeof y != "function"
        ? (y = $0)
        : typeof y == "function" && typeof m != "number" && (m = 1),
      (this.options = {
        wrapper: i,
        content: a,
        eventsTarget: l,
        smoothWheel: o,
        syncTouch: c,
        syncTouchLerp: h,
        touchInertiaExponent: f,
        duration: m,
        easing: y,
        lerp: g,
        infinite: x,
        gestureOrientation: S,
        orientation: b,
        touchMultiplier: M,
        wheelMultiplier: w,
        autoResize: C,
        prevent: V,
        virtualScroll: _,
        overscroll: q,
        autoRaf: H,
        anchors: Y,
        autoToggle: Q,
        allowNestedScroll: nt,
        naiveDimensions: F,
        stopInertiaOnNavigate: W,
      }),
      (this.dimensions = new PA(i, a, { autoResize: C })),
      this.updateClassName(),
      (this.targetScroll = this.animatedScroll = this.actualScroll),
      this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
      this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
        capture: !0,
      }),
      (this.options.anchors || this.options.stopInertiaOnNavigate) &&
        this.options.wrapper.addEventListener("click", this.onClick),
      this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
      (this.virtualScroll = new IA(l, {
        touchMultiplier: M,
        wheelMultiplier: w,
      })),
      this.virtualScroll.on("scroll", this.onVirtualScroll),
      this.options.autoToggle &&
        (this.checkOverflow(),
        this.rootElement.addEventListener(
          "transitionend",
          this.onTransitionEnd,
        )),
      this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)));
  }
  destroy() {
    (this.emitter.destroy(),
      this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
      this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
        capture: !0,
      }),
      this.options.wrapper.removeEventListener(
        "pointerdown",
        this.onPointerDown,
      ),
      (this.options.anchors || this.options.stopInertiaOnNavigate) &&
        this.options.wrapper.removeEventListener("click", this.onClick),
      this.virtualScroll.destroy(),
      this.dimensions.destroy(),
      this.cleanUpClassName(),
      this._rafId && cancelAnimationFrame(this._rafId));
  }
  on(i, a) {
    return this.emitter.on(i, a);
  }
  off(i, a) {
    return this.emitter.off(i, a);
  }
  get overflow() {
    const i = this.isHorizontal ? "overflow-x" : "overflow-y";
    return getComputedStyle(this.rootElement)[i];
  }
  checkOverflow() {
    ["hidden", "clip"].includes(this.overflow)
      ? this.internalStop()
      : this.internalStart();
  }
  setScroll(i) {
    this.isHorizontal
      ? this.options.wrapper.scrollTo({ left: i, behavior: "instant" })
      : this.options.wrapper.scrollTo({ top: i, behavior: "instant" });
  }
  resize() {
    (this.dimensions.resize(),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      this.emit());
  }
  emit() {
    this.emitter.emit("scroll", this);
  }
  reset() {
    ((this.isLocked = !1),
      (this.isScrolling = !1),
      (this.animatedScroll = this.targetScroll = this.actualScroll),
      (this.lastVelocity = this.velocity = 0),
      this.animate.stop());
  }
  start() {
    if (this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.removeProperty("overflow");
        return;
      }
      this.internalStart();
    }
  }
  internalStart() {
    this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
  }
  stop() {
    if (!this.isStopped) {
      if (this.options.autoToggle) {
        this.rootElement.style.setProperty("overflow", "clip");
        return;
      }
      this.internalStop();
    }
  }
  internalStop() {
    this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
  }
  scrollTo(
    i,
    {
      offset: a = 0,
      immediate: l = !1,
      lock: o = !1,
      programmatic: c = !0,
      lerp: h = c ? this.options.lerp : void 0,
      duration: f = c ? this.options.duration : void 0,
      easing: m = c ? this.options.easing : void 0,
      onStart: y,
      onComplete: g,
      force: x = !1,
      userData: b,
    } = {},
  ) {
    if ((this.isStopped || this.isLocked) && !x) return;
    let S = i,
      M = a;
    if (typeof S == "string" && ["top", "left", "start", "#"].includes(S))
      S = 0;
    else if (typeof S == "string" && ["bottom", "right", "end"].includes(S))
      S = this.limit;
    else {
      let w = null;
      if (
        (typeof S == "string"
          ? ((w = document.querySelector(S)),
            w ||
              (S === "#top"
                ? (S = 0)
                : console.warn("Lenis: Target not found", S)))
          : S instanceof HTMLElement && S != null && S.nodeType && (w = S),
        w)
      ) {
        if (this.options.wrapper !== window) {
          const Y = this.rootElement.getBoundingClientRect();
          M -= this.isHorizontal ? Y.left : Y.top;
        }
        const C = w.getBoundingClientRect(),
          V = getComputedStyle(w),
          _ = this.isHorizontal
            ? Number.parseFloat(V.scrollMarginLeft)
            : Number.parseFloat(V.scrollMarginTop),
          q = getComputedStyle(this.rootElement),
          H = this.isHorizontal
            ? Number.parseFloat(q.scrollPaddingLeft)
            : Number.parseFloat(q.scrollPaddingTop);
        S =
          (this.isHorizontal ? C.left : C.top) +
          this.animatedScroll -
          (Number.isNaN(_) ? 0 : _) -
          (Number.isNaN(H) ? 0 : H);
      }
    }
    if (typeof S == "number") {
      if (((S += M), (S = Math.round(S)), this.options.infinite)) {
        if (c) {
          this.targetScroll = this.animatedScroll = this.scroll;
          const w = S - this.animatedScroll;
          w > this.limit / 2
            ? (S -= this.limit)
            : w < -this.limit / 2 && (S += this.limit);
        }
      } else S = rv(0, S, this.limit);
      if (S === this.targetScroll) {
        (y == null || y(this), g == null || g(this));
        return;
      }
      if (((this.userData = b ?? {}), l)) {
        ((this.animatedScroll = this.targetScroll = S),
          this.setScroll(this.scroll),
          this.reset(),
          this.preventNextNativeScrollEvent(),
          this.emit(),
          g == null || g(this),
          (this.userData = {}),
          requestAnimationFrame(() => {
            this.dispatchScrollendEvent();
          }));
        return;
      }
      (c || (this.targetScroll = S),
        typeof f == "number" && typeof m != "function"
          ? (m = $0)
          : typeof m == "function" && typeof f != "number" && (f = 1),
        this.animate.fromTo(this.animatedScroll, S, {
          duration: f,
          easing: m,
          lerp: h,
          onStart: () => {
            (o && (this.isLocked = !0),
              (this.isScrolling = "smooth"),
              y == null || y(this));
          },
          onUpdate: (w, C) => {
            ((this.isScrolling = "smooth"),
              (this.lastVelocity = this.velocity),
              (this.velocity = w - this.animatedScroll),
              (this.direction = Math.sign(this.velocity)),
              (this.animatedScroll = w),
              this.setScroll(this.scroll),
              c && (this.targetScroll = w),
              C || this.emit(),
              C &&
                (this.reset(),
                this.emit(),
                g == null || g(this),
                (this.userData = {}),
                requestAnimationFrame(() => {
                  this.dispatchScrollendEvent();
                }),
                this.preventNextNativeScrollEvent()));
          },
        }));
    }
  }
  preventNextNativeScrollEvent() {
    ((this._preventNextNativeScrollEvent = !0),
      requestAnimationFrame(() => {
        this._preventNextNativeScrollEvent = !1;
      }));
  }
  hasNestedScroll(i, { deltaX: a, deltaY: l }) {
    const o = Date.now();
    i._lenis || (i._lenis = {});
    const c = i._lenis;
    let h, f, m, y, g, x, b, S, M, w;
    if (o - (c.time ?? 0) > 2e3) {
      c.time = Date.now();
      const nt = window.getComputedStyle(i);
      if (
        ((c.computedStyle = nt),
        (h = ["auto", "overlay", "scroll"].includes(nt.overflowX)),
        (f = ["auto", "overlay", "scroll"].includes(nt.overflowY)),
        (g = ["auto"].includes(nt.overscrollBehaviorX)),
        (x = ["auto"].includes(nt.overscrollBehaviorY)),
        (c.hasOverflowX = h),
        (c.hasOverflowY = f),
        !(h || f))
      )
        return !1;
      ((b = i.scrollWidth),
        (S = i.scrollHeight),
        (M = i.clientWidth),
        (w = i.clientHeight),
        (m = b > M),
        (y = S > w),
        (c.isScrollableX = m),
        (c.isScrollableY = y),
        (c.scrollWidth = b),
        (c.scrollHeight = S),
        (c.clientWidth = M),
        (c.clientHeight = w),
        (c.hasOverscrollBehaviorX = g),
        (c.hasOverscrollBehaviorY = x));
    } else
      ((m = c.isScrollableX),
        (y = c.isScrollableY),
        (h = c.hasOverflowX),
        (f = c.hasOverflowY),
        (b = c.scrollWidth),
        (S = c.scrollHeight),
        (M = c.clientWidth),
        (w = c.clientHeight),
        (g = c.hasOverscrollBehaviorX),
        (x = c.hasOverscrollBehaviorY));
    if (!((h && m) || (f && y))) return !1;
    const C = Math.abs(a) >= Math.abs(l) ? "horizontal" : "vertical";
    let V, _, q, H, Y, Q;
    if (C === "horizontal")
      ((V = Math.round(i.scrollLeft)),
        (_ = b - M),
        (q = a),
        (H = h),
        (Y = m),
        (Q = g));
    else if (C === "vertical")
      ((V = Math.round(i.scrollTop)),
        (_ = S - w),
        (q = l),
        (H = f),
        (Y = y),
        (Q = x));
    else return !1;
    return !Q && (V >= _ || V <= 0) ? !0 : (q > 0 ? V < _ : V > 0) && H && Y;
  }
  get rootElement() {
    return this.options.wrapper === window
      ? document.documentElement
      : this.options.wrapper;
  }
  get limit() {
    return this.options.naiveDimensions
      ? this.isHorizontal
        ? this.rootElement.scrollWidth - this.rootElement.clientWidth
        : this.rootElement.scrollHeight - this.rootElement.clientHeight
      : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
  }
  get isHorizontal() {
    return this.options.orientation === "horizontal";
  }
  get actualScroll() {
    const i = this.options.wrapper;
    return this.isHorizontal
      ? (i.scrollX ?? i.scrollLeft)
      : (i.scrollY ?? i.scrollTop);
  }
  get scroll() {
    return this.options.infinite
      ? JA(this.animatedScroll, this.limit)
      : this.animatedScroll;
  }
  get progress() {
    return this.limit === 0 ? 1 : this.scroll / this.limit;
  }
  get isScrolling() {
    return this._isScrolling;
  }
  set isScrolling(i) {
    this._isScrolling !== i &&
      ((this._isScrolling = i), this.updateClassName());
  }
  get isStopped() {
    return this._isStopped;
  }
  set isStopped(i) {
    this._isStopped !== i && ((this._isStopped = i), this.updateClassName());
  }
  get isLocked() {
    return this._isLocked;
  }
  set isLocked(i) {
    this._isLocked !== i && ((this._isLocked = i), this.updateClassName());
  }
  get isSmooth() {
    return this.isScrolling === "smooth";
  }
  get className() {
    let i = "lenis";
    return (
      this.options.autoToggle && (i += " lenis-autoToggle"),
      this.isStopped && (i += " lenis-stopped"),
      this.isLocked && (i += " lenis-locked"),
      this.isScrolling && (i += " lenis-scrolling"),
      this.isScrolling === "smooth" && (i += " lenis-smooth"),
      i
    );
  }
  updateClassName() {
    (this.cleanUpClassName(),
      (this.rootElement.className =
        `${this.rootElement.className} ${this.className}`.trim()));
  }
  cleanUpClassName() {
    this.rootElement.className = this.rootElement.className
      .replace(/lenis(-\w+)?/g, "")
      .trim();
  }
};
const e3 = ({ children: i }) => (
    G.useEffect(() => {
      const a = new t3({
        lerp: 0.1,
        duration: 0.6,
        easing: (h) => 1 - Math.pow(1 - h, 4),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: !0,
        wheelMultiplier: 1.5,
        touchMultiplier: 2,
        infinite: !1,
      });
      let l;
      function o(h) {
        (a.raf(h), (l = requestAnimationFrame(o)));
      }
      l = requestAnimationFrame(o);
      const c = (h) => {
        const m = h.target.closest("a");
        if (m && m.hash && m.origin === window.location.origin) {
          h.preventDefault();
          const y = document.querySelector(m.hash);
          y && a.scrollTo(y, { duration: 0.8 });
        }
      };
      return (
        document.addEventListener("click", c),
        () => {
          (cancelAnimationFrame(l),
            a.destroy(),
            document.removeEventListener("click", c));
        }
      );
    }, []),
    p.jsx(p.Fragment, { children: i })
  ),
  n3 = () => {
    const [i, a] = I0.useState(!1),
      [l, o] = G.useState(null);
    return (
      G.useEffect(() => {
        const c = window.location.hostname;
        c === "Avi Sarder.com" ||
        c === "localhost" ||
        c === "127.0.0.1" ||
        c.endsWith(".run.app")
          ? o(!0)
          : (o(!1), window.location.replace("https://Avi Sarder.com"));
      }, []),
      l === !1
        ? p.jsx("div", {
            className:
              "min-h-screen flex items-center justify-center bg-dark-bg text-white p-6 text-center",
            children: p.jsxs(Kt.div, {
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              className:
                "glass-panel p-12 rounded-[40px] max-w-md border-accent/20",
              children: [
                p.jsx("div", {
                  className:
                    "w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6",
                  children: p.jsx(lv, { size: 40, className: "text-accent" }),
                }),
                p.jsx("h1", {
                  className:
                    "text-4xl font-bold mb-4 text-white tracking-tighter",
                  children: "Domain Restricted",
                }),
                p.jsxs("p", {
                  className: "text-slate-400 mb-8 leading-relaxed",
                  children: [
                    "This application is authorized to run exclusively on ",
                    p.jsx("span", {
                      className: "text-accent font-bold",
                      children: "Avi Sarder.com",
                    }),
                    ". Unauthorized domains are not permitted to execute this code.",
                  ],
                }),
                p.jsxs("div", {
                  className: "space-y-4",
                  children: [
                    p.jsx("div", {
                      className:
                        "w-full h-1.5 bg-white/5 rounded-full overflow-hidden",
                      children: p.jsx(Kt.div, {
                        initial: { width: 0 },
                        animate: { width: "100%" },
                        transition: { duration: 3 },
                        className: "h-full bg-accent",
                      }),
                    }),
                    p.jsx("p", {
                      className:
                        "text-[10px] uppercase tracking-widest text-slate-500 font-bold",
                      children: "Redirecting to Avi Sarder.com...",
                    }),
                  ],
                }),
              ],
            }),
          })
        : l === null
          ? null
          : p.jsx(e3, {
              children: p.jsxs("div", {
                className:
                  "min-h-screen relative overflow-x-hidden selection:bg-accent selection:text-white bg-white dark:bg-dark-bg",
                children: [
                  p.jsx(XA, {}),
                  p.jsx(QA, {}),
                  p.jsxs("a", {
                    href: "https://Avi Sarder.com/index.html",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": "Chat on WhatsApp",
                    className:
                      "fixed bottom-8 left-8 z-[90] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30 hover:scale-110 hover:shadow-green-500/50 active:scale-95 transition-all duration-300 group",
                    children: [
                      p.jsx("svg", {
                        viewBox: "0 0 32 32",
                        className:
                          "w-8 h-8 fill-white group-hover:scale-105 transition-transform",
                        children: p.jsx("path", {
                          d: "M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.132 6.744 3.054 9.378L1.054 31.29l6.166-1.964C9.72 30.89 12.742 32 16.004 32 24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.314 22.598c-.39 1.1-1.932 2.014-3.178 2.28-.852.182-1.964.326-5.71-1.228-4.798-1.986-7.884-6.86-8.124-7.178-.23-.318-1.932-2.572-1.932-4.904s1.222-3.48 1.656-3.956c.434-.476.948-.596 1.264-.596.316 0 .632.002.908.016.292.016.682-.11 1.068.814.39.94 1.33 3.248 1.448 3.484.118.236.198.512.04.814-.158.304-.236.492-.472.758-.236.266-.496.594-.71.798-.236.224-.482.468-.206.918.274.45 1.222 2.016 2.624 3.264 1.804 1.606 3.326 2.104 3.796 2.34.47.236.746.198 1.02-.118.274-.318 1.184-1.382 1.5-1.858.316-.476.632-.394 1.066-.236.434.158 2.744 1.294 3.214 1.53.47.236.784.354.902.55.118.198.118 1.14-.272 2.238z",
                        }),
                      }),
                      p.jsx("span", {
                        className:
                          "absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse",
                      }),
                    ],
                  }),
                  p.jsx(Cs, {
                    children: i && p.jsx(GA, { onClose: () => a(!1) }),
                  }),
                  p.jsxs("div", {
                    className:
                      "fixed inset-0 z-[-2] pointer-events-none overflow-hidden opacity-[0.02] dark:opacity-5 will-change-transform",
                    children: [
                      p.jsx("video", {
                        autoPlay: !0,
                        loop: !0,
                        muted: !0,
                        playsInline: !0,
                        preload: "none",
                        className:
                          "w-full h-full object-cover grayscale scale-110",
                        children: p.jsx("source", {
                          src: "https://Avi Sarder.com/Avi Sarder.mp4",
                          type: "video/mp4",
                        }),
                      }),
                      p.jsx("div", {
                        className:
                          "absolute inset-0 bg-white/60 dark:bg-dark-bg/80",
                      }),
                    ],
                  }),
                  p.jsx(HA, {}),
                  p.jsxs("div", {
                    className:
                      "fixed inset-0 z-[-1] pointer-events-none overflow-hidden hidden md:block",
                    children: [
                      p.jsx("div", {
                        className:
                          "absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/[0.02] dark:bg-accent/5 blur-[40px] animate-blob rounded-full will-change-transform",
                      }),
                      p.jsx("div", {
                        className:
                          "absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/[0.02] dark:bg-accent/5 blur-[40px] animate-blob rounded-full [animation-delay:2s] will-change-transform",
                      }),
                    ],
                  }),
                  p.jsx(Zx, {}),
                  p.jsx(wA, { onShowResume: () => a(!0) }),
                  p.jsxs("main", {
                    className:
                      "max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10",
                    children: [
                      p.jsx("div", {
                        id: "home",
                        children: p.jsx(EA, { onShowResume: () => a(!0) }),
                      }),
                      p.jsx(NA, {}),
                      p.jsx(DA, {}),
                      p.jsx(CA, {}),
                      p.jsx(VA, {}),
                      p.jsx(LA, {}),
                      p.jsx(BA, {}),
                      p.jsx(kA, {}),
                    ],
                  }),
                ],
              }),
            })
    );
  };
Qx.createRoot(document.getElementById("root")).render(
  p.jsx(G.StrictMode, { children: p.jsx(n3, {}) }),
);
