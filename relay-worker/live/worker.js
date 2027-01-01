var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// out/worker.js
var $APP = {};
var shadow$provide = {};
shadow$provide[0] = function(R3, Y2, g) {
  function F(d, m2 = false) {
    return m2 ? { h: Number(d & G2), l: Number(d >> P & G2) } : { h: Number(d >> P & G2) | 0, l: Number(d & G2) | 0 };
  }
  __name(F, "F");
  function H2(d, m2 = false) {
    var a = d.length, l = new Uint32Array(a), q = new Uint32Array(a);
    for (let C2 = 0; C2 < a; C2++) {
      let { h: M2, l: w } = F(d[C2], m2);
      [l[C2], q[C2]] = [M2, w];
    }
    return [l, q];
  }
  __name(H2, "H");
  function K2(d, m2, a, l) {
    m2 = (m2 >>> 0) + (l >>> 0);
    return { h: d + a + (m2 / 2 ** 32 | 0) | 0, l: m2 | 0 };
  }
  __name(K2, "K");
  Object.defineProperties(g, {
    __esModule: { enumerable: true, value: true },
    add: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return K2;
    }, "get") },
    add3H: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return h;
    }, "get") },
    add3L: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return k2;
    }, "get") },
    add4H: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return z;
    }, "get") },
    add4L: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return r2;
    }, "get") },
    add5H: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return b;
    }, "get") },
    add5L: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return p;
    }, "get") },
    default: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return f;
    }, "get") },
    fromBig: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return F;
    }, "get") },
    rotlBH: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return c;
    }, "get") },
    rotlBL: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return e;
    }, "get") },
    rotlSH: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return D2;
    }, "get") },
    rotlSL: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return n;
    }, "get") },
    rotr32H: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return E;
    }, "get") },
    rotr32L: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return u;
    }, "get") },
    rotrBH: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return y2;
    }, "get") },
    rotrBL: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return t2;
    }, "get") },
    rotrSH: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return U2;
    }, "get") },
    rotrSL: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return v2;
    }, "get") },
    shrSH: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return N2;
    }, "get") },
    shrSL: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return J2;
    }, "get") },
    split: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return H2;
    }, "get") },
    toBig: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return S2;
    }, "get") }
  });
  var G2 = BigInt(2 ** 32 - 1), P = BigInt(32), S2 = /* @__PURE__ */ __name((d, m2) => BigInt(d >>> 0) << P | BigInt(m2 >>> 0), "S"), N2 = /* @__PURE__ */ __name((d, m2, a) => d >>> a, "N"), J2 = /* @__PURE__ */ __name((d, m2, a) => d << 32 - a | m2 >>> a, "J"), U2 = /* @__PURE__ */ __name((d, m2, a) => d >>> a | m2 << 32 - a, "U"), v2 = /* @__PURE__ */ __name((d, m2, a) => d << 32 - a | m2 >>> a, "v"), y2 = /* @__PURE__ */ __name((d, m2, a) => d << 64 - a | m2 >>> a - 32, "y"), t2 = /* @__PURE__ */ __name((d, m2, a) => d >>> a - 32 | m2 << 64 - a, "t"), E = /* @__PURE__ */ __name((d, m2) => m2, "E"), u = /* @__PURE__ */ __name((d, m2) => d, "u"), D2 = /* @__PURE__ */ __name((d, m2, a) => d << a | m2 >>> 32 - a, "D"), n = /* @__PURE__ */ __name((d, m2, a) => m2 << a | d >>> 32 - a, "n"), c = /* @__PURE__ */ __name((d, m2, a) => m2 << a - 32 | d >>> 64 - a, "c"), e = /* @__PURE__ */ __name((d, m2, a) => d << a - 32 | m2 >>> 64 - a, "e"), k2 = /* @__PURE__ */ __name((d, m2, a) => (d >>> 0) + (m2 >>> 0) + (a >>> 0), "k"), h = /* @__PURE__ */ __name((d, m2, a, l) => m2 + a + l + (d / 2 ** 32 | 0) | 0, "h"), r2 = /* @__PURE__ */ __name((d, m2, a, l) => (d >>> 0) + (m2 >>> 0) + (a >>> 0) + (l >>> 0), "r"), z = /* @__PURE__ */ __name((d, m2, a, l, q) => m2 + a + l + q + (d / 2 ** 32 | 0) | 0, "z"), p = /* @__PURE__ */ __name((d, m2, a, l, q) => (d >>> 0) + (m2 >>> 0) + (a >>> 0) + (l >>> 0) + (q >>> 0), "p"), b = /* @__PURE__ */ __name((d, m2, a, l, q, C2) => m2 + a + l + q + C2 + (d / 2 ** 32 | 0) | 0, "b"), f = { fromBig: F, split: H2, toBig: S2, shrSH: N2, shrSL: J2, rotrSH: U2, rotrSL: v2, rotrBH: y2, rotrBL: t2, rotr32H: E, rotr32L: u, rotlSH: D2, rotlSL: n, rotlBH: c, rotlBL: e, add: K2, add3L: k2, add3H: h, add4L: r2, add4H: z, add5H: b, add5L: p };
};
shadow$provide[1] = function(R3, Y2, g) {
  function F(w) {
    return w instanceof Uint8Array || ArrayBuffer.isView(w) && w.constructor.name === "Uint8Array";
  }
  __name(F, "F");
  function H2(w, A2 = "") {
    if (!Number.isSafeInteger(w) || w < 0) throw Error(`${A2 && `"${A2}" `}expected integer >= 0, got ${w}`);
  }
  __name(H2, "H");
  function K2(w, A2, L = "") {
    var T2 = F(w), x3 = w?.length, I3 = A2 !== void 0;
    if (!T2 || I3 && x3 !== A2) throw Error((L && `"${L}" `) + "expected Uint8Array" + (I3 ? ` of length ${A2}` : "") + ", got " + (T2 ? `length=${x3}` : `type=${typeof w}`));
    return w;
  }
  __name(K2, "K");
  function G2(w) {
    if (typeof w !== "function" || typeof w.create !== "function") throw Error("Hash must wrapped by utils.createHasher");
    H2(w.outputLen);
    H2(w.blockLen);
  }
  __name(G2, "G");
  function P(w, A2 = true) {
    if (w.destroyed) throw Error("Hash instance has been destroyed");
    if (A2 && w.finished) throw Error("Hash#digest() has already been called");
  }
  __name(P, "P");
  function S2(w, A2) {
    K2(w, void 0, "digestInto() output");
    A2 = A2.outputLen;
    if (w.length < A2) throw Error('"digestInto() output" expected to be of length >=' + A2);
  }
  __name(S2, "S");
  function N2(w) {
    return new Uint8Array(w.buffer, w.byteOffset, w.byteLength);
  }
  __name(N2, "N");
  function J2(w) {
    return new Uint32Array(
      w.buffer,
      w.byteOffset,
      Math.floor(w.byteLength / 4)
    );
  }
  __name(J2, "J");
  function U2(...w) {
    for (let A2 = 0; A2 < w.length; A2++) w[A2].fill(0);
  }
  __name(U2, "U");
  function v2(w) {
    return new DataView(w.buffer, w.byteOffset, w.byteLength);
  }
  __name(v2, "v");
  function y2(w, A2) {
    return w << 32 - A2 | w >>> A2;
  }
  __name(y2, "y");
  function t2(w, A2) {
    return w << A2 | w >>> 32 - A2 >>> 0;
  }
  __name(t2, "t");
  function E(w) {
    return w << 24 & 4278190080 | w << 8 & 16711680 | w >>> 8 & 65280 | w >>> 24 & 255;
  }
  __name(E, "E");
  function u(w) {
    for (let A2 = 0; A2 < w.length; A2++) w[A2] = E(w[A2]);
    return w;
  }
  __name(u, "u");
  function D2(w) {
    K2(w);
    if (a) return w.toHex();
    var A2 = "";
    for (let L = 0; L < w.length; L++) A2 += l[w[L]];
    return A2;
  }
  __name(D2, "D");
  function n(w) {
    if (w >= q._0 && w <= q._9) return w - q._0;
    if (w >= q.A && w <= q.F) return w - (q.A - 10);
    if (w >= q.a && w <= q.f) return w - (q.a - 10);
  }
  __name(n, "n");
  function c(w) {
    if (typeof w !== "string") throw Error("hex string expected, got " + typeof w);
    if (a) return Uint8Array.fromHex(w);
    var A2 = w.length, L = A2 / 2;
    if (A2 % 2) throw Error("hex string expected, got unpadded hex of length " + A2);
    A2 = new Uint8Array(L);
    for (let T2 = 0, x3 = 0; T2 < L; T2++, x3 += 2) {
      let I3 = n(w.charCodeAt(x3)), O = n(w.charCodeAt(x3 + 1));
      if (I3 === void 0 || O === void 0) throw Error('hex string expected, got non-hex character "' + (w[x3] + w[x3 + 1]) + '" at index ' + x3);
      A2[T2] = I3 * 16 + O;
    }
    return A2;
  }
  __name(c, "c");
  async function e(w, A2, L) {
    var T2 = Date.now();
    for (let x3 = 0; x3 < w; x3++) {
      L(x3);
      let I3 = Date.now() - T2;
      I3 >= 0 && I3 < A2 || (await C2(), T2 += I3);
    }
  }
  __name(e, "e");
  function k2(w) {
    if (typeof w !== "string") throw Error("string expected");
    return new Uint8Array(new TextEncoder().encode(w));
  }
  __name(k2, "k");
  function h(w, A2 = "") {
    return typeof w === "string" ? k2(w) : K2(w, void 0, A2);
  }
  __name(h, "h");
  function r2(...w) {
    var A2 = 0;
    for (var L = 0; L < w.length; L++) {
      let T2 = w[L];
      K2(T2);
      A2 += T2.length;
    }
    A2 = new Uint8Array(A2);
    for (let T2 = 0, x3 = 0; T2 < w.length; T2++) L = w[T2], A2.set(L, x3), x3 += L.length;
    return A2;
  }
  __name(r2, "r");
  function z(w, A2) {
    if (A2 !== void 0 && {}.toString.call(A2) !== "[object Object]") throw Error("options must be object or undefined");
    return Object.assign(w, A2);
  }
  __name(z, "z");
  function p(w, A2 = {}) {
    var L = /* @__PURE__ */ __name((x3, I3) => w(I3).update(x3).digest(), "L"), T2 = w(void 0);
    L.outputLen = T2.outputLen;
    L.blockLen = T2.blockLen;
    L.create = (x3) => w(x3);
    Object.assign(L, A2);
    return Object.freeze(L);
  }
  __name(p, "p");
  function b(w = 32) {
    var A2 = typeof globalThis === "object" ? globalThis.crypto : null;
    if (typeof A2?.getRandomValues !== "function") throw Error("crypto.getRandomValues must be defined");
    return A2.getRandomValues(new Uint8Array(w));
  }
  __name(b, "b");
  Object.defineProperties(g, {
    __esModule: { enumerable: true, value: true },
    abytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return K2;
    }, "get") },
    aexists: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return P;
    }, "get") },
    ahash: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return G2;
    }, "get") },
    anumber: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return H2;
    }, "get") },
    aoutput: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return S2;
    }, "get") },
    asyncLoop: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return e;
    }, "get") },
    byteSwap: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return E;
    }, "get") },
    byteSwap32: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return u;
    }, "get") },
    bytesToHex: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return D2;
    }, "get") },
    checkOpts: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return z;
    }, "get") },
    clean: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return U2;
    }, "get") },
    concatBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return r2;
    }, "get") },
    createHasher: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return p;
    }, "get") },
    createView: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return v2;
    }, "get") },
    hexToBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return c;
    }, "get") },
    isBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return F;
    }, "get") },
    isLE: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return f;
    }, "get") },
    kdfInputToBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return h;
    }, "get") },
    nextTick: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return C2;
    }, "get") },
    oidNist: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return M2;
    }, "get") },
    randomBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return b;
    }, "get") },
    rotl: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return t2;
    }, "get") },
    rotr: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return y2;
    }, "get") },
    swap32IfBE: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return m2;
    }, "get") },
    swap8IfBE: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return d;
    }, "get") },
    u32: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return J2;
    }, "get") },
    u8: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return N2;
    }, "get") },
    utf8ToBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return k2;
    }, "get") }
  });
  var f = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68, d = f ? (w) => w : (w) => E(w), m2 = f ? (w) => w : u, a = typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function", l = Array.from({ length: 256 }, (w, A2) => A2.toString(16).padStart(2, "0")), q = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 }, C2 = /* @__PURE__ */ __name(async () => {
  }, "C"), M2 = /* @__PURE__ */ __name((w) => ({ oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, w]) }), "M");
};
shadow$provide[2] = function(R3, Y2, g) {
  function F(f, d = 24) {
    var m2 = new Uint32Array(10);
    for (d = 24 - d; d < 24; d++) {
      for (var a = 0; a < 10; a++) m2[a] = f[a] ^ f[a + 10] ^ f[a + 20] ^ f[a + 30] ^ f[a + 40];
      for (a = 0; a < 10; a += 2) {
        var l = (a + 8) % 10, q = (a + 2) % 10, C2 = m2[q], M2 = m2[q + 1];
        q = (0, H2.rotlSH)(C2, M2, 1) ^ m2[l];
        l = (0, H2.rotlSL)(C2, M2, 1) ^ m2[l + 1];
        for (C2 = 0; C2 < 50; C2 += 10) f[a + C2] ^= q, f[a + C2 + 1] ^= l;
      }
      l = f[2];
      q = f[3];
      for (a = 0; a < 24; a++) {
        C2 = J2[a];
        M2 = l;
        var w = q;
        M2 = C2 > 32 ? (0, H2.rotlBH)(M2, w, C2) : (0, H2.rotlSH)(M2, w, C2);
        C2 = C2 > 32 ? (0, H2.rotlBL)(l, q, C2) : (0, H2.rotlSL)(l, q, C2);
        w = N2[a];
        l = f[w];
        q = f[w + 1];
        f[w] = M2;
        f[w + 1] = C2;
      }
      for (a = 0; a < 50; a += 10) {
        for (q = 0; q < 10; q++) m2[q] = f[a + q];
        for (q = 0; q < 10; q++) f[a + q] ^= ~m2[(q + 2) % 10] & m2[(q + 4) % 10];
      }
      f[0] ^= v2[d];
      f[1] ^= y2[d];
    }
    (0, K2.clean)(m2);
  }
  __name(F, "F");
  Object.defineProperties(g, {
    __esModule: { enumerable: true, value: true },
    Keccak: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return t2;
    }, "get") },
    keccakP: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return F;
    }, "get") },
    keccak_224: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return c;
    }, "get") },
    keccak_256: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return e;
    }, "get") },
    keccak_384: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return k2;
    }, "get") },
    keccak_512: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return h;
    }, "get") },
    sha3_224: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return E;
    }, "get") },
    sha3_256: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return u;
    }, "get") },
    sha3_384: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return D2;
    }, "get") },
    sha3_512: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return n;
    }, "get") },
    shake128: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return r2;
    }, "get") },
    shake128_32: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return p;
    }, "get") },
    shake256: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return z;
    }, "get") },
    shake256_64: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return b;
    }, "get") }
  });
  var H2 = R3(0), K2 = R3(1);
  R3 = BigInt(0);
  Y2 = BigInt(1);
  g = BigInt(2);
  var G2 = BigInt(7), P = BigInt(256), S2 = BigInt(113), N2 = [], J2 = [], U2 = [];
  for (let f = 0, d = Y2, m2 = 1, a = 0; f < 24; f++) {
    [m2, a] = [a, (2 * m2 + 3 * a) % 5];
    N2.push(2 * (5 * a + m2));
    J2.push((f + 1) * (f + 2) / 2 % 64);
    let l = R3;
    for (let q = 0; q < 7; q++) d = (d << Y2 ^ (d >> G2) * S2) % P, d & g && (l ^= Y2 << (Y2 << BigInt(q)) - Y2);
    U2.push(l);
  }
  R3 = (0, H2.split)(U2, true);
  var v2 = R3[0], y2 = R3[1];
  class t2 {
    static {
      __name(this, "t");
    }
    state;
    pos = 0;
    posOut = 0;
    finished = false;
    state32;
    destroyed = false;
    blockLen;
    suffix;
    outputLen;
    enableXOF = false;
    rounds;
    constructor(f, d, m2, a = false, l = 24) {
      this.blockLen = f;
      this.suffix = d;
      this.outputLen = m2;
      this.enableXOF = a;
      this.rounds = l;
      (0, K2.anumber)(m2, "outputLen");
      if (!(0 < f && f < 200)) throw Error("only keccak-f1600 function is supported");
      this.state = new Uint8Array(200);
      this.state32 = (0, K2.u32)(this.state);
    }
    clone() {
      return this._cloneInto();
    }
    keccak() {
      (0, K2.swap32IfBE)(this.state32);
      F(this.state32, this.rounds);
      (0, K2.swap32IfBE)(this.state32);
      this.pos = this.posOut = 0;
    }
    update(f) {
      (0, K2.aexists)(this);
      (0, K2.abytes)(f);
      var { blockLen: d, state: m2 } = this, a = f.length;
      for (let l = 0; l < a; ) {
        let q = Math.min(d - this.pos, a - l);
        for (let C2 = 0; C2 < q; C2++) m2[this.pos++] ^= f[l++];
        this.pos === d && this.keccak();
      }
      return this;
    }
    finish() {
      if (!this.finished) {
        this.finished = true;
        var {
          state: f,
          suffix: d,
          pos: m2,
          blockLen: a
        } = this;
        f[m2] ^= d;
        (d & 128) !== 0 && m2 === a - 1 && this.keccak();
        f[a - 1] ^= 128;
        this.keccak();
      }
    }
    writeInto(f) {
      (0, K2.aexists)(this, false);
      (0, K2.abytes)(f);
      this.finish();
      var d = this.state, { blockLen: m2 } = this;
      for (let a = 0, l = f.length; a < l; ) {
        this.posOut >= m2 && this.keccak();
        let q = Math.min(m2 - this.posOut, l - a);
        f.set(d.subarray(this.posOut, this.posOut + q), a);
        this.posOut += q;
        a += q;
      }
      return f;
    }
    xofInto(f) {
      if (!this.enableXOF) throw Error("XOF is not possible for this instance");
      return this.writeInto(f);
    }
    xof(f) {
      (0, K2.anumber)(f);
      return this.xofInto(new Uint8Array(f));
    }
    digestInto(f) {
      (0, K2.aoutput)(
        f,
        this
      );
      if (this.finished) throw Error("digest() was already called");
      this.writeInto(f);
      this.destroy();
      return f;
    }
    digest() {
      return this.digestInto(new Uint8Array(this.outputLen));
    }
    destroy() {
      this.destroyed = true;
      (0, K2.clean)(this.state);
    }
    _cloneInto(f) {
      var { blockLen: d, suffix: m2, outputLen: a, rounds: l, enableXOF: q } = this;
      f ||= new t2(d, m2, a, q, l);
      f.state32.set(this.state32);
      f.pos = this.pos;
      f.posOut = this.posOut;
      f.finished = this.finished;
      f.rounds = l;
      f.suffix = m2;
      f.outputLen = a;
      f.enableXOF = q;
      f.destroyed = this.destroyed;
      return f;
    }
  }
  R3 = /* @__PURE__ */ __name((f, d, m2, a = {}) => (0, K2.createHasher)(() => new t2(d, f, m2), a), "R");
  var E = R3(6, 144, 28, (0, K2.oidNist)(7)), u = R3(6, 136, 32, (0, K2.oidNist)(8)), D2 = R3(6, 104, 48, (0, K2.oidNist)(9)), n = R3(6, 72, 64, (0, K2.oidNist)(10)), c = R3(1, 144, 28), e = R3(1, 136, 32), k2 = R3(1, 104, 48), h = R3(1, 72, 64);
  R3 = /* @__PURE__ */ __name((f, d, m2, a = {}) => (0, K2.createHasher)((l = {}) => new t2(d, f, l.dkLen === void 0 ? m2 : l.dkLen, true), a), "R");
  var r2 = R3(31, 168, 16, (0, K2.oidNist)(11)), z = R3(31, 136, 32, (0, K2.oidNist)(12)), p = R3(31, 168, 32, (0, K2.oidNist)(11)), b = R3(31, 136, 64, (0, K2.oidNist)(12));
};
shadow$provide[3] = function(R3, Y2, g) {
  function F(u) {
    if (!Number.isSafeInteger(u) || u < 0 || u > 4294967295) throw Error("wrong u32 integer:" + u);
    return u;
  }
  __name(F, "F");
  function H2(u) {
    F(u);
    return (u & u - 1) === 0 && u !== 0;
  }
  __name(H2, "H");
  function K2(u) {
    F(u);
    return u <= 1 ? 1 : 1 << P(u - 1) + 1 >>> 0;
  }
  __name(K2, "K");
  function G2(u, D2) {
    F(u);
    var n = 0;
    for (let c = 0; c < D2; c++, u >>>= 1) n = n << 1 | u & 1;
    return n;
  }
  __name(G2, "G");
  function P(u) {
    F(u);
    return 31 - Math.clz32(u);
  }
  __name(P, "P");
  function S2(u) {
    var D2 = u.length;
    if (D2 < 2 || !H2(D2)) throw Error("n must be a power of 2 and greater than 1. Got " + D2);
    var n = P(D2);
    for (let c = 0; c < D2; c++) {
      let e = G2(
        c,
        n
      );
      if (c < e) {
        let k2 = u[c];
        u[c] = u[e];
        u[e] = k2;
      }
    }
    return u;
  }
  __name(S2, "S");
  function N2(u) {
    return S2(u.slice());
  }
  __name(N2, "N");
  function J2(u) {
    for (var D2 = BigInt(2); u.eql(u.pow(D2, u.ORDER >> t2), u.ONE); D2++) ;
    return D2;
  }
  __name(J2, "J");
  function U2(u, D2) {
    for (var n = u.ORDER - t2, c = 0; (n & t2) !== t2; c++, n >>= t2) ;
    D2 = D2 !== void 0 ? BigInt(D2) : J2(u);
    var e = Array(c + 1);
    e[c] = u.pow(D2, n);
    for (let p = c; p > 0; p--) e[p - 1] = u.sqr(e[p]);
    var k2 = [], h = /* @__PURE__ */ __name((p) => {
      F(p);
      if (p > 31 || p > c) throw Error("rootsOfUnity: wrong bits " + p + " powerOfTwo=" + c);
      return p;
    }, "h"), r2 = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map();
    return { info: { G: D2, powerOfTwo: c, oddFactor: n }, roots: /* @__PURE__ */ __name((p) => {
      p = h(p);
      h(p);
      for (let b = p; b >= 0; b--) {
        if (k2[b]) continue;
        let f = [];
        for (let d = 0, m2 = u.ONE; d < 2 ** b; d++, m2 = u.mul(m2, e[b])) f.push(m2);
        k2[b] = f;
      }
      return k2[p];
    }, "roots"), brp(p) {
      p = h(p);
      if (r2.has(p)) return r2.get(p);
      var b = N2(this.roots(p));
      r2.set(p, b);
      return b;
    }, inverse(p) {
      p = h(p);
      if (z.has(p)) return z.get(p);
      var b = u.invertBatch(this.roots(p));
      z.set(p, b);
      return b;
    }, omega: /* @__PURE__ */ __name((p) => e[h(p)], "omega"), clear: /* @__PURE__ */ __name(() => {
      k2.splice(0, k2.length);
      r2.clear();
    }, "clear") };
  }
  __name(U2, "U");
  function v2(u, D2) {
    var n = /* @__PURE__ */ __name((c, e, k2 = false, h = false) => k2 && h ? (r2) => E(D2, { N: c, roots: e, dit: false, brp: false })(S2(r2)) : k2 ? E(D2, { N: c, roots: e, dit: true, brp: false }) : h ? E(D2, { N: c, roots: e, dit: false, brp: false }) : E(D2, { N: c, roots: e, dit: true, brp: true }), "n");
    return { direct(c, e = false, k2 = false) {
      var h = c.length;
      if (!H2(h)) throw Error("FFT: Polynomial size should be power of two");
      var r2 = P(h);
      return n(h, u.roots(r2), e, k2)(c.slice());
    }, inverse(c, e = false, k2 = false) {
      var h = c.length, r2 = P(h);
      e = n(h, u.inverse(r2), e, k2)(c.slice());
      c = D2.inv(BigInt(c.length));
      for (k2 = 0; k2 < e.length; k2++) e[k2] = D2.mul(e[k2], c);
      return e;
    } };
  }
  __name(v2, "v");
  function y2(u, D2, n, c, e) {
    function k2(p, b, f = false) {
      var d = P(b);
      f = f ? D2.brp(d) : D2.roots(d);
      for (d = 0; d < b; d++) if (h.eql(p, f[d])) return d;
      return -1;
    }
    __name(k2, "k");
    var h = u, r2 = n || ((p, b) => Array(p).fill(b ?? h.ZERO)), z = /* @__PURE__ */ __name((...p) => {
      if (!p.length) return 0;
      for (var b of p) if (!Array.isArray(b) && !ArrayBuffer.isView(b)) throw Error("poly: not polynomial: " + b);
      b = p[0].length;
      for (let f = 1; f < p.length; f++) if (p[f].length !== b) throw Error(`poly: mismatched lengths ${b} vs ${p[f].length}`);
      if (e !== void 0 && b !== e) throw Error(`poly: expected fixed length ${e}, got ${b}`);
      return b;
    }, "z");
    return { roots: D2, create: r2, length: e, extend: /* @__PURE__ */ __name((p, b) => {
      z(p);
      b = r2(b, h.ZERO);
      for (let f = 0; f < p.length; f++) b[f] = p[f];
      return b;
    }, "extend"), degree: /* @__PURE__ */ __name((p) => {
      z(p);
      for (let b = p.length - 1; b >= 0; b--) if (!h.is0(p[b])) return b;
      return -1;
    }, "degree"), add: /* @__PURE__ */ __name((p, b) => {
      var f = z(p, b), d = r2(f);
      for (let m2 = 0; m2 < f; m2++) d[m2] = h.add(p[m2], b[m2]);
      return d;
    }, "add"), sub: /* @__PURE__ */ __name((p, b) => {
      var f = z(p, b), d = r2(f);
      for (let m2 = 0; m2 < f; m2++) d[m2] = h.sub(p[m2], b[m2]);
      return d;
    }, "sub"), dot: /* @__PURE__ */ __name((p, b) => {
      var f = z(p, b), d = r2(f);
      for (let m2 = 0; m2 < f; m2++) d[m2] = h.mul(p[m2], b[m2]);
      return d;
    }, "dot"), mul: /* @__PURE__ */ __name((p, b) => {
      if (Array.isArray(b) || ArrayBuffer.isView(b)) {
        var f = z(p, b);
        if (c) {
          p = c.direct(p, false, true);
          b = c.direct(b, false, true);
          for (f = 0; f < p.length; f++) p[f] = h.mul(p[f], b[f]);
          return c.inverse(p, true, false);
        }
        var d = r2(f);
        for (let m2 = 0; m2 < f; m2++) for (let a = 0; a < f; a++) {
          let l = (m2 + a) % f;
          d[l] = h.add(d[l], h.mul(p[m2], b[a]));
        }
        return d;
      }
      f = r2(z(p));
      for (d = 0; d < f.length; d++) f[d] = h.mul(p[d], b);
      return f;
    }, "mul"), convolve(p, b) {
      var f = K2(p.length + b.length - 1);
      return this.mul(this.extend(p, f), this.extend(b, f));
    }, shift(p, b) {
      var f = r2(z(p));
      f[0] = p[0];
      for (let d = 1, m2 = h.ONE; d < p.length; d++) m2 = h.mul(m2, b), f[d] = h.mul(p[d], m2);
      return f;
    }, clone: /* @__PURE__ */ __name((p) => {
      z(p);
      var b = r2(p.length);
      for (let f = 0; f < p.length; f++) b[f] = p[f];
      return b;
    }, "clone"), eval: /* @__PURE__ */ __name((p, b) => {
      z(p);
      var f = h.ZERO;
      for (let d = 0; d < p.length; d++) f = h.add(f, h.mul(p[d], b[d]));
      return f;
    }, "eval"), monomial: { basis: /* @__PURE__ */ __name((p, b) => {
      var f = r2(b), d = h.ONE;
      for (let m2 = 0; m2 < b; m2++) f[m2] = d, d = h.mul(d, p);
      return f;
    }, "basis"), eval: /* @__PURE__ */ __name((p, b) => {
      z(p);
      var f = h.ZERO;
      for (let d = p.length - 1; d >= 0; d--) f = h.add(h.mul(f, b), p[d]);
      return f;
    }, "eval") }, lagrange: { basis: /* @__PURE__ */ __name((p, b, f = false, d) => {
      var m2 = P(b);
      d = d || f ? D2.brp(m2) : D2.roots(m2);
      m2 = r2(b);
      f = k2(p, b, f);
      if (f !== -1) return m2[f] = h.ONE, m2;
      f = h.pow(p, BigInt(b));
      f = h.mul(h.sub(f, h.ONE), h.inv(BigInt(b)));
      var a = r2(b);
      for (let l = 0; l < b; l++) a[l] = h.sub(p, d[l]);
      p = h.invertBatch(a);
      for (a = 0; a < b; a++) m2[a] = h.mul(f, h.mul(d[a], p[a]));
      return m2;
    }, "basis"), eval(p, b, f = false) {
      z(p);
      var d = k2(b, p.length, f);
      if (d !== -1) return p[d];
      b = this.basis(b, p.length, f);
      f = h.ZERO;
      for (d = 0; d < p.length; d++) h.is0(p[d]) || (f = h.add(f, h.mul(p[d], b[d])));
      return f;
    } }, vanishing(p) {
      z(p);
      var b = r2(p.length + 1, h.ZERO);
      b[0] = h.ONE;
      for (let f of p) {
        p = h.neg(f);
        for (let d = b.length - 1; d > 0; d--) b[d] = h.add(h.mul(b[d], p), b[d - 1]);
        b[0] = h.mul(b[0], p);
      }
      return b;
    } };
  }
  __name(y2, "y");
  Object.defineProperties(g, {
    __esModule: { enumerable: true, value: true },
    FFT: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return v2;
    }, "get") },
    FFTCore: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return E;
    }, "get") },
    bitReversalInplace: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return S2;
    }, "get") },
    bitReversalPermutation: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return N2;
    }, "get") },
    isPowerOfTwo: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return H2;
    }, "get") },
    log2: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return P;
    }, "get") },
    nextPowerOfTwo: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return K2;
    }, "get") },
    poly: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return y2;
    }, "get") },
    reverseBits: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return G2;
    }, "get") },
    rootsOfUnity: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return U2;
    }, "get") }
  });
  var t2 = BigInt(1), E = /* @__PURE__ */ __name((u, D2) => {
    var { N: n, roots: c, dit: e, invertButterflies: k2 = false, skipStages: h = 0, brp: r2 = true } = D2, z = P(n);
    if (!H2(n)) throw Error("FFT: Polynomial size should be power of two");
    var p = e !== k2;
    p;
    return (b) => {
      if (b.length !== n) throw Error("FFT: wrong Polynomial length");
      e && r2 && S2(b);
      for (let m2 = 0, a = 1; m2 < z - h; m2++) {
        var f = e ? m2 + 1 + h : z - m2;
        let l = 1 << f, q = l >> 1;
        f = n >> f;
        for (let C2 = 0; C2 < n; C2 += l) for (let M2 = 0, w = a++; M2 < q; M2++) {
          let A2 = C2 + M2, L = C2 + M2 + q;
          var d = c[k2 ? e ? n - w : w : M2 * f];
          let T2 = b[L], x3 = b[A2];
          p ? (d = u.mul(T2, d), b[A2] = u.add(x3, d), b[L] = u.sub(x3, d)) : k2 ? (b[A2] = u.add(T2, x3), b[L] = u.mul(u.sub(T2, x3), d)) : (b[A2] = u.add(x3, T2), b[L] = u.mul(u.sub(x3, T2), d));
        }
      }
      !e && r2 && S2(b);
      return b;
    };
  }, "E");
};
shadow$provide[4] = function(R3, Y2, g) {
  function F(c, e) {
    if (c.length !== e.length) return false;
    var k2 = 0;
    for (let h = 0; h < c.length; h++) k2 |= c[h] ^ e[h];
    return k2 === 0;
  }
  __name(F, "F");
  function H2(c) {
    return Uint8Array.from(c);
  }
  __name(H2, "H");
  function K2(c) {
    if (typeof c !== "object" || c === null || (0, E.isBytes)(c)) throw Error("expected opts to be an object");
  }
  __name(K2, "K");
  function G2(c) {
    K2(c);
    c.context !== void 0 && (0, E.abytes)(c.context, void 0, "opts.context");
  }
  __name(G2, "G");
  function P(c) {
    G2(c);
    c.extraEntropy !== false && c.extraEntropy !== void 0 && (0, E.abytes)(c.extraEntropy, void 0, "opts.extraEntropy");
  }
  __name(P, "P");
  function S2(c, ...e) {
    var k2 = e.reduce((h, r2) => h + (typeof r2 === "number" ? r2 : r2.bytesLen), 0);
    return { bytesLen: k2, encode: /* @__PURE__ */ __name((h) => {
      var r2 = new Uint8Array(k2);
      for (let z = 0, p = 0; z < e.length; z++) {
        let b = e[z], f = typeof b === "number" ? b : b.bytesLen, d = typeof b === "number" ? h[z] : b.encode(h[z]);
        (0, E.abytes)(d, f, c);
        r2.set(d, p);
        typeof b !== "number" && d.fill(0);
        p += f;
      }
      return r2;
    }, "encode"), decode: /* @__PURE__ */ __name((h) => {
      (0, E.abytes)(h, k2, c);
      var r2 = [];
      for (let z of e) {
        let p = typeof z === "number" ? z : z.bytesLen, b = h.subarray(0, p);
        r2.push(typeof z === "number" ? b : z.decode(b));
        h = h.subarray(p);
      }
      return r2;
    }, "decode") };
  }
  __name(S2, "S");
  function N2(c, e) {
    var k2 = e * c.bytesLen;
    return { bytesLen: k2, encode: /* @__PURE__ */ __name((h) => {
      if (h.length !== e) throw Error(`vecCoder.encode: wrong length=${h.length}. Expected: ${e}`);
      var r2 = new Uint8Array(k2);
      for (let z = 0, p = 0; z < h.length; z++) {
        let b = c.encode(h[z]);
        r2.set(b, p);
        b.fill(0);
        p += b.length;
      }
      return r2;
    }, "encode"), decode: /* @__PURE__ */ __name((h) => {
      (0, E.abytes)(h, k2);
      var r2 = [];
      for (let z = 0; z < h.length; z += c.bytesLen) r2.push(c.decode(h.subarray(z, z + c.bytesLen)));
      return r2;
    }, "decode") };
  }
  __name(N2, "N");
  function J2(...c) {
    for (let e of c) if (Array.isArray(e)) for (let k2 of e) k2.fill(0);
    else e.fill(0);
  }
  __name(J2, "J");
  function U2(c) {
    return (1 << c) - 1;
  }
  __name(U2, "U");
  function v2(c, e = D2) {
    (0, E.abytes)(c);
    (0, E.abytes)(e);
    if (e.length > 255) throw Error("context should be less than 255 bytes");
    return (0, E.concatBytes)(new Uint8Array([0, e.length]), e, c);
  }
  __name(v2, "v");
  function y2(c, e = 0) {
    if (!c.oid || !F(c.oid.subarray(0, 10), n)) throw Error("hash.oid is invalid: expected NIST hash");
    c = c.outputLen * 8 / 2;
    if (e > c) throw Error("Pre-hash security strength too low: " + c + ", required: " + e);
  }
  __name(y2, "y");
  function t2(c, e, k2 = D2) {
    (0, E.abytes)(e);
    (0, E.abytes)(k2);
    if (k2.length > 255) throw Error("context should be less than 255 bytes");
    e = c(e);
    return (0, E.concatBytes)(new Uint8Array([1, k2.length]), k2, c.oid, e);
  }
  __name(t2, "t");
  Object.defineProperties(g, {
    __esModule: { enumerable: true, value: true },
    EMPTY: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return D2;
    }, "get") },
    abytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return E.abytes;
    }, "get") },
    checkHash: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return y2;
    }, "get") },
    cleanBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return J2;
    }, "get") },
    concatBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return E.concatBytes;
    }, "get") },
    copyBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return H2;
    }, "get") },
    equalBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return F;
    }, "get") },
    getMask: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return U2;
    }, "get") },
    getMessage: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return v2;
    }, "get") },
    getMessagePrehash: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return t2;
    }, "get") },
    randomBytes: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return u;
    }, "get") },
    splitCoder: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return S2;
    }, "get") },
    validateOpts: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return K2;
    }, "get") },
    validateSigOpts: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return P;
    }, "get") },
    validateVerOpts: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return G2;
    }, "get") },
    vecCoder: { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return N2;
    }, "get") }
  });
  var E = R3(1), u = E.randomBytes, D2 = Uint8Array.of(), n = Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2]);
};
shadow$provide[5] = function(R3, Y2, g) {
  Object.defineProperties(g, { __esModule: { enumerable: true, value: true }, XOF128: { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return G2;
  }, "get") }, XOF256: { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return P;
  }, "get") }, genCrystals: { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return K2;
  }, "get") } });
  var F = R3(3);
  Y2 = R3(2);
  var H2 = R3(4), K2 = /* @__PURE__ */ __name((S2) => {
    var { newPoly: N2, N: J2, Q: U2, F: v2, ROOT_OF_UNITY: y2, brvBits: t2, isKyber: E } = S2, u = /* @__PURE__ */ __name((k2, h = U2) => {
      k2 = k2 % h | 0;
      return (k2 >= 0 ? k2 | 0 : h + k2 | 0) | 0;
    }, "u");
    S2 = (function() {
      var k2 = N2(J2);
      for (let h = 0; h < J2; h++) {
        let r2 = (0, F.reverseBits)(h, t2);
        k2[h] = Number(BigInt(y2) ** BigInt(r2) % BigInt(U2)) | 0;
      }
      return k2;
    })();
    var D2 = { add: /* @__PURE__ */ __name((k2, h) => u((k2 | 0) + (h | 0)) | 0, "add"), sub: /* @__PURE__ */ __name((k2, h) => u((k2 | 0) - (h | 0)) | 0, "sub"), mul: /* @__PURE__ */ __name((k2, h) => u((k2 | 0) * (h | 0)) | 0, "mul"), inv: /* @__PURE__ */ __name((k2) => {
      throw Error("not implemented");
    }, "inv") }, n = { N: J2, roots: S2, invertButterflies: true, skipStages: E ? 1 : 0, brp: false }, c = (0, F.FFTCore)(D2, { dit: false, ...n }), e = (0, F.FFTCore)(D2, { dit: true, ...n });
    return { mod: u, smod: /* @__PURE__ */ __name((k2, h = U2) => {
      k2 = u(k2, h) | 0;
      return (k2 > h >> 1 ? k2 - h | 0 : k2) | 0;
    }, "smod"), nttZetas: S2, NTT: { encode: /* @__PURE__ */ __name((k2) => c(k2), "encode"), decode: /* @__PURE__ */ __name((k2) => {
      e(k2);
      for (let h = 0; h < k2.length; h++) k2[h] = u(v2 * k2[h]);
      return k2;
    }, "decode") }, bitsCoder: /* @__PURE__ */ __name((k2, h) => {
      var r2 = (0, H2.getMask)(k2), z = J2 / 8 * k2;
      return {
        bytesLen: z,
        encode: /* @__PURE__ */ __name((p) => {
          var b = new Uint8Array(z);
          for (let f = 0, d = 0, m2 = 0, a = 0; f < p.length; f++) for (d |= (h.encode(p[f]) & r2) << m2, m2 += k2; m2 >= 8; m2 -= 8, d >>= 8) b[a++] = d & (0, H2.getMask)(m2);
          return b;
        }, "encode"),
        decode: /* @__PURE__ */ __name((p) => {
          var b = N2(J2);
          for (let f = 0, d = 0, m2 = 0, a = 0; f < p.length; f++) for (d |= p[f] << m2, m2 += 8; m2 >= k2; m2 -= k2, d >>= k2) b[a++] = h.decode(d & r2);
          return b;
        }, "decode")
      };
    }, "bitsCoder") };
  }, "K");
  R3 = /* @__PURE__ */ __name((S2) => (N2, J2) => {
    J2 || (J2 = S2.blockLen);
    var U2 = new Uint8Array(N2.length + 2);
    U2.set(N2);
    var v2 = N2.length, y2 = new Uint8Array(J2), t2 = S2.create({}), E = 0, u = 0;
    return { stats: /* @__PURE__ */ __name(() => ({ calls: E, xofs: u }), "stats"), get: /* @__PURE__ */ __name((D2, n) => {
      U2[v2 + 0] = D2;
      U2[v2 + 1] = n;
      t2.destroy();
      t2 = S2.create({}).update(U2);
      E++;
      return () => {
        u++;
        return t2.xofInto(y2);
      };
    }, "get"), clean: /* @__PURE__ */ __name(() => {
      t2.destroy();
      (0, H2.cleanBytes)(y2, U2);
    }, "clean") };
  }, "R");
  var G2 = R3(Y2.shake128), P = R3(Y2.shake256);
};
shadow$provide[6] = function(R3, Y2, g) {
  function F(k2, h) {
    for (let r2 = 0; r2 < 256; r2++) k2[r2] = U2(k2[r2] + h[r2]);
  }
  __name(F, "F");
  function H2(k2, h) {
    for (let d = 0; d < 128; d++) {
      var r2 = v2[64 + (d >> 1)];
      d & 1 && (r2 = -r2);
      var z = k2[2 * d], p = k2[2 * d + 1], b = h[2 * d], f = h[2 * d + 1];
      r2 = U2(p * f * r2 + z * b);
      z = U2(z * f + p * b);
      let { c0: m2, c1: a } = { c0: r2, c1: z };
      k2[2 * d] = m2;
      k2[2 * d + 1] = a;
    }
    return k2;
  }
  __name(H2, "H");
  function K2(k2) {
    var h = new Uint16Array(256);
    for (let r2 = 0; r2 < 256; ) {
      let z = k2();
      if (z.length % 3) throw Error("SampleNTT: unaligned block");
      for (let p = 0; r2 < 256 && p + 3 <= z.length; p += 3) {
        let b = (z[p + 0] >> 0 | z[p + 1] << 8) & 4095, f = (z[p + 1] >> 4 | z[p + 2] << 4) & 4095;
        b < 3329 && (h[r2++] = b);
        r2 < 256 && f < 3329 && (h[r2++] = f);
      }
    }
    return h;
  }
  __name(K2, "K");
  function G2(k2, h, r2, z) {
    h = k2(z * 256 / 4, h, r2);
    k2 = new Uint16Array(256);
    h = (0, N2.u32)(h);
    r2 = 0;
    for (let p = 0, b = 0, f = 0, d = 0; p < h.length; p++) {
      let m2 = h[p];
      for (let a = 0; a < 32; a++) f += m2 & 1, m2 >>= 1, r2 += 1, r2 === z ? (d = f, f = 0) : r2 === 2 * z && (k2[b++] = U2(d - f), r2 = f = 0);
    }
    if (r2) throw Error(`sampleCBD: leftover bits: ${r2}`);
    return k2;
  }
  __name(G2, "G");
  function P(k2) {
    var h = D2(k2), { HASH256: r2, HASH512: z, KDF: p } = k2, { secretCoder: b, lengths: f } = h, d = (0, J2.splitCoder)("secretKey", f.secretKey, f.publicKey, 32, 32);
    return {
      info: { type: "ml-kem" },
      lengths: { ...f, seed: 64, msg: 32, msgRand: 32, secretKey: d.bytesLen },
      keygen: /* @__PURE__ */ __name((m2 = (0, J2.randomBytes)(64)) => {
        (0, J2.abytes)(m2, 64, "seed");
        var { publicKey: a, secretKey: l } = h.keygen(m2.subarray(0, 32)), q = r2(a);
        m2 = d.encode([l, a, q, m2.subarray(32)]);
        (0, J2.cleanBytes)(l, q);
        return { publicKey: a, secretKey: m2 };
      }, "keygen"),
      getPublicKey: /* @__PURE__ */ __name((m2) => {
        [, m2] = d.decode(m2);
        return Uint8Array.from(m2);
      }, "getPublicKey"),
      encapsulate: /* @__PURE__ */ __name((m2, a = (0, J2.randomBytes)(32)) => {
        (0, J2.abytes)(m2, f.publicKey, "publicKey");
        (0, J2.abytes)(a, 32, "message");
        var l = m2.subarray(0, 384 * k2.K), q = b.encode(b.decode((0, J2.copyBytes)(l)));
        if (!(0, J2.equalBytes)(q, l)) throw (0, J2.cleanBytes)(q), Error("ML-KEM.encapsulate: wrong publicKey modulus");
        (0, J2.cleanBytes)(q);
        l = z.create().update(a).update(r2(m2)).digest();
        m2 = h.encrypt(m2, a, l.subarray(32, 64));
        (0, J2.cleanBytes)(l.subarray(32));
        return { cipherText: m2, sharedSecret: l.subarray(0, 32) };
      }, "encapsulate"),
      decapsulate: /* @__PURE__ */ __name((m2, a) => {
        (0, J2.abytes)(a, d.bytesLen, "secretKey");
        (0, J2.abytes)(m2, f.cipherText, "cipherText");
        var l = d.bytesLen - 96, q = l + 32;
        l = r2(a.subarray(l / 2, q));
        if (!(0, J2.equalBytes)(l, a.subarray(q, q + 32))) throw Error("invalid secretKey: hash check failed");
        var [C2, M2, w, A2] = d.decode(a);
        a = h.decrypt(m2, C2);
        l = z.create().update(a).update(w).digest();
        q = l.subarray(0, 32);
        l = h.encrypt(M2, a, l.subarray(32, 64));
        var L = (0, J2.equalBytes)(m2, l);
        m2 = p.create({ dkLen: 32 }).update(A2).update(m2).digest();
        (0, J2.cleanBytes)(a, l, L ? m2 : q);
        return L ? q : m2;
      }, "decapsulate")
    };
  }
  __name(P, "P");
  Object.defineProperties(g, { __esModule: { enumerable: true, value: true }, PARAMS: { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return E;
  }, "get") }, ml_kem1024: { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return e;
  }, "get") }, ml_kem512: { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return n;
  }, "get") }, ml_kem768: {
    enumerable: true,
    get: /* @__PURE__ */ __name(function() {
      return c;
    }, "get")
  } });
  var S2 = R3(2), N2 = R3(1);
  Y2 = R3(5);
  var J2 = R3(4), { mod: U2, nttZetas: v2, NTT: y2, bitsCoder: t2 } = (0, Y2.genCrystals)({ N: 256, Q: 3329, F: 3303, ROOT_OF_UNITY: 17, newPoly: /* @__PURE__ */ __name((k2) => new Uint16Array(k2), "newPoly"), brvBits: 7, isKyber: true }), E = { 512: { N: 256, Q: 3329, K: 2, ETA1: 3, ETA2: 2, du: 10, dv: 4, RBGstrength: 128 }, 768: { N: 256, Q: 3329, K: 3, ETA1: 2, ETA2: 2, du: 10, dv: 4, RBGstrength: 192 }, 1024: { N: 256, Q: 3329, K: 4, ETA1: 2, ETA2: 2, du: 11, dv: 5, RBGstrength: 256 } }, u = /* @__PURE__ */ __name((k2) => {
    if (k2 >= 12) return { encode: /* @__PURE__ */ __name((r2) => r2, "encode"), decode: /* @__PURE__ */ __name((r2) => r2, "decode") };
    var h = 2 ** (k2 - 1);
    return { encode: /* @__PURE__ */ __name((r2) => ((r2 << k2) + 1664.5) / 3329, "encode"), decode: /* @__PURE__ */ __name((r2) => r2 * 3329 + h >>> k2, "decode") };
  }, "u"), D2 = /* @__PURE__ */ __name((k2) => {
    var { K: h, PRF: r2, XOF: z, HASH512: p, ETA1: b, ETA2: f, du: d, dv: m2 } = k2, a = t2(1, u(1));
    k2 = t2(m2, u(m2));
    var l = t2(d, u(d)), q = (0, J2.splitCoder)("publicKey", (0, J2.vecCoder)(t2(12, u(12)), h), 32), C2 = (0, J2.vecCoder)(t2(12, u(12)), h), M2 = (0, J2.splitCoder)("ciphertext", (0, J2.vecCoder)(l, h), k2), w = (0, J2.splitCoder)("seed", 32, 32);
    return { secretCoder: C2, lengths: { secretKey: C2.bytesLen, publicKey: q.bytesLen, cipherText: M2.bytesLen }, keygen: /* @__PURE__ */ __name((A2) => {
      (0, J2.abytes)(A2, 32, "seed");
      var L = new Uint8Array(33);
      L.set(A2);
      L[32] = h;
      A2 = p(L);
      var [
        T2,
        x3
      ] = w.decode(A2), I3 = [], O = [];
      for (var B2 = 0; B2 < h; B2++) I3.push(y2.encode(G2(r2, x3, B2, b)));
      B2 = z(T2);
      for (let V3 = 0; V3 < h; V3++) {
        let Q2 = y2.encode(G2(r2, x3, h + V3, b));
        for (let W2 = 0; W2 < h; W2++) {
          let X2 = K2(B2.get(W2, V3));
          F(Q2, H2(X2, I3[W2]));
        }
        O.push(Q2);
      }
      B2.clean();
      B2 = { publicKey: q.encode([O, T2]), secretKey: C2.encode(I3) };
      (0, J2.cleanBytes)(T2, x3, I3, O, L, A2);
      return B2;
    }, "keygen"), encrypt: /* @__PURE__ */ __name((A2, L, T2) => {
      var [x3, I3] = q.decode(A2);
      A2 = [];
      for (var O = 0; O < h; O++) A2.push(y2.encode(G2(r2, T2, O, b)));
      var B2 = z(I3);
      O = new Uint16Array(256);
      var V3 = [];
      for (let Q2 = 0; Q2 < h; Q2++) {
        let W2 = G2(r2, T2, h + Q2, f), X2 = new Uint16Array(256);
        for (let Z3 = 0; Z3 < h; Z3++) {
          let aa2 = K2(B2.get(Q2, Z3));
          F(X2, H2(aa2, A2[Z3]));
        }
        F(W2, y2.decode(X2));
        V3.push(W2);
        F(O, H2(x3[Q2], A2[Q2]));
        (0, J2.cleanBytes)(X2);
      }
      B2.clean();
      T2 = G2(r2, T2, 2 * h, f);
      F(T2, y2.decode(O));
      L = a.decode(L);
      F(L, T2);
      (0, J2.cleanBytes)(x3, A2, O, T2);
      return M2.encode([V3, L]);
    }, "encrypt"), decrypt: /* @__PURE__ */ __name((A2, L) => {
      var [T2, x3] = M2.decode(A2);
      A2 = C2.decode(L);
      L = new Uint16Array(256);
      for (var I3 = 0; I3 < h; I3++) F(L, H2(A2[I3], y2.encode(T2[I3])));
      I3 = y2.decode(L);
      for (let O = 0; O < 256; O++) x3[O] = U2(x3[O] - I3[O]);
      (0, J2.cleanBytes)(L, A2, T2);
      return a.encode(x3);
    }, "decrypt") };
  }, "D");
  R3 = {
    HASH256: S2.sha3_256,
    HASH512: S2.sha3_512,
    KDF: S2.shake256,
    XOF: Y2.XOF128,
    PRF: /* @__PURE__ */ __name(function(k2, h, r2) {
      return S2.shake256.create({ dkLen: k2 }).update(h).update(new Uint8Array([r2])).digest();
    }, "PRF")
  };
  var n = P({ ...R3, ...E[512] }), c = P({ ...R3, ...E[768] }), e = P({ ...R3, ...E[1024] });
};
shadow$provide[7] = function(R3, Y2, g) {
  Object.defineProperty(g, "__esModule", { value: true });
  g.crypto = void 0;
  g.crypto = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
};
shadow$provide[8] = function(R3, Y2, g) {
  function F(c) {
    return c instanceof Uint8Array || ArrayBuffer.isView(c) && c.constructor.name === "Uint8Array";
  }
  __name(F, "F");
  function H2(c) {
    if (!Number.isSafeInteger(c) || c < 0) throw Error("positive integer expected, got " + c);
  }
  __name(H2, "H");
  function K2(c, ...e) {
    if (!F(c)) throw Error("Uint8Array expected");
    if (e.length > 0 && !e.includes(c.length)) throw Error("Uint8Array expected of length " + e + ", got length=" + c.length);
  }
  __name(K2, "K");
  function G2(c) {
    return c << 24 & 4278190080 | c << 8 & 16711680 | c >>> 8 & 65280 | c >>> 24 & 255;
  }
  __name(G2, "G");
  function P(c) {
    for (let e = 0; e < c.length; e++) c[e] = G2(c[e]);
    return c;
  }
  __name(P, "P");
  function S2(c) {
    if (c >= D2._0 && c <= D2._9) return c - D2._0;
    if (c >= D2.A && c <= D2.F) return c - (D2.A - 10);
    if (c >= D2.a && c <= D2.f) return c - (D2.a - 10);
  }
  __name(S2, "S");
  function N2(c) {
    if (typeof c !== "string") throw Error("string expected");
    return new Uint8Array(new TextEncoder().encode(c));
  }
  __name(N2, "N");
  function J2(c) {
    typeof c === "string" && (c = N2(c));
    K2(c);
    return c;
  }
  __name(J2, "J");
  function U2(c) {
    var e = /* @__PURE__ */ __name((h) => c().update(J2(h)).digest(), "e"), k2 = c();
    e.outputLen = k2.outputLen;
    e.blockLen = k2.blockLen;
    e.create = () => c();
    return e;
  }
  __name(U2, "U");
  function v2(c) {
    var e = /* @__PURE__ */ __name((h, r2) => c(r2).update(J2(h)).digest(), "e"), k2 = c({});
    e.outputLen = k2.outputLen;
    e.blockLen = k2.blockLen;
    e.create = (h) => c(h);
    return e;
  }
  __name(v2, "v");
  function y2(c) {
    var e = /* @__PURE__ */ __name((h, r2) => c(r2).update(J2(h)).digest(), "e"), k2 = c({});
    e.outputLen = k2.outputLen;
    e.blockLen = k2.blockLen;
    e.create = (h) => c(h);
    return e;
  }
  __name(y2, "y");
  Object.defineProperty(g, "__esModule", { value: true });
  g.wrapXOFConstructorWithOpts = g.wrapConstructorWithOpts = g.wrapConstructor = g.Hash = g.nextTick = g.swap32IfBE = g.byteSwapIfBE = g.swap8IfBE = g.isLE = void 0;
  g.isBytes = F;
  g.anumber = H2;
  g.abytes = K2;
  g.ahash = function(c) {
    if (typeof c !== "function" || typeof c.create !== "function") throw Error("Hash should be wrapped by utils.createHasher");
    H2(c.outputLen);
    H2(c.blockLen);
  };
  g.aexists = function(c, e = true) {
    if (c.destroyed) throw Error("Hash instance has been destroyed");
    if (e && c.finished) throw Error("Hash#digest() has already been called");
  };
  g.aoutput = function(c, e) {
    K2(c);
    e = e.outputLen;
    if (c.length < e) throw Error("digestInto() expects output buffer of length at least " + e);
  };
  g.u8 = function(c) {
    return new Uint8Array(c.buffer, c.byteOffset, c.byteLength);
  };
  g.u32 = function(c) {
    return new Uint32Array(
      c.buffer,
      c.byteOffset,
      Math.floor(c.byteLength / 4)
    );
  };
  g.clean = function(...c) {
    for (let e = 0; e < c.length; e++) c[e].fill(0);
  };
  g.createView = function(c) {
    return new DataView(c.buffer, c.byteOffset, c.byteLength);
  };
  g.rotr = function(c, e) {
    return c << 32 - e | c >>> e;
  };
  g.rotl = function(c, e) {
    return c << e | c >>> 32 - e >>> 0;
  };
  g.byteSwap = G2;
  g.byteSwap32 = P;
  g.bytesToHex = function(c) {
    K2(c);
    if (E) return c.toHex();
    var e = "";
    for (let k2 = 0; k2 < c.length; k2++) e += u[c[k2]];
    return e;
  };
  g.hexToBytes = function(c) {
    if (typeof c !== "string") throw Error("hex string expected, got " + typeof c);
    if (E) return Uint8Array.fromHex(c);
    var e = c.length, k2 = e / 2;
    if (e % 2) throw Error("hex string expected, got unpadded hex of length " + e);
    e = new Uint8Array(k2);
    for (let h = 0, r2 = 0; h < k2; h++, r2 += 2) {
      let z = S2(c.charCodeAt(r2)), p = S2(c.charCodeAt(r2 + 1));
      if (z === void 0 || p === void 0) throw Error('hex string expected, got non-hex character "' + (c[r2] + c[r2 + 1]) + '" at index ' + r2);
      e[h] = z * 16 + p;
    }
    return e;
  };
  g.asyncLoop = async function(c, e, k2) {
    var h = Date.now();
    for (let r2 = 0; r2 < c; r2++) {
      k2(r2);
      let z = Date.now() - h;
      z >= 0 && z < e || (await (0, g.nextTick)(), h += z);
    }
  };
  g.utf8ToBytes = N2;
  g.bytesToUtf8 = function(c) {
    return new TextDecoder().decode(c);
  };
  g.toBytes = J2;
  g.kdfInputToBytes = function(c) {
    typeof c === "string" && (c = N2(c));
    K2(c);
    return c;
  };
  g.concatBytes = function(...c) {
    var e = 0;
    for (var k2 = 0; k2 < c.length; k2++) {
      let h = c[k2];
      K2(h);
      e += h.length;
    }
    e = new Uint8Array(e);
    for (let h = 0, r2 = 0; h < c.length; h++) k2 = c[h], e.set(k2, r2), r2 += k2.length;
    return e;
  };
  g.checkOpts = function(c, e) {
    if (e !== void 0 && {}.toString.call(e) !== "[object Object]") throw Error("options should be object or undefined");
    return Object.assign(
      c,
      e
    );
  };
  g.createHasher = U2;
  g.createOptHasher = v2;
  g.createXOFer = y2;
  g.randomBytes = function(c = 32) {
    if (t2.crypto && typeof t2.crypto.getRandomValues === "function") return t2.crypto.getRandomValues(new Uint8Array(c));
    if (t2.crypto && typeof t2.crypto.randomBytes === "function") return Uint8Array.from(t2.crypto.randomBytes(c));
    throw Error("crypto.getRandomValues must be defined");
  };
  var t2 = R3(7);
  g.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  g.swap8IfBE = g.isLE ? (c) => c : (c) => G2(c);
  g.byteSwapIfBE = g.swap8IfBE;
  g.swap32IfBE = g.isLE ? (c) => c : P;
  var E = typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function", u = Array.from({ length: 256 }, (c, e) => e.toString(16).padStart(2, "0")), D2 = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  g.nextTick = async () => {
  };
  class n {
    static {
      __name(this, "n");
    }
  }
  g.Hash = n;
  g.wrapConstructor = U2;
  g.wrapConstructorWithOpts = v2;
  g.wrapXOFConstructorWithOpts = y2;
};
shadow$provide[9] = function(R3, Y2, g) {
  function F(G2, P, S2, N2) {
    if (typeof G2.setBigUint64 === "function") return G2.setBigUint64(P, S2, N2);
    var J2 = BigInt(4294967295), U2 = Number(S2 & J2), v2 = N2 ? 0 : 4;
    G2.setUint32(P + (N2 ? 4 : 0), Number(S2 >> BigInt(32) & J2), N2);
    G2.setUint32(P + v2, U2, N2);
  }
  __name(F, "F");
  Object.defineProperty(g, "__esModule", { value: true });
  g.SHA512_IV = g.SHA384_IV = g.SHA224_IV = g.SHA256_IV = g.HashMD = void 0;
  g.setBigUint64 = F;
  g.Chi = function(G2, P, S2) {
    return G2 & P ^ ~G2 & S2;
  };
  g.Maj = function(G2, P, S2) {
    return G2 & P ^ G2 & S2 ^ P & S2;
  };
  var H2 = R3(8);
  class K2 extends H2.Hash {
    static {
      __name(this, "K");
    }
    constructor(G2, P, S2, N2) {
      super();
      this.finished = false;
      this.pos = this.length = 0;
      this.destroyed = false;
      this.blockLen = G2;
      this.outputLen = P;
      this.padOffset = S2;
      this.isLE = N2;
      this.buffer = new Uint8Array(G2);
      this.view = (0, H2.createView)(this.buffer);
    }
    update(G2) {
      (0, H2.aexists)(this);
      G2 = (0, H2.toBytes)(G2);
      (0, H2.abytes)(G2);
      var { view: P, buffer: S2, blockLen: N2 } = this, J2 = G2.length;
      for (let v2 = 0; v2 < J2; ) {
        var U2 = Math.min(N2 - this.pos, J2 - v2);
        if (U2 === N2) for (U2 = (0, H2.createView)(G2); N2 <= J2 - v2; v2 += N2) this.process(U2, v2);
        else S2.set(G2.subarray(v2, v2 + U2), this.pos), this.pos += U2, v2 += U2, this.pos === N2 && (this.process(
          P,
          0
        ), this.pos = 0);
      }
      this.length += G2.length;
      this.roundClean();
      return this;
    }
    digestInto(G2) {
      (0, H2.aexists)(this);
      (0, H2.aoutput)(G2, this);
      this.finished = true;
      var { buffer: P, view: S2, blockLen: N2, isLE: J2 } = this, { pos: U2 } = this;
      P[U2++] = 128;
      (0, H2.clean)(this.buffer.subarray(U2));
      this.padOffset > N2 - U2 && (this.process(S2, 0), U2 = 0);
      for (; U2 < N2; U2++) P[U2] = 0;
      F(S2, N2 - 8, BigInt(this.length * 8), J2);
      this.process(S2, 0);
      G2 = (0, H2.createView)(G2);
      U2 = this.outputLen;
      if (U2 % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
      U2 /= 4;
      var v2 = this.get();
      if (U2 > v2.length) throw Error("_sha2: outputLen bigger than state");
      for (let y2 = 0; y2 < U2; y2++) G2.setUint32(4 * y2, v2[y2], J2);
    }
    digest() {
      var { buffer: G2, outputLen: P } = this;
      this.digestInto(G2);
      var S2 = G2.slice(0, P);
      this.destroy();
      return S2;
    }
    _cloneInto(G2) {
      G2 ||= new this.constructor();
      G2.set(...this.get());
      var { blockLen: P, buffer: S2, length: N2, finished: J2, destroyed: U2, pos: v2 } = this;
      G2.destroyed = U2;
      G2.finished = J2;
      G2.length = N2;
      G2.pos = v2;
      N2 % P && G2.buffer.set(S2);
      return G2;
    }
    clone() {
      return this._cloneInto();
    }
  }
  g.HashMD = K2;
  g.SHA256_IV = Uint32Array.from([
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ]);
  g.SHA224_IV = Uint32Array.from([3238371032, 914150663, 812702999, 4144912697, 4290775857, 1750603025, 1694076839, 3204075428]);
  g.SHA384_IV = Uint32Array.from([3418070365, 3238371032, 1654270250, 914150663, 2438529370, 812702999, 355462360, 4144912697, 1731405415, 4290775857, 2394180231, 1750603025, 3675008525, 1694076839, 1203062813, 3204075428]);
  g.SHA512_IV = Uint32Array.from([
    1779033703,
    4089235720,
    3144134277,
    2227873595,
    1013904242,
    4271175723,
    2773480762,
    1595750129,
    1359893119,
    2917565137,
    2600822924,
    725511199,
    528734635,
    4215389547,
    1541459225,
    327033209
  ]);
};
shadow$provide[10] = function(R3, Y2, g) {
  function F(p, b = false) {
    return b ? { h: Number(p & G2), l: Number(p >> P & G2) } : { h: Number(p >> P & G2) | 0, l: Number(p & G2) | 0 };
  }
  __name(F, "F");
  function H2(p, b = false) {
    var f = p.length, d = new Uint32Array(f), m2 = new Uint32Array(f);
    for (let a = 0; a < f; a++) {
      let { h: l, l: q } = F(p[a], b);
      [d[a], m2[a]] = [l, q];
    }
    return [d, m2];
  }
  __name(H2, "H");
  function K2(p, b, f, d) {
    b = (b >>> 0) + (d >>> 0);
    return { h: p + f + (b / 2 ** 32 | 0) | 0, l: b | 0 };
  }
  __name(K2, "K");
  Object.defineProperty(g, "__esModule", { value: true });
  g.toBig = g.shrSL = g.shrSH = g.rotrSL = g.rotrSH = g.rotrBL = g.rotrBH = g.rotr32L = g.rotr32H = g.rotlSL = g.rotlSH = g.rotlBL = g.rotlBH = g.add5L = g.add5H = g.add4L = g.add4H = g.add3L = g.add3H = void 0;
  g.add = K2;
  g.fromBig = F;
  g.split = H2;
  var G2 = BigInt(2 ** 32 - 1), P = BigInt(32);
  R3 = /* @__PURE__ */ __name((p, b) => BigInt(p >>> 0) << P | BigInt(b >>> 0), "R");
  g.toBig = R3;
  Y2 = /* @__PURE__ */ __name((p, b, f) => p >>> f, "Y");
  g.shrSH = Y2;
  var S2 = /* @__PURE__ */ __name((p, b, f) => p << 32 - f | b >>> f, "S");
  g.shrSL = S2;
  var N2 = /* @__PURE__ */ __name((p, b, f) => p >>> f | b << 32 - f, "N");
  g.rotrSH = N2;
  var J2 = /* @__PURE__ */ __name((p, b, f) => p << 32 - f | b >>> f, "J");
  g.rotrSL = J2;
  var U2 = /* @__PURE__ */ __name((p, b, f) => p << 64 - f | b >>> f - 32, "U");
  g.rotrBH = U2;
  var v2 = /* @__PURE__ */ __name((p, b, f) => p >>> f - 32 | b << 64 - f, "v");
  g.rotrBL = v2;
  var y2 = /* @__PURE__ */ __name((p, b) => b, "y");
  g.rotr32H = y2;
  var t2 = /* @__PURE__ */ __name((p, b) => p, "t");
  g.rotr32L = t2;
  var E = /* @__PURE__ */ __name((p, b, f) => p << f | b >>> 32 - f, "E");
  g.rotlSH = E;
  var u = /* @__PURE__ */ __name((p, b, f) => b << f | p >>> 32 - f, "u");
  g.rotlSL = u;
  var D2 = /* @__PURE__ */ __name((p, b, f) => b << f - 32 | p >>> 64 - f, "D");
  g.rotlBH = D2;
  var n = /* @__PURE__ */ __name((p, b, f) => p << f - 32 | b >>> 64 - f, "n");
  g.rotlBL = n;
  var c = /* @__PURE__ */ __name((p, b, f) => (p >>> 0) + (b >>> 0) + (f >>> 0), "c");
  g.add3L = c;
  var e = /* @__PURE__ */ __name((p, b, f, d) => b + f + d + (p / 2 ** 32 | 0) | 0, "e");
  g.add3H = e;
  var k2 = /* @__PURE__ */ __name((p, b, f, d) => (p >>> 0) + (b >>> 0) + (f >>> 0) + (d >>> 0), "k");
  g.add4L = k2;
  var h = /* @__PURE__ */ __name((p, b, f, d, m2) => b + f + d + m2 + (p / 2 ** 32 | 0) | 0, "h");
  g.add4H = h;
  var r2 = /* @__PURE__ */ __name((p, b, f, d, m2) => (p >>> 0) + (b >>> 0) + (f >>> 0) + (d >>> 0) + (m2 >>> 0), "r");
  g.add5L = r2;
  var z = /* @__PURE__ */ __name((p, b, f, d, m2, a) => b + f + d + m2 + a + (p / 2 ** 32 | 0) | 0, "z");
  g.add5H = z;
  g.default = {
    fromBig: F,
    split: H2,
    toBig: R3,
    shrSH: Y2,
    shrSL: S2,
    rotrSH: N2,
    rotrSL: J2,
    rotrBH: U2,
    rotrBL: v2,
    rotr32H: y2,
    rotr32L: t2,
    rotlSH: E,
    rotlSL: u,
    rotlBH: D2,
    rotlBL: n,
    add: K2,
    add3L: c,
    add3H: e,
    add4L: k2,
    add4H: h,
    add5H: z,
    add5L: r2
  };
};
shadow$provide[11] = function(R3, Y2, g) {
  Object.defineProperty(g, "__esModule", { value: true });
  g.sha512_224 = g.sha512_256 = g.sha384 = g.sha512 = g.sha224 = g.sha256 = g.SHA512_256 = g.SHA512_224 = g.SHA384 = g.SHA512 = g.SHA224 = g.SHA256 = void 0;
  var F = R3(9), H2 = R3(10), K2 = R3(8), G2 = Uint32Array.from([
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
  ]), P = new Uint32Array(64);
  class S2 extends F.HashMD {
    static {
      __name(this, "S");
    }
    constructor(e = 32) {
      super(64, e, 8, false);
      this.A = F.SHA256_IV[0] | 0;
      this.B = F.SHA256_IV[1] | 0;
      this.C = F.SHA256_IV[2] | 0;
      this.D = F.SHA256_IV[3] | 0;
      this.E = F.SHA256_IV[4] | 0;
      this.F = F.SHA256_IV[5] | 0;
      this.G = F.SHA256_IV[6] | 0;
      this.H = F.SHA256_IV[7] | 0;
    }
    get() {
      var { A: e, B: k2, C: h, D: r2, E: z, F: p, G: b, H: f } = this;
      return [e, k2, h, r2, z, p, b, f];
    }
    set(e, k2, h, r2, z, p, b, f) {
      this.A = e | 0;
      this.B = k2 | 0;
      this.C = h | 0;
      this.D = r2 | 0;
      this.E = z | 0;
      this.F = p | 0;
      this.G = b | 0;
      this.H = f | 0;
    }
    process(e, k2) {
      for (var h = 0; h < 16; h++, k2 += 4) P[h] = e.getUint32(k2, false);
      for (e = 16; e < 64; e++) h = P[e - 15], k2 = P[e - 2], h = (0, K2.rotr)(
        h,
        7
      ) ^ (0, K2.rotr)(h, 18) ^ h >>> 3, k2 = (0, K2.rotr)(k2, 17) ^ (0, K2.rotr)(k2, 19) ^ k2 >>> 10, P[e] = k2 + P[e - 7] + h + P[e - 16] | 0;
      var { A: r2, B: z, C: p, D: b, E: f, F: d, G: m2, H: a } = this;
      for (e = 0; e < 64; e++) k2 = (0, K2.rotr)(f, 6) ^ (0, K2.rotr)(f, 11) ^ (0, K2.rotr)(f, 25), k2 = a + k2 + (0, F.Chi)(f, d, m2) + G2[e] + P[e] | 0, h = ((0, K2.rotr)(r2, 2) ^ (0, K2.rotr)(r2, 13) ^ (0, K2.rotr)(r2, 22)) + (0, F.Maj)(r2, z, p) | 0, a = m2, m2 = d, d = f, f = b + k2 | 0, b = p, p = z, z = r2, r2 = k2 + h | 0;
      r2 = r2 + this.A | 0;
      z = z + this.B | 0;
      p = p + this.C | 0;
      b = b + this.D | 0;
      f = f + this.E | 0;
      d = d + this.F | 0;
      m2 = m2 + this.G | 0;
      a = a + this.H | 0;
      this.set(r2, z, p, b, f, d, m2, a);
    }
    roundClean() {
      (0, K2.clean)(P);
    }
    destroy() {
      this.set(
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      );
      (0, K2.clean)(this.buffer);
    }
  }
  g.SHA256 = S2;
  class N2 extends S2 {
    static {
      __name(this, "N");
    }
    constructor() {
      super(28);
      this.A = F.SHA224_IV[0] | 0;
      this.B = F.SHA224_IV[1] | 0;
      this.C = F.SHA224_IV[2] | 0;
      this.D = F.SHA224_IV[3] | 0;
      this.E = F.SHA224_IV[4] | 0;
      this.F = F.SHA224_IV[5] | 0;
      this.G = F.SHA224_IV[6] | 0;
      this.H = F.SHA224_IV[7] | 0;
    }
  }
  g.SHA224 = N2;
  R3 = (() => H2.split("0x428a2f98d728ae22 0x7137449123ef65cd 0xb5c0fbcfec4d3b2f 0xe9b5dba58189dbbc 0x3956c25bf348b538 0x59f111f1b605d019 0x923f82a4af194f9b 0xab1c5ed5da6d8118 0xd807aa98a3030242 0x12835b0145706fbe 0x243185be4ee4b28c 0x550c7dc3d5ffb4e2 0x72be5d74f27b896f 0x80deb1fe3b1696b1 0x9bdc06a725c71235 0xc19bf174cf692694 0xe49b69c19ef14ad2 0xefbe4786384f25e3 0x0fc19dc68b8cd5b5 0x240ca1cc77ac9c65 0x2de92c6f592b0275 0x4a7484aa6ea6e483 0x5cb0a9dcbd41fbd4 0x76f988da831153b5 0x983e5152ee66dfab 0xa831c66d2db43210 0xb00327c898fb213f 0xbf597fc7beef0ee4 0xc6e00bf33da88fc2 0xd5a79147930aa725 0x06ca6351e003826f 0x142929670a0e6e70 0x27b70a8546d22ffc 0x2e1b21385c26c926 0x4d2c6dfc5ac42aed 0x53380d139d95b3df 0x650a73548baf63de 0x766a0abb3c77b2a8 0x81c2c92e47edaee6 0x92722c851482353b 0xa2bfe8a14cf10364 0xa81a664bbc423001 0xc24b8b70d0f89791 0xc76c51a30654be30 0xd192e819d6ef5218 0xd69906245565a910 0xf40e35855771202a 0x106aa07032bbd1b8 0x19a4c116b8d2d0c8 0x1e376c085141ab53 0x2748774cdf8eeb99 0x34b0bcb5e19b48a8 0x391c0cb3c5c95a63 0x4ed8aa4ae3418acb 0x5b9cca4f7763e373 0x682e6ff3d6b2b8a3 0x748f82ee5defb2fc 0x78a5636f43172f60 0x84c87814a1f0ab72 0x8cc702081a6439ec 0x90befffa23631e28 0xa4506cebde82bde9 0xbef9a3f7b2c67915 0xc67178f2e372532b 0xca273eceea26619c 0xd186b8c721c0c207 0xeada7dd6cde0eb1e 0xf57d4f7fee6ed178 0x06f067aa72176fba 0x0a637dc5a2c898a6 0x113f9804bef90dae 0x1b710b35131c471b 0x28db77f523047d84 0x32caab7b40c72493 0x3c9ebe0a15c9bebc 0x431d67c49c100d4c 0x4cc5d4becb3e42b6 0x597f299cfc657e2a 0x5fcb6fab3ad6faec 0x6c44198c4a475817".split(" ").map((e) => BigInt(e))))();
  var J2 = R3[0], U2 = R3[1], v2 = new Uint32Array(80), y2 = new Uint32Array(80);
  class t2 extends F.HashMD {
    static {
      __name(this, "t");
    }
    constructor(e = 64) {
      super(128, e, 16, false);
      this.Ah = F.SHA512_IV[0] | 0;
      this.Al = F.SHA512_IV[1] | 0;
      this.Bh = F.SHA512_IV[2] | 0;
      this.Bl = F.SHA512_IV[3] | 0;
      this.Ch = F.SHA512_IV[4] | 0;
      this.Cl = F.SHA512_IV[5] | 0;
      this.Dh = F.SHA512_IV[6] | 0;
      this.Dl = F.SHA512_IV[7] | 0;
      this.Eh = F.SHA512_IV[8] | 0;
      this.El = F.SHA512_IV[9] | 0;
      this.Fh = F.SHA512_IV[10] | 0;
      this.Fl = F.SHA512_IV[11] | 0;
      this.Gh = F.SHA512_IV[12] | 0;
      this.Gl = F.SHA512_IV[13] | 0;
      this.Hh = F.SHA512_IV[14] | 0;
      this.Hl = F.SHA512_IV[15] | 0;
    }
    get() {
      var { Ah: e, Al: k2, Bh: h, Bl: r2, Ch: z, Cl: p, Dh: b, Dl: f, Eh: d, El: m2, Fh: a, Fl: l, Gh: q, Gl: C2, Hh: M2, Hl: w } = this;
      return [e, k2, h, r2, z, p, b, f, d, m2, a, l, q, C2, M2, w];
    }
    set(e, k2, h, r2, z, p, b, f, d, m2, a, l, q, C2, M2, w) {
      this.Ah = e | 0;
      this.Al = k2 | 0;
      this.Bh = h | 0;
      this.Bl = r2 | 0;
      this.Ch = z | 0;
      this.Cl = p | 0;
      this.Dh = b | 0;
      this.Dl = f | 0;
      this.Eh = d | 0;
      this.El = m2 | 0;
      this.Fh = a | 0;
      this.Fl = l | 0;
      this.Gh = q | 0;
      this.Gl = C2 | 0;
      this.Hh = M2 | 0;
      this.Hl = w | 0;
    }
    process(e, k2) {
      for (var h = 0; h < 16; h++, k2 += 4) v2[h] = e.getUint32(k2), y2[h] = e.getUint32(k2 += 4);
      for (e = 16; e < 80; e++) {
        h = v2[e - 15] | 0;
        var r2 = y2[e - 15] | 0;
        k2 = H2.rotrSH(h, r2, 1) ^ H2.rotrSH(h, r2, 8) ^ H2.shrSH(h, r2, 7);
        r2 = H2.rotrSL(h, r2, 1) ^ H2.rotrSL(h, r2, 8) ^ H2.shrSL(h, r2, 7);
        var z = v2[e - 2] | 0, p = y2[e - 2] | 0;
        h = H2.rotrSH(z, p, 19) ^ H2.rotrBH(z, p, 61) ^ H2.shrSH(z, p, 6);
        z = H2.rotrSL(z, p, 19) ^ H2.rotrBL(z, p, 61) ^ H2.shrSL(z, p, 6);
        r2 = H2.add4L(r2, z, y2[e - 7], y2[e - 16]);
        k2 = H2.add4H(r2, k2, h, v2[e - 7], v2[e - 16]);
        v2[e] = k2 | 0;
        y2[e] = r2 | 0;
      }
      var { Ah: b, Al: f, Bh: d, Bl: m2, Ch: a, Cl: l, Dh: q, Dl: C2, Eh: M2, El: w, Fh: A2, Fl: L, Gh: T2, Gl: x3, Hh: I3, Hl: O } = this;
      for (e = 0; e < 80; e++) {
        k2 = H2.rotrSH(M2, w, 14) ^ H2.rotrSH(M2, w, 18) ^ H2.rotrBH(M2, w, 41);
        r2 = H2.rotrSL(M2, w, 14) ^ H2.rotrSL(M2, w, 18) ^ H2.rotrBL(M2, w, 41);
        h = M2 & A2 ^ ~M2 & T2;
        r2 = H2.add5L(O, r2, w & L ^ ~w & x3, U2[e], y2[e]);
        k2 = H2.add5H(r2, I3, k2, h, J2[e], v2[e]);
        z = r2 | 0;
        h = H2.rotrSH(b, f, 28) ^ H2.rotrBH(b, f, 34) ^ H2.rotrBH(b, f, 39);
        p = H2.rotrSL(b, f, 28) ^ H2.rotrBL(b, f, 34) ^ H2.rotrBL(b, f, 39);
        r2 = b & d ^ b & a ^ d & a;
        let B2 = f & m2 ^ f & l ^ m2 & l;
        I3 = T2 | 0;
        O = x3 | 0;
        T2 = A2 | 0;
        x3 = L | 0;
        A2 = M2 | 0;
        L = w | 0;
        ({ h: M2, l: w } = H2.add(q | 0, C2 | 0, k2 | 0, z | 0));
        q = a | 0;
        C2 = l | 0;
        a = d | 0;
        l = m2 | 0;
        d = b | 0;
        m2 = f | 0;
        z = H2.add3L(z, p, B2);
        b = H2.add3H(z, k2, h, r2);
        f = z | 0;
      }
      ({ h: b, l: f } = H2.add(this.Ah | 0, this.Al | 0, b | 0, f | 0));
      ({ h: d, l: m2 } = H2.add(this.Bh | 0, this.Bl | 0, d | 0, m2 | 0));
      ({ h: a, l } = H2.add(this.Ch | 0, this.Cl | 0, a | 0, l | 0));
      ({ h: q, l: C2 } = H2.add(this.Dh | 0, this.Dl | 0, q | 0, C2 | 0));
      ({ h: M2, l: w } = H2.add(this.Eh | 0, this.El | 0, M2 | 0, w | 0));
      ({ h: A2, l: L } = H2.add(this.Fh | 0, this.Fl | 0, A2 | 0, L | 0));
      ({ h: T2, l: x3 } = H2.add(this.Gh | 0, this.Gl | 0, T2 | 0, x3 | 0));
      ({ h: I3, l: O } = H2.add(this.Hh | 0, this.Hl | 0, I3 | 0, O | 0));
      this.set(b, f, d, m2, a, l, q, C2, M2, w, A2, L, T2, x3, I3, O);
    }
    roundClean() {
      (0, K2.clean)(v2, y2);
    }
    destroy() {
      (0, K2.clean)(this.buffer);
      this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    }
  }
  g.SHA512 = t2;
  class E extends t2 {
    static {
      __name(this, "E");
    }
    constructor() {
      super(48);
      this.Ah = F.SHA384_IV[0] | 0;
      this.Al = F.SHA384_IV[1] | 0;
      this.Bh = F.SHA384_IV[2] | 0;
      this.Bl = F.SHA384_IV[3] | 0;
      this.Ch = F.SHA384_IV[4] | 0;
      this.Cl = F.SHA384_IV[5] | 0;
      this.Dh = F.SHA384_IV[6] | 0;
      this.Dl = F.SHA384_IV[7] | 0;
      this.Eh = F.SHA384_IV[8] | 0;
      this.El = F.SHA384_IV[9] | 0;
      this.Fh = F.SHA384_IV[10] | 0;
      this.Fl = F.SHA384_IV[11] | 0;
      this.Gh = F.SHA384_IV[12] | 0;
      this.Gl = F.SHA384_IV[13] | 0;
      this.Hh = F.SHA384_IV[14] | 0;
      this.Hl = F.SHA384_IV[15] | 0;
    }
  }
  g.SHA384 = E;
  var u = Uint32Array.from([
    2352822216,
    424955298,
    1944164710,
    2312950998,
    502970286,
    855612546,
    1738396948,
    1479516111,
    258812777,
    2077511080,
    2011393907,
    79989058,
    1067287976,
    1780299464,
    286451373,
    2446758561
  ]), D2 = Uint32Array.from([573645204, 4230739756, 2673172387, 3360449730, 596883563, 1867755857, 2520282905, 1497426621, 2519219938, 2827943907, 3193839141, 1401305490, 721525244, 746961066, 246885852, 2177182882]);
  class n extends t2 {
    static {
      __name(this, "n");
    }
    constructor() {
      super(28);
      this.Ah = u[0] | 0;
      this.Al = u[1] | 0;
      this.Bh = u[2] | 0;
      this.Bl = u[3] | 0;
      this.Ch = u[4] | 0;
      this.Cl = u[5] | 0;
      this.Dh = u[6] | 0;
      this.Dl = u[7] | 0;
      this.Eh = u[8] | 0;
      this.El = u[9] | 0;
      this.Fh = u[10] | 0;
      this.Fl = u[11] | 0;
      this.Gh = u[12] | 0;
      this.Gl = u[13] | 0;
      this.Hh = u[14] | 0;
      this.Hl = u[15] | 0;
    }
  }
  g.SHA512_224 = n;
  class c extends t2 {
    static {
      __name(this, "c");
    }
    constructor() {
      super(32);
      this.Ah = D2[0] | 0;
      this.Al = D2[1] | 0;
      this.Bh = D2[2] | 0;
      this.Bl = D2[3] | 0;
      this.Ch = D2[4] | 0;
      this.Cl = D2[5] | 0;
      this.Dh = D2[6] | 0;
      this.Dl = D2[7] | 0;
      this.Eh = D2[8] | 0;
      this.El = D2[9] | 0;
      this.Fh = D2[10] | 0;
      this.Fl = D2[11] | 0;
      this.Gh = D2[12] | 0;
      this.Gl = D2[13] | 0;
      this.Hh = D2[14] | 0;
      this.Hl = D2[15] | 0;
    }
  }
  g.SHA512_256 = c;
  g.sha256 = (0, K2.createHasher)(() => new S2());
  g.sha224 = (0, K2.createHasher)(() => new N2());
  g.sha512 = (0, K2.createHasher)(() => new t2());
  g.sha384 = (0, K2.createHasher)(() => new E());
  g.sha512_256 = (0, K2.createHasher)(() => new c());
  g.sha512_224 = (0, K2.createHasher)(() => new n());
};
shadow$provide[12] = function(R3, Y2, g) {
  function F(v2) {
    v2 = v2.toString(16);
    return v2.length & 1 ? "0" + v2 : v2;
  }
  __name(F, "F");
  function H2(v2) {
    if (typeof v2 !== "string") throw Error("hex string expected, got " + typeof v2);
    return v2 === "" ? N2 : BigInt("0x" + v2);
  }
  __name(H2, "H");
  function K2(v2, y2) {
    return (0, P.hexToBytes)(v2.toString(16).padStart(y2 * 2, "0"));
  }
  __name(K2, "K");
  function G2(v2, y2, t2) {
    return typeof v2 === "bigint" && N2 <= v2 && typeof y2 === "bigint" && N2 <= y2 && typeof t2 === "bigint" && N2 <= t2 && y2 <= v2 && v2 < t2;
  }
  __name(G2, "G");
  Object.defineProperty(g, "__esModule", { value: true });
  g.notImplemented = g.bitMask = g.utf8ToBytes = g.randomBytes = g.isBytes = g.hexToBytes = g.concatBytes = g.bytesToUtf8 = g.bytesToHex = g.anumber = g.abytes = void 0;
  g.abool = function(v2, y2) {
    if (typeof y2 !== "boolean") throw Error(v2 + " boolean expected, got " + y2);
  };
  g._abool2 = function(v2, y2 = "") {
    if (typeof v2 !== "boolean") throw Error((y2 && `"${y2}"`) + "expected boolean, got type=" + typeof v2);
    return v2;
  };
  g._abytes2 = function(v2, y2, t2 = "") {
    var E = (0, P.isBytes)(v2), u = v2?.length, D2 = y2 !== void 0;
    if (!E || D2 && u !== y2) throw Error((t2 && `"${t2}" `) + "expected Uint8Array" + (D2 ? ` of length ${y2}` : "") + ", got " + (E ? `length=${u}` : `type=${typeof v2}`));
    return v2;
  };
  g.numberToHexUnpadded = F;
  g.hexToNumber = H2;
  g.bytesToNumberBE = function(v2) {
    return H2((0, P.bytesToHex)(v2));
  };
  g.bytesToNumberLE = function(v2) {
    (0, P.abytes)(v2);
    return H2((0, P.bytesToHex)(Uint8Array.from(v2).reverse()));
  };
  g.numberToBytesBE = K2;
  g.numberToBytesLE = function(v2, y2) {
    return K2(v2, y2).reverse();
  };
  g.numberToVarBytesBE = function(v2) {
    return (0, P.hexToBytes)(F(v2));
  };
  g.ensureBytes = function(v2, y2, t2) {
    if (typeof y2 === "string") try {
      var E = (0, P.hexToBytes)(y2);
    } catch (u) {
      throw Error(v2 + " must be hex string or Uint8Array, cause: " + u);
    }
    else if ((0, P.isBytes)(y2)) E = Uint8Array.from(y2);
    else throw Error(v2 + " must be hex string or Uint8Array");
    y2 = E.length;
    if (typeof t2 === "number" && y2 !== t2) throw Error(v2 + " of length " + t2 + " expected, got " + y2);
    return E;
  };
  g.equalBytes = function(v2, y2) {
    if (v2.length !== y2.length) return false;
    var t2 = 0;
    for (let E = 0; E < v2.length; E++) t2 |= v2[E] ^ y2[E];
    return t2 === 0;
  };
  g.copyBytes = function(v2) {
    return Uint8Array.from(v2);
  };
  g.asciiToBytes = function(v2) {
    return Uint8Array.from(v2, (y2, t2) => {
      var E = y2.charCodeAt(0);
      if (y2.length !== 1 || E > 127) throw Error(`string contains non-ASCII character "${v2[t2]}" with code ${E} at position ${t2}`);
      return E;
    });
  };
  g.inRange = G2;
  g.aInRange = function(v2, y2, t2, E) {
    if (!G2(y2, t2, E)) throw Error("expected valid " + v2 + ": " + t2 + " <= n < " + E + ", got " + y2);
  };
  g.bitLen = function(v2) {
    var y2;
    for (y2 = 0; v2 > N2; v2 >>= J2, y2 += 1) ;
    return y2;
  };
  g.bitGet = function(v2, y2) {
    return v2 >> BigInt(y2) & J2;
  };
  g.bitSet = function(v2, y2, t2) {
    return v2 | (t2 ? J2 : N2) << BigInt(y2);
  };
  g.createHmacDrbg = function(v2, y2, t2) {
    if (typeof v2 !== "number" || v2 < 2) throw Error("hashLen must be a number");
    if (typeof y2 !== "number" || y2 < 2) throw Error("qByteLen must be a number");
    if (typeof t2 !== "function") throw Error("hmacFn must be a function");
    var E = new Uint8Array(v2), u = new Uint8Array(v2), D2 = 0, n = /* @__PURE__ */ __name((...k2) => t2(u, E, ...k2), "n"), c = /* @__PURE__ */ __name((k2 = new Uint8Array(0)) => {
      u = n(Uint8Array.of(0), k2);
      E = n();
      k2.length !== 0 && (u = n(Uint8Array.of(1), k2), E = n());
    }, "c"), e = /* @__PURE__ */ __name(() => {
      if (D2++ >= 1e3) throw Error("drbg: tried 1000 values");
      for (var k2 = 0, h = []; k2 < y2; ) {
        E = n();
        let r2 = E.slice();
        h.push(r2);
        k2 += E.length;
      }
      return (0, P.concatBytes)(...h);
    }, "e");
    return (k2, h) => {
      E.fill(1);
      u.fill(0);
      D2 = 0;
      for (c(k2); !(k2 = h(e())); ) c();
      E.fill(1);
      u.fill(0);
      D2 = 0;
      return k2;
    };
  };
  g.validateObject = function(v2, y2, t2 = {}) {
    var E = /* @__PURE__ */ __name((u, D2, n) => {
      var c = U2[D2];
      if (typeof c !== "function") throw Error("invalid validator function");
      var e = v2[u];
      if (!(n && e === void 0 || c(e, v2))) throw Error("param " + String(u) + " is invalid. Expected " + D2 + ", got " + e);
    }, "E");
    for (let [u, D2] of Object.entries(y2)) E(u, D2, false);
    for (let [u, D2] of Object.entries(t2)) E(u, D2, true);
    return v2;
  };
  g.isHash = function(v2) {
    return typeof v2 === "function" && Number.isSafeInteger(v2.outputLen);
  };
  g._validateObject = function(v2, y2, t2 = {}) {
    function E(u, D2, n) {
      var c = v2[u];
      if (!n || c !== void 0) {
        if (n = typeof c, n !== D2 || c === null) throw Error(`param "${u}" is invalid: expected ${D2}, got ${n}`);
      }
    }
    __name(E, "E");
    if (!v2 || typeof v2 !== "object") throw Error("expected valid options object");
    Object.entries(y2).forEach(([u, D2]) => E(u, D2, false));
    Object.entries(t2).forEach(([u, D2]) => E(u, D2, true));
  };
  g.memoized = function(v2) {
    var y2 = /* @__PURE__ */ new WeakMap();
    return (t2, ...E) => {
      var u = y2.get(t2);
      if (u !== void 0) return u;
      E = v2(t2, ...E);
      y2.set(t2, E);
      return E;
    };
  };
  var P = R3(8), S2 = R3(8);
  Object.defineProperty(g, "abytes", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.abytes;
  }, "get") });
  Object.defineProperty(g, "anumber", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.anumber;
  }, "get") });
  Object.defineProperty(
    g,
    "bytesToHex",
    { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return S2.bytesToHex;
    }, "get") }
  );
  Object.defineProperty(g, "bytesToUtf8", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.bytesToUtf8;
  }, "get") });
  Object.defineProperty(g, "concatBytes", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.concatBytes;
  }, "get") });
  Object.defineProperty(g, "hexToBytes", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.hexToBytes;
  }, "get") });
  Object.defineProperty(g, "isBytes", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.isBytes;
  }, "get") });
  Object.defineProperty(g, "randomBytes", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.randomBytes;
  }, "get") });
  Object.defineProperty(g, "utf8ToBytes", { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return S2.utf8ToBytes;
  }, "get") });
  var N2 = BigInt(0), J2 = BigInt(1);
  g.bitMask = (v2) => (J2 << BigInt(v2)) - J2;
  var U2 = { bigint: /* @__PURE__ */ __name((v2) => typeof v2 === "bigint", "bigint"), function: /* @__PURE__ */ __name((v2) => typeof v2 === "function", "function"), boolean: /* @__PURE__ */ __name((v2) => typeof v2 === "boolean", "boolean"), string: /* @__PURE__ */ __name((v2) => typeof v2 === "string", "string"), stringOrUint8Array: /* @__PURE__ */ __name((v2) => typeof v2 === "string" || (0, P.isBytes)(v2), "stringOrUint8Array"), isSafeInteger: /* @__PURE__ */ __name((v2) => Number.isSafeInteger(v2), "isSafeInteger"), array: /* @__PURE__ */ __name((v2) => Array.isArray(v2), "array"), field: /* @__PURE__ */ __name((v2, y2) => y2.Fp.isValid(v2), "field"), hash: /* @__PURE__ */ __name((v2) => typeof v2 === "function" && Number.isSafeInteger(v2.outputLen), "hash") };
  g.notImplemented = () => {
    throw Error("not implemented");
  };
};
shadow$provide[13] = function(R3, Y2, g) {
  function F(a, l) {
    a %= l;
    return a >= c ? a : l + a;
  }
  __name(F, "F");
  function H2(a, l) {
    if (a === c) throw Error("invert: expected non-zero number");
    if (l <= c) throw Error("invert: expected positive modulus, got " + l);
    a = F(a, l);
    for (var q = l, C2 = c, M2 = e; a !== c; ) {
      let w = q % a, A2 = C2 - q / a * M2;
      q = a;
      a = w;
      C2 = M2;
      M2 = A2;
    }
    if (q !== e) throw Error("invert: does not exist");
    return F(C2, l);
  }
  __name(H2, "H");
  function K2(a, l, q) {
    if (!a.eql(a.sqr(l), q)) throw Error("Cannot find square root");
  }
  __name(K2, "K");
  function G2(a, l) {
    var q = a.pow(l, (a.ORDER + e) / r2);
    K2(a, q, l);
    return q;
  }
  __name(G2, "G");
  function P(a, l) {
    var q = (a.ORDER - z) / b, C2 = a.mul(l, k2);
    C2 = a.pow(C2, q);
    q = a.mul(l, C2);
    C2 = a.mul(a.mul(q, k2), C2);
    q = a.mul(q, a.sub(C2, a.ONE));
    K2(a, q, l);
    return q;
  }
  __name(P, "P");
  function S2(a) {
    var l = E(a), q = N2(a), C2 = q(l, l.neg(l.ONE)), M2 = q(l, C2), w = q(l, l.neg(C2)), A2 = (a + p) / d;
    return (L, T2) => {
      var x3 = L.pow(T2, A2), I3 = L.mul(x3, C2), O = L.mul(x3, M2), B2 = L.mul(x3, w), V3 = L.eql(L.sqr(I3), T2), Q2 = L.eql(L.sqr(O), T2);
      x3 = L.cmov(x3, I3, V3);
      I3 = L.cmov(B2, O, Q2);
      O = L.eql(L.sqr(I3), T2);
      x3 = L.cmov(x3, I3, O);
      K2(L, x3, T2);
      return x3;
    };
  }
  __name(S2, "S");
  function N2(a) {
    if (a < h) throw Error("sqrt is not defined for small field");
    for (var l = a - e, q = 0; l % k2 === c; ) l /= k2, q++;
    var C2 = k2;
    for (a = E(a); y2(a, C2) === 1; ) if (C2++ > 1e3) throw Error("Cannot find square root: probably non-prime P");
    if (q === 1) return G2;
    var M2 = a.pow(C2, l), w = (l + e) / k2;
    return function(A2, L) {
      if (A2.is0(L)) return L;
      if (y2(A2, L) !== 1) throw Error("Cannot find square root");
      var T2 = q, x3 = A2.mul(A2.ONE, M2), I3 = A2.pow(L, l);
      for (L = A2.pow(L, w); !A2.eql(I3, A2.ONE); ) {
        if (A2.is0(I3)) return A2.ZERO;
        let B2 = 1;
        for (var O = A2.sqr(I3); !A2.eql(O, A2.ONE); ) if (B2++, O = A2.sqr(O), B2 === T2) throw Error("Cannot find square root");
        O = A2.pow(x3, e << BigInt(T2 - B2 - 1));
        T2 = B2;
        x3 = A2.sqr(O);
        I3 = A2.mul(I3, x3);
        L = A2.mul(L, O);
      }
      return L;
    };
  }
  __name(N2, "N");
  function J2(a) {
    return a % r2 === h ? G2 : a % b === z ? P : a % d === f ? S2(a) : N2(a);
  }
  __name(J2, "J");
  function U2(a, l, q) {
    if (q < c) throw Error("invalid exponent, negatives unsupported");
    if (q === c) return a.ONE;
    if (q === e) return l;
    for (var C2 = a.ONE; q > c; ) q & e && (C2 = a.mul(C2, l)), l = a.sqr(l), q >>= e;
    return C2;
  }
  __name(U2, "U");
  function v2(a, l, q = false) {
    var C2 = Array(l.length).fill(q ? a.ZERO : void 0);
    q = l.reduce((M2, w, A2) => {
      if (a.is0(w)) return M2;
      C2[A2] = M2;
      return a.mul(M2, w);
    }, a.ONE);
    q = a.inv(q);
    l.reduceRight((M2, w, A2) => {
      if (a.is0(w)) return M2;
      C2[A2] = a.mul(M2, C2[A2]);
      return a.mul(
        M2,
        w
      );
    }, q);
    return C2;
  }
  __name(v2, "v");
  function y2(a, l) {
    var q = a.pow(l, (a.ORDER - e) / k2);
    l = a.eql(q, a.ONE);
    var C2 = a.eql(q, a.ZERO);
    a = a.eql(q, a.neg(a.ONE));
    if (!l && !C2 && !a) throw Error("invalid Legendre symbol result");
    return l ? 1 : C2 ? 0 : -1;
  }
  __name(y2, "y");
  function t2(a, l) {
    l !== void 0 && (0, n.anumber)(l);
    a = l !== void 0 ? l : a.toString(2).length;
    return { nBitLength: a, nByteLength: Math.ceil(a / 8) };
  }
  __name(t2, "t");
  function E(a, l, q = false, C2 = {}) {
    if (a <= c) throw Error("invalid field: expected ORDER > 0, got " + a);
    var M2 = void 0, w = void 0, A2 = false, L = void 0;
    if (typeof l === "object" && l != null) {
      if (C2.sqrt || q) throw Error("cannot specify opts in two arguments");
      l.BITS && (M2 = l.BITS);
      l.sqrt && (w = l.sqrt);
      typeof l.isLE === "boolean" && (q = l.isLE);
      typeof l.modFromBytes === "boolean" && (A2 = l.modFromBytes);
      L = l.allowedLengths;
    } else typeof l === "number" && (M2 = l), C2.sqrt && (w = C2.sqrt);
    var { nBitLength: T2, nByteLength: x3 } = t2(a, M2);
    if (x3 > 2048) throw Error("invalid field: expected ORDER of <= 2048 bytes");
    var I3, O = Object.freeze({ ORDER: a, isLE: q, BITS: T2, BYTES: x3, MASK: (0, n.bitMask)(T2), ZERO: c, ONE: e, allowedLengths: L, create: /* @__PURE__ */ __name((B2) => F(B2, a), "create"), isValid: /* @__PURE__ */ __name((B2) => {
      if (typeof B2 !== "bigint") throw Error("invalid field element: expected bigint, got " + typeof B2);
      return c <= B2 && B2 < a;
    }, "isValid"), is0: /* @__PURE__ */ __name((B2) => B2 === c, "is0"), isValidNot0: /* @__PURE__ */ __name((B2) => !O.is0(B2) && O.isValid(B2), "isValidNot0"), isOdd: /* @__PURE__ */ __name((B2) => (B2 & e) === e, "isOdd"), neg: /* @__PURE__ */ __name((B2) => F(-B2, a), "neg"), eql: /* @__PURE__ */ __name((B2, V3) => B2 === V3, "eql"), sqr: /* @__PURE__ */ __name((B2) => F(B2 * B2, a), "sqr"), add: /* @__PURE__ */ __name((B2, V3) => F(B2 + V3, a), "add"), sub: /* @__PURE__ */ __name((B2, V3) => F(B2 - V3, a), "sub"), mul: /* @__PURE__ */ __name((B2, V3) => F(B2 * V3, a), "mul"), pow: /* @__PURE__ */ __name((B2, V3) => U2(O, B2, V3), "pow"), div: /* @__PURE__ */ __name((B2, V3) => F(B2 * H2(V3, a), a), "div"), sqrN: /* @__PURE__ */ __name((B2) => B2 * B2, "sqrN"), addN: /* @__PURE__ */ __name((B2, V3) => B2 + V3, "addN"), subN: /* @__PURE__ */ __name((B2, V3) => B2 - V3, "subN"), mulN: /* @__PURE__ */ __name((B2, V3) => B2 * V3, "mulN"), inv: /* @__PURE__ */ __name((B2) => H2(B2, a), "inv"), sqrt: w || ((B2) => {
      I3 ||= J2(a);
      return I3(O, B2);
    }), toBytes: /* @__PURE__ */ __name((B2) => q ? (0, n.numberToBytesLE)(B2, x3) : (0, n.numberToBytesBE)(
      B2,
      x3
    ), "toBytes"), fromBytes: /* @__PURE__ */ __name((B2, V3 = true) => {
      if (L) {
        if (!L.includes(B2.length) || B2.length > x3) throw Error("Field.fromBytes: expected " + L + " bytes, got " + B2.length);
        let Q2 = new Uint8Array(x3);
        Q2.set(B2, q ? 0 : Q2.length - B2.length);
        B2 = Q2;
      }
      if (B2.length !== x3) throw Error("Field.fromBytes: expected " + x3 + " bytes, got " + B2.length);
      B2 = q ? (0, n.bytesToNumberLE)(B2) : (0, n.bytesToNumberBE)(B2);
      A2 && (B2 = F(B2, a));
      if (!V3 && !O.isValid(B2)) throw Error("invalid field element: outside of range 0..ORDER");
      return B2;
    }, "fromBytes"), invertBatch: /* @__PURE__ */ __name((B2) => v2(O, B2), "invertBatch"), cmov: /* @__PURE__ */ __name((B2, V3, Q2) => Q2 ? V3 : B2, "cmov") });
    return Object.freeze(O);
  }
  __name(E, "E");
  function u(a) {
    if (typeof a !== "bigint") throw Error("field order must be bigint");
    return Math.ceil(a.toString(2).length / 8);
  }
  __name(u, "u");
  function D2(a) {
    a = u(a);
    return a + Math.ceil(a / 2);
  }
  __name(D2, "D");
  Object.defineProperty(g, "__esModule", { value: true });
  g.isNegativeLE = void 0;
  g.mod = F;
  g.pow = function(a, l, q) {
    return U2(E(q), a, l);
  };
  g.pow2 = function(a, l, q) {
    for (; l-- > c; ) a *= a, a %= q;
    return a;
  };
  g.invert = H2;
  g.tonelliShanks = N2;
  g.FpSqrt = J2;
  g.validateField = function(a) {
    var l = m2.reduce((q, C2) => {
      q[C2] = "function";
      return q;
    }, {
      ORDER: "bigint",
      MASK: "bigint",
      BYTES: "number",
      BITS: "number"
    });
    (0, n._validateObject)(a, l);
    return a;
  };
  g.FpPow = U2;
  g.FpInvertBatch = v2;
  g.FpDiv = function(a, l, q) {
    return a.mul(l, typeof q === "bigint" ? H2(q, a.ORDER) : a.inv(q));
  };
  g.FpLegendre = y2;
  g.FpIsSquare = function(a, l) {
    return y2(a, l) === 1;
  };
  g.nLength = t2;
  g.Field = E;
  g.FpSqrtOdd = function(a, l) {
    if (!a.isOdd) throw Error("Field doesn't have isOdd");
    l = a.sqrt(l);
    return a.isOdd(l) ? l : a.neg(l);
  };
  g.FpSqrtEven = function(a, l) {
    if (!a.isOdd) throw Error("Field doesn't have isOdd");
    l = a.sqrt(l);
    return a.isOdd(l) ? a.neg(l) : l;
  };
  g.hashToPrivateScalar = function(a, l, q = false) {
    a = (0, n.ensureBytes)("privateHash", a);
    var C2 = a.length, M2 = t2(l).nByteLength + 8;
    if (M2 < 24 || C2 < M2 || C2 > 1024) throw Error("hashToPrivateScalar: expected " + M2 + "-1024 bytes of input, got " + C2);
    a = q ? (0, n.bytesToNumberLE)(a) : (0, n.bytesToNumberBE)(a);
    return F(a, l - e) + e;
  };
  g.getFieldBytesLength = u;
  g.getMinHashLength = D2;
  g.mapHashToField = function(a, l, q = false) {
    var C2 = a.length, M2 = u(l), w = D2(l);
    if (C2 < 16 || C2 < w || C2 > 1024) throw Error("expected " + w + "-1024 bytes of input, got " + C2);
    a = q ? (0, n.bytesToNumberLE)(a) : (0, n.bytesToNumberBE)(a);
    l = F(a, l - e) + e;
    return q ? (0, n.numberToBytesLE)(l, M2) : (0, n.numberToBytesBE)(l, M2);
  };
  var n = R3(12), c = BigInt(0), e = BigInt(1), k2 = BigInt(2), h = BigInt(3), r2 = BigInt(4), z = BigInt(5), p = BigInt(7), b = BigInt(8), f = BigInt(9), d = BigInt(16);
  g.isNegativeLE = (a, l) => (F(a, l) & e) === e;
  var m2 = "create isValid is0 neg inv sqrt sqr eql add sub mul pow div addN subN mulN sqrN".split(" ");
};
shadow$provide[14] = function(R3, Y2, g) {
  function F(n, c) {
    var e = c.negate();
    return n ? e : c;
  }
  __name(F, "F");
  function H2(n, c) {
    if (!Number.isSafeInteger(n) || n <= 0 || n > c) throw Error("invalid window size, expected [1.." + c + "], got W=" + n);
  }
  __name(H2, "H");
  function K2(n, c) {
    H2(n, c);
    c = Math.ceil(c / n) + 1;
    var e = 2 ** (n - 1), k2 = 2 ** n, h = (0, U2.bitMask)(n);
    return { windows: c, windowSize: e, mask: h, maxNumber: k2, shiftBy: BigInt(n) };
  }
  __name(K2, "K");
  function G2(n, c, e) {
    var { windowSize: k2, mask: h, maxNumber: r2, shiftBy: z } = e;
    e = Number(n & h);
    n >>= z;
    e > k2 && (e -= r2, n += t2);
    var p = c * k2;
    return { nextN: n, offset: p + Math.abs(e) - 1, isZero: e === 0, isNeg: e < 0, isNegF: c % 2 !== 0, offsetF: p };
  }
  __name(G2, "G");
  function P(n, c) {
    if (!Array.isArray(n)) throw Error("array expected");
    n.forEach((e, k2) => {
      if (!(e instanceof c)) throw Error("invalid point at index " + k2);
    });
  }
  __name(P, "P");
  function S2(n, c) {
    if (!Array.isArray(n)) throw Error("array of scalars expected");
    n.forEach((e, k2) => {
      if (!c.isValid(e)) throw Error("invalid scalar at index " + k2);
    });
  }
  __name(S2, "S");
  function N2(n) {
    if (n !== y2) throw Error("invalid wNAF");
  }
  __name(N2, "N");
  function J2(n, c, e) {
    if (c) {
      if (c.ORDER !== n) throw Error("Field.ORDER must match order: Fp == p, Fn == n");
      (0, v2.validateField)(c);
      return c;
    }
    return (0, v2.Field)(n, { isLE: e });
  }
  __name(J2, "J");
  Object.defineProperty(g, "__esModule", { value: true });
  g.wNAF = void 0;
  g.negateCt = F;
  g.normalizeZ = function(n, c) {
    var e = (0, v2.FpInvertBatch)(n.Fp, c.map((k2) => k2.Z));
    return c.map((k2, h) => n.fromAffine(k2.toAffine(e[h])));
  };
  g.mulEndoUnsafe = function(n, c, e, k2) {
    var h = n.ZERO;
    for (n = n.ZERO; e > y2 || k2 > y2; ) e & t2 && (h = h.add(c)), k2 & t2 && (n = n.add(c)), c = c.double(), e >>= t2, k2 >>= t2;
    return { p1: h, p2: n };
  };
  g.pippenger = function(n, c, e, k2) {
    P(e, n);
    S2(k2, c);
    var h = e.length, r2 = k2.length;
    if (h !== r2) throw Error("arrays of points and scalars must have equal length");
    n = n.ZERO;
    var z = (0, U2.bitLen)(BigInt(h));
    h = 1;
    z > 12 ? h = z - 3 : z > 4 ? h = z - 2 : z > 0 && (h = 2);
    z = (0, U2.bitMask)(h);
    var p = Array(Number(z) + 1).fill(n), b = Math.floor((c.BITS - 1) / h) * h;
    for (c = n; b >= 0; b -= h) {
      p.fill(n);
      for (var f = 0; f < r2; f++) {
        let d = Number(k2[f] >> BigInt(b) & z);
        p[d] = p[d].add(e[f]);
      }
      f = n;
      for (let d = p.length - 1, m2 = n; d > 0; d--) m2 = m2.add(p[d]), f = f.add(m2);
      c = c.add(f);
      if (b !== 0) for (f = 0; f < h; f++) c = c.double();
    }
    return c;
  };
  g.precomputeMSMUnsafe = function(n, c, e, k2) {
    H2(k2, c.BITS);
    P(e, n);
    var h = n.ZERO, r2 = 2 ** k2 - 1, z = Math.ceil(c.BITS / k2), p = (0, U2.bitMask)(k2), b = e.map((f) => {
      var d = [];
      for (let m2 = 0, a = f; m2 < r2; m2++) d.push(a), a = a.add(f);
      return d;
    });
    return (f) => {
      S2(f, c);
      if (f.length > e.length) throw Error("array of scalars must be smaller than array of points");
      var d = h;
      for (let a = 0; a < z; a++) {
        if (d !== h) for (var m2 = 0; m2 < k2; m2++) d = d.double();
        m2 = BigInt(z * k2 - (a + 1) * k2);
        for (let l = 0; l < f.length; l++) {
          let q = Number(f[l] >> m2 & p);
          q && (d = d.add(b[l][q - 1]));
        }
      }
      return d;
    };
  };
  g.validateBasic = function(n) {
    (0, v2.validateField)(n.Fp);
    (0, U2.validateObject)(n, { n: "bigint", h: "bigint", Gx: "field", Gy: "field" }, {
      nBitLength: "isSafeInteger",
      nByteLength: "isSafeInteger"
    });
    return Object.freeze({ ...(0, v2.nLength)(n.n, n.nBitLength), ...n, p: n.Fp.ORDER });
  };
  g._createCurveFields = function(n, c, e = {}, k2) {
    k2 === void 0 && (k2 = n === "edwards");
    if (!c || typeof c !== "object") throw Error(`expected valid ${n} CURVE object`);
    for (var h of ["p", "n", "h"]) {
      let r2 = c[h];
      if (!(typeof r2 === "bigint" && r2 > y2)) throw Error(`CURVE.${h} must be positive bigint`);
    }
    h = J2(c.p, e.Fp, k2);
    e = J2(c.n, e.Fn, k2);
    n = ["Gx", "Gy", "a", n === "weierstrass" ? "b" : "d"];
    for (let r2 of n) if (!h.isValid(c[r2])) throw Error(`CURVE.${r2} must be valid field element of CURVE.Fp`);
    c = Object.freeze(Object.assign({}, c));
    return { CURVE: c, Fp: h, Fn: e };
  };
  var U2 = R3(12), v2 = R3(13), y2 = BigInt(0), t2 = BigInt(1), E = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap();
  class D2 {
    static {
      __name(this, "D");
    }
    constructor(n, c) {
      this.BASE = n.BASE;
      this.ZERO = n.ZERO;
      this.Fn = n.Fn;
      this.bits = c;
    }
    _unsafeLadder(n, c, e = this.ZERO) {
      for (; c > y2; ) c & t2 && (e = e.add(n)), n = n.double(), c >>= t2;
      return e;
    }
    precomputeWindow(n, c) {
      var { windows: e, windowSize: k2 } = K2(c, this.bits);
      c = [];
      for (let r2 = 0; r2 < e; r2++) {
        var h = n;
        c.push(h);
        for (let z = 1; z < k2; z++) h = h.add(n), c.push(h);
        n = h.double();
      }
      return c;
    }
    wNAF(n, c, e) {
      if (!this.Fn.isValid(e)) throw Error("invalid scalar");
      var k2 = this.ZERO, h = this.BASE;
      n = K2(n, this.bits);
      for (let r2 = 0; r2 < n.windows; r2++) {
        let { nextN: z, offset: p, isZero: b, isNeg: f, isNegF: d, offsetF: m2 } = G2(e, r2, n);
        e = z;
        b ? h = h.add(F(d, c[m2])) : k2 = k2.add(F(f, c[p]));
      }
      N2(e);
      return { p: k2, f: h };
    }
    wNAFUnsafe(n, c, e, k2 = this.ZERO) {
      n = K2(n, this.bits);
      for (let h = 0; h < n.windows && e !== y2; h++) {
        let { nextN: r2, offset: z, isZero: p, isNeg: b } = G2(e, h, n);
        e = r2;
        if (!p) {
          let f = c[z];
          k2 = k2.add(b ? f.negate() : f);
        }
      }
      N2(e);
      return k2;
    }
    getPrecomputes(n, c, e) {
      var k2 = E.get(c);
      k2 || (k2 = this.precomputeWindow(c, n), n !== 1 && (typeof e === "function" && (k2 = e(k2)), E.set(c, k2)));
      return k2;
    }
    cached(n, c, e) {
      var k2 = u.get(n) || 1;
      return this.wNAF(k2, this.getPrecomputes(k2, n, e), c);
    }
    unsafe(n, c, e, k2) {
      var h = u.get(n) || 1;
      return h === 1 ? this._unsafeLadder(n, c, k2) : this.wNAFUnsafe(h, this.getPrecomputes(h, n, e), c, k2);
    }
    createCache(n, c) {
      H2(c, this.bits);
      u.set(n, c);
      E.delete(n);
    }
    hasCache(n) {
      return (u.get(n) || 1) !== 1;
    }
  }
  g.wNAF = D2;
};
shadow$provide[15] = function(R3, Y2, g) {
  function F(t2, E, u, D2) {
    u = t2.sqr(u);
    var n = t2.sqr(D2);
    D2 = t2.add(t2.mul(E.a, u), n);
    E = t2.add(t2.ONE, t2.mul(E.d, t2.mul(u, n)));
    return t2.eql(D2, E);
  }
  __name(F, "F");
  function H2(t2, E = {}) {
    function u(d, m2, a = false) {
      (0, G2.aInRange)("coordinate " + d, m2, a ? J2 : N2, h);
      return m2;
    }
    __name(u, "u");
    function D2(d) {
      if (!(d instanceof b)) throw Error("ExtendedPoint expected");
    }
    __name(D2, "D");
    t2 = (0, P._createCurveFields)("edwards", t2, E, E.FpFnLE);
    var { Fp: n, Fn: c } = t2, e = t2.CURVE, { h: k2 } = e;
    (0, G2._validateObject)(E, {}, { uvRatio: "function" });
    var h = U2 << BigInt(c.BYTES * 8) - J2, r2 = E.uvRatio || ((d, m2) => {
      try {
        return { isValid: true, value: n.sqrt(n.div(d, m2)) };
      } catch (a) {
        return { isValid: false, value: N2 };
      }
    });
    if (!F(n, e, e.Gx, e.Gy)) throw Error("bad curve params: generator point");
    var z = (0, G2.memoized)((d, m2) => {
      var { X: a, Y: l, Z: q } = d;
      d = d.is0();
      m2 == null && (m2 = d ? v2 : n.inv(q));
      var C2 = n.create(a * m2), M2 = n.create(l * m2);
      m2 = n.mul(q, m2);
      if (d) return { x: N2, y: J2 };
      if (m2 !== J2) throw Error("invZ was invalid");
      return { x: C2, y: M2 };
    }), p = (0, G2.memoized)((d) => {
      var { a: m2, d: a } = e;
      if (d.is0()) throw Error("bad point: ZERO");
      var { X: l, Y: q, Z: C2, T: M2 } = d, w = n.create(l * l), A2 = n.create(q * q), L = n.create(C2 * C2);
      d = n.create(L * L);
      var T2 = n.create(w * m2);
      L *= n.create(T2 + A2);
      L = n.create(L);
      w = a * n.create(w * A2);
      w = n.create(w);
      d = n.create(d + w);
      if (L !== d) throw Error("bad point: equation left != right (1)");
      d = n.create(l * q);
      w = n.create(C2 * M2);
      if (d !== w) throw Error("bad point: equation left != right (2)");
      return true;
    });
    class b {
      static {
        __name(this, "b");
      }
      constructor(d, m2, a, l) {
        this.X = u("x", d);
        this.Y = u("y", m2);
        this.Z = u("z", a, true);
        this.T = u("t", l);
        Object.freeze(this);
      }
      static CURVE() {
        return e;
      }
      static fromAffine(d) {
        if (d instanceof b) throw Error("extended point not allowed");
        var { x: m2, y: a } = d || {};
        u("x", m2);
        u("y", a);
        return new b(m2, a, J2, n.create(m2 * a));
      }
      static fromBytes(d, m2 = false) {
        var a = n.BYTES, { a: l, d: q } = e;
        d = (0, G2.copyBytes)((0, G2._abytes2)(d, a, "point"));
        (0, G2._abool2)(m2, "zip215");
        var C2 = (0, G2.copyBytes)(d);
        d = d[a - 1];
        C2[a - 1] = d & -129;
        a = (0, G2.bytesToNumberLE)(C2);
        (0, G2.aInRange)("point.y", a, N2, m2 ? h : n.ORDER);
        var M2 = n.create(a * a);
        C2 = n.create(M2 - J2);
        M2 = n.create(q * M2 - l);
        var { isValid: w, value: A2 } = r2(C2, M2);
        if (!w) throw Error("bad point: invalid y coordinate");
        C2 = (A2 & J2) === J2;
        d = (d & 128) !== 0;
        if (!m2 && A2 === N2 && d) throw Error("bad point: x=0 and x_0=1");
        d !== C2 && (A2 = n.create(-A2));
        return b.fromAffine({ x: A2, y: a });
      }
      static fromHex(d, m2 = false) {
        return b.fromBytes((0, G2.ensureBytes)("point", d), m2);
      }
      get x() {
        return this.toAffine().x;
      }
      get y() {
        return this.toAffine().y;
      }
      precompute(d = 8, m2 = true) {
        f.createCache(this, d);
        m2 || this.multiply(U2);
        return this;
      }
      assertValidity() {
        p(this);
      }
      equals(d) {
        D2(d);
        var { X: m2, Y: a, Z: l } = this, { X: q, Y: C2, Z: M2 } = d;
        d = n.create(m2 * M2);
        var w = n.create(q * l), A2 = n.create(a * M2), L = n.create(C2 * l);
        return d === w && A2 === L;
      }
      is0() {
        return this.equals(b.ZERO);
      }
      negate() {
        return new b(
          n.create(-this.X),
          this.Y,
          this.Z,
          n.create(-this.T)
        );
      }
      double() {
        var { a: d } = e, { X: m2, Y: a, Z: l } = this, q = n.create(m2 * m2), C2 = n.create(a * a);
        var M2 = U2 * n.create(l * l);
        M2 = n.create(M2);
        d = n.create(d * q);
        var w = m2 + a;
        q = n.create(w * w) - q - C2;
        w = n.create(q);
        q = d + C2;
        M2 = q - M2;
        var A2 = d - C2;
        C2 = n.create(w * M2);
        d = n.create(q * A2);
        w = n.create(w * A2);
        q = n.create(M2 * q);
        return new b(C2, d, q, w);
      }
      add(d) {
        D2(d);
        var { a: m2, d: a } = e, { X: l, Y: q, Z: C2, T: M2 } = this, { X: w, Y: A2, Z: L, T: T2 } = d, x3 = n.create(l * w), I3 = n.create(q * A2), O = n.create(M2 * a * T2), B2 = n.create(C2 * L), V3 = n.create((l + q) * (w + A2) - x3 - I3);
        d = B2 - O;
        O = B2 + O;
        B2 = n.create(I3 - m2 * x3);
        x3 = n.create(V3 * d);
        I3 = n.create(O * B2);
        V3 = n.create(V3 * B2);
        d = n.create(d * O);
        return new b(x3, I3, d, V3);
      }
      subtract(d) {
        return this.add(d.negate());
      }
      multiply(d) {
        if (!c.isValidNot0(d)) throw Error("invalid scalar: expected 1 <= sc < curve.n");
        var { p: m2, f: a } = f.cached(this, d, (l) => (0, P.normalizeZ)(b, l));
        return (0, P.normalizeZ)(b, [m2, a])[0];
      }
      multiplyUnsafe(d, m2 = b.ZERO) {
        if (!c.isValid(d)) throw Error("invalid scalar: expected 0 <= sc < curve.n");
        return d === N2 ? b.ZERO : this.is0() || d === J2 ? this : f.unsafe(this, d, (a) => (0, P.normalizeZ)(
          b,
          a
        ), m2);
      }
      isSmallOrder() {
        return this.multiplyUnsafe(k2).is0();
      }
      isTorsionFree() {
        return f.unsafe(this, e.n).is0();
      }
      toAffine(d) {
        return z(this, d);
      }
      clearCofactor() {
        return k2 === J2 ? this : this.multiplyUnsafe(k2);
      }
      toBytes() {
        var { x: d, y: m2 } = this.toAffine(), a = n.toBytes(m2);
        a[a.length - 1] |= d & J2 ? 128 : 0;
        return a;
      }
      toHex() {
        return (0, G2.bytesToHex)(this.toBytes());
      }
      toString() {
        return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
      }
      get ex() {
        return this.X;
      }
      get ey() {
        return this.Y;
      }
      get ez() {
        return this.Z;
      }
      get et() {
        return this.T;
      }
      static normalizeZ(d) {
        return (0, P.normalizeZ)(
          b,
          d
        );
      }
      static msm(d, m2) {
        return (0, P.pippenger)(b, c, d, m2);
      }
      _setWindowSize(d) {
        this.precompute(d);
      }
      toRawBytes() {
        return this.toBytes();
      }
    }
    b.BASE = new b(e.Gx, e.Gy, J2, n.create(e.Gx * e.Gy));
    b.ZERO = new b(N2, J2, J2, N2);
    b.Fp = n;
    b.Fn = c;
    var f = new P.wNAF(b, c.BITS);
    b.BASE.precompute(8);
    return b;
  }
  __name(H2, "H");
  function K2(t2, E, u = {}) {
    function D2(l) {
      var q = m2.secretKey;
      l = (0, G2.ensureBytes)("private key", l, q);
      var C2 = (0, G2.ensureBytes)("hashed private key", E(l), 2 * q);
      l = b(C2.slice(0, q));
      q = C2.slice(q, 2 * q);
      C2 = z.create((0, G2.bytesToNumberLE)(l));
      var {
        head: M2,
        prefix: w,
        scalar: A2
      } = { head: l, prefix: q, scalar: C2 };
      q = h.multiply(A2);
      l = q.toBytes();
      return { head: M2, prefix: w, scalar: A2, point: q, pointBytes: l };
    }
    __name(D2, "D");
    function n(l) {
      return D2(l).pointBytes;
    }
    __name(n, "n");
    function c(l = Uint8Array.of(), ...q) {
      q = (0, G2.concatBytes)(...q);
      l = E(f(q, (0, G2.ensureBytes)("context", l), !!k2));
      return z.create((0, G2.bytesToNumberLE)(l));
    }
    __name(c, "c");
    function e(l = p(m2.seed)) {
      return (0, G2._abytes2)(l, m2.seed, "seed");
    }
    __name(e, "e");
    if (typeof E !== "function") throw Error('"hash" function param is required');
    (0, G2._validateObject)(u, {}, {
      adjustScalarBytes: "function",
      randomBytes: "function",
      domain: "function",
      prehash: "function",
      mapToCurve: "function"
    });
    var { prehash: k2 } = u, { BASE: h, Fp: r2, Fn: z } = t2, p = u.randomBytes || G2.randomBytes, b = u.adjustScalarBytes || ((l) => l), f = u.domain || ((l, q, C2) => {
      (0, G2._abool2)(C2, "phflag");
      if (q.length || C2) throw Error("Contexts/pre-hash are not supported");
      return l;
    }), d = { zip215: true };
    u = r2.BYTES;
    var m2 = { secretKey: u, publicKey: u, signature: 2 * u, seed: u }, a = { getExtendedPublicKey: D2, randomSecretKey: e, isValidSecretKey: /* @__PURE__ */ __name(function(l) {
      return (0, G2.isBytes)(l) && l.length === z.BYTES;
    }, "isValidSecretKey"), isValidPublicKey: /* @__PURE__ */ __name(function(l, q) {
      try {
        return !!t2.fromBytes(l, q);
      } catch (C2) {
        return false;
      }
    }, "isValidPublicKey"), toMontgomery(l) {
      ({ y: l } = t2.fromBytes(l));
      var q = m2.publicKey, C2 = q === 32;
      if (!C2 && q !== 57) throw Error("only defined for 25519 and 448");
      l = C2 ? r2.div(J2 + l, J2 - l) : r2.div(l - J2, l + J2);
      return r2.toBytes(l);
    }, toMontgomerySecret(l) {
      var q = m2.secretKey;
      (0, G2._abytes2)(l, q);
      l = E(l.subarray(0, q));
      return b(l).subarray(0, q);
    }, randomPrivateKey: e, precompute(l = 8, q = t2.BASE) {
      return q.precompute(l, false);
    } };
    return Object.freeze({
      keygen: /* @__PURE__ */ __name(function(l) {
        l = a.randomSecretKey(l);
        return { secretKey: l, publicKey: n(l) };
      }, "keygen"),
      getPublicKey: n,
      sign: /* @__PURE__ */ __name(function(l, q, C2 = {}) {
        l = (0, G2.ensureBytes)("message", l);
        k2 && (l = k2(l));
        var { prefix: M2, scalar: w, pointBytes: A2 } = D2(q), L = c(C2.context, M2, l);
        q = h.multiply(L).toBytes();
        l = c(C2.context, q, A2, l);
        l = z.create(L + l * w);
        if (!z.isValid(l)) throw Error("sign failed: invalid s");
        q = (0, G2.concatBytes)(q, z.toBytes(l));
        return (0, G2._abytes2)(q, m2.signature, "result");
      }, "sign"),
      verify: /* @__PURE__ */ __name(function(l, q, C2, M2 = d) {
        var { context: w, zip215: A2 } = M2, L = m2.signature;
        l = (0, G2.ensureBytes)("signature", l, L);
        q = (0, G2.ensureBytes)("message", q);
        C2 = (0, G2.ensureBytes)(
          "publicKey",
          C2,
          m2.publicKey
        );
        A2 !== void 0 && (0, G2._abool2)(A2, "zip215");
        k2 && (q = k2(q));
        var T2 = L / 2;
        M2 = l.subarray(0, T2);
        l = (0, G2.bytesToNumberLE)(l.subarray(T2, L));
        try {
          var x3 = t2.fromBytes(C2, A2);
          var I3 = t2.fromBytes(M2, A2);
          var O = h.multiplyUnsafe(l);
        } catch (B2) {
          return false;
        }
        if (!A2 && x3.isSmallOrder()) return false;
        q = c(w, I3.toBytes(), x3.toBytes(), q);
        return I3.add(x3.multiplyUnsafe(q)).subtract(O).clearCofactor().is0();
      }, "verify"),
      utils: a,
      Point: t2,
      lengths: m2
    });
  }
  __name(K2, "K");
  Object.defineProperty(g, "__esModule", { value: true });
  g.PrimeEdwardsPoint = void 0;
  g.edwards = H2;
  g.eddsa = K2;
  g.twistedEdwards = function(t2) {
    var E = { a: t2.a, d: t2.d, p: t2.Fp.ORDER, n: t2.n, h: t2.h, Gx: t2.Gx, Gy: t2.Gy }, u = t2.Fp, D2 = (0, S2.Field)(E.n, t2.nBitLength, true), { CURVE: n, curveOpts: c, hash: e, eddsaOpts: k2 } = { CURVE: E, curveOpts: { Fp: u, Fn: D2, uvRatio: t2.uvRatio }, hash: t2.hash, eddsaOpts: { randomBytes: t2.randomBytes, adjustScalarBytes: t2.adjustScalarBytes, domain: t2.domain, prehash: t2.prehash, mapToCurve: t2.mapToCurve } };
    E = H2(n, c);
    E = K2(E, e, k2);
    u = E.Point;
    return Object.assign({}, E, { ExtendedPoint: u, CURVE: t2, nBitLength: u.Fn.BITS, nByteLength: u.Fn.BYTES });
  };
  var G2 = R3(12), P = R3(14), S2 = R3(13), N2 = BigInt(0), J2 = BigInt(1), U2 = BigInt(2), v2 = BigInt(8);
  class y2 {
    static {
      __name(this, "y");
    }
    constructor(t2) {
      this.ep = t2;
    }
    static fromBytes(t2) {
      (0, G2.notImplemented)();
    }
    static fromHex(t2) {
      (0, G2.notImplemented)();
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    clearCofactor() {
      return this;
    }
    assertValidity() {
      this.ep.assertValidity();
    }
    toAffine(t2) {
      return this.ep.toAffine(t2);
    }
    toHex() {
      return (0, G2.bytesToHex)(this.toBytes());
    }
    toString() {
      return this.toHex();
    }
    isTorsionFree() {
      return true;
    }
    isSmallOrder() {
      return false;
    }
    add(t2) {
      this.assertSame(t2);
      return this.init(this.ep.add(t2.ep));
    }
    subtract(t2) {
      this.assertSame(t2);
      return this.init(this.ep.subtract(t2.ep));
    }
    multiply(t2) {
      return this.init(this.ep.multiply(t2));
    }
    multiplyUnsafe(t2) {
      return this.init(this.ep.multiplyUnsafe(t2));
    }
    double() {
      return this.init(this.ep.double());
    }
    negate() {
      return this.init(this.ep.negate());
    }
    precompute(t2, E) {
      return this.init(this.ep.precompute(t2, E));
    }
    toRawBytes() {
      return this.toBytes();
    }
  }
  g.PrimeEdwardsPoint = y2;
};
shadow$provide[16] = function(R3, Y2, g) {
  function F(v2, y2) {
    H2(v2);
    H2(y2);
    if (v2 < 0 || v2 >= 1 << 8 * y2) throw Error("invalid I2OSP input: " + v2);
    var t2 = Array.from({ length: y2 }).fill(0);
    for (--y2; y2 >= 0; y2--) t2[y2] = v2 & 255, v2 >>>= 8;
    return new Uint8Array(t2);
  }
  __name(F, "F");
  function H2(v2) {
    if (!Number.isSafeInteger(v2)) throw Error("number expected");
  }
  __name(H2, "H");
  function K2(v2) {
    if (!(0, N2.isBytes)(v2) && typeof v2 !== "string") throw Error("DST must be Uint8Array or string");
    return typeof v2 === "string" ? (0, N2.utf8ToBytes)(v2) : v2;
  }
  __name(K2, "K");
  function G2(v2, y2, t2, E) {
    (0, N2.abytes)(v2);
    H2(t2);
    y2 = K2(y2);
    y2.length > 255 && (y2 = E((0, N2.concatBytes)((0, N2.utf8ToBytes)("H2C-OVERSIZE-DST-"), y2)));
    var { outputLen: u, blockLen: D2 } = E, n = Math.ceil(t2 / u);
    if (t2 > 65535 || n > 255) throw Error("expand_message_xmd: invalid lenInBytes");
    y2 = (0, N2.concatBytes)(y2, F(y2.length, 1));
    var c = F(0, D2), e = F(t2, 2), k2 = Array(n);
    v2 = E((0, N2.concatBytes)(c, v2, e, F(0, 1), y2));
    k2[0] = E((0, N2.concatBytes)(v2, F(1, 1), y2));
    for (c = 1; c <= n; c++) {
      e = v2;
      var h = k2[c - 1];
      let r2 = new Uint8Array(e.length);
      for (let z = 0; z < e.length; z++) r2[z] = e[z] ^ h[z];
      e = [r2, F(c + 1, 1), y2];
      k2[c] = E((0, N2.concatBytes)(...e));
    }
    return (0, N2.concatBytes)(...k2).slice(
      0,
      t2
    );
  }
  __name(G2, "G");
  function P(v2, y2, t2, E, u) {
    (0, N2.abytes)(v2);
    H2(t2);
    y2 = K2(y2);
    y2.length > 255 && (y2 = u.create({ dkLen: Math.ceil(2 * E / 8) }).update((0, N2.utf8ToBytes)("H2C-OVERSIZE-DST-")).update(y2).digest());
    if (t2 > 65535 || y2.length > 255) throw Error("expand_message_xof: invalid lenInBytes");
    return u.create({ dkLen: t2 }).update(v2).update(F(t2, 2)).update(y2).update(F(y2.length, 1)).digest();
  }
  __name(P, "P");
  function S2(v2, y2, t2) {
    (0, N2._validateObject)(t2, { p: "bigint", m: "number", k: "number", hash: "function" });
    var { p: E, k: u, m: D2, hash: n, expand: c, DST: e } = t2;
    if (!(0, N2.isHash)(t2.hash)) throw Error("expected valid hash");
    (0, N2.abytes)(v2);
    H2(y2);
    t2 = Math.ceil((E.toString(2).length + u) / 8);
    var k2 = y2 * D2 * t2;
    if (c === "xmd") v2 = G2(v2, e, k2, n);
    else if (c === "xof") v2 = P(v2, e, k2, u, n);
    else if (c !== "_internal_pass") throw Error('expand must be "xmd" or "xof"');
    k2 = Array(y2);
    for (let r2 = 0; r2 < y2; r2++) {
      let z = Array(D2);
      for (let p = 0; p < D2; p++) {
        var h = t2 * (p + r2 * D2);
        h = v2.subarray(h, h + t2);
        z[p] = (0, J2.mod)(U2(h), E);
      }
      k2[r2] = z;
    }
    return k2;
  }
  __name(S2, "S");
  Object.defineProperty(g, "__esModule", { value: true });
  g._DST_scalar = void 0;
  g.expand_message_xmd = G2;
  g.expand_message_xof = P;
  g.hash_to_field = S2;
  g.isogenyMap = function(v2, y2) {
    var t2 = y2.map((E) => Array.from(E).reverse());
    return (E, u) => {
      var [D2, n, c, e] = t2.map((r2) => r2.reduce((z, p) => v2.add(v2.mul(z, E), p))), [k2, h] = (0, J2.FpInvertBatch)(v2, [n, e], true);
      E = v2.mul(D2, k2);
      u = v2.mul(u, v2.mul(c, h));
      return { x: E, y: u };
    };
  };
  g.createHasher = function(v2, y2, t2) {
    function E(u) {
      u = u.clearCofactor();
      if (u.equals(v2.ZERO)) return v2.ZERO;
      u.assertValidity();
      return u;
    }
    __name(E, "E");
    if (typeof y2 !== "function") throw Error("mapToCurve() must be defined");
    return { defaults: t2, hashToCurve(u, D2) {
      D2 = Object.assign({}, t2, D2);
      D2 = S2(u, 2, D2);
      u = v2.fromAffine(y2(D2[0]));
      D2 = v2.fromAffine(y2(D2[1]));
      return E(u.add(D2));
    }, encodeToCurve(u, D2) {
      D2 = Object.assign({}, t2, t2.encodeDST ? { DST: t2.encodeDST } : {}, D2);
      u = S2(u, 1, D2);
      u = v2.fromAffine(y2(u[0]));
      return E(u);
    }, mapToCurve(u) {
      if (!Array.isArray(u)) throw Error("expected array of bigints");
      for (let D2 of u) if (typeof D2 !== "bigint") throw Error("expected array of bigints");
      return E(v2.fromAffine(y2(u)));
    }, hashToScalar(u, D2) {
      D2 = Object.assign({}, t2, { p: v2.Fn.ORDER, m: 1, DST: g._DST_scalar }, D2);
      return S2(u, 1, D2)[0][0];
    } };
  };
  var N2 = R3(12), J2 = R3(13), U2 = N2.bytesToNumberBE;
  g._DST_scalar = (0, N2.utf8ToBytes)("HashToScalar-");
};
shadow$provide[17] = function(R3, Y2, g) {
  function F(N2) {
    (0, H2._validateObject)(N2, { adjustScalarBytes: "function", powPminus2: "function" });
    return Object.freeze({ ...N2 });
  }
  __name(F, "F");
  Object.defineProperty(g, "__esModule", { value: true });
  g.montgomery = function(N2) {
    function J2(d, m2) {
      m2 = (0, H2.ensureBytes)("u coordinate", m2, k2);
      n && (m2[31] &= 127);
      m2 = (0, H2.bytesToNumberLE)(m2);
      m2 = (0, K2.mod)(m2, y2);
      d = (0, H2.bytesToNumberLE)(E((0, H2.ensureBytes)("scalar", d, k2)));
      (0, H2.aInRange)("u", m2, G2, y2);
      (0, H2.aInRange)("scalar", d, r2, z);
      var a = P, l = G2, q = m2, C2 = P, M2 = G2;
      for (let L = BigInt(e - 1); L >= G2; L--) {
        var w = d >> L & P;
        M2 ^= w;
        ({ x_2: a, x_3: q } = v2(M2, a, q));
        ({ x_2: l, x_3: C2 } = v2(M2, l, C2));
        M2 = w;
        var A2 = a + l;
        w = (0, K2.mod)(A2 * A2, y2);
        let T2 = a - l;
        a = (0, K2.mod)(T2 * T2, y2);
        l = w - a;
        let x3 = q + C2;
        q = (0, K2.mod)((q - C2) * A2, y2);
        A2 = (0, K2.mod)(x3 * T2, y2);
        C2 = q + A2;
        A2 = q - A2;
        q = (0, K2.mod)(C2 * C2, y2);
        C2 = m2 * (0, K2.mod)(A2 * A2, y2);
        C2 = (0, K2.mod)(C2, y2);
        a = (0, K2.mod)(w * a, y2);
        w = l * (w + (0, K2.mod)(h * l, y2));
        l = (0, K2.mod)(w, y2);
      }
      ({ x_2: a, x_3: q } = v2(M2, a, q));
      ({ x_2: l, x_3: C2 } = v2(M2, l, C2));
      m2 = u(l);
      m2 = (0, K2.mod)(a * m2, y2);
      if (m2 === G2) throw Error("invalid private or public key received");
      return (0, H2.numberToBytesLE)((0, K2.mod)(
        m2,
        y2
      ), k2);
    }
    __name(J2, "J");
    function U2(d) {
      return J2(d, p);
    }
    __name(U2, "U");
    function v2(d, m2, a) {
      d = (0, K2.mod)(d * (m2 - a), y2);
      m2 = (0, K2.mod)(m2 - d, y2);
      a = (0, K2.mod)(a + d, y2);
      return { x_2: m2, x_3: a };
    }
    __name(v2, "v");
    N2 = F(N2);
    var { P: y2, type: t2, adjustScalarBytes: E, powPminus2: u, randomBytes: D2 } = N2, n = t2 === "x25519";
    if (!n && t2 !== "x448") throw Error("invalid type");
    var c = D2 || H2.randomBytes, e = n ? 255 : 448, k2 = n ? 32 : 56, h = n ? BigInt(121665) : BigInt(39081), r2 = n ? S2 ** BigInt(254) : S2 ** BigInt(447), z = r2 + (n ? BigInt(8) * S2 ** BigInt(251) - P : BigInt(4) * S2 ** BigInt(445) - P) + P, p = (0, H2.numberToBytesLE)(
      (0, K2.mod)(n ? BigInt(9) : BigInt(5), y2),
      k2
    ), b = { secretKey: k2, publicKey: k2, seed: k2 }, f = /* @__PURE__ */ __name((d = c(k2)) => {
      (0, H2.abytes)(d, b.seed);
      return d;
    }, "f");
    return { keygen: /* @__PURE__ */ __name(function(d) {
      d = f(d);
      return { secretKey: d, publicKey: U2(d) };
    }, "keygen"), getSharedSecret: /* @__PURE__ */ __name((d, m2) => J2(d, m2), "getSharedSecret"), getPublicKey: /* @__PURE__ */ __name((d) => U2(d), "getPublicKey"), scalarMult: J2, scalarMultBase: U2, utils: { randomSecretKey: f, randomPrivateKey: f }, GuBytes: p.slice(), lengths: b };
  };
  var H2 = R3(12), K2 = R3(13), G2 = BigInt(0), P = BigInt(1), S2 = BigInt(2);
};
shadow$provide[18] = function(R3, Y2, g) {
  function F(x3) {
    var I3 = BigInt(10), O = BigInt(20), B2 = BigInt(40), V3 = BigInt(80), Q2 = r2, W2 = x3 * x3 % Q2 * x3 % Q2, X2 = (0, t2.pow2)(W2, c, Q2) * W2 % Q2;
    X2 = (0, t2.pow2)(X2, n, Q2) * x3 % Q2;
    X2 = (0, t2.pow2)(X2, k2, Q2) * X2 % Q2;
    var Z3 = (0, t2.pow2)(X2, I3, Q2) * X2 % Q2;
    O = (0, t2.pow2)(Z3, O, Q2) * Z3 % Q2;
    B2 = (0, t2.pow2)(O, B2, Q2) * O % Q2;
    O = (0, t2.pow2)(B2, V3, Q2) * B2 % Q2;
    V3 = (0, t2.pow2)(O, V3, Q2) * B2 % Q2;
    I3 = (0, t2.pow2)(V3, I3, Q2) * X2 % Q2;
    return { pow_p_5_8: (0, t2.pow2)(I3, c, Q2) * x3 % Q2, b2: W2 };
  }
  __name(F, "F");
  function H2(x3) {
    x3[0] &= 248;
    x3[31] &= 127;
    x3[31] |= 64;
    return x3;
  }
  __name(H2, "H");
  function K2(x3, I3) {
    var O = r2, B2 = (0, t2.mod)(I3 * I3 * I3, O), V3 = (0, t2.mod)(B2 * B2 * I3, O);
    V3 = F(x3 * V3).pow_p_5_8;
    B2 = (0, t2.mod)(x3 * B2 * V3, O);
    var Q2 = (0, t2.mod)(I3 * B2 * B2, O);
    I3 = B2;
    V3 = (0, t2.mod)(B2 * p, O);
    var W2 = Q2 === x3, X2 = Q2 === (0, t2.mod)(-x3, O);
    x3 = Q2 === (0, t2.mod)(-x3 * p, O);
    W2 && (B2 = I3);
    if (X2 || x3) B2 = V3;
    (0, t2.isNegativeLE)(B2, O) && (B2 = (0, t2.mod)(-B2, O));
    return { isValid: W2 || X2, value: B2 };
  }
  __name(K2, "K");
  function G2(x3, I3, O) {
    if (I3.length > 255) throw Error("Context is too big");
    return (0, U2.concatBytes)((0, U2.utf8ToBytes)("SigEd25519 no Ed25519 collisions"), new Uint8Array([O ? 1 : 0, I3.length]), I3, x3);
  }
  __name(G2, "G");
  function P(x3) {
    var { d: I3 } = z, O = r2, B2 = b.create(l * x3 * x3), V3 = b.create((B2 + n) * M2), Q2 = BigInt(-1);
    I3 = (Q2 - I3 * B2) * b.create(B2 + I3);
    I3 = b.create(I3);
    var { isValid: W2, value: X2 } = K2(V3, I3);
    x3 = b.create(X2 * x3);
    (0, t2.isNegativeLE)(x3, O) || (x3 = b.create(-x3));
    W2 || (X2 = x3);
    W2 || (Q2 = B2);
    Q2 = b.create(Q2 * (B2 - n) * w - I3);
    O = X2 * X2;
    B2 = b.create((X2 + X2) * I3);
    Q2 = b.create(Q2 * q);
    I3 = b.create(n - O);
    O = b.create(n + O);
    return new g.ed25519.Point(b.create(B2 * O), b.create(I3 * Q2), b.create(Q2 * O), b.create(B2 * I3));
  }
  __name(P, "P");
  function S2(x3) {
    (0, U2.abytes)(x3, 64);
    var I3 = L(x3.subarray(0, 32));
    I3 = P(I3);
    x3 = L(x3.subarray(32, 64));
    x3 = P(x3);
    return new T2(I3.add(x3));
  }
  __name(S2, "S");
  function N2(x3) {
    return g.ed25519.utils.toMontgomery((0, u.ensureBytes)(
      "pub",
      x3
    ));
  }
  __name(N2, "N");
  Object.defineProperty(g, "__esModule", { value: true });
  g.hash_to_ristretto255 = g.hashToRistretto255 = g.encodeToCurve = g.hashToCurve = g.RistrettoPoint = g.edwardsToMontgomery = g.ED25519_TORSION_SUBGROUP = g.ristretto255_hasher = g.ristretto255 = g.ed25519_hasher = g.x25519 = g.ed25519ph = g.ed25519ctx = g.ed25519 = void 0;
  g.edwardsToMontgomeryPub = N2;
  g.edwardsToMontgomeryPriv = function(x3) {
    return g.ed25519.utils.toMontgomerySecret((0, u.ensureBytes)("pub", x3));
  };
  var J2 = R3(11), U2 = R3(8), v2 = R3(14);
  Y2 = R3(15);
  var y2 = R3(16), t2 = R3(13), E = R3(17), u = R3(12), D2 = BigInt(0), n = BigInt(1), c = BigInt(2), e = BigInt(3), k2 = BigInt(5), h = BigInt(8), r2 = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed"), z = { p: r2, n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"), h, a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"), d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"), Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"), Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658") }, p = BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752"), b = (0, t2.Field)(z.p, { isLE: true }), f = (0, t2.Field)(z.n, { isLE: true });
  R3 = { ...z, Fp: b, hash: J2.sha512, adjustScalarBytes: H2, uvRatio: K2 };
  g.ed25519 = (0, Y2.twistedEdwards)(R3);
  g.ed25519ctx = (0, Y2.twistedEdwards)({ ...R3, domain: G2 });
  g.ed25519ph = (0, Y2.twistedEdwards)(Object.assign({}, R3, { domain: G2, prehash: J2.sha512 }));
  g.x25519 = (() => {
    var x3 = b.ORDER;
    return (0, E.montgomery)({ P: x3, type: "x25519", powPminus2: /* @__PURE__ */ __name((I3) => {
      var { pow_p_5_8: O, b2: B2 } = F(I3);
      return (0, t2.mod)((0, t2.pow2)(
        O,
        e,
        x3
      ) * B2, x3);
    }, "powPminus2"), adjustScalarBytes: H2 });
  })();
  var d = b.pow(c, (r2 + e) / h), m2 = b.sqrt(b.neg(b.ONE)), a = (0, t2.FpSqrtEven)(b, b.neg(BigInt(486664)));
  g.ed25519_hasher = (() => (0, y2.createHasher)(g.ed25519.Point, (x3) => {
    var I3 = x3[0], O = (r2 - k2) / h, B2 = BigInt(486662), V3 = b.sqr(I3);
    V3 = b.mul(V3, c);
    x3 = b.add(V3, b.ONE);
    var Q2 = b.neg(B2), W2 = b.sqr(x3), X2 = b.mul(W2, x3);
    B2 = b.mul(V3, B2);
    B2 = b.mul(B2, Q2);
    B2 = b.add(B2, W2);
    B2 = b.mul(B2, Q2);
    var Z3 = b.sqr(X2);
    W2 = b.sqr(Z3);
    Z3 = b.mul(Z3, X2);
    Z3 = b.mul(Z3, B2);
    W2 = b.mul(W2, Z3);
    var aa2 = b.pow(W2, O);
    aa2 = b.mul(aa2, Z3);
    O = b.mul(aa2, m2);
    W2 = b.sqr(aa2);
    W2 = b.mul(W2, X2);
    W2 = b.eql(
      W2,
      B2
    );
    O = b.cmov(O, aa2, W2);
    Z3 = b.mul(Q2, V3);
    I3 = b.mul(aa2, I3);
    I3 = b.mul(I3, d);
    aa2 = b.mul(I3, m2);
    V3 = b.mul(B2, V3);
    W2 = b.sqr(I3);
    W2 = b.mul(W2, X2);
    W2 = b.eql(W2, V3);
    V3 = b.cmov(aa2, I3, W2);
    W2 = b.sqr(O);
    W2 = b.mul(W2, X2);
    X2 = b.eql(W2, B2);
    Q2 = b.cmov(Z3, Q2, X2);
    B2 = b.cmov(V3, O, X2);
    W2 = b.isOdd(B2);
    B2 = b.cmov(B2, b.neg(B2), X2 !== W2);
    var { xMn: ba2, xMd: ca, yMn: da2, yMd: ea2 } = { xMn: Q2, xMd: x3, yMn: B2, yMd: n };
    x3 = b.mul(ba2, ea2);
    x3 = b.mul(x3, a);
    Q2 = b.mul(ca, da2);
    X2 = b.sub(ba2, ca);
    B2 = b.add(ba2, ca);
    W2 = b.mul(Q2, B2);
    W2 = b.eql(W2, b.ZERO);
    x3 = b.cmov(x3, b.ZERO, W2);
    Q2 = b.cmov(Q2, b.ONE, W2);
    X2 = b.cmov(X2, b.ONE, W2);
    B2 = b.cmov(B2, b.ONE, W2);
    var [
      fa2,
      ha
    ] = (0, t2.FpInvertBatch)(b, [Q2, B2], true);
    return { x: b.mul(x3, fa2), y: b.mul(X2, ha) };
  }, { DST: "edwards25519_XMD:SHA-512_ELL2_RO_", encodeDST: "edwards25519_XMD:SHA-512_ELL2_NU_", p: r2, m: 1, k: 128, expand: "xmd", hash: J2.sha512 }))();
  var l = p, q = BigInt("25063068953384623474111414158702152701244531502492656460079210482610430750235"), C2 = BigInt("54469307008909316920995813868745141605393597292927456921205312896311721017578"), M2 = BigInt("1159843021668779879193775521855586647937357759715417654439879720876111806838"), w = BigInt("40440834346308536858101042469323190826248399146238708352240133220865137265952"), A2 = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"), L = /* @__PURE__ */ __name((x3) => g.ed25519.Point.Fp.create((0, u.bytesToNumberLE)(x3) & A2), "L");
  class T2 extends Y2.PrimeEdwardsPoint {
    static {
      __name(this, "T");
    }
    constructor(x3) {
      super(x3);
    }
    static fromAffine(x3) {
      return new T2(g.ed25519.Point.fromAffine(x3));
    }
    assertSame(x3) {
      if (!(x3 instanceof T2)) throw Error("RistrettoPoint expected");
    }
    init(x3) {
      return new T2(x3);
    }
    static hashToCurve(x3) {
      return S2((0, u.ensureBytes)("ristrettoHash", x3, 64));
    }
    static fromBytes(x3) {
      (0, U2.abytes)(x3, 32);
      var { a: I3, d: O } = z, B2 = r2, V3 = L(x3);
      if (!(0, u.equalBytes)(
        b.toBytes(V3),
        x3
      ) || (0, t2.isNegativeLE)(V3, B2)) throw Error("invalid ristretto255 encoding 1");
      var Q2 = b.create(V3 * V3);
      x3 = b.create(n + I3 * Q2);
      Q2 = b.create(n - I3 * Q2);
      var W2 = b.create(x3 * x3), X2 = b.create(Q2 * Q2);
      W2 = b.create(I3 * O * W2 - X2);
      X2 = b.create(W2 * X2);
      X2 = K2(n, X2);
      var { isValid: Z3, value: aa2 } = X2;
      Q2 = b.create(aa2 * Q2);
      W2 = b.create(aa2 * Q2 * W2);
      V3 = b.create((V3 + V3) * Q2);
      (0, t2.isNegativeLE)(V3, B2) && (V3 = b.create(-V3));
      x3 = b.create(x3 * W2);
      Q2 = b.create(V3 * x3);
      if (!Z3 || (0, t2.isNegativeLE)(Q2, B2) || x3 === D2) throw Error("invalid ristretto255 encoding 2");
      return new T2(new g.ed25519.Point(V3, x3, n, Q2));
    }
    static fromHex(x3) {
      return T2.fromBytes((0, u.ensureBytes)(
        "ristrettoHex",
        x3,
        32
      ));
    }
    static msm(x3, I3) {
      return (0, v2.pippenger)(T2, g.ed25519.Point.Fn, x3, I3);
    }
    toBytes() {
      var { X: x3, Y: I3, Z: O, T: B2 } = this.ep, V3 = r2, Q2 = b.create(O + I3) * b.create(O - I3);
      var W2 = b.create(Q2);
      Q2 = b.create(x3 * I3);
      var X2 = b.create(Q2 * Q2);
      X2 = b.create(W2 * X2);
      X2 = K2(n, X2);
      ({ value: X2 } = X2);
      W2 = b.create(X2 * W2);
      X2 = b.create(X2 * Q2);
      Q2 = b.create(W2 * X2 * B2);
      if ((0, t2.isNegativeLE)(B2 * Q2, V3)) {
        X2 = b.create(I3 * l);
        let Z3 = b.create(x3 * l);
        x3 = X2;
        I3 = Z3;
        W2 = b.create(W2 * C2);
      } else W2 = X2;
      (0, t2.isNegativeLE)(x3 * Q2, V3) && (I3 = b.create(-I3));
      Q2 = b.create((O - I3) * W2);
      (0, t2.isNegativeLE)(Q2, V3) && (Q2 = b.create(-Q2));
      return b.toBytes(Q2);
    }
    equals(x3) {
      this.assertSame(x3);
      var { X: I3, Y: O } = this.ep, { X: B2, Y: V3 } = x3.ep;
      x3 = b.create(I3 * V3) === b.create(O * B2);
      var Q2 = b.create(O * V3) === b.create(I3 * B2);
      return x3 || Q2;
    }
    is0() {
      return this.equals(T2.ZERO);
    }
  }
  T2.BASE = new T2(g.ed25519.Point.BASE);
  T2.ZERO = new T2(g.ed25519.Point.ZERO);
  T2.Fp = b;
  T2.Fn = f;
  g.ristretto255 = { Point: T2 };
  g.ristretto255_hasher = { hashToCurve(x3, I3) {
    x3 = (0, y2.expand_message_xmd)(x3, I3?.DST || "ristretto255_XMD:SHA-512_R255MAP_RO_", 64, J2.sha512);
    return S2(x3);
  }, hashToScalar(x3, I3 = { DST: y2._DST_scalar }) {
    x3 = (0, y2.expand_message_xmd)(x3, I3.DST, 64, J2.sha512);
    return f.create((0, u.bytesToNumberLE)(x3));
  } };
  g.ED25519_TORSION_SUBGROUP = "0100000000000000000000000000000000000000000000000000000000000000 c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac037a 0000000000000000000000000000000000000000000000000000000000000080 26e8958fc2b227b045c3f489f2ef98f0d5dfac05d3c63339b13802886d53fc05 ecffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f 26e8958fc2b227b045c3f489f2ef98f0d5dfac05d3c63339b13802886d53fc85 0000000000000000000000000000000000000000000000000000000000000000 c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac03fa".split(" ");
  g.edwardsToMontgomery = N2;
  g.RistrettoPoint = T2;
  g.hashToCurve = g.ed25519_hasher.hashToCurve;
  g.encodeToCurve = g.ed25519_hasher.encodeToCurve;
  g.hashToRistretto255 = g.ristretto255_hasher.hashToCurve;
  g.hash_to_ristretto255 = g.ristretto255_hasher.hashToCurve;
};
var k;
var m = /* @__PURE__ */ __name(function(a) {
  var b = typeof a;
  return b != "object" ? b : a ? Array.isArray(a) ? "array" : b : "null";
}, "m");
var da = /* @__PURE__ */ __name(function(a) {
  return Object.prototype.hasOwnProperty.call(a, aa) && a[aa] || (a[aa] = ++ba);
}, "da");
var ea = /* @__PURE__ */ __name(function(a, b) {
  return a.lastIndexOf(b, 0) == 0;
}, "ea");
var fa = /* @__PURE__ */ __name(function(a, b) {
  var c = a.length - b.length;
  return c >= 0 && a.indexOf(b, c) == c;
}, "fa");
var ia = /* @__PURE__ */ __name(function(a) {
  var b = [], c = 0;
  for (let d in a) b[c++] = d;
  return b;
}, "ia");
var ka = /* @__PURE__ */ __name(function(a, b) {
  a.sort(b || ja);
}, "ka");
var la = /* @__PURE__ */ __name(function(a, b) {
  var c = Array(a.length);
  for (let e = 0; e < a.length; e++) c[e] = { index: e, value: a[e] };
  var d = b || ja;
  ka(
    c,
    function(e, f) {
      return d(e.value, f.value) || e.index - f.index;
    }
  );
  for (b = 0; b < a.length; b++) a[b] = c[b].value;
}, "la");
var ja = /* @__PURE__ */ __name(function(a, b) {
  return a > b ? 1 : a < b ? -1 : 0;
}, "ja");
var ma = /* @__PURE__ */ __name(function(a, b) {
  a != null && this.append.apply(this, arguments);
}, "ma");
var r = /* @__PURE__ */ __name(function(a) {
  return a != null && a !== false;
}, "r");
var na = /* @__PURE__ */ __name(function(a) {
  return a == null;
}, "na");
var oa = /* @__PURE__ */ __name(function(a) {
  return a instanceof Array;
}, "oa");
var pa = /* @__PURE__ */ __name(function(a) {
  return a == null ? true : a === false ? true : false;
}, "pa");
var t = /* @__PURE__ */ __name(function(a, b) {
  return a[m(b == null ? null : b)] ? true : a._ ? true : false;
}, "t");
var qa = /* @__PURE__ */ __name(function(a) {
  return a == null ? null : a.constructor;
}, "qa");
var v = /* @__PURE__ */ __name(function(a, b) {
  var c = qa(b);
  return Error([
    "No protocol method ",
    a,
    " defined for type ",
    r(r(c) ? c.ed : c) ? c.xc : m(b),
    ": ",
    b
  ].join(""));
}, "v");
var ra = /* @__PURE__ */ __name(function(a) {
  var b = a.xc;
  return r(b) ? b : x(a);
}, "ra");
var sa = /* @__PURE__ */ __name(function(a) {
  for (var b = a.length, c = Array(b), d = 0; ; ) if (d < b) c[d] = a[d], d += 1;
  else break;
  return c;
}, "sa");
var va = /* @__PURE__ */ __name(function(a) {
  function b(d, e) {
    d.push(e);
    return d;
  }
  __name(b, "b");
  var c = [];
  return ta ? ta(b, c, a) : ua.call(null, b, c, a);
}, "va");
var wa = /* @__PURE__ */ __name(function() {
}, "wa");
var xa = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.ga != null) a = a.ga(a);
  else {
    var b = xa[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = xa._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v(
      "ICounted.-count",
      a
    );
  }
  return a;
}, "xa");
var ya = /* @__PURE__ */ __name(function() {
}, "ya");
var za = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.pa != null) a = a.pa(a);
  else {
    var b = za[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = za._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IEmptyableCollection.-empty", a);
  }
  return a;
}, "za");
var Aa = /* @__PURE__ */ __name(function() {
}, "Aa");
var Ba = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.sa != null) a = a.sa(a, b);
  else {
    var c = Ba[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Ba._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("ICollection.-conj", a);
  }
  return a;
}, "Ba");
var Ca = /* @__PURE__ */ __name(function() {
}, "Ca");
var Da = /* @__PURE__ */ __name(function() {
}, "Da");
var Ea = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.va != null) a = a.va(a);
  else {
    var b = Ea[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Ea._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("ISeq.-first", a);
  }
  return a;
}, "Ea");
var Fa = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.xa != null) a = a.xa(a);
  else {
    var b = Fa[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Fa._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("ISeq.-rest", a);
  }
  return a;
}, "Fa");
var Ga = /* @__PURE__ */ __name(function() {
}, "Ga");
var Ha = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.ta != null) a = a.ta(a);
  else {
    var b = Ha[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Ha._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("INext.-next", a);
  }
  return a;
}, "Ha");
var Ia = /* @__PURE__ */ __name(function() {
}, "Ia");
var Ja = /* @__PURE__ */ __name(function() {
}, "Ja");
var Ka = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.wb != null) a = a.wb(a, b);
  else {
    var c = Ka[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Ka._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IAssociative.-contains-key?", a);
  }
  return a;
}, "Ka");
var La = /* @__PURE__ */ __name(function(a, b, c) {
  if (a != null && a.lb != null) a = a.lb(
    a,
    b,
    c
  );
  else {
    var d = La[m(a == null ? null : a)];
    if (d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else if (d = La._, d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else throw v("IAssociative.-assoc", a);
  }
  return a;
}, "La");
var Ma = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Ib != null) a = a.Ib(a, b);
  else {
    var c = Ma[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Ma._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IFind.-find", a);
  }
  return a;
}, "Ma");
var Na = /* @__PURE__ */ __name(function() {
}, "Na");
var Pa = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.wc != null) a = a.wc(a, b);
  else {
    var c = Pa[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Pa._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IMap.-dissoc", a);
  }
  return a;
}, "Pa");
var Qa = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Uc != null) a = a.key;
  else {
    var b = Qa[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Qa._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IMapEntry.-key", a);
  }
  return a;
}, "Qa");
var Ra = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Vc != null) a = a.ba;
  else {
    var b = Ra[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Ra._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IMapEntry.-val", a);
  }
  return a;
}, "Ra");
var Sa = /* @__PURE__ */ __name(function() {
}, "Sa");
var Ta = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Dc != null) a = a.Dc(a, b);
  else {
    var c = Ta[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Ta._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("ISet.-disjoin", a);
  }
  return a;
}, "Ta");
var Ua = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.xb != null) a = a.xb(a);
  else {
    var b = Ua[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Ua._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v(
      "IStack.-peek",
      a
    );
  }
  return a;
}, "Ua");
var Va = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.yb != null) a = a.yb(a);
  else {
    var b = Va[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Va._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IStack.-pop", a);
  }
  return a;
}, "Va");
var Wa = /* @__PURE__ */ __name(function() {
}, "Wa");
var Xa = /* @__PURE__ */ __name(function(a, b, c) {
  if (a != null && a.zb != null) a = a.zb(a, b, c);
  else {
    var d = Xa[m(a == null ? null : a)];
    if (d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else if (d = Xa._, d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else throw v("IVector.-assoc-n", a);
  }
  return a;
}, "Xa");
var Ya = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.mc != null) a = a.mc(a);
  else {
    var b = Ya[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Ya._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IDeref.-deref", a);
  }
  return a;
}, "Ya");
var Za = /* @__PURE__ */ __name(function() {
}, "Za");
var $a = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.oa != null) a = a.oa(a);
  else {
    var b = $a[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = $a._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IMeta.-meta", a);
  }
  return a;
}, "$a");
var ab = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.ra != null) a = a.ra(a, b);
  else {
    var c = ab[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = ab._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IWithMeta.-with-meta", a);
  }
  return a;
}, "ab");
var bb = /* @__PURE__ */ __name(function() {
}, "bb");
var cb = /* @__PURE__ */ __name(function() {
}, "cb");
var db = /* @__PURE__ */ __name(function(a, b, c) {
  if (a != null && a.Tb != null) a = a.Tb(a, b, c);
  else {
    var d = db[m(a == null ? null : a)];
    if (d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else if (d = db._, d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else throw v("IKVReduce.-kv-reduce", a);
  }
  return a;
}, "db");
var eb = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.ia != null) a = a.ia(a, b);
  else {
    var c = eb[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = eb._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IEquiv.-equiv", a);
  }
  return a;
}, "eb");
var fb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.ja != null) a = a.ja(a);
  else {
    var b = fb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = fb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IHash.-hash", a);
  }
  return a;
}, "fb");
var gb = /* @__PURE__ */ __name(function() {
}, "gb");
var hb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.ha != null) a = a.ha(a);
  else {
    var b = hb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = hb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("ISeqable.-seq", a);
  }
  return a;
}, "hb");
var ib = /* @__PURE__ */ __name(function() {
}, "ib");
var jb = /* @__PURE__ */ __name(function() {
}, "jb");
var kb = /* @__PURE__ */ __name(function() {
}, "kb");
var lb = /* @__PURE__ */ __name(function() {
}, "lb");
var mb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Xb != null) a = a.Xb(a);
  else {
    var b = mb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = mb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IReversible.-rseq", a);
  }
  return a;
}, "mb");
var nb = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Fc != null) a = a.Fc(a, b);
  else {
    var c = nb[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = nb._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IWriter.-write", a);
  }
  return a;
}, "nb");
var ob = /* @__PURE__ */ __name(function() {
}, "ob");
var pb = /* @__PURE__ */ __name(function(a, b, c) {
  if (a != null && a.fa != null) a = a.fa(a, b, c);
  else {
    var d = pb[m(a == null ? null : a)];
    if (d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else if (d = pb._, d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else throw v("IPrintWithWriter.-pr-writer", a);
  }
  return a;
}, "pb");
var qb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Hb != null) a = a.Hb(a);
  else {
    var b = qb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = qb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IEditableCollection.-as-transient", a);
  }
  return a;
}, "qb");
var rb = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Lb != null) a = a.Lb(a, b);
  else {
    var c = rb[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = rb._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("ITransientCollection.-conj!", a);
  }
  return a;
}, "rb");
var sb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Yb != null) a = a.Yb(a);
  else {
    var b = sb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = sb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v(
      "ITransientCollection.-persistent!",
      a
    );
  }
  return a;
}, "sb");
var tb = /* @__PURE__ */ __name(function(a, b, c) {
  if (a != null && a.Kb != null) a = a.Kb(a, b, c);
  else {
    var d = tb[m(a == null ? null : a)];
    if (d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else if (d = tb._, d != null) a = d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    else throw v("ITransientAssociative.-assoc!", a);
  }
  return a;
}, "tb");
var ub = /* @__PURE__ */ __name(function() {
}, "ub");
var vb = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.rb != null) a = a.rb(a, b);
  else {
    var c = vb[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = vb._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v(
      "IComparable.-compare",
      a
    );
  }
  return a;
}, "vb");
var wb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.vc != null) a = a.vc(a);
  else {
    var b = wb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = wb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IChunk.-drop-first", a);
  }
  return a;
}, "wb");
var xb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Rb != null) a = a.Rb(a);
  else {
    var b = xb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = xb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IChunkedSeq.-chunked-first", a);
  }
  return a;
}, "xb");
var yb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.qb != null) a = a.qb(a);
  else {
    var b = yb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = yb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IChunkedSeq.-chunked-rest", a);
  }
  return a;
}, "yb");
var zb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Ub != null) a = a.Ub(a);
  else {
    var b = zb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = zb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("INamed.-name", a);
  }
  return a;
}, "zb");
var Ab = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Vb != null) a = a.Vb(a);
  else {
    var b = Ab[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(
      null,
      a
    );
    else if (b = Ab._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("INamed.-namespace", a);
  }
  return a;
}, "Ab");
var Bb = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Yc != null) a = a.Yc(a, b);
  else {
    var c = Bb[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Bb._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IReset.-reset!", a);
  }
  return a;
}, "Bb");
var Cb = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Ec != null) a = a.Ec(a, b);
  else {
    var c = Cb[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Cb._, c != null) a = c.j ? c.j(a, b) : c.call(
      null,
      a,
      b
    );
    else throw v("IVolatile.-vreset!", a);
  }
  return a;
}, "Cb");
var Db = /* @__PURE__ */ __name(function() {
}, "Db");
var Eb = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Na != null) a = a.Na(a);
  else {
    var b = Eb[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = Eb._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IIterable.-iterator", a);
  }
  return a;
}, "Eb");
var Fb = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.mb != null) a = a.mb(a, b);
  else {
    var c = Fb[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = Fb._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IDrop.-drop", a);
  }
  return a;
}, "Fb");
var Gb = /* @__PURE__ */ __name(function(a) {
  this.md = a;
  this.v = 1073741824;
  this.$ = 0;
}, "Gb");
var Hb = /* @__PURE__ */ __name(function(a) {
  var b = new ma();
  a.fa(null, new Gb(b), null);
  return b.toString();
}, "Hb");
var Jb = /* @__PURE__ */ __name(function(a) {
  a = Ib(a | 0, -862048943);
  return Ib(a << 15 | a >>> -15, 461845907);
}, "Jb");
var Kb = /* @__PURE__ */ __name(function(a, b) {
  a = (a | 0) ^ (b | 0);
  return Ib(a << 13 | a >>> -13, 5) + -430675100 | 0;
}, "Kb");
var Lb = /* @__PURE__ */ __name(function(a, b) {
  a = (a | 0) ^ b;
  a = Ib(a ^ a >>> 16, -2048144789);
  a = Ib(a ^ a >>> 13, -1028477387);
  return a ^ a >>> 16;
}, "Lb");
var Mb = /* @__PURE__ */ __name(function(a) {
  a: {
    var b = 1;
    for (var c = 0; ; ) if (b < a.length) c = Kb(c, Jb(a.charCodeAt(b - 1) | a.charCodeAt(b) << 16)), b += 2;
    else {
      b = c;
      break a;
    }
    b = void 0;
  }
  return Lb((a.length & 1) === 1 ? b ^ Jb(a.charCodeAt(a.length - 1)) : b, Ib(2, a.length));
}, "Mb");
var Pb = /* @__PURE__ */ __name(function(a) {
  Nb > 1024 && (Ob = {}, Nb = 0);
  if (a == null) return 0;
  var b = Ob[a];
  if (typeof b === "number") a = b;
  else {
    a: if (a != null) if (b = a.length, b > 0) {
      for (var c = 0, d = 0; ; ) if (c < b) d = Ib(31, d) + a.charCodeAt(c), c += 1;
      else {
        b = d;
        break a;
      }
      b = void 0;
    } else b = 0;
    else b = 0;
    Ob[a] = b;
    Nb += 1;
    a = b;
  }
  return a;
}, "Pb");
var Qb = /* @__PURE__ */ __name(function(a) {
  if (a != null && (a.v & 4194304 || y === a.sd)) return a.ja(null) ^ 0;
  if (typeof a === "number") {
    if (r(isFinite(a))) {
      if (pa(Number.isSafeInteger(a))) {
        var b = new Float64Array(1);
        b[0] = a;
        b = b.buffer;
        a = new DataView(b, 0, 4).getInt32();
        b = new DataView(b, 4, 4).getInt32();
        a ^= b;
      } else a = Math.floor(a) % 2147483647;
      return a;
    }
    switch (a) {
      case Infinity:
        return 2146435072;
      case -Infinity:
        return -1048576;
      default:
        return 2146959360;
    }
  } else return a === true ? a = 1231 : a === false ? a = 1237 : typeof a === "string" ? (a = Pb(a), a = a === 0 ? a : Lb(Kb(0, Jb(a)), 4)) : a = a instanceof Date ? a.valueOf() ^ 0 : a == null ? 0 : fb(a) ^ 0, a;
}, "Qb");
var Rb = /* @__PURE__ */ __name(function(a, b) {
  return a ^ b + 2654435769 + (a << 6) + (a >> 2);
}, "Rb");
var Sb = /* @__PURE__ */ __name(function(a, b) {
  if (a.kb === b.kb) return 0;
  var c = pa(a.Ga);
  if (r(c ? b.Ga : c)) return -1;
  if (r(a.Ga)) {
    if (pa(b.Ga)) return 1;
    c = ja(a.Ga, b.Ga);
    return 0 === c ? ja(a.name, b.name) : c;
  }
  return ja(a.name, b.name);
}, "Sb");
var Tb = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  this.Ga = a;
  this.name = b;
  this.kb = c;
  this.Fb = d;
  this.jb = e;
  this.v = 2154168321;
  this.$ = 4096;
}, "Tb");
var Ub = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.$ & 131072 || y === a.td ? true : a.$ ? false : t(Db, a) : t(Db, a);
}, "Ub");
var B = /* @__PURE__ */ __name(function(a) {
  if (a == null) return null;
  if (a != null && (a.v & 8388608 || y === a.Zc)) return a.ha(null);
  if (r(oa(a)) || typeof a === "string") return a.length === 0 ? null : new A(a, 0, null);
  if (a != null && a[Vb] != null) return a = (a !== null && Vb in a ? a[Vb] : void 0).call(a), Wb.i ? Wb.i(a) : Wb.call(null, a);
  if (t(gb, a)) return hb(a);
  throw Error([x(a), " is not ISeqable"].join(""));
}, "B");
var C = /* @__PURE__ */ __name(function(a) {
  if (a == null) return null;
  if (a != null && (a.v & 64 || y === a.Jb)) return a.va(null);
  a = B(a);
  return a == null ? null : Ea(a);
}, "C");
var Xb = /* @__PURE__ */ __name(function(a) {
  return a != null ? a != null && (a.v & 64 || y === a.Jb) ? a.xa(null) : (a = B(a)) ? a.xa(null) : D : D;
}, "Xb");
var G = /* @__PURE__ */ __name(function(a) {
  return a == null ? null : a != null && (a.v & 128 || y === a.Wb) ? a.ta(null) : B(Xb(a));
}, "G");
var Yb = /* @__PURE__ */ __name(function(a) {
  this.s = a;
}, "Yb");
var Zb = /* @__PURE__ */ __name(function(a) {
  return new Yb(B(a));
}, "Zb");
var $b = /* @__PURE__ */ __name(function(a, b) {
  this.value = a;
  this.Ob = b;
  this.rc = null;
  this.v = 8388672;
  this.$ = 0;
}, "$b");
var Wb = /* @__PURE__ */ __name(function(a) {
  var b = a.next();
  return r(b.done) ? null : new $b(b.value, a);
}, "Wb");
var ac = /* @__PURE__ */ __name(function(a) {
  var b = 0, c = 1;
  for (a = B(a); ; ) if (a != null) b += 1, c = Ib(31, c) + Qb(C(a)) | 0, a = G(a);
  else return Lb(Kb(0, Jb(c)), b);
}, "ac");
var bc = /* @__PURE__ */ __name(function(a) {
  var b = 0, c = 0;
  for (a = B(a); ; ) if (a != null) b += 1, c = c + Qb(C(a)) | 0, a = G(a);
  else return Lb(Kb(0, Jb(c)), b);
}, "bc");
var cc = /* @__PURE__ */ __name(function() {
  this.ba = false;
  this.v = 32768;
  this.$ = 0;
}, "cc");
var dc = /* @__PURE__ */ __name(function(a) {
  return a instanceof cc;
}, "dc");
var ec = /* @__PURE__ */ __name(function(a) {
  return Ya(a);
}, "ec");
var fc = /* @__PURE__ */ __name(function(a, b) {
  var c = a.ga(null);
  if (c === 0) return b.S ? b.S() : b.call(null);
  for (var d = a.na(null, 0), e = 1; ; ) if (e < c) {
    var f = a.na(null, e);
    d = b.j ? b.j(d, f) : b.call(null, d, f);
    if (dc(d)) return Ya(d);
    e += 1;
  } else return d;
}, "fc");
var hc = /* @__PURE__ */ __name(function(a, b, c) {
  var d = a.ga(null), e = c;
  for (c = 0; ; ) if (c < d) {
    var f = a.na(null, c);
    e = b.j ? b.j(e, f) : b.call(null, e, f);
    if (dc(e)) return Ya(e);
    c += 1;
  } else return e;
}, "hc");
var ic = /* @__PURE__ */ __name(function(a, b) {
  var c = a.length;
  if (a.length === 0) return b.S ? b.S() : b.call(null);
  for (var d = a[0], e = 1; ; ) if (e < c) {
    var f = a[e];
    d = b.j ? b.j(d, f) : b.call(null, d, f);
    if (dc(d)) return Ya(d);
    e += 1;
  } else return d;
}, "ic");
var jc = /* @__PURE__ */ __name(function(a, b, c) {
  var d = a.length, e = c;
  for (c = 0; ; ) if (c < d) {
    var f = a[c];
    e = b.j ? b.j(e, f) : b.call(null, e, f);
    if (dc(e)) return Ya(e);
    c += 1;
  } else return e;
}, "jc");
var kc = /* @__PURE__ */ __name(function(a, b, c, d) {
  for (var e = a.length; ; ) if (d < e) {
    var f = a[d];
    c = b.j ? b.j(c, f) : b.call(null, c, f);
    if (dc(c)) return Ya(c);
    d += 1;
  } else return c;
}, "kc");
var lc = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.v & 2 || y === a.zc ? true : a.v ? false : t(wa, a) : t(wa, a);
}, "lc");
var mc = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.v & 16 || y === a.Ac ? true : a.v ? false : t(Ca, a) : t(Ca, a);
}, "mc");
var J = /* @__PURE__ */ __name(function(a, b, c) {
  var d = H.i ? H.i(a) : H.call(null, a);
  if (c >= d) return -1;
  !(c > 0) && c < 0 && (c += d, c = 0 > c ? 0 : c);
  for (; ; ) if (c < d) {
    if (I.j(nc ? nc(a, c) : oc.call(null, a, c), b)) return c;
    c += 1;
  } else return -1;
}, "J");
var K = /* @__PURE__ */ __name(function(a, b, c) {
  var d = H.i ? H.i(a) : H.call(null, a);
  if (d === 0) return -1;
  c > 0 ? (--d, c = d < c ? d : c) : c = c < 0 ? d + c : c;
  for (; ; ) if (c >= 0) {
    if (I.j(nc ? nc(a, c) : oc.call(null, a, c), b)) return c;
    --c;
  } else return -1;
}, "K");
var pc = /* @__PURE__ */ __name(function(a, b) {
  this.o = a;
  this.O = b;
}, "pc");
var A = /* @__PURE__ */ __name(function(a, b, c) {
  this.o = a;
  this.O = b;
  this.M = c;
  this.v = 166592766;
  this.$ = 401408;
}, "A");
var M = /* @__PURE__ */ __name(function(a) {
  return 0 < a.length ? new A(a, 0, null) : null;
}, "M");
var qc = /* @__PURE__ */ __name(function(a) {
  return M(a);
}, "qc");
var rc = /* @__PURE__ */ __name(function(a, b, c) {
  this.kc = a;
  this.O = b;
  this.M = c;
  this.v = 32374990;
  this.$ = 8192;
}, "rc");
var sc = /* @__PURE__ */ __name(function(a) {
  return C(G(a));
}, "sc");
var tc = /* @__PURE__ */ __name(function(a) {
  for (; ; ) {
    var b = G(a);
    if (b != null) a = b;
    else return C(a);
  }
}, "tc");
var uc = /* @__PURE__ */ __name(function(a) {
  return a == null ? null : a != null && (a.v & 4 || y === a.Oc) ? a.pa(null) : (a != null ? a.v & 4 || y === a.Oc || (a.v ? 0 : t(ya, a)) : t(ya, a)) ? za(a) : null;
}, "uc");
var H = /* @__PURE__ */ __name(function(a) {
  if (a != null) if (a != null && (a.v & 2 || y === a.zc)) a = a.ga(null);
  else if (r(oa(a))) a = a.length;
  else if (typeof a === "string") a = a.length;
  else if (a != null && (a.v & 8388608 || y === a.Zc)) a: {
    a = B(a);
    for (var b = 0; ; ) {
      if (lc(a)) {
        a = b + xa(a);
        break a;
      }
      a = G(a);
      b += 1;
    }
    a = void 0;
  }
  else a = xa(a);
  else a = 0;
  return a;
}, "H");
var wc = /* @__PURE__ */ __name(function(a, b, c) {
  for (; ; ) {
    if (a == null) return c;
    if (b === 0) return B(a) ? C(a) : c;
    if (mc(a)) return vc(a, b, c);
    if (B(a)) a = G(a), --b;
    else return c;
  }
}, "wc");
var oc = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 2:
      return nc(arguments[0], arguments[1]);
    case 3:
      return N(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "oc");
var nc = /* @__PURE__ */ __name(function(a, b) {
  if (typeof b !== "number") throw Error("Index argument to nth must be a number");
  if (a == null) return a;
  if (a != null && (a.v & 16 || y === a.Ac)) return a.na(null, b);
  if (r(oa(a))) {
    if (-1 < b && b < a.length) return a[b | 0];
    throw Error("Index out of bounds");
  }
  if (typeof a === "string") {
    if (-1 < b && b < a.length) return a.charAt(b | 0);
    throw Error("Index out of bounds");
  }
  if (a != null && (a.v & 64 || y === a.Jb) || a != null && (a.v & 16777216 || y === a.Cc)) {
    if (b < 0) throw Error("Index out of bounds");
    a: {
      for (; ; ) {
        if (a == null) throw Error("Index out of bounds");
        if (b === 0) {
          if (B(a)) {
            a = C(a);
            break a;
          }
          throw Error("Index out of bounds");
        }
        if (mc(a)) {
          a = vc(a, b);
          break a;
        }
        if (B(a)) a = G(a), --b;
        else throw Error("Index out of bounds");
      }
      a = void 0;
    }
    return a;
  }
  if (t(Ca, a)) return vc(a, b);
  throw Error(["nth not supported on this type ", x(ra(qa(a)))].join(""));
}, "nc");
var N = /* @__PURE__ */ __name(function(a, b, c) {
  if (typeof b !== "number") throw Error("Index argument to nth must be a number.");
  if (a == null) return c;
  if (a != null && (a.v & 16 || y === a.Ac)) return a.Ia(null, b, c);
  if (r(oa(a))) return -1 < b && b < a.length ? a[b | 0] : c;
  if (typeof a === "string") return -1 < b && b < a.length ? a.charAt(b | 0) : c;
  if (a != null && (a.v & 64 || y === a.Jb) || a != null && (a.v & 16777216 || y === a.Cc)) return b < 0 ? c : wc(a, b, c);
  if (t(Ca, a)) return vc(a, b, c);
  throw Error(["nth not supported on this type ", x(ra(qa(a)))].join(""));
}, "N");
var yc = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 2:
      return Q(arguments[0], arguments[1]);
    case 3:
      return xc(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "yc");
var Q = /* @__PURE__ */ __name(function(a, b) {
  return a == null ? null : a != null && (a.v & 256 || y === a.Tc) ? a.Ja(null, b) : r(oa(a)) ? b != null && b < a.length ? a[b | 0] : null : typeof a === "string" ? b != null && -1 < b && b < a.length ? a.charAt(b | 0) : null : t(Ia, a) ? zc(a, b) : null;
}, "Q");
var xc = /* @__PURE__ */ __name(function(a, b, c) {
  return a != null ? a != null && (a.v & 256 || y === a.Tc) ? a.ka(null, b, c) : r(oa(a)) ? b != null && -1 < b && b < a.length ? a[b | 0] : c : typeof a === "string" ? b != null && -1 < b && b < a.length ? a.charAt(b | 0) : c : t(Ia, a) ? zc(a, b, c) : c : c;
}, "xc");
var Ac = /* @__PURE__ */ __name(function(a, b) {
  this.U = a;
  this.M = b;
  this.v = 393217;
  this.$ = 0;
}, "Ac");
var Bc = /* @__PURE__ */ __name(function(a, b) {
  return typeof a === "function" ? new Ac(a, b) : a == null ? null : ab(a, b);
}, "Bc");
var Cc = /* @__PURE__ */ __name(function(a) {
  var b = a != null;
  return (b ? a != null ? a.v & 131072 || y === a.Bc || (a.v ? 0 : t(Za, a)) : t(
    Za,
    a
  ) : b) ? $a(a) : null;
}, "Cc");
var Dc = /* @__PURE__ */ __name(function(a) {
  return a == null ? true : (a != null ? a.v & 2 || y === a.zc || (a.v ? 0 : t(wa, a)) : t(wa, a)) ? xa(a) === 0 : pa(B(a));
}, "Dc");
var Ec = /* @__PURE__ */ __name(function(a) {
  return a == null ? false : a != null ? a.v & 8 || y === a.pd ? true : a.v ? false : t(Aa, a) : t(Aa, a);
}, "Ec");
var Fc = /* @__PURE__ */ __name(function(a) {
  return a == null ? false : a != null ? a.v & 4096 || y === a.zd ? true : a.v ? false : t(Sa, a) : t(Sa, a);
}, "Fc");
var Gc = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.v & 16777216 || y === a.Cc ? true : a.v ? false : t(ib, a) : t(ib, a);
}, "Gc");
var Hc = /* @__PURE__ */ __name(function(a) {
  return a == null ? false : a != null ? a.v & 1024 || y === a.vd ? true : a.v ? false : t(Na, a) : t(Na, a);
}, "Hc");
var Ic = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.v & 67108864 || y === a.xd ? true : a.v ? false : t(kb, a) : t(kb, a);
}, "Ic");
var Jc = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.v & 16384 || y === a.Ad ? true : a.v ? false : t(Wa, a) : t(Wa, a);
}, "Jc");
var Kc = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.$ & 512 || y === a.od ? true : false : false;
}, "Kc");
var Lc = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  for (; ; ) {
    if (e === 0) return c;
    c[d] = a[b];
    d += 1;
    --e;
    b += 1;
  }
}, "Lc");
var Mc = /* @__PURE__ */ __name(function(a) {
  return a == null ? false : a != null ? a.v & 64 || y === a.Jb ? true : a.v ? false : t(Da, a) : t(Da, a);
}, "Mc");
var Nc = /* @__PURE__ */ __name(function(a) {
  return a == null ? false : a === false ? false : true;
}, "Nc");
var Oc = /* @__PURE__ */ __name(function(a) {
  return typeof a === "number" && pa(isNaN(a)) && a !== Infinity && parseFloat(a) === parseInt(a, 10);
}, "Oc");
var Qc = /* @__PURE__ */ __name(function(a, b) {
  return a != null && (a.v & 512 || y === a.Mc) ? a.wb(null, b) : t(Ja, a) ? Ka(a, b) : xc(a, b, Pc) === Pc ? false : true;
}, "Qc");
var Rc = /* @__PURE__ */ __name(function(a, b) {
  if (a === b) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number") {
    if (typeof b === "number") return ja(a, b);
    throw Error(["Cannot compare ", x(a), " to ", x(b)].join(""));
  }
  if (a != null ? a.$ & 2048 || y === a.Gb || (a.$ ? 0 : t(ub, a)) : t(ub, a)) return vb(a, b);
  var c = typeof a === "string";
  c || (c = oa(a), c = r(c) ? c : a === true || a === false);
  if (r(r(c) ? qa(a) === qa(b) : c)) return ja(a, b);
  throw Error(["Cannot compare ", x(a), " to ", x(b)].join(""));
}, "Rc");
var Sc = /* @__PURE__ */ __name(function(a, b) {
  var c = H(a), d = H(b);
  if (c < d) a = -1;
  else if (c > d) a = 1;
  else if (c === 0) a = 0;
  else a: {
    for (d = 0; ; ) {
      var e = Rc(nc(a, d), nc(b, d));
      if (e === 0 && d + 1 < c) d += 1;
      else {
        a = e;
        break a;
      }
    }
    a = void 0;
  }
  return a;
}, "Sc");
var Tc = /* @__PURE__ */ __name(function(a) {
  return I.j(a, Rc) ? Rc : function(b, c) {
    var d = a.j ? a.j(b, c) : a.call(null, b, c);
    return typeof d === "number" ? d : r(d) ? -1 : r(a.j ? a.j(c, b) : a.call(null, c, b)) ? 1 : 0;
  };
}, "Tc");
var Vc = /* @__PURE__ */ __name(function(a, b) {
  if (B(b)) {
    var c = Uc.i ? Uc.i(b) : Uc.call(null, b);
    la(c, Tc(a));
    return Bc(B(c), Cc(b));
  }
  return D;
}, "Vc");
var Xc = /* @__PURE__ */ __name(function(a, b) {
  return Wc(a, b);
}, "Xc");
var Wc = /* @__PURE__ */ __name(function(a, b) {
  return Vc(function(c, d) {
    c = a.i ? a.i(c) : a.call(null, c);
    d = a.i ? a.i(d) : a.call(null, d);
    var e = Tc(Rc);
    return e.j ? e.j(c, d) : e.call(null, c, d);
  }, b);
}, "Wc");
var $c = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 2:
      return Yc(arguments[0], arguments[1]);
    case 3:
      return Zc(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "$c");
var Yc = /* @__PURE__ */ __name(function(a, b) {
  var c = B(b);
  return c ? (b = C(c), c = G(c), ta ? ta(a, b, c) : ua.call(null, a, b, c)) : a.S ? a.S() : a.call(null);
}, "Yc");
var Zc = /* @__PURE__ */ __name(function(a, b, c) {
  for (c = B(c); ; ) if (c) {
    var d = C(c);
    b = a.j ? a.j(b, d) : a.call(
      null,
      b,
      d
    );
    if (dc(b)) return Ya(b);
    c = G(c);
  } else return b;
}, "Zc");
var ad = /* @__PURE__ */ __name(function(a, b) {
  a = Eb(a);
  if (r(a.wa())) for (var c = a.next(); ; ) if (a.wa()) {
    var d = a.next();
    c = b.j ? b.j(c, d) : b.call(null, c, d);
    if (dc(c)) return Ya(c);
  } else return c;
  else return b.S ? b.S() : b.call(null);
}, "ad");
var bd = /* @__PURE__ */ __name(function(a, b, c) {
  for (a = Eb(a); ; ) if (a.wa()) {
    var d = a.next();
    c = b.j ? b.j(c, d) : b.call(null, c, d);
    if (dc(c)) return Ya(c);
  } else return c;
}, "bd");
var ua = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 2:
      return cd(arguments[0], arguments[1]);
    case 3:
      return ta(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "ua");
var cd = /* @__PURE__ */ __name(function(a, b) {
  return b != null && (b.v & 524288 || y === b.Xc) ? b.za(null, a) : r(oa(b)) ? ic(b, a) : typeof b === "string" ? ic(b, a) : t(bb, b) ? dd(b, a) : Ub(b) ? ad(b, a) : Yc(a, b);
}, "cd");
var ta = /* @__PURE__ */ __name(function(a, b, c) {
  return c != null && (c.v & 524288 || y === c.Xc) ? c.Aa(null, a, b) : r(oa(c)) ? jc(c, a, b) : typeof c === "string" ? jc(c, a, b) : t(bb, c) ? dd(c, a, b) : Ub(c) ? bd(c, a, b) : Zc(a, b, c);
}, "ta");
var ed = /* @__PURE__ */ __name(function(a, b, c) {
  return (c != null ? c.v & 1048576 || y === c.Sc || (c.v ? 0 : t(cb, c)) : t(cb, c)) ? db(c, a, b) : ta(function(d, e) {
    var f = Qa(e);
    e = Ra(e);
    return a.u ? a.u(d, f, e) : a.call(null, d, f, e);
  }, b, c);
}, "ed");
var fd = /* @__PURE__ */ __name(function(a) {
  return a;
}, "fd");
var gd = /* @__PURE__ */ __name(function(a, b, c, d) {
  a = a.i ? a.i(b) : a.call(null, b);
  c = ta(a, c, d);
  return a.i ? a.i(c) : a.call(null, c);
}, "gd");
var hd = /* @__PURE__ */ __name(function(a) {
  if (typeof a === "number") return String.fromCharCode(a);
  if (typeof a === "string" && a.length === 1) return a;
  throw Error("Argument to char must be a character or number");
}, "hd");
var id = /* @__PURE__ */ __name(function(a, b) {
  return (a % b + b) % b;
}, "id");
var jd = /* @__PURE__ */ __name(function(a, b) {
  a = (a - a % b) / b;
  return a >= 0 ? Math.floor(a) : Math.ceil(a);
}, "jd");
var kd = /* @__PURE__ */ __name(function(a, b) {
  return a >> b;
}, "kd");
var ld = /* @__PURE__ */ __name(function(a) {
  a -= a >> 1 & 1431655765;
  a = (a & 858993459) + (a >> 2 & 858993459);
  return (a + (a >> 4) & 252645135) * 16843009 >> 24;
}, "ld");
var md = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 1:
      return true;
    case 2:
      return eb(arguments[0], arguments[1]);
    default:
      for (var b = [], c = arguments.length, d = 0; ; ) if (d < c) b.push(arguments[d]), d += 1;
      else break;
      a: {
        c = arguments[0];
        d = arguments[1];
        for (b = 2 < b.length ? new A(b.slice(2), 0, null) : null; ; ) {
          if (c === d) if (G(b)) {
            c = d;
            d = C(b);
            b = G(b);
            continue;
          } else {
            c = d === C(b);
            break a;
          }
          else {
            c = false;
            break a;
          }
          break;
        }
        c = void 0;
      }
      return c;
  }
}, "md");
var nd = /* @__PURE__ */ __name(function(a, b) {
  return eb(
    a,
    b
  );
}, "nd");
var od = /* @__PURE__ */ __name(function(a, b) {
  return a.substring(b);
}, "od");
var pd = /* @__PURE__ */ __name(function(a, b) {
  if (Gc(b)) if (lc(a) && lc(b) && H(a) !== H(b)) a = false;
  else a: {
    a = B(a);
    for (b = B(b); ; ) {
      if (a == null) {
        a = b == null;
        break a;
      }
      if (b != null && I.j(C(a), C(b))) a = G(a), b = G(b);
      else {
        a = false;
        break a;
      }
    }
    a = void 0;
  }
  else a = null;
  return Nc(a);
}, "pd");
var qd = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  this.M = a;
  this.first = b;
  this.ob = c;
  this.count = d;
  this.R = e;
  this.v = 65937646;
  this.$ = 8192;
}, "qd");
var rd = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.v & 33554432 || y === a.ud ? true : a.v ? false : t(jb, a) : t(jb, a);
}, "rd");
var sd = /* @__PURE__ */ __name(function(a) {
  this.M = a;
  this.v = 65937614;
  this.$ = 8192;
}, "sd");
var td = /* @__PURE__ */ __name(function(a) {
  return (a != null ? a.v & 134217728 || y === a.yd || (a.v ? 0 : t(lb, a)) : t(lb, a)) ? (a = mb(a)) ? a : D : ta(R, D, a);
}, "td");
var ud = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.M = a;
  this.first = b;
  this.ob = c;
  this.R = d;
  this.v = 65929452;
  this.$ = 8192;
}, "ud");
var S = /* @__PURE__ */ __name(function(a, b) {
  return b == null ? new qd(null, a, null, 1, null) : b != null && (b.v & 64 || y === b.Jb) ? new ud(null, a, b, null) : new ud(null, a, B(b), null);
}, "S");
var vd = /* @__PURE__ */ __name(function(a, b) {
  if (a.Ka === b.Ka) return 0;
  var c = pa(a.Ga);
  if (r(c ? b.Ga : c)) return -1;
  if (r(a.Ga)) {
    if (pa(b.Ga)) return 1;
    c = ja(a.Ga, b.Ga);
    return 0 === c ? ja(a.name, b.name) : c;
  }
  return ja(a.name, b.name);
}, "vd");
var T = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.Ga = a;
  this.name = b;
  this.Ka = c;
  this.Fb = d;
  this.v = 2153775105;
  this.$ = 4096;
}, "T");
var wd = /* @__PURE__ */ __name(function(a) {
  if (a != null && (a.$ & 4096 || y === a.Wc)) return a.Vb(null);
  throw Error(["Doesn't support namespace: ", x(a)].join(""));
}, "wd");
var xd = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.M = a;
  this.$b = b;
  this.s = c;
  this.R = d;
  this.v = 32374988;
  this.$ = 1;
}, "xd");
var yd = /* @__PURE__ */ __name(function(a) {
  a.$b != null && (a.s = a.$b.S ? a.$b.S() : a.$b.call(null), a.$b = null);
  return a.s;
}, "yd");
var zd = /* @__PURE__ */ __name(function(a) {
  this.ub = a;
  this.end = 0;
  this.v = 2;
  this.$ = 0;
}, "zd");
var Ad = /* @__PURE__ */ __name(function(a) {
  return new zd(Array(a));
}, "Ad");
var Bd = /* @__PURE__ */ __name(function(a, b, c) {
  this.o = a;
  this.Ba = b;
  this.end = c;
  this.v = 524306;
  this.$ = 0;
}, "Bd");
var Cd = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.ua = a;
  this.gb = b;
  this.M = c;
  this.R = d;
  this.v = 31850732;
  this.$ = 1536;
}, "Cd");
var Dd = /* @__PURE__ */ __name(function(a, b) {
  return xa(a) === 0 ? b : new Cd(a, b, null, null);
}, "Dd");
var Ed = /* @__PURE__ */ __name(function(a, b) {
  a.add(b);
}, "Ed");
var Uc = /* @__PURE__ */ __name(function(a) {
  var b = [];
  for (a = B(a); ; ) if (a != null) b.push(C(a)), a = G(a);
  else return b;
}, "Uc");
var Fd = /* @__PURE__ */ __name(function(a, b) {
  if (lc(b)) return H(b);
  var c = 0;
  for (b = B(b); ; ) if (b != null && c < a) c += 1, b = G(b);
  else return c;
}, "Fd");
var Gd = /* @__PURE__ */ __name(function(a) {
  return sb(a);
}, "Gd");
var Hd = /* @__PURE__ */ __name(function(a, b, c) {
  return tb(a, b, c);
}, "Hd");
var Id = /* @__PURE__ */ __name(function(a, b, c) {
  var d = B(c);
  if (b === 0) return a.S ? a.S() : a.call(null);
  c = Ea(d);
  var e = Fa(d);
  if (b === 1) return a.i ? a.i(c) : a.call(null, c);
  d = Ea(e);
  var f = Fa(e);
  if (b === 2) return a.j ? a.j(c, d) : a.call(null, c, d);
  e = Ea(f);
  var g = Fa(f);
  if (b === 3) return a.u ? a.u(c, d, e) : a.call(null, c, d, e);
  f = Ea(g);
  var h = Fa(g);
  if (b === 4) return a.ca ? a.ca(c, d, e, f) : a.call(null, c, d, e, f);
  g = Ea(h);
  var l = Fa(h);
  if (b === 5) return a.ea ? a.ea(c, d, e, f, g) : a.call(null, c, d, e, f, g);
  h = Ea(l);
  var n = Fa(l);
  if (b === 6) return a.Fa ? a.Fa(c, d, e, f, g, h) : a.call(null, c, d, e, f, g, h);
  l = Ea(n);
  var p = Fa(n);
  if (b === 7) return a.$a ? a.$a(c, d, e, f, g, h, l) : a.call(null, c, d, e, f, g, h, l);
  n = Ea(p);
  var q = Fa(p);
  if (b === 8) return a.Ma ? a.Ma(c, d, e, f, g, h, l, n) : a.call(null, c, d, e, f, g, h, l, n);
  p = Ea(q);
  var u = Fa(q);
  if (b === 9) return a.ab ? a.ab(c, d, e, f, g, h, l, n, p) : a.call(null, c, d, e, f, g, h, l, n, p);
  q = Ea(u);
  var w = Fa(u);
  if (b === 10) return a.Pa ? a.Pa(c, d, e, f, g, h, l, n, p, q) : a.call(null, c, d, e, f, g, h, l, n, p, q);
  u = Ea(w);
  var z = Fa(w);
  if (b === 11) return a.Qa ? a.Qa(c, d, e, f, g, h, l, n, p, q, u) : a.call(null, c, d, e, f, g, h, l, n, p, q, u);
  w = Ea(z);
  var E = Fa(z);
  if (b === 12) return a.Ra ? a.Ra(
    c,
    d,
    e,
    f,
    g,
    h,
    l,
    n,
    p,
    q,
    u,
    w
  ) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w);
  z = Ea(E);
  var F = Fa(E);
  if (b === 13) return a.Sa ? a.Sa(c, d, e, f, g, h, l, n, p, q, u, w, z) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w, z);
  E = Ea(F);
  var O = Fa(F);
  if (b === 14) return a.Ta ? a.Ta(c, d, e, f, g, h, l, n, p, q, u, w, z, E) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w, z, E);
  F = Ea(O);
  var P = Fa(O);
  if (b === 15) return a.Ua ? a.Ua(c, d, e, f, g, h, l, n, p, q, u, w, z, E, F) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F);
  O = Ea(P);
  var ha = Fa(P);
  if (b === 16) return a.Va ? a.Va(c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O) : a.call(
    null,
    c,
    d,
    e,
    f,
    g,
    h,
    l,
    n,
    p,
    q,
    u,
    w,
    z,
    E,
    F,
    O
  );
  P = Ea(ha);
  var ca = Fa(ha);
  if (b === 17) return a.Wa ? a.Wa(c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P);
  ha = Ea(ca);
  var Oa = Fa(ca);
  if (b === 18) return a.Xa ? a.Xa(c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha);
  ca = Ea(Oa);
  Oa = Fa(Oa);
  if (b === 19) return a.Ya ? a.Ya(c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca);
  var ce = Ea(Oa);
  Fa(Oa);
  if (b === 20) return a.Za ? a.Za(
    c,
    d,
    e,
    f,
    g,
    h,
    l,
    n,
    p,
    q,
    u,
    w,
    z,
    E,
    F,
    O,
    P,
    ha,
    ca,
    ce
  ) : a.call(null, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca, ce);
  throw Error("Only up to 20 arguments supported on functions");
}, "Id");
var Jd = /* @__PURE__ */ __name(function(a) {
  return a != null && (a.v & 128 || y === a.Wb) ? a.ta(null) : B(Xb(a));
}, "Jd");
var Ld = /* @__PURE__ */ __name(function(a, b, c) {
  return c == null ? a.i ? a.i(b) : a.call(a, b) : Kd(a, b, Ea(c), Jd(c));
}, "Ld");
var Kd = /* @__PURE__ */ __name(function(a, b, c, d) {
  return d == null ? a.j ? a.j(b, c) : a.call(a, b, c) : Md(a, b, c, Ea(d), Jd(d));
}, "Kd");
var Md = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  return e == null ? a.u ? a.u(b, c, d) : a.call(a, b, c, d) : Nd(a, b, c, d, Ea(e), Jd(e));
}, "Md");
var Nd = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  if (f == null) return a.ca ? a.ca(b, c, d, e) : a.call(a, b, c, d, e);
  var g = Ea(f), h = G(f);
  if (h == null) return a.ea ? a.ea(b, c, d, e, g) : a.call(a, b, c, d, e, g);
  f = Ea(h);
  var l = G(h);
  if (l == null) return a.Fa ? a.Fa(b, c, d, e, g, f) : a.call(a, b, c, d, e, g, f);
  h = Ea(l);
  var n = G(l);
  if (n == null) return a.$a ? a.$a(b, c, d, e, g, f, h) : a.call(a, b, c, d, e, g, f, h);
  l = Ea(n);
  var p = G(n);
  if (p == null) return a.Ma ? a.Ma(b, c, d, e, g, f, h, l) : a.call(a, b, c, d, e, g, f, h, l);
  n = Ea(p);
  var q = G(p);
  if (q == null) return a.ab ? a.ab(b, c, d, e, g, f, h, l, n) : a.call(a, b, c, d, e, g, f, h, l, n);
  p = Ea(q);
  var u = G(q);
  if (u == null) return a.Pa ? a.Pa(b, c, d, e, g, f, h, l, n, p) : a.call(a, b, c, d, e, g, f, h, l, n, p);
  q = Ea(u);
  var w = G(u);
  if (w == null) return a.Qa ? a.Qa(b, c, d, e, g, f, h, l, n, p, q) : a.call(a, b, c, d, e, g, f, h, l, n, p, q);
  u = Ea(w);
  var z = G(w);
  if (z == null) return a.Ra ? a.Ra(b, c, d, e, g, f, h, l, n, p, q, u) : a.call(a, b, c, d, e, g, f, h, l, n, p, q, u);
  w = Ea(z);
  var E = G(z);
  if (E == null) return a.Sa ? a.Sa(b, c, d, e, g, f, h, l, n, p, q, u, w) : a.call(a, b, c, d, e, g, f, h, l, n, p, q, u, w);
  z = Ea(E);
  var F = G(E);
  if (F == null) return a.Ta ? a.Ta(b, c, d, e, g, f, h, l, n, p, q, u, w, z) : a.call(
    a,
    b,
    c,
    d,
    e,
    g,
    f,
    h,
    l,
    n,
    p,
    q,
    u,
    w,
    z
  );
  E = Ea(F);
  var O = G(F);
  if (O == null) return a.Ua ? a.Ua(b, c, d, e, g, f, h, l, n, p, q, u, w, z, E) : a.call(a, b, c, d, e, g, f, h, l, n, p, q, u, w, z, E);
  F = Ea(O);
  var P = G(O);
  if (P == null) return a.Va ? a.Va(b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F) : a.call(a, b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F);
  O = Ea(P);
  var ha = G(P);
  if (ha == null) return a.Wa ? a.Wa(b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O) : a.call(a, b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O);
  P = Ea(ha);
  var ca = G(ha);
  if (ca == null) return a.Xa ? a.Xa(b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O, P) : a.call(
    a,
    b,
    c,
    d,
    e,
    g,
    f,
    h,
    l,
    n,
    p,
    q,
    u,
    w,
    z,
    E,
    F,
    O,
    P
  );
  ha = Ea(ca);
  var Oa = G(ca);
  if (Oa == null) return a.Ya ? a.Ya(b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O, P, ha) : a.call(a, b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O, P, ha);
  ca = Ea(Oa);
  Oa = G(Oa);
  if (Oa == null) return a.Za ? a.Za(b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca) : a.call(a, b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca);
  b = [b, c, d, e, g, f, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca];
  for (c = Oa; ; ) if (c) b.push(Ea(c)), c = G(c);
  else break;
  return a.apply(a, b);
}, "Nd");
var Td = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 2:
      return Od(arguments[0], arguments[1]);
    case 3:
      return Pd(
        arguments[0],
        arguments[1],
        arguments[2]
      );
    case 4:
      return Qd(arguments[0], arguments[1], arguments[2], arguments[3]);
    case 5:
      return Rd(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4]);
    default:
      for (var b = [], c = arguments.length, d = 0; ; ) if (d < c) b.push(arguments[d]), d += 1;
      else break;
      return Sd(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4], 5 < b.length ? new A(b.slice(5), 0, null) : null);
  }
}, "Td");
var Od = /* @__PURE__ */ __name(function(a, b) {
  if (a.W) {
    var c = a.aa, d = Fd(c + 1, b);
    return d <= c ? Id(a, d, b) : a.W(b);
  }
  b = B(b);
  return b == null ? a.S ? a.S() : a.call(a) : Ld(a, Ea(b), Jd(b));
}, "Od");
var Pd = /* @__PURE__ */ __name(function(a, b, c) {
  if (a.W) {
    b = S(b, c);
    var d = a.aa;
    c = Fd(d, c) + 1;
    return c <= d ? Id(a, c, b) : a.W(b);
  }
  return Ld(a, b, B(c));
}, "Pd");
var Qd = /* @__PURE__ */ __name(function(a, b, c, d) {
  return a.W ? (b = S(b, S(c, d)), c = a.aa, d = 2 + Fd(c - 1, d), d <= c ? Id(a, d, b) : a.W(b)) : Kd(a, b, c, B(d));
}, "Qd");
var Rd = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  return a.W ? (b = S(b, S(c, S(d, e))), c = a.aa, e = 3 + Fd(c - 2, e), e <= c ? Id(a, e, b) : a.W(b)) : Md(a, b, c, d, B(e));
}, "Rd");
var Sd = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  return a.W ? (f = Ud(f), b = S(b, S(c, S(d, S(e, f)))), c = a.aa, f = 4 + Fd(c - 3, f), f <= c ? Id(a, f, b) : a.W(b)) : Nd(a, b, c, d, e, Ud(f));
}, "Sd");
var U = /* @__PURE__ */ __name(function(a) {
  return a != null && (a.v & 64 || y === a.Jb) ? G(a) ? Vd(Uc(a)) : B(a) ? C(a) : Wd : a;
}, "U");
var Xd = /* @__PURE__ */ __name(function(a, b) {
  return !I.j(a, b);
}, "Xd");
var Yd = /* @__PURE__ */ __name(function(a) {
  return B(a) ? a : null;
}, "Yd");
var Zd = /* @__PURE__ */ __name(function(a) {
  this.kd = a;
  this.v = 393216;
  this.$ = 0;
}, "Zd");
var ae = /* @__PURE__ */ __name(function(a) {
  this.Qb = $d;
  this.tb = a;
}, "ae");
var be = /* @__PURE__ */ __name(function(a, b) {
  for (; ; ) {
    if (B(b) == null) return true;
    var c = C(b);
    c = a.i ? a.i(c) : a.call(null, c);
    if (r(c)) b = G(b);
    else return false;
  }
}, "be");
var de = /* @__PURE__ */ __name(function(a, b) {
  for (; ; ) if (b = B(b)) {
    var c = C(b);
    c = a.i ? a.i(c) : a.call(null, c);
    if (r(c)) return c;
    b = G(b);
  } else return null;
}, "de");
var ee = /* @__PURE__ */ __name(function(a) {
  if (Oc(a)) return (a & 1) === 0;
  throw Error([
    "Argument must be an integer: ",
    x(a)
  ].join(""));
}, "ee");
var fe = /* @__PURE__ */ __name(function(a) {
  return (function() {
    function b(g, h) {
      return pa(a.j ? a.j(g, h) : a.call(null, g, h));
    }
    __name(b, "b");
    function c(g) {
      return pa(a.i ? a.i(g) : a.call(null, g));
    }
    __name(c, "c");
    function d() {
      return pa(a.S ? a.S() : a.call(null));
    }
    __name(d, "d");
    var e = null, f = (function() {
      function g(l, n, p) {
        var q = null;
        if (arguments.length > 2) {
          q = 0;
          for (var u = Array(arguments.length - 2); q < u.length; ) u[q] = arguments[q + 2], ++q;
          q = new A(u, 0, null);
        }
        return h.call(this, l, n, q);
      }
      __name(g, "g");
      function h(l, n, p) {
        return pa(Qd(a, l, n, p));
      }
      __name(h, "h");
      g.aa = 2;
      g.W = function(l) {
        var n = C(l);
        l = G(l);
        var p = C(l);
        l = Xb(l);
        return h(n, p, l);
      };
      g.J = h;
      return g;
    })();
    e = /* @__PURE__ */ __name(function(g, h, l) {
      switch (arguments.length) {
        case 0:
          return d.call(this);
        case 1:
          return c.call(this, g);
        case 2:
          return b.call(this, g, h);
        default:
          var n = null;
          if (arguments.length > 2) {
            n = 0;
            for (var p = Array(arguments.length - 2); n < p.length; ) p[n] = arguments[n + 2], ++n;
            n = new A(p, 0, null);
          }
          return f.J(g, h, n);
      }
      throw Error("Invalid arity: " + arguments.length);
    }, "e");
    e.aa = 2;
    e.W = f.W;
    e.S = d;
    e.i = c;
    e.j = b;
    e.J = f.J;
    return e;
  })();
}, "fe");
var ge = /* @__PURE__ */ __name(function(a) {
  return (function() {
    function b(c) {
      if (arguments.length > 0) for (var d = 0, e = Array(arguments.length - 0); d < e.length; ) e[d] = arguments[d + 0], ++d;
      return a;
    }
    __name(b, "b");
    b.aa = 0;
    b.W = function(c) {
      B(c);
      return a;
    };
    b.J = function() {
      return a;
    };
    return b;
  })();
}, "ge");
var ie = /* @__PURE__ */ __name(function() {
  var a = he;
  return (function() {
    function b(h, l, n) {
      return a.ca ? a.ca(true, h, l, n) : a.call(null, true, h, l, n);
    }
    __name(b, "b");
    function c(h, l) {
      return a.u ? a.u(true, h, l) : a.call(null, true, h, l);
    }
    __name(c, "c");
    function d(h) {
      return a.j ? a.j(true, h) : a.call(null, true, h);
    }
    __name(d, "d");
    function e() {
      return a.i ? a.i(true) : a.call(null, true);
    }
    __name(e, "e");
    var f = null, g = (function() {
      function h(n, p, q, u) {
        var w = null;
        if (arguments.length > 3) {
          w = 0;
          for (var z = Array(arguments.length - 3); w < z.length; ) z[w] = arguments[w + 3], ++w;
          w = new A(z, 0, null);
        }
        return l.call(this, n, p, q, w);
      }
      __name(h, "h");
      function l(n, p, q, u) {
        return Sd(a, true, n, p, q, M([u]));
      }
      __name(l, "l");
      h.aa = 3;
      h.W = function(n) {
        var p = C(n);
        n = G(n);
        var q = C(n);
        n = G(n);
        var u = C(n);
        n = Xb(n);
        return l(p, q, u, n);
      };
      h.J = l;
      return h;
    })();
    f = /* @__PURE__ */ __name(function(h, l, n, p) {
      switch (arguments.length) {
        case 0:
          return e.call(this);
        case 1:
          return d.call(this, h);
        case 2:
          return c.call(this, h, l);
        case 3:
          return b.call(this, h, l, n);
        default:
          var q = null;
          if (arguments.length > 3) {
            q = 0;
            for (var u = Array(arguments.length - 3); q < u.length; ) u[q] = arguments[q + 3], ++q;
            q = new A(u, 0, null);
          }
          return g.J(h, l, n, q);
      }
      throw Error("Invalid arity: " + arguments.length);
    }, "f");
    f.aa = 3;
    f.W = g.W;
    f.S = e;
    f.i = d;
    f.j = c;
    f.u = b;
    f.J = g.J;
    return f;
  })();
}, "ie");
var je = /* @__PURE__ */ __name(function(a) {
  return (function() {
    function b(g, h, l) {
      g = g == null ? a : g;
      return R.u ? R.u(g, h, l) : R.call(null, g, h, l);
    }
    __name(b, "b");
    function c(g, h) {
      g = g == null ? a : g;
      return R.j ? R.j(g, h) : R.call(null, g, h);
    }
    __name(c, "c");
    function d(g) {
      g = g == null ? a : g;
      return R.i ? R.i(g) : R.call(null, g);
    }
    __name(d, "d");
    var e = null, f = (function() {
      function g(l, n, p, q) {
        var u = null;
        if (arguments.length > 3) {
          u = 0;
          for (var w = Array(arguments.length - 3); u < w.length; ) w[u] = arguments[u + 3], ++u;
          u = new A(w, 0, null);
        }
        return h.call(this, l, n, p, u);
      }
      __name(g, "g");
      function h(l, n, p, q) {
        return Rd(R, l == null ? a : l, n, p, q);
      }
      __name(h, "h");
      g.aa = 3;
      g.W = function(l) {
        var n = C(l);
        l = G(l);
        var p = C(l);
        l = G(l);
        var q = C(l);
        l = Xb(l);
        return h(n, p, q, l);
      };
      g.J = h;
      return g;
    })();
    e = /* @__PURE__ */ __name(function(g, h, l, n) {
      switch (arguments.length) {
        case 1:
          return d.call(this, g);
        case 2:
          return c.call(this, g, h);
        case 3:
          return b.call(this, g, h, l);
        default:
          var p = null;
          if (arguments.length > 3) {
            p = 0;
            for (var q = Array(arguments.length - 3); p < q.length; ) q[p] = arguments[p + 3], ++p;
            p = new A(q, 0, null);
          }
          return f.J(g, h, l, p);
      }
      throw Error("Invalid arity: " + arguments.length);
    }, "e");
    e.aa = 3;
    e.W = f.W;
    e.i = d;
    e.j = c;
    e.u = b;
    e.J = f.J;
    return e;
  })();
}, "je");
var le = /* @__PURE__ */ __name(function(a) {
  return function(b) {
    var c = ke.i ? ke.i(-1) : ke.call(null, -1);
    return (function() {
      function d(h, l) {
        var n = Cb(c, Ya(c) + 1);
        l = a.j ? a.j(n, l) : a.call(null, n, l);
        return b.j ? b.j(h, l) : b.call(null, h, l);
      }
      __name(d, "d");
      function e(h) {
        return b.i ? b.i(h) : b.call(null, h);
      }
      __name(e, "e");
      function f() {
        return b.S ? b.S() : b.call(null);
      }
      __name(f, "f");
      var g = null;
      g = /* @__PURE__ */ __name(function(h, l) {
        switch (arguments.length) {
          case 0:
            return f.call(this);
          case 1:
            return e.call(this, h);
          case 2:
            return d.call(this, h, l);
        }
        throw Error("Invalid arity: " + arguments.length);
      }, "g");
      g.S = f;
      g.i = e;
      g.j = d;
      return g;
    })();
  };
}, "le");
var me = /* @__PURE__ */ __name(function(a, b) {
  return (/* @__PURE__ */ __name(function f(d, e) {
    return new xd(
      null,
      function() {
        var g = B(e);
        if (g) {
          if (Kc(g)) {
            for (var h = xb(g), l = H(h), n = Ad(l), p = 0; ; ) if (p < l) Ed(n, (function() {
              var q = d + p, u = vc(h, p);
              return a.j ? a.j(q, u) : a.call(null, q, u);
            })()), p += 1;
            else break;
            return Dd(n.ua(), f(d + l, yb(g)));
          }
          return S((function() {
            var q = C(g);
            return a.j ? a.j(d, q) : a.call(null, d, q);
          })(), f(d + 1, Xb(g)));
        }
        return null;
      },
      null,
      null
    );
  }, "f"))(0, b);
}, "me");
var ne = /* @__PURE__ */ __name(function(a) {
  return function(b) {
    return (function() {
      function c(g, h) {
        h = a.i ? a.i(h) : a.call(null, h);
        return h == null ? g : b.j ? b.j(g, h) : b.call(null, g, h);
      }
      __name(c, "c");
      function d(g) {
        return b.i ? b.i(g) : b.call(null, g);
      }
      __name(d, "d");
      function e() {
        return b.S ? b.S() : b.call(null);
      }
      __name(e, "e");
      var f = null;
      f = /* @__PURE__ */ __name(function(g, h) {
        switch (arguments.length) {
          case 0:
            return e.call(this);
          case 1:
            return d.call(this, g);
          case 2:
            return c.call(this, g, h);
        }
        throw Error("Invalid arity: " + arguments.length);
      }, "f");
      f.S = e;
      f.i = d;
      f.j = c;
      return f;
    })();
  };
}, "ne");
var oe = /* @__PURE__ */ __name(function(a, b) {
  return new xd(
    null,
    function() {
      var c = B(b);
      if (c) {
        if (Kc(c)) {
          for (var d = xb(c), e = H(d), f = Ad(e), g = 0; ; ) if (g < e) {
            var h = (function() {
              var l = vc(d, g);
              return a.i ? a.i(l) : a.call(null, l);
            })();
            h != null && f.add(h);
            g += 1;
          } else break;
          return Dd(f.ua(), oe(a, yb(c)));
        }
        e = (function() {
          var l = C(c);
          return a.i ? a.i(l) : a.call(null, l);
        })();
        return e == null ? oe(a, Xb(c)) : S(e, oe(a, Xb(c)));
      }
      return null;
    },
    null,
    null
  );
}, "oe");
var pe = /* @__PURE__ */ __name(function(a) {
  this.state = a;
  this.Lc = this.nd = this.M = null;
  this.$ = 16386;
  this.v = 6455296;
}, "pe");
var qe = /* @__PURE__ */ __name(function(a) {
  return new pe(a);
}, "qe");
var re = /* @__PURE__ */ __name(function(a, b) {
  if (a instanceof pe) {
    var c = a.nd;
    if (c != null && !r(c.i ? c.i(b) : c.call(null, b))) throw Error("Validator rejected reference state");
    c = a.state;
    a.state = b;
    if (a.Lc != null) a: for (var d = B(a.Lc), e = null, f = 0, g = 0; ; ) if (g < f) {
      var h = e.na(null, g), l = N(h, 0, null);
      h = N(h, 1, null);
      h.ca ? h.ca(l, a, c, b) : h.call(null, l, a, c, b);
      g += 1;
    } else if (d = B(d)) Kc(d) ? (e = xb(d), d = yb(d), l = e, f = H(e), e = l) : (e = C(d), l = N(e, 0, null), h = N(e, 1, null), h.ca ? h.ca(l, a, c, b) : h.call(null, l, a, c, b), d = G(d), e = null, f = 0), g = 0;
    else break a;
    return b;
  }
  return Bb(a, b);
}, "re");
var se = /* @__PURE__ */ __name(function(a) {
  this.state = a;
  this.v = 32768;
  this.$ = 0;
}, "se");
var ke = /* @__PURE__ */ __name(function(a) {
  return new se(a);
}, "ke");
var te = /* @__PURE__ */ __name(function(a, b) {
  return new xd(null, function() {
    if (a > 0) {
      var c = B(b);
      return c ? S(C(c), te(a - 1, Xb(c))) : null;
    }
    return null;
  }, null, null);
}, "te");
var ue = /* @__PURE__ */ __name(function(a, b) {
  if (b != null && (b.$ & 262144 || y === b.qd)) {
    var c = a > 0 ? b.mb(null, Math.ceil(a)) : B(b);
    return r(c) ? c : D;
  }
  return new xd(null, function() {
    a: {
      var d = a;
      for (var e = b; ; ) if (e = B(e), d > 0 && e) --d, e = Xb(e);
      else {
        d = e;
        break a;
      }
      d = void 0;
    }
    return d;
  }, null, null);
}, "ue");
var ve = /* @__PURE__ */ __name(function(a) {
  return V.u(function(b) {
    return b;
  }, a, ue(2, a));
}, "ve");
var we = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.M = a;
  this.count = b;
  this.ba = c;
  this.next = d;
  this.R = null;
  this.v = 32374988;
  this.$ = 262145;
}, "we");
var xe = /* @__PURE__ */ __name(function(a) {
  return new we(null, -1, a, null);
}, "xe");
var ye = /* @__PURE__ */ __name(function(a, b) {
  return a > 0 ? new we(null, a, b, null) : D;
}, "ye");
var Ae = /* @__PURE__ */ __name(function(a, b) {
  return Od(ze, Pd(V, a, b));
}, "Ae");
var Be = /* @__PURE__ */ __name(function(a) {
  return function(b) {
    return (function() {
      function c(g, h) {
        return r(a.i ? a.i(h) : a.call(null, h)) ? b.j ? b.j(g, h) : b.call(null, g, h) : g;
      }
      __name(c, "c");
      function d(g) {
        return b.i ? b.i(g) : b.call(null, g);
      }
      __name(d, "d");
      function e() {
        return b.S ? b.S() : b.call(null);
      }
      __name(e, "e");
      var f = null;
      f = /* @__PURE__ */ __name(function(g, h) {
        switch (arguments.length) {
          case 0:
            return e.call(this);
          case 1:
            return d.call(this, g);
          case 2:
            return c.call(this, g, h);
        }
        throw Error("Invalid arity: " + arguments.length);
      }, "f");
      f.S = e;
      f.i = d;
      f.j = c;
      return f;
    })();
  };
}, "Be");
var Ce = /* @__PURE__ */ __name(function(a, b) {
  return new xd(null, function() {
    var c = B(b);
    if (c) {
      if (Kc(c)) {
        for (var d = xb(c), e = H(d), f = Ad(e), g = 0; ; ) if (g < e) {
          var h = vc(d, g);
          h = a.i ? a.i(h) : a.call(null, h);
          if (r(h)) {
            h = f;
            var l = vc(d, g);
            h.add(l);
          }
          g += 1;
        } else break;
        return Dd(f.ua(), Ce(a, yb(c)));
      }
      d = C(c);
      c = Xb(c);
      return r(a.i ? a.i(d) : a.call(null, d)) ? S(d, Ce(a, c)) : Ce(a, c);
    }
    return null;
  }, null, null);
}, "Ce");
var De = /* @__PURE__ */ __name(function(a, b) {
  return Ce(
    fe(a),
    b
  );
}, "De");
var Fe = /* @__PURE__ */ __name(function(a, b) {
  return Gd(ta(function(c, d) {
    d = a.i ? a.i(d) : a.call(null, d);
    return rb(c, d);
  }, qb(Ee), b));
}, "Fe");
var Ge = /* @__PURE__ */ __name(function(a, b) {
  return Gd(ta(function(c, d) {
    return r(a.i ? a.i(d) : a.call(null, d)) ? rb(c, d) : c;
  }, qb(Ee), b));
}, "Ge");
var He = /* @__PURE__ */ __name(function(a, b) {
  for (b = B(b); ; ) {
    if (b == null) return a;
    a = Q(a, C(b));
    b = G(b);
  }
}, "He");
var Ie = /* @__PURE__ */ __name(function(a, b, c) {
  var d = Pc;
  for (b = B(b); ; ) if (b != null) {
    a = xc(a, C(b), d);
    if (d === a) return c;
    b = G(b);
  } else return a;
}, "Ie");
var Ke = /* @__PURE__ */ __name(function(a, b, c) {
  var d = Je.u, e = Q(a, b);
  c = c.i ? c.i(e) : c.call(null, e);
  return d.call(Je, a, b, c);
}, "Ke");
var Le = /* @__PURE__ */ __name(function(a, b, c, d) {
  var e = Je.u, f = Q(a, b);
  c = c.j ? c.j(f, d) : c.call(null, f, d);
  return e.call(Je, a, b, c);
}, "Le");
var Me = /* @__PURE__ */ __name(function(a, b) {
  this.la = a;
  this.o = b;
}, "Me");
var Ne = /* @__PURE__ */ __name(function(a) {
  return new Me(a, [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]);
}, "Ne");
var Oe = /* @__PURE__ */ __name(function(a) {
  return new Me(a.la, sa(a.o));
}, "Oe");
var Pe = /* @__PURE__ */ __name(function(a) {
  a = a.I;
  return a < 32 ? 0 : a - 1 >>> 5 << 5;
}, "Pe");
var Qe = /* @__PURE__ */ __name(function(a, b, c) {
  for (; ; ) {
    if (b === 0) return c;
    var d = Ne(a);
    d.o[0] = c;
    c = d;
    b -= 5;
  }
}, "Qe");
var Re = /* @__PURE__ */ __name(function(a, b) {
  throw Error([
    "No item ",
    x(a),
    " in vector of length ",
    x(b)
  ].join(""));
}, "Re");
var Se = /* @__PURE__ */ __name(function(a, b) {
  if (b >= Pe(a)) return a.Ha;
  var c = a.root;
  for (a = a.shift; ; ) if (a > 0) {
    var d = a - 5;
    c = c.o[b >>> a & 31];
    a = d;
  } else return c.o;
}, "Se");
var Te = /* @__PURE__ */ __name(function(a, b) {
  return 0 <= b && b < a.I ? Se(a, b) : Re(b, a.I);
}, "Te");
var Ue = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  this.O = a;
  this.sc = b;
  this.o = c;
  this.ya = d;
  this.start = e;
  this.end = f;
}, "Ue");
var Ve = /* @__PURE__ */ __name(function(a, b, c) {
  return new Ue(b, b - b % 32, b < H(a) ? Se(a, b) : null, a, b, c);
}, "Ve");
var Xe = /* @__PURE__ */ __name(function(a, b, c, d) {
  return c < d ? We(a, b, nc(a, c), c + 1, d) : b.S ? b.S() : b.call(null);
}, "Xe");
var We = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  var f = c;
  c = d;
  for (d = Se(a, d); ; ) if (c < e) {
    var g = c & 31;
    d = g === 0 ? Se(a, c) : d;
    g = d[g];
    f = b.j ? b.j(f, g) : b.call(null, f, g);
    if (dc(f)) return Ya(f);
    c += 1;
  } else return f;
}, "We");
var W = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  this.M = a;
  this.I = b;
  this.shift = c;
  this.root = d;
  this.Ha = e;
  this.R = f;
  this.v = 167666463;
  this.$ = 401412;
}, "W");
var Ye = /* @__PURE__ */ __name(function(a, b) {
  var c = a.length;
  a = b ? a : sa(a);
  if (c < 32) return new W(null, c, 5, X, a, null);
  b = 32;
  for (var d = new W(null, 32, 5, X, a.slice(0, 32), null).Hb(null); ; ) if (b < c) {
    var e = b + 1;
    d = rb(d, a[b]);
    b = e;
  } else return sb(d);
}, "Ye");
var bf = /* @__PURE__ */ __name(function(a) {
  return r(Ze.i ? Ze.i(a) : Ze.call(null, a)) ? new W(null, 2, 5, X, [$e.i ? $e.i(a) : $e.call(null, a), af.i ? af.i(a) : af.call(null, a)], null) : Jc(a) ? Bc(a, null) : r(oa(a)) ? Ye(a, true) : sb(ta(rb, qb(Ee), a));
}, "bf");
var cf = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  this.Ca = a;
  this.node = b;
  this.O = c;
  this.Ba = d;
  this.M = e;
  this.R = null;
  this.v = 32375022;
  this.$ = 263680;
}, "cf");
var ff = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 3:
      var b = arguments[0], c = arguments[1], d = arguments[2];
      return new cf(b, Te(b, c), c, d, null);
    case 4:
      return df(arguments[0], arguments[1], arguments[2], arguments[3]);
    case 5:
      return ef(
        arguments[0],
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4]
      );
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "ff");
var df = /* @__PURE__ */ __name(function(a, b, c, d) {
  return new cf(a, b, c, d, null);
}, "df");
var ef = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  return new cf(a, b, c, d, e);
}, "ef");
var gf = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  this.M = a;
  this.ya = b;
  this.start = c;
  this.end = d;
  this.R = e;
  this.v = 167666463;
  this.$ = 139264;
}, "gf");
var hf = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  for (; ; ) if (b instanceof gf) c = b.start + c, d = b.start + d, b = b.ya;
  else {
    if (!Jc(b)) throw Error("v must satisfy IVector");
    if (c < 0 || d < c || d > H(b)) throw Error("Index out of bounds");
    return new gf(
      a,
      b,
      c,
      d,
      e
    );
  }
}, "hf");
var jf = /* @__PURE__ */ __name(function(a, b, c) {
  return hf(null, a, b | 0, c | 0, null);
}, "jf");
var kf = /* @__PURE__ */ __name(function(a, b) {
  return a === b.la ? b : new Me(a, sa(b.o));
}, "kf");
var lf = /* @__PURE__ */ __name(function(a) {
  return new Me({}, sa(a.o));
}, "lf");
var mf = /* @__PURE__ */ __name(function(a) {
  var b = [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
  Lc(a, 0, b, 0, a.length);
  return b;
}, "mf");
var nf = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.I = a;
  this.shift = b;
  this.root = c;
  this.Ha = d;
  this.$ = 88;
  this.v = 275;
}, "nf");
var of = /* @__PURE__ */ __name(function(a, b, c) {
  if (a.root.la) {
    if (0 <= b && b < a.I) {
      if (Pe(a) <= b) a.Ha[b & 31] = c;
      else {
        var d = (/* @__PURE__ */ __name(function h(f, g) {
          g = kf(a.root.la, g);
          if (f === 0) g.o[b & 31] = c;
          else {
            var l = b >>> f & 31;
            f = h(f - 5, g.o[l]);
            g.o[l] = f;
          }
          return g;
        }, "h"))(a.shift, a.root);
        a.root = d;
      }
      return a;
    }
    if (b === a.I) return a.Lb(null, c);
    throw Error(["Index ", x(b), " out of bounds for TransientVector of length", x(a.I)].join(""));
  }
  throw Error("assoc! after persistent!");
}, "of");
var pf = /* @__PURE__ */ __name(function(a, b) {
  this.Nb = a;
  this.fc = b;
}, "pf");
var qf = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.M = a;
  this.La = b;
  this.Oa = c;
  this.R = d;
  this.v = 31850700;
  this.$ = 0;
}, "qf");
var rf = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  this.M = a;
  this.count = b;
  this.La = c;
  this.Oa = d;
  this.R = e;
  this.$ = 139264;
  this.v = 31858766;
}, "rf");
var sf = /* @__PURE__ */ __name(function() {
  this.v = 2097152;
  this.$ = 0;
}, "sf");
var uf = /* @__PURE__ */ __name(function(a, b) {
  return Nc(Hc(b) && !Ic(b) ? H(a) === H(b) ? (a != null ? a.v & 1048576 || y === a.Sc || (a.v ? 0 : t(cb, a)) : t(cb, a)) ? ed(function(c, d, e) {
    return I.j(xc(b, d, tf), e) ? true : new cc();
  }, true, a) : be(function(c) {
    return I.j(xc(b, C(c), tf), sc(c));
  }, a) : null : null);
}, "uf");
var vf = /* @__PURE__ */ __name(function(a) {
  this.s = a;
}, "vf");
var wf = /* @__PURE__ */ __name(function(a) {
  return new vf(B(a));
}, "wf");
var xf = /* @__PURE__ */ __name(function(a) {
  this.s = a;
}, "xf");
var yf = /* @__PURE__ */ __name(function(a, b) {
  if (b instanceof T) a: {
    var c = a.length;
    b = b.Ka;
    for (var d = 0; ; ) {
      if (c <= d) {
        a = -1;
        break a;
      }
      if (a[d] instanceof T && b === a[d].Ka) {
        a = d;
        break a;
      }
      d += 2;
    }
    a = void 0;
  }
  else if (typeof b === "string" || typeof b === "number") a: {
    c = a.length;
    for (d = 0; ; ) {
      if (c <= d) {
        a = -1;
        break a;
      }
      if (b === a[d]) {
        a = d;
        break a;
      }
      d += 2;
    }
    a = void 0;
  }
  else if (b instanceof Tb) a: {
    c = a.length;
    b = b.kb;
    for (d = 0; ; ) {
      if (c <= d) {
        a = -1;
        break a;
      }
      if (a[d] instanceof Tb && b === a[d].kb) {
        a = d;
        break a;
      }
      d += 2;
    }
    a = void 0;
  }
  else if (b == null) a: {
    b = a.length;
    for (c = 0; ; ) {
      if (b <= c) {
        a = -1;
        break a;
      }
      if (a[c] == null) {
        a = c;
        break a;
      }
      c += 2;
    }
    a = void 0;
  }
  else a: {
    c = a.length;
    for (d = 0; ; ) {
      if (c <= d) {
        a = -1;
        break a;
      }
      if (I.j(b, a[d])) {
        a = d;
        break a;
      }
      d += 2;
    }
    a = void 0;
  }
  return a;
}, "yf");
var zf = /* @__PURE__ */ __name(function(a, b) {
  this.key = a;
  this.ba = b;
  this.R = null;
  this.v = 166619935;
  this.$ = 0;
}, "zf");
var Ze = /* @__PURE__ */ __name(function(a) {
  return a != null ? a.v & 2048 || y === a.wd ? true : false : false;
}, "Ze");
var Af = /* @__PURE__ */ __name(function(a, b, c) {
  this.o = a;
  this.O = b;
  this.jb = c;
  this.v = 32374990;
  this.$ = 262144;
}, "Af");
var Bf = /* @__PURE__ */ __name(function(a, b) {
  this.o = a;
  this.O = 0;
  this.I = b;
}, "Bf");
var Y = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.M = a;
  this.I = b;
  this.o = c;
  this.R = d;
  this.v = 16647951;
  this.$ = 401412;
}, "Y");
var Cf = /* @__PURE__ */ __name(function(a, b) {
  return a === b ? true : a === b || a instanceof T && b instanceof T && a.Ka === b.Ka ? true : I.j(a, b);
}, "Cf");
var Df = /* @__PURE__ */ __name(function(a) {
  for (var b = 0, c = 0; ; ) if (b < a.length) {
    var d;
    a: {
      for (d = 0; ; ) if (d < b) {
        var e = Cf(a[b], a[d]);
        if (e) {
          d = e;
          break a;
        }
        d = 2 + d;
      } else {
        d = false;
        break a;
      }
      d = void 0;
    }
    c = d ? c : c + 2;
    b = 2 + b;
  } else return c;
}, "Df");
var Ef = /* @__PURE__ */ __name(function(a, b) {
  var c = a.length - 1;
  b = B(b);
  var d = Array(c + 2 * H(b));
  for (a = Lc(a, 0, d, 0, c); ; ) if (b) d = C(b), a[c] = Qa(d), a[c + 1] = Ra(d), c = 2 + c, b = G(b);
  else return a;
}, "Ef");
var Vd = /* @__PURE__ */ __name(function(a) {
  var b = a.length, c = 1 === (b & 1), d;
  if (!(d = c)) a: {
    for (d = 0; ; ) if (d < a.length) {
      var e;
      b: {
        for (e = 0; ; ) if (e < d) {
          var f = Cf(a[d], a[e]);
          if (f) {
            e = f;
            break b;
          }
          e = 2 + e;
        } else {
          e = false;
          break b;
        }
        e = void 0;
      }
      if (e) {
        d = e;
        break a;
      }
      d = 2 + d;
    } else {
      d = false;
      break a;
    }
    d = void 0;
  }
  return d ? Ff(a, c) : new Y(null, b / 2, a, null);
}, "Vd");
var Ff = /* @__PURE__ */ __name(function(a, b) {
  var c = b ? Ef(a, Gf.j(Wd, a[a.length - 1])) : a;
  a = Df(c);
  var d = c.length;
  if (a < d) {
    a = Array(a);
    for (var e = 0, f = 0; ; ) if (e < d) (function() {
      for (var g = 0; ; ) if (g < f) {
        var h = Cf(c[e], c[g]);
        if (h) return h;
        g = 2 + g;
      } else return false;
    })() ? (b = f, e = 2 + e, f = b) : (b = (function() {
      for (var g = d - 2; ; ) if (g >= e) {
        if (Cf(c[e], c[g])) return g;
        g -= 2;
      } else return g;
    })(), a[f] = c[e], a[f + 1] = c[b + 1], b = 2 + f, e = 2 + e, f = b);
    else break;
    return new Y(null, a.length / 2, a, null);
  }
  return new Y(
    null,
    c.length / 2,
    c,
    null
  );
}, "Ff");
var Hf = /* @__PURE__ */ __name(function(a, b) {
  this.Mb = {};
  this.Cb = a;
  this.o = b;
  this.v = 259;
  this.$ = 56;
}, "Hf");
var Jf = /* @__PURE__ */ __name(function(a, b) {
  for (var c = qb(If), d = 0; ; ) if (d < a) c = tb(c, b[d], b[d + 1]), d += 2;
  else return c;
}, "Jf");
var Kf = /* @__PURE__ */ __name(function() {
  this.ba = false;
}, "Kf");
var Lf = /* @__PURE__ */ __name(function(a, b, c) {
  a = sa(a);
  a[b] = c;
  return a;
}, "Lf");
var Mf = /* @__PURE__ */ __name(function(a, b) {
  var c = Array(a.length - 2);
  Lc(a, 0, c, 0, 2 * b);
  Lc(a, 2 * (b + 1), c, 2 * b, c.length - 2 * b);
  return c;
}, "Mf");
var Nf = /* @__PURE__ */ __name(function(a, b, c, d) {
  a = a.Bb(b);
  a.o[c] = d;
  return a;
}, "Nf");
var Of = /* @__PURE__ */ __name(function(a, b, c) {
  for (var d = a.length, e = 0, f = c; ; ) if (e < d) {
    c = a[e];
    if (c != null) {
      var g = a[e + 1];
      c = b.u ? b.u(f, c, g) : b.call(null, f, c, g);
    } else c = a[e + 1], c = c != null ? c.dc(b, f) : f;
    if (dc(c)) return c;
    e += 2;
    f = c;
  } else return f;
}, "Of");
var Pf = /* @__PURE__ */ __name(function(a) {
  this.o = a;
  this.O = 0;
  this.hb = this.ec = null;
}, "Pf");
var Qf = /* @__PURE__ */ __name(function(a, b, c) {
  this.la = a;
  this.ma = b;
  this.o = c;
  this.$ = 131072;
  this.v = 0;
}, "Qf");
var Rf = /* @__PURE__ */ __name(function(a) {
  this.o = a;
  this.O = 0;
  this.hb = null;
}, "Rf");
var Sf = /* @__PURE__ */ __name(function(a, b, c) {
  this.la = a;
  this.I = b;
  this.o = c;
  this.$ = 131072;
  this.v = 0;
}, "Sf");
var Tf = /* @__PURE__ */ __name(function(a, b, c) {
  b *= 2;
  for (var d = 0; ; ) if (d < b) {
    if (Cf(c, a[d])) return d;
    d += 2;
  } else return -1;
}, "Tf");
var Uf = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.la = a;
  this.nb = b;
  this.I = c;
  this.o = d;
  this.$ = 131072;
  this.v = 0;
}, "Uf");
var Xf = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 6:
      return Vf(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4], arguments[5]);
    case 7:
      return Wf(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "Xf");
var Vf = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  var g = Qb(b);
  if (g === d) return new Uf(null, g, 2, [b, c, e, f]);
  var h = new Kf();
  return Yf.eb(a, g, b, c, h).eb(a, d, e, f, h);
}, "Vf");
var Wf = /* @__PURE__ */ __name(function(a, b, c, d, e, f, g) {
  var h = Qb(c);
  if (h === e) return new Uf(null, h, 2, [c, d, f, g]);
  var l = new Kf();
  return Yf.fb(a, b, h, c, d, l).fb(a, b, e, f, g, l);
}, "Wf");
var Zf = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  this.M = a;
  this.ib = b;
  this.O = c;
  this.s = d;
  this.R = e;
  this.v = 32374988;
  this.$ = 0;
}, "Zf");
var bg = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 1:
      return $f(arguments[0]);
    case 3:
      return ag(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "bg");
var $f = /* @__PURE__ */ __name(function(a) {
  return ag(a, 0, null);
}, "$f");
var ag = /* @__PURE__ */ __name(function(a, b, c) {
  if (c == null) for (c = a.length; ; ) if (b < c) {
    if (a[b] != null) return new Zf(
      null,
      a,
      b,
      null,
      null
    );
    var d = a[b + 1];
    if (r(d) && (d = d.bc(), r(d))) return new Zf(null, a, b + 2, d, null);
    b += 2;
  } else return null;
  else return new Zf(null, a, b, c, null);
}, "ag");
var cg = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  this.M = a;
  this.ib = b;
  this.O = c;
  this.s = d;
  this.R = e;
  this.v = 32374988;
  this.$ = 0;
}, "cg");
var fg = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 1:
      return dg(arguments[0]);
    case 3:
      return eg(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "fg");
var dg = /* @__PURE__ */ __name(function(a) {
  return eg(a, 0, null);
}, "dg");
var eg = /* @__PURE__ */ __name(function(a, b, c) {
  if (c == null) for (c = a.length; ; ) if (b < c) {
    var d = a[b];
    if (r(d) && (d = d.bc(), r(d))) return new cg(null, a, b + 1, d, null);
    b += 1;
  } else return null;
  else return new cg(null, a, b, c, null);
}, "eg");
var gg = /* @__PURE__ */ __name(function(a, b) {
  this.Ea = a;
  this.Jc = b;
  this.yc = false;
}, "gg");
var hg = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  this.M = a;
  this.I = b;
  this.root = c;
  this.Da = d;
  this.Ea = e;
  this.R = f;
  this.v = 16123663;
  this.$ = 139268;
}, "hg");
var ig = /* @__PURE__ */ __name(function(a, b) {
  for (var c = a.length, d = 0, e = qb(If); ; ) if (d < c) {
    if (b.length <= d) throw Error(["No value supplied for key: ", x(a[d])].join(""));
    var f = d + 1;
    e = tb(e, a[d], b[d]);
    d = f;
  } else return sb(e);
}, "ig");
var jg = /* @__PURE__ */ __name(function(a, b, c, d) {
  this.la = {};
  this.root = a;
  this.count = b;
  this.Da = c;
  this.Ea = d;
  this.v = 259;
  this.$ = 56;
}, "jg");
var kg = /* @__PURE__ */ __name(function(a, b, c) {
  if (a.la) {
    if (b == null) a.Ea !== c && (a.Ea = c), a.Da || (a.count += 1, a.Da = true);
    else {
      var d = new Kf();
      b = (a.root == null ? Yf : a.root).fb(a.la, 0, Qb(b), b, c, d);
      b !== a.root && (a.root = b);
      d.ba && (a.count += 1);
    }
    return a;
  }
  throw Error("assoc! after persistent!");
}, "kg");
var lg = /* @__PURE__ */ __name(function(a, b) {
  this.da = a;
  this.jb = b;
  this.v = 32374988;
  this.$ = 0;
}, "lg");
var mg = /* @__PURE__ */ __name(function(a) {
  return (a = B(a)) ? new lg(a, null) : null;
}, "mg");
var $e = /* @__PURE__ */ __name(function(a) {
  return Qa(a);
}, "$e");
var ng = /* @__PURE__ */ __name(function(a, b) {
  this.da = a;
  this.jb = b;
  this.v = 32374988;
  this.$ = 0;
}, "ng");
var og = /* @__PURE__ */ __name(function(a) {
  return (a = B(a)) ? new ng(a, null) : null;
}, "og");
var af = /* @__PURE__ */ __name(function(a) {
  return Ra(a);
}, "af");
var pg = /* @__PURE__ */ __name(function(a) {
  return r(de(fd, a)) ? cd(function(b, c) {
    return R.j(r(b) ? b : Wd, c);
  }, a) : null;
}, "pg");
var qg = /* @__PURE__ */ __name(function(a) {
  this.Ob = a;
}, "qg");
var rg = /* @__PURE__ */ __name(function(a, b, c) {
  this.M = a;
  this.cb = b;
  this.R = c;
  this.v = 15077647;
  this.$ = 139268;
}, "rg");
var sg = /* @__PURE__ */ __name(function(a) {
  this.Db = a;
  this.$ = 136;
  this.v = 259;
}, "sg");
var ug = /* @__PURE__ */ __name(function(a) {
  if (Fc(a)) return Bc(a, null);
  a = B(a);
  if (a == null) return tg;
  if (a instanceof A && a.O === 0) {
    a = a.o;
    for (var b = a.length, c = qb(tg), d = 0; ; ) if (d < b) rb(
      c,
      a[d]
    ), d += 1;
    else break;
    return sb(c);
  }
  for (c = qb(tg); ; ) if (a != null) b = G(a), c = rb(c, Ea(a)), a = b;
  else return sb(c);
}, "ug");
var vg = /* @__PURE__ */ __name(function(a) {
  if (a != null && (a.$ & 4096 || y === a.Wc)) return a.Ub(null);
  if (typeof a === "string") return a;
  throw Error(["Doesn't support name: ", x(a)].join(""));
}, "vg");
var wg = /* @__PURE__ */ __name(function(a, b, c) {
  return new xd(null, function() {
    var d = B(c);
    return d ? S(te(a, d), wg(a, b, ue(b, d))) : null;
  }, null, null);
}, "wg");
var xg = /* @__PURE__ */ __name(function(a, b) {
  return new xd(null, function() {
    var c = B(b);
    if (c) {
      var d = C(c);
      d = a.i ? a.i(d) : a.call(null, d);
      c = r(d) ? S(C(c), xg(a, Xb(c))) : null;
    } else c = null;
    return c;
  }, null, null);
}, "xg");
var yg = /* @__PURE__ */ __name(function(a, b, c) {
  this.start = a;
  this.step = b;
  this.count = c;
  this.v = 82;
  this.$ = 0;
}, "yg");
var zg = /* @__PURE__ */ __name(function(a, b, c) {
  this.O = a;
  this.end = b;
  this.step = c;
}, "zg");
var Ag = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  this.M = a;
  this.start = b;
  this.end = c;
  this.step = d;
  this.I = e;
  this.R = f;
  this.v = 32375006;
  this.$ = 402944;
}, "Ag");
var Bg = /* @__PURE__ */ __name(function(a, b, c, d, e, f, g) {
  this.M = a;
  this.start = b;
  this.end = c;
  this.step = d;
  this.ua = e;
  this.jc = f;
  this.R = g;
  this.$ = 140800;
  this.v = 32374988;
}, "Bg");
var Cg = /* @__PURE__ */ __name(function(a) {
  if (a.ua == null) {
    var b = [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null
    ];
    a: {
      var c = 0;
      for (var d = a.start; ; ) {
        if (c < 32) if (b[c] = d, c += 1, d += a.step, a.step > 0 ? d < a.end : d > a.end) continue;
        else {
          c = a.ua = new Bd(b, 0, c);
          break a;
        }
        else {
          c = d;
          break a;
        }
        break;
      }
      c = void 0;
    }
    a.ua == null && (a.ua = new Bd(b, 0, 32), (a.step > 0 ? c < a.end : c > a.end) && (a.jc = new Bg(null, c, a.end, a.step, null, null, null)));
  }
}, "Cg");
var Eg = /* @__PURE__ */ __name(function(a) {
  return Dg(0, a, 1);
}, "Eg");
var Dg = /* @__PURE__ */ __name(function(a, b, c) {
  return c > 0 ? b <= a ? D : Oc(a) && Oc(b) && Oc(c) ? new Ag(
    null,
    a,
    b,
    c,
    Math.ceil((b - a) / c),
    null
  ) : new Bg(null, a, b, c, null, null, null) : c < 0 ? b >= a ? D : Oc(a) && Oc(b) && Oc(c) ? new Ag(null, a, b, c, Math.ceil((b - a) / c), null) : new Bg(null, a, b, c, null, null, null) : b === a ? D : xe(a);
}, "Dg");
var Fg = /* @__PURE__ */ __name(function(a, b) {
  return new xd(null, function() {
    var c = B(b);
    return c ? S(C(c), Fg(a, ue(a, c))) : null;
  }, null, null);
}, "Fg");
var Gg = /* @__PURE__ */ __name(function(a) {
  return Gd(ta(function(b, c) {
    return Hd(b, c, xc(b, c, 0) + 1);
  }, qb(Wd), a));
}, "Gg");
var Hg = /* @__PURE__ */ __name(function() {
  var a = vg;
  return (function() {
    function b(h, l, n) {
      return new W(null, 2, 5, X, [wd.u ? wd.u(h, l, n) : wd.call(null, h, l, n), a.u ? a.u(
        h,
        l,
        n
      ) : a.call(null, h, l, n)], null);
    }
    __name(b, "b");
    function c(h, l) {
      return new W(null, 2, 5, X, [wd.j ? wd.j(h, l) : wd.call(null, h, l), a.j ? a.j(h, l) : a.call(null, h, l)], null);
    }
    __name(c, "c");
    function d(h) {
      return new W(null, 2, 5, X, [wd.i ? wd.i(h) : wd.call(null, h), a.i ? a.i(h) : a.call(null, h)], null);
    }
    __name(d, "d");
    function e() {
      return new W(null, 2, 5, X, [wd.S ? wd.S() : wd.call(null), a.S ? a.S() : a.call(null)], null);
    }
    __name(e, "e");
    var f = null, g = (function() {
      function h(n, p, q, u) {
        var w = null;
        if (arguments.length > 3) {
          w = 0;
          for (var z = Array(arguments.length - 3); w < z.length; ) z[w] = arguments[w + 3], ++w;
          w = new A(
            z,
            0,
            null
          );
        }
        return l.call(this, n, p, q, w);
      }
      __name(h, "h");
      function l(n, p, q, u) {
        return new W(null, 2, 5, X, [Rd(wd, n, p, q, u), Rd(a, n, p, q, u)], null);
      }
      __name(l, "l");
      h.aa = 3;
      h.W = function(n) {
        var p = C(n);
        n = G(n);
        var q = C(n);
        n = G(n);
        var u = C(n);
        n = Xb(n);
        return l(p, q, u, n);
      };
      h.J = l;
      return h;
    })();
    f = /* @__PURE__ */ __name(function(h, l, n, p) {
      switch (arguments.length) {
        case 0:
          return e.call(this);
        case 1:
          return d.call(this, h);
        case 2:
          return c.call(this, h, l);
        case 3:
          return b.call(this, h, l, n);
        default:
          var q = null;
          if (arguments.length > 3) {
            q = 0;
            for (var u = Array(arguments.length - 3); q < u.length; ) u[q] = arguments[q + 3], ++q;
            q = new A(u, 0, null);
          }
          return g.J(h, l, n, q);
      }
      throw Error("Invalid arity: " + arguments.length);
    }, "f");
    f.aa = 3;
    f.W = g.W;
    f.S = e;
    f.i = d;
    f.j = c;
    f.u = b;
    f.J = g.J;
    return f;
  })();
}, "Hg");
var Ig = /* @__PURE__ */ __name(function(a) {
  a: for (var b = a; ; ) if (b = B(b)) b = G(b);
  else break a;
  return a;
}, "Ig");
var Jg = /* @__PURE__ */ __name(function(a, b) {
  if (typeof b === "string") return a = a.exec(b), a != null && I.j(a[0], b) ? a.length === 1 ? a[0] : bf(a) : null;
  throw new TypeError("re-matches must match against a string.");
}, "Jg");
var Kg = /* @__PURE__ */ __name(function(a, b) {
  if (typeof b === "string") return a = a.exec(b), a == null ? null : a.length === 1 ? a[0] : bf(a);
  throw new TypeError("re-find must match against a string.");
}, "Kg");
var Og = /* @__PURE__ */ __name(function(a, b, c, d, e, f, g) {
  var h = Lg;
  Lg = Lg == null ? null : Lg - 1;
  try {
    if (Lg != null && Lg < 0) return nb(a, "#");
    nb(a, c);
    if ((f != null ? Mg.i(f) : null) === 0) B(g) && nb(a, (function() {
      var w = Ng.i(f);
      return r(w) ? w : "...";
    })());
    else {
      if (B(g)) {
        var l = C(g);
        b.u ? b.u(l, a, f) : b.call(null, l, a, f);
      }
      for (var n = G(g), p = (f != null ? Mg.i(f) : 0) - 1; ; ) if (!n || p != null && p === 0) {
        B(n) && p === 0 && (nb(a, d), nb(a, (function() {
          var w = Ng.i(f);
          return r(w) ? w : "...";
        })()));
        break;
      } else {
        nb(a, d);
        var q = C(n);
        c = a;
        g = f;
        b.u ? b.u(q, c, g) : b.call(null, q, c, g);
        var u = G(n);
        c = p - 1;
        n = u;
        p = c;
      }
    }
    return nb(
      a,
      e
    );
  } finally {
    Lg = h;
  }
}, "Og");
var Pg = /* @__PURE__ */ __name(function(a, b) {
  for (b = B(b); ; ) {
    if (b == null) return null;
    nb(a, C(b));
    b = G(b);
  }
}, "Pg");
var Rg = /* @__PURE__ */ __name(function(a) {
  return ['"', x(a.replace(RegExp('[\\\\"\b\f\n\r	]', "g"), function(b) {
    return Qg[b];
  })), '"'].join("");
}, "Rg");
var Tg = /* @__PURE__ */ __name(function(a, b) {
  return (a = Nc(a != null ? Sg.i(a) : false)) ? (a = b != null ? b.v & 131072 || y === b.Bc ? true : false : false) ? Cc(b) != null : a : a;
}, "Tg");
var Yg = /* @__PURE__ */ __name(function(a, b, c) {
  if (a == null) return nb(b, "nil");
  if (Tg(c, a)) {
    nb(b, "^");
    var d = Cc(a);
    Ug.u ? Ug.u(d, b, c) : Ug.call(null, d, b, c);
    nb(b, " ");
  }
  if (a.ed) return a.Bd(a, b, c);
  if (a != null ? a.v & 2147483648 || y === a.qa || (a.v ? 0 : t(ob, a)) : t(ob, a)) return pb(a, b, c);
  if (a === true || a === false) return nb(b, x(a));
  if (typeof a === "number") return nb(b, r(isNaN(a)) ? "##NaN" : a === Number.POSITIVE_INFINITY ? "##Inf" : a === Number.NEGATIVE_INFINITY ? "##-Inf" : r(Object.is(a, -0)) ? "-0.0" : x(a));
  if (a != null && a.constructor === Object) return nb(b, "#js "), d = ia(a).map(function(f) {
    return new zf(f.match(/^[A-Za-z_\*\+\?!\-'][\w\*\+\?!\-']*$/) != null ? Vg.i(f) : f, a[f]);
  }), Wg.ca ? Wg.ca(d, Ug, b, c) : Wg.call(null, d, Ug, b, c);
  if (r(oa(a))) return Og(b, Ug, "#js [", " ", "]", c, a);
  if (typeof a === "string") return r(c != null ? Xg.i(c) : true) ? nb(b, Rg(a)) : nb(b, a);
  if (typeof a === "function") {
    var e = a.name;
    c = r((function() {
      var f = e == null;
      return f ? f : /^[\s\xa0]*$/.test(e);
    })()) ? "Function" : e;
    return Pg(b, M(["#object[", c, r(false) ? [' "', x(a), '"'].join("") : "", "]"]));
  }
  if (a instanceof Date) return c = /* @__PURE__ */ __name(function(f, g) {
    for (f = x(f); ; ) if (f.length < g) f = ["0", f].join("");
    else return f;
  }, "c"), Pg(b, M(['#inst "', c(a.getUTCFullYear(), 4), "-", c(a.getUTCMonth() + 1, 2), "-", c(a.getUTCDate(), 2), "T", c(a.getUTCHours(), 2), ":", c(
    a.getUTCMinutes(),
    2
  ), ":", c(a.getUTCSeconds(), 2), ".", c(a.getUTCMilliseconds(), 3), "-", '00:00"']));
  if (a instanceof RegExp) return Pg(b, M(['#"', a.source, '"']));
  if (m(a) === "symbol" || typeof Symbol !== "undefined" && a instanceof Symbol) return Pg(b, M(["#object[", a.toString(), "]"]));
  if (r((function() {
    var f = a == null ? null : a.constructor;
    return f == null ? null : f.xc;
  })())) return Pg(b, M(["#object[", a.constructor.xc.replace(RegExp("/", "g"), "."), "]"]));
  e = (function() {
    var f = a == null ? null : a.constructor;
    return f == null ? null : f.name;
  })();
  c = r((function() {
    var f = e == null;
    return f ? f : /^[\s\xa0]*$/.test(e);
  })()) ? "Object" : e;
  return a.constructor == null ? Pg(b, M(["#object[", c, "]"])) : Pg(b, M(["#object[", c, " ", x(a), "]"]));
}, "Yg");
var Ug = /* @__PURE__ */ __name(function(a, b, c) {
  var d = Zg.i(c);
  return r(d) ? (c = La(c, $g, Yg), d.u ? d.u(a, b, c) : d.call(null, a, b, c)) : Yg(a, b, c);
}, "Ug");
var ah = /* @__PURE__ */ __name(function(a) {
  if (Dc(a)) var b = "";
  else {
    b = x;
    var c = new ma(), d = new Gb(c);
    Ug(C(a), d, null);
    for (a = G(a); a != null; ) nb(d, " "), Ug(C(a), d, null), a = G(a);
    b = b(c);
  }
  return b;
}, "ah");
var ch = /* @__PURE__ */ __name(function(a) {
  return a instanceof Tb ? bh.j(null, vg(a)) : Vg.j(null, vg(a));
}, "ch");
var dh = /* @__PURE__ */ __name(function(a) {
  if (r(false)) {
    var b = [], c = B(a);
    a = B(c);
    var d = C(a);
    G(a);
    N(d, 0, null);
    N(d, 1, null);
    for (a = null; ; ) {
      d = B(c);
      c = C(d);
      var e = G(d), f = c;
      c = N(f, 0, null);
      d = N(f, 1, null);
      if (r(f)) if (c instanceof T || c instanceof Tb) if (r(a)) if (I.j(a, wd(c))) {
        b.push(new zf(ch(c), d));
        c = e;
        continue;
      } else return null;
      else if (a = wd(c), r(a)) {
        b.push(new zf(ch(c), d));
        c = e;
        continue;
      } else return null;
      else return null;
      else return [a, b];
      break;
    }
  } else return null;
}, "dh");
var eh = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  return Og(d, function(f, g, h) {
    var l = Qa(f);
    c.u ? c.u(l, g, h) : c.call(null, l, g, h);
    nb(g, " ");
    f = Ra(f);
    return c.u ? c.u(f, g, h) : c.call(null, f, g, h);
  }, [x(a), "{"].join(""), ", ", "}", e, B(b));
}, "eh");
var Wg = /* @__PURE__ */ __name(function(a, b, c, d) {
  var e = Hc(a) ? dh(a) : null, f = e == null ? null : e[0];
  return r(f) ? eh(["#:", x(f)].join(""), e[1], b, c, d) : eh(null, a, b, c, d);
}, "Wg");
var fh = /* @__PURE__ */ __name(function() {
}, "fh");
var gh = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Rc != null) a = a.Rc(a);
  else {
    var b = gh[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = gh._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IEncodeJS.-clj->js", a);
  }
  return a;
}, "gh");
var hh = /* @__PURE__ */ __name(function(a, b) {
  return (a != null ? y === a.Qc || (a.Gc ? 0 : t(fh, a)) : t(
    fh,
    a
  )) ? gh(a) : typeof a === "string" || typeof a === "number" || a instanceof T || a instanceof Tb ? b.i ? b.i(a) : b.call(null, a) : ah(M([a]));
}, "hh");
var ih = /* @__PURE__ */ __name(function() {
}, "ih");
var jh = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Pc != null) a = a.Pc(a, b);
  else {
    var c = jh[m(a == null ? null : a)];
    if (c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = jh._, c != null) a = c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IEncodeClojure.-js->clj", a);
  }
  return a;
}, "jh");
var mh = /* @__PURE__ */ __name(function(a) {
  return kh(a, M([lh, false]));
}, "mh");
var kh = /* @__PURE__ */ __name(function(a, b) {
  var c = U(b);
  c = Q(c, lh);
  var d = r(c) ? Vg : x;
  return (/* @__PURE__ */ __name(function g(f) {
    return (f != null ? y === f.rd || (f.Gc ? 0 : t(ih, f)) : t(ih, f)) ? jh(f, Od(nh, b)) : Mc(f) ? Ig(V.j(g, f)) : Ze(f) ? new zf(g(Qa(f)), g(Ra(f))) : Ec(f) ? Gf.u(uc(f), V.i(g), f) : r(oa(f)) ? Gd(ta(function(h, l) {
      l = g(l);
      return rb(h, l);
    }, qb(Ee), f)) : qa(f) === Object ? Gd(ta(function(h, l) {
      return Hd(h, d.i ? d.i(l) : d.call(null, l), g(f !== null && l in f ? f[l] : void 0));
    }, qb(Wd), ia(f))) : f;
  }, "g"))(a);
}, "kh");
var sh = /* @__PURE__ */ __name(function() {
  oh == null && (oh = qe(new Y(null, 3, [ph, Wd, qh, Wd, rh, Wd], null)));
  return oh;
}, "sh");
var th = /* @__PURE__ */ __name(function(a) {
  return r(a) ? (a = Object.getPrototypeOf(a), r(a) ? new qd(null, a, null, 1, null) : null) : null;
}, "th");
var vh = /* @__PURE__ */ __name(function(a) {
  for (var b = a = ug(th(a)); ; ) if (B(b)) {
    var c = C(b), d = th(c);
    a = Gf.j(a, d);
    b = Gf.j(uh.j(b, c), d);
  } else return Yd(a);
}, "vh");
var wh = /* @__PURE__ */ __name(function(a, b, c) {
  var d = I.j(b, c);
  if (d || (d = typeof c === "function" && typeof b === "function" && b instanceof c) || (d = Qc((function() {
    var f = rh.i(a);
    return f.i ? f.i(b) : f.call(null, b);
  })(), c))) return d;
  d = (function() {
    var f = typeof b === "function";
    return f ? de(function(g) {
      var h = rh.i(a);
      g = h.i ? h.i(g) : h.call(null, g);
      return Qc(g, c);
    }, vh(b)) : f;
  })();
  if (!r(d) && (d = Jc(c))) if (d = Jc(b)) if (d = H(c) === H(b)) {
    d = true;
    for (var e = 0; ; ) if (d && e !== H(c)) d = wh(a, b.i ? b.i(e) : b.call(null, e), c.i ? c.i(e) : c.call(null, e)), e += 1;
    else return d;
  } else return d;
  else return d;
  else return d;
}, "wh");
var xh = /* @__PURE__ */ __name(function(a) {
  var b = ec(sh());
  b = Q(ph.i(b), a);
  a = typeof a === "function" ? Gf.j(ug(th(a)), b) : b;
  return Yd(a);
}, "xh");
var zh = /* @__PURE__ */ __name(function(a, b, c, d) {
  yh.j(a, function() {
    return Ya(b);
  });
  yh.j(c, function() {
    return Ya(d);
  });
}, "zh");
var Bh = /* @__PURE__ */ __name(function(a, b, c, d) {
  c = Ah(a, b, c);
  return r(c) ? c : wh(d, a, b);
}, "Bh");
var Ch = /* @__PURE__ */ __name(function(a, b) {
  throw Error(["No method in multimethod '", x(a), "' for dispatch value: ", x(b)].join(""));
}, "Ch");
var Kh = /* @__PURE__ */ __name(function() {
  var a = bh.j("cljs.tools.reader.impl.inspect", "inspect*"), b = Dh, c = Eh, d = Fh, e = Gh, f = Hh, g = Ih, h = Jh;
  this.name = a;
  this.V = g;
  this.jd = h;
  this.nc = b;
  this.qc = c;
  this.ld = d;
  this.oc = e;
  this.hc = f;
  this.v = 4194305;
  this.$ = 4352;
}, "Kh");
var Lh = /* @__PURE__ */ __name(function(a, b) {
  var c = he;
  yh.ca(c.qc, Je, a, b);
  zh(c.oc, c.qc, c.hc, c.nc);
}, "Lh");
var Nh = /* @__PURE__ */ __name(function(a, b) {
  I.j(Ya(a.hc), Ya(a.nc)) || zh(a.oc, a.qc, a.hc, a.nc);
  var c = Ya(a.oc);
  c = c.i ? c.i(b) : c.call(null, b);
  return r(c) ? c : Mh(a.name, b, a.nc, a.qc, a.ld, a.oc, a.hc, a.jd);
}, "Nh");
var Oh = /* @__PURE__ */ __name(function(a) {
  this.Eb = a;
  this.R = null;
  this.v = 2153775104;
  this.$ = 2048;
}, "Oh");
var Ph = /* @__PURE__ */ __name(function(a, b, c) {
  var d = Error(a);
  this.message = a;
  this.data = b;
  this.cause = c;
  this.name = d.name;
  this.description = d.description;
  this.number = d.number;
  this.fileName = d.fileName;
  this.lineNumber = d.lineNumber;
  this.columnNumber = d.columnNumber;
  this.stack = d.stack;
  return this;
}, "Ph");
var Qh = /* @__PURE__ */ __name(function(a, b) {
  return new Ph(a, b, null);
}, "Qh");
var Rh = /* @__PURE__ */ __name(function(a) {
  if (typeof a === "string") {
    var b = Jg(/[+-]?\d+/, a);
    return r(b) ? (a = parseInt(a), a <= Number.MAX_SAFE_INTEGER && a >= Number.MIN_SAFE_INTEGER ? a : null) : b;
  }
  throw Error(["Expected string, got: ", x(a == null ? "nil" : m(a))].join(""));
}, "Rh");
var Sh = /* @__PURE__ */ __name(function(a, b, c) {
  var d = RegExp, e = b.source, f = r(b.ignoreCase) ? "" + Z.i("g") + "i" : "g";
  f = r(b.multiline) ? "" + Z.i(f) + "m" : f;
  b = r(b.unicode) ? "" + Z.i(f) + "u" : f;
  return a.replace(new d(e, b), c);
}, "Sh");
var Th = /* @__PURE__ */ __name(function(a) {
  return (function() {
    function b(d) {
      var e = null;
      if (arguments.length > 0) {
        e = 0;
        for (var f = Array(arguments.length - 0); e < f.length; ) f[e] = arguments[e + 0], ++e;
        e = new A(f, 0, null);
      }
      return c.call(this, e);
    }
    __name(b, "b");
    function c(d) {
      d = ve(d);
      if (I.j(H(d), 1)) return d = C(d), a.i ? a.i(d) : a.call(null, d);
      d = bf(d);
      return a.i ? a.i(d) : a.call(null, d);
    }
    __name(c, "c");
    b.aa = 0;
    b.W = function(d) {
      d = B(d);
      return c(d);
    };
    b.J = c;
    return b;
  })();
}, "Th");
var Uh = /* @__PURE__ */ __name(function(a, b, c) {
  if (typeof b === "string") return a.replace(new RegExp(String(b).replace(/([-()\[\]{}+?*.$\^|,:#<!\\])/g, "\\$1").replace(/\x08/g, "\\x08"), "g"), c);
  if (b instanceof RegExp) return typeof c === "string" ? Sh(a, b, c) : Sh(a, b, Th(c));
  throw "Invalid match arg: " + Z.i(b);
}, "Uh");
var Vh = /* @__PURE__ */ __name(function(a, b) {
  var c = new ma();
  for (b = B(b); ; ) if (b != null) c.append("" + Z.i(C(b))), b = G(b), b != null && c.append(a);
  else return c.toString();
}, "Vh");
var Wh = /* @__PURE__ */ __name(function(a, b) {
  if (b <= 0 || b >= 2 + H(a)) return R.j(bf(S("", V.j(Z, B(a)))), "");
  if (r(nd ? eb(1, b) : md.call(null, 1, b))) return new W(null, 1, 5, X, [a], null);
  if (r(nd ? eb(2, b) : md.call(null, 2, b))) return new W(null, 2, 5, X, ["", a], null);
  b -= 2;
  return R.j(bf(S("", jf(bf(V.j(Z, B(a))), 0, b))), a.substring(b));
}, "Wh");
var Yh = /* @__PURE__ */ __name(function(a, b) {
  return Xh(a, b, 0);
}, "Yh");
var Xh = /* @__PURE__ */ __name(function(a, b, c) {
  if ("/(?:)/" === "" + Z.i(b)) b = Wh(a, c);
  else if (c < 1) b = bf(("" + Z.i(a)).split(b));
  else a: {
    for (var d = c, e = Ee; ; ) {
      if (1 === d) {
        b = R.j(e, a);
        break a;
      }
      var f = Kg(b, a);
      if (f != null) {
        var g = a.indexOf(f);
        f = a.substring(g + H(f));
        --d;
        e = R.j(e, a.substring(0, g));
        a = f;
      } else {
        b = R.j(e, a);
        break a;
      }
    }
    b = void 0;
  }
  if (0 === c && 1 < H(b)) a: {
    for (c = b; ; ) if ("" === (c == null ? null : Ua(c))) c = c == null ? null : Va(c);
    else break a;
    c = void 0;
  }
  else c = b;
  return c;
}, "Xh");
var $h = /* @__PURE__ */ __name(function(a) {
  return Zh(a);
}, "$h");
var ai = /* @__PURE__ */ __name(function(a) {
  return /^[\s\xa0]*$/.test(a == null ? "" : String(a));
}, "ai");
var bi = /* @__PURE__ */ __name(function(a, b) {
  a = a.indexOf(b);
  return a < 0 ? null : a;
}, "bi");
var ci = /* @__PURE__ */ __name(function(a, b) {
  a = a.lastIndexOf(b);
  return a < 0 ? null : a;
}, "ci");
var di = /* @__PURE__ */ __name(function(a) {
  return ea(a, "https://");
}, "di");
var fi = /* @__PURE__ */ __name(function(a) {
  return a == null ? null : a === "," ? true : ei.test(a);
}, "fi");
var gi = /* @__PURE__ */ __name(function(a) {
  return a == null ? null : !/[^0-9]/.test(a);
}, "gi");
var hi = /* @__PURE__ */ __name(function(a, b) {
  return (/* @__PURE__ */ __name(function e(d) {
    return new xd(null, function() {
      for (; ; ) {
        var f = B(d);
        if (f) {
          if (Kc(f)) {
            var g = xb(f), h = H(g), l = Ad(h);
            return (function() {
              for (var p = 0; ; ) if (p < h) {
                var q = vc(g, p), u = l;
                if (q instanceof Tb || q instanceof T) {
                  var w = Hg()(q), z = N(w, 0, null);
                  w = N(w, 1, null);
                  var E = q instanceof Tb ? bh : Vg;
                  q = z == null ? E.j ? E.j(a, w) : E.call(null, a, w) : I.j("_", z) ? E.i ? E.i(w) : E.call(null, w) : q;
                }
                u.add(q);
                p += 1;
              } else return true;
            })() ? Dd(l.ua(), e(yb(f))) : Dd(l.ua(), null);
          }
          var n = C(f);
          return S(n instanceof Tb || n instanceof T ? (function() {
            var p = Hg()(n), q = N(p, 0, null);
            p = N(p, 1, null);
            var u = n instanceof Tb ? bh : Vg;
            return q == null ? u.j ? u.j(a, p) : u.call(null, a, p) : I.j("_", q) ? u.i ? u.i(p) : u.call(null, p) : n;
          })() : n, e(Xb(f)));
        }
        return null;
      }
    }, null, null);
  }, "e"))(b);
}, "hi");
var ii = /* @__PURE__ */ __name(function(a, b) {
  a = parseInt(a, b);
  return r(isNaN(a)) ? -1 : a;
}, "ii");
var ji = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Ab != null) a = a.Ab(a);
  else {
    var b = ji[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = ji._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("Reader.read-char", a);
  }
  return a;
}, "ji");
var ki = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.Zb != null) a = a.Zb(a);
  else {
    var b = ki[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = ki._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("Reader.peek-char", a);
  }
  return a;
}, "ki");
var li = /* @__PURE__ */ __name(function(a, b) {
  if (a != null && a.Hc != null) a.Hc(a, b);
  else {
    var c = li[m(a == null ? null : a)];
    if (c != null) c.j ? c.j(a, b) : c.call(null, a, b);
    else if (c = li._, c != null) c.j ? c.j(a, b) : c.call(null, a, b);
    else throw v("IPushbackReader.unread", a);
  }
}, "li");
var mi = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.hd != null) a = a.hd(a);
  else {
    var b = mi[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = mi._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IndexingReader.get-line-number", a);
  }
  return a;
}, "mi");
var ni = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.fd != null) a = a.fd(a);
  else {
    var b = ni[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = ni._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IndexingReader.get-column-number", a);
  }
  return a;
}, "ni");
var oi = /* @__PURE__ */ __name(function(a) {
  if (a != null && a.gd != null) a = a.gd(a);
  else {
    var b = oi[m(a == null ? null : a)];
    if (b != null) a = b.i ? b.i(a) : b.call(null, a);
    else if (b = oi._, b != null) a = b.i ? b.i(a) : b.call(null, a);
    else throw v("IndexingReader.get-file-name", a);
  }
  return a;
}, "oi");
var pi = /* @__PURE__ */ __name(function(a, b) {
  this.s = a;
  this.Kc = b;
  this.Pb = 0;
}, "pi");
var qi = /* @__PURE__ */ __name(function(a, b) {
  this.Ic = a;
  this.ub = b;
  this.bb = this.tc = 1;
}, "qi");
var ri = /* @__PURE__ */ __name(function(a) {
  return a != null ? y === a.Cd ? true : false : false;
}, "ri");
var ui = /* @__PURE__ */ __name(function(a, b, c, d) {
  var e = H(b);
  a = r(a) ? 0 : si.j(10, e);
  b = V.j(ie(), te(a, b));
  b = Od(Z, ue(1, ti.j(xe(" "), b)));
  e = a < e ? "..." : null;
  return "" + Z.i(c) + Z.i(b) + Z.i(e) + Z.i(d);
}, "ui");
var Ih = /* @__PURE__ */ __name(function(a, b) {
  return b == null ? vi : typeof b === "string" ? wi : b instanceof T ? xi : typeof b === "number" ? xi : b instanceof Tb ? xi : Jc(b) ? yi : rd(b) ? zi : Hc(b) ? Ai : Fc(b) ? Bi : I.j(b, true) ? xi : I.j(b, false) ? xi : qa(b);
}, "Ih");
var Ci = /* @__PURE__ */ __name(function(a) {
  return he.j(false, a);
}, "Ci");
var Ji = /* @__PURE__ */ __name(function(a, b, c) {
  b = new Y(null, 2, [Di, Ei, Fi, b], null);
  a = ri(a) ? Je.J(b, Gi, oi(a), M([Hi, mi(a), Ii, ni(a)])) : b;
  var d = Gi.i(a);
  b = Hi.i(a);
  var e = Ii.i(a);
  d = r(d) ? "" + Z.i(d) + " " : null;
  b = r(b) ? "[line " + Z.i(b) + ", col " + Z.i(e) + "]" : null;
  c = Rd(Z, d, b, r(r(d) ? d : b) ? " " : null, c);
  throw Qh(c, a);
}, "Ji");
var Li = /* @__PURE__ */ __name(function(a, b) {
  return Ji(a, Ki, M([Od(Z, b)]));
}, "Li");
var Ni = /* @__PURE__ */ __name(function(a, b) {
  return Ji(a, Mi, M([Od(
    Z,
    b
  )]));
}, "Ni");
var Pi = /* @__PURE__ */ __name(function(a, b) {
  return Ji(a, Oi, M([Od(Z, b)]));
}, "Pi");
var Qi = /* @__PURE__ */ __name(function(a, b, c, d) {
  Li(a, M(["The map literal starting with ", Ci(C(d)), r(b) ? " on line " + Z.i(b) + " column " + Z.i(c) : null, " contains ", H(d), " form(s). Map literals must contain an even number of forms."]));
}, "Qi");
var Ri = /* @__PURE__ */ __name(function(a, b, c) {
  return Li(a, M(["Invalid ", vg(b), ": ", c, "."]));
}, "Ri");
var Si = /* @__PURE__ */ __name(function(a, b, c) {
  return Li(a, M(["Invalid character: ", c, " found while reading ", vg(b), "."]));
}, "Si");
var Ti = /* @__PURE__ */ __name(function(a, b) {
  a: {
    var c = wi instanceof T ? wi.Ka : null;
    switch (c) {
      case "regex":
        c = '#"';
        break a;
      case "string":
        c = '"';
        break a;
      default:
        throw Error("No matching clause: " + Z.i(c));
    }
  }
  return Pi(a, M(["Unexpected EOF reading ", vg(wi), " starting ", Pd(Z, c, b), "."]));
}, "Ti");
var Ui = /* @__PURE__ */ __name(function(a, b) {
  return Ni(a, M(["Invalid digit ", b, " in unicode character."]));
}, "Ui");
var Vi = /* @__PURE__ */ __name(function(a) {
  return Li(a, M(["Octal escape sequence must be in range [0, 377]."]));
}, "Vi");
var Wi = /* @__PURE__ */ __name(function(a, b) {
  b = (function(c) {
    return (/* @__PURE__ */ __name(function f(e) {
      return new xd(null, function() {
        for (var g = e; ; ) if (g = B(g)) {
          if (Kc(g)) {
            var h = xb(g), l = H(h), n = Ad(l);
            a: {
              for (var p = 0; ; ) if (p < l) {
                var q = vc(h, p), u = N(q, 0, null);
                N(q, 1, null) > 1 && n.add(u);
                p += 1;
              } else {
                h = true;
                break a;
              }
              h = void 0;
            }
            return h ? Dd(n.ua(), f(yb(g))) : Dd(n.ua(), null);
          }
          n = C(g);
          h = N(n, 0, null);
          if (N(n, 1, null) > 1) return S(h, f(Xb(g)));
          g = Xb(g);
        } else return null;
      }, null, null);
    }, "f"))(Gg(c));
  })(b);
  return Rd(Z, a, H(b) > 1 ? "s" : null, ": ", ue(1, ti.j(xe(", "), b)));
}, "Wi");
var Xi = /* @__PURE__ */ __name(function(a, b, c) {
  var d = Z, e = d.i;
  b = vg(b);
  Li(a, M([Wi("" + e.call(d, String(b.charAt(0)).toUpperCase() + String(b.slice(1)).toLowerCase()) + " literal contains duplicate key", c)]));
}, "Xi");
var Yi = /* @__PURE__ */ __name(function(a) {
  for (var b = a.Ab(null); ; ) if (fi.i ? fi.i(b) : fi.call(null, b)) b = a.Ab(null);
  else return b;
}, "Yi");
var Zi = /* @__PURE__ */ __name(function(a, b) {
  a = Kg(a, b);
  return N(a, 0, null) === b;
}, "Zi");
var cj = /* @__PURE__ */ __name(function(a) {
  if (Zi($i, a)) {
    var b = bf(Kg($i, a));
    if ((b.i ? b.i(2) : b.call(null, 2)) != null) a = 0;
    else {
      a = "-" === (b.i ? b.i(1) : b.call(null, 1));
      b = (b.i ? b.i(3) : b.call(null, 3)) != null ? new W(null, 2, 5, X, [b.i ? b.i(3) : b.call(null, 3), 10], null) : (b.i ? b.i(4) : b.call(null, 4)) != null ? new W(null, 2, 5, X, [b.i ? b.i(4) : b.call(null, 4), 16], null) : (b.i ? b.i(5) : b.call(null, 5)) != null ? new W(null, 2, 5, X, [b.i ? b.i(5) : b.call(null, 5), 8], null) : (b.i ? b.i(7) : b.call(null, 7)) != null ? new W(null, 2, 5, X, [b.i ? b.i(7) : b.call(null, 7), parseInt(b.i ? b.i(6) : b.call(null, 6))], null) : new W(null, 2, 5, X, [null, null], null);
      var c = b.i ? b.i(0) : b.call(null, 0);
      c == null ? a = null : (b = parseInt(c, b.i ? b.i(1) : b.call(null, 1)), a = a ? -1 * b : b, a = r(isNaN(a)) ? null : a);
    }
  } else Zi(aj, a) ? (b = bf(Kg(aj, a)), a = (b.i ? b.i(4) : b.call(null, 4)) != null ? parseFloat(b.i ? b.i(1) : b.call(null, 1)) : parseFloat(a)) : Zi(bj, a) ? (b = bf(Kg(bj, a)), a = b.i ? b.i(1) : b.call(null, 1), b = b.i ? b.i(2) : b.call(null, 2), a = r(Kg(/^\+/, a)) ? a.substring(1) : a, a = parseInt(a) / parseInt(b)) : a = null;
  return a;
}, "cj");
var dj = /* @__PURE__ */ __name(function(a) {
  if ("" === a || /:$/.test(a) === true || /^::/.test(a) === true) return null;
  var b = a.indexOf("/"), c = b > 0 ? a.substring(0, b) : null;
  if (c != null) {
    b += 1;
    if (b === H(a)) return null;
    a = a.substring(b);
    return gi(nc(a, 0)) || "" === a || /:$/.test(c) !== false || a !== "/" && -1 !== a.indexOf("/") ? null : new W(null, 2, 5, X, [c, a], null);
  }
  return a === "/" || -1 === a.indexOf("/") ? new W(null, 2, 5, X, [null, a], null) : null;
}, "dj");
var ej = /* @__PURE__ */ __name(function() {
  return (function() {
    function a(c, d) {
      var e = null;
      if (arguments.length > 1) {
        e = 0;
        for (var f = Array(arguments.length - 1); e < f.length; ) f[e] = arguments[e + 1], ++e;
        e = new A(f, 0, null);
      }
      return b.call(this, c, e);
    }
    __name(a, "a");
    function b(c) {
      return Li(c, M(["Unreadable form"]));
    }
    __name(b, "b");
    a.aa = 1;
    a.W = function(c) {
      var d = C(c);
      c = Xb(c);
      return b(d, c);
    };
    a.J = b;
    return a;
  })();
}, "ej");
var gj = /* @__PURE__ */ __name(function(a) {
  var b = "#" !== a;
  return b ? (b = "'" !== a) ? (b = ":" !== a) ? fj.i ? fj.i(a) : fj.call(null, a) : b : b : b;
}, "gj");
var hj = /* @__PURE__ */ __name(function(a) {
  return "@" === a || "`" === a || "~" === a;
}, "hj");
var ij = /* @__PURE__ */ __name(function(a, b, c, d) {
  if (pa(c)) return Pi(a, M(["Unexpected EOF while reading start of ", vg(b), "."]));
  if (r(r(d) ? hj(c) : d)) return Si(
    a,
    b,
    c
  );
  for (d = new ma(); ; ) {
    if (fi(c) || gj(c) || c == null) return c != null && li(a, c), "" + Z.i(d);
    if (hj(c)) return Si(a, b, c);
    d.append(c);
    c = ji(a);
  }
}, "ij");
var lj = /* @__PURE__ */ __name(function(a, b, c) {
  b = ji(a);
  if (r(b)) {
    var d = jj.i ? jj.i(b) : jj.call(null, b);
    if (r(d)) return d.u ? d.u(a, b, c) : d.call(null, a, b, c);
    li(a, b);
    return kj.u ? kj.u(a, b, c) : kj.call(null, a, b, c);
  }
  return Pi(a, M(["Unexpected EOF while reading dispatch character."]));
}, "lj");
var mj = /* @__PURE__ */ __name(function(a, b) {
  return Li(a, M(["Unmatched delimiter ", b, "."]));
}, "mj");
var nj = /* @__PURE__ */ __name(function(a, b, c) {
  b = 1 + b;
  if (H(a) !== b) throw Ni(null, M([
    "Invalid unicode literal: \\",
    a,
    "."
  ]));
  for (var d = 1, e = 0; ; ) {
    if (d === b) return String.fromCharCode(e);
    var f = ii(nc(a, d), c);
    if (f === -1) return c = nc(a, d), Ni(null, M(["Invalid digit ", c, " in unicode character \\", a, "."]));
    e = f + e * c;
    d += 1;
  }
}, "nj");
var oj = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  for (var f = 1, g = ii(b, c); ; ) {
    if (g === -1) return Ui(a, b);
    if (f !== d) {
      var h = ki(a);
      var l = fi(h);
      l || (l = fj.i ? fj.i(h) : fj.call(null, h), l = r(l) ? l : h == null);
      if (r(l)) return r(e) ? Ni(a, M(["Invalid unicode literal. Unicode literals should be ", d, "characters long. ", "Value supplied is ", f, " characters long."])) : String.fromCharCode(g);
      l = ii(h, c);
      ji(a);
      if (l === -1) return Ui(a, h);
      g = l + g * c;
      f += 1;
    } else return String.fromCharCode(g);
  }
}, "oj");
var qj = /* @__PURE__ */ __name(function(a) {
  var b = ji(a);
  if (b != null) {
    b = gj(b) || hj(b) || fi(b) ? "" + Z.i(b) : ij(a, pj, b, false);
    var c = b.length;
    if (1 === c) return nc(b, 0);
    if (b === "newline") return "\n";
    if (b === "space") return " ";
    if (b === "tab") return "	";
    if (b === "backspace") return "\b";
    if (b === "formfeed") return "\f";
    if (b === "return") return "\r";
    if (r(ea(b, "u"))) return b = nj(b, 4, 16), c = b.charCodeAt(), c > 55295 && c < 57344 ? Li(a, M([
      "Invalid character literal \\u",
      c.toString(16),
      "."
    ])) : b;
    if (r(ea(b, "o"))) {
      --c;
      if (c > 3) return Li(a, M(["Invalid octal escape sequence in a character literal: ", b, ". Octal escape sequences must be 3 or fewer digits."]));
      b = nj(b, c, 8);
      return (b | 0) > 255 ? Vi(a) : b;
    }
    return Li(a, M(["Unsupported character: ", b, "."]));
  }
  return Pi(a, M(["Unexpected EOF while reading character."]));
}, "qj");
var rj = /* @__PURE__ */ __name(function(a) {
  return ri(a) ? new W(null, 2, 5, X, [mi(a), (ni(a) | 0) - 1 | 0], null) : null;
}, "rj");
var uj = /* @__PURE__ */ __name(function(a, b, c, d) {
  var e = rj(c), f = N(e, 0, null);
  e = N(e, 1, null);
  b = b == null ? null : hd(b);
  for (var g = qb(Ee); ; ) {
    var h = Yi(c);
    if (!r(h)) {
      var l = c, n = a, p = f, q = e, u = H(g);
      Pi(l, M(["Unexpected EOF while reading ", r(u) ? "item " + Z.i(u) + " of " : null, vg(n), r(p) ? ", starting at line " + Z.i(p) + " and column " + Z.i(q) : null, "."]));
    }
    if (I.j(b, h == null ? null : hd(h))) return sb(g);
    l = fj.i ? fj.i(h) : fj.call(null, h);
    r(l) ? (h = l.u ? l.u(c, h, d) : l.call(null, c, h, d), g = h !== c ? rb(g, h) : g) : (li(c, h), h = sj ? sj(c, true, null, d) : tj.call(null, c, true, null, d), g = h !== c ? rb(g, h) : g);
  }
}, "uj");
var wj = /* @__PURE__ */ __name(function(a, b, c) {
  a = uj(zi, ")", a, c);
  return Dc(a) ? D : Od(vj, a);
}, "wj");
var xj = /* @__PURE__ */ __name(function(a, b, c) {
  return uj(
    yi,
    "]",
    a,
    c
  );
}, "xj");
var zj = /* @__PURE__ */ __name(function(a, b, c) {
  var d = rj(a);
  b = N(d, 0, null);
  d = N(d, 1, null);
  c = uj(Ai, "}", a, c);
  var e = H(c), f = Fg(2, c), g = ug(f);
  !ee(e) && Qi(a, b, d, c);
  I.j(H(g), H(f)) || Xi(a, Ai, f);
  if (e <= 2 * yj) a = Uc(c), a = new Y(null, a.length / 2, a, null);
  else a: {
    a = Uc(c);
    b = a.length;
    d = 0;
    for (e = qb(If); ; ) if (d < b) c = d + 2, e = tb(e, a[d], a[d + 1]), d = c;
    else {
      a = sb(e);
      break a;
    }
    a = void 0;
  }
  return a;
}, "zj");
var Aj = /* @__PURE__ */ __name(function(a, b) {
  for (var c = (function() {
    var g = new ma();
    g.append(b);
    return g;
  })(), d = ji(a); ; ) {
    if (r((function() {
      var g = fi(d);
      if (g) return g;
      g = fj.i ? fj.i(d) : fj.call(null, d);
      return r(g) ? g : d == null;
    })())) {
      var e = "" + Z.i(c);
      d != null && li(a, d);
      var f = cj(e);
      return r(f) ? f : Li(a, M(["Invalid number: ", e, "."]));
    }
    e = (function() {
      var g = c;
      g.append(d);
      return g;
    })();
    f = ji(a);
    c = e;
    d = f;
  }
}, "Aj");
var Bj = /* @__PURE__ */ __name(function(a) {
  var b = ji(a);
  switch (b) {
    case "t":
      return "	";
    case "r":
      return "\r";
    case "n":
      return "\n";
    case "\\":
      return "\\";
    case '"':
      return '"';
    case "b":
      return "\b";
    case "f":
      return "\f";
    case "u":
      return b = ji(a), -1 === parseInt(b | 0, 16) ? Li(a, M(["Invalid unicode escape: \\u", b, "."])) : oj(a, b, 16, 4, true);
    default:
      return gi(b) ? (b = oj(a, b, 8, 3, false), (b | 0) > 255 ? Vi(a) : b) : Li(a, M(["Unsupported escape character: \\", b, "."]));
  }
}, "Bj");
var Cj = /* @__PURE__ */ __name(function(a) {
  for (var b = new ma(), c = ji(a); ; ) {
    var d = c;
    if (I.j(null, d)) return Ti(a, M(['"', b]));
    if (I.j("\\", d)) {
      d = (function() {
        var f = b;
        f.append(Bj(a));
        return f;
      })();
      var e = ji(a);
      b = d;
      c = e;
    } else {
      if (I.j('"', d)) return "" + Z.i(b);
      d = (function() {
        var f = b;
        f.append(c);
        return f;
      })();
      e = ji(a);
      b = d;
      c = e;
    }
  }
}, "Cj");
var Fj = /* @__PURE__ */ __name(function(a, b) {
  b = ij(a, Dj, b, true);
  if (r(b)) switch (b) {
    case "nil":
      return null;
    case "true":
      return true;
    case "false":
      return false;
    case "/":
      return Ej;
    default:
      var c = dj(b);
      c = r(c) ? bh.j(c.i ? c.i(0) : c.call(null, 0), c.i ? c.i(1) : c.call(null, 1)) : null;
      return r(c) ? c : Ri(a, Dj, b);
  }
  else return null;
}, "Fj");
var Hj = /* @__PURE__ */ __name(function(a) {
  var b = ji(a);
  if (fi(b)) return Li(a, M(["A single colon is not a valid keyword."]));
  b = ij(a, Gj, b, true);
  var c = dj(b);
  if (r(r(c) ? -1 === b.indexOf("::") : c)) {
    var d = c.i ? c.i(0) : c.call(null, 0);
    c = c.i ? c.i(1) : c.call(null, 1);
    return ":" === nc(b, 0) ? Ri(a, Gj, "" + Z.i(":") + Z.i(b)) : Vg.j(d, c);
  }
  return Ri(a, Gj, "" + Z.i(":") + Z.i(b));
}, "Hj");
var Kj = /* @__PURE__ */ __name(function(a, b, c) {
  b = sj ? sj(a, true, null, c) : tj.call(null, a, true, null, c);
  b = b instanceof T ? Vd([b, true]) : b instanceof Tb ? new Y(null, 1, [Ij, b], null) : typeof b === "string" ? new Y(null, 1, [Ij, b], null) : Jc(b) ? new Y(null, 1, [Jj, b], null) : b;
  Hc(b) || Li(a, M(["Metadata cannot be ", Ci(b), ". Metadata must be a Symbol, Keyword, String, Map or Vector."]));
  c = sj ? sj(a, true, null, c) : tj.call(null, a, true, null, c);
  return c != null && (c.v & 131072 || y === c.Bc) ? Bc(c, pg(M([Cc(c), b]))) : Li(a, M(["Metadata can not be applied to ", Ci(c), ". ", "Metadata can only be applied to IMetas."]));
}, "Kj");
var Lj = /* @__PURE__ */ __name(function(a, b, c) {
  b = uj(Bi, "}", a, c);
  c = ug(b);
  I.j(
    H(b),
    H(c)
  ) || Xi(a, Bi, b);
  return c;
}, "Lj");
var Mj = /* @__PURE__ */ __name(function(a) {
  sj ? sj(a, true, null, true) : tj.call(null, a, true, null, true);
  return a;
}, "Mj");
var Oj = /* @__PURE__ */ __name(function(a, b, c) {
  b = ji(a);
  b = ij(a, Nj, b, true);
  var d = b == null ? null : dj(b);
  if (d == null) var e = null;
  else e = N(d, 0, null), d = N(d, 1, null), e = r(e) ? null : d;
  if (r(e)) {
    if (Yi(a) === "{") {
      c = uj(Nj, "}", a, c);
      b = H(c);
      !ee(b) && Qi(a, null, null, c);
      b = hi("" + Z.i(e), Fg(2, c));
      e = Fg(2, Xb(c));
      I.j(H(ug(b)), H(b)) || Xi(a, Nj, b);
      a: {
        a = qb(Wd);
        c = B(b);
        for (b = B(e); ; ) if (c && b) a = Hd(a, C(c), C(b)), c = G(c), b = G(b);
        else {
          a = sb(a);
          break a;
        }
        a = void 0;
      }
      return a;
    }
    return Li(
      a,
      M(["Namespaced map with namespace ", b, " does not specify a map."])
    );
  }
  return Li(a, M(["Invalid value used as namespace in namespaced map: ", b, "."]));
}, "Oj");
var Sj = /* @__PURE__ */ __name(function(a, b, c) {
  b = sj ? sj(a, true, null, c) : tj.call(null, a, true, null, c);
  return I.j(Pj, b) ? Number.NaN : I.j(Qj, b) ? Number.NEGATIVE_INFINITY : I.j(Rj, b) ? Number.POSITIVE_INFINITY : Li(a, M(["Invalid token: ##" + Z.i(b)]));
}, "Sj");
var fj = /* @__PURE__ */ __name(function(a) {
  switch (a) {
    case '"':
      return Cj;
    case ":":
      return Hj;
    case ";":
      return Tj;
    case "^":
      return Kj;
    case "(":
      return wj;
    case ")":
      return mj;
    case "[":
      return xj;
    case "]":
      return mj;
    case "{":
      return zj;
    case "}":
      return mj;
    case "\\":
      return qj;
    case "#":
      return lj;
    default:
      return null;
  }
}, "fj");
var jj = /* @__PURE__ */ __name(function(a) {
  switch (a) {
    case "^":
      return Kj;
    case "{":
      return Lj;
    case "<":
      return ej();
    case "!":
      return Tj;
    case "_":
      return Mj;
    case ":":
      return Oj;
    case "#":
      return Sj;
    default:
      return null;
  }
}, "jj");
var kj = /* @__PURE__ */ __name(function(a, b, c) {
  b = sj ? sj(a, true, null, c) : tj.call(null, a, true, null, c);
  var d = sj ? sj(a, true, null, c) : tj.call(null, a, true, null, c);
  b instanceof Tb || Li(a, M([
    "Invalid reader tag: ",
    Ci("Reader tag must be a symbol"),
    ". Reader tags must be symbols."
  ]));
  var e = Q(Uj.i(c), b);
  e = r(e) ? e : Wd.i ? Wd.i(b) : Wd.call(null, b);
  if (r(e)) return e.i ? e.i(d) : e.call(null, d);
  c = Jh.i(c);
  return r(c) ? c.j ? c.j(b, d) : c.call(null, b, d) : Li(a, M(["No reader function for tag ", Ci(b), "."]));
}, "kj");
var tj = /* @__PURE__ */ __name(function(a) {
  switch (arguments.length) {
    case 1:
      return Vj(Wd, arguments[0]);
    case 2:
      return Vj(arguments[0], arguments[1]);
    case 4:
      return sj(arguments[0], arguments[1], arguments[2], arguments[3]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "tj");
var Vj = /* @__PURE__ */ __name(function(a, b) {
  a = U(a);
  var c = Q(a, Oi), d = !Qc(a, Oi);
  return sj(b, d, c, a);
}, "Vj");
var sj = /* @__PURE__ */ __name(function(a, b, c, d) {
  try {
    for (; ; ) {
      var e = ji(a);
      if (!fi(e)) {
        if (e == null) {
          if (r(b)) {
            b = a;
            var f = r(null) ? Pi(b, M(["EOF while reading, starting at line ", null, "."])) : Pi(b, M(["EOF while reading."]));
          } else f = c;
          return f;
        }
        if (gi(e) || ("+" === e || "-" === e) && gi(a.Zb(null))) return Aj(a, e);
        var g = fj(e);
        if (r(g)) {
          var h = g.u ? g.u(a, e, d) : g.call(null, a, e, d);
          if (h === a) continue;
          else return h;
        } else return Fj(a, e);
        break;
      }
    }
  } catch (l) {
    if (l instanceof Error) {
      f = l;
      if (f instanceof Ph) {
        c = f instanceof Ph ? f.data : null;
        if (I.j(Ei, Di.i(c))) throw f;
        b = f.message;
        a = pg(M([new Y(null, 1, [Di, Ei], null), c, ri(a) ? new Y(null, 3, [Hi, mi(a), Wj, ni(a), Gi, oi(a)], null) : null]));
        throw new Ph(b, a, f);
      }
      b = f.message;
      a = pg(M([new Y(null, 1, [Di, Ei], null), ri(a) ? new Y(null, 3, [Hi, mi(a), Wj, ni(a), Gi, oi(a)], null) : null]));
      throw new Ph(b, a, f);
    }
    throw l;
  }
}, "sj");
var Xj = /* @__PURE__ */ __name(function(a) {
  a = parseInt(a, 10);
  return pa(isNaN(a)) ? a : null;
}, "Xj");
var Yj = /* @__PURE__ */ __name(function(a, b, c, d) {
  if (!(a <= b && b <= c)) throw Error("" + Z.i(d) + " Failed:  " + Z.i(a) + "<=" + Z.i(b) + "<=" + Z.i(c));
  return b;
}, "Yj");
var bk = /* @__PURE__ */ __name(function(a) {
  var b = Jg(Zj, a);
  N(b, 0, null);
  var c = N(b, 1, null), d = N(b, 2, null), e = N(b, 3, null), f = N(b, 4, null), g = N(b, 5, null), h = N(b, 6, null), l = N(b, 7, null), n = N(b, 8, null), p = N(b, 9, null), q = N(b, 10, null);
  if (pa(b)) throw Error("Unrecognized date/time syntax: " + Z.i(a));
  a = Xj(c);
  b = (function() {
    var F = Xj(d);
    return r(F) ? F : 1;
  })();
  c = (function() {
    var F = Xj(e);
    return r(F) ? F : 1;
  })();
  var u = (function() {
    var F = Xj(f);
    return r(F) ? F : 0;
  })(), w = (function() {
    var F = Xj(g);
    return r(F) ? F : 0;
  })(), z = (function() {
    var F = Xj(h);
    return r(F) ? F : 0;
  })(), E = (function() {
    a: if (I.j(
      3,
      H(l)
    )) var F = l;
    else if (3 < H(l)) F = l.substring(0, 3);
    else {
      for (F = new ma(l); ; ) if (F.getLength() < 3) F = F.append("0");
      else {
        F = F.toString();
        break a;
      }
      F = void 0;
    }
    F = Xj(F);
    return r(F) ? F : 0;
  })();
  n = (I.j(n, "-") ? -1 : 1) * ((function() {
    var F = Xj(p);
    return r(F) ? F : 0;
  })() * 60 + (function() {
    var F = Xj(q);
    return r(F) ? F : 0;
  })());
  return new W(null, 8, 5, X, [
    a,
    Yj(1, b, 12, "timestamp month field must be in range 1..12"),
    Yj(1, c, ak(b, id(a, 4) === 0 && (id(a, 100) !== 0 || id(a, 400) === 0)), "timestamp day field must be in range 1..last day in month"),
    Yj(0, u, 23, "timestamp hour field must be in range 0..23"),
    Yj(0, w, 59, "timestamp minute field must be in range 0..59"),
    Yj(0, z, I.j(w, 59) ? 60 : 59, "timestamp second field must be in range 0..60"),
    Yj(0, E, 999, "timestamp millisecond field must be in range 0..999"),
    n
  ], null);
}, "bk");
var ek = /* @__PURE__ */ __name(function(a) {
  var b = new Y(null, 3, [Uj, Ya(ck), Jh, Ya(dk), Oi, null], null);
  if (r(r(a) ? Xd(a, "") : a)) {
    a = new pi(a, H(a));
    a: {
      var c = Array(1);
      if (Mc(null)) {
        for (var d = 0, e = B(null); ; ) if (e && d < 1) c[d] = C(e), d += 1, e = G(e);
        else break a;
        c = void 0;
      } else for (d = 0; ; ) if (d < 1) c[d] = null, d += 1;
      else break;
    }
    b = Vj(b, new qi(a, c));
  } else b = null;
  return b;
}, "ek");
var fk = /* @__PURE__ */ __name(function(a) {
  return ai("" + Z.i(a));
}, "fk");
var hk = /* @__PURE__ */ __name(function(a, b) {
  return He(a, new W(null, 2, 5, X, [gk, b], null));
}, "hk");
var mk = /* @__PURE__ */ __name(function(a, b) {
  return Xc(ik, Ce(function(c) {
    return I.j(b, jk.i(c)) && I.j(kk, lk.i(c));
  }, og(gk.i(a))));
}, "mk");
var Mk = /* @__PURE__ */ __name(function(a, b) {
  var c = U(b);
  b = Q(c, nk);
  var d = Q(c, ok), e = Q(c, pk), f = Q(c, qk), g = Q(c, rk);
  c = Q(c, sk);
  c = pg(M([tk, c]));
  c = uk.i(c);
  var h = H(mk(a, f));
  return fk(b) ? new Y(null, 2, [vk, wk, xk, yk], null) : fk(d) ? new Y(null, 3, [vk, wk, xk, zk, Ak, "root \u304C\u7121\u3044\u3068\u3001\u9375\u3092\u5931\u3063\u305F\u3068\u304D\u306B\u9589\u3058\u308B\u3053\u3068\u3082\u56DE\u3059\u3053\u3068\u3082\u3067\u304D\u306A\u304F\u306A\u308B"], null) : fk(e) ? new Y(null, 2, [
    vk,
    wk,
    xk,
    Bk
  ], null) : hk(a, b) != null ? new Y(null, 2, [vk, wk, xk, Ck], null) : h >= c ? new Y(null, 4, [vk, wk, xk, Dk, Ek, Fe(ik, mk(a, f)), Ak, "\u3053\u306E origin \u306E\u67A0\u306F\u57CB\u307E\u3063\u3066\u3044\u308B\u3002close \u3067\u89E3\u653E\u3067\u304D\u308B \u2014\u2014 \u9375\u3092\u5931\u3063\u3066\u3044\u3066\u3082 root \u3067\u9589\u3058\u3089\u308C\u308B"], null) : new Y(null, 3, [vk, Fk, Gk, b, Hk, Ik(a, new W(null, 2, 5, X, [gk, b], null), new Y(null, 6, [ik, b, Jk, d, Kk, e, jk, f, lk, kk, Lk, g], null))], null);
}, "Mk");
var Sk = /* @__PURE__ */ __name(function(a, b) {
  var c = U(b);
  b = Q(c, nk);
  c = Q(c, ok);
  var d = hk(a, b);
  return d == null ? new Y(null, 2, [vk, wk, xk, Nk], null) : Xd(c, Jk.i(d)) ? new Y(null, 2, [vk, wk, xk, Ok], null) : I.j(Pk, lk.i(d)) ? new Y(null, 2, [vk, wk, xk, Qk], null) : new Y(null, 3, [vk, Rk, Gk, b, Hk, Ik(a, new W(null, 3, 5, X, [gk, b, lk], null), Pk)], null);
}, "Sk");
var Yk = /* @__PURE__ */ __name(function(a, b) {
  var c = U(b);
  b = Q(c, nk);
  var d = Q(c, ok);
  c = Q(c, Tk);
  var e = hk(a, b);
  return e == null ? new Y(null, 2, [vk, wk, xk, Nk], null) : Xd(d, Jk.i(e)) ? new Y(null, 2, [vk, wk, xk, Ok], null) : Xd(kk, lk.i(e)) ? new Y(null, 2, [vk, wk, xk, Uk], null) : fk(c) ? new Y(null, 2, [vk, wk, xk, Bk], null) : I.j(c, Kk.i(e)) ? new Y(null, 3, [vk, wk, xk, Vk, Ak, "\u540C\u3058\u9375\u306B\u56DE\u3057\u3066\u3082\u3001\u6F0F\u308C\u305F\u9375\u306F\u5931\u52B9\u3057\u306A\u3044"], null) : new Y(null, 4, [vk, Wk, Gk, b, Xk, Kk.i(e), Hk, Ik(a, new W(null, 3, 5, X, [gk, b, Kk], null), c)], null);
}, "Yk");
var bl = /* @__PURE__ */ __name(function(a, b) {
  var c = U(b);
  b = Q(c, nk);
  c = Q(c, pk);
  a = hk(a, b);
  return a == null ? new Y(null, 2, [vk, Zk, xk, Nk], null) : Xd(kk, lk.i(a)) ? new Y(null, 2, [vk, Zk, xk, Uk], null) : fk(c) ? new Y(null, 2, [vk, Zk, xk, Bk], null) : Xd(c, Kk.i(a)) ? new Y(null, 2, [vk, Zk, xk, $k], null) : new Y(null, 2, [vk, al, Gk, b], null);
}, "bl");
var cl = /* @__PURE__ */ __name(function(a, b) {
  if (ea(a, "{") && fa(a, "}")) {
    var c = X, d = X, e = Vg.i, f = H(a) - 1;
    a = new W(null, 2, 5, c, [true, new W(null, 2, 5, d, [e.call(Vg, a.substring(1, f)), b], null)], null);
  } else a = new W(null, 2, 5, X, [I.j(a, b), null], null);
  return a;
}, "cl");
var hl = /* @__PURE__ */ __name(function(a, b) {
  var c = De(ai, Yh(
    b,
    /\//
  ));
  return de(function(d) {
    var e = dl.i(d);
    e = De(ai, Yh(e, /\//));
    return I.j(a, el.i(d)) && I.j(H(e), H(c)) ? (e = V.u(cl, e, c), be(C, e) ? Je.u(d, fl, Gf.j(Wd, oe(sc, e))) : null) : null;
  }, gl);
}, "hl");
var kl = /* @__PURE__ */ __name(function(a) {
  var b = U(a);
  a = Q(b, el);
  var c = Q(b, dl), d = Q(b, il);
  b = Q(b, jl);
  return Vh("\n", new W(null, 5, 5, X, ["mail-relay.authz.v1", vg(r(a) ? a : "").toUpperCase(), "" + Z.i(c), "" + Z.i(d), "" + Z.i(b)], null));
}, "kl");
var ll = /* @__PURE__ */ __name(function(a, b) {
  a = typeof a === "number" ? a : typeof a === "string" ? Rh(Zh(a)) : null;
  return Nc(r(a) ? Math.abs(b - a) <= 300 : a);
}, "ll");
var ml = /* @__PURE__ */ __name(function(a) {
  a = a == null ? null : "" + Z.i(a);
  a = a == null ? null : Zh(a);
  return r(r(a) ? ea(a.toLowerCase(), "bearer ") : a) ? Yd(Zh(a.substring(7))) : null;
}, "ml");
var ol = /* @__PURE__ */ __name(function(a) {
  for (var b = [], c = arguments.length, d = 0; ; ) if (d < c) b.push(arguments[d]), d += 1;
  else break;
  return nl(arguments[0], 1 < b.length ? new A(b.slice(1), 0, null) : null);
}, "ol");
var nl = /* @__PURE__ */ __name(function(a, b) {
  b = U(b);
  return pg(M([new Y(null, 2, [pl, ql, rl, a], null), b]));
}, "nl");
var Il = /* @__PURE__ */ __name(function(a) {
  var b = U(a), c = Q(b, sl);
  a = Q(b, el);
  var d = Q(b, dl), e = Q(b, tl);
  b = Q(b, ul);
  switch (c instanceof T ? c.Ka : null) {
    case "none":
      return new Y(
        null,
        1,
        [pl, vl],
        null
      );
    case "key":
      return a = ml(Q(e, "authorization")), r(a) ? new Y(null, 2, [pl, wl, xl, a], null) : ol(yl);
    case "root":
      c = (function() {
        var l = Q(e, "x-relay-root");
        l = l == null ? null : "" + Z.i(l);
        l = l == null ? null : Zh(l);
        return l == null ? null : Yd(l);
      })();
      var f = (function() {
        var l = Q(e, "x-relay-signature");
        l = l == null ? null : "" + Z.i(l);
        l = l == null ? null : Zh(l);
        return l == null ? null : Yd(l);
      })(), g = (function() {
        var l = Q(e, "x-relay-timestamp");
        l = l == null ? null : "" + Z.i(l);
        l = l == null ? null : Zh(l);
        return l == null ? null : Yd(l);
      })(), h = (function() {
        var l = Q(e, "x-relay-nonce");
        l = l == null ? null : "" + Z.i(l);
        l = l == null ? null : Zh(l);
        return l == null ? null : Yd(l);
      })();
      return pa(c) ? ol(zl) : pa(f) ? nl(Al, M([Ak, "DID \u3060\u3051\u3067\u901A\u3059\u3068\u3001\u516C\u958B\u306E\u8B58\u5225\u5B50\u3092\u77E5\u308B\u8AB0\u3067\u3082\u4ED6\u4EBA\u306E\u7BB1\u3092\u9589\u3058\u3089\u308C\u308B"])) : pa(g) ? ol(Bl) : pa(h) ? ol(Cl) : ll(g, b) ? new Y(null, 4, [pl, ok, Dl, c, El, f, Fl, kl(new Y(null, 4, [el, a, dl, d, il, g, jl, h], null))], null) : ol(Gl);
    default:
      return ol(Hl);
  }
}, "Il");
var Jl = /* @__PURE__ */ __name(function(a, b, c) {
  return "mail:" + Z.i(a) + ":" + Z.i(b) + ":" + Z.i(c);
}, "Jl");
var Ol = /* @__PURE__ */ __name(function(a, b) {
  return new Y(null, 4, [Kl, "mail/" + Z.i(a) + "/" + Z.i(b) + "/raw", Ll, "mail/" + Z.i(a) + "/" + Z.i(b) + "/parsed", Ml, "mail/" + Z.i(a) + "/" + Z.i(b) + "/envelope.json", Nl, "index/" + Z.i(a) + "/" + Z.i(b)], null);
}, "Ol");
var Pl = /* @__PURE__ */ __name(function(a) {
  return Fe(function(b) {
    return parseInt(a.substring(b, b + 2), 16);
  }, Dg(0, H(a), 2));
}, "Pl");
var Ql = /* @__PURE__ */ __name(function(a) {
  a = Ae(function(b) {
    return V.j(function(c) {
      return (b & 1 << c) != 0 ? 1 : 0;
    }, Dg(7, -1, -1));
  }, M([a]));
  return Od(Z, V.j(function(b) {
    b = ze.j(b, ye(5 - H(b), 0));
    return nc("abcdefghijklmnopqrstuvwxyz234567", ta(function(c, d) {
      return 2 * c + d;
    }, 0, b));
  }, wg(5, 5, a)));
}, "Ql");
var vm = /* @__PURE__ */ __name(function(a) {
  return ig([Rl, Sl, Tl, Ul, Vl, Wl, Xl, Yl, Zl, nk, $l, am, bm, cm, dm, em], [fm.i(a), gm.i(a) === true, hm.i(a), im.i(a) === true, jm.i(a), km.i(a), lm.i(a), mm.i(a), nm.i(a), om.i(a), (function() {
    var b = pm.i(a);
    return b == null ? null : vg(b);
  })(), (function() {
    var b = qm.i(a);
    return b == null ? null : vg(b);
  })(), (function() {
    var b = rm.i(a);
    return b == null ? null : vg(b);
  })(), (function() {
    var b = sm.i(a);
    return b == null ? null : vg(b);
  })(), Fe(function(b) {
    return b instanceof T ? od("" + Z.i(b), 1) : "" + Z.i(b);
  }, tm.i(a)), um.i(a)]);
}, "vm");
var wm = /* @__PURE__ */ __name(function(a) {
  return ai(r(a) ? a : "") ? new W(null, 1, 5, X, [""], null) : Fe(function(b) {
    return Od(Z, b);
  }, wg(1048576, 1048576, a));
}, "wm");
var Am = /* @__PURE__ */ __name(function(a) {
  return ta(xm, 1, ye(
    ym.i(a),
    zm.i(a)
  ));
}, "Am");
var Bm = /* @__PURE__ */ __name(function(a) {
  return R.j(bf(V.j(function(b) {
    return b + 2;
  }, Eg(ym.i(a)))), 1);
}, "Bm");
var Dm = /* @__PURE__ */ __name(function(a, b) {
  var c = zm.i(a);
  a = id(ta(Cm, 0, V.u(xm, Bm(a), b)), c);
  return id(c - a, c);
}, "Dm");
var Em = /* @__PURE__ */ __name(function(a, b) {
  var c = zm.i(a);
  return bf(V.j(function(d) {
    d = ta(xm, 1, ye(ym.i(a) - 1 - d, c));
    return id(jd(b, d), c);
  }, Eg(ym.i(a))));
}, "Em");
var Fm = /* @__PURE__ */ __name(function(a, b) {
  var c = zm.i(a);
  return ta(function(d, e) {
    return d * c + e;
  }, 0, te(ym.i(a), b));
}, "Fm");
var Qm = /* @__PURE__ */ __name(function(a, b) {
  if (Oc(b) && 0 <= b && b < Am(a)) {
    var c = Em(a, b);
    c = R.j(c, Dm(a, c));
    var d = Fe(function(e) {
      return Q(Gm.i(a), e);
    }, c);
    return new Y(
      null,
      4,
      [Hm, b, Im, c, Jm, d, Km, Vh("-", d)],
      null
    );
  }
  return new Y(null, 1, [Lm, new W(null, 1, 5, X, [new Y(null, 3, [Mm, Nm, Om, b, Pm, Am(a)], null)], null)], null);
}, "Qm");
var Zm = /* @__PURE__ */ __name(function(a, b) {
  a: {
    var c = zm.i(a);
    var d = 65536 - id(65536, c);
    if (c > 65536) c = new Y(null, 1, [Lm, new W(null, 1, 5, X, [new Y(null, 3, [Mm, Rm, Sm, c, Tm, 65536], null)], null)], null);
    else {
      var e = B(b);
      b = Ee;
      for (var f = 0; ; ) {
        if (I.j(H(b), ym.i(a))) {
          c = new Y(null, 2, [Im, b, Um, f], null);
          break a;
        }
        if (H(e) < 2) {
          c = new Y(null, 1, [Lm, new W(null, 1, 5, X, [new Y(
            null,
            5,
            [Mm, Vm, Um, f, Wm, H(b), Xm, ym.i(a), Ym, "\u68C4\u5374\u62BD\u51FA\u306A\u306E\u3067\u5FC5\u8981\u306A byte \u6570\u306F\u5165\u529B\u306B\u4F9D\u308B\u3002\u5C3D\u304D\u305F\u3089\u8DB3\u3057\u3066\u547C\u3073\u76F4\u3059"],
            null
          )], null)], null);
          break a;
        }
        e = B(e);
        var g = C(e);
        e = G(e);
        var h = C(e);
        e = G(e);
        g = 256 * (g & 255) + (h & 255);
        g < d ? (b = R.j(b, id(g, c)), f += 2) : f += 2;
      }
      c = void 0;
    }
  }
  if (r(Lm.i(c))) return c;
  d = Im.i(c);
  return Je.u(Qm(a, Fm(a, d)), Um, Um.i(c));
}, "Zm");
var $m = /* @__PURE__ */ __name(function(a) {
  a = a == null ? null : "" + Z.i(a);
  a = a == null ? null : Zh(a);
  a = a == null ? null : a.toLowerCase();
  return a == null ? null : Yd(a);
}, "$m");
var an = /* @__PURE__ */ __name(function(a) {
  a = a == null ? null : "" + Z.i(a);
  a = a == null ? null : Zh(a);
  a = a == null ? null : a.toLowerCase();
  return a == null ? null : Yd(a);
}, "an");
var en = /* @__PURE__ */ __name(function(a, b) {
  return De(
    function(c) {
      return I.j(bn, cn.i(c));
    },
    og(Ie(a, new W(null, 2, 5, X, [dn, b], null), Wd))
  );
}, "en");
var gn = /* @__PURE__ */ __name(function(a, b) {
  b = $m(b);
  var c = He(a, new W(null, 2, 5, X, [fn, b], null));
  return He(a, new W(null, 3, 5, X, [dn, c, b], null));
}, "gn");
var hn = /* @__PURE__ */ __name(function(a, b) {
  return He(a, new W(null, 2, 5, X, [fn, $m(b)], null));
}, "hn");
var Nn = /* @__PURE__ */ __name(function(a, b) {
  b = U(b);
  var c = Q(b, ok), d = Q(b, jn), e = Q(b, kn), f = Q(b, ln), g = Q(b, mn), h = Q(b, nn), l = Q(b, on), n = Q(b, rk);
  b = (function() {
    var q = c == null ? null : "" + Z.i(c);
    return q == null ? null : Yd(q);
  })();
  var p = an(d);
  e = $m(e);
  d = bf(en(a, b));
  f = r(r(b) ? r(p) ? e : p : b) ? Zm(g, f) : null;
  if (b == null) return new Y(
    null,
    1,
    [pn, new W(null, 1, 5, X, [new Y(null, 1, [qn, rn], null)], null)],
    null
  );
  if (p == null) return new Y(null, 1, [pn, new W(null, 1, 5, X, [new Y(null, 2, [qn, sn, tn, "\u76F8\u624B\u3092\u8A18\u9332\u3057\u306A\u3044 persona \u306F\u3001\u540C\u3058\u30A2\u30C9\u30EC\u30B9\u3092 2 \u793E\u306B\u6E21\u3059\u4E8B\u6545\u3092\u9632\u3052\u306A\u3044"], null)], null)], null);
  if (e == null) return new Y(null, 1, [pn, new W(null, 1, 5, X, [new Y(null, 1, [qn, un], null)], null)], null);
  if (r(Lm.i(f))) return new Y(null, 1, [pn, new W(null, 1, 5, X, [new Y(null, 2, [qn, vn, wn, Lm.i(f)], null)], null)], null);
  if (Oc(h) && H(d) >= h) return new Y(null, 1, [pn, new W(null, 1, 5, X, [new Y(null, 4, [
    qn,
    xn,
    yn,
    h,
    zn,
    H(d),
    tn,
    "\u4E0A\u9650\u306F\u4FE1\u983C\u306E\u6BB5\u968E\u304C\u6C7A\u3081\u308B\u3002\u6BB5\u968E\u3092\u4E0A\u3052\u308B\u304B\u3001\u4F7F\u3063\u3066\u3044\u306A\u3044 persona \u3092 burn \u3059\u308B"
  ], null)], null)], null);
  h = Km.i(f);
  f = "" + Z.i(h) + "@" + Z.i(e);
  if (Qc(An.i(a), f) || Qc(fn.i(a), f)) return new Y(null, 1, [pn, new W(null, 1, 5, X, [new Y(null, 3, [qn, Bn, Cn, f, tn, "\u5225\u306E\u30A8\u30F3\u30C8\u30ED\u30D4\u30FC\u3067\u5F15\u304D\u76F4\u3059\u3002burn \u6E08\u307F\u306E\u30A2\u30C9\u30EC\u30B9\u306F\u6C38\u4E45\u306B\u518D\u767A\u884C\u3057\u306A\u3044"], null)], null)], null);
  n = ig([Dn, En, Fn, Gn, Hn, In, Cn, cn, Jn], [(function() {
    var q = l == null ? null : "" + Z.i(l);
    return q == null ? null : Yd(q);
  })(), "persona.core.v1", n, tg, n, p, f, kk, h]);
  return new Y(null, 3, [Kn, n, Ln, Ge(function(q) {
    return I.j(p, In.i(q));
  }, d), Mn, Ik(Ik(a, new W(
    null,
    3,
    5,
    X,
    [dn, b, f],
    null
  ), n), new W(null, 2, 5, X, [fn, f], null), b)], null);
}, "Nn");
var Qn = /* @__PURE__ */ __name(function(a, b) {
  var c = (/* @__PURE__ */ new Date()).toISOString();
  b = $m(b);
  var d = hn(a, b), e = gn(a, b);
  e == null ? a = new Y(null, 1, [pn, new W(null, 1, 5, X, [new Y(null, 2, [qn, On, Cn, b], null)], null)], null) : I.j(bn, cn.i(e)) ? a = new Y(null, 1, [pn, new W(null, 1, 5, X, [new Y(null, 3, [qn, Pn, Cn, b, tn, "burn \u306F\u623B\u305B\u306A\u3044\u3002\u623B\u305B\u308B\u3068\u3001\u6614\u306E\u76F8\u624B\u3068\u65B0\u3057\u3044\u76F8\u624B\u304C\u540C\u3058\u30A2\u30C9\u30EC\u30B9\u3092\u898B\u308B"], null)], null)], null) : I.j(bn, cn.i(e)) ? a = new Y(null, 2, [Kn, e, Mn, a], null) : (c = Je.J(e, cn, bn, M([Hn, c])), a = Ik(a, new W(null, 3, 5, X, [dn, d, b], null), c), a = I.j(bn, bn) ? Le(a, An, R, b) : a, a = new Y(null, 2, [Kn, c, Mn, a], null));
  return a;
}, "Qn");
var Rn = /* @__PURE__ */ __name(function(a) {
  a = a == null ? null : "" + Z.i(a);
  a = a == null ? null : Zh(a);
  a = a == null ? null : a.toLowerCase();
  a = a == null ? null : Yd(a);
  if (r(a)) {
    var b = ci(a, "@");
    return r(b) ? a.substring(b + 1) : a;
  }
  return null;
}, "Rn");
var Sn = /* @__PURE__ */ __name(function(a, b) {
  if (r(a)) if (r(b)) {
    var c;
    (c = I.j(a, b)) || (b = "." + Z.i(b), c = fa(a, b));
    a = c;
  } else a = b;
  return Nc(a);
}, "Sn");
var Tn = /* @__PURE__ */ __name(function(a) {
  a = a == null ? null : "" + Z.i(a);
  a = a == null ? null : Zh(a);
  a = a == null ? null : a.toLowerCase();
  return a == null ? null : Yd(a);
}, "Tn");
var zo = /* @__PURE__ */ __name(function(a) {
  var b = U(a), c = Q(b, Un), d = Q(b, Vn);
  a = Q(b, Rl);
  var e = Q(b, Wn), f = Q(b, Xn);
  b = Q(b, Yn);
  c = hk(c, a);
  if (c == null) return new Y(null, 2, [vk, ql, xk, Zn], null);
  if (Xd(kk, lk.i(c))) return new Y(null, 3, [vk, ql, xk, $n, Ak, "\u9589\u3058\u305F\u7BB1\u306B\u6E9C\u3081\u7D9A\u3051\u308B\u3068\u3001close \u304C\u89E3\u653E\u306B\u306A\u3089\u306A\u3044"], null);
  if (I.j(ao, e)) return new Y(null, 4, [vk, bo, co, a, eo, null, fo, Ee], null);
  e = U(new Y(null, 3, [Xn, f, Yn, b, go, a], null));
  f = Q(e, Xn);
  c = Q(e, Yn);
  e = Q(e, go);
  d = gn(d, f);
  f = cn.i(d);
  c = Rn(c);
  b = In.i(d);
  var g = r(d) ? (g = I.j(kk, f)) ? r(c) ? r(b) ? !Sn(c, b) : b : c : g : d;
  c = r(g) ? R.j(Ee, new Y(
    null,
    4,
    [ho, io, jo, c, ko, b, lo, "\u3053\u306E alias \u306F\u5225\u306E\u76F8\u624B\u306E\u305F\u3081\u306B\u4F5C\u3089\u308C\u3066\u3044\u308B\u3002\u6F0F\u308C\u305F\u304B\u58F2\u3089\u308C\u305F\u53EF\u80FD\u6027"],
    null
  )) : Ee;
  e = d == null ? new Y(null, 3, [mo, ql, no, oo, po, c], null) : I.j(bn, f) ? new Y(null, 3, [mo, ql, no, qo, po, c], null) : I.j(ro, f) ? new Y(null, 3, [mo, ql, no, so, po, c], null) : ai("" + Z.i(e)) ? new Y(null, 4, [mo, ql, no, to, lo, "\u672C\u4F53\u306E\u53D7\u3051\u53D6\u308A\u5148\u304C\u6E21\u3055\u308C\u3066\u3044\u306A\u3044\u3002\u9ED9\u3063\u3066\u6368\u3066\u306A\u3044", po, c], null) : new Y(null, 4, [mo, uo, vo, e, wo, r(d) ? new Y(null, 1, [Cn, Cn.i(d)], null) : null, po, c], null);
  d = bf(po.i(e));
  if (I.j(uo, mo.i(e))) a = new Y(null, 4, [vk, bo, co, a, eo, wo.i(e), fo, d], null);
  else {
    a: switch (a = no.i(e), a instanceof T ? a.Ka : null) {
      case "persona.relay/address-burned":
        a = xo;
        break a;
      case "persona.relay/address-disabled":
        a = yo;
        break a;
      default:
        a = Zn;
    }
    a = new Y(null, 3, [vk, ql, xk, a, fo, d], null);
  }
  return a;
}, "zo");
var Bo = /* @__PURE__ */ __name(function(a, b) {
  var c = U(b), d = Q(c, Xn);
  b = Q(c, Yn);
  c = Q(c, Wn);
  I.j(ao, c) || (d = d == null ? null : "" + Z.i(d), d = d == null ? null : Zh(d), d = d == null ? null : d.toLowerCase(), c = hn(a, d), b = Rn(b), a = r(r(c) ? r(b) ? gn(a, d) : b : c) ? Ao.ca(a, new W(null, 4, 5, X, [dn, c, d, Gn], null), je(tg), b) : a);
  return a;
}, "Bo");
var Do = /* @__PURE__ */ __name(function(a) {
  a = U(a);
  var b = Q(a, Nl);
  a = X;
  var c = fm.i(b), d = "size=" + Z.i(lm.i(b)), e = "spf=" + Z.i(sm.i(b)), f = "dkim=" + Z.i(rm.i(b)), g = "signals=" + Z.i(H(tm.i(b))), h = Z, l = h.i;
  b = pm.i(b);
  return Vh(" ", new W(null, 7, 5, a, ["inbound", c, d, e, f, g, "custody=" + l.call(h, vg(r(b) ? b : Co))], null));
}, "Do");
var Fo = /* @__PURE__ */ __name(function(a, b) {
  return new Response(JSON.stringify(Eo(b)), { status: a, headers: { "content-type": "application/json" } });
}, "Fo");
var Go = /* @__PURE__ */ __name(function(a) {
  a = atob(a);
  for (var b = new Uint8Array(a.length), c = a.length, d = 0; ; ) if (d < c) b[d] = a.charCodeAt(d), d += 1;
  else break;
  return b;
}, "Go");
var Io = /* @__PURE__ */ __name(function(a, b) {
  if (Xd(a.length, b.length)) return false;
  var c = crypto.subtle.timingSafeEqual;
  return r(c) ? c.call(crypto.subtle, a, b) : ta(Ho, 0, V.j(function(d) {
    return a[d] ^ b[d];
  }, Eg(a.length))) === 0;
}, "Io");
var Jo = /* @__PURE__ */ __name(function(a) {
  return oe(function(b) {
    var c = b.split(",", 2);
    b = N(c, 0, null);
    c = N(c, 1, null);
    b = I.j(b, "v1");
    return r(b ? c : b) ? c : null;
  }, (r(a) ? a : "").split(" "));
}, "Jo");
var Ko = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  var g = Number(c), h = (function() {
    var n = Number.isFinite(g);
    return r(n) ? Math.abs(f - g) <= 300 : n;
  })(), l = r((function() {
    var n = typeof a === "string";
    return n ? a.startsWith("whsec_") : n;
  })()) ? a.slice(6) : null;
  return pa(r(h) ? r(l) ? B(b) && B(Jo(d)) : l : h) ? Promise.resolve(false) : crypto.subtle.importKey(
    "raw",
    Go(l),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  ).then(function(n) {
    var p = crypto.subtle, q = p.sign;
    var u = "" + Z.i(b) + "." + Z.i(c) + "." + Z.i(e);
    u = new TextEncoder().encode(u);
    return q.call(p, "HMAC", n, u);
  }).then(function(n) {
    var p = new Uint8Array(n);
    return Nc(de(function(q) {
      try {
        return Io(p, Go(q));
      } catch (u) {
        return false;
      }
    }, Jo(d)));
  }).catch(function() {
    return false;
  });
}, "Ko");
var Lo = /* @__PURE__ */ __name(function(a) {
  a = a.RESEND_FETCH;
  return r(a) ? a : fetch;
}, "Lo");
var Mo = /* @__PURE__ */ __name(function(a) {
  a = a.RESEND_RECEIVING_DOMAINS;
  return r(a) ? ug(De(Dc, V.j(function(b) {
    return b.trim().toLowerCase();
  }, a.split(",")))) : new rg(null, new Y(
    null,
    1,
    ["relay.itonami.cloud", null],
    null
  ), null);
}, "Mo");
var No = /* @__PURE__ */ __name(function(a) {
  a = a == null ? null : a.split("@");
  a = a == null ? null : tc(a);
  return a == null ? null : a.toLowerCase();
}, "No");
var Yo = /* @__PURE__ */ __name(function(a, b) {
  var c = a.RESEND_API_KEY;
  return Xd(Oo, Po.i(b)) ? Promise.resolve(new Y(null, 3, [Qo, Po.i(b), Ro, So, To, "this host only executes :resend requests"], null)) : ai("" + Z.i(c)) ? Promise.resolve(new Y(null, 3, [Qo, Oo, Ro, So, To, "RESEND_API_KEY is not bound"], null)) : (function() {
    var d = Uo.i(b), e = {
      method: "POST",
      headers: { authorization: "Bearer " + Z.i(c), "content-type": "application/json" },
      body: JSON.stringify(Eo(Vo.i(b)))
    }, f = Lo(a);
    return f.j ? f.j(d, e) : f.call(null, d, e);
  })().then(function(d) {
    return d.json().then(function(e) {
      r(d.ok) ? e = new Y(null, 3, [Qo, Oo, Ro, Wo, Xo, e.id], null) : (e = e == null ? null : e.message, e = r(e) ? e : "HTTP " + Z.i(d.status), e = new Y(null, 3, [Qo, Oo, Ro, So, To, e], null));
      return e;
    });
  }).catch(function(d) {
    return new Y(null, 3, [Qo, Oo, Ro, So, To, d.message], null);
  });
}, "Yo");
var Zo = /* @__PURE__ */ __name(function(a, b) {
  return (function() {
    var c = a.RESEND_API_BASE;
    c = "" + Z.i(r(c) ? c : "https://api.resend.com") + "/emails/receiving/" + Z.i(encodeURIComponent(b));
    var d = { headers: { authorization: "Bearer " + Z.i(a.RESEND_API_KEY) } }, e = Lo(a);
    return e.j ? e.j(c, d) : e.call(null, c, d);
  })().then(function(c) {
    if (r(c.ok)) return c.json();
    throw Error("Resend receiving API HTTP " + Z.i(c.status));
  });
}, "Zo");
var dp = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  return pa(e) ? Promise.resolve(new Y(null, 1, [$o, true], null)) : e.json().then(function(f) {
    return I.j("done", f.state) ? new Y(null, 1, [ap, true], null) : d - (function() {
      var g = f.at;
      return r(g) ? g : 0;
    })() < 600 ? new Y(null, 1, [$o, true], null) : a.put(b, c, { onlyIf: { etagMatches: e.etag } }).then(function(g) {
      return r(g) ? new Y(null, 3, [bp, true, wl, b, cp, g.etag], null) : new Y(null, 1, [$o, true], null);
    });
  });
}, "dp");
var ep = /* @__PURE__ */ __name(function(a, b, c) {
  var d = "events/resend/" + Z.i(b), e = JSON.stringify({ state: "processing", at: c });
  return a.put(d, e, { onlyIf: { etagDoesNotMatch: "*" } }).then(function(f) {
    return r(f) ? new Y(null, 3, [bp, true, wl, d, cp, f.etag], null) : a.get(d).then(function(g) {
      return dp(a, d, e, c, g);
    });
  });
}, "ep");
var fp = /* @__PURE__ */ __name(function(a, b, c, d) {
  return a.put(b, JSON.stringify({ state: "done", at: d }), { onlyIf: { etagMatches: c } });
}, "fp");
var np = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  e = U(e);
  var g = Q(e, gp), h = Q(e, hp), l = Q(
    e,
    ip
  );
  e = b.raw;
  var n = r(e) ? e.download_url : null, p = a.MAIL_BUCKET;
  if (!r(n)) throw Error("Resend received email has no raw download URL");
  return (function() {
    var q = Lo(a);
    return q.i ? q.i(n) : q.call(null, n);
  })().then(function(q) {
    if (!r(q.ok)) throw Error("Resend raw download HTTP " + Z.i(q.status));
    q = q.body;
    return h.j ? h.j(q, 26214400) : h.call(null, q, 26214400);
  }).then(function(q) {
    var u = l.i ? l.i(q) : l.call(null, q), w = bf(Ce(function(z) {
      return Qc(Mo(a), No(z));
    }, M(b.to)));
    return Promise.all(Eo(V.j(function(z) {
      z = new Y(null, 5, [
        em,
        z,
        Zl,
        b.from,
        Kl,
        u,
        Xl,
        q.length,
        jp,
        b.created_at
      ], null);
      return g.j ? g.j(a, z) : g.call(null, a, z);
    }, w))).then(function(z) {
      return fp(p, c, d, f).then(function(E) {
        if (pa(E)) throw Error("Resend event lease was lost before commit");
        return new Y(null, 2, [kp, bf(Ce(lp, M(z))), mp, bf(Ce(mp, M(z)))], null);
      });
    });
  });
}, "np");
var op = /* @__PURE__ */ __name(function(a, b, c, d) {
  b = b.data;
  var e = r(b) ? b.email_id : null;
  b = a.MAIL_BUCKET;
  if (!r(r(e) ? r(b) ? a.RESEND_API_KEY : b : e)) throw Error("Resend receiving bindings are incomplete");
  return ep(b, e, d).then(function(f) {
    f = U(f);
    var g = Q(f, bp), h = Q(f, ap), l = Q(f, $o), n = Q(f, wl), p = Q(f, cp);
    return r(h) ? new Y(null, 1, [ap, true], null) : r(l) ? new Y(null, 1, [$o, true], null) : pa(g) ? new Y(null, 1, [$o, true], null) : Zo(a, e).then(function(q) {
      return np(a, q, n, p, c, d);
    });
  });
}, "op");
var qp = /* @__PURE__ */ __name(function(a) {
  var b = U(a);
  a = Q(b, ap);
  var c = Q(b, $o);
  b = Q(b, kp);
  return r(a) ? Fo(200, new Y(null, 2, [pp, true, ap, true], null)) : r(c) ? Fo(409, new Y(null, 2, [pp, false, $o, true], null)) : Fo(200, new Y(null, 2, [pp, true, kp, H(b)], null));
}, "qp");
var sp = /* @__PURE__ */ __name(function(a, b, c, d) {
  a = a.headers;
  var e = Math.floor(Date.now() / 1e3);
  return Ko(
    b.RESEND_WEBHOOK_SECRET,
    a.get("svix-id"),
    a.get("svix-timestamp"),
    a.get("svix-signature"),
    c,
    e
  ).then(function(f) {
    if (pa(f)) return Fo(401, new Y(null, 2, [pp, false, To, "invalid signature"], null));
    var g = JSON.parse(c);
    f = (function() {
      var h = g == null ? null : g.data;
      h = h == null ? null : h.to;
      return h == null ? null : M(h);
    })();
    return I.j("email.received", g.type) ? pa(de(function(h) {
      return Qc(Mo(b), No(h));
    }, f)) ? Fo(200, new Y(null, 2, [pp, true, rp, true], null)) : op(b, g, d, e).then(qp) : Fo(200, new Y(null, 2, [pp, true, rp, true], null));
  });
}, "sp");
var wp = /* @__PURE__ */ __name(function(a, b) {
  var c = new Y(null, 3, [
    gp,
    tp,
    hp,
    up,
    ip,
    vp
  ], null), d = new URL(a.url);
  return Xd("/webhooks/resend", d.pathname) ? Promise.resolve(Fo(404, new Y(null, 1, [pp, false], null))) : Xd("POST", a.method) ? Promise.resolve(Fo(405, new Y(null, 1, [pp, false], null))) : pa(b.RESEND_WEBHOOK_SECRET) ? Promise.resolve(Fo(503, new Y(null, 2, [pp, false, To, "webhook not configured"], null))) : (function() {
    var e = a.body, f = hp.i(c);
    return f.j ? f.j(e, 1048576) : f.call(null, e, 1048576);
  })().then(function(e) {
    return new TextDecoder().decode(e);
  }).then(function(e) {
    return sp(a, b, e, c);
  }).catch(function(e) {
    console.error(JSON.stringify({
      event: "resend-inbound-failed",
      error: e.message
    }));
    return Fo(500, new Y(null, 2, [pp, false, To, "inbound processing failed"], null));
  });
}, "wp");
var yp = /* @__PURE__ */ __name(function(a) {
  if (typeof a === "string" && B(a) && be(function(p) {
    return Qc(xp, p);
  }, a)) {
    for (var b = [0], c = B(a), d = null, e = 0, f = 0; ; ) if (f < e) {
      var g = d.na(null, f);
      g = qe(xp.i ? xp.i(g) : xp.call(null, g));
      for (var h = b.length, l = 0; ; ) if (l < h) {
        var n = b[l] * 58 + Ya(g);
        b[l] = n & 255;
        re(g, n >> 8);
        l += 1;
      } else break;
      for (; ; ) if (Ya(g) > 0) b.push(Ya(g) & 255), yh.u(g, kd, 8);
      else break;
      f += 1;
    } else if (c = B(c)) {
      if (Kc(c)) e = xb(c), c = yb(c), d = e, e = H(e);
      else {
        d = C(c);
        d = qe(xp.i ? xp.i(d) : xp.call(null, d));
        e = b.length;
        for (f = 0; ; ) if (f < e) g = b[f] * 58 + Ya(d), b[f] = g & 255, re(d, g >> 8), f += 1;
        else break;
        for (; ; ) if (Ya(d) > 0) b.push(Ya(d) & 255), yh.u(d, kd, 8);
        else break;
        c = G(c);
        d = null;
        e = 0;
      }
      f = 0;
    } else break;
    a = H(xg(function(p) {
      return I.j("1", p);
    }, a));
    b = td(M(b));
    b = ze.j(ye(a, 0), b);
    return Uint8Array.from(Eo(bf(b)));
  }
  return null;
}, "yp");
var Ap = /* @__PURE__ */ __name(function(a) {
  if (typeof a === "string" && ea(a, "did:key:z") && (a = yp(a.substring(8).substring(1)), r(a))) {
    var b = bf(M(a));
    if (I.j(zp, jf(b, 0, si.j(2, H(b)))) && I.j(34, H(b))) {
      a = Uint8Array;
      var c = a.from;
      b = jf(b, 2, H(b));
      a = c.call(a, Eo(b));
    } else a = null;
    return a;
  }
  return null;
}, "Ap");
var Bp = /* @__PURE__ */ __name(function(a) {
  if (typeof a === "string" && B(a)) try {
    var b = Uh(Uh(a, "-", "+"), "_", "/"), c = "" + Z.i(b) + Z.i(Od(Z, ye(id(4 - id(b.length, 4), 4), "="))), d = atob(c), e = new Uint8Array(d.length), f = d.length;
    for (a = 0; ; ) if (a < f) e[a] = d.charCodeAt(a), a += 1;
    else break;
    return e;
  } catch (g) {
    return null;
  }
  else return null;
}, "Bp");
var Cp = /* @__PURE__ */ __name(function(a) {
  return crypto.subtle.importKey("raw", a, { name: "Ed25519" }, false, ["verify"]).catch(function() {
    return crypto.subtle.importKey("raw", a, {
      name: "NODE-ED25519",
      namedCurve: "NODE-ED25519"
    }, false, ["verify"]);
  });
}, "Cp");
var Dp = /* @__PURE__ */ __name(function(a, b, c) {
  a = Ap(a);
  var d = Bp(b);
  return pa(r(a) ? r(d) ? I.j(64, d.length) : d : a) ? Promise.resolve(false) : Cp(a).then(function(e) {
    return crypto.subtle.verify({ name: "Ed25519" }, e, d, new TextEncoder().encode(c));
  }).then(Nc).catch(function() {
    return false;
  });
}, "Dp");
var Mp = /* @__PURE__ */ __name(function(a, b) {
  b = U(b);
  var c = Q(b, Ep), d = Q(b, Fp);
  return pg(M([Gp, new Y(null, 3, [Hp, a, Ip, r(d) ? d : 0, Jp, Ee], null), r(c) ? new Y(null, 1, [Kp, c], null) : null, Lp.J(b, Ep, M([Fp]))]));
}, "Mp");
var Np = /* @__PURE__ */ __name(function(a) {
  return Fe(function(b) {
    return id(jd(
      a,
      b
    ), 256);
  }, new W(null, 4, 5, X, [16777216, 65536, 256, 1], null));
}, "Np");
var Qp = /* @__PURE__ */ __name(function(a, b, c) {
  var d = U(a);
  a = Q(d, Hp);
  d = Q(d, Op);
  b = Vh("|", new W(null, 4, 5, X, ["kotoba/envelope/wrap", d, a, b], null));
  return I.j(Pp, c) ? "" + Z.i(b) + "|" + Z.i(vg(Pp)) : b;
}, "Qp");
var Sp = /* @__PURE__ */ __name(function(a, b) {
  var c = U(b), d = Q(c, Rp);
  return Ke(a, Jp, function(e) {
    e = bf(De(function(f) {
      return I.j(d, Rp.i(f));
    }, e));
    return R.j(e, c);
  });
}, "Sp");
var Wp = /* @__PURE__ */ __name(function(a, b) {
  var c = Tp[a];
  if (c !== void 0) return c;
  try {
    Up.push(a);
    var d = Vp[a], e = shadow$provide[a];
    if (d === void 0) {
      if (e === void 0) throw "Module not provided: " + a;
      d = { exports: {} };
      Vp[a] = d;
    }
    if (e) {
      delete shadow$provide[a];
      try {
        e.call(d, Wp, d, d.exports, Xp);
      } catch (g) {
        throw console.warn("shadow-cljs - failed to load", a), console.error(g), g;
      }
      if (b) {
        var f = b.globals;
        if (f) for (a = 0; a < f.length; a++) window[f[a]] = d.exports;
      }
    }
  } finally {
    Up.pop();
  }
  return d.exports;
}, "Wp");
var Yp = /* @__PURE__ */ __name(function(a, b) {
  return crypto.subtle.importKey("raw", a, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]).then(function(c) {
    return crypto.subtle.sign("HMAC", c, b);
  }).then(function(c) {
    return new Uint8Array(c);
  });
}, "Yp");
var Zp = /* @__PURE__ */ __name(function(a) {
  var b = new Uint8Array(32);
  return Yp(b, a);
}, "Zp");
var aq = /* @__PURE__ */ __name(function(a, b) {
  b = r(b) ? b : new Uint8Array(0);
  return $p(a, b, 1, 1, new Uint8Array(0), Ee).then(function(c) {
    return c.slice(0, 32);
  });
}, "aq");
var bq = /* @__PURE__ */ __name(function(a, b) {
  return Zp(a).then(function(c) {
    return aq(c, b);
  });
}, "bq");
var fq = /* @__PURE__ */ __name(function() {
  var a = cq.x25519.utils.randomPrivateKey();
  return new Y(null, 2, [dq, a, eq, cq.x25519.getPublicKey(a)], null);
}, "fq");
var gq = /* @__PURE__ */ __name(function(a) {
  return btoa(String.fromCharCode.apply(null, a)).replace(RegExp("\\+", "g"), "-").replace(RegExp("/", "g"), "_").replace(RegExp("=+$"), "");
}, "gq");
var hq = /* @__PURE__ */ __name(function(a) {
  a = a.replace(RegExp("-", "g"), "+").replace(RegExp("_", "g"), "/");
  var b = id(4 - id(a.length, 4), 4);
  a = atob("" + Z.i(a) + Z.i("=".repeat(b)));
  return Uint8Array.from(a, function(c) {
    return c.charCodeAt(0);
  });
}, "hq");
var iq = /* @__PURE__ */ __name(function(a, b, c, d) {
  return crypto.subtle.importKey("raw", a, { name: "AES-GCM" }, false, Eo(new W(null, 1, 5, X, ["encrypt"], null))).then(function(e) {
    return crypto.subtle.encrypt({ name: "AES-GCM", iv: b, additionalData: d }, e, c);
  }).then(function(e) {
    return new Uint8Array(e);
  });
}, "iq");
var kq = /* @__PURE__ */ __name(function(a, b, c) {
  var d = new Uint8Array(jq.encode("kotoba/envelope/v1 wrap").length + 64);
  d.set(jq.encode("kotoba/envelope/v1 wrap"), 0);
  d.set(b, jq.encode("kotoba/envelope/v1 wrap").length);
  d.set(c, jq.encode("kotoba/envelope/v1 wrap").length + 32);
  return bq(a, d);
}, "kq");
var pq = /* @__PURE__ */ __name(function(a, b, c) {
  var d = typeof b === "string" ? hq(b) : b;
  b = fq();
  b = U(b);
  var e = Q(b, dq), f = Q(b, eq);
  b = cq.x25519.getSharedSecret(e, d);
  var g = crypto.getRandomValues(new Uint8Array(12));
  return kq(b, f, d).then(function(h) {
    return iq(h, g, a, jq.encode(c));
  }).then(function(h) {
    return new Y(null, 4, [lq, gq(d), mq, gq(f), nq, gq(g), oq, gq(h)], null);
  });
}, "pq");
var xq = /* @__PURE__ */ __name(function(a, b, c) {
  b = U(b);
  var d = Q(b, nk), e = Q(b, eq), f = Q(b, Wn);
  return pq(c, e, Qp(a, d, qq.i(a))).then(function(g) {
    return new Y(null, 6, [Rp, d, rq, r(f) ? f : sq, tq, lq.i(g), uq, mq.i(g), vq, nq.i(g), wq, oq.i(g)], null);
  });
}, "xq");
var zq = /* @__PURE__ */ __name(function(a, b, c) {
  var d = N(M([new Y(null, 1, [Ep, 1048576], null)]), 0, null);
  b = bf(b);
  var e = Mp(a, pg(M([new Y(null, 1, [Fp, H(b)], null), d]))), f = crypto.getRandomValues(new Uint8Array(32));
  return Promise.all(Eo(me(function(g, h) {
    var l = Ie(e, new W(null, 2, 5, X, [yq, g], null), 0);
    l = Gf.j(Np(l), Gf.j(Np(jd(g, 4294967296)), Np(g - 4294967296 * jd(g, 4294967296))));
    l = Uint8Array.from(Eo(l));
    var n = U(e), p = Q(n, Hp), q = Q(n, Op), u = Q(n, Ip);
    g = Vh("|", new W(null, 6, 5, X, ["kotoba/envelope", q, p, Ie(n, new W(null, 2, 5, X, [yq, g], null), 0), g, u], null));
    g = jq.encode(g);
    return iq(f, l, h, g);
  }, b))).then(function(g) {
    return Promise.all(Eo(V.j(function(h) {
      return xq(e, h, f);
    }, c))).then(function(h) {
      return new Y(null, 2, [Ml, ta(Sp, e, h), Fp, bf(g)], null);
    });
  });
}, "zq");
var Aq = /* @__PURE__ */ __name(function(a) {
  return ("" + Z.i(a)).charCodeAt(0);
}, "Aq");
var Cq = /* @__PURE__ */ __name(function(a) {
  a = Ge(Bq, a);
  var b = B(a);
  C(b);
  b = G(b);
  C(b);
  b = G(b);
  C(b);
  b = G(b);
  C(b);
  G(b);
  b = a;
  for (a = Ee; ; ) {
    var c = B(b);
    b = C(c);
    c = G(c);
    var d = C(c), e = G(c);
    c = d;
    d = C(e);
    e = G(e);
    var f = d;
    d = C(e);
    e = G(e);
    var g = d, h = a;
    if (b == null) return Od(Z, V.j(hd, h));
    var l = Bq.i ? Bq.i(b) : Bq.call(null, b);
    a = Bq.j ? Bq.j(c, 0) : Bq.call(null, c, 0);
    var n = Bq.i ? Bq.i(f) : Bq.call(null, f), p = Bq.i ? Bq.i(g) : Bq.call(null, g);
    a = (function() {
      var z = l;
      return r(z) ? z : 0;
    })() * 262144 + a * 4096 + (function() {
      var z = n;
      return r(z) ? z : 0;
    })() * 64 + (function() {
      var z = p;
      return r(z) ? z : 0;
    })();
    var q = jd(a, 65536) & 255, u = jd(a, 256) & 255, w = a & 255;
    b = e;
    a = (function() {
      var z = R.j(
        h,
        q
      );
      z = f != null ? R.j(z, u) : z;
      return g != null ? R.j(z, w) : z;
    })();
  }
}, "Cq");
var Eq = /* @__PURE__ */ __name(function(a) {
  var b = Dq.i ? Dq.i(a) : Dq.call(null, a);
  if (r(b)) return b;
  a = C(("" + Z.i(a)).toLowerCase());
  return Dq.i ? Dq.i(a) : Dq.call(null, a);
}, "Eq");
var Fq = /* @__PURE__ */ __name(function(a, b) {
  for (var c = H(a), d = 0, e = Ee; ; ) {
    if (d >= c) return Od(Z, e);
    var f = nc(a, d);
    if (r(r(b) ? I.j("_", f) : b)) d += 1, e = R.j(e, " ");
    else if (Xd("=", f)) d += 1, e = R.j(e, f);
    else if (d + 2 < c && I.j("\r", nc(a, d + 1)) && I.j("\n", nc(a, d + 2))) d += 3;
    else if (d + 1 < c && I.j("\n", nc(a, d + 1))) d += 2;
    else {
      var g = d + 1 < c ? Eq(nc(a, d + 1)) : null, h = d + 2 < c ? Eq(nc(
        a,
        d + 2
      )) : null, l = g;
      r(r(l) ? h : l) ? (d += 3, e = R.j(e, hd(16 * g + h))) : (d += 1, e = R.j(e, f));
    }
  }
}, "Fq");
var Gq = /* @__PURE__ */ __name(function(a) {
  for (var b = H(a), c = 0, d = Ee; ; ) {
    if (c >= b) return Od(Z, d);
    var e = nc(a, c);
    if (Xd("%", e)) c += 1, d = R.j(d, e);
    else {
      var f = c + 1 < b ? Eq(nc(a, c + 1)) : null, g = c + 2 < b ? Eq(nc(a, c + 2)) : null, h = f;
      r(r(h) ? g : h) ? (c += 3, d = R.j(d, hd(16 * f + g))) : (c += 1, d = R.j(d, e));
    }
  }
}, "Gq");
var Hq = /* @__PURE__ */ __name(function(a, b) {
  a = a == null ? null : Zh(a);
  switch (a == null ? null : a.toLowerCase()) {
    case "base64":
      return Cq(b);
    case "quoted-printable":
      return Fq(b, false);
    default:
      return b;
  }
}, "Hq");
var Iq = /* @__PURE__ */ __name(function(a) {
  function b(h) {
    return Aq(nc(
      a,
      h
    )) & 255;
  }
  __name(b, "b");
  for (var c = H(a), d = 0, e = Ee; ; ) {
    if (d >= c) return Od(Z, e);
    var f = b(d);
    if (f < 128) d += 1, e = R.j(e, hd(f));
    else if (I.j(192, f & 224) && d + 1 < c) {
      var g = d + 2;
      e = R.j(e, hd(64 * (f & 31) + (b(d + 1) & 63)));
      d = g;
    } else I.j(224, f & 240) && d + 2 < c ? (g = d + 3, e = R.j(e, hd(4096 * (f & 15) + 64 * (b(d + 1) & 63) + (b(d + 2) & 63))), d = g) : I.j(240, f & 248) && d + 3 < c ? (f = 262144 * (f & 7) + 4096 * (b(d + 1) & 63) + 64 * (b(d + 2) & 63) + (b(d + 3) & 63) - 65536, d += 4, e = R.J(e, hd(55296 + jd(f, 1024)), M([hd(56320 + id(f, 1024))]))) : (d += 1, e = R.j(e, hd(65533)));
  }
}, "Iq");
var Kq = /* @__PURE__ */ __name(function(a, b, c) {
  b = b == null ? null : Zh(b);
  b = b == null ? null : b.toLowerCase();
  b = b == null ? null : Uh(b, '"', "");
  return b == null || Qc(new rg(null, new Y(null, 2, ["utf8", null, "utf-8", null], null), null), b) ? Iq(a) : Qc(Jq, b) ? a : c != null ? c.j ? c.j(b, a) : c.call(null, b, a) : a;
}, "Kq");
var Lq = /* @__PURE__ */ __name(function(a) {
  function b(g) {
    return Aq(nc(a, g)) & 255;
  }
  __name(b, "b");
  for (var c = H(a), d = 0; ; ) {
    if (d >= c) return true;
    var e = b(d), f = e < 128 ? 1 : I.j(192, e & 224) ? 2 : I.j(224, e & 240) ? 3 : I.j(240, e & 248) ? 4 : 0;
    if (f === 0 || d + f > c || !be(/* @__PURE__ */ (function(g, h, l, n, p) {
      return function(q) {
        return I.j(128, p(q) & 192);
      };
    })(d, e, f, c, b), Dg(d + 1, d + f, 1))) return false;
    d += f;
  }
}, "Lq");
var Mq = /* @__PURE__ */ __name(function(a) {
  return r((function() {
    var b = de(function(c) {
      return (Aq(c) & 255) >= 128;
    }, a);
    return r(b) ? Lq(a) : b;
  })()) ? Kq(a, "utf-8", null) : a;
}, "Mq");
var Nq = /* @__PURE__ */ __name(function(a) {
  return ta(function(b, c) {
    var d = (d = B(b)) ? Kg(/^[ \t]/, c) : d;
    if (r(d)) {
      d = R.j;
      a: {
        var e = Ee;
        for (var f = b; ; ) if (G(f)) e = R.j(e, C(f)), f = G(f);
        else {
          e = B(e);
          break a;
        }
        e = void 0;
      }
      b = d.call(R, bf(e), "" + Z.i(tc(b)) + " " + Z.i(c.replace(/^[\s\xa0]+/, "")));
    } else b = R.j(b, c);
    return b;
  }, Ee, a);
}, "Nq");
var Pq = /* @__PURE__ */ __name(function(a, b) {
  for (var c = Ee, d = false; ; ) {
    var e = Kg(Oq, a);
    if (r(e)) {
      var f = e;
      e = C(f);
      var g = bi(a, e), h = a.substring(0, g), l = B(h) && ai(h);
      a = od(a, g + H(e));
      e = R;
      g = e.J;
      d = d && l ? "" : h;
      l = f;
      N(l, 0, null);
      f = N(l, 1, null);
      h = N(l, 2, null);
      l = N(l, 3, null);
      h = Qc(new rg(null, new Y(null, 2, ["B", null, "b", null], null), null), h) ? Cq(l) : Fq(l, true);
      f = Kq(h, f, b);
      c = e = g.call(e, c, d, M([f]));
      d = true;
    } else return Mq(Od(Z, R.j(c, a)));
  }
}, "Pq");
var Qq = /* @__PURE__ */ __name(function(a) {
  return bf(oe(function(b) {
    var c = bi(b, ":");
    if (r(c)) {
      var d = Zh(b.substring(0, c)).toLowerCase();
      return B(d) ? new W(null, 2, 5, X, [d, b.substring(c + 1).replace(/^[\s\xa0]+/, "")], null) : null;
    }
    return null;
  }, Nq(Xh(a, /\r\n|\n/, -1))));
}, "Qq");
var Rq = /* @__PURE__ */ __name(function(a, b, c) {
  return de(function(d) {
    var e = N(d, 0, null);
    d = N(d, 1, null);
    return I.j(b.toLowerCase(), e) ? Pq(d, c) : null;
  }, a);
}, "Rq");
var Sq = /* @__PURE__ */ __name(function(a, b) {
  return de(function(c) {
    var d = N(c, 0, null);
    c = N(c, 1, null);
    return I.j(b.toLowerCase(), d) ? c : null;
  }, a);
}, "Sq");
var Uq = /* @__PURE__ */ __name(function(a) {
  if (ai(r(a) ? a : "")) return new Y(null, 2, [Tq, "", fl, Wd], null);
  var b = H(a), c = (function() {
    for (var d = 0, e = 0, f = false, g = false, h = Ee; ; ) {
      if (d >= b) return R.j(h, a.substring(e));
      var l = nc(a, d);
      g ? (d += 1, g = false) : I.j("\\", l) ? (d += 1, g = true) : I.j('"', l) ? (f = pa(f), d += 1, g = false) : I.j(";", l) && pa(f) ? (f = d + 1, g = d + 1, h = R.j(h, a.substring(e, d)), d = f, e = g, g = f = false) : (d += 1, g = false);
    }
  })();
  return new Y(null, 2, [Tq, $h(C(c)), fl, Gf.u(Wd, ne(function(d) {
    var e = bi(d, "=");
    if (r(e)) {
      var f = X;
      var g = Zh(d.substring(0, e)).toLowerCase();
      d = Zh(d.substring(e + 1));
      d = d.length > 1 && ea(d, '"') && fa(d, '"') ? Uh(d.substring(1, d.length - 1), '\\"', '"') : d;
      f = new W(null, 2, 5, f, [g, d], null);
    } else f = null;
    return f;
  }), Xb(c))], null);
}, "Uq");
var Xq = /* @__PURE__ */ __name(function(a) {
  var b = Xh("" + Z.i(a), /'/, 3);
  return I.j(3, H(b)) ? new Y(null, 2, [Vq, Yd(C(b).toLowerCase()), Wq, Gq(nc(b, 2))], null) : new Y(null, 2, [Vq, null, Wq, Gq("" + Z.i(a))], null);
}, "Xq");
var Zq = /* @__PURE__ */ __name(function(a, b) {
  a = ta(function(c, d) {
    var e = N(d, 0, null);
    d = N(d, 1, null);
    var f = Jg(/([^*]+)\*(\d+)(\*?)/, e);
    if (r(f)) {
      N(f, 0, null);
      e = N(f, 1, null);
      var g = N(f, 2, null);
      f = N(f, 3, null);
      e = new Y(null, 3, [ao, e, Nl, Rh(g), Yq, I.j("*", f)], null);
    } else f = Jg(/([^*]+)\*/, e), r(f) ? (N(f, 0, null), e = N(f, 1, null), e = new Y(null, 3, [ao, e, Nl, null, Yq, true], null)) : e = new Y(null, 3, [ao, e, Nl, null, Yq, false], null);
    g = U(e);
    e = Q(g, ao);
    f = Q(g, Nl);
    g = Q(g, Yq);
    return Le(c, e, je(Ee), new Y(null, 3, [Nl, f, Yq, g, Tq, d], null));
  }, Wd, a);
  return Gf.u(Wd, V.i(function(c) {
    var d = N(
      c,
      0,
      null
    ), e = N(c, 1, null);
    c = Ce(Yq, e);
    e = De(Yq, e);
    e = B(c) ? c : e;
    e = Xc(function(g) {
      g = Nl.i(g);
      return r(g) ? g : -1;
    }, e);
    c = Nc(B(c));
    var f = de(function(g) {
      return Vq.i(Xq(Tq.i(g)));
    }, Ce(Yq, e));
    e = Od(Z, V.j(function(g) {
      var h = U(g);
      g = Q(h, Tq);
      h = Q(h, Yq);
      return r(h) ? Wq.i(Xq(g)) : g;
    }, e));
    return new W(null, 2, 5, X, [d, c ? Kq(e, f, b) : Pq(e, b)], null);
  }), a);
}, "Zq");
var ar = /* @__PURE__ */ __name(function(a, b) {
  a = Sq(a, "content-type");
  a = Uq(r(a) ? a : "text/plain");
  var c = U(a);
  a = Q(c, Tq);
  c = Q(c, fl);
  b = Zq(c, b);
  return new Y(null, 4, [
    Di,
    (ai(a) ? "text/plain" : a).toLowerCase(),
    Vq,
    Q(b, "charset"),
    $q,
    Q(b, "boundary"),
    fl,
    b
  ], null);
}, "ar");
var br = /* @__PURE__ */ __name(function(a) {
  for (var b = H(r(a) ? a : ""), c = 0, d = 0, e = false, f = 0, g = false, h = false, l = Ee; ; ) {
    if (c >= b) return bf(De(ai, V.j($h, R.j(l, a.substring(d)))));
    var n = nc(a, c);
    h ? (c += 1, h = false) : I.j("\\", n) ? (c += 1, h = true) : I.j('"', n) ? (e = pa(e), c += 1, h = false) : I.j("(", n) && pa(e) ? (f += 1, c += 1, h = false) : I.j(")", n) && pa(e) && f > 0 ? (--f, c += 1, h = false) : I.j("<", n) && pa(e) && f === 0 ? (c += 1, g = true, h = false) : I.j(">", n) && pa(e) && f === 0 ? (c += 1, h = g = false) : I.j(",", n) && pa(e) && f === 0 && pa(g) ? (e = c + 1, f = c + 1, l = R.j(l, a.substring(d, c)), c = e, d = f, e = false, f = 0, h = g = false) : (c += 1, h = false);
  }
}, "br");
var dr = /* @__PURE__ */ __name(function(a, b) {
  return Fe(function(c) {
    b: {
      for (var d = H(c), e = 0, f = 0, g = false, h = false, l = Ee; ; ) {
        if (e >= d) {
          c = Od(Z, l);
          break b;
        }
        var n = nc(c, e);
        h ? (e += 1, h = f, l = f === 0 ? R.j(l, n) : l, f = h, h = false) : I.j("\\", n) ? (e += 1, h = true) : I.j('"', n) ? (e += 1, g = pa(g), l = R.j(l, n), h = false) : I.j("(", n) && pa(g) ? (f += 1, e += 1, h = false) : I.j(")", n) && pa(g) && f > 0 ? (--f, e += 1, h = false) : (e += 1, h = f, l = f === 0 ? R.j(l, n) : l, f = h, h = false);
      }
      c = void 0;
    }
    c = Zh(c);
    d = ci(c, "<");
    r(d) ? (e = c.indexOf(">", d), e = e < 0 ? null : e, e = Zh(c.substring(d + 1, r(e) ? e : c.length)), c = $h(Uh(Uh(
      Zh(c.substring(0, d)),
      /^"|"$/,
      ""
    ), '\\"', '"')), c = new Y(null, 2, [cr, B(c) ? Pq(c, b) : null, Xn, e], null)) : c = new Y(null, 2, [cr, null, Xn, c], null);
    return c;
  }, br(a));
}, "dr");
var fr = /* @__PURE__ */ __name(function(a) {
  var b = (function() {
    var d = de(function(e) {
      var f = bi(a, e);
      return r(f) ? new W(null, 2, 5, X, [f, H(e)], null) : null;
    }, new W(null, 2, 5, X, ["\r\n\r\n", "\n\n"], null));
    return r(d) ? d : new W(null, 2, 5, X, [H(a), 0], null);
  })(), c = N(b, 0, null);
  b = N(b, 1, null);
  return new Y(null, 2, [tl, Qq(a.substring(0, c)), er, od(a, si.j(H(a), c + b))], null);
}, "fr");
var gr = /* @__PURE__ */ __name(function(a, b) {
  b = "--" + Z.i(b);
  a = Xh(a, /\r\n|\n/, -1);
  var c = B(a);
  C(c);
  G(c);
  var d = a;
  a = null;
  for (c = Ee; ; ) {
    var e = B(d);
    d = C(e);
    e = G(e);
    if (d == null || I.j(d, "" + Z.i(b) + "--")) return b = c, r(a) ? R.j(b, Vh("\r\n", a)) : b;
    I.j(d, b) ? (d = e, e = Ee, c = r(a) ? R.j(c, Vh("\r\n", a)) : c, a = e) : (a = r(a) ? R.j(a, d) : null, d = e);
  }
}, "gr");
var ir = /* @__PURE__ */ __name(function(a, b, c) {
  return Fe(function(d) {
    return hr.j ? hr.j(d, c) : hr.call(null, d, c);
  }, gr(a, b));
}, "ir");
var hr = /* @__PURE__ */ __name(function(a, b) {
  b = U(b);
  var c = Q(b, jr);
  a = fr(a);
  a = U(a);
  var d = Q(a, tl);
  a = Q(a, er);
  var e = ar(d, c), f = U(e), g = Q(f, Di);
  e = Q(f, Vq);
  f = Q(f, $q);
  var h = (function() {
    var w = Sq(d, "content-disposition");
    if (r(w)) {
      w = Uq(w);
      var z = U(w);
      w = Q(z, Tq);
      z = Q(z, fl);
      z = Zq(z, c);
      w = new Y(null, 3, [kr, w.toLowerCase(), lr, Q(z, "filename"), fl, z], null);
    } else w = null;
    return r(w) ? w : Wd;
  })();
  h = U(h);
  var l = Q(h, kr), n = Q(h, lr), p = Sq(d, "content-transfer-encoding");
  h = ea(g, "multipart/");
  var q = ea(g, "text/"), u = h ? null : Hq(p, a);
  g = new Y(null, 6, [tl, d, mr, g, Vq, e, nr, (function() {
    var w = p == null ? null : Zh(p);
    return w == null ? null : w.toLowerCase();
  })(), kr, l, lr, n], null);
  b = h ? Je.u(g, or, r(f) ? ir(a, f, b) : new W(null, 1, 5, X, [new Y(null, 3, [mr, "text/plain", er, Kq(a, e, c), pr, qr], null)], null)) : g;
  b = !h && q ? Je.u(b, er, Kq(u, e, c)) : b;
  return h || q ? b : Je.u(b, rr, u);
}, "hr");
var sr = /* @__PURE__ */ __name(function(a) {
  a = U(a);
  var b = Q(a, kr), c = Q(a, lr), d = Q(a, mr);
  return Nc((function() {
    var e = I.j("attachment", b);
    if (e) return e;
    e = r(c) ? Xd("text/plain", d) : c;
    return r(e) ? e : (e = I.j("inline", b)) ? c : e;
  })());
}, "sr");
var ur = /* @__PURE__ */ __name(function(a, b) {
  return er.i(tc(Ce(function(c) {
    var d = I.j(b, mr.i(c));
    return d ? (d = !sr(c)) ? er.i(c) : d : d;
  }, tr(a))));
}, "ur");
var vr = /* @__PURE__ */ __name(function(a, b) {
  a = Sq(a, "authentication-results");
  if (r(a)) {
    b = "(?i)\\b" + Z.i(b) + "=(\\w+)";
    if (!(b instanceof RegExp)) {
      var c = Kg(
        /^\(\?([idmsux]*)\)/,
        b
      ), d = N(c, 0, null);
      c = N(c, 1, null);
      b = new RegExp(b.substring(d == null ? 0 : d.length), r(c) ? c : "");
    }
    a = Kg(b, a);
    return r(a) ? Vg.i(sc(a).toLowerCase()) : null;
  }
  return null;
}, "vr");
var xr = /* @__PURE__ */ __name(function(a) {
  return wr(a);
}, "xr");
var wr = /* @__PURE__ */ __name(function(a) {
  function b(f) {
    f = Sq(e, f);
    f = dr(r(f) ? f : "", d);
    return Fe(Xn, f);
  }
  __name(b, "b");
  var c = U(Wd), d = Q(c, jr), e = tl.i(a);
  return ig([yr, Xo, zr, Ar, tl, Zl, am, bm, cm, Br, Cr, Wq, em], [Rq(e, "date", d), (function() {
    var f = Sq(e, "message-id");
    return f == null ? null : Zh(f);
  })(), Fe(function(f) {
    var g = lr.i(f), h = mr.i(f);
    var l = rr.i(f);
    r(l) || (l = er.i(f), l = r(l) ? l : "");
    return new Y(null, 5, [lr, g, mr, h, Xl, H(l), rr, rr.i(f), er, er.i(f)], null);
  }, Ce(sr, tr(a))), b("cc"), Gf.j(Wd, e), C(b("from")), vr(e, "dmarc"), vr(e, "dkim"), vr(e, "spf"), Rq(e, "subject", d), ur(a, "text/html"), ur(a, "text/plain"), b("to")]);
}, "wr");
var Dr = /* @__PURE__ */ __name(function(a) {
  return Od(Z, V.j(function(b) {
    return a[b].toString(16).padStart(2, "0");
  }, Dg(0, r(null) ? null : a.length, 1)));
}, "Dr");
var Er = /* @__PURE__ */ __name(function(a) {
  a = typeof a === "string" ? new TextEncoder().encode(a) : a;
  return crypto.subtle.digest("SHA-256", a).then(function(b) {
    return Dr(new Uint8Array(b));
  });
}, "Er");
var Fr = /* @__PURE__ */ __name(function(a) {
  var b = cd(Cm, V.j(function(d) {
    return d.length;
  }, a)), c = new Uint8Array(b);
  ta(function(d, e) {
    c.set(e, d);
    return d + e.length;
  }, 0, a);
  return c;
}, "Fr");
var Gr = /* @__PURE__ */ __name(function(a) {
  return Er(Fr(a));
}, "Gr");
var Hr = /* @__PURE__ */ __name(function(a) {
  for (var b = H(a), c = new Uint8Array(b), d = 0; ; ) if (d < b) c[d] = a.charCodeAt(d), d += 1;
  else break;
  return c;
}, "Hr");
var Ir = /* @__PURE__ */ __name(function(a, b, c) {
  return zq(a, V.j(function(d) {
    return new TextEncoder().encode(d);
  }, wm(b)), new W(null, 1, 5, X, [c], null));
}, "Ir");
var Jr = /* @__PURE__ */ __name(function(a, b, c) {
  return zq(a, V.j(Hr, wm(b)), new W(null, 1, 5, X, [c], null));
}, "Jr");
var Rr = /* @__PURE__ */ __name(function(a) {
  a = U(a);
  var b = Q(a, Kl), c = Q(
    a,
    Zl
  ), d = Q(a, em), e = Q(a, Rl), f = Q(a, Yl), g = Q(a, dm), h = Q(a, jp), l = Q(a, Kr), n = xr(hr(b, Wd));
  return Er(Hr(b)).then(function(p) {
    var q = p.substring(0, 16), u = Jl(e, h, q), w = Ol(e, q), z = new Y(null, 2, [nk, nk.i(l), eq, eq.i(l)], null);
    p = new Y(null, 3, [Lr, "mail-relay.store.v1", Mr, n, Nr, p], null);
    return Promise.all([Jr("" + Z.i(u) + ":raw", b, z), Ir("" + Z.i(u) + ":parsed", ah(M([p])), z)]).then(function(E) {
      var F = N(E, 0, null), O = N(E, 1, null);
      return Gr(Fp.i(F)).then(function(P) {
        var ha = typeof P === "string" && I.j(64, H(P)) ? "b" + Z.i(Ql(ze.j(Or, Pl(P)))) : null;
        P = ig([Rl, Wl, Xl, Yl, Zl, nk, $l, am, bm, cm, Pr, dm, em, jp], [e, ha, H(b), f, c, q, $l.j(l, Co), am.i(n), bm.i(n), cm.i(n), P, g, d, h]);
        var ca = U(P);
        P = Q(ca, bm);
        ha = Q(ca, cm);
        var Oa = Q(ca, Pr), ce = Q(ca, dm), Yt = Q(ca, em), Zt = Q(ca, jp), $t = Q(ca, Rl), au = Q(ca, Wl), bu = Q(ca, Xl), cu = Q(ca, Yl), du = Q(ca, nk), eu = Q(ca, $l), fu = Q(ca, Zl);
        ca = Q(ca, am);
        P = ig([sm, nm, jm, tm, lm, mm, hm, qm, km, im, rm, fm, om, pm, um], [ha, fu, Oa, bf(ce), bu, cu, Zt, ca, au, true, P, $t, du, eu, Yt]);
        return new Y(null, 5, [Nl, P, Qr, w, Kl, F, Ll, O, or, n], null);
      });
    });
  });
}, "Rr");
var Sr = /* @__PURE__ */ __name(function(a) {
  return a instanceof T ? od(
    "" + Z.i(a),
    1
  ) : "" + Z.i(a);
}, "Sr");
var Ur = /* @__PURE__ */ __name(function(a) {
  var b = U(a);
  a = Q(b, Kl);
  b = Q(b, Ll);
  return JSON.stringify(Tr(new Y(null, 2, [Kl, Ke(Ml.i(a), Jp, bf), Ll, Ke(Ml.i(b), Jp, bf)], null)));
}, "Ur");
var Xr = /* @__PURE__ */ __name(function(a) {
  function b(d) {
    return Ke(Ke(Ke(Ke(Ke(c(d), Jp, function(e) {
      return Fe(c, e);
    }), Vr, Vg), Wr, Vg), qq, Vg), Jp, function(e) {
      return Fe(function(f) {
        return Ke(f, rq, Vg);
      }, e);
    });
  }
  __name(b, "b");
  function c(d) {
    return Gf.u(Wd, V.i(function(e) {
      var f = N(e, 0, null);
      e = N(e, 1, null);
      return new W(null, 2, 5, X, [Vg.i(f), e], null);
    }), d);
  }
  __name(c, "c");
  a = mh(JSON.parse(a));
  return new Y(null, 2, [
    Kl,
    b(Q(a, "raw")),
    Ll,
    b(Q(a, "parsed"))
  ], null);
}, "Xr");
var $r = /* @__PURE__ */ __name(function(a) {
  if (typeof a === "string") return new Y(null, 1, [Yr, Zh(a).toLowerCase()], null);
  if (Hc(a)) {
    var b = (function() {
      var c = Yr.i(a);
      return r(c) ? c : Zr.i(a);
    })();
    return pg(M([Lp.j(a, Zr), new Y(null, 1, [Yr, (function() {
      var c = b == null ? null : Zh(b);
      return c == null ? null : c.toLowerCase();
    })()], null)]));
  }
  return new Y(null, 1, [Yr, null], null);
}, "$r");
var bs = /* @__PURE__ */ __name(function(a) {
  return Nc(Jg(as, Yr.i($r(a))));
}, "bs");
var cs = /* @__PURE__ */ __name(function(a) {
  return Fe($r, De(na, Gc(a) ? a : new W(null, 1, 5, X, [a], null)));
}, "cs");
var vs = /* @__PURE__ */ __name(function(a) {
  var b = Zl.i(a), c = em.i(a), d = Ar.i(a), e = ds.i(a), f = Wq.i(a), g = Cr.i(a), h = (function() {
    var l = r(f) ? R.j(Ee, new Y(null, 2, [es, "text/plain; charset=utf-8", fs, f], null)) : Ee;
    return r(g) ? R.j(l, new Y(null, 2, [es, "text/html; charset=utf-8", fs, g], null)) : l;
  })();
  return ig([gs, hs, is, js, ks, ls, ms, ns, os, ps, qs], [cs(d), h, (function() {
    var l = tl.i(a);
    return r(l) ? l : Wd;
  })(), cs(e), ug(rs.i(a)), (function() {
    var l = ss.i(a);
    return r(l) ? $r(l) : null;
  })(), ts, (function() {
    var l = us.i(a);
    return r(l) ? l : Wd;
  })(), cs(c), Br.i(a), $r(b)]);
}, "vs");
var ws = /* @__PURE__ */ __name(function(a) {
  return bf(ze.J(
    os.i(a),
    gs.i(a),
    M([js.i(a)])
  ));
}, "ws");
var Hs = /* @__PURE__ */ __name(function(a) {
  return bf(ze.J(bs(qs.i(a)) ? null : new W(null, 1, 5, X, [new Y(null, 2, [xs, ys, zs, "from must be a valid email address"], null)], null), Dc(os.i(a)) ? new W(null, 1, 5, X, [new Y(null, 2, [xs, As, zs, "at least one to recipient is required"], null)], null) : null, M([(function() {
    return (/* @__PURE__ */ __name(function d(c) {
      return new xd(null, function() {
        for (var e = c; ; ) {
          if (e = B(e)) {
            if (Kc(e)) {
              var f = xb(e), g = H(f), h = Ad(g);
              a: {
                for (var l = 0; ; ) if (l < g) {
                  var n = vc(f, l), p = N(n, 0, null);
                  n = N(n, 1, null);
                  bs(n) || h.add(new Y(null, 3, [
                    xs,
                    Bs,
                    Cs,
                    p,
                    Ds,
                    n
                  ], null));
                  l += 1;
                } else {
                  f = true;
                  break a;
                }
                f = void 0;
              }
              return f ? Dd(h.ua(), d(yb(e))) : Dd(h.ua(), null);
            }
            f = C(e);
            h = N(f, 0, null);
            f = N(f, 1, null);
            if (bs(f)) {
              e = Xb(e);
              continue;
            } else return S(new Y(null, 3, [xs, Bs, Cs, h, Ds, f], null), d(Xb(e)));
          } else return null;
          break;
        }
      }, null, null);
    }, "d"))(me(Es, ws(a)));
  })(), ai("" + Z.i(ps.i(a))) ? new W(null, 1, 5, X, [new Y(null, 2, [xs, Fs, zs, "subject is required"], null)], null) : null, Dc(hs.i(a)) ? new W(null, 1, 5, X, [new Y(null, 2, [xs, Gs, zs, "text or html body is required"], null)], null) : null])));
}, "Hs");
var Js = /* @__PURE__ */ __name(function(a) {
  a = Hs(a);
  if (B(a)) throw Qh(
    "invalid mail message",
    new Y(null, 1, [Is, a], null)
  );
}, "Js");
var Ls = /* @__PURE__ */ __name(function(a) {
  a = $r(a);
  var b = Ks.i(a);
  b = r(b) ? b : cr.i(a);
  return r(b) ? new Y(null, 2, [Zr, Yr.i(a), cr, b], null) : Yr.i(a);
}, "Ls");
var Ms = /* @__PURE__ */ __name(function(a, b) {
  return de(function(c) {
    var d = I.j;
    var e = es.i(c);
    e = e == null ? null : Yh(e, /;/);
    e = e == null ? null : C(e);
    e = e == null ? null : Zh(e);
    e = e == null ? null : e.toLowerCase();
    e = e == null ? null : Yd(e);
    return d.call(I, b, e) ? fs.i(c) : null;
  }, a);
}, "Ms");
var Ps = /* @__PURE__ */ __name(function(a) {
  Js(a);
  var b = hs.i(a), c = Ms(b, "text/plain"), d = Ms(b, "text/html");
  if (!r(r(c) ? c : d)) throw Qh(
    "mail message has no text/plain or text/html part to send",
    new Y(null, 2, [ps, ps.i(a), Ns, Fe(es, b)], null)
  );
  b = new Y(null, 5, [Zl, Ls(qs.i(a)), em, Fe(Ls, os.i(a)), Ar, Fe(Ls, gs.i(a)), ds, Fe(Ls, js.i(a)), Br, ps.i(a)], null);
  a = ls.i(a);
  a = r(a) ? new Y(null, 1, [Os, Ls(a)], null) : null;
  return pg(M([b, a, r(c) ? new Y(null, 1, [Wq, c], null) : null, r(d) ? new Y(null, 1, [Cr, d], null) : null]));
}, "Ps");
var Rs = /* @__PURE__ */ __name(function(a) {
  for (var b = [], c = arguments.length, d = 0; ; ) if (d < c) b.push(arguments[d]), d += 1;
  else break;
  return Qs(arguments[0], 1 < b.length ? new A(b.slice(1), 0, null) : null);
}, "Rs");
var Qs = /* @__PURE__ */ __name(function(a, b) {
  b = U(b);
  return pg(M([new Y(
    null,
    2,
    [vk, wk, xk, a],
    null
  ), b]));
}, "Qs");
var Xs = /* @__PURE__ */ __name(function(a) {
  switch (a instanceof T ? a.Ka : null) {
    case "persona.relay/unknown-address":
      return Ss;
    case "persona.relay/not-yours":
      return Ts;
    case "persona.relay/address-burned":
      return Us;
    case "persona.relay/address-disabled":
      return Vs;
    default:
      return Ws;
  }
}, "Xs");
var gu = /* @__PURE__ */ __name(function(a) {
  var b = U(a);
  a = Q(b, Qo);
  var c = Q(b, Br), d = Q(b, Wq), e = Q(b, em), f = Q(b, Cr), g = Q(b, Xn), h = Q(b, Ys), l = Q(b, Rl), n = Q(b, Vn), p = Q(b, pk), q = Q(b, Un), u = Q(b, Ar), w = Q(b, ok), z = Q(b, Zl);
  b = Q(b, ss);
  a = r(a) ? a : Oo;
  p = bl(q, new Y(
    null,
    2,
    [nk, l, pk, p],
    null
  ));
  e = e == null ? Ee : Gc(e) ? bf(e) : new W(null, 1, 5, X, [e], null);
  q = C(e);
  if (z != null) return Qs(Zs, M([Ak, "From \u306F persona \u304C\u6C7A\u3081\u308B\u3002\u3053\u3053\u3067\u53D7\u3051\u53D6\u308B\u3068\u30011 \u901A\u3092\u672C\u4F53\u304B\u3089\u51FA\u3057\u3066\u5168\u90E8\u306E\u9854\u3092\u7D50\u3073\u3064\u3051\u308B\u4E8B\u6545\u304C\u901A\u308B"]));
  if (Xd(al, vk.i(p))) return Rs(xk.i(p));
  if (Dc(e)) return Rs($s);
  if (Qc(at, a)) {
    p = U(new Y(null, 3, [ok, w, Xn, g, Kr, q], null));
    z = Q(p, ok);
    q = Q(p, Xn);
    var E = Q(p, Kr);
    p = gn(n, q);
    n = hn(n, q);
    q = Rn(E);
    E = In.i(p);
    z = p == null ? new Y(null, 2, [mo, wk, no, oo], null) : Xd(n, z) ? new Y(null, 3, [mo, wk, no, bt, lo, "\u4ED6\u4EBA\u306E persona \u304B\u3089\u306F\u51FA\u305B\u306A\u3044\u3002\u3053\u3053\u3092\u901A\u3059\u3068\u3001\u306A\u308A\u3059\u307E\u3057\u304C alias \u7D4C\u7531\u3067\u6210\u7ACB\u3059\u308B"], null) : Xd(kk, cn.i(p)) ? new Y(
      null,
      2,
      [mo, wk, no, I.j(bn, cn.i(p)) ? qo : so],
      null
    ) : new Y(null, 3, [mo, al, ct, Cn.i(p), po, r(r(q) ? r(E) ? !Sn(q, E) : E : q) ? R.j(Ee, new Y(null, 4, [ho, dt, et, q, ko, E, lo, "\u3053\u306E persona \u306F\u5225\u306E\u76F8\u624B\u306E\u305F\u3081\u306E\u3082\u306E\u3002\u4E21\u8005\u304C\u540C\u3058\u30A2\u30C9\u30EC\u30B9\u3092\u898B\u308B\u3068\u7D50\u3073\u3064\u304F"], null)) : Ee], null);
    n = bf(po.i(z));
    if (Xd(al, mo.i(z))) return Qs(Xs(no.i(z)), M([fo, n]));
    d = vs(new Y(null, 7, [Zl, ct.i(z), em, e, Ar, u, Br, c, Wq, d, Cr, f, ss, b], null));
    f = Hs(d);
    if (B(f)) return Qs(ft, M([gt, bf(f), fo, n]));
    c = r(h) ? h : "draft-" + Z.i(l) + "-" + Z.i(Qb(new W(null, 3, 5, X, [g, e, c], null)));
    g = Wd;
    Js(d);
    c = pg(M([new Y(null, 5, [
      ht,
      it,
      jt,
      c,
      kt,
      lt,
      mt,
      d,
      nt,
      Ee
    ], null), g]));
    w = new Y(null, 2, [ot, w, pt, ct.i(z)], null);
    w = Je.u(Le(c, nt, R, w), kt, qt);
    c = new Y(null, 1, [rt, qt], null);
    if (!I.j(qt, kt.i(w))) throw Qh("mail draft must be approved before send-effect", new Y(null, 2, [jt, jt.i(w), kt, kt.i(w)], null));
    w = pg(M([new Y(null, 6, [st, tt, ut, vt, wt, jt.i(w), xt, mt.i(w), rt, yt, zt, new rg(null, new Y(null, 1, ["mail/send", null], null), null)], null), c]));
    c = ct.i(z);
    a: {
      g = xt.i(w);
      if (!I.j(vt, ut.i(w))) throw Qh("mailer request requires mail/send effect", new Y(null, 1, [At, w], null));
      switch (a instanceof T ? a.Ka : null) {
        case "resend":
          g = new Y(null, 6, [Po, Oo, Bt, Ct.i ? Ct.i(Oo) : Ct.call(null, Oo), Dt, Et, Uo, "https://api.resend.com/emails", Ft, Gt, Vo, Ps(g)], null);
          break a;
        case "smtp":
          g = new Y(null, 5, [Po, Ht, Bt, Ct.i ? Ct.i(Ht) : Ct.call(null, Ht), It, Jt, Kt, Lt, Mt, Ps(g)], null);
          break a;
        case "ses":
          g = new Y(null, 5, [Po, Nt, Bt, Ct.i ? Ct.i(Nt) : Ct.call(null, Nt), Ot, Pt, Qt, Rt, St, Ps(g)], null);
          break a;
        default:
          throw Qh("unsupported mail provider", new Y(null, 1, [Qo, a], null));
      }
    }
    return new Y(null, 6, [vk, Jt, Tt, c, Ut, a, Vt, w, Wt, g, fo, n], null);
  }
  return Qs(
    Xt,
    M([Ut, a])
  );
}, "gu");
var hu = /* @__PURE__ */ __name(function(a, b) {
  return new Response(JSON.stringify(Eo(b)), { status: a, headers: { "content-type": "application/json" } });
}, "hu");
var ju = /* @__PURE__ */ __name(function(a) {
  for (var b = [], c = arguments.length, d = 0; ; ) if (d < c) b.push(arguments[d]), d += 1;
  else break;
  return iu(arguments[0], arguments[1], 2 < b.length ? new A(b.slice(2), 0, null) : null);
}, "ju");
var iu = /* @__PURE__ */ __name(function(a, b, c) {
  c = U(c);
  b = b instanceof T ? od("" + Z.i(b), 1) : "" + Z.i(b);
  return hu(a, pg(M([new Y(null, 2, [pp, false, To, b], null), c])));
}, "iu");
var ku = /* @__PURE__ */ __name(function(a) {
  var b = cd(Cm, V.j(function(d) {
    return d.length;
  }, a)), c = new Uint8Array(b);
  ta(function(d, e) {
    c.set(e, d);
    return d + e.length;
  }, 0, a);
  return c;
}, "ku");
var vp = /* @__PURE__ */ __name(function(a) {
  for (var b = a.length, c = 0, d = ""; ; ) {
    if (c >= b) return d;
    var e = c + 32768;
    d = "" + Z.i(d) + Z.i(String.fromCharCode.apply(null, a.subarray(c, si.j(b, c + 32768))));
    c = e;
  }
}, "vp");
var lu = /* @__PURE__ */ __name(function(a) {
  return Uh(Uh(Uh(btoa(String.fromCharCode.apply(null, a)), "+", "-"), "/", "_"), "=", "");
}, "lu");
var mu = /* @__PURE__ */ __name(function(a) {
  return crypto.getRandomValues(new Uint8Array(a));
}, "mu");
var nu = /* @__PURE__ */ __name(function(a) {
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(a)).then(function(b) {
    var c = new Uint8Array(b);
    return Od(Z, V.j(function(d) {
      return c[d].toString(16).padStart(2, "0");
    }, Eg(c.length)));
  });
}, "nu");
var ou = /* @__PURE__ */ __name(function(a) {
  return nu(a).then(function(b) {
    return "sha256:" + Z.i(b);
  });
}, "ou");
var pu = /* @__PURE__ */ __name(function(a, b) {
  return a.RELAY_DIR.get(b).then(function(c) {
    return r(c) ? ek(c) : null;
  });
}, "pu");
var qu = /* @__PURE__ */ __name(function(a, b, c) {
  return a.RELAY_DIR.put(b, ah(M([c])));
}, "qu");
var ru = /* @__PURE__ */ __name(function(a, b) {
  return pu(a, "origin:" + Z.i(b)).then(function(c) {
    return r(c) ? c : Wd;
  });
}, "ru");
var su = /* @__PURE__ */ __name(function(a, b) {
  return pu(a, "inbox:" + Z.i(b));
}, "su");
var tu = /* @__PURE__ */ __name(function(a, b) {
  return pu(a, "address:" + Z.i(b));
}, "tu");
var vu = /* @__PURE__ */ __name(function(a, b) {
  a = B(uu.i(a));
  for (var c = null, d = 0, e = 0; ; ) if (e < d) {
    var f = c.na(null, e);
    fetch(f, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Eo(b)) }).catch(/* @__PURE__ */ (function(l, n, p, q, u) {
      return function(w) {
        return console.error("webhook failed:", u, w.message);
      };
    })(a, c, d, e, f));
    e += 1;
  } else {
    var g = B(a);
    if (g) {
      var h = g;
      Kc(h) ? (a = xb(h), d = yb(h), c = a, h = H(a), a = d, d = h) : (f = C(h), fetch(f, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Eo(b)) }).catch(/* @__PURE__ */ (function(l, n, p, q, u) {
        return function(w) {
          return console.error(
            "webhook failed:",
            u,
            w.message
          );
        };
      })(a, c, d, e, f, h, g)), a = G(h), c = null, d = 0);
      e = 0;
    } else break;
  }
}, "vu");
var wu = /* @__PURE__ */ __name(function(a, b) {
  var c = a.KOTOBASE_PIN_URL;
  return ai("" + Z.i(c)) || b == null ? Promise.resolve(false) : fetch(c, { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + Z.i(a.KOTOBASE_TOKEN) }, body: JSON.stringify({ cid: b, name: "mail" }) }).then(function(d) {
    return d.ok;
  }).catch(function() {
    return false;
  });
}, "wu");
var xu = /* @__PURE__ */ __name(function(a, b) {
  function c(l, n) {
    return "" + Z.i(l) + "/" + Z.i(n);
  }
  __name(c, "c");
  b = U(b);
  var d = Q(b, Qr), e = Q(b, Kl), f = Q(b, Ll), g = Q(b, Nl), h = a.MAIL_BUCKET;
  return Promise.all(Eo(ze.J(me(function(l, n) {
    return h.put(c(Kl.i(d), l), n);
  }, Fp.i(e)), me(function(l, n) {
    return h.put(c(Ll.i(d), l), n);
  }, Fp.i(f)), M([new W(null, 2, 5, X, [h.put(Ml.i(d), Ur(b)), h.put(Nl.i(d), ah(M([g])))], null)]))));
}, "xu");
var yu = /* @__PURE__ */ __name(function(a, b, c, d) {
  var e = U(d);
  d = Q(e, Xn);
  var f = Q(e, Zl);
  e = Q(e, Wn);
  return qu(a, "inbox:" + Z.i(b), Le(c, Vn, Bo, new Y(null, 3, [Xn, d, Yn, f, Wn, e], null)));
}, "yu");
var zu = /* @__PURE__ */ __name(function(a, b, c, d) {
  var e = U(c), f = Q(e, Rl), g = Q(e, Wn), h = Q(e, Xn), l = Q(e, Zl);
  c = Q(e, Kl);
  e = Q(e, jp);
  return Rr(new Y(null, 8, [
    Kl,
    c,
    Zl,
    l,
    em,
    h,
    Rl,
    f,
    Yl,
    He(d, new W(null, 2, 5, X, [eo, Cn], null)),
    dm,
    Fe(ho, fo.i(d)),
    jp,
    e,
    Kr,
    Kr.i(b)
  ], null)).then(function(n) {
    return wu(a, He(n, new W(null, 2, 5, X, [Nl, km], null))).then(function(p) {
      var q = Je.u, u = Nl.i(n);
      p = Je.u(u, gm, Nc(p));
      return q.call(Je, n, Nl, p);
    });
  }).then(function(n) {
    return xu(a, n).then(function() {
      return n;
    });
  }).then(function(n) {
    console.log(Do(n));
    vu(b, Nl.i(n));
    return yu(a, f, b, new Y(null, 3, [Xn, h, Zl, l, Wn, g], null)).then(function() {
      return new Y(null, 2, [lp, He(n, new W(null, 2, 5, X, [Qr, Nl], null)), Rl, f], null);
    });
  });
}, "zu");
var Au = /* @__PURE__ */ __name(function(a, b, c) {
  var d = U(c), e = Q(d, Zl);
  return su(a, Rl.i(b)).then(function(f) {
    return pa(f) ? new Y(null, 1, [mp, Zn], null) : ru(a, qk.i(f)).then(function(g) {
      g = zo(new Y(null, 6, [Un, g, Vn, Vn.i(f), Rl, Rl.i(b), Wn, Wn.i(b), Xn, Xn.i(b), Yn, e], null));
      return Xd(bo, vk.i(g)) ? new Y(null, 1, [mp, xk.i(g)], null) : zu(a, f, pg(M([d, b])), g);
    });
  });
}, "Au");
var tp = /* @__PURE__ */ __name(function(a, b) {
  b = U(b);
  var c = Q(b, em), d = Q(b, Zl), e = Q(b, Kl), f = Q(b, jp), g = Q(b, Xl);
  b = Tn(c);
  return tu(a, b).then(function(h) {
    h = new Y(null, 3, [em, c, Xl, r(g) ? g : H(e), Bu, ge(h)], null);
    var l = U(h), n = Q(l, em);
    h = Q(l, Xl);
    l = Q(l, Bu);
    n = Tn(n);
    l = r(n) ? l.i ? l.i(n) : l.call(null, n) : null;
    h = n == null ? new Y(null, 1, [Cu, Du], null) : l == null ? new Y(null, 1, [Cu, Zn], null) : r(r(h) ? h > 26214400 : h) ? new Y(null, 1, [Cu, Eu], null) : new Y(null, 1, [Fu, Je.u(l, Xn, n)], null);
    n = U(h);
    h = Q(n, Fu);
    n = Q(n, Cu);
    return r(n) ? new Y(null, 1, [mp, n], null) : Au(a, h, new Y(null, 3, [Zl, d, Kl, e, jp, r(f) ? f : (/* @__PURE__ */ new Date()).toISOString()], null));
  });
}, "tp");
var Hu = /* @__PURE__ */ __name(function(a, b) {
  return up.j(a.raw, 26214400).then(vp).then(function(c) {
    return tp(b, new Y(
      null,
      5,
      [Kl, c, Zl, a.from, em, a.to, Xl, a.rawSize, jp, (/* @__PURE__ */ new Date()).toISOString()],
      null
    ));
  }).then(function(c) {
    c = U(c);
    var d = Q(c, mp);
    r(d) && a.setReject("" + Z.i("relay.itonami.cloud") + ": " + Z.i(vg(d)));
    return c;
  }).catch(function(c) {
    console.error("inbound failed:", c.message);
    a.setReject("" + Z.i("relay.itonami.cloud") + ": temporary processing failure");
    return new Y(null, 1, [mp, Gu], null);
  });
}, "Hu");
var Ju = /* @__PURE__ */ __name(function(a) {
  return a.text().then(function(b) {
    return ai(b) ? Wd : kh(JSON.parse(b), M([lh, true]));
  }).catch(function() {
    return Iu;
  });
}, "Ju");
var Tu = /* @__PURE__ */ __name(function(a, b) {
  var c = ok.i(b), d = eq.i(b), e = (function() {
    var l = qk.i(b);
    return r(l) ? l : "unknown";
  })(), f = "inbox_" + Z.i(lu(mu(9))), g = "rk_" + Z.i(lu(mu(32))), h = "" + Z.i(Km.i(Zm(Ku, bf(qc(mu(24)))))) + "@" + Z.i(Iw);
  return ai("" + Z.i(c)) ? Promise.resolve(iu(400, Lu, M([new Y(null, 1, [Mu, "root \u304C\u7121\u3044\u3068\u3001\u9375\u3092\u5931\u3063\u305F\u3068\u304D\u306B\u9589\u3058\u308B\u3053\u3068\u3082\u56DE\u3059\u3053\u3068\u3082\u3067\u304D\u306A\u304F\u306A\u308B"], null)]))) : ai("" + Z.i(d)) ? Promise.resolve(iu(400, Nu, M([new Y(null, 1, [Mu, "\u5C01\u3092\u3059\u308B\u76F8\u624B\u306E X25519 \u516C\u958B\u9375\u304C\u8981\u308B\u3002\u6E21\u3055\u308C\u306A\u3051\u308C\u3070\u30B5\u30FC\u30D3\u30B9\u304C\u9375\u3092\u6301\u3064\u3053\u3068\u306B\u306A\u308A\u3001\u305D\u308C\u306F\u3053\u306E\u8A2D\u8A08\u304C\u5F15\u304D\u53D7\u3051\u306A\u3044\u3082\u306E"], null)]))) : ou(g).then(function(l) {
    return ru(a, e).then(function(n) {
      n = Mk(n, new Y(null, 5, [nk, f, ok, c, pk, l, qk, e, rk, Date.now()], null));
      return Xd(Fk, vk.i(n)) ? iu(409, xk.i(n), M([new Y(null, 2, [Ou, Ek.i(n), Mu, Ak.i(n)], null)])) : Promise.all([qu(a, "origin:" + Z.i(e), Hk.i(n)), qu(a, "inbox:" + Z.i(f), new Y(null, 5, [qk, e, Xn, h, Vn, new Y(null, 4, [Pu, "persona.core.v1", dn, Wd, fn, Wd, An, tg], null), Kr, new Y(null, 3, [nk, c, eq, d, $l, Qu], null), uu, Ee], null)), qu(a, "address:" + Z.i(h), new Y(null, 2, [Rl, f, Wn, ao], null))]).then(function() {
        return hu(201, new Y(null, 6, [pp, true, Rl, f, Xn, h, wl, g, Ru, l, Su, "\u3053\u306E\u9375\u306F\u3053\u3053\u3067\u3057\u304B\u8FD4\u3089\u306A\u3044\u3002\u5931\u3063\u3066\u3082 close \u3068 rotate \u306F root \u306E\u7F72\u540D\u3067\u901A\u308B"], null));
      });
    });
  });
}, "Tu");
var Vu = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  c = Sk(c, new Y(
    null,
    2,
    [nk, d, ok, e],
    null
  ));
  return Xd(Rk, vk.i(c)) ? Promise.resolve(ju(409, xk.i(c))) : qu(a, "origin:" + Z.i(qk.i(b)), Hk.i(c)).then(function() {
    return hu(200, new Y(null, 4, [pp, true, Rl, d, Uu, "closed", Su, "origin \u306E\u67A0\u306F\u89E3\u653E\u3055\u308C\u305F"], null));
  });
}, "Vu");
var Xu = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  var f = "rk_" + Z.i(lu(mu(32)));
  return ou(f).then(function(g) {
    var h = Yk(c, new Y(null, 3, [nk, d, ok, e, Tk, g], null));
    return Xd(Wk, vk.i(h)) ? iu(409, xk.i(h), M([new Y(null, 1, [Mu, Ak.i(h)], null)])) : qu(a, "origin:" + Z.i(qk.i(b)), Hk.i(h)).then(function() {
      return hu(200, new Y(null, 5, [
        pp,
        true,
        Rl,
        d,
        wl,
        f,
        Ru,
        g,
        Wu,
        Xk.i(h)
      ], null));
    });
  });
}, "Xu");
var Zu = /* @__PURE__ */ __name(function(a, b) {
  return a.MAIL_BUCKET.list({ prefix: "index/" + Z.i(b) + "/", limit: 100 }).then(function(c) {
    return Promise.all(Eo(V.j(function(d) {
      return a.MAIL_BUCKET.get(d.key).then(function(e) {
        return e.text();
      });
    }, M(c.objects))));
  }).then(function(c) {
    return hu(200, new Y(null, 2, [pp, true, Yu, Fe(function(d) {
      return vm(ek(d));
    }, M(c))], null));
  });
}, "Zu");
var $u = /* @__PURE__ */ __name(function(a, b, c) {
  return Promise.all(Eo(V.j(function(d) {
    return a.get("" + Z.i(b) + "/" + Z.i(d)).then(function(e) {
      return e.arrayBuffer();
    }).then(function(e) {
      e = new Uint8Array(e);
      return btoa(vp(e));
    });
  }, Eg(c))));
}, "$u");
var bv = /* @__PURE__ */ __name(function(a, b, c) {
  var d = a.MAIL_BUCKET, e = Ol(b, c);
  return d.get(Nl.i(e)).then(function(f) {
    return pa(f) ? ju(404, av) : f.text().then(function(g) {
      return d.get(Ml.i(e)).then(function(h) {
        return h.text();
      }).then(function(h) {
        var l = Xr(h), n = He(l, new W(null, 2, 5, X, [Kl, Ip], null));
        l = He(l, new W(null, 2, 5, X, [Ll, Ip], null));
        return Promise.all([$u(d, Kl.i(e), n), $u(d, Ll.i(e), l)]).then(function(p) {
          var q = N(p, 0, null);
          p = N(p, 1, null);
          return hu(200, new Y(null, 6, [
            pp,
            true,
            Nl,
            vm(ek(g)),
            Ml,
            mh(JSON.parse(h)),
            Kl,
            bf(M(q)),
            Ll,
            bf(M(p)),
            Su,
            "\u672C\u6587\u306F\u6697\u53F7\u6587\u3002\u958B\u3051\u308B\u306E\u306F open \u3067\u6E21\u3057\u305F X25519 \u516C\u958B\u9375\u306B\u5BFE\u5FDC\u3059\u308B\u79C1\u6709\u9375\u3092\u6301\u3064\u5074\u3060\u3051"
          ], null));
        });
      });
    });
  });
}, "bv");
var hv = /* @__PURE__ */ __name(function(a, b, c, d, e, f) {
  var g = He(c, new W(null, 3, 5, X, [gk, d, Jk], null)), h = gu(ig([Xn, Rl, Vn, pk, Un, Ar, ok, Zl, ss, Br, Cr, Wq, em], [Xn.i(f), d, Vn.i(b), e, c, Ar.i(f), g, Zl.i(f), cv.i(f), Br.i(f), Cr.i(f), Wq.i(f), em.i(f)]));
  return Xd(Jt, vk.i(h)) ? Promise.resolve(iu(400, xk.i(h), M([new Y(null, 3, [Mu, Ak.i(h), dv, gt.i(h), dm, Fe(ho, fo.i(h))], null)]))) : Yo(a, Wt.i(h)).then(function(l) {
    return I.j(Wo, Ro.i(l)) ? hu(202, new Y(
      null,
      5,
      [pp, true, Zl, Tt.i(h), Qo, vg(Ut.i(h)), ev, Xo.i(l), dm, Fe(ho, fo.i(h))],
      null
    )) : iu(502, fv, M([new Y(null, 2, [Qo, vg(Ut.i(h)), gv, To.i(l)], null)]));
  });
}, "hv");
var jv = /* @__PURE__ */ __name(function(a, b, c, d, e) {
  c = He(c, new W(null, 3, 5, X, [gk, d, Jk], null));
  var f = Nn(Vn.i(b), new Y(null, 8, [ok, c, jn, jn.i(e), kn, Iw, ln, bf(qc(mu(24))), mn, Ku, nn, nn.i(e), on, on.i(e), rk, (/* @__PURE__ */ new Date()).toISOString()], null));
  e = pn.i(f);
  if (r(e)) return Promise.resolve(iu(400, qn.i(C(e)), M([new Y(null, 1, [Mu, tn.i(C(e))], null)])));
  var g = Cn.i(Kn.i(f));
  return Promise.all([qu(a, "inbox:" + Z.i(d), Je.u(
    b,
    Vn,
    Mn.i(f)
  )), qu(a, "address:" + Z.i(g), new Y(null, 2, [Rl, d, Wn, Yl], null))]).then(function() {
    return hu(201, new Y(null, 4, [pp, true, Xn, g, jn, In.i(Kn.i(f)), iv, Fe(Cn, Ln.i(f))], null));
  });
}, "jv");
var kv = /* @__PURE__ */ __name(function(a, b, c, d) {
  var e = Qn(Vn.i(b), d), f = pn.i(e);
  return r(f) ? Promise.resolve(iu(409, qn.i(C(f)), M([new Y(null, 1, [Mu, tn.i(C(f))], null)]))) : qu(a, "inbox:" + Z.i(c), Je.u(b, Vn, Mn.i(e))).then(function() {
    return hu(200, new Y(null, 4, [pp, true, Xn, d, Uu, "burned", Su, "\u3053\u306E 1 \u672C\u3060\u3051\u6B62\u307E\u3063\u305F\u3002\u7BB1\u3082\u4ED6\u306E\u9854\u3082\u751F\u304D\u3066\u3044\u308B"], null));
  });
}, "kv");
var nv = /* @__PURE__ */ __name(function(a, b, c, d) {
  d = lv.i(d);
  if (ai("" + Z.i(d)) || !di("" + Z.i(d))) return Promise.resolve(ju(400, mv));
  var e = Le(b, uu, je(Ee), d);
  return qu(a, "inbox:" + Z.i(c), e).then(function() {
    return hu(201, new Y(null, 3, [pp, true, uu, uu.i(e), Su, "\u5C4A\u304F\u306E\u306F index \u3060\u3051\u3002\u672C\u6587\u306F\u5E73\u6587\u3067\u6301\u3063\u3066\u3044\u306A\u3044"], null));
  });
}, "nv");
var ov = /* @__PURE__ */ __name(function(a, b) {
  b = U(b);
  b = Q(b, fl);
  var c = Rl.i(b);
  if (r(c)) return Promise.resolve(c);
  b = Xn.i(b);
  return r(b) ? tu(a, Tn(b)).then(function(d) {
    return Rl.i(d);
  }) : Promise.resolve(null);
}, "ov");
var tv = /* @__PURE__ */ __name(function(a) {
  var b = Q(pv, He(a, new W(null, 2, 5, X, [qv, rv], null)));
  return r(b) ? b.i ? b.i(a) : b.call(null, a) : Promise.resolve(iu(
    500,
    sv,
    M([new Y(null, 1, [rv, "" + Z.i(He(a, new W(null, 2, 5, X, [qv, rv], null)))], null)])
  ));
}, "tv");
var uv = /* @__PURE__ */ __name(function(a) {
  return Gf.j(Wd, V.j(function(b) {
    return new W(null, 2, 5, X, [b[0].toLowerCase(), b[1]], null);
  }, qc(Array.from(a.headers.entries()))));
}, "uv");
var xv = /* @__PURE__ */ __name(function(a, b, c, d, e, f, g) {
  return pg(M([new Y(null, 7, [vv, a, qv, b, fl, fl.i(b), er, c, wv, e, Un, f, Rl, d], null), g]));
}, "xv");
var zv = /* @__PURE__ */ __name(function(a, b, c, d, e, f, g) {
  return Dp(Dl.i(g), El.i(g), Fl.i(g)).then(function(h) {
    return pa(h) ? ju(403, yv) : tv(xv(a, b, c, d, e, f, new Y(null, 1, [sq, Dl.i(g)], null)));
  });
}, "zv");
var Av = /* @__PURE__ */ __name(function(a, b, c, d, e, f, g) {
  return ou(xl.i(g)).then(function(h) {
    var l = bl(f, new Y(null, 2, [nk, d, pk, h], null));
    return Xd(al, vk.i(l)) ? ju(403, xk.i(l)) : tv(xv(a, b, c, d, e, f, new Y(null, 1, [pk, h], null)));
  });
}, "Av");
var Cv = /* @__PURE__ */ __name(function(a, b, c, d) {
  return ov(a, b).then(function(e) {
    return pa(e) ? ju(404, Bv) : su(a, e).then(function(f) {
      return pa(f) ? ju(404, Bv) : ru(a, qk.i(f)).then(function(g) {
        return I.j(ok, pl.i(d)) ? zv(a, b, c, e, f, g, d) : Av(a, b, c, e, f, g, d);
      });
    });
  });
}, "Cv");
var Kv = /* @__PURE__ */ __name(function(a, b) {
  var c = new URL(a.url).pathname, d = Vg.i(a.method.toLowerCase());
  if (I.j(
    "/webhooks/resend",
    c
  )) return wp(a, b);
  if (I.j(Dv, d) && I.j("/v1/routes", c)) return Promise.resolve(hu(200, new Y(null, 3, [pp, true, Ev, "mail-relay.api.v1", Fv, gl], null)));
  var e = hl(d, c);
  return r(e) ? Ju(a).then(function(f) {
    if (I.j(Iu, f)) f = ju(400, Gv);
    else a: {
      var g = Il(new Y(null, 5, [sl, sl.i(e), el, el.i(e), dl, new URL(a.url).pathname, tl, uv(a), ul, Math.floor(Date.now() / 1e3)], null)), h = pl.i(g);
      switch (h instanceof T ? h.Ka : null) {
        case "reject":
          f = Promise.resolve(iu(xc(Hv, rl.i(g), 401), rl.i(g), M([new Y(null, 1, [Mu, Ak.i(g)], null)])));
          break a;
        case "none":
          f = tv(new Y(null, 3, [vv, b, qv, e, er, f], null));
          break a;
        default:
          f = Cv(b, e, f, g);
      }
    }
    return f;
  }).catch(function(f) {
    console.error("request failed:", f.message);
    return ju(500, Iv);
  }) : Promise.resolve(iu(404, Jv, M([new Y(null, 1, [Mu, "route \u8868 (`GET /v1/routes`) \u306B\u7121\u3044\u3082\u306E\u306F\u5B58\u5728\u3057\u306A\u3044"], null)])));
}, "Kv");
var Xp = globalThis;
var aa = "closure_uid_" + (Math.random() * 1e9 >>> 0);
var ba = 0;
var Zh = String.prototype.trim ? function(a) {
  return a.trim();
} : function(a) {
  return /^[\s\xa0]*([\s\S]*?)[\s\xa0]*$/.exec(a)[1];
};
k = ma.prototype;
k.pb = "";
k.set = function(a) {
  this.pb = "" + a;
};
k.append = function(a, b, c) {
  this.pb += String(a);
  if (b != null) for (let d = 1; d < arguments.length; d++) this.pb += arguments[d];
  return this;
};
k.clear = function() {
  this.pb = "";
};
k.getLength = function() {
  return this.pb.length;
};
k.toString = function() {
  return this.pb;
};
var y = {};
var Lg = null;
var Vb = typeof Symbol !== "undefined" && m(Symbol) === "function" ? Symbol.iterator : "@@iterator";
var Lv = (function() {
  function a(d, e, f) {
    var g = vc[m(d == null ? null : d)];
    if (g != null) return g.u ? g.u(d, e, f) : g.call(null, d, e, f);
    g = vc._;
    if (g != null) return g.u ? g.u(d, e, f) : g.call(null, d, e, f);
    throw v("IIndexed.-nth", d);
  }
  __name(a, "a");
  function b(d, e) {
    var f = vc[m(d == null ? null : d)];
    if (f != null) return f.j ? f.j(d, e) : f.call(null, d, e);
    f = vc._;
    if (f != null) return f.j ? f.j(d, e) : f.call(null, d, e);
    throw v("IIndexed.-nth", d);
  }
  __name(b, "b");
  var c = null;
  c = /* @__PURE__ */ __name(function(d, e, f) {
    switch (arguments.length) {
      case 2:
        return b.call(this, d, e);
      case 3:
        return a.call(this, d, e, f);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "c");
  c.j = b;
  c.u = a;
  return c;
})();
var vc = /* @__PURE__ */ __name(function vc2(a) {
  switch (arguments.length) {
    case 2:
      return vc2.j(arguments[0], arguments[1]);
    case 3:
      return vc2.u(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "vc");
vc.j = function(a, b) {
  return a != null && a.na != null ? a.na(a, b) : Lv(a, b);
};
vc.u = function(a, b, c) {
  return a != null && a.Ia != null ? a.Ia(a, b, c) : Lv(a, b, c);
};
vc.aa = 3;
var Mv = (function() {
  function a(d, e, f) {
    var g = zc[m(d == null ? null : d)];
    if (g != null) return g.u ? g.u(d, e, f) : g.call(null, d, e, f);
    g = zc._;
    if (g != null) return g.u ? g.u(d, e, f) : g.call(null, d, e, f);
    throw v("ILookup.-lookup", d);
  }
  __name(a, "a");
  function b(d, e) {
    var f = zc[m(d == null ? null : d)];
    if (f != null) return f.j ? f.j(d, e) : f.call(null, d, e);
    f = zc._;
    if (f != null) return f.j ? f.j(d, e) : f.call(null, d, e);
    throw v("ILookup.-lookup", d);
  }
  __name(b, "b");
  var c = null;
  c = /* @__PURE__ */ __name(function(d, e, f) {
    switch (arguments.length) {
      case 2:
        return b.call(this, d, e);
      case 3:
        return a.call(this, d, e, f);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "c");
  c.j = b;
  c.u = a;
  return c;
})();
var zc = /* @__PURE__ */ __name(function zc2(a) {
  switch (arguments.length) {
    case 2:
      return zc2.j(arguments[0], arguments[1]);
    case 3:
      return zc2.u(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "zc");
zc.j = function(a, b) {
  return a != null && a.Ja != null ? a.Ja(a, b) : Mv(a, b);
};
zc.u = function(a, b, c) {
  return a != null && a.ka != null ? a.ka(a, b, c) : Mv(a, b, c);
};
zc.aa = 3;
var Nv = (function() {
  function a(d, e, f) {
    var g = dd[m(d == null ? null : d)];
    if (g != null) return g.u ? g.u(d, e, f) : g.call(null, d, e, f);
    g = dd._;
    if (g != null) return g.u ? g.u(d, e, f) : g.call(null, d, e, f);
    throw v("IReduce.-reduce", d);
  }
  __name(a, "a");
  function b(d, e) {
    var f = dd[m(d == null ? null : d)];
    if (f != null) return f.j ? f.j(d, e) : f.call(null, d, e);
    f = dd._;
    if (f != null) return f.j ? f.j(d, e) : f.call(null, d, e);
    throw v("IReduce.-reduce", d);
  }
  __name(b, "b");
  var c = null;
  c = /* @__PURE__ */ __name(function(d, e, f) {
    switch (arguments.length) {
      case 2:
        return b.call(this, d, e);
      case 3:
        return a.call(this, d, e, f);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "c");
  c.j = b;
  c.u = a;
  return c;
})();
var dd = /* @__PURE__ */ __name(function dd2(a) {
  switch (arguments.length) {
    case 2:
      return dd2.j(arguments[0], arguments[1]);
    case 3:
      return dd2.u(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "dd");
dd.j = function(a, b) {
  return a != null && a.za != null ? a.za(a, b) : Nv(a, b);
};
dd.u = function(a, b, c) {
  return a != null && a.Aa != null ? a.Aa(a, b, c) : Nv(a, b, c);
};
dd.aa = 3;
var Pv = (function() {
  function a(f, g, h, l, n) {
    var p = Ov[m(f == null ? null : f)];
    if (p != null) return p.ea ? p.ea(f, g, h, l, n) : p.call(null, f, g, h, l, n);
    p = Ov._;
    if (p != null) return p.ea ? p.ea(f, g, h, l, n) : p.call(null, f, g, h, l, n);
    throw v("ISwap.-swap!", f);
  }
  __name(a, "a");
  function b(f, g, h, l) {
    var n = Ov[m(f == null ? null : f)];
    if (n != null) return n.ca ? n.ca(f, g, h, l) : n.call(null, f, g, h, l);
    n = Ov._;
    if (n != null) return n.ca ? n.ca(f, g, h, l) : n.call(null, f, g, h, l);
    throw v("ISwap.-swap!", f);
  }
  __name(b, "b");
  function c(f, g, h) {
    var l = Ov[m(f == null ? null : f)];
    if (l != null) return l.u ? l.u(f, g, h) : l.call(null, f, g, h);
    l = Ov._;
    if (l != null) return l.u ? l.u(f, g, h) : l.call(null, f, g, h);
    throw v("ISwap.-swap!", f);
  }
  __name(c, "c");
  function d(f, g) {
    var h = Ov[m(f == null ? null : f)];
    if (h != null) return h.j ? h.j(f, g) : h.call(null, f, g);
    h = Ov._;
    if (h != null) return h.j ? h.j(f, g) : h.call(null, f, g);
    throw v("ISwap.-swap!", f);
  }
  __name(d, "d");
  var e = null;
  e = /* @__PURE__ */ __name(function(f, g, h, l, n) {
    switch (arguments.length) {
      case 2:
        return d.call(this, f, g);
      case 3:
        return c.call(this, f, g, h);
      case 4:
        return b.call(this, f, g, h, l);
      case 5:
        return a.call(this, f, g, h, l, n);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "e");
  e.j = d;
  e.u = c;
  e.ca = b;
  e.ea = a;
  return e;
})();
var Ov = /* @__PURE__ */ __name(function Ov2(a) {
  switch (arguments.length) {
    case 2:
      return Ov2.j(arguments[0], arguments[1]);
    case 3:
      return Ov2.u(arguments[0], arguments[1], arguments[2]);
    case 4:
      return Ov2.ca(arguments[0], arguments[1], arguments[2], arguments[3]);
    case 5:
      return Ov2.ea(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "Ov");
Ov.j = function(a, b) {
  return a != null && a.$c != null ? a.$c(a, b) : Pv(a, b);
};
Ov.u = function(a, b, c) {
  return a != null && a.ad != null ? a.ad(a, b, c) : Pv(a, b, c);
};
Ov.ca = function(a, b, c, d) {
  return a != null && a.bd != null ? a.bd(a, b, c, d) : Pv(a, b, c, d);
};
Ov.ea = function(a, b, c, d, e) {
  return a != null && a.cd != null ? a.cd(a, b, c, d, e) : Pv(a, b, c, d, e);
};
Ov.aa = 5;
Gb.prototype.Fc = function(a, b) {
  return this.md.append(b);
};
var Ib = typeof Math !== "undefined" && typeof Math.imul !== "undefined" ? function(a, b) {
  return Math.imul(a, b);
} : function(a, b) {
  var c = a & 65535, d = b & 65535;
  return c * d + ((a >>> 16 & 65535) * d + c * (b >>> 16 & 65535) << 16 >>> 0) | 0;
};
var Ob = {};
var Nb = 0;
k = Tb.prototype;
k.toString = function() {
  return this.kb;
};
k.ia = function(a, b) {
  return b instanceof Tb ? this.kb === b.kb : false;
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return Q ? Q(a, this) : yc.call(null, a, this);
};
k.j = function(a, b) {
  return xc ? xc(a, this, b) : yc.call(null, a, this, b);
};
k.oa = function() {
  return this.jb;
};
k.ra = function(a, b) {
  return new Tb(this.Ga, this.name, this.kb, this.Fb, b);
};
k.ja = function() {
  var a = this.Fb;
  return a != null ? a : this.Fb = a = Rb(Mb(this.name), Pb(this.Ga));
};
k.Ub = function() {
  return this.name;
};
k.Vb = function() {
  return this.Ga;
};
k.fa = function(a, b) {
  return nb(b, this.kb);
};
var bh = /* @__PURE__ */ __name(function bh2(a) {
  switch (arguments.length) {
    case 1:
      return bh2.i(arguments[0]);
    case 2:
      return bh2.j(arguments[0], arguments[1]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "bh");
bh.i = function(a) {
  for (; ; ) {
    if (a instanceof Tb) return a;
    if (typeof a === "string") {
      var b = a.indexOf("/");
      return b < 1 ? bh.j(null, a) : bh.j(a.substring(0, b), a.substring(b + 1, a.length));
    }
    if (a instanceof T) a = a.Ka;
    else throw Error("no conversion to symbol");
  }
};
bh.j = function(a, b) {
  var c = a != null ? [x(a), "/", x(b)].join("") : b;
  return new Tb(a, b, c, null, null);
};
bh.aa = 2;
var I = /* @__PURE__ */ __name(function I2(a) {
  switch (arguments.length) {
    case 1:
      return I2.i(arguments[0]);
    case 2:
      return I2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return I2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "I");
I.i = function() {
  return true;
};
I.j = function(a, b) {
  return a == null ? b == null : a === b || eb(a, b);
};
I.J = function(a, b, c) {
  for (; ; ) {
    if (I.j(a, b)) if (G(c)) {
      a = b;
      b = C(c);
      c = G(c);
      continue;
    } else return I.j(b, C(c));
    else return false;
    break;
  }
};
I.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
I.aa = 2;
Yb.prototype.next = function() {
  if (this.s != null) {
    var a = C(this.s);
    this.s = G(this.s);
    return { value: a, done: false };
  }
  return { value: null, done: true };
};
$b.prototype.ha = function() {
  return this;
};
$b.prototype.va = function() {
  return this.value;
};
$b.prototype.xa = function() {
  this.rc == null && (this.rc = Wb.i ? Wb.i(this.Ob) : Wb.call(null, this.Ob));
  return this.rc;
};
var Qv = Lb(Kb(0, Jb(1)), 0);
var Rv = Lb(Kb(0, Jb(0)), 0);
wa["null"] = true;
xa["null"] = function() {
  return 0;
};
Date.prototype.ia = function(a, b) {
  return b instanceof Date && this.valueOf() === b.valueOf();
};
Date.prototype.Gb = y;
Date.prototype.rb = function(a, b) {
  if (b instanceof Date) return ja(this.valueOf(), b.valueOf());
  throw Error(["Cannot compare ", x(this), " to ", x(b)].join(""));
};
eb.number = function(a, b) {
  return a === b;
};
Za["function"] = true;
$a["function"] = function() {
  return null;
};
fb._ = function(a) {
  return a === Object.getPrototypeOf(Object.getPrototypeOf(Function)) ? 0 : da(a);
};
fb.symbol = function(a) {
  return Qb(a.toString());
};
cc.prototype.mc = function() {
  return this.ba;
};
pc.prototype.wa = function() {
  return this.O < this.o.length;
};
pc.prototype.next = function() {
  var a = this.o[this.O];
  this.O += 1;
  return a;
};
k = A.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H.i ? H.i(this) : H.call(null, this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.na = function(a, b) {
  a = b + this.O;
  if (0 <= a && a < this.o.length) return this.o[a];
  throw Error("Index out of bounds");
};
k.Ia = function(a, b, c) {
  a = b + this.O;
  return 0 <= a && a < this.o.length ? this.o[a] : c;
};
k.Na = function() {
  return new pc(this.o, this.O);
};
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return this.O + 1 < this.o.length ? new A(this.o, this.O + 1, null) : null;
};
k.ga = function() {
  var a = this.o.length - this.O;
  return 0 > a ? 0 : a;
};
k.Xb = function() {
  var a = this.ga(null);
  return a > 0 ? new rc(this, a - 1, null) : null;
};
k.ja = function() {
  return ac(this);
};
k.ia = function(a, b) {
  return pd.j ? pd.j(this, b) : pd.call(null, this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return kc(this.o, b, this.o[this.O], this.O + 1);
};
k.Aa = function(a, b, c) {
  return kc(this.o, b, c, this.O);
};
k.va = function() {
  return this.o[this.O];
};
k.xa = function() {
  return this.O + 1 < this.o.length ? new A(this.o, this.O + 1, null) : D;
};
k.ha = function() {
  return this.O < this.o.length ? this : null;
};
k.ra = function(a, b) {
  return b === this.M ? this : new A(this.o, this.O, b);
};
k.sa = function(a, b) {
  return S.j ? S.j(b, this) : S.call(null, b, this);
};
k.mb = function(a, b) {
  return b > 0 ? this.O + b < this.o.length ? new A(this.o, this.O + b, null) : null : this;
};
A.prototype[Vb] = function() {
  return Zb(this);
};
k = rc.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, this.ga(null));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return this.O > 0 ? new rc(this.kc, this.O - 1, null) : null;
};
k.ga = function() {
  return this.O + 1;
};
k.ja = function() {
  return ac(this);
};
k.ia = function(a, b) {
  return pd.j ? pd.j(this, b) : pd.call(null, this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc ? Yc(b, this) : $c.call(null, b, this);
};
k.Aa = function(a, b, c) {
  return Zc ? Zc(b, c, this) : $c.call(null, b, c, this);
};
k.va = function() {
  return vc(this.kc, this.O);
};
k.xa = function() {
  return this.O > 0 ? new rc(this.kc, this.O - 1, null) : D;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.M ? this : new rc(this.kc, this.O, b);
};
k.sa = function(a, b) {
  return S.j ? S.j(b, this) : S.call(null, b, this);
};
rc.prototype[Vb] = function() {
  return Zb(this);
};
eb._ = function(a, b) {
  return a === b;
};
var R = /* @__PURE__ */ __name(function R2(a) {
  switch (arguments.length) {
    case 0:
      return R2.S();
    case 1:
      return R2.i(arguments[0]);
    case 2:
      return R2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return R2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "R");
R.S = function() {
  return Ee;
};
R.i = function(a) {
  return a;
};
R.j = function(a, b) {
  return a != null ? Ba(a, b) : new qd(null, b, null, 1, null);
};
R.J = function(a, b, c) {
  for (; ; ) if (r(c)) a = R.j(a, b), b = C(c), c = G(c);
  else return R.j(a, b);
};
R.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
R.aa = 2;
var Je = /* @__PURE__ */ __name(function Je2(a) {
  switch (arguments.length) {
    case 3:
      return Je2.u(arguments[0], arguments[1], arguments[2]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return Je2.J(arguments[0], arguments[1], arguments[2], 3 < c.length ? new A(c.slice(3), 0, null) : null);
  }
}, "Je");
Je.u = function(a, b, c) {
  return a != null && (a.v & 512 || y === a.Mc) ? a.lb(null, b, c) : a != null ? La(a, b, c) : Vd([b, c]);
};
Je.J = function(a, b, c, d) {
  for (; ; ) if (a = Je.u(a, b, c), r(d)) b = C(d), c = sc(d), d = G(G(d));
  else return a;
};
Je.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  var d = G(c);
  c = C(d);
  d = G(d);
  return this.J(b, a, c, d);
};
Je.aa = 3;
var Lp = /* @__PURE__ */ __name(function Lp2(a) {
  switch (arguments.length) {
    case 1:
      return Lp2.i(arguments[0]);
    case 2:
      return Lp2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return Lp2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "Lp");
Lp.i = function(a) {
  return a;
};
Lp.j = function(a, b) {
  return a == null ? null : Pa(a, b);
};
Lp.J = function(a, b, c) {
  for (; ; ) {
    if (a == null) return null;
    a = Lp.j(a, b);
    if (r(c)) b = C(c), c = G(c);
    else return a;
  }
};
Lp.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
Lp.aa = 2;
k = Ac.prototype;
k.oa = function() {
  return this.M;
};
k.ra = function(a, b) {
  return new Ac(this.U, b);
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 0:
      return this.S();
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    case 3:
      return this.u(arguments[1], arguments[2], arguments[3]);
    case 4:
      return this.ca(arguments[1], arguments[2], arguments[3], arguments[4]);
    case 5:
      return this.ea(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5]);
    case 6:
      return this.Fa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6]);
    case 7:
      return this.$a(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7]
      );
    case 8:
      return this.Ma(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8]);
    case 9:
      return this.ab(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9]);
    case 10:
      return this.Pa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10]);
    case 11:
      return this.Qa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11]);
    case 12:
      return this.Ra(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12]);
    case 13:
      return this.Sa(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13]
      );
    case 14:
      return this.Ta(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14]);
    case 15:
      return this.Ua(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14], arguments[15]);
    case 16:
      return this.Va(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16]
      );
    case 17:
      return this.Wa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14], arguments[15], arguments[16], arguments[17]);
    case 18:
      return this.Xa(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16],
        arguments[17],
        arguments[18]
      );
    case 19:
      return this.Ya(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14], arguments[15], arguments[16], arguments[17], arguments[18], arguments[19]);
    case 20:
      return this.Za(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16],
        arguments[17],
        arguments[18],
        arguments[19],
        arguments[20]
      );
    case 21:
      return this.Sb(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16],
        arguments[17],
        arguments[18],
        arguments[19],
        arguments[20],
        arguments[21]
      );
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.S = function() {
  return this.U.S ? this.U.S() : this.U.call(null);
};
k.i = function(a) {
  return this.U.i ? this.U.i(a) : this.U.call(null, a);
};
k.j = function(a, b) {
  return this.U.j ? this.U.j(a, b) : this.U.call(null, a, b);
};
k.u = function(a, b, c) {
  return this.U.u ? this.U.u(a, b, c) : this.U.call(null, a, b, c);
};
k.ca = function(a, b, c, d) {
  return this.U.ca ? this.U.ca(a, b, c, d) : this.U.call(null, a, b, c, d);
};
k.ea = function(a, b, c, d, e) {
  return this.U.ea ? this.U.ea(a, b, c, d, e) : this.U.call(null, a, b, c, d, e);
};
k.Fa = function(a, b, c, d, e, f) {
  return this.U.Fa ? this.U.Fa(a, b, c, d, e, f) : this.U.call(null, a, b, c, d, e, f);
};
k.$a = function(a, b, c, d, e, f, g) {
  return this.U.$a ? this.U.$a(a, b, c, d, e, f, g) : this.U.call(null, a, b, c, d, e, f, g);
};
k.Ma = function(a, b, c, d, e, f, g, h) {
  return this.U.Ma ? this.U.Ma(a, b, c, d, e, f, g, h) : this.U.call(null, a, b, c, d, e, f, g, h);
};
k.ab = function(a, b, c, d, e, f, g, h, l) {
  return this.U.ab ? this.U.ab(a, b, c, d, e, f, g, h, l) : this.U.call(null, a, b, c, d, e, f, g, h, l);
};
k.Pa = function(a, b, c, d, e, f, g, h, l, n) {
  return this.U.Pa ? this.U.Pa(a, b, c, d, e, f, g, h, l, n) : this.U.call(null, a, b, c, d, e, f, g, h, l, n);
};
k.Qa = function(a, b, c, d, e, f, g, h, l, n, p) {
  return this.U.Qa ? this.U.Qa(a, b, c, d, e, f, g, h, l, n, p) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p);
};
k.Ra = function(a, b, c, d, e, f, g, h, l, n, p, q) {
  return this.U.Ra ? this.U.Ra(a, b, c, d, e, f, g, h, l, n, p, q) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q);
};
k.Sa = function(a, b, c, d, e, f, g, h, l, n, p, q, u) {
  return this.U.Sa ? this.U.Sa(a, b, c, d, e, f, g, h, l, n, p, q, u) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u);
};
k.Ta = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w) {
  return this.U.Ta ? this.U.Ta(a, b, c, d, e, f, g, h, l, n, p, q, u, w) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w);
};
k.Ua = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z) {
  return this.U.Ua ? this.U.Ua(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z);
};
k.Va = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E) {
  return this.U.Va ? this.U.Va(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E);
};
k.Wa = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F) {
  return this.U.Wa ? this.U.Wa(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F);
};
k.Xa = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O) {
  return this.U.Xa ? this.U.Xa(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O);
};
k.Ya = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P) {
  return this.U.Ya ? this.U.Ya(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P);
};
k.Za = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha) {
  return this.U.Za ? this.U.Za(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha) : this.U.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha);
};
k.Sb = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca) {
  return Td.Sb ? Td.Sb(this.U, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, new A([ha, ca], 0, null)) : Td.call(null, this.U, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca);
};
var uh = /* @__PURE__ */ __name(function uh2(a) {
  switch (arguments.length) {
    case 1:
      return uh2.i(arguments[0]);
    case 2:
      return uh2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return uh2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "uh");
uh.i = function(a) {
  return a;
};
uh.j = function(a, b) {
  return a == null ? null : Ta(a, b);
};
uh.J = function(a, b, c) {
  for (; ; ) {
    if (a == null) return null;
    a = uh.j(a, b);
    if (r(c)) b = C(c), c = G(c);
    else return a;
  }
};
uh.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
uh.aa = 2;
var Pc = {};
var Cm = /* @__PURE__ */ __name(function Cm2(a) {
  switch (arguments.length) {
    case 0:
      return Cm2.S();
    case 1:
      return Cm2.i(arguments[0]);
    case 2:
      return Cm2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return Cm2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "Cm");
Cm.S = function() {
  return 0;
};
Cm.i = function(a) {
  return a;
};
Cm.j = function(a, b) {
  return a + b;
};
Cm.J = function(a, b, c) {
  return ta(Cm, a + b, c);
};
Cm.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
Cm.aa = 2;
var xm = /* @__PURE__ */ __name(function xm2(a) {
  switch (arguments.length) {
    case 0:
      return xm2.S();
    case 1:
      return xm2.i(arguments[0]);
    case 2:
      return xm2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return xm2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "xm");
xm.S = function() {
  return 1;
};
xm.i = function(a) {
  return a;
};
xm.j = function(a, b) {
  return a * b;
};
xm.J = function(a, b, c) {
  return ta(xm, a * b, c);
};
xm.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
xm.aa = 2;
var si = /* @__PURE__ */ __name(function si2(a) {
  switch (arguments.length) {
    case 1:
      return si2.i(arguments[0]);
    case 2:
      return si2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return si2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "si");
si.i = function(a) {
  return a;
};
si.j = function(a, b) {
  return r(isNaN(a)) ? a : r(isNaN(b)) ? b : a < b ? a : b;
};
si.J = function(a, b, c) {
  return ta(si, si.j(a, b), c);
};
si.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
si.aa = 2;
var Ho = /* @__PURE__ */ __name(function Ho2(a) {
  switch (arguments.length) {
    case 2:
      return Ho2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return Ho2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "Ho");
Ho.j = function(a, b) {
  return a | b;
};
Ho.J = function(a, b, c) {
  return ta(Ho, a | b, c);
};
Ho.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
Ho.aa = 2;
var x = /* @__PURE__ */ __name(function x2(a, b) {
  if (a == null) return "";
  if (void 0 === b) return [a].join("");
  for (var d = new ma(), e = arguments, f = e.length, g = 0; ; ) if (g < f) d.append(x2(e[g])), g += 1;
  else return d.toString();
}, "x");
var Z = /* @__PURE__ */ __name(function Z2(a) {
  switch (arguments.length) {
    case 0:
      return Z2.S();
    case 1:
      return Z2.i(arguments[0]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return Z2.J(arguments[0], 1 < c.length ? new A(c.slice(1), 0, null) : null);
  }
}, "Z");
Z.S = function() {
  return "";
};
Z.i = function(a) {
  return a == null ? "" : a.toString();
};
Z.J = function(a, b) {
  for (a = new ma("" + Z.i(a)); ; ) if (r(b)) a = a.append("" + Z.i(C(b))), b = G(b);
  else return a.toString();
};
Z.W = function(a) {
  var b = C(a);
  a = G(a);
  return this.J(b, a);
};
Z.aa = 1;
k = qd.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, this.count);
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return this.count === 1 ? null : this.ob;
};
k.ga = function() {
  return this.count;
};
k.xb = function() {
  return this.first;
};
k.yb = function() {
  return this.xa(null);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return ab(D, this.M);
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return this.first;
};
k.xa = function() {
  return this.count === 1 ? D : this.ob;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.M ? this : new qd(b, this.first, this.ob, this.count, this.R);
};
k.sa = function(a, b) {
  return new qd(this.M, b, this, this.count + 1, null);
};
qd.prototype[Vb] = function() {
  return Zb(this);
};
k = sd.prototype;
k.toString = function() {
  return "()";
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return null;
};
k.ga = function() {
  return 0;
};
k.xb = function() {
  return null;
};
k.yb = function() {
  throw Error("Can't pop empty list");
};
k.ja = function() {
  return Qv;
};
k.ia = function(a, b) {
  return rd(b) || Gc(b) ? B(b) == null : false;
};
k.pa = function() {
  return this;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return null;
};
k.xa = function() {
  return D;
};
k.ha = function() {
  return null;
};
k.ra = function(a, b) {
  return b === this.M ? this : new sd(b);
};
k.sa = function(a, b) {
  return new qd(this.M, b, null, 1, null);
};
var D = new sd(null);
sd.prototype[Vb] = function() {
  return Zb(this);
};
var vj = /* @__PURE__ */ __name(function vj2(a) {
  for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
  else break;
  return vj2.J(0 < c.length ? new A(c.slice(0), 0, null) : null);
}, "vj");
vj.J = function(a) {
  if (a instanceof A && a.O === 0) var b = a.o;
  else a: {
    for (b = []; ; ) if (a != null) b.push(Ea(a)), a = Ha(a);
    else break a;
    b = void 0;
  }
  a = b.length;
  for (var c = D; ; ) if (a > 0) {
    var d = a - 1;
    c = Ba(c, b[a - 1]);
    a = d;
  } else return c;
};
vj.aa = 0;
vj.W = function(a) {
  return this.J(B(a));
};
k = ud.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return this.ob == null ? null : B(this.ob);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return this.first;
};
k.xa = function() {
  return this.ob == null ? D : this.ob;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.M ? this : new ud(b, this.first, this.ob, this.R);
};
k.sa = function(a, b) {
  return new ud(null, b, this, null);
};
ud.prototype[Vb] = function() {
  return Zb(this);
};
k = T.prototype;
k.toString = function() {
  return [":", x(this.Ka)].join("");
};
k.ia = function(a, b) {
  return b instanceof T ? this.Ka === b.Ka : false;
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return Q(a, this);
};
k.j = function(a, b) {
  return xc(a, this, b);
};
k.ja = function() {
  var a = this.Fb;
  return a != null ? a : this.Fb = a = Rb(Mb(this.name), Pb(this.Ga)) + 2654435769 | 0;
};
k.Ub = function() {
  return this.name;
};
k.Vb = function() {
  return this.Ga;
};
k.fa = function(a, b) {
  return nb(b, [":", x(this.Ka)].join(""));
};
var Vg = /* @__PURE__ */ __name(function Vg2(a) {
  switch (arguments.length) {
    case 1:
      return Vg2.i(arguments[0]);
    case 2:
      return Vg2.j(arguments[0], arguments[1]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "Vg");
Vg.i = function(a) {
  if (a instanceof T) return a;
  if (a instanceof Tb) return new T(wd(a), vg.i ? vg.i(a) : vg.call(null, a), a.kb, null);
  if (I.j("/", a)) return new T(null, a, a, null);
  if (typeof a === "string") {
    var b = a.split("/");
    return b.length === 2 ? new T(b[0], b[1], a, null) : new T(null, b[0], a, null);
  }
  return null;
};
Vg.j = function(a, b) {
  a = a instanceof T ? vg.i ? vg.i(a) : vg.call(null, a) : a instanceof Tb ? vg.i ? vg.i(a) : vg.call(null, a) : a;
  b = b instanceof T ? vg.i ? vg.i(b) : vg.call(null, b) : b instanceof Tb ? vg.i ? vg.i(b) : vg.call(null, b) : b;
  return new T(a, b, [r(a) ? [x(a), "/"].join("") : null, x(b)].join(""), null);
};
Vg.aa = 2;
k = xd.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  this.ha(null);
  return this.s == null ? null : G(this.s);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return ab(D, this.M);
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  this.ha(null);
  return this.s == null ? null : C(this.s);
};
k.xa = function() {
  this.ha(null);
  return this.s != null ? Xb(this.s) : D;
};
k.ha = function() {
  yd(this);
  if (this.s == null) return null;
  for (var a = this.s; ; ) if (a instanceof xd) a = yd(a);
  else return this.s = a, B(this.s);
};
k.ra = function(a, b) {
  var c = this;
  return b === this.M ? c : new xd(b, function() {
    return c.ha(null);
  }, null, this.R);
};
k.sa = function(a, b) {
  return S(b, this);
};
xd.prototype[Vb] = function() {
  return Zb(this);
};
zd.prototype.add = function(a) {
  this.ub[this.end] = a;
  return this.end += 1;
};
zd.prototype.ua = function() {
  var a = new Bd(this.ub, 0, this.end);
  this.ub = null;
  return a;
};
zd.prototype.ga = function() {
  return this.end;
};
k = Bd.prototype;
k.ga = function() {
  return this.end - this.Ba;
};
k.na = function(a, b) {
  return this.o[this.Ba + b];
};
k.Ia = function(a, b, c) {
  return b >= 0 && b < this.end - this.Ba ? this.o[this.Ba + b] : c;
};
k.vc = function() {
  if (this.Ba === this.end) throw Error("-drop-first of empty chunk");
  return new Bd(this.o, this.Ba + 1, this.end);
};
k.za = function(a, b) {
  return kc(this.o, b, this.o[this.Ba], this.Ba + 1);
};
k.Aa = function(a, b, c) {
  return kc(this.o, b, c, this.Ba);
};
k = Cd.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return xa(this.ua) > 1 ? new Cd(wb(this.ua), this.gb, null, null) : this.gb == null ? null : hb(this.gb);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.va = function() {
  return vc(this.ua, 0);
};
k.xa = function() {
  return xa(this.ua) > 1 ? new Cd(wb(this.ua), this.gb, null, null) : this.gb == null ? D : this.gb;
};
k.ha = function() {
  return this;
};
k.Rb = function() {
  return this.ua;
};
k.qb = function() {
  return this.gb == null ? D : this.gb;
};
k.ra = function(a, b) {
  return b === this.M ? this : new Cd(this.ua, this.gb, b, this.R);
};
k.sa = function(a, b) {
  return S(b, this);
};
k.lc = function() {
  return this.gb == null ? null : this.gb;
};
Cd.prototype[Vb] = function() {
  return Zb(this);
};
var Ud = /* @__PURE__ */ __name(function Ud2(a) {
  if (a == null) return null;
  var c = G(a);
  return c == null ? B(C(a)) : S(C(a), Ud2.i ? Ud2.i(c) : Ud2.call(null, c));
}, "Ud");
var ze = /* @__PURE__ */ __name(function ze2(a) {
  switch (arguments.length) {
    case 0:
      return ze2.S();
    case 1:
      return ze2.i(arguments[0]);
    case 2:
      return ze2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return ze2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "ze");
ze.S = function() {
  return new xd(null, function() {
    return null;
  }, null, null);
};
ze.i = function(a) {
  return new xd(null, function() {
    return a;
  }, null, null);
};
ze.j = function(a, b) {
  return new xd(null, function() {
    var c = B(a);
    return c ? Kc(c) ? Dd(xb(c), ze.j(yb(c), b)) : S(C(c), ze.j(Xb(c), b)) : b;
  }, null, null);
};
ze.J = function(a, b, c) {
  return (/* @__PURE__ */ __name(function g(e, f) {
    return new xd(null, function() {
      var h = B(e);
      return h ? Kc(h) ? Dd(xb(h), g(yb(h), f)) : S(C(h), g(Xb(h), f)) : r(f) ? g(C(f), G(f)) : null;
    }, null, null);
  }, "g"))(ze.j(a, b), c);
};
ze.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
ze.aa = 2;
k = Zd.prototype;
k.ra = function(a, b) {
  return new Zd(b);
};
k.oa = function() {
  return this.kd;
};
k.wa = function() {
  return false;
};
k.next = function() {
  return Error("No such element");
};
k.remove = function() {
  return Error("Unsupported operation");
};
var $d = {};
var Sv = {};
ae.prototype.wa = function() {
  this.Qb === $d ? (this.Qb = Sv, this.tb = B(this.tb)) : this.Qb === this.tb && (this.tb = G(this.Qb));
  return this.tb != null;
};
ae.prototype.next = function() {
  if (this.wa()) return this.Qb = this.tb, C(this.tb);
  throw Error("No such element");
};
ae.prototype.remove = function() {
  return Error("Unsupported operation");
};
var Tv = /* @__PURE__ */ __name(function Tv2(a) {
  switch (arguments.length) {
    case 0:
      return Tv2.S();
    case 1:
      return Tv2.i(arguments[0]);
    case 2:
      return Tv2.j(arguments[0], arguments[1]);
    case 3:
      return Tv2.u(arguments[0], arguments[1], arguments[2]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return Tv2.J(arguments[0], arguments[1], arguments[2], 3 < c.length ? new A(c.slice(3), 0, null) : null);
  }
}, "Tv");
Tv.S = function() {
  return fd;
};
Tv.i = function(a) {
  return a;
};
Tv.j = function(a, b) {
  return (function() {
    function c(l, n, p) {
      l = b.u ? b.u(l, n, p) : b.call(null, l, n, p);
      return a.i ? a.i(l) : a.call(null, l);
    }
    __name(c, "c");
    function d(l, n) {
      l = b.j ? b.j(l, n) : b.call(null, l, n);
      return a.i ? a.i(l) : a.call(null, l);
    }
    __name(d, "d");
    function e(l) {
      l = b.i ? b.i(l) : b.call(null, l);
      return a.i ? a.i(l) : a.call(null, l);
    }
    __name(e, "e");
    function f() {
      var l = b.S ? b.S() : b.call(null);
      return a.i ? a.i(l) : a.call(null, l);
    }
    __name(f, "f");
    var g = null, h = (function() {
      function l(p, q, u, w) {
        var z = null;
        if (arguments.length > 3) {
          z = 0;
          for (var E = Array(arguments.length - 3); z < E.length; ) E[z] = arguments[z + 3], ++z;
          z = new A(E, 0, null);
        }
        return n.call(this, p, q, u, z);
      }
      __name(l, "l");
      function n(p, q, u, w) {
        p = Rd(b, p, q, u, w);
        return a.i ? a.i(p) : a.call(null, p);
      }
      __name(n, "n");
      l.aa = 3;
      l.W = function(p) {
        var q = C(p);
        p = G(p);
        var u = C(p);
        p = G(p);
        var w = C(p);
        p = Xb(p);
        return n(q, u, w, p);
      };
      l.J = n;
      return l;
    })();
    g = /* @__PURE__ */ __name(function(l, n, p, q) {
      switch (arguments.length) {
        case 0:
          return f.call(this);
        case 1:
          return e.call(this, l);
        case 2:
          return d.call(this, l, n);
        case 3:
          return c.call(this, l, n, p);
        default:
          var u = null;
          if (arguments.length > 3) {
            u = 0;
            for (var w = Array(arguments.length - 3); u < w.length; ) w[u] = arguments[u + 3], ++u;
            u = new A(w, 0, null);
          }
          return h.J(l, n, p, u);
      }
      throw Error("Invalid arity: " + arguments.length);
    }, "g");
    g.aa = 3;
    g.W = h.W;
    g.S = f;
    g.i = e;
    g.j = d;
    g.u = c;
    g.J = h.J;
    return g;
  })();
};
Tv.u = function(a, b, c) {
  return (function() {
    function d(n, p, q) {
      n = c.u ? c.u(n, p, q) : c.call(null, n, p, q);
      n = b.i ? b.i(n) : b.call(null, n);
      return a.i ? a.i(n) : a.call(null, n);
    }
    __name(d, "d");
    function e(n, p) {
      n = c.j ? c.j(n, p) : c.call(null, n, p);
      n = b.i ? b.i(n) : b.call(null, n);
      return a.i ? a.i(n) : a.call(null, n);
    }
    __name(e, "e");
    function f(n) {
      n = c.i ? c.i(n) : c.call(null, n);
      n = b.i ? b.i(n) : b.call(null, n);
      return a.i ? a.i(n) : a.call(null, n);
    }
    __name(f, "f");
    function g() {
      var n = c.S ? c.S() : c.call(null);
      n = b.i ? b.i(n) : b.call(null, n);
      return a.i ? a.i(n) : a.call(null, n);
    }
    __name(g, "g");
    var h = null, l = (function() {
      function n(q, u, w, z) {
        var E = null;
        if (arguments.length > 3) {
          E = 0;
          for (var F = Array(arguments.length - 3); E < F.length; ) F[E] = arguments[E + 3], ++E;
          E = new A(F, 0, null);
        }
        return p.call(this, q, u, w, E);
      }
      __name(n, "n");
      function p(q, u, w, z) {
        q = Rd(c, q, u, w, z);
        q = b.i ? b.i(q) : b.call(null, q);
        return a.i ? a.i(q) : a.call(null, q);
      }
      __name(p, "p");
      n.aa = 3;
      n.W = function(q) {
        var u = C(q);
        q = G(q);
        var w = C(q);
        q = G(q);
        var z = C(q);
        q = Xb(q);
        return p(u, w, z, q);
      };
      n.J = p;
      return n;
    })();
    h = /* @__PURE__ */ __name(function(n, p, q, u) {
      switch (arguments.length) {
        case 0:
          return g.call(this);
        case 1:
          return f.call(this, n);
        case 2:
          return e.call(
            this,
            n,
            p
          );
        case 3:
          return d.call(this, n, p, q);
        default:
          var w = null;
          if (arguments.length > 3) {
            w = 0;
            for (var z = Array(arguments.length - 3); w < z.length; ) z[w] = arguments[w + 3], ++w;
            w = new A(z, 0, null);
          }
          return l.J(n, p, q, w);
      }
      throw Error("Invalid arity: " + arguments.length);
    }, "h");
    h.aa = 3;
    h.W = l.W;
    h.S = g;
    h.i = f;
    h.j = e;
    h.u = d;
    h.J = l.J;
    return h;
  })();
};
Tv.J = function(a, b, c, d) {
  var e = td(S(a, S(b, S(c, d))));
  return (function() {
    function f(h) {
      var l = null;
      if (arguments.length > 0) {
        l = 0;
        for (var n = Array(arguments.length - 0); l < n.length; ) n[l] = arguments[l + 0], ++l;
        l = new A(n, 0, null);
      }
      return g.call(this, l);
    }
    __name(f, "f");
    function g(h) {
      h = Od(C(e), h);
      for (var l = G(e); ; ) if (l) {
        var n = C(l);
        h = n.i ? n.i(h) : n.call(null, h);
        l = G(l);
      } else return h;
    }
    __name(g, "g");
    f.aa = 0;
    f.W = function(h) {
      h = B(h);
      return g(h);
    };
    f.J = g;
    return f;
  })();
};
Tv.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  var d = G(c);
  c = C(d);
  d = G(d);
  return this.J(b, a, c, d);
};
Tv.aa = 3;
pe.prototype.ia = function(a, b) {
  return this === b;
};
pe.prototype.mc = function() {
  return this.state;
};
pe.prototype.oa = function() {
  return this.M;
};
pe.prototype.ja = function() {
  return da(this);
};
var yh = /* @__PURE__ */ __name(function yh2(a) {
  switch (arguments.length) {
    case 2:
      return yh2.j(arguments[0], arguments[1]);
    case 3:
      return yh2.u(arguments[0], arguments[1], arguments[2]);
    case 4:
      return yh2.ca(arguments[0], arguments[1], arguments[2], arguments[3]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return yh2.J(arguments[0], arguments[1], arguments[2], arguments[3], 4 < c.length ? new A(c.slice(4), 0, null) : null);
  }
}, "yh");
yh.j = function(a, b) {
  if (a instanceof pe) {
    var c = a.state;
    b = b.i ? b.i(c) : b.call(null, c);
    a = re(a, b);
  } else a = Ov(a, b);
  return a;
};
yh.u = function(a, b, c) {
  if (a instanceof pe) {
    var d = a.state;
    b = b.j ? b.j(d, c) : b.call(null, d, c);
    a = re(a, b);
  } else a = Ov(a, b, c);
  return a;
};
yh.ca = function(a, b, c, d) {
  if (a instanceof pe) {
    var e = a.state;
    b = b.u ? b.u(e, c, d) : b.call(null, e, c, d);
    a = re(a, b);
  } else a = Ov(a, b, c, d);
  return a;
};
yh.J = function(a, b, c, d, e) {
  return a instanceof pe ? re(a, Rd(b, a.state, c, d, e)) : Ov(a, b, c, d, e);
};
yh.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  var d = G(c);
  c = C(d);
  var e = G(d);
  d = C(e);
  e = G(e);
  return this.J(b, a, c, d, e);
};
yh.aa = 4;
se.prototype.Ec = function(a, b) {
  return this.state = b;
};
se.prototype.mc = function() {
  return this.state;
};
var V = /* @__PURE__ */ __name(function V2(a) {
  switch (arguments.length) {
    case 1:
      return V2.i(arguments[0]);
    case 2:
      return V2.j(arguments[0], arguments[1]);
    case 3:
      return V2.u(arguments[0], arguments[1], arguments[2]);
    case 4:
      return V2.ca(arguments[0], arguments[1], arguments[2], arguments[3]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return V2.J(arguments[0], arguments[1], arguments[2], arguments[3], 4 < c.length ? new A(c.slice(4), 0, null) : null);
  }
}, "V");
V.i = function(a) {
  return function(b) {
    return (function() {
      function c(h, l) {
        l = a.i ? a.i(l) : a.call(null, l);
        return b.j ? b.j(h, l) : b.call(null, h, l);
      }
      __name(c, "c");
      function d(h) {
        return b.i ? b.i(h) : b.call(null, h);
      }
      __name(d, "d");
      function e() {
        return b.S ? b.S() : b.call(null);
      }
      __name(e, "e");
      var f = null, g = (function() {
        function h(n, p, q) {
          var u = null;
          if (arguments.length > 2) {
            u = 0;
            for (var w = Array(arguments.length - 2); u < w.length; ) w[u] = arguments[u + 2], ++u;
            u = new A(w, 0, null);
          }
          return l.call(this, n, p, u);
        }
        __name(h, "h");
        function l(n, p, q) {
          p = Pd(a, p, q);
          return b.j ? b.j(n, p) : b.call(null, n, p);
        }
        __name(l, "l");
        h.aa = 2;
        h.W = function(n) {
          var p = C(n);
          n = G(n);
          var q = C(n);
          n = Xb(n);
          return l(p, q, n);
        };
        h.J = l;
        return h;
      })();
      f = /* @__PURE__ */ __name(function(h, l, n) {
        switch (arguments.length) {
          case 0:
            return e.call(this);
          case 1:
            return d.call(this, h);
          case 2:
            return c.call(this, h, l);
          default:
            var p = null;
            if (arguments.length > 2) {
              p = 0;
              for (var q = Array(arguments.length - 2); p < q.length; ) q[p] = arguments[p + 2], ++p;
              p = new A(q, 0, null);
            }
            return g.J(h, l, p);
        }
        throw Error("Invalid arity: " + arguments.length);
      }, "f");
      f.aa = 2;
      f.W = g.W;
      f.S = e;
      f.i = d;
      f.j = c;
      f.J = g.J;
      return f;
    })();
  };
};
V.j = function(a, b) {
  return new xd(null, function() {
    var c = B(b);
    if (c) {
      if (Kc(c)) {
        for (var d = xb(c), e = H(d), f = Ad(e), g = 0; ; ) if (g < e) Ed(f, (function() {
          var h = vc(d, g);
          return a.i ? a.i(h) : a.call(null, h);
        })()), g += 1;
        else break;
        return Dd(f.ua(), V.j(a, yb(c)));
      }
      return S((function() {
        var h = C(c);
        return a.i ? a.i(h) : a.call(null, h);
      })(), V.j(a, Xb(c)));
    }
    return null;
  }, null, null);
};
V.u = function(a, b, c) {
  return new xd(null, function() {
    var d = B(b), e = B(c);
    if (d && e) {
      var f = C(d);
      var g = C(e);
      f = a.j ? a.j(f, g) : a.call(null, f, g);
      d = S(f, V.u(a, Xb(d), Xb(e)));
    } else d = null;
    return d;
  }, null, null);
};
V.ca = function(a, b, c, d) {
  return new xd(null, function() {
    var e = B(b), f = B(c), g = B(d);
    if (e && f && g) {
      var h = C(e);
      var l = C(f), n = C(g);
      h = a.u ? a.u(h, l, n) : a.call(null, h, l, n);
      e = S(h, V.ca(a, Xb(e), Xb(f), Xb(g)));
    } else e = null;
    return e;
  }, null, null);
};
V.J = function(a, b, c, d, e) {
  return V.j(function(f) {
    return Od(a, f);
  }, (/* @__PURE__ */ __name(function h(g) {
    return new xd(null, function() {
      var l = V.j(B, g);
      return be(fd, l) ? S(V.j(C, l), h(V.j(Xb, l))) : null;
    }, null, null);
  }, "h"))(R.J(e, d, M([c, b]))));
};
V.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  var d = G(c);
  c = C(d);
  var e = G(d);
  d = C(e);
  e = G(e);
  return this.J(b, a, c, d, e);
};
V.aa = 4;
k = we.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, this.count);
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return this.next == null ? this.count > 1 ? this.next = new we(null, this.count - 1, this.ba, null) : -1 === this.count ? this : null : this.next;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  if (this.count === -1) for (var c = b.j ? b.j(this.ba, this.ba) : b.call(null, this.ba, this.ba); ; ) {
    if (dc(c)) return Ya(c);
    c = b.j ? b.j(c, this.ba) : b.call(null, c, this.ba);
  }
  else for (a = 1, c = this.ba; ; ) if (a < this.count) {
    c = b.j ? b.j(c, this.ba) : b.call(null, c, this.ba);
    if (dc(c)) return Ya(c);
    a += 1;
  } else return c;
};
k.Aa = function(a, b, c) {
  if (this.count === -1) for (c = b.j ? b.j(c, this.ba) : b.call(null, c, this.ba); ; ) {
    if (dc(c)) return Ya(c);
    c = b.j ? b.j(c, this.ba) : b.call(null, c, this.ba);
  }
  else for (a = 0; ; ) if (a < this.count) {
    c = b.j ? b.j(c, this.ba) : b.call(null, c, this.ba);
    if (dc(c)) return Ya(c);
    a += 1;
  } else return c;
};
k.va = function() {
  return this.ba;
};
k.xa = function() {
  return this.next == null ? this.count > 1 ? this.next = new we(null, this.count - 1, this.ba, null) : -1 === this.count ? this : D : this.next;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.M ? this : new we(b, this.count, this.ba, this.next);
};
k.sa = function(a, b) {
  return S(b, this);
};
k.mb = function(a, b) {
  if (this.count === -1) return this;
  a = this.count - b;
  return a > 0 ? new we(null, a, this.ba, null) : null;
};
var ti = /* @__PURE__ */ __name(function ti2(a) {
  switch (arguments.length) {
    case 0:
      return ti2.S();
    case 1:
      return ti2.i(arguments[0]);
    case 2:
      return ti2.j(arguments[0], arguments[1]);
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return ti2.J(arguments[0], arguments[1], 2 < c.length ? new A(c.slice(2), 0, null) : null);
  }
}, "ti");
ti.S = function() {
  return D;
};
ti.i = function(a) {
  return new xd(null, function() {
    return a;
  }, null, null);
};
ti.j = function(a, b) {
  return new xd(null, function() {
    var c = B(a), d = B(b);
    return c && d ? S(C(c), S(C(d), ti.j(Xb(c), Xb(d)))) : null;
  }, null, null);
};
ti.J = function(a, b, c) {
  return new xd(null, function() {
    var d = V.j(B, R.J(c, b, M([a])));
    return be(fd, d) ? ze.j(V.j(C, d), Od(ti, V.j(Xb, d))) : null;
  }, null, null);
};
ti.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  c = G(c);
  return this.J(b, a, c);
};
ti.aa = 2;
var Gf = /* @__PURE__ */ __name(function Gf2(a) {
  switch (arguments.length) {
    case 0:
      return Gf2.S();
    case 1:
      return Gf2.i(arguments[0]);
    case 2:
      return Gf2.j(arguments[0], arguments[1]);
    case 3:
      return Gf2.u(arguments[0], arguments[1], arguments[2]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "Gf");
Gf.S = function() {
  return Ee;
};
Gf.i = function(a) {
  return a;
};
Gf.j = function(a, b) {
  return a != null ? a != null && (a.$ & 4 || y === a.Nc) ? ab(Gd(ta(rb, qb(a), b)), Cc(a)) : ta(Ba, a, b) : ta(R, a, b);
};
Gf.u = function(a, b, c) {
  if (a != null && (a.$ & 4 || y === a.Nc)) {
    var d = Cc(a);
    return gd(b, (function() {
      function e(g) {
        return ab(sb(g), d);
      }
      __name(e, "e");
      var f = null;
      f = /* @__PURE__ */ __name(function(g, h) {
        switch (arguments.length) {
          case 1:
            return e.call(this, g);
          case 2:
            return rb(g, h);
        }
        throw Error("Invalid arity: " + arguments.length);
      }, "f");
      f.i = e;
      f.j = function(g, h) {
        return rb(g, h);
      };
      return f;
    })(), qb(a), c);
  }
  return gd(b, R, a, c);
};
Gf.aa = 3;
var Ik = /* @__PURE__ */ __name(function Ik2(a, b, c) {
  var e = B(b);
  b = C(e);
  var f = G(e);
  if (f) {
    e = Je.u;
    var g = Q(a, b);
    c = Ik2.u ? Ik2.u(g, f, c) : Ik2.call(null, g, f, c);
    a = e.call(Je, a, b, c);
  } else a = Je.u(a, b, c);
  return a;
}, "Ik");
var Ao = /* @__PURE__ */ __name(function Ao2(a) {
  switch (arguments.length) {
    case 3:
      return Ao2.u(arguments[0], arguments[1], arguments[2]);
    case 4:
      return Ao2.ca(arguments[0], arguments[1], arguments[2], arguments[3]);
    case 5:
      return Ao2.ea(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4]);
    case 6:
      return Ao2.Fa(
        arguments[0],
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5]
      );
    default:
      for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
      else break;
      return Ao2.J(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], 6 < c.length ? new A(c.slice(6), 0, null) : null);
  }
}, "Ao");
Ao.u = function(a, b, c) {
  var d = B(b);
  b = C(d);
  if (d = G(d)) a = Je.u(a, b, Ao.u(Q(a, b), d, c));
  else {
    d = Je.u;
    var e = Q(a, b);
    c = c.i ? c.i(e) : c.call(null, e);
    a = d.call(Je, a, b, c);
  }
  return a;
};
Ao.ca = function(a, b, c, d) {
  var e = B(b);
  b = C(e);
  if (e = G(e)) a = Je.u(a, b, Ao.ca(Q(a, b), e, c, d));
  else {
    e = Je.u;
    var f = Q(a, b);
    c = c.j ? c.j(f, d) : c.call(null, f, d);
    a = e.call(Je, a, b, c);
  }
  return a;
};
Ao.ea = function(a, b, c, d, e) {
  var f = B(b);
  b = C(f);
  if (f = G(f)) a = Je.u(a, b, Ao.ea(Q(a, b), f, c, d, e));
  else {
    f = Je.u;
    var g = Q(a, b);
    c = c.u ? c.u(g, d, e) : c.call(null, g, d, e);
    a = f.call(Je, a, b, c);
  }
  return a;
};
Ao.Fa = function(a, b, c, d, e, f) {
  var g = B(b);
  b = C(g);
  if (g = G(g)) a = Je.u(a, b, Ao.Fa(Q(a, b), g, c, d, e, f));
  else {
    g = Je.u;
    var h = Q(a, b);
    c = c.ca ? c.ca(h, d, e, f) : c.call(null, h, d, e, f);
    a = g.call(Je, a, b, c);
  }
  return a;
};
Ao.J = function(a, b, c, d, e, f, g) {
  var h = B(b);
  b = C(h);
  return (h = G(h)) ? Je.u(a, b, Sd(Ao, Q(a, b), h, c, d, M([e, f, g]))) : Je.u(a, b, Sd(c, Q(a, b), d, e, f, M([g])));
};
Ao.W = function(a) {
  var b = C(a), c = G(a);
  a = C(c);
  var d = G(c);
  c = C(d);
  var e = G(d);
  d = C(e);
  var f = G(e);
  e = C(f);
  var g = G(f);
  f = C(g);
  g = G(g);
  return this.J(b, a, c, d, e, f, g);
};
Ao.aa = 6;
var Uv = /* @__PURE__ */ __name(function Uv2(a, b, c, d) {
  var f = Oe(c), g = a.I - 1 >>> b & 31;
  5 === b ? f.o[g] = d : (c = c.o[g], c != null ? (b -= 5, a = Uv2.ca ? Uv2.ca(a, b, c, d) : Uv2.call(null, a, b, c, d)) : a = Qe(null, b - 5, d), f.o[g] = a);
  return f;
}, "Uv");
var Vv = /* @__PURE__ */ __name(function Vv2(a, b, c, d, e) {
  var g = Oe(c);
  if (b === 0) g.o[d & 31] = e;
  else {
    var h = d >>> b & 31;
    b -= 5;
    c = c.o[h];
    a = Vv2.ea ? Vv2.ea(a, b, c, d, e) : Vv2.call(null, a, b, c, d, e);
    g.o[h] = a;
  }
  return g;
}, "Vv");
var Wv = /* @__PURE__ */ __name(function Wv2(a, b, c) {
  var e = a.I - 2 >>> b & 31;
  if (b > 5) {
    b -= 5;
    var f = c.o[e];
    a = Wv2.u ? Wv2.u(a, b, f) : Wv2.call(null, a, b, f);
    if (a == null && e === 0) return null;
    c = Oe(c);
    c.o[e] = a;
    return c;
  }
  if (e === 0) return null;
  c = Oe(c);
  c.o[e] = null;
  return c;
}, "Wv");
Ue.prototype.wa = function() {
  return this.O < this.end;
};
Ue.prototype.next = function() {
  this.O - this.sc === 32 && (this.o = Se(this.ya, this.O), this.sc += 32);
  var a = this.o[this.O & 31];
  this.O += 1;
  return a;
};
k = W.prototype;
k.Ib = function(a, b) {
  return 0 <= b && b < this.I ? new zf(b, Se(this, b)[b & 31]) : null;
};
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  return typeof b === "number" ? this.Ia(null, b, c) : c;
};
k.Tb = function(a, b, c) {
  a = 0;
  for (var d = c; ; ) if (a < this.I) {
    var e = Se(this, a);
    c = e.length;
    a: {
      for (var f = 0; ; ) if (f < c) {
        var g = f + a, h = e[f];
        d = b.u ? b.u(d, g, h) : b.call(null, d, g, h);
        if (dc(d)) {
          e = d;
          break a;
        }
        f += 1;
      } else {
        e = d;
        break a;
      }
      e = void 0;
    }
    if (dc(e)) return Ya(e);
    a += c;
    d = e;
  } else return d;
};
k.uc = y;
k.na = function(a, b) {
  return Te(this, b)[b & 31];
};
k.Ia = function(a, b, c) {
  return 0 <= b && b < this.I ? Se(this, b)[b & 31] : c;
};
k.zb = function(a, b, c) {
  if (0 <= b && b < this.I) return Pe(this) <= b ? (a = sa(this.Ha), a[b & 31] = c, new W(this.M, this.I, this.shift, this.root, a, null)) : new W(this.M, this.I, this.shift, Vv(this, this.shift, this.root, b, c), this.Ha, null);
  if (b === this.I) return this.sa(null, c);
  throw Error(["Index ", x(b), " out of bounds  [0,", x(this.I), "]"].join(""));
};
k.Na = function() {
  return Ve(this, 0, this.I);
};
k.oa = function() {
  return this.M;
};
k.ga = function() {
  return this.I;
};
k.xb = function() {
  return this.I > 0 ? this.na(null, this.I - 1) : null;
};
k.yb = function() {
  if (this.I === 0) throw Error("Can't pop empty vector");
  if (1 === this.I) return ab(Ee, this.M);
  if (1 < this.I - Pe(this)) return new W(this.M, this.I - 1, this.shift, this.root, this.Ha.slice(0, -1), null);
  var a = Se(this, this.I - 2), b = Wv(this, this.shift, this.root);
  b = b == null ? X : b;
  var c = this.I - 1;
  return 5 < this.shift && b.o[1] == null ? new W(this.M, c, this.shift - 5, b.o[0], a, null) : new W(this.M, c, this.shift, b, a, null);
};
k.Xb = function() {
  return this.I > 0 ? new rc(this, this.I - 1, null) : null;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  if (b instanceof W) if (this.I === H(b)) for (a = this.Na(null), b = b.Na(null); ; ) {
    if (a.wa()) {
      var c = a.next(), d = b.next();
      if (I.j(c, d)) continue;
      else return false;
    } else return true;
    break;
  }
  else return false;
  else return pd(this, b);
};
k.Hb = function() {
  return new nf(this.I, this.shift, lf.i ? lf.i(this.root) : lf.call(null, this.root), mf.i ? mf.i(this.Ha) : mf.call(null, this.Ha));
};
k.pa = function() {
  return ab(Ee, this.M);
};
k.za = function(a, b) {
  return Xe(this, b, 0, this.I);
};
k.Aa = function(a, b, c) {
  a = 0;
  for (var d = c; ; ) if (a < this.I) {
    var e = Se(this, a);
    c = e.length;
    a: {
      for (var f = 0; ; ) if (f < c) {
        var g = e[f];
        d = b.j ? b.j(d, g) : b.call(null, d, g);
        if (dc(d)) {
          e = d;
          break a;
        }
        f += 1;
      } else {
        e = d;
        break a;
      }
      e = void 0;
    }
    if (dc(e)) return Ya(e);
    a += c;
    d = e;
  } else return d;
};
k.lb = function(a, b, c) {
  if (typeof b === "number") return this.zb(null, b, c);
  throw Error("Vector's key for assoc must be a number.");
};
k.wb = function(a, b) {
  return Oc(b) ? 0 <= b && b < this.I : false;
};
k.ha = function() {
  if (this.I === 0) return null;
  if (this.I <= 32) return new A(this.Ha, 0, null);
  a: {
    var a = this.root;
    for (var b = this.shift; ; ) if (b > 0) b -= 5, a = a.o[0];
    else {
      a = a.o;
      break a;
    }
    a = void 0;
  }
  return df ? df(this, a, 0, 0) : ff.call(null, this, a, 0, 0);
};
k.ra = function(a, b) {
  return b === this.M ? this : new W(b, this.I, this.shift, this.root, this.Ha, this.R);
};
k.sa = function(a, b) {
  if (this.I - Pe(this) < 32) {
    a = this.Ha.length;
    for (var c = Array(a + 1), d = 0; ; ) if (d < a) c[d] = this.Ha[d], d += 1;
    else break;
    c[a] = b;
    return new W(this.M, this.I + 1, this.shift, this.root, c, null);
  }
  a = (c = this.I >>> 5 > 1 << this.shift) ? this.shift + 5 : this.shift;
  c ? (c = Ne(null), c.o[0] = this.root, d = Qe(null, this.shift, new Me(null, this.Ha)), c.o[1] = d) : c = Uv(this, this.shift, this.root, new Me(null, this.Ha));
  return new W(this.M, this.I + 1, a, c, [b], null);
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  if (typeof a === "number") return this.na(null, a);
  throw Error("Key must be integer");
};
k.mb = function(a, b) {
  if (b < this.I) {
    a = b % 32;
    var c = Se(this, b);
    b -= a;
    return df ? df(this, c, b, a) : ff.call(null, this, c, b, a);
  }
  return null;
};
var X = new Me(null, [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null]);
var Ee = new W(null, 0, 5, X, [], Qv);
W.prototype[Vb] = function() {
  return Zb(this);
};
var Es = /* @__PURE__ */ __name(function Es2(a) {
  for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
  else break;
  return Es2.J(0 < c.length ? new A(c.slice(0), 0, null) : null);
}, "Es");
Es.J = function(a) {
  return a instanceof A && a.O === 0 ? Ye(a.o, pa(oa(a.o))) : bf(a);
};
Es.aa = 0;
Es.W = function(a) {
  return this.J(B(a));
};
k = cf.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  if (this.Ba + 1 < this.node.length) {
    var a = this.Ca;
    var b = this.node, c = this.O, d = this.Ba + 1;
    a = df ? df(a, b, c, d) : ff.call(null, a, b, c, d);
    return a == null ? null : a;
  }
  return this.lc();
};
k.ga = function() {
  return xa(this.Ca) - (this.O + this.Ba);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Xe(this.Ca, b, this.O + this.Ba, H(this.Ca));
};
k.Aa = function(a, b, c) {
  return We(this.Ca, b, c, this.O + this.Ba, H(this.Ca));
};
k.va = function() {
  return this.node[this.Ba];
};
k.xa = function() {
  if (this.Ba + 1 < this.node.length) {
    var a = this.Ca;
    var b = this.node, c = this.O, d = this.Ba + 1;
    a = df ? df(a, b, c, d) : ff.call(null, a, b, c, d);
    return a == null ? D : a;
  }
  return this.qb(null);
};
k.ha = function() {
  return this;
};
k.Rb = function() {
  var a = this.node;
  return new Bd(a, this.Ba, a.length);
};
k.qb = function() {
  var a = this.O + this.node.length;
  if (a < xa(this.Ca)) {
    var b = this.Ca, c = Se(this.Ca, a);
    return df ? df(b, c, a, 0) : ff.call(null, b, c, a, 0);
  }
  return D;
};
k.ra = function(a, b) {
  return b === this.M ? this : ef ? ef(this.Ca, this.node, this.O, this.Ba, b) : ff.call(null, this.Ca, this.node, this.O, this.Ba, b);
};
k.sa = function(a, b) {
  return S(b, this);
};
k.mb = function(a, b) {
  a = this.Ba + b;
  if (a < this.node.length) return df ? df(this.Ca, this.node, this.O, a) : ff.call(null, this.Ca, this.node, this.O, a);
  var c = this.O + a;
  if (c < xa(this.Ca)) {
    a = c % 32;
    b = this.Ca;
    var d = Se(this.Ca, c);
    c -= a;
    return df ? df(b, d, c, a) : ff.call(null, b, d, c, a);
  }
  return null;
};
k.lc = function() {
  var a = this.O + this.node.length;
  if (a < xa(this.Ca)) {
    var b = this.Ca, c = Se(this.Ca, a);
    return df ? df(b, c, a, 0) : ff.call(null, b, c, a, 0);
  }
  return null;
};
cf.prototype[Vb] = function() {
  return Zb(this);
};
k = gf.prototype;
k.Ib = function(a, b) {
  if (b < 0) return null;
  a = this.start + b;
  return a < this.end ? new zf(b, zc(this.ya, a)) : null;
};
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  return typeof b === "number" ? this.Ia(null, b, c) : c;
};
k.Tb = function(a, b, c) {
  a = this.start;
  for (var d = 0; ; ) if (a < this.end) {
    var e = d, f = vc(this.ya, a);
    c = b.u ? b.u(c, e, f) : b.call(null, c, e, f);
    if (dc(c)) return Ya(c);
    d += 1;
    a += 1;
  } else return c;
};
k.na = function(a, b) {
  return b < 0 || this.end <= this.start + b ? Re(b, this.end - this.start) : vc(this.ya, this.start + b);
};
k.Ia = function(a, b, c) {
  return b < 0 || this.end <= this.start + b ? c : vc(this.ya, this.start + b, c);
};
k.zb = function(a, b, c) {
  a = this.start + b;
  if (b < 0 || this.end + 1 <= a) throw Error(["Index ", x(b), " out of bounds [0,", x(this.ga(null)), "]"].join(""));
  b = this.M;
  c = Je.u(this.ya, a, c);
  var d = this.start, e = this.end;
  a += 1;
  a = e > a ? e : a;
  return hf.ea ? hf.ea(b, c, d, a, null) : hf.call(null, b, c, d, a, null);
};
k.Na = function() {
  return this.ya != null && y === this.ya.uc ? Ve(this.ya, this.start, this.end) : new ae(this);
};
k.oa = function() {
  return this.M;
};
k.ga = function() {
  return this.end - this.start;
};
k.xb = function() {
  return this.start === this.end ? null : vc(this.ya, this.end - 1);
};
k.yb = function() {
  if (this.start === this.end) throw Error("Can't pop empty vector");
  var a = this.M, b = this.ya, c = this.start, d = this.end - 1;
  return hf.ea ? hf.ea(a, b, c, d, null) : hf.call(null, a, b, c, d, null);
};
k.Xb = function() {
  return this.start !== this.end ? new rc(this, this.end - this.start - 1, null) : null;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return ab(Ee, this.M);
};
k.za = function(a, b) {
  return this.ya != null && y === this.ya.uc ? Xe(this.ya, b, this.start, this.end) : fc(this, b);
};
k.Aa = function(a, b, c) {
  return this.ya != null && y === this.ya.uc ? We(this.ya, b, c, this.start, this.end) : hc(this, b, c);
};
k.lb = function(a, b, c) {
  if (typeof b === "number") return this.zb(null, b, c);
  throw Error("Subvec's key for assoc must be a number.");
};
k.wb = function(a, b) {
  return Oc(b) ? 0 <= b && b < this.end - this.start : false;
};
k.ha = function() {
  var a = this;
  return (/* @__PURE__ */ __name(function d(c) {
    return c === a.end ? null : S(vc(a.ya, c), new xd(null, function() {
      return d(c + 1);
    }, null, null));
  }, "d"))(a.start);
};
k.ra = function(a, b) {
  return b === this.M ? this : hf.ea ? hf.ea(b, this.ya, this.start, this.end, this.R) : hf.call(null, b, this.ya, this.start, this.end, this.R);
};
k.sa = function(a, b) {
  a = this.M;
  b = Xa(this.ya, this.end, b);
  var c = this.start, d = this.end + 1;
  return hf.ea ? hf.ea(a, b, c, d, null) : hf.call(null, a, b, c, d, null);
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.na(null, a);
};
k.j = function(a, b) {
  return this.Ia(null, a, b);
};
gf.prototype[Vb] = function() {
  return Zb(this);
};
var Xv = /* @__PURE__ */ __name(function Xv2(a, b, c, d) {
  c = kf(a.root.la, c);
  var f = a.I - 1 >>> b & 31;
  if (b === 5) a = d;
  else {
    var g = c.o[f];
    g != null ? (b -= 5, a = Xv2.ca ? Xv2.ca(a, b, g, d) : Xv2.call(null, a, b, g, d)) : a = Qe(a.root.la, b - 5, d);
  }
  c.o[f] = a;
  return c;
}, "Xv");
k = nf.prototype;
k.Lb = function(a, b) {
  if (this.root.la) {
    if (this.I - Pe(this) < 32) this.Ha[this.I & 31] = b;
    else {
      a = new Me(this.root.la, this.Ha);
      var c = [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
      c[0] = b;
      this.Ha = c;
      this.I >>> 5 > 1 << this.shift ? (b = [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null], c = this.shift + 5, b[0] = this.root, b[1] = Qe(this.root.la, this.shift, a), this.root = new Me(this.root.la, b), this.shift = c) : this.root = Xv(this, this.shift, this.root, a);
    }
    this.I += 1;
    return this;
  }
  throw Error("conj! after persistent!");
};
k.Yb = function() {
  if (this.root.la) {
    this.root.la = null;
    var a = this.I - Pe(this), b = Array(a);
    Lc(this.Ha, 0, b, 0, a);
    return new W(null, this.I, this.shift, this.root, b, null);
  }
  throw Error("persistent! called twice");
};
k.Kb = function(a, b, c) {
  if (typeof b === "number") return of(this, b, c);
  throw Error("TransientVector's key for assoc! must be a number.");
};
k.ga = function() {
  if (this.root.la) return this.I;
  throw Error("count after persistent!");
};
k.na = function(a, b) {
  if (this.root.la) return Te(this, b)[b & 31];
  throw Error("nth after persistent!");
};
k.Ia = function(a, b, c) {
  return 0 <= b && b < this.I ? this.na(null, b) : c;
};
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  if (this.root.la) return typeof b === "number" ? this.Ia(null, b, c) : c;
  throw Error("lookup after persistent!");
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.Ja(null, a);
};
k.j = function(a, b) {
  return this.ka(null, a, b);
};
pf.prototype.wa = function() {
  var a = this.Nb != null && B(this.Nb);
  return a ? a : (a = this.fc != null) ? this.fc.wa() : a;
};
pf.prototype.next = function() {
  if (this.Nb != null) {
    var a = C(this.Nb);
    this.Nb = G(this.Nb);
    return a;
  }
  if (this.fc != null && this.fc.wa()) return this.fc.next();
  throw Error("No such element");
};
pf.prototype.remove = function() {
  return Error("Unsupported operation");
};
k = qf.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  var a = G(this.La);
  return a ? new qf(this.M, a, this.Oa, null) : this.Oa != null ? new qf(this.M, this.Oa, null, null) : null;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return ab(D, this.M);
};
k.va = function() {
  return C(this.La);
};
k.xa = function() {
  var a = G(this.La);
  return a ? new qf(this.M, a, this.Oa, null) : this.Oa == null ? this.pa(null) : new qf(this.M, this.Oa, null, null);
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.M ? this : new qf(b, this.La, this.Oa, this.R);
};
k.sa = function(a, b) {
  return S(b, this);
};
qf.prototype[Vb] = function() {
  return Zb(this);
};
k = rf.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, this.count.i ? this.count.i(this) : this.count.call(null, this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.Na = function() {
  return new pf(this.La, Eb(this.Oa));
};
k.oa = function() {
  return this.M;
};
k.ga = function() {
  return this.count;
};
k.xb = function() {
  return C(this.La);
};
k.yb = function() {
  if (r(this.La)) {
    var a = G(this.La);
    return a ? new rf(this.M, this.count - 1, a, this.Oa, null) : new rf(this.M, this.count - 1, B(this.Oa), Ee, null);
  }
  return this;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return ab(Yv, this.M);
};
k.va = function() {
  return C(this.La);
};
k.xa = function() {
  return Xb(B(this));
};
k.ha = function() {
  var a = B(this.Oa), b = this.La;
  return r(r(b) ? b : a) ? new qf(null, this.La, B(a), null) : null;
};
k.ra = function(a, b) {
  return b === this.M ? this : new rf(b, this.count, this.La, this.Oa, this.R);
};
k.sa = function(a, b) {
  r(this.La) ? (a = this.Oa, b = new rf(this.M, this.count + 1, this.La, R.j(r(a) ? a : Ee, b), null)) : b = new rf(this.M, this.count + 1, R.j(this.La, b), Ee, null);
  return b;
};
var Yv = new rf(null, 0, null, Ee, Qv);
rf.prototype[Vb] = function() {
  return Zb(this);
};
sf.prototype.ia = function() {
  return false;
};
var tf = new sf();
vf.prototype.next = function() {
  if (this.s != null) {
    var a = C(this.s), b = N(a, 0, null);
    a = N(a, 1, null);
    this.s = G(this.s);
    return { value: [b, a], done: false };
  }
  return { value: null, done: true };
};
xf.prototype.next = function() {
  if (this.s != null) {
    var a = C(this.s);
    this.s = G(this.s);
    return { value: [a, a], done: false };
  }
  return { value: null, done: true };
};
k = zf.prototype;
k.Ib = function(a, b) {
  switch (b) {
    case 0:
      return new zf(0, this.key);
    case 1:
      return new zf(1, this.ba);
    default:
      return null;
  }
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.Ja = function(a, b) {
  return this.Ia(null, b, null);
};
k.ka = function(a, b, c) {
  return this.Ia(null, b, c);
};
k.na = function(a, b) {
  switch (b) {
    case 0:
      return this.key;
    case 1:
      return this.ba;
    default:
      throw Error("Index out of bounds");
  }
};
k.Ia = function(a, b, c) {
  switch (b) {
    case 0:
      return this.key;
    case 1:
      return this.ba;
    default:
      return c;
  }
};
k.zb = function(a, b, c) {
  return new W(null, 2, 5, X, [this.key, this.ba], null).zb(null, b, c);
};
k.oa = function() {
  return null;
};
k.ga = function() {
  return 2;
};
k.Uc = function() {
  return this.key;
};
k.Vc = function() {
  return this.ba;
};
k.xb = function() {
  return this.ba;
};
k.yb = function() {
  return new W(null, 1, 5, X, [this.key], null);
};
k.Xb = function() {
  return new A([this.ba, this.key], 0, null);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return null;
};
k.za = function(a, b) {
  return fc(this, b);
};
k.Aa = function(a, b, c) {
  return hc(this, b, c);
};
k.lb = function(a, b, c) {
  return Je.u(new W(null, 2, 5, X, [this.key, this.ba], null), b, c);
};
k.wb = function(a, b) {
  switch (b) {
    case 0:
      return true;
    case 1:
      return true;
    default:
      return false;
  }
};
k.ha = function() {
  return new A([this.key, this.ba], 0, null);
};
k.ra = function(a, b) {
  return Bc(new W(null, 2, 5, X, [this.key, this.ba], null), b);
};
k.sa = function(a, b) {
  return new W(null, 3, 5, X, [this.key, this.ba, b], null);
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.na(null, a);
};
k.j = function(a, b) {
  return this.Ia(null, a, b);
};
k = Af.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.jb;
};
k.ta = function() {
  return this.O < this.o.length - 2 ? new Af(this.o, this.O + 2, null) : null;
};
k.ga = function() {
  return (this.o.length - this.O) / 2;
};
k.ja = function() {
  return ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return new zf(this.o[this.O], this.o[this.O + 1]);
};
k.xa = function() {
  return this.O < this.o.length - 2 ? new Af(this.o, this.O + 2, null) : D;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.jb ? this : new Af(this.o, this.O, b);
};
k.sa = function(a, b) {
  return S(b, this);
};
k.mb = function(a, b) {
  return b < this.ga(null) ? new Af(this.o, this.O + 2 * b, null) : null;
};
Af.prototype[Vb] = function() {
  return Zb(this);
};
Bf.prototype.wa = function() {
  return this.O < this.I;
};
Bf.prototype.next = function() {
  var a = new zf(this.o[this.O], this.o[this.O + 1]);
  this.O += 2;
  return a;
};
k = Y.prototype;
k.Ib = function(a, b) {
  a = yf(this.o, b);
  return a === -1 ? null : new zf(this.o[a], this.o[a + 1]);
};
k.toString = function() {
  return Hb(this);
};
k.keys = function() {
  return Zb(mg.i ? mg.i(this) : mg.call(null, this));
};
k.entries = function() {
  return wf(B(this));
};
k.values = function() {
  return Zb(og.i ? og.i(this) : og.call(null, this));
};
k.has = function(a) {
  return Qc(this, a);
};
k.get = function(a, b) {
  return this.ka(null, a, b);
};
k.forEach = function(a) {
  for (var b = B(this), c = null, d = 0, e = 0; ; ) if (e < d) {
    var f = c.na(null, e), g = N(f, 0, null);
    f = N(f, 1, null);
    a.j ? a.j(f, g) : a.call(null, f, g);
    e += 1;
  } else if (b = B(b)) Kc(b) ? (c = xb(b), b = yb(b), g = c, d = H(c), c = g) : (c = C(b), g = N(c, 0, null), f = N(c, 1, null), a.j ? a.j(f, g) : a.call(null, f, g), b = G(b), c = null, d = 0), e = 0;
  else return null;
};
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  a = yf(this.o, b);
  return a === -1 ? c : this.o[a + 1];
};
k.Tb = function(a, b, c) {
  a = this.o.length;
  for (var d = 0; ; ) if (d < a) {
    var e = this.o[d], f = this.o[d + 1];
    c = b.u ? b.u(c, e, f) : b.call(null, c, e, f);
    if (dc(c)) return Ya(c);
    d += 2;
  } else return c;
};
k.Na = function() {
  return new Bf(this.o, this.I * 2);
};
k.oa = function() {
  return this.M;
};
k.ga = function() {
  return this.I;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = bc(this);
};
k.ia = function(a, b) {
  if (Hc(b) && !Ic(b)) if (a = this.o.length, this.I === b.ga(null)) for (var c = 0; ; ) {
    if (c < a) {
      var d = b.ka(null, this.o[c], Pc);
      if (d !== Pc) if (I.j(this.o[c + 1], d)) {
        c += 2;
        continue;
      } else return false;
      else return false;
    } else return true;
    break;
  }
  else return false;
  else return false;
};
k.Hb = function() {
  return new Hf(this.o.length, sa(this.o));
};
k.pa = function() {
  return ab(Wd, this.M);
};
k.za = function(a, b) {
  return ad(this, b);
};
k.Aa = function(a, b, c) {
  return bd(this, b, c);
};
k.wc = function(a, b) {
  if (yf(this.o, b) >= 0) {
    a = this.o.length;
    var c = a - 2;
    if (c === 0) return this.pa(null);
    c = Array(c);
    for (var d = 0, e = 0; ; ) {
      if (d >= a) return new Y(this.M, this.I - 1, c, null);
      I.j(b, this.o[d]) ? d += 2 : (c[e] = this.o[d], c[e + 1] = this.o[d + 1], e += 2, d += 2);
    }
  } else return this;
};
k.lb = function(a, b, c) {
  a = yf(this.o, b);
  if (a === -1) {
    if (this.I < yj) {
      a = this.o;
      for (var d = a.length, e = Array(d + 2), f = 0; ; ) if (f < d) e[f] = a[f], f += 1;
      else break;
      e[d] = b;
      e[d + 1] = c;
      return new Y(this.M, this.I + 1, e, null);
    }
    return ab(La(Gf.j(If, this), b, c), this.M);
  }
  if (c === this.o[a + 1]) return this;
  b = sa(this.o);
  b[a + 1] = c;
  return new Y(this.M, this.I, b, null);
};
k.wb = function(a, b) {
  return yf(this.o, b) !== -1;
};
k.ha = function() {
  var a = this.o;
  return 0 <= a.length - 2 ? new Af(a, 0, null) : null;
};
k.ra = function(a, b) {
  return b === this.M ? this : new Y(b, this.I, this.o, this.R);
};
k.sa = function(a, b) {
  if (Jc(b)) return this.lb(null, vc(b, 0), vc(b, 1));
  a = this;
  for (b = B(b); ; ) {
    if (b == null) return a;
    var c = C(b);
    if (Jc(c)) a = La(a, vc(c, 0), vc(c, 1)), b = G(b);
    else throw Error("conj on a map takes map entries or seqables of map entries");
  }
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.Ja(null, a);
};
k.j = function(a, b) {
  return this.ka(null, a, b);
};
k.mb = function(a, b) {
  a = this.ha(null);
  return a == null ? null : Fb(a, b);
};
var Wd = new Y(null, 0, [], Rv);
var yj = 8;
Y.prototype[Vb] = function() {
  return Zb(this);
};
k = Hf.prototype;
k.ga = function() {
  if (this.Mb) return jd(this.Cb, 2);
  throw Error("count after persistent!");
};
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  if (this.Mb) return a = yf(this.o, b), a === -1 ? c : this.o[a + 1];
  throw Error("lookup after persistent!");
};
k.Lb = function(a, b) {
  if (this.Mb) {
    if (Ze(b)) return this.Kb(null, $e.i ? $e.i(b) : $e.call(null, b), af.i ? af.i(b) : af.call(null, b));
    if (Jc(b)) return this.Kb(null, b.i ? b.i(0) : b.call(null, 0), b.i ? b.i(1) : b.call(null, 1));
    a = B(b);
    for (b = this; ; ) {
      var c = C(a);
      if (r(c)) a = G(a), b = tb(b, $e.i ? $e.i(c) : $e.call(null, c), af.i ? af.i(c) : af.call(null, c));
      else return b;
    }
  } else throw Error("conj! after persistent!");
};
k.Yb = function() {
  if (this.Mb) return this.Mb = false, new Y(null, jd(this.Cb, 2), this.o, null);
  throw Error("persistent! called twice");
};
k.Kb = function(a, b, c) {
  if (this.Mb) {
    a = yf(this.o, b);
    if (a === -1) return this.Cb + 2 <= 2 * yj ? (this.Cb += 2, this.o.push(b), this.o.push(c), this) : Hd(Jf.j ? Jf.j(this.Cb, this.o) : Jf.call(null, this.Cb, this.o), b, c);
    c !== this.o[a + 1] && (this.o[a + 1] = c);
    return this;
  }
  throw Error("assoc! after persistent!");
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.ka(null, a, null);
};
k.j = function(a, b) {
  return this.ka(null, a, b);
};
Pf.prototype.advance = function() {
  for (var a = this.o.length; ; ) if (this.O < a) {
    var b = this.o[this.O], c = this.o[this.O + 1];
    b != null ? b = this.ec = new zf(b, c) : c != null ? (b = Eb(c), b = b.wa() ? this.hb = b : false) : b = false;
    this.O += 2;
    if (b) return true;
  } else return false;
};
Pf.prototype.wa = function() {
  var a = this.ec != null;
  return a ? a : (a = this.hb != null) ? a : this.advance();
};
Pf.prototype.next = function() {
  if (this.ec != null) {
    var a = this.ec;
    this.ec = null;
    return a;
  }
  if (this.hb != null) return a = this.hb.next(), this.hb.wa() || (this.hb = null), a;
  if (this.advance()) return this.next();
  throw Error("No such element");
};
Pf.prototype.remove = function() {
  return Error("Unsupported operation");
};
k = Qf.prototype;
k.Bb = function(a) {
  if (a === this.la) return this;
  var b = ld(this.ma), c = Array(b < 0 ? 4 : 2 * (b + 1));
  Lc(this.o, 0, c, 0, 2 * b);
  return new Qf(a, this.ma, c);
};
k.bc = function() {
  return $f ? $f(this.o) : bg.call(null, this.o);
};
k.dc = function(a, b) {
  return Of(this.o, a, b);
};
k.sb = function(a, b, c, d) {
  var e = 1 << (b >>> a & 31);
  if ((this.ma & e) === 0) return d;
  var f = ld(this.ma & e - 1);
  e = this.o[2 * f];
  f = this.o[2 * f + 1];
  return e == null ? f.sb(a + 5, b, c, d) : Cf(c, e) ? f : d;
};
k.fb = function(a, b, c, d, e, f) {
  var g = 1 << (c >>> b & 31), h = ld(this.ma & g - 1);
  if ((this.ma & g) === 0) {
    var l = ld(this.ma);
    if (2 * l < this.o.length) {
      a = this.Bb(a);
      b = a.o;
      f.ba = true;
      c = 2 * (l - h);
      f = 2 * h + (c - 1);
      for (l = 2 * (h + 1) + (c - 1); c !== 0; ) b[l] = b[f], --l, --c, --f;
      b[2 * h] = d;
      b[2 * h + 1] = e;
      a.ma |= g;
      return a;
    }
    if (l >= 16) {
      h = [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
      h[c >>> b & 31] = Yf.fb(a, b + 5, c, d, e, f);
      for (e = d = 0; ; ) if (d < 32) (this.ma >>> d & 1) === 0 ? d += 1 : (h[d] = this.o[e] != null ? Yf.fb(a, b + 5, Qb(this.o[e]), this.o[e], this.o[e + 1], f) : this.o[e + 1], e += 2, d += 1);
      else break;
      return new Sf(a, l + 1, h);
    }
    b = Array(2 * (l + 4));
    Lc(this.o, 0, b, 0, 2 * h);
    b[2 * h] = d;
    b[2 * h + 1] = e;
    Lc(this.o, 2 * h, b, 2 * (h + 1), 2 * (l - h));
    f.ba = true;
    a = this.Bb(a);
    a.o = b;
    a.ma |= g;
    return a;
  }
  l = this.o[2 * h];
  g = this.o[2 * h + 1];
  if (l == null) return l = g.fb(a, b + 5, c, d, e, f), l === g ? this : Nf(this, a, 2 * h + 1, l);
  if (Cf(d, l)) return e === g ? this : Nf(this, a, 2 * h + 1, e);
  f.ba = true;
  f = b + 5;
  d = Wf ? Wf(a, f, l, g, c, d, e) : Xf.call(null, a, f, l, g, c, d, e);
  e = 2 * h;
  h = 2 * h + 1;
  a = this.Bb(a);
  a.o[e] = null;
  a.o[h] = d;
  return a;
};
k.eb = function(a, b, c, d, e) {
  var f = 1 << (b >>> a & 31), g = ld(this.ma & f - 1);
  if ((this.ma & f) === 0) {
    var h = ld(this.ma);
    if (h >= 16) {
      g = [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
      g[b >>> a & 31] = Yf.eb(a + 5, b, c, d, e);
      for (d = c = 0; ; ) if (c < 32) (this.ma >>> c & 1) === 0 ? c += 1 : (g[c] = this.o[d] != null ? Yf.eb(a + 5, Qb(this.o[d]), this.o[d], this.o[d + 1], e) : this.o[d + 1], d += 2, c += 1);
      else break;
      return new Sf(null, h + 1, g);
    }
    a = Array(2 * (h + 1));
    Lc(
      this.o,
      0,
      a,
      0,
      2 * g
    );
    a[2 * g] = c;
    a[2 * g + 1] = d;
    Lc(this.o, 2 * g, a, 2 * (g + 1), 2 * (h - g));
    e.ba = true;
    return new Qf(null, this.ma | f, a);
  }
  var l = this.o[2 * g];
  f = this.o[2 * g + 1];
  if (l == null) return h = f.eb(a + 5, b, c, d, e), h === f ? this : new Qf(null, this.ma, Lf(this.o, 2 * g + 1, h));
  if (Cf(c, l)) return d === f ? this : new Qf(null, this.ma, Lf(this.o, 2 * g + 1, d));
  e.ba = true;
  e = this.ma;
  h = this.o;
  a += 5;
  a = Vf ? Vf(a, l, f, b, c, d) : Xf.call(null, a, l, f, b, c, d);
  c = 2 * g;
  g = 2 * g + 1;
  d = sa(h);
  d[c] = null;
  d[g] = a;
  return new Qf(null, e, d);
};
k.ac = function(a, b, c, d) {
  var e = 1 << (b >>> a & 31);
  if ((this.ma & e) === 0) return d;
  var f = ld(this.ma & e - 1);
  e = this.o[2 * f];
  f = this.o[2 * f + 1];
  return e == null ? f.ac(a + 5, b, c, d) : Cf(c, e) ? new zf(e, f) : d;
};
k.cc = function(a, b, c) {
  var d = 1 << (b >>> a & 31);
  if ((this.ma & d) === 0) return this;
  var e = ld(this.ma & d - 1), f = this.o[2 * e], g = this.o[2 * e + 1];
  return f == null ? (a = g.cc(a + 5, b, c), a === g ? this : a != null ? new Qf(null, this.ma, Lf(this.o, 2 * e + 1, a)) : this.ma === d ? null : new Qf(null, this.ma ^ d, Mf(this.o, e))) : Cf(c, f) ? this.ma === d ? null : new Qf(null, this.ma ^ d, Mf(this.o, e)) : this;
};
k.Na = function() {
  return new Pf(this.o);
};
var Yf = new Qf(null, 0, []);
Rf.prototype.wa = function() {
  for (var a = this.o.length; ; ) {
    if (this.hb != null && this.hb.wa()) return true;
    if (this.O < a) {
      var b = this.o[this.O];
      this.O += 1;
      b != null && (this.hb = Eb(b));
    } else return false;
  }
};
Rf.prototype.next = function() {
  if (this.wa()) return this.hb.next();
  throw Error("No such element");
};
Rf.prototype.remove = function() {
  return Error("Unsupported operation");
};
k = Sf.prototype;
k.Bb = function(a) {
  return a === this.la ? this : new Sf(a, this.I, sa(this.o));
};
k.bc = function() {
  return dg ? dg(this.o) : fg.call(null, this.o);
};
k.dc = function(a, b) {
  for (var c = this.o.length, d = 0; ; ) if (d < c) {
    var e = this.o[d];
    if (e != null) {
      b = e.dc(a, b);
      if (dc(b)) return b;
      d += 1;
    } else d += 1;
  } else return b;
};
k.sb = function(a, b, c, d) {
  var e = this.o[b >>> a & 31];
  return e != null ? e.sb(a + 5, b, c, d) : d;
};
k.fb = function(a, b, c, d, e, f) {
  var g = c >>> b & 31, h = this.o[g];
  if (h == null) return a = Nf(this, a, g, Yf.fb(a, b + 5, c, d, e, f)), a.I += 1, a;
  b = h.fb(a, b + 5, c, d, e, f);
  return b === h ? this : Nf(this, a, g, b);
};
k.eb = function(a, b, c, d, e) {
  var f = b >>> a & 31, g = this.o[f];
  if (g == null) return new Sf(null, this.I + 1, Lf(this.o, f, Yf.eb(a + 5, b, c, d, e)));
  a = g.eb(a + 5, b, c, d, e);
  return a === g ? this : new Sf(null, this.I, Lf(this.o, f, a));
};
k.ac = function(a, b, c, d) {
  var e = this.o[b >>> a & 31];
  return e != null ? e.ac(a + 5, b, c, d) : d;
};
k.cc = function(a, b, c) {
  var d = b >>> a & 31, e = this.o[d];
  if (e != null) {
    a = e.cc(a + 5, b, c);
    if (a === e) d = this;
    else if (a == null) if (this.I <= 8) a: {
      e = this.o;
      a = e.length;
      b = Array(2 * (this.I - 1));
      c = 0;
      for (var f = 1, g = 0; ; ) if (c < a) c !== d && e[c] != null ? (b[f] = e[c], f += 2, g |= 1 << c, c += 1) : c += 1;
      else {
        d = new Qf(null, g, b);
        break a;
      }
      d = void 0;
    }
    else d = new Sf(null, this.I - 1, Lf(this.o, d, a));
    else d = new Sf(null, this.I, Lf(this.o, d, a));
    return d;
  }
  return this;
};
k.Na = function() {
  return new Rf(this.o);
};
k = Uf.prototype;
k.Bb = function(a) {
  if (a === this.la) return this;
  var b = Array(2 * (this.I + 1));
  Lc(this.o, 0, b, 0, 2 * this.I);
  return new Uf(a, this.nb, this.I, b);
};
k.bc = function() {
  return $f ? $f(this.o) : bg.call(null, this.o);
};
k.dc = function(a, b) {
  return Of(this.o, a, b);
};
k.sb = function(a, b, c, d) {
  a = Tf(this.o, this.I, c);
  return a < 0 ? d : this.o[a + 1];
};
k.fb = function(a, b, c, d, e, f) {
  if (c === this.nb) {
    b = Tf(this.o, this.I, d);
    if (b === -1) {
      if (this.o.length > 2 * this.I) return b = 2 * this.I, c = 2 * this.I + 1, a = this.Bb(a), a.o[b] = d, a.o[c] = e, f.ba = true, a.I += 1, a;
      c = this.o.length;
      b = Array(c + 2);
      Lc(this.o, 0, b, 0, c);
      b[c] = d;
      b[c + 1] = e;
      f.ba = true;
      d = this.I + 1;
      a === this.la ? (this.o = b, this.I = d, a = this) : a = new Uf(this.la, this.nb, d, b);
      return a;
    }
    return this.o[b + 1] === e ? this : Nf(this, a, b + 1, e);
  }
  return new Qf(a, 1 << (this.nb >>> b & 31), [null, this, null, null]).fb(a, b, c, d, e, f);
};
k.eb = function(a, b, c, d, e) {
  return b === this.nb ? (a = Tf(this.o, this.I, c), a === -1 ? (a = 2 * this.I, b = Array(a + 2), Lc(this.o, 0, b, 0, a), b[a] = c, b[a + 1] = d, e.ba = true, new Uf(null, this.nb, this.I + 1, b)) : I.j(this.o[a + 1], d) ? this : new Uf(null, this.nb, this.I, Lf(this.o, a + 1, d))) : new Qf(null, 1 << (this.nb >>> a & 31), [null, this]).eb(a, b, c, d, e);
};
k.ac = function(a, b, c, d) {
  a = Tf(this.o, this.I, c);
  return a < 0 ? d : new zf(this.o[a], this.o[a + 1]);
};
k.cc = function(a, b, c) {
  a = Tf(this.o, this.I, c);
  return a === -1 ? this : this.I === 1 ? null : new Uf(null, this.nb, this.I - 1, Mf(this.o, jd(a, 2)));
};
k.Na = function() {
  return new Pf(this.o);
};
k = Zf.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  if (this.s == null) {
    var a = this.ib, b = this.O + 2;
    return ag ? ag(a, b, null) : bg.call(null, a, b, null);
  }
  a = this.ib;
  b = this.O;
  var c = G(this.s);
  return ag ? ag(a, b, c) : bg.call(null, a, b, c);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return this.s == null ? new zf(this.ib[this.O], this.ib[this.O + 1]) : C(this.s);
};
k.xa = function() {
  var a = this, b = a.s == null ? (function() {
    var c = a.ib, d = a.O + 2;
    return ag ? ag(c, d, null) : bg.call(null, c, d, null);
  })() : (function() {
    var c = a.ib, d = a.O, e = G(a.s);
    return ag ? ag(c, d, e) : bg.call(null, c, d, e);
  })();
  return b != null ? b : D;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.M ? this : new Zf(b, this.ib, this.O, this.s, this.R);
};
k.sa = function(a, b) {
  return S(b, this);
};
Zf.prototype[Vb] = function() {
  return Zb(this);
};
k = cg.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.M;
};
k.ta = function() {
  var a = this.ib, b = this.O, c = G(this.s);
  return eg ? eg(a, b, c) : fg.call(null, a, b, c);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return C(this.s);
};
k.xa = function() {
  var a = this.ib;
  var b = this.O, c = G(this.s);
  a = eg ? eg(a, b, c) : fg.call(null, a, b, c);
  return a != null ? a : D;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.M ? this : new cg(b, this.ib, this.O, this.s, this.R);
};
k.sa = function(a, b) {
  return S(b, this);
};
cg.prototype[Vb] = function() {
  return Zb(this);
};
gg.prototype.wa = function() {
  return !this.yc || this.Jc.wa();
};
gg.prototype.next = function() {
  if (this.yc) return this.Jc.next();
  this.yc = true;
  return new zf(null, this.Ea);
};
gg.prototype.remove = function() {
  return Error("Unsupported operation");
};
k = hg.prototype;
k.Ib = function(a, b) {
  return b == null ? this.Da ? new zf(null, this.Ea) : null : this.root == null ? null : this.root.ac(0, Qb(b), b, null);
};
k.toString = function() {
  return Hb(this);
};
k.keys = function() {
  return Zb(mg.i ? mg.i(this) : mg.call(null, this));
};
k.entries = function() {
  return wf(B(this));
};
k.values = function() {
  return Zb(og.i ? og.i(this) : og.call(null, this));
};
k.has = function(a) {
  return Qc(this, a);
};
k.get = function(a, b) {
  return this.ka(null, a, b);
};
k.forEach = function(a) {
  for (var b = B(this), c = null, d = 0, e = 0; ; ) if (e < d) {
    var f = c.na(null, e), g = N(f, 0, null);
    f = N(f, 1, null);
    a.j ? a.j(f, g) : a.call(null, f, g);
    e += 1;
  } else if (b = B(b)) Kc(b) ? (c = xb(b), b = yb(b), g = c, d = H(c), c = g) : (c = C(b), g = N(c, 0, null), f = N(c, 1, null), a.j ? a.j(f, g) : a.call(null, f, g), b = G(b), c = null, d = 0), e = 0;
  else return null;
};
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  return b == null ? this.Da ? this.Ea : c : this.root == null ? c : this.root.sb(0, Qb(b), b, c);
};
k.Tb = function(a, b, c) {
  a = this.Da ? b.u ? b.u(c, null, this.Ea) : b.call(null, c, null, this.Ea) : c;
  dc(a) ? b = Ya(a) : this.root != null ? (b = this.root.dc(b, a), b = dc(b) ? ec.i ? ec.i(b) : ec.call(null, b) : b) : b = a;
  return b;
};
k.Na = function() {
  var a = this.root ? Eb(this.root) : new Zd(Wd);
  return this.Da ? new gg(this.Ea, a) : a;
};
k.oa = function() {
  return this.M;
};
k.ga = function() {
  return this.I;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = bc(this);
};
k.ia = function(a, b) {
  return uf(this, b);
};
k.Hb = function() {
  return new jg(this.root, this.I, this.Da, this.Ea);
};
k.pa = function() {
  return ab(If, this.M);
};
k.wc = function(a, b) {
  if (b == null) return this.Da ? new hg(this.M, this.I - 1, this.root, false, null, null) : this;
  if (this.root == null) return this;
  a = this.root.cc(0, Qb(b), b);
  return a === this.root ? this : new hg(this.M, this.I - 1, a, this.Da, this.Ea, null);
};
k.lb = function(a, b, c) {
  if (b == null) return this.Da && c === this.Ea ? this : new hg(this.M, this.Da ? this.I : this.I + 1, this.root, true, c, null);
  a = new Kf();
  b = (this.root == null ? Yf : this.root).eb(0, Qb(b), b, c, a);
  return b === this.root ? this : new hg(this.M, a.ba ? this.I + 1 : this.I, b, this.Da, this.Ea, null);
};
k.wb = function(a, b) {
  return b == null ? this.Da : this.root == null ? false : this.root.sb(0, Qb(b), b, Pc) !== Pc;
};
k.ha = function() {
  if (this.I > 0) {
    var a = this.root != null ? this.root.bc() : null;
    return this.Da ? S(new zf(null, this.Ea), a) : a;
  }
  return null;
};
k.ra = function(a, b) {
  return b === this.M ? this : new hg(b, this.I, this.root, this.Da, this.Ea, this.R);
};
k.sa = function(a, b) {
  if (Jc(b)) return this.lb(null, vc(b, 0), vc(b, 1));
  a = this;
  for (b = B(b); ; ) {
    if (b == null) return a;
    var c = C(b);
    if (Jc(c)) a = La(a, vc(c, 0), vc(c, 1)), b = G(b);
    else throw Error("conj on a map takes map entries or seqables of map entries");
  }
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.Ja(null, a);
};
k.j = function(a, b) {
  return this.ka(null, a, b);
};
var If = new hg(null, 0, null, false, null, Rv);
hg.prototype[Vb] = function() {
  return Zb(this);
};
k = jg.prototype;
k.ga = function() {
  if (this.la) return this.count;
  throw Error("count after persistent!");
};
k.Ja = function(a, b) {
  return b == null ? this.Da ? this.Ea : null : this.root == null ? null : this.root.sb(0, Qb(b), b);
};
k.ka = function(a, b, c) {
  return b == null ? this.Da ? this.Ea : c : this.root == null ? c : this.root.sb(0, Qb(b), b, c);
};
k.Lb = function(a, b) {
  a: {
    if (this.la) {
      if (Ze(b)) {
        a = kg(this, $e.i ? $e.i(b) : $e.call(null, b), af.i ? af.i(b) : af.call(null, b));
        break a;
      }
      if (Jc(b)) {
        a = kg(this, b.i ? b.i(0) : b.call(null, 0), b.i ? b.i(1) : b.call(null, 1));
        break a;
      }
      a = B(b);
      for (b = this; ; ) {
        var c = C(a);
        if (r(c)) a = G(a), b = kg(b, $e.i ? $e.i(c) : $e.call(null, c), af.i ? af.i(c) : af.call(null, c));
        else {
          a = b;
          break a;
        }
      }
    } else throw Error("conj! after persistent");
    a = void 0;
  }
  return a;
};
k.Yb = function() {
  if (this.la) {
    this.la = null;
    var a = new hg(null, this.count, this.root, this.Da, this.Ea, null);
  } else throw Error("persistent! called twice");
  return a;
};
k.Kb = function(a, b, c) {
  return kg(this, b, c);
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.Ja(null, a);
};
k.j = function(a, b) {
  return this.ka(null, a, b);
};
var nh = /* @__PURE__ */ __name(function nh2(a) {
  for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
  else break;
  return nh2.J(0 < c.length ? new A(c.slice(0), 0, null) : null);
}, "nh");
nh.J = function(a) {
  a = a instanceof A && a.O === 0 ? a.o : va(a);
  if (!ee(a.length)) throw Error(["No value supplied for key: ", x(tc(a))].join(""));
  return Vd(a);
};
nh.aa = 0;
nh.W = function(a) {
  return this.J(B(a));
};
k = lg.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.jb;
};
k.ta = function() {
  var a = (this.da != null ? this.da.v & 128 || y === this.da.Wb || (this.da.v ? 0 : t(Ga, this.da)) : t(Ga, this.da)) ? this.da.ta(null) : G(this.da);
  return a == null ? null : new lg(a, null);
};
k.ja = function() {
  return ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return this.da.va(null).key;
};
k.xa = function() {
  var a = (this.da != null ? this.da.v & 128 || y === this.da.Wb || (this.da.v ? 0 : t(Ga, this.da)) : t(Ga, this.da)) ? this.da.ta(null) : G(this.da);
  return a != null ? new lg(a, null) : D;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.jb ? this : new lg(this.da, b);
};
k.sa = function(a, b) {
  return S(b, this);
};
lg.prototype[Vb] = function() {
  return Zb(this);
};
k = ng.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.oa = function() {
  return this.jb;
};
k.ta = function() {
  var a = (this.da != null ? this.da.v & 128 || y === this.da.Wb || (this.da.v ? 0 : t(Ga, this.da)) : t(Ga, this.da)) ? this.da.ta(null) : G(this.da);
  return a == null ? null : new ng(a, null);
};
k.ja = function() {
  return ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  return Zc(b, c, this);
};
k.va = function() {
  return this.da.va(null).ba;
};
k.xa = function() {
  var a = (this.da != null ? this.da.v & 128 || y === this.da.Wb || (this.da.v ? 0 : t(Ga, this.da)) : t(Ga, this.da)) ? this.da.ta(null) : G(this.da);
  return a != null ? new ng(a, null) : D;
};
k.ha = function() {
  return this;
};
k.ra = function(a, b) {
  return b === this.jb ? this : new ng(this.da, b);
};
k.sa = function(a, b) {
  return S(b, this);
};
ng.prototype[Vb] = function() {
  return Zb(this);
};
qg.prototype.wa = function() {
  return this.Ob.wa();
};
qg.prototype.next = function() {
  if (this.Ob.wa()) return this.Ob.next().key;
  throw Error("No such element");
};
qg.prototype.remove = function() {
  return Error("Unsupported operation");
};
k = rg.prototype;
k.toString = function() {
  return Hb(this);
};
k.keys = function() {
  return Zb(B(this));
};
k.entries = function() {
  var a = B(this);
  return new xf(B(a));
};
k.values = function() {
  return Zb(B(this));
};
k.has = function(a) {
  return Qc(this, a);
};
k.forEach = function(a) {
  for (var b = B(this), c = null, d = 0, e = 0; ; ) if (e < d) {
    var f = c.na(null, e), g = N(f, 0, null);
    f = N(f, 1, null);
    a.j ? a.j(f, g) : a.call(null, f, g);
    e += 1;
  } else if (b = B(b)) Kc(b) ? (c = xb(b), b = yb(b), g = c, d = H(c), c = g) : (c = C(b), g = N(c, 0, null), f = N(c, 1, null), a.j ? a.j(f, g) : a.call(null, f, g), b = G(b), c = null, d = 0), e = 0;
  else return null;
};
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  a = Ma(this.cb, b);
  return r(a) ? Qa(a) : c;
};
k.Na = function() {
  return new qg(Eb(this.cb));
};
k.oa = function() {
  return this.M;
};
k.ga = function() {
  return xa(this.cb);
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = bc(this);
};
k.ia = function(a, b) {
  if (a = Fc(b)) if (a = H(this) === H(b)) try {
    return ed(function(c, d) {
      return (c = Qc(b, d)) ? c : new cc();
    }, true, this.cb);
  } catch (c) {
    if (c instanceof Error) return false;
    throw c;
  }
  else return a;
  else return a;
};
k.Hb = function() {
  return new sg(qb(this.cb));
};
k.pa = function() {
  return ab(tg, this.M);
};
k.Dc = function(a, b) {
  a = Pa(this.cb, b);
  return a === this.cb ? this : new rg(this.M, a, null);
};
k.ha = function() {
  return mg(this.cb);
};
k.ra = function(a, b) {
  return b === this.M ? this : new rg(b, this.cb, this.R);
};
k.sa = function(a, b) {
  a = La(this.cb, b, null);
  return a === this.cb ? this : new rg(this.M, a, null);
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return this.Ja(null, a);
};
k.j = function(a, b) {
  return this.ka(null, a, b);
};
var tg = new rg(null, Wd, Rv);
rg.prototype[Vb] = function() {
  return Zb(this);
};
k = sg.prototype;
k.Lb = function(a, b) {
  this.Db = tb(this.Db, b, null);
  return this;
};
k.Yb = function() {
  return new rg(null, sb(this.Db), null);
};
k.ga = function() {
  return H(this.Db);
};
k.Ja = function(a, b) {
  return this.ka(null, b, null);
};
k.ka = function(a, b, c) {
  return zc(this.Db, b, Pc) === Pc ? c : b;
};
k.call = function(a) {
  switch (arguments.length - 1) {
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.i = function(a) {
  return zc(this.Db, a, Pc) === Pc ? null : a;
};
k.j = function(a, b) {
  return zc(this.Db, a, Pc) === Pc ? b : a;
};
k = yg.prototype;
k.ga = function() {
  return this.count;
};
k.va = function() {
  return this.start;
};
k.na = function(a, b) {
  return this.start + b * this.step;
};
k.Ia = function(a, b, c) {
  return b >= 0 && b < this.count ? this.start + b * this.step : c;
};
k.vc = function() {
  if (this.count <= 1) throw Error("-drop-first of empty chunk");
  return new yg(this.start + this.step, this.step, this.count - 1);
};
zg.prototype.wa = function() {
  return this.step > 0 ? this.O < this.end : this.O > this.end;
};
zg.prototype.next = function() {
  var a = this.O;
  this.O += this.step;
  return a;
};
k = Ag.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.na = function(a, b) {
  if (0 <= b && b < this.ga(null)) return this.start + b * this.step;
  if (0 <= b && this.start > this.end && this.step === 0) return this.start;
  throw Error("Index out of bounds");
};
k.Ia = function(a, b, c) {
  return 0 <= b && b < this.ga(null) ? this.start + b * this.step : 0 <= b && this.start > this.end && this.step === 0 ? this.start : c;
};
k.Na = function() {
  return new zg(this.start, this.end, this.step);
};
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return this.step > 0 ? this.start + this.step < this.end ? new Ag(null, this.start + this.step, this.end, this.step, Math.ceil((this.end - (this.start + this.step)) / this.step), null) : null : this.start + this.step > this.end ? new Ag(null, this.start + this.step, this.end, this.step, Math.ceil((this.end - (this.start + this.step)) / this.step), null) : null;
};
k.ga = function() {
  return this.I;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return fc(this, b);
};
k.Aa = function(a, b, c) {
  for (a = this.start; ; ) if (this.step > 0 ? a < this.end : a > this.end) {
    c = b.j ? b.j(c, a) : b.call(null, c, a);
    if (dc(c)) return Ya(c);
    a += this.step;
  } else return c;
};
k.va = function() {
  return this.start;
};
k.xa = function() {
  var a = this.ta(null);
  return a == null ? D : a;
};
k.ha = function() {
  return this;
};
k.Rb = function() {
  var a = this.I;
  return new yg(this.start, this.step, a < 32 ? a : 32);
};
k.qb = function() {
  if (this.I <= 32) return D;
  var a = this.start + this.step * 32;
  return this.step > 0 ? this.end <= a ? D : new Ag(null, a, this.end, this.step, Math.ceil((this.end - a) / this.step), null) : this.step < 0 ? this.end >= a ? D : new Ag(null, a, this.end, this.step, Math.ceil((this.end - a) / this.step), null) : this.end === a ? D : xe(a);
};
k.ra = function(a, b) {
  return b === this.M ? this : new Ag(b, this.start, this.end, this.step, this.I, this.R);
};
k.sa = function(a, b) {
  return S(b, this);
};
k.mb = function(a, b) {
  return b > 0 ? b < this.I ? new Ag(null, this.start + this.step * b, this.end, this.step, this.I - b, null) : null : this;
};
k.lc = function() {
  return B(this.qb(null));
};
Ag.prototype[Vb] = function() {
  return Zb(this);
};
k = Bg.prototype;
k.toString = function() {
  return Hb(this);
};
k.indexOf = (function() {
  var a = null;
  a = /* @__PURE__ */ __name(function(b, c) {
    switch (arguments.length) {
      case 1:
        return J(this, b, 0);
      case 2:
        return J(this, b, c);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "a");
  a.i = function(b) {
    return J(this, b, 0);
  };
  a.j = function(b, c) {
    return J(this, b, c);
  };
  return a;
})();
k.lastIndexOf = (function() {
  function a(c) {
    return K(this, c, H(this));
  }
  __name(a, "a");
  var b = null;
  b = /* @__PURE__ */ __name(function(c, d) {
    switch (arguments.length) {
      case 1:
        return a.call(this, c);
      case 2:
        return K(this, c, d);
    }
    throw Error("Invalid arity: " + arguments.length);
  }, "b");
  b.i = a;
  b.j = function(c, d) {
    return K(this, c, d);
  };
  return b;
})();
k.Na = function() {
  return new zg(this.start, this.end, this.step);
};
k.oa = function() {
  return this.M;
};
k.ta = function() {
  return this.step > 0 ? this.start + this.step < this.end ? new Bg(null, this.start + this.step, this.end, this.step, null, null, null) : null : this.start + this.step > this.end ? new Bg(null, this.start + this.step, this.end, this.step, null, null, null) : null;
};
k.ja = function() {
  var a = this.R;
  return a != null ? a : this.R = a = ac(this);
};
k.ia = function(a, b) {
  return pd(this, b);
};
k.pa = function() {
  return D;
};
k.za = function(a, b) {
  return Yc(b, this);
};
k.Aa = function(a, b, c) {
  for (a = this.start; ; ) if (this.step > 0 ? a < this.end : a > this.end) {
    c = b.j ? b.j(c, a) : b.call(null, c, a);
    if (dc(c)) return Ya(c);
    a += this.step;
  } else return c;
};
k.va = function() {
  return this.start;
};
k.xa = function() {
  var a = this.ta(null);
  return a == null ? D : a;
};
k.ha = function() {
  return this;
};
k.Rb = function() {
  Cg(this);
  return this.ua;
};
k.qb = function() {
  Cg(this);
  return this.jc == null ? D : this.jc;
};
k.ra = function(a, b) {
  return b === this.M ? this : new Bg(b, this.start, this.end, this.step, this.ua, this.jc, this.R);
};
k.sa = function(a, b) {
  return S(b, this);
};
k.lc = function() {
  return B(this.qb(null));
};
Bg.prototype[Vb] = function() {
  return Zb(this);
};
var Qg = { '"': '\\"', "\\": "\\\\", "\b": "\\b", "\f": "\\f", "\n": "\\n", "\r": "\\r", "	": "\\t" };
se.prototype.qa = y;
se.prototype.fa = function(a, b, c) {
  nb(b, "#object[cljs.core.Volatile ");
  Ug(new Y(null, 1, [Zv, this.state], null), b, c);
  return nb(b, "]");
};
A.prototype.qa = y;
A.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
xd.prototype.qa = y;
xd.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
zf.prototype.qa = y;
zf.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "[", " ", "]", c, this);
};
Zf.prototype.qa = y;
Zf.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
Af.prototype.qa = y;
Af.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
$b.prototype.qa = y;
$b.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
cf.prototype.qa = y;
cf.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
ud.prototype.qa = y;
ud.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
rc.prototype.qa = y;
rc.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
Ag.prototype.qa = y;
Ag.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
hg.prototype.qa = y;
hg.prototype.fa = function(a, b, c) {
  return Wg(this, Ug, b, c);
};
cg.prototype.qa = y;
cg.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
gf.prototype.qa = y;
gf.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "[", " ", "]", c, this);
};
rg.prototype.qa = y;
rg.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "#{", " ", "}", c, this);
};
Cd.prototype.qa = y;
Cd.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
pe.prototype.qa = y;
pe.prototype.fa = function(a, b, c) {
  nb(b, "#object[cljs.core.Atom ");
  Ug(new Y(null, 1, [Zv, this.state], null), b, c);
  return nb(b, "]");
};
ng.prototype.qa = y;
ng.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
we.prototype.qa = y;
we.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
W.prototype.qa = y;
W.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "[", " ", "]", c, this);
};
qf.prototype.qa = y;
qf.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
sd.prototype.qa = y;
sd.prototype.fa = function(a, b) {
  return nb(b, "()");
};
rf.prototype.qa = y;
rf.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "#queue [", " ", "]", c, B(this));
};
Y.prototype.qa = y;
Y.prototype.fa = function(a, b, c) {
  return Wg(this, Ug, b, c);
};
Bg.prototype.qa = y;
Bg.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
lg.prototype.qa = y;
lg.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
qd.prototype.qa = y;
qd.prototype.fa = function(a, b, c) {
  return Og(b, Ug, "(", " ", ")", c, this);
};
Tb.prototype.Gb = y;
Tb.prototype.rb = function(a, b) {
  if (b instanceof Tb) return Sb(this, b);
  throw Error(["Cannot compare ", x(this), " to ", x(b)].join(""));
};
T.prototype.Gb = y;
T.prototype.rb = function(a, b) {
  if (b instanceof T) return vd(this, b);
  throw Error(["Cannot compare ", x(this), " to ", x(b)].join(""));
};
gf.prototype.Gb = y;
gf.prototype.rb = function(a, b) {
  if (Jc(b)) return Sc(this, b);
  throw Error(["Cannot compare ", x(this), " to ", x(b)].join(""));
};
W.prototype.Gb = y;
W.prototype.rb = function(a, b) {
  if (Jc(b)) return Sc(this, b);
  throw Error(["Cannot compare ", x(this), " to ", x(b)].join(""));
};
zf.prototype.Gb = y;
zf.prototype.rb = function(a, b) {
  if (Jc(b)) return Sc(this, b);
  throw Error(["Cannot compare ", x(this), " to ", x(b)].join(""));
};
var Eo = /* @__PURE__ */ __name(function Eo2(a) {
  for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
  else break;
  return Eo2.J(arguments[0], 1 < c.length ? new A(c.slice(1), 0, null) : null);
}, "Eo");
Eo.J = function(a, b) {
  b = U(b);
  var c = xc(b, $v, vg), d = /* @__PURE__ */ __name(function g(f) {
    if (f == null) return null;
    if (f != null ? y === f.Qc || (f.Gc ? 0 : t(fh, f)) : t(fh, f)) return gh(f);
    if (f instanceof T) return c.i ? c.i(f) : c.call(null, f);
    if (f instanceof Tb) return x(f);
    if (Hc(f)) {
      var h = {};
      f = B(f);
      for (var l = null, n = 0, p = 0; ; ) if (p < n) {
        var q = l.na(null, p), u = N(q, 0, null), w = N(q, 1, null);
        q = h;
        u = hh(u, d);
        w = g(w);
        q[u] = w;
        p += 1;
      } else if (f = B(f)) Kc(f) ? (n = xb(f), f = yb(f), l = n, n = H(n)) : (l = C(f), n = N(l, 0, null), p = N(l, 1, null), l = h, n = hh(n, d), p = g(p), l[n] = p, f = G(f), l = null, n = 0), p = 0;
      else break;
      return h;
    }
    if (Ec(f)) {
      h = [];
      f = B(V.j(g, f));
      l = null;
      for (p = n = 0; ; ) if (p < n) q = l.na(null, p), h.push(q), p += 1;
      else if (f = B(f)) l = f, Kc(l) ? (f = xb(l), p = yb(l), l = f, n = H(f), f = p) : (f = C(l), h.push(f), f = G(l), l = null, n = 0), p = 0;
      else break;
      return h;
    }
    return f;
  }, "g");
  return d(a);
};
Eo.aa = 1;
Eo.W = function(a) {
  var b = C(a);
  a = G(a);
  return this.J(b, a);
};
var oh = null;
var Ah = /* @__PURE__ */ __name(function Ah2(a, b, c) {
  var e = (function() {
    var f = Ya(c);
    return f.i ? f.i(a) : f.call(null, a);
  })();
  e = r(r(e) ? e.i ? e.i(b) : e.call(null, b) : e) ? true : null;
  if (r(e)) return e;
  e = (function() {
    for (var f = xh(b); ; ) if (H(f) > 0) {
      var g = C(f);
      Ah2.u ? Ah2.u(a, g, c) : Ah2.call(null, a, g, c);
      f = Xb(f);
    } else return null;
  })();
  if (r(e)) return e;
  e = (function() {
    for (var f = xh(a); ; ) if (H(f) > 0) {
      var g = C(f);
      Ah2.u ? Ah2.u(g, b, c) : Ah2.call(null, g, b, c);
      f = Xb(f);
    } else return null;
  })();
  return r(e) ? e : false;
}, "Ah");
var Mh = /* @__PURE__ */ __name(function Mh2(a, b, c, d, e, f, g, h) {
  var n = ta(function(q, u) {
    var w = N(u, 0, null);
    N(u, 1, null);
    if (r(wh(Ya(c), b, w))) {
      var z = (z = q == null) ? z : Bh(w, C(q), e, Ya(c));
      q = r(z) ? u : q;
      if (!r(Bh(C(q), w, e, Ya(c)))) throw Error(["Multiple methods in multimethod '", x(a), "' match dispatch value: ", x(b), " -> ", x(w), " and ", x(C(q)), ", and neither is preferred"].join(""));
      return q;
    }
    return q;
  }, null, Ya(d)), p = (function() {
    var q;
    if (q = n == null) q = Ya(d), q = q.i ? q.i(h) : q.call(null, h);
    return r(q) ? new W(null, 2, 5, X, [h, q], null) : n;
  })();
  if (r(p)) {
    if (I.j(Ya(g), Ya(c))) return yh.ca(f, Je, b, sc(p)), sc(p);
    zh(f, d, g, c);
    return Mh2.Ma ? Mh2.Ma(
      a,
      b,
      c,
      d,
      e,
      f,
      g,
      h
    ) : Mh2.call(null, a, b, c, d, e, f, g, h);
  }
  return null;
}, "Mh");
k = Kh.prototype;
k.call = function(a) {
  switch (arguments.length - 1) {
    case 0:
      return this.S();
    case 1:
      return this.i(arguments[1]);
    case 2:
      return this.j(arguments[1], arguments[2]);
    case 3:
      return this.u(arguments[1], arguments[2], arguments[3]);
    case 4:
      return this.ca(arguments[1], arguments[2], arguments[3], arguments[4]);
    case 5:
      return this.ea(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5]);
    case 6:
      return this.Fa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6]);
    case 7:
      return this.$a(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7]
      );
    case 8:
      return this.Ma(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8]);
    case 9:
      return this.ab(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9]);
    case 10:
      return this.Pa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10]);
    case 11:
      return this.Qa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11]);
    case 12:
      return this.Ra(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12]);
    case 13:
      return this.Sa(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13]
      );
    case 14:
      return this.Ta(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14]);
    case 15:
      return this.Ua(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14], arguments[15]);
    case 16:
      return this.Va(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16]
      );
    case 17:
      return this.Wa(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14], arguments[15], arguments[16], arguments[17]);
    case 18:
      return this.Xa(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16],
        arguments[17],
        arguments[18]
      );
    case 19:
      return this.Ya(arguments[1], arguments[2], arguments[3], arguments[4], arguments[5], arguments[6], arguments[7], arguments[8], arguments[9], arguments[10], arguments[11], arguments[12], arguments[13], arguments[14], arguments[15], arguments[16], arguments[17], arguments[18], arguments[19]);
    case 20:
      return this.Za(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16],
        arguments[17],
        arguments[18],
        arguments[19],
        arguments[20]
      );
    case 21:
      return this.Sb(
        arguments[1],
        arguments[2],
        arguments[3],
        arguments[4],
        arguments[5],
        arguments[6],
        arguments[7],
        arguments[8],
        arguments[9],
        arguments[10],
        arguments[11],
        arguments[12],
        arguments[13],
        arguments[14],
        arguments[15],
        arguments[16],
        arguments[17],
        arguments[18],
        arguments[19],
        arguments[20],
        arguments[21]
      );
    default:
      throw Error("Invalid arity: " + Z.i(arguments.length - 1));
  }
};
k.apply = function(a, b) {
  a = this.call;
  var c = a.apply, d = [this], e = d.concat;
  if (b.length > 20) {
    var f = b.slice(0, 20);
    f.push(b.slice(20));
    b = f;
  }
  return c.call(a, this, e.call(d, b));
};
k.S = function() {
  var a = this.V.S ? this.V.S() : this.V.call(null), b = Nh(this, a);
  r(b) || Ch(this.name, a);
  return b.S ? b.S() : b.call(null);
};
k.i = function(a) {
  var b = this.V.i ? this.V.i(a) : this.V.call(null, a), c = Nh(this, b);
  r(c) || Ch(this.name, b);
  return c.i ? c.i(a) : c.call(null, a);
};
k.j = function(a, b) {
  var c = this.V.j ? this.V.j(a, b) : this.V.call(null, a, b), d = Nh(this, c);
  r(d) || Ch(this.name, c);
  return d.j ? d.j(a, b) : d.call(null, a, b);
};
k.u = function(a, b, c) {
  var d = this.V.u ? this.V.u(a, b, c) : this.V.call(null, a, b, c), e = Nh(this, d);
  r(e) || Ch(this.name, d);
  return e.u ? e.u(a, b, c) : e.call(null, a, b, c);
};
k.ca = function(a, b, c, d) {
  var e = this.V.ca ? this.V.ca(a, b, c, d) : this.V.call(null, a, b, c, d), f = Nh(this, e);
  r(f) || Ch(this.name, e);
  return f.ca ? f.ca(a, b, c, d) : f.call(null, a, b, c, d);
};
k.ea = function(a, b, c, d, e) {
  var f = this.V.ea ? this.V.ea(a, b, c, d, e) : this.V.call(null, a, b, c, d, e), g = Nh(this, f);
  r(g) || Ch(this.name, f);
  return g.ea ? g.ea(a, b, c, d, e) : g.call(null, a, b, c, d, e);
};
k.Fa = function(a, b, c, d, e, f) {
  var g = this.V.Fa ? this.V.Fa(a, b, c, d, e, f) : this.V.call(null, a, b, c, d, e, f), h = Nh(this, g);
  r(h) || Ch(this.name, g);
  return h.Fa ? h.Fa(a, b, c, d, e, f) : h.call(null, a, b, c, d, e, f);
};
k.$a = function(a, b, c, d, e, f, g) {
  var h = this.V.$a ? this.V.$a(a, b, c, d, e, f, g) : this.V.call(null, a, b, c, d, e, f, g), l = Nh(this, h);
  r(l) || Ch(this.name, h);
  return l.$a ? l.$a(a, b, c, d, e, f, g) : l.call(null, a, b, c, d, e, f, g);
};
k.Ma = function(a, b, c, d, e, f, g, h) {
  var l = this.V.Ma ? this.V.Ma(a, b, c, d, e, f, g, h) : this.V.call(null, a, b, c, d, e, f, g, h), n = Nh(this, l);
  r(n) || Ch(this.name, l);
  return n.Ma ? n.Ma(a, b, c, d, e, f, g, h) : n.call(null, a, b, c, d, e, f, g, h);
};
k.ab = function(a, b, c, d, e, f, g, h, l) {
  var n = this.V.ab ? this.V.ab(a, b, c, d, e, f, g, h, l) : this.V.call(null, a, b, c, d, e, f, g, h, l), p = Nh(this, n);
  r(p) || Ch(this.name, n);
  return p.ab ? p.ab(a, b, c, d, e, f, g, h, l) : p.call(null, a, b, c, d, e, f, g, h, l);
};
k.Pa = function(a, b, c, d, e, f, g, h, l, n) {
  var p = this.V.Pa ? this.V.Pa(a, b, c, d, e, f, g, h, l, n) : this.V.call(null, a, b, c, d, e, f, g, h, l, n), q = Nh(this, p);
  r(q) || Ch(this.name, p);
  return q.Pa ? q.Pa(a, b, c, d, e, f, g, h, l, n) : q.call(null, a, b, c, d, e, f, g, h, l, n);
};
k.Qa = function(a, b, c, d, e, f, g, h, l, n, p) {
  var q = this.V.Qa ? this.V.Qa(a, b, c, d, e, f, g, h, l, n, p) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p), u = Nh(this, q);
  r(u) || Ch(this.name, q);
  return u.Qa ? u.Qa(a, b, c, d, e, f, g, h, l, n, p) : u.call(null, a, b, c, d, e, f, g, h, l, n, p);
};
k.Ra = function(a, b, c, d, e, f, g, h, l, n, p, q) {
  var u = this.V.Ra ? this.V.Ra(a, b, c, d, e, f, g, h, l, n, p, q) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q), w = Nh(this, u);
  r(w) || Ch(this.name, u);
  return w.Ra ? w.Ra(a, b, c, d, e, f, g, h, l, n, p, q) : w.call(null, a, b, c, d, e, f, g, h, l, n, p, q);
};
k.Sa = function(a, b, c, d, e, f, g, h, l, n, p, q, u) {
  var w = this.V.Sa ? this.V.Sa(a, b, c, d, e, f, g, h, l, n, p, q, u) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u), z = Nh(this, w);
  r(z) || Ch(this.name, w);
  return z.Sa ? z.Sa(a, b, c, d, e, f, g, h, l, n, p, q, u) : z.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u);
};
k.Ta = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w) {
  var z = this.V.Ta ? this.V.Ta(a, b, c, d, e, f, g, h, l, n, p, q, u, w) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w), E = Nh(this, z);
  r(E) || Ch(this.name, z);
  return E.Ta ? E.Ta(a, b, c, d, e, f, g, h, l, n, p, q, u, w) : E.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w);
};
k.Ua = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z) {
  var E = this.V.Ua ? this.V.Ua(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z), F = Nh(this, E);
  r(F) || Ch(this.name, E);
  return F.Ua ? F.Ua(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z) : F.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z);
};
k.Va = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E) {
  var F = this.V.Va ? this.V.Va(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E), O = Nh(this, F);
  r(O) || Ch(this.name, F);
  return O.Va ? O.Va(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E) : O.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E);
};
k.Wa = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F) {
  var O = this.V.Wa ? this.V.Wa(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F), P = Nh(this, O);
  r(P) || Ch(this.name, O);
  return P.Wa ? P.Wa(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F) : P.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F);
};
k.Xa = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O) {
  var P = this.V.Xa ? this.V.Xa(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O), ha = Nh(this, P);
  r(ha) || Ch(this.name, P);
  return ha.Xa ? ha.Xa(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O) : ha.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O);
};
k.Ya = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P) {
  var ha = this.V.Ya ? this.V.Ya(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P), ca = Nh(this, ha);
  r(ca) || Ch(this.name, ha);
  return ca.Ya ? ca.Ya(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P) : ca.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P);
};
k.Za = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha) {
  var ca = this.V.Za ? this.V.Za(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha) : this.V.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha), Oa = Nh(this, ca);
  r(Oa) || Ch(this.name, ca);
  return Oa.Za ? Oa.Za(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha) : Oa.call(null, a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha);
};
k.Sb = function(a, b, c, d, e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca) {
  var Oa = Sd(this.V, a, b, c, d, M([e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca])), ce = Nh(this, Oa);
  r(ce) || Ch(this.name, Oa);
  return Sd(ce, a, b, c, d, M([e, f, g, h, l, n, p, q, u, w, z, E, F, O, P, ha, ca]));
};
k.Ub = function() {
  return zb(this.name);
};
k.Vb = function() {
  return Ab(this.name);
};
k.ja = function() {
  return da(this);
};
k = Oh.prototype;
k.dd = y;
k.toString = function() {
  return this.Eb;
};
k.ia = function(a, b) {
  return (a = b != null ? y === b.dd ? true : false : false) ? this.Eb === b.Eb : a;
};
k.fa = function(a, b) {
  return nb(b, ['#uuid "', x(this.Eb), '"'].join(""));
};
k.ja = function() {
  this.R == null && (this.R = Qb(this.Eb));
  return this.R;
};
k.rb = function(a, b) {
  if (b instanceof Oh) return ja(this.Eb, b.Eb);
  throw Error(["Cannot compare ", x(this), " to ", x(b)].join(""));
};
Ph.prototype.__proto__ = Error.prototype;
Ph.prototype.qa = y;
Ph.prototype.fa = function(a, b, c) {
  nb(b, "#error {:message ");
  Ug(this.message, b, c);
  r(this.data) && (nb(b, ", :data "), Ug(this.data, b, c));
  r(this.cause) && (nb(b, ", :cause "), Ug(this.cause, b, c));
  return nb(b, "}");
};
Ph.prototype.toString = function() {
  return Hb(this);
};
var vi = new T(null, "nil", "nil", 99600501);
var aw = new T("word-id.vocabulary", "by-prefix", "word-id.vocabulary/by-prefix", -1615351214);
var Uo = new T("http", "url", "http/url", 281603518);
var sn = new T("persona", "party-required", "persona/party-required", 1142444329);
var ns = new T("mail", "metadata", "mail/metadata", 1804216374);
var am = new T(null, "dmarc", "dmarc", -2122426633);
var Xl = new T(null, "size", "size", 1098693007);
var Hi = new T(null, "line", "line", 212345235);
var Su = new T(null, "note", "note", 1426297904);
var el = new T(null, "method", "method", 55703592);
var nr = new T(null, "encoding", "encoding", 1728578272);
var wi = new T(null, "string", "string", -1989541586);
var ks = new T("mail", "tags", "mail/tags", 1765976778);
var pl = new T("mail-relay.authz", "check", "mail-relay.authz/check", -359632955);
var Yq = new T(null, "extended?", "extended?", 815325146);
var Ei = new T(null, "reader-exception", "reader-exception", -1938323098);
var bw = new T("inbox", "rotate", "inbox/rotate", -281727631);
var cw = new Tb(null, "js", "js", -886355190, null);
var it = new T("mail", "draft", "mail/draft", 1435660223);
var dw = new Tb(
  null,
  "uuid",
  "uuid",
  -504564192,
  null
);
var bm = new T(null, "dkim", "dkim", 765464569);
var nm = new T("mail", "envelope-from", "mail/envelope-from", -1807463356);
var xs = new T("mail.error", "code", "mail.error/code", -327531867);
var Qt = new T("aws", "credentials-secret", "aws/credentials-secret", -1851937635);
var Ro = new T(null, "status", "status", -1997798413);
var $l = new T(null, "custody", "custody", -1779259436);
var Co = new T(null, "server", "server", 1499190120);
var Sm = new T("word-id", "size", "word-id/size", -1532932535);
var rm = new T("mail", "dkim", "mail/dkim", 760419924);
var qn = new T(
  "persona",
  "issue",
  "persona/issue",
  -1098345615
);
var It = new T("smtp", "action", "smtp/action", -1393842274);
var Ul = new T(null, "sealed", "sealed", 938821191);
var Cu = new T("mail-relay", "reject", "mail-relay/reject", -1005221482);
var ym = new T("word-id.vocabulary", "payload-words", "word-id.vocabulary/payload-words", 19737881);
var ts = new T("mail", "message", "mail/message", -411104635);
var hm = new T("mail", "received-at", "mail/received-at", -1921976950);
var Xg = new T(null, "readably", "readably", 1129599760);
var ew = new T(null, "observed_senders", "observed_senders", 138262485);
var Zl = new T(null, "from", "from", 1815293044);
var Cr = new T(null, "html", "html", -998796897);
var Jk = new T("mail-relay.account", "root", "mail-relay.account/root", 1778180757);
var wn = new T("persona", "cause", "persona/cause", 625129760);
var yr = new T(null, "date", "date", -1463434462);
var vk = new T("mail-relay", "decision", "mail-relay/decision", 31361684);
var Gk = new T("mail-relay", "account-id", "mail-relay/account-id", 1572925752);
var Ds = new T("mail.error", "address", "mail.error/address", 326363569);
var om = new T("mail", "id", "mail/id", -1385450371);
var Du = new T(
  "mail-relay.inbound",
  "unparseable-recipient",
  "mail-relay.inbound/unparseable-recipient",
  646945834
);
var lp = new T(null, "stored", "stored", -892842620);
var Op = new T("envelope", "version", "envelope/version", -1891957782);
var Dt = new T("http", "method", "http/method", 50512288);
var bn = new T(null, "burned", "burned", -477072138);
var lk = new T("mail-relay.account", "state", "mail-relay.account/state", -180609561);
var lm = new T("mail", "size", "mail/size", 1053799272);
var Wn = new T(null, "kind", "kind", -717265803);
var Fp = new T(null, "chunks", "chunks", 83720431);
var Wo = new T(
  null,
  "sent",
  "sent",
  -1537501490
);
var wo = new T("persona.relay", "persona", "persona.relay/persona", 200584033);
var Gt = new T(null, "resend-api-key", "resend-api-key", 1297049036);
var Fs = new T(null, "missing-subject", "missing-subject", 196339361);
var gp = new T(null, "save-raw!", "save-raw!", -1544527540);
var Mr = new T("mail-relay.store", "parts", "mail-relay.store/parts", -703518667);
var Ys = new T(null, "draft-id", "draft-id", -1716268349);
var Ar = new T(null, "cc", "cc", 301258124);
var qs = new T("mail", "from", "mail/from", -1871838565);
var tn = new T(
  "persona",
  "basis",
  "persona/basis",
  1451652407
);
var qq = new T("envelope", "kem", "envelope/kem", -2092984671);
var Rj = new Tb(null, "Inf", "Inf", 647172781, null);
var So = new T(null, "failed", "failed", -1397425762);
var so = new T("persona.relay", "address-disabled", "persona.relay/address-disabled", 271300465);
var Vo = new T("http", "json", "http/json", 1282919618);
var Nl = new T(null, "index", "index", -1531685915);
var Us = new T("mail-relay.send", "address-burned", "mail-relay.send/address-burned", 2019281012);
var ot = new T("mail-relay.approval", "by", "mail-relay.approval/by", -1358751170);
var cm = new T(
  null,
  "spf",
  "spf",
  -1096425734
);
var lt = new T(null, "draft", "draft", 1421831058);
var Wk = new T(null, "rotate", "rotate", 152705015);
var iv = new T(null, "existing", "existing", -340796094);
var lv = new T(null, "url", "url", 276297046);
var Jh = new T(null, "default", "default", -1987822328);
var Ln = new T("persona", "existing", "persona/existing", -1004549066);
var xi = new T(null, "strable", "strable", 1877668047);
var Fi = new T(null, "ex-kind", "ex-kind", 1581199296);
var qv = new T(null, "route", "route", 329891309);
var Ii = new T(null, "col", "col", -1959363084);
var Nr = new T(
  "mail-relay.store",
  "plaintext-digest",
  "mail-relay.store/plaintext-digest",
  1422517739
);
var lo = new T("persona.relay", "basis", "persona.relay/basis", 885519068);
var oo = new T("persona.relay", "unknown-address", "persona.relay/unknown-address", 1652469696);
var dv = new T(null, "errors", "errors", -908790718);
var pm = new T("mail", "custody", "mail/custody", -1786798595);
var Eu = new T("mail-relay.inbound", "too-large", "mail-relay.inbound/too-large", -442346780);
var Vt = new T("mail-relay", "effect", "mail-relay/effect", -2052827968);
var Im = new T(
  "word-id",
  "digits",
  "word-id/digits",
  1463989645
);
var Ai = new T(null, "map", "map", 1371690461);
var fl = new T(null, "params", "params", 710516235);
var ip = new T(null, "bytes->binary-string", "bytes->binary-string", -1253660623);
var uu = new T(null, "webhooks", "webhooks", 1535047469);
var uo = new T(null, "forward", "forward", -557345303);
var zm = new T("word-id.vocabulary", "size", "word-id.vocabulary/size", 1206552449);
var $o = new T(null, "retry", "retry", -614012896);
var Ek = new T("mail-relay", "held", "mail-relay/held", 1404198760);
var Mt = new T("smtp", "message", "smtp/message", -411508184);
var tq = new T(
  "recipient",
  "pub",
  "recipient/pub",
  -469979069
);
var kp = new T(null, "saved", "saved", 288760660);
var mn = new T(null, "vocabulary", "vocabulary", 1308044027);
var fw = new T("webhook", "create", "webhook/create", 1274650897);
var Ak = new T("mail-relay", "basis", "mail-relay/basis", -31041080);
var Uj = new T(null, "readers", "readers", -2118263030);
var pn = new T("persona", "issues", "persona/issues", 774579281);
var vt = new T("mail", "send", "mail/send", -655495057);
var gw = new T(null, "delete", "delete", -1768633620);
var Wt = new T("mail-relay", "request", "mail-relay/request", -633513114);
var dl = new T(null, "path", "path", -188191168);
var Lu = new T(null, "missing-root", "missing-root", 1826774823);
var Xm = new T("word-id", "digits-needed", "word-id/digits-needed", -1941105361);
var rs = new T(null, "tags", "tags", 1771418977);
var $k = new T("mail-relay", "key-mismatch", "mail-relay/key-mismatch", -669895157);
var st = new T("itonami.effect", "type", "itonami.effect/type", -579346360);
var Kt = new T("smtp", "credentials-secret", "smtp/credentials-secret", -1855862778);
var hw = new T(null, "personas", "personas", -1120967866);
var An = new T(
  "persona.directory",
  "burned",
  "persona.directory/burned",
  1975765915
);
var iw = new T(null, "unknown-address", "unknown-address", -1470513687);
var Wj = new T(null, "column", "column", 2078222095);
var fo = new T("mail-relay", "signals", "mail-relay/signals", -697509062);
var rv = new T(null, "op", "op", -1882987955);
var qo = new T("persona.relay", "address-burned", "persona.relay/address-burned", 75014560);
var pp = new T(null, "ok", "ok", 967785236);
var Rk = new T(null, "close", "close", 1835149582);
var bt = new T("persona.relay", "not-yours", "persona.relay/not-yours", -1342265134);
var Lt = new T(
  null,
  "smtp-credentials",
  "smtp-credentials",
  1011727265
);
var zr = new T(null, "attachments", "attachments", -1535547830);
var Pt = new T(null, "ses-send-email", "ses-send-email", 871830470);
var To = new T(null, "error", "error", -978969032);
var Rp = new T("recipient", "id", "recipient/id", -1667356645);
var Gn = new T("persona", "observed-senders", "persona/observed-senders", -855926542);
var pt = new T("mail-relay.approval", "persona", "mail-relay.approval/persona", 318877032);
var jw = new T("word-id.vocabulary", "schema", "word-id.vocabulary/schema", -1548042345);
var zs = new T("mail.error", "message", "mail.error/message", -574655261);
var xl = new T("mail-relay.authz", "presented-key", "mail-relay.authz/presented-key", -1419908408);
var Oi = new T(null, "eof", "eof", -489063237);
var ok = new T(null, "root", "root", -448657453);
var xt = new T("mail.effect", "message", "mail.effect/message", 605340310);
var Tt = new T("mail-relay", "from", "mail-relay/from", -524094625);
var Lk = new T("mail-relay.account", "opened-at", "mail-relay.account/opened-at", 1024625840);
var mm = new T("mail", "persona", "mail/persona", -903842999);
var gt = new T(
  "mail-relay",
  "errors",
  "mail-relay/errors",
  1457858375
);
var un = new T("persona", "domain-required", "persona/domain-required", -720031429);
var Ns = new T("mail.part", "content-types", "mail.part/content-types", -1836071039);
var vn = new T("persona", "handle-not-minted", "persona/handle-not-minted", 1283970986);
var Zn = new T("mail-relay.inbound", "unknown-address", "mail-relay.inbound/unknown-address", -565798521);
var tm = new T("mail", "signals", "mail/signals", 1739148550);
var ms = new T("mail", "type", "mail/type", 1170402131);
var zk = new T(
  "mail-relay",
  "missing-root",
  "mail-relay/missing-root",
  -68016102
);
var Ep = new T(null, "chunk-bytes", "chunk-bytes", -2004431451);
var eo = new T("mail-relay", "persona", "mail-relay/persona", 1927479437);
var ps = new T("mail", "subject", "mail/subject", -1465564168);
var gm = new T("mail", "pinned", "mail/pinned", -1211430930);
var vq = new T("recipient", "iv", "recipient/iv", 1920589665);
var oq = new T("wrap", "wrapped", "wrap/wrapped", 1780927651);
var Qj = new Tb(null, "-Inf", "-Inf", -2123243689, null);
var sk = new T(null, "limits", "limits", -2101003399);
var is = new T(
  "mail",
  "headers",
  "mail/headers",
  -827376186
);
var uk = new T("mail-relay.limit", "active-per-origin", "mail-relay.limit/active-per-origin", -115391214);
var Qo = new T(null, "provider", "provider", -302056900);
var vv = new T(null, "env", "env", -1815813235);
var rl = new T("mail-relay.authz", "reason", "mail-relay.authz/reason", 586867348);
var Ev = new T(null, "schema", "schema", -1582001791);
var yt = new T(null, "proposed", "proposed", -1319961107);
var js = new T("mail", "bcc", "mail/bcc", 2145204008);
var Rl = new T(null, "inbox", "inbox", 1888669443);
var Pr = new T(
  null,
  "ciphertext-digest",
  "ciphertext-digest",
  239715547
);
var kw = new T("inbox", "get", "inbox/get", 1581134621);
var lw = new T("envelope", "nonce-epoch", "envelope/nonce-epoch", -306098070);
var Et = new T(null, "post", "post", 269697687);
var Wl = new T(null, "cid", "cid", -1940591320);
var bo = new T(null, "store", "store", 1512230022);
var mp = new T(null, "rejected", "rejected", 231052999);
var zi = new T(null, "list", "list", 765357683);
var mw = new T(null, "novel", "novel", -1014975730);
var to = new T("persona.relay", "no-destination", "persona.relay/no-destination", 751437137);
var ph = new T(null, "parents", "parents", -2027538891);
var ln = new T(null, "entropy", "entropy", -344806152);
var jm = new T("mail", "ciphertext-digest", "mail/ciphertext-digest", 240961316);
var Gl = new T("mail-relay.authz", "stale-signature", "mail-relay.authz/stale-signature", 2132851154);
var nw = new T("message", "send", "message/send", -2110392641);
var mt = new T("mail.draft", "message", "mail.draft/message", -567734900);
var fn = new T("persona.directory", "by-address", "persona.directory/by-address", 169935808);
var Gi = new T(null, "file", "file", -1269645878);
var ow = new T(
  "word-id.vocabulary",
  "id",
  "word-id.vocabulary/id",
  -1538750434
);
var Dk = new T("mail-relay", "origin-slot-taken", "mail-relay/origin-slot-taken", 1022104542);
var gs = new T("mail", "cc", "mail/cc", 304619459);
var Tq = new T(null, "value", "value", 305978217);
var Gj = new T(null, "keyword", "keyword", 811389747);
var tt = new T(null, "external-send", "external-send", -500505643);
var Pj = new Tb(null, "NaN", "NaN", 666918153, null);
var qm = new T("mail", "dmarc", "mail/dmarc", -2123546450);
var Um = new T("word-id", "bytes-consumed", "word-id/bytes-consumed", -147676806);
var im = new T("mail", "sealed", "mail/sealed", 947409042);
var Kr = new T(null, "recipient", "recipient", 1650072234);
var Vq = new T(null, "charset", "charset", -1063822193);
var Ft = new T("http", "auth-secret", "http/auth-secret", 1004568367);
var Br = new T(null, "subject", "subject", -1411880451);
var rp = new T(null, "ignored", "ignored", 1227374526);
var sq = new T(null, "did", "did", 593382517);
var Mm = new T("word-id", "issue", "word-id/issue", 1173636711);
var hp = new T(null, "read-stream", "read-stream", -1865081936);
var jt = new T("mail.draft", "id", "mail.draft/id", 1471263658);
var dt = new T(
  "persona.relay",
  "cross-party",
  "persona.relay/cross-party",
  505473118
);
var xo = new T("mail-relay.inbound", "address-burned", "mail-relay.inbound/address-burned", -2134866073);
var nk = new T(null, "id", "id", -1388402092);
var Ut = new T("mail-relay", "provider", "mail-relay/provider", -1657875647);
var Nt = new T(null, "ses", "ses", -969409661);
var pr = new T(null, "malformed", "malformed", -44978095);
var Bi = new T(null, "set", "set", 304602554);
var Ip = new T("envelope", "chunks", "envelope/chunks", -1960875745);
var Ss = new T("mail-relay.send", "unknown-address", "mail-relay.send/unknown-address", -690333548);
var ls = new T(
  "mail",
  "reply-to",
  "mail/reply-to",
  -142202739
);
var pw = new Tb(null, "queue", "queue", -1198599890, null);
var km = new T("mail", "cid", "mail/cid", -2012745617);
var Vl = new T(null, "ciphertext_digest", "ciphertext_digest", -1196265625);
var Wq = new T(null, "text", "text", -1790561697);
var As = new T(null, "missing-to", "missing-to", 889549207);
var uq = new T("recipient", "ephemeral-pub", "recipient/ephemeral-pub", -1048720730);
var xn = new T("persona", "cap-reached", "persona/cap-reached", 67376471);
var St = new T("aws", "payload", "aws/payload", -383133625);
var Hk = new T(
  "mail-relay",
  "registry",
  "mail-relay/registry",
  -1410443921
);
var lq = new T("wrap", "pub", "wrap/pub", -1191769486);
var cp = new T(null, "etag", "etag", -329255476);
var ds = new T(null, "bcc", "bcc", 2144467535);
var no = new T("persona.relay", "reason", "persona.relay/reason", 977086500);
var En = new T("persona", "schema", "persona/schema", -918240979);
var xk = new T("mail-relay", "reason", "mail-relay/reason", -211648264);
var qk = new T(null, "origin", "origin", 1037372088);
var mq = new T("wrap", "ephemeral-pub", "wrap/ephemeral-pub", 299135095);
var co = new T(
  "mail-relay",
  "inbox",
  "mail-relay/inbox",
  27399686
);
var Sg = new T(null, "meta", "meta", 1499536964);
var Gv = new T(null, "invalid-json", "invalid-json", -1354287788);
var Zk = new T(null, "deny", "deny", 1589338523);
var yq = new T("envelope", "chunk-epochs", "envelope/chunk-epochs", -1751601748);
var Mg = new T(null, "print-length", "print-length", 1931866356);
var Un = new T(null, "registry", "registry", 1021159018);
var Vs = new T("mail-relay.send", "address-disabled", "mail-relay.send/address-disabled", -1152872795);
var Jn = new T("persona", "handle", "persona/handle", -458567526);
var bp = new T(
  null,
  "acquired",
  "acquired",
  -295667074
);
var Pm = new T("word-id", "capacity", "word-id/capacity", 1467021828);
var Ej = new Tb(null, "/", "/", -1371932971, null);
var Qr = new T(null, "keys", "keys", 1068423698);
var Kl = new T(null, "raw", "raw", 1604651272);
var Tm = new T("word-id", "max", "word-id/max", 1820607438);
var Os = new T(null, "reply_to", "reply_to", 64284531);
var jp = new T(null, "received-at", "received-at", -1918767297);
var Bs = new T(null, "invalid-recipient", "invalid-recipient", -1560611958);
var rh = new T(null, "ancestors", "ancestors", -776045424);
var Ws = new T(
  "mail-relay.send",
  "refused",
  "mail-relay.send/refused",
  1386321396
);
var zl = new T("mail-relay.authz", "missing-root", "mail-relay.authz/missing-root", 184175558);
var Xo = new T(null, "message-id", "message-id", -1564847547);
var wq = new T("recipient", "wrapped", "recipient/wrapped", -1695650186);
var fv = new T(null, "send-failed", "send-failed", -1729565307);
var wv = new T(null, "inbox-state", "inbox-state", 633546986);
var nn = new T(null, "cap", "cap", -817621587);
var et = new T("persona.relay", "recipient-domain", "persona.relay/recipient-domain", 1477317622);
var Ll = new T(null, "parsed", "parsed", -819589156);
var qw = new T(
  "thread",
  "list",
  "thread/list",
  1501511781
);
var At = new T(null, "effect", "effect", 347343289);
var es = new T("mail.part", "content-type", "mail.part/content-type", 446731648);
var rn = new T("persona", "root-required", "persona/root-required", -436531401);
var Dn = new T("persona", "label", "persona/label", 1056050656);
var ko = new T("persona.relay", "party", "persona.relay/party", -2136390476);
var Hm = new T("word-id", "code", "word-id/code", 1135115864);
var wt = new T("mail.effect", "draft-id", "mail.effect/draft-id", -848460405);
var ut = new T(
  "mail.effect",
  "type",
  "mail.effect/type",
  -1723354300
);
var Fu = new T("mail-relay", "accept", "mail-relay/accept", -559669966);
var Jp = new T("envelope", "recipients", "envelope/recipients", 1683423742);
var Bk = new T("mail-relay", "missing-key-digest", "mail-relay/missing-key-digest", 442163472);
var sl = new T(null, "auth", "auth", 1389754926);
var yv = new T("mail-relay.authz", "bad-signature", "mail-relay.authz/bad-signature", 646259110);
var er = new T(null, "body", "body", -2049205669);
var lr = new T(null, "filename", "filename", -1428840783);
var jk = new T(
  "mail-relay.account",
  "origin",
  "mail-relay.account/origin",
  -1173802050
);
var Tl = new T(null, "received_at", "received_at", -1836355066);
var rw = new T(null, "hierarchy", "hierarchy", -1053470341);
var yo = new T("mail-relay.inbound", "address-disabled", "mail-relay.inbound/address-disabled", -1813787206);
var Tk = new T(null, "new-key-digest", "new-key-digest", 1520055792);
var po = new T("persona.relay", "signals", "persona.relay/signals", 627213614);
var Bn = new T("persona", "address-taken", "persona/address-taken", 111540810);
var $g = new T(null, "fallback-impl", "fallback-impl", -1501286995);
var cr = new T(
  null,
  "name",
  "name",
  1843675177
);
var Jj = new T(null, "param-tags", "param-tags", 250134169);
var Hn = new T("persona", "state-changed-at", "persona/state-changed-at", -1738855661);
var On = new T("persona", "unknown-address", "persona/unknown-address", -2132201059);
var jr = new T(null, "decoder", "decoder", 1169558843);
var ik = new T("mail-relay.account", "id", "mail-relay.account/id", 570086394);
var Ij = new T(null, "tag", "tag", -1290361223);
var Fl = new T("mail-relay.authz", "message", "mail-relay.authz/message", -2040266531);
var sm = new T("mail", "spf", "mail/spf", -1093346751);
var ct = new T(
  "persona.relay",
  "from",
  "persona.relay/from",
  -1445971325
);
var go = new T(null, "destination", "destination", -253872483);
var on = new T(null, "label", "label", 1718410804);
var Zr = new T(null, "email", "email", 1415816706);
var us = new T(null, "metadata", "metadata", 1799301597);
var Cs = new T("mail.error", "index", "mail.error/index", 1319286040);
var Mi = new T(null, "illegal-argument", "illegal-argument", -1845493170);
var Mn = new T("persona", "directory", "persona/directory", -722648709);
var $v = new T(null, "keyword-fn", "keyword-fn", -64566675);
var Is = new T(
  "mail",
  "errors",
  "mail/errors",
  -911869701
);
var Uu = new T(null, "state", "state", -1988618099);
var al = new T(null, "allow", "allow", -1857325745);
var Bt = new T("mailer.request", "capabilities", "mailer.request/capabilities", 587547742);
var lh = new T(null, "keywordize-keys", "keywordize-keys", 1310784252);
var jo = new T("persona.relay", "sender-domain", "persona.relay/sender-domain", -1332568944);
var sw = new Tb(null, "inst", "inst", -2008473268, null);
var em = new T(null, "to", "to", 192099007);
var tw = new T(null, "msg", "msg", -1386103444);
var kn = new T(null, "domain", "domain", 1847214937);
var Ht = new T(
  null,
  "smtp",
  "smtp",
  1393366583
);
var $s = new T("mail-relay.send", "missing-recipient", "mail-relay.send/missing-recipient", 955995648);
var In = new T("persona", "party", "persona/party", 2113586837);
var uw = new T("inbox", "open", "inbox/open", -1864808486);
var Nm = new T("word-id", "code-out-of-range", "word-id/code-out-of-range", 1225569886);
var Jv = new T(null, "no-such-route", "no-such-route", 1051069069);
var ul = new T(null, "now-seconds", "now-seconds", -2116670453);
var Fk = new T(null, "open", "open", -1763596448);
var kt = new T(
  "mail.draft",
  "status",
  "mail.draft/status",
  316865101
);
var Wm = new T("word-id", "digits-drawn", "word-id/digits-drawn", -342019112);
var io = new T("persona.relay", "unexpected-sender", "persona.relay/unexpected-sender", -50758469);
var kk = new T(null, "active", "active", 1895962068);
var Dv = new T(null, "get", "get", 1683182755);
var fs = new T("mail.part", "body", "mail.part/body", -1865937743);
var av = new T(null, "unknown-message", "unknown-message", -1040492880);
var Fv = new T(null, "routes", "routes", 457900162);
var Pn = new T("persona", "already-burned", "persona/already-burned", -2087252018);
var ql = new T(
  null,
  "reject",
  "reject",
  1415953113
);
var vw = new T(null, "x25519", "x25519", -1644171198);
var Bl = new T("mail-relay.authz", "missing-timestamp", "mail-relay.authz/missing-timestamp", 189137201);
var Xk = new T("mail-relay", "superseded", "mail-relay/superseded", 1198961865);
var Hl = new T("mail-relay.authz", "unknown-auth-kind", "mail-relay.authz/unknown-auth-kind", -817560066);
var ss = new T(null, "reply-to", "reply-to", -145674792);
var qh = new T(null, "descendants", "descendants", 1824886031);
var ro = new T(null, "disabled", "disabled", -1529784218);
var um = new T(
  "mail",
  "envelope-to",
  "mail/envelope-to",
  2068856063
);
var kr = new T(null, "disposition", "disposition", 83375950);
var Yr = new T("mail.address", "email", "mail.address/email", -37793083);
var ev = new T(null, "message_id", "message_id", 663757010);
var Ck = new T("mail-relay", "duplicate-id", "mail-relay/duplicate-id", -943072004);
var Bv = new T(null, "unknown-inbox", "unknown-inbox", -868190122);
var Zv = new T(null, "val", "val", 128701612);
var Kk = new T("mail-relay.account", "key-digest", "mail-relay.account/key-digest", 438148766);
var Zs = new T(
  "mail-relay.send",
  "from-is-not-yours",
  "mail-relay.send/from-is-not-yours",
  1865949978
);
var ww = new T("persona", "senders", "persona/senders", 189465771);
var xw = new T("word-id.vocabulary", "by-word", "word-id.vocabulary/by-word", -2099641555);
var Lr = new T("mail-relay.store", "schema", "mail-relay.store/schema", -96445009);
var yi = new T(null, "vector", "vector", 1902966158);
var Kp = new T("envelope", "chunk-bytes", "envelope/chunk-bytes", -228272651);
var cn = new T("persona", "state", "persona/state", 1525598297);
var yw = new T(null, "threads-are-client-side", "threads-are-client-side", 1285589962);
var Uk = new T("mail-relay", "account-closed", "mail-relay/account-closed", 1060165695);
var Km = new T("word-id", "text", "word-id/text", 1246367517);
var eq = new T(null, "pub", "pub", -1189143908);
var Yn = new T(null, "sender", "sender", 1557303285);
var jn = new T(null, "party", "party", -963897919);
var Hp = new T("envelope", "id", "envelope/id", 865909348);
var cv = new T(null, "replyTo", "replyTo", -438666350);
var Po = new T("mailer.request", "provider", "mailer.request/provider", 853645847);
var Ym = new T("word-id", "basis", "word-id/basis", -741212667);
var Vn = new T(
  null,
  "directory",
  "directory",
  -58912409
);
var or = new T(null, "parts", "parts", 849007691);
var Ru = new T(null, "key_digest", "key_digest", -1451908731);
var zw = new T("persona", "burn", "persona/burn", 221129343);
var Aw = new T(null, "opened_at", "opened_at", 2037827872);
var fm = new T("mail", "inbox", "mail/inbox", 1894108346);
var il = new T(null, "timestamp", "timestamp", 579478971);
var nt = new T("mail.draft", "approvals", "mail.draft/approvals", 2142713029);
var gv = new T(null, "detail", "detail", -1545345025);
var Rm = new T(
  "word-id",
  "vocabulary-too-large",
  "word-id/vocabulary-too-large",
  908368070
);
var rk = new T(null, "now", "now", -1650525531);
var ao = new T(null, "base", "base", 185279322);
var ys = new T(null, "invalid-from", "invalid-from", 360171698);
var Yl = new T(null, "persona", "persona", -908887662);
var Wr = new T("envelope", "kdf", "envelope/kdf", 980101453);
var $q = new T(null, "boundary", "boundary", -2000996754);
var tl = new T(null, "headers", "headers", -835030129);
var Bw = new T(null, "hkdf-sha256", "hkdf-sha256", -932376629);
var pk = new T(null, "key-digest", "key-digest", -1655030680);
var wk = new T(null, "refuse", "refuse", -1942086593);
var gk = new T(
  "mail-relay",
  "accounts",
  "mail-relay/accounts",
  1466956679
);
var nq = new T("wrap", "iv", "wrap/iv", -1545404078);
var zt = new T("mail.effect", "required-capabilities", "mail.effect/required-capabilities", 627908653);
var dq = new T(null, "priv", "priv", -739479363);
var Nk = new T("mail-relay", "unknown-account", "mail-relay/unknown-account", 1139332482);
var pj = new T(null, "character", "character", 380652989);
var Ts = new T("mail-relay.send", "not-yours", "mail-relay.send/not-yours", 173527430);
var Al = new T(
  "mail-relay.authz",
  "missing-signature",
  "mail-relay.authz/missing-signature",
  -1460841387
);
var Cl = new T("mail-relay.authz", "missing-nonce", "mail-relay.authz/missing-nonce", -619251881);
var Oo = new T(null, "resend", "resend", -958877571);
var Pk = new T(null, "closed", "closed", -919675359);
var Dl = new T("mail-relay.authz", "did", "mail-relay.authz/did", 33956188);
var Cw = new T("message", "list", "message/list", -189698470);
var Ki = new T(null, "reader-error", "reader-error", 1610253121);
var Dw = new T(null, "aes-256-gcm", "aes-256-gcm", 1034506747);
var Nu = new T(null, "missing-public-key", "missing-public-key", -704559980);
var dm = new T(
  null,
  "signals",
  "signals",
  1732137021
);
var qr = new T(null, "multipart-without-boundary", "multipart-without-boundary", 1505764478);
var yn = new T("persona", "cap", "persona/cap", 114574593);
var Jt = new T(null, "send", "send", -652151114);
var Nj = new T(null, "namespaced-map", "namespaced-map", 1235665380);
var os = new T("mail", "to", "mail/to", 188758296);
var Gm = new T("word-id.vocabulary", "words", "word-id.vocabulary/words", 2110411703);
var Cn = new T("persona", "address", "persona/address", 2039027734);
var Gu = new T(null, "exception", "exception", -335277064);
var Qk = new T(
  "mail-relay",
  "already-closed",
  "mail-relay/already-closed",
  705829743
);
var Iu = new T("mail-relay.worker", "bad-json", "mail-relay.worker/bad-json", 2023208424);
var Jm = new T("word-id", "words", "word-id/words", 404750415);
var vo = new T("persona.relay", "deliver-to", "persona.relay/deliver-to", -3408749);
var sv = new T(null, "no-handler-for-op", "no-handler-for-op", 1934032264);
var Iv = new T(null, "internal-error", "internal-error", -2033790199);
var Ew = new T(null, "payload-words", "payload-words", -98378961);
var Fw = new T("inbox", "close", "inbox/close", 1399143572);
var Dj = new T(null, "symbol", "symbol", -1038572696);
var Vk = new T("mail-relay", "same-key", "mail-relay/same-key", -1360954911);
var ho = new T("persona.relay", "signal", "persona.relay/signal", -1009656660);
var qt = new T(null, "approved", "approved", -803187124);
var Vm = new T("word-id", "insufficient-entropy", "word-id/insufficient-entropy", 320716079);
var Gw = new T("message", "get", "message/get", 762205342);
var rq = new T("recipient", "kind", "recipient/kind", 72340110);
var Bu = new T(null, "resolve", "resolve", -1584445482);
var Ot = new T(
  "aws",
  "action",
  "aws/action",
  -811126155
);
var Gs = new T(null, "missing-body", "missing-body", 286211821);
var jl = new T(null, "nonce", "nonce", 564330331);
var ht = new T("mail.draft", "type", "mail.draft/type", -277546938);
var Ng = new T(null, "more-marker", "more-marker", -14717935);
var Rt = new T(null, "aws-credentials", "aws-credentials", 1059499601);
var El = new T("mail-relay.authz", "signature", "mail-relay.authz/signature", -1113117429);
var Lm = new T("word-id", "issues", "word-id/issues", -1596530873);
var Pp = new T(null, "x25519+ml-kem-768", "x25519+ml-kem-768", 893954552);
var Fn = new T(
  "persona",
  "created-at",
  "persona/created-at",
  1377680432
);
var Qu = new T(null, "self", "self", -1547428899);
var Vr = new T("envelope", "alg", "envelope/alg", 1491024018);
var hs = new T("mail", "parts", "mail/parts", 871093892);
var yk = new T("mail-relay", "missing-id", "mail-relay/missing-id", 845983365);
var ft = new T("mail-relay.send", "invalid-message", "mail-relay.send/invalid-message", -1613726251);
var wl = new T(null, "key", "key", -1516042587);
var Di = new T(null, "type", "type", 1174270348);
var Mu = new T(null, "basis", "basis", 1865819339);
var Ks = new T(
  "mail.address",
  "name",
  "mail.address/name",
  -1890366740
);
var Ou = new T(null, "held", "held", -1064528277);
var Zg = new T(null, "alt-impl", "alt-impl", 670969595);
var mo = new T("persona.relay", "decision", "persona.relay/decision", -892795984);
var vl = new T(null, "none", "none", 1333468478);
var mv = new T(null, "invalid-webhook-url", "invalid-webhook-url", 574891051);
var zn = new T("persona", "live", "persona/live", 376915493);
var ap = new T(null, "duplicate", "duplicate", -1107405184);
var $n = new T("mail-relay.inbound", "account-closed", "mail-relay.inbound/account-closed", 66803658);
var Sl = new T(null, "pinned", "pinned", -1216085339);
var Ok = new T("mail-relay", "not-yours", "mail-relay/not-yours", 1726483942);
var Xt = new T("mail-relay.send", "unsupported-provider", "mail-relay.send/unsupported-provider", 14354707);
var yl = new T("mail-relay.authz", "missing-key", "mail-relay.authz/missing-key", 1801860155);
var mr = new T(null, "content-type", "content-type", -508222634);
var Yu = new T(null, "messages", "messages", 345434482);
var rr = new T(null, "bytes", "bytes", 1175866680);
var rt = new T("mail.effect", "status", "mail.effect/status", 2093372235);
var Wu = new T(null, "superseded", "superseded", -1123619890);
var Pu = new T("persona.directory", "schema", "persona.directory/schema", 176223278);
var dn = new T("persona.directory", "by-root", "persona.directory/by-root", -1193828579);
var Om = new T("word-id", "actual", "word-id/actual", 1936277433);
var Kn = new T("persona", "persona", "persona/persona", 272836926);
var Xn = new T(null, "address", "address", 559499426);
var Ml = new T(null, "envelope", "envelope", -236796318);
var ei = /[\s]/;
pi.prototype.Ab = function() {
  if (this.Kc > this.Pb) {
    var a = this.s.charAt(this.Pb);
    this.Pb += 1;
    return a;
  }
  return null;
};
pi.prototype.Zb = function() {
  return this.Kc > this.Pb ? this.s.charAt(this.Pb) : null;
};
qi.prototype.Ab = function() {
  var a = this.bb < this.tc ? this.ub[this.bb] : this.Ic.Ab(null);
  this.bb < this.tc && (this.bb += 1);
  return a == null ? null : hd(a);
};
qi.prototype.Zb = function() {
  var a = this.bb < this.tc ? this.ub[this.bb] : this.Ic.Zb(null);
  return a == null ? null : hd(a);
};
qi.prototype.Hc = function(a, b) {
  if (r(b)) {
    if (this.bb === 0) throw Error("Pushback buffer is full");
    --this.bb;
    return this.ub[this.bb] = b;
  }
  return null;
};
var he;
var Eh = qe(Wd);
var Fh = qe(Wd);
var Gh = qe(Wd);
var Hh = qe(Wd);
var Dh = xc(Wd, rw, sh.S ? sh.S() : sh.call(null));
he = new Kh();
Lh(wi, function(a, b) {
  a = r(a) ? 5 : 20;
  var c = b.length > a ? '..."' : '"';
  return "" + Z.i('"') + Z.i(b.substring(0, si.j(a, b.length))) + Z.i(c);
});
Lh(xi, function(a, b) {
  return "" + Z.i(b);
});
Lh(A, function() {
  return "<indexed seq>";
});
Lh(Af, function() {
  return "<map seq>";
});
Lh(Zf, function() {
  return "<map seq>";
});
Lh(ud, function() {
  return "<cons>";
});
Lh(xd, function() {
  return "<lazy seq>";
});
Lh(vi, function() {
  return "nil";
});
Lh(zi, function(a, b) {
  return ui(a, b, "(", ")");
});
Lh(Ai, function(a, b) {
  var c = H(b), d = r(a) ? 0 : c;
  b = Od(ze, te(d, b));
  return ui(a, b, "{", c > d ? "...}" : "}");
});
Lh(Bi, function(a, b) {
  return ui(a, b, "#{", "}");
});
Lh(yi, function(a, b) {
  return ui(a, b, "[", "]");
});
Lh(Jh, function(a, b) {
  return ah(M([qa(b)]));
});
var $i = /^([-+]?)(?:(0)|([1-9][0-9]*)|0[xX]([0-9A-Fa-f]+)|0([0-7]+)|([1-9][0-9]?)[rR]([0-9A-Za-z]+)|0[0-9]+)(N)?$/;
var bj = /([-+]?[0-9]+)\/([0-9]+)/;
var aj = /([-+]?[0-9]+(\.[0-9]*)?([eE][-+]?[0-9]+)?)(M)?/;
var Tj = /* @__PURE__ */ __name(function Tj2(a) {
  for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
  else break;
  return Tj2.J(arguments[0], 1 < c.length ? new A(c.slice(1), 0, null) : null);
}, "Tj");
Tj.J = function(a) {
  for (; ; ) {
    var b = a.Ab(null);
    if ("\n" === b || "\n" === b || b == null) break;
  }
  return a;
};
Tj.aa = 1;
Tj.W = function(a) {
  var b = C(a);
  a = G(a);
  return this.J(b, a);
};
new ma();
var ak = (function() {
  var a = new W(null, 13, 5, X, [null, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], null), b = new W(null, 13, 5, X, [null, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], null);
  return function(c, d) {
    return Q(r(d) ? b : a, c);
  };
})();
var Zj = /(\d\d\d\d)(?:-(\d\d)(?:-(\d\d)(?:[T](\d\d)(?::(\d\d)(?::(\d\d)(?:[.](\d+))?)?)?)?)?)?(?:[Z]|([-+])(\d\d):(\d\d))?/;
var dk = qe(null);
var ck = qe(pg(M([new Y(null, 4, [sw, function(a) {
  if (typeof a === "string") {
    var b = bk(a);
    if (r(b)) {
      a = N(b, 0, null);
      var c = N(b, 1, null), d = N(b, 2, null), e = N(b, 3, null), f = N(b, 4, null), g = N(
        b,
        5,
        null
      ), h = N(b, 6, null);
      b = N(b, 7, null);
      b = new Date(Date.UTC(a, c - 1, d, e, f, g, h) - b * 60 * 1e3);
    } else throw Error("Unrecognized date/time syntax: " + Z.i(a));
    return b;
  }
  throw Error("Instance literal expects a string for its timestamp.");
}, dw, function(a) {
  if (typeof a === "string") return new Oh(a.toLowerCase());
  throw Error("UUID literal expects a string as its representation.");
}, pw, function(a) {
  if (Jc(a)) return Gf.j(Yv, a);
  throw Error("Queue literal expects a vector for its elements.");
}, cw, function(a) {
  if (Jc(a)) {
    var b = [];
    a = B(a);
    for (var c = null, d = 0, e = 0; ; ) if (e < d) {
      var f = c.na(null, e);
      b.push(f);
      e += 1;
    } else if (a = B(a)) c = a, Kc(c) ? (a = xb(c), e = yb(c), c = a, d = H(a), a = e) : (a = C(c), b.push(a), a = G(c), c = null, d = 0), e = 0;
    else break;
    return b;
  }
  if (Hc(a)) {
    b = {};
    a = B(a);
    c = null;
    for (e = d = 0; ; ) if (e < d) {
      var g = c.na(null, e);
      f = N(g, 0, null);
      g = N(g, 1, null);
      var h = b;
      f = vg(f);
      h[f] = g;
      e += 1;
    } else if (a = B(a)) Kc(a) ? (d = xb(a), a = yb(a), c = d, d = H(d)) : (d = C(a), c = N(d, 0, null), d = N(d, 1, null), e = b, c = vg(c), e[c] = d, a = G(a), c = null, d = 0), e = 0;
    else break;
    return b;
  }
  throw Error("JS literal expects a vector or map containing only string or unqualified keyword keys");
}], null), Wd])));
var tk = new Y(null, 1, [uk, 1], null);
var gl = new W(null, 12, 5, X, [
  new Y(null, 5, [el, Et, dl, "/v1/inboxes", sl, vl, rv, uw, Mu, "\u5165\u5834\u3002PoW \u3068 bot challenge \u306F host \u5074\u306E\u6A5F\u69CB"], null),
  new Y(null, 4, [el, Dv, dl, "/v1/inboxes/{inbox}", sl, wl, rv, kw], null),
  new Y(null, 6, [el, gw, dl, "/v1/inboxes/{inbox}", sl, ok, rv, Fw, mw, true, Mu, "\u89E3\u653E\u7D4C\u8DEF\u3002\u3053\u308C\u304C\u7121\u3044\u3068\u3001\u9375\u3092\u5931\u3063\u305F\u7BB1\u304C origin \u306E\u67A0\u3092\u5360\u6709\u3057\u305F\u307E\u307E\u8AB0\u3082\u52D5\u304B\u305B\u306A\u3044"], null),
  new Y(null, 6, [el, Et, dl, "/v1/inboxes/{inbox}/keys/rotate", sl, ok, rv, bw, mw, true, Mu, "\u9375\u3092\u5931\u3063\u3066\u3082\u56DE\u5FA9\u3067\u304D\u308B\u3002\u73FE\u5728\u306E\u9375\u3067\u8A8D\u53EF\u3059\u308B\u3068\u3001\u56DE\u5FA9\u304C\u8981\u308B\u5834\u9762\u3067\u3060\u3051\u4F7F\u3048\u306A\u3044"], null),
  new Y(null, 4, [el, Dv, dl, "/v1/inboxes/{inbox}/messages", sl, wl, rv, Cw], null),
  new Y(null, 5, [el, Dv, dl, "/v1/inboxes/{inbox}/messages/{msg}", sl, wl, rv, Gw, Mu, "\u672C\u6587\u306F kotobase \u306E content-addressed block\u3002\u5FDC\u7B54\u306B CID \u3092\u542B\u3081\u308B"], null),
  new Y(null, 4, [el, Dv, dl, "/v1/inboxes/{inbox}/threads", sl, wl, rv, qw], null),
  new Y(null, 5, [el, Et, dl, "/v1/inboxes/{inbox}/messages", sl, wl, rv, nw, Mu, "mailer \u306E :resend / :ses / :smtp \u306E\u3044\u305A\u308C\u304B\u3078\u3002Email Routing \u3067\u306F\u9001\u308C\u306A\u3044"], null),
  new Y(null, 6, [el, Et, dl, "/v1/inboxes/{inbox}/personas", sl, wl, rv, qn, mw, true, Mu, "\u76F8\u624B\u3054\u3068\u306E\u9854\u3002\u8AAD\u307F\u4E0A\u3052\u3089\u308C\u308B 4 \u8A9E\u306E\u30A2\u30C9\u30EC\u30B9\u3092 1 \u76F8\u624B\u306B 1 \u672C"], null),
  new Y(null, 6, [
    el,
    gw,
    dl,
    "/v1/personas/{address}",
    sl,
    wl,
    rv,
    zw,
    mw,
    true,
    Mu,
    "\u305D\u306E 1 \u672C\u3060\u3051\u6B62\u3081\u308B\u3002\u672C\u4F53\u3082\u4ED6\u306E\u9854\u3082\u751F\u304D\u305F\u307E\u307E"
  ], null),
  new Y(null, 6, [el, Dv, dl, "/v1/personas/{address}/senders", sl, wl, rv, ww, mw, true, Mu, "\u8AB0\u304B\u3089\u5C4A\u3044\u305F\u304B\u3002\u60F3\u5B9A\u5916\u306E\u5DEE\u51FA\u4EBA\u306F\u3001\u305D\u306E\u30A2\u30C9\u30EC\u30B9\u304C\u6F0F\u308C\u305F\u304B\u58F2\u3089\u308C\u305F\u8A3C\u62E0\u306B\u306A\u308A\u3046\u308B"], null),
  new Y(null, 4, [el, Et, dl, "/v1/inboxes/{inbox}/webhooks", sl, wl, rv, fw], null)
], null);
var Hv = new Y(null, 8, [yl, 401, zl, 401, Al, 401, Bl, 401, Cl, 401, Gl, 401, yv, 403, Hl, 500], null);
var Or = new W(null, 4, 5, X, [1, 85, 18, 32], null);
var xp = Gd(ed(function(a, b, c) {
  return tb(a, c, b);
}, qb(Wd), bf("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz")));
var zp = new W(null, 2, 5, X, [237, 1], null);
var Gp = new Y(null, 6, [Op, 1, Vr, Dw, Wr, Bw, qq, vw, Kp, 4194304, lw, 0], null);
var Vp = {};
var Tp = {};
var Up = [];
Wp.cache = {};
Wp.resolve = function(a) {
  return a;
};
Wp.exportCopy = function(a, b) {
  var c = {};
  a = a.exports;
  for (let d in b) d == "default" || d in a || d in c || (c[d] = { enumerable: true, get: /* @__PURE__ */ __name(function() {
    return b[d];
  }, "get") });
  Object.defineProperties(a, c);
};
Wp.esmDefault = function(a) {
  return a && a.__esModule ? a : { "default": a };
};
Wp.dynamic = function(a) {
  return Promise.resolve().then(function() {
    return Wp(a);
  });
};
Wp(6, {});
var Hw = /* @__PURE__ */ __name(function Hw2(a) {
  for (var c = [], d = arguments.length, e = 0; ; ) if (e < d) c.push(arguments[e]), e += 1;
  else break;
  return Hw2.J(0 < c.length ? new A(c.slice(0), 0, null) : null);
}, "Hw");
Hw.J = function(a) {
  var b = cd(Cm, V.j(function(d) {
    return d.length;
  }, a)), c = new Uint8Array(b);
  ta(function(d, e) {
    c.set(e, d);
    return d + e.length;
  }, 0, a);
  return c;
};
Hw.aa = 0;
Hw.W = function(a) {
  return this.J(B(a));
};
var $p = /* @__PURE__ */ __name(function $p2(a, b, c, d, e, f) {
  return c > d ? Promise.resolve(Od(Hw, f)) : Yp(a, Hw.J(M([e, b, new Uint8Array([c])]))).then(function(h) {
    var l = c + 1, n = R.j(f, h);
    return $p2.Fa ? $p2.Fa(a, b, l, d, h, n) : $p2.call(null, a, b, l, d, h, n);
  });
}, "$p");
var cq = Wp(18, {});
var jq = new TextEncoder();
var Bq = Gf.j(Wd, me(function(a, b) {
  return new W(null, 2, 5, X, [b, a], null);
}, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"));
var Dq = Gf.j(Wd, me(function(a, b) {
  return new W(null, 2, 5, X, [b, a], null);
}, "0123456789abcdef"));
var Jq = new rg(null, new Y(null, 8, ["ascii", null, "8859-1", null, "us-ascii", null, "latin-1", null, "utf8", null, "utf-8", null, "iso-8859-1", null, "latin1", null], null), null);
var Oq = /=\?([^?]+)\?([BbQq])\?([^?]*)\?=/;
var tr = /* @__PURE__ */ __name(function tr2(a) {
  return S(a, Ae(tr2, M([or.i(a)])));
}, "tr");
var Tr = /* @__PURE__ */ __name(function Tr2(a) {
  if (Hc(a)) {
    var c = {};
    a = B(a);
    for (var d = null, e = 0, f = 0; ; ) if (f < e) {
      var g = d.na(null, f), h = N(g, 0, null);
      g = N(g, 1, null);
      c[Sr(h)] = Tr2.i ? Tr2.i(g) : Tr2.call(null, g);
      f += 1;
    } else if (a = B(a)) Kc(a) ? (e = xb(a), a = yb(a), d = e, e = H(e)) : (e = C(a), d = N(e, 0, null), e = N(e, 1, null), c[Sr(d)] = Tr2.i ? Tr2.i(e) : Tr2.call(null, e), a = G(a), d = null, e = 0), f = 0;
    else break;
    return c;
  }
  return Gc(a) ? Uc(V.j(Tr2, a)) : a instanceof T ? Sr(a) : a;
}, "Tr");
var as = /^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/i;
var at = new rg(null, new Y(null, 3, [Nt, null, Ht, null, Oo, null], null), null);
var Ct = new Y(null, 3, [Oo, new rg(null, new Y(null, 3, ["net/fetch", null, "secrets/get:resend-api-key", null, "mail/send", null], null), null), Ht, new rg(null, new Y(null, 3, ["secrets/get:smtp-credentials", null, "smtp/send", null, "mail/send", null], null), null), Nt, new rg(null, new Y(null, 3, ["secrets/get:aws-credentials", null, "mail/send", null, "aws/ses-send", null], null), null)], null);
var Ku = (function(a, b) {
  var c = U(b);
  b = Q(c, nk);
  c = xc(c, Ew, 3);
  a = bf(a);
  return new Y(null, 7, [jw, "word-id.vocabulary.v1", ow, b, Gm, a, zm, H(a), ym, c, xw, Gf.j(Wd, me(function(d, e) {
    return new W(null, 2, 5, X, [e, d], null);
  }, a)), aw, Gf.u(Wd, Tv.j(Be(function(d) {
    return 4 <= H(d);
  }), le(function(d, e) {
    return new W(null, 2, 5, X, [e.substring(0, 4), d], null);
  })), a)], null);
})(Ye(
  "abacus abalone abbey acacia accord acorn adobe agate agile airy alcove alder alert algae almanac almond aloe alpaca alpine amber amble anchor ancient angle annex anthem antique antler apple apricot apron arbor arch arena arid ascend aspen asphalt astute atlas atrium attic auger august aurora autumn avenue aviary avocado axle azalea azure baboon badger bagel baker ballad balmy bamboo banana banjo bank banner bargain barley barn barrow basalt basil basket bastion bazaar beach beagle beam bearing beaver beet beige belfry bell berry beryl bevel birch biscuit bishop bison bistro bitter black blaze bloom blossom blotter boar bobbin bobcat bolster bolt bone bonnet border boreal borough bough boulder bound bowl bracket braid brake branch bread breeze bridge brief brigade brittle bronze brook broth brow bucket buffalo bugle bunting buoyant bureau bush butte buzzard cabin caboose cactus cadence cairn cake calcium calico camel candid canoe canter canvas canyon captain carafe carbon cargo caribou carmine carp carve cascade cashew castle catfish catwalk cavalry cedar celery cellar cement century ceramic chafer chalice chamber channel chapel chard cheek cherry chilly chime chisel chorus chrome chutney cicada circle cistern citadel citron city clam clasp clear clever cliff climb clinic clipper closet clove cluster coach coarse coast cobalt cobble cocoa coffee coil cold coleus collie cologne comet compact concord conduit copper coral core cosmos cottage cougar council coupon courier cowrie cozy crab cracker craggy crane crater crayon crepe cricket crimson crumpet crystal cube cuckoo cupola curator curd curious currant curtain cushion cutlass cuttle cyan cycle cymbal cypress daisy dark date dawn decade deck deep denim dense derrick descend desert detour dexter diamond dimple dinghy diorama distant dive docile dolphin dome domino donkey doorway dossier double dozen drawer dresser drift drill drizzle drum dune dusk dynamo eager early earnest earth east eaves ebony echo eclair eclipse edge effigy egret elastic elbow elegant elixir emblem enamel enclave endless envoy epoch equinox escort etching eternal etude evening exodus eyelet fable faint falcon farmer fathom fedora feral fern fiber fiddle field fiesta filbert file finch fisher fissure fixture flame flannel flask fleece float floral flow flurry flute foot ford forge forum forward fossil fragile freight fresco frieze frigate frog frost frozen fuchsia fugue funnel furnace fusion gala galleon gambit gannet garlic gateway gather gauze gazebo gear gecko gesture geyser gherkin gibbon gimlet giraffe glacier gleam glide glimmer glisten glossy goat golden gong goose gopher granary grape grassy gray grease green gritty grommet grotto grouper guava gudgeon guild guitar gulf gully guppy gypsum haddock hail halibut hallway hamlet hammer hare harmony harrier harvest hatchet hawk hazel heath heavy heel helix helm hemp herald heron herring hickory hide hill hinge hippo honest hoopoe horizon horn horse hostel hour humble humid hunter husky hyena ibex ibis immense impala indigo inlet inward iron island jackal jade jagged jaguar january jasmine jasper jetty joist jolly jostle journal jubilee juice juniper jute kale kayak keen keeper kelp kestrel kettle khaki kiln kimono kindle kite kiwi knee knit koala koto kumquat lacquer ladle lagoon lamb lamprey landing lane lantern larva lash lasso latch lattice laurel leaf leather ledger leech leek legend legume lemur lens lentil leopard lettuce library lichen lilac lily limbo lime limpet linden linnet lion lively lizard llama loam lobster locket lodge loft logical lonely lotus lounge lozenge lunar lynx lyre lyric macaw magenta magnet maize mallard malt manatee mango manor mansion maple marble margin marina market marmot maroon marten marvel mason master matrix matte mauve medley mellow melody mentor mercury mesa meteor midday midst milk miller mingle minnow mint mirror modern mohair mole molten moment monday month moon morning morsel mortar mosaic moss muffin mullet murky murmur museum mussel mustard mystic narwhal navy nebula nectar needle nestle nickel nimble nomad noodle north nose novel nutmeg nylon oasis oboe ocean ocelot octave okapi okra olive omelet onion onyx opal opulent orange orbit orca orchard organ otter outpost outward ovation oyster paddle pageant palace pallid palm pancake panda panther papaya papyrus parable parlor parsley passage pastel path peacock peanut pearl pebble pecan pedal pelican pennant peony pepper perch petite petrel petunia piano piccolo pier pigeon pigment pike pillar pink piston pitch placid plaice planet plaque playful plaza pledge pliant pliers plum plunge polar polish pollen pond poppy porous portal potato pottery prairie prawn prelude prism promise prudent pulley pulse puma pumice pumpkin pungent purple puzzle pyramid quail quarry quay quest quill quince quirk quiver quota rabbit radiant railway rain raisin ranger rapid raven ravine recent record reed refined refrain regatta relic reserve resin restful revolve rhino rhythm rice ripple ritual river road robin robust rock roomy rooster rope rosary rosy rotate route ruby rudder rugged runway russet rustic sage sailor salad salmon salty sardine satin savanna savory sawdust scale scarf scatter scholar scout screw scroll scythe seal season seaweed sequoia serene sextant shadow shallot shark sheep shimmer shin shoal shop shore shovel shower shrike shrub shuttle sickle sienna sieve sigil silicon silken silo silver sincere siskin sitar skiff skillet skink slab sled sleet slender slope sloth slug smell smile smithy smoke smooth snail snapper snow society sodium sofa sonata soup south spade spaniel sparkle sphere spider spinach spiral splash sponge spoon spray spring sprout spruce squall squid stable stadium steel stem steppe stern stipple stitch stone stork strait stream stride stucco student sturdy subway sudden sugar summer sunday sunlit sunny sunset supple surf surge surplus swallow swamp swift swine syrup tabor tadpole tall tangy tapir taste teacher temper tench tender termite terrace textile theater thick thigh thimble thrift thrush thumb thunder thyme tiger timber tinsel tiny tire today token tomato tongs topaz topple torch toucan tower town trail trawler treaty tree trellis tribute trickle triple trophy trout truffle trunk tuba tuesday tugboat tumbler tundra turbot tureen turkey turnip turret tweed twig twirl twist typhoon umpire unfold upland upward urban urchin utopia valve vanilla vault vector vellum velvet veneer veranda verse vibrant villa vine vintage violet vivid voice voyage wafer waffle wagon walnut walrus waltz warbler warm wasp wave weevil west whale wheat whelk whim whirl whisk white wicker wild willow windy winter wisdom wolf wood wren wrist xenon yacht yeoman yodel yonder zebra zenith zephyr zigzag zinc zipper".split(" "),
  true
), new Y(null, 2, [nk, "english-1021", Ew, 3], null));
var Iw;
var Jw = process.env.MAIL_DOMAIN;
Iw = r(Jw) ? Jw : "mail.itonami.cloud";
var up = /* @__PURE__ */ __name(function up2(a) {
  switch (arguments.length) {
    case 1:
      return up2.i(arguments[0]);
    case 2:
      return up2.j(arguments[0], arguments[1]);
    default:
      throw Error(["Invalid arity: ", arguments.length].join(""));
  }
}, "up");
up.i = function(a) {
  return up.j(a, null);
};
up.j = function(a, b) {
  var c = a.getReader(), d = [], e = qe(0);
  return (/* @__PURE__ */ __name(function g() {
    return c.read().then(function(h) {
      if (r(h.done)) return ku(bf(M(d)));
      h = new Uint8Array(h.value);
      var l = yh.u(e, Cm, h.length);
      if (r(r(b) ? l > b : b)) return c.cancel("message too large").then(function() {
        throw Error("message exceeds size limit");
      });
      d.push(h);
      return g();
    });
  }, "g"))();
};
up.aa = 2;
var pv = ig([qw, ww, fw, bw, qn, Fw, Cw, uw, kw, Gw, zw, nw], [function(a) {
  a = U(a);
  a = Q(a, Rl);
  return Promise.resolve(iu(501, yw, M([new Y(null, 2, [Mu, "\u30B9\u30EC\u30C3\u30C9\u306F References / In-Reply-To \u304B\u3089\u7D44\u3080\u3002\u305D\u308C\u306F\u5C01\u306E\u4E2D\u306B\u3042\u308A\u3001\u30B5\u30FC\u30D3\u30B9\u304C\u8AAD\u3081\u308B\u3088\u3046\u306B\u3059\u308B\u3053\u3068\u306F\u5E73\u6587\u3067\u6301\u3064\u3053\u3068\u3068\u540C\u3058\u3002messages \u3092\u958B\u3044\u305F client \u304C\u7D44\u3080", Rl, a], null)])));
}, function(a) {
  a = U(a);
  var b = Q(a, wv), c = Q(a, fl);
  a = Promise;
  var d = a.resolve;
  c = Tn(Xn.i(c));
  b = gn(Vn.i(b), c);
  if (pa(b)) c = ju(404, iw);
  else {
    var e = In.i(b);
    var f = Gn.i(b);
    f = Vc(Rc, f);
    c = hu(200, new Y(
      null,
      5,
      [pp, true, Xn, c, jn, e, ew, bf(f), Mu, "\u3053\u306E\u9854\u306F " + Z.i(In.i(b)) + " \u306E\u305F\u3081\u306B\u4F5C\u3063\u305F\u3002\u305D\u308C\u4EE5\u5916\u306E\u5DEE\u51FA\u4EBA\u306F\u3001\u6F0F\u308C\u305F\u304B\u58F2\u3089\u308C\u305F\u304B\u306E\u8A3C\u62E0\u306B\u306A\u308A\u3046\u308B"],
      null
    ));
  }
  return d.call(a, c);
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  var c = Q(b, wv), d = Q(b, Rl);
  b = Q(b, er);
  return nv(a, c, d, b);
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  var c = Q(b, wv), d = Q(b, Un), e = Q(b, Rl);
  b = Q(b, sq);
  return Xu(a, c, d, e, b);
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  var c = Q(b, wv), d = Q(b, Un), e = Q(b, Rl);
  b = Q(b, er);
  return jv(a, c, d, e, b);
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  var c = Q(b, wv), d = Q(b, Un), e = Q(b, Rl);
  b = Q(b, sq);
  return Vu(a, c, d, e, b);
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  b = Q(b, Rl);
  return Zu(a, b);
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  b = Q(b, er);
  return Tu(a, b);
}, function(a) {
  var b = U(a);
  a = Q(b, wv);
  var c = Q(b, Un), d = Q(b, Rl);
  b = Promise;
  var e = b.resolve;
  c = hk(c, d);
  a = hu(200, new Y(null, 8, [pp, true, Rl, d, Xn, Xn.i(a), Uu, vg(lk.i(c)), Ru, Kk.i(c), Aw, Lk.i(c), hw, Fe(Cn, en(Vn.i(a), Jk.i(c))), uu, bf(uu.i(a))], null));
  return e.call(b, a);
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  var c = Q(b, Rl);
  b = Q(b, fl);
  return bv(a, c, tw.i(b));
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  var c = Q(b, wv), d = Q(b, Rl);
  b = Q(b, fl);
  return kv(a, c, d, Tn(Xn.i(b)));
}, function(a) {
  var b = U(a);
  a = Q(b, vv);
  var c = Q(b, wv), d = Q(b, Un), e = Q(b, Rl), f = Q(b, pk);
  b = Q(b, er);
  return hv(a, c, d, e, f, b);
}]);
var worker_default = { email: /* @__PURE__ */ __name(function(a, b) {
  return Hu(a, b);
}, "email"), fetch: /* @__PURE__ */ __name(function(a, b) {
  return Kv(a, b);
}, "fetch") };
export {
  $APP,
  worker_default as default,
  shadow$provide
};
//# sourceMappingURL=worker.js.map
