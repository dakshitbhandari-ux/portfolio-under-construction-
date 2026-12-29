/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Re = "srgb", is = "srgb-linear", Gr = "linear", ge = "srgb";
const Vo = "300 es";
class ss {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const i = this._listeners[t];
    if (i !== void 0) {
      const r = i.indexOf(e);
      r !== -1 && i.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const i = n.slice(0);
      for (let r = 0, a = i.length; r < a; r++)
        i[r].call(this, t);
      t.target = null;
    }
  }
}
const We = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], ca = Math.PI / 180, Xa = 180 / Math.PI;
function Qn() {
  const s = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (We[s & 255] + We[s >> 8 & 255] + We[s >> 16 & 255] + We[s >> 24 & 255] + "-" + We[t & 255] + We[t >> 8 & 255] + "-" + We[t >> 16 & 15 | 64] + We[t >> 24 & 255] + "-" + We[e & 63 | 128] + We[e >> 8 & 255] + "-" + We[e >> 16 & 255] + We[e >> 24 & 255] + We[n & 255] + We[n >> 8 & 255] + We[n >> 16 & 255] + We[n >> 24 & 255]).toLowerCase();
}
function ze(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function Yc(s, t) {
  return (s % t + t) % t;
}
function ha(s, t, e) {
  return (1 - e) * s + e * t;
}
function wn(s, t) {
  switch (t.constructor) {
    case Float32Array:
      return s;
    case Uint32Array:
      return s / 4294967295;
    case Uint16Array:
      return s / 65535;
    case Uint8Array:
      return s / 255;
    case Int32Array:
      return Math.max(s / 2147483647, -1);
    case Int16Array:
      return Math.max(s / 32767, -1);
    case Int8Array:
      return Math.max(s / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ve(s, t) {
  switch (t.constructor) {
    case Float32Array:
      return s;
    case Uint32Array:
      return Math.round(s * 4294967295);
    case Uint16Array:
      return Math.round(s * 65535);
    case Uint8Array:
      return Math.round(s * 255);
    case Int32Array:
      return Math.round(s * 2147483647);
    case Int16Array:
      return Math.round(s * 32767);
    case Int8Array:
      return Math.round(s * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
class at {
  constructor(t = 0, e = 0) {
    at.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, i = t.elements;
    return this.x = i[0] * e + i[3] * n + i[6], this.y = i[1] * e + i[4] * n + i[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(ze(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const n = Math.cos(e), i = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * i + t.x, this.y = r * i + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Xt {
  constructor(t, e, n, i, r, a, o, l, c) {
    Xt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c);
  }
  set(t, e, n, i, r, a, o, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = i, h[2] = o, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], p = n[5], v = n[8], g = i[0], m = i[3], f = i[6], w = i[1], S = i[4], M = i[7], I = i[2], C = i[5], R = i[8];
    return r[0] = a * g + o * w + l * I, r[3] = a * m + o * S + l * C, r[6] = a * f + o * M + l * R, r[1] = c * g + h * w + u * I, r[4] = c * m + h * S + u * C, r[7] = c * f + h * M + u * R, r[2] = d * g + p * w + v * I, r[5] = d * m + p * S + v * C, r[8] = d * f + p * M + v * R, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8];
    return e * a * h - e * o * c - n * r * h + n * o * l + i * r * c - i * a * l;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, d = o * l - h * r, p = c * r - a * l, v = e * u + n * d + i * p;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const g = 1 / v;
    return t[0] = u * g, t[1] = (i * c - h * n) * g, t[2] = (o * n - i * a) * g, t[3] = d * g, t[4] = (h * e - i * l) * g, t[5] = (i * r - o * e) * g, t[6] = p * g, t[7] = (n * l - c * e) * g, t[8] = (a * e - n * r) * g, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, i, r, a, o) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * a + c * o) + a + t,
      -i * c,
      i * l,
      -i * (-c * a + l * o) + o + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(ua.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(ua.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(ua.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      n,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let i = 0; i < 9; i++)
      if (e[i] !== n[i]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const ua = /* @__PURE__ */ new Xt();
function ac(s) {
  for (let t = s.length - 1; t >= 0; --t)
    if (s[t] >= 65535) return !0;
  return !1;
}
function Us(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function $c() {
  const s = Us("canvas");
  return s.style.display = "block", s;
}
const Ho = {};
function Cs(s) {
  s in Ho || (Ho[s] = !0, console.warn(s));
}
function Kc(s, t, e) {
  return new Promise(function(n, i) {
    function r() {
      switch (s.clientWaitSync(t, s.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case s.WAIT_FAILED:
          i();
          break;
        case s.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function Zc(s) {
  const t = s.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function jc(s) {
  const t = s.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const se = {
  enabled: !0,
  workingColorSpace: is,
  /**
   * Implementations of supported color spaces.
   *
   * Required:
   *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
   *	- whitePoint: reference white [ x y ]
   *	- transfer: transfer function (pre-defined)
   *	- toXYZ: Matrix3 RGB to XYZ transform
   *	- fromXYZ: Matrix3 XYZ to RGB transform
   *	- luminanceCoefficients: RGB luminance coefficients
   *
   * Optional:
   *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
   *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
   *
   * Reference:
   * - https://www.russellcottrell.com/photo/matrixCalculator.htm
   */
  spaces: {},
  convert: function(s, t, e) {
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === ge && (s.r = On(s.r), s.g = On(s.g), s.b = On(s.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (s.applyMatrix3(this.spaces[t].toXYZ), s.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === ge && (s.r = Qi(s.r), s.g = Qi(s.g), s.b = Qi(s.b))), s;
  },
  fromWorkingColorSpace: function(s, t) {
    return this.convert(s, this.workingColorSpace, t);
  },
  toWorkingColorSpace: function(s, t) {
    return this.convert(s, t, this.workingColorSpace);
  },
  getPrimaries: function(s) {
    return this.spaces[s].primaries;
  },
  getTransfer: function(s) {
    return s === "" ? Gr : this.spaces[s].transfer;
  },
  getLuminanceCoefficients: function(s, t = this.workingColorSpace) {
    return s.fromArray(this.spaces[t].luminanceCoefficients);
  },
  define: function(s) {
    Object.assign(this.spaces, s);
  },
  // Internal APIs
  _getMatrix: function(s, t, e) {
    return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
  },
  _getDrawingBufferColorSpace: function(s) {
    return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
  },
  _getUnpackColorSpace: function(s = this.workingColorSpace) {
    return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
  }
};
function On(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function Qi(s) {
  return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
const Wo = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Xo = [0.2126, 0.7152, 0.0722], qo = [0.3127, 0.329], Yo = /* @__PURE__ */ new Xt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), $o = /* @__PURE__ */ new Xt().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
se.define({
  [is]: {
    primaries: Wo,
    whitePoint: qo,
    transfer: Gr,
    toXYZ: Yo,
    fromXYZ: $o,
    luminanceCoefficients: Xo,
    workingColorSpaceConfig: { unpackColorSpace: Re },
    outputColorSpaceConfig: { drawingBufferColorSpace: Re }
  },
  [Re]: {
    primaries: Wo,
    whitePoint: qo,
    transfer: ge,
    toXYZ: Yo,
    fromXYZ: $o,
    luminanceCoefficients: Xo,
    outputColorSpaceConfig: { drawingBufferColorSpace: Re }
  }
});
let Li;
class Jc {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      Li === void 0 && (Li = Us("canvas")), Li.width = t.width, Li.height = t.height;
      const n = Li.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Li;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Us("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let a = 0; a < r.length; a++)
        r[a] = On(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(On(e[n] / 255) * 255) : e[n] = On(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Qc = 0;
class oc {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Qc++ }), this.uuid = Qn(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, i = this.data;
    if (i !== null) {
      let r;
      if (Array.isArray(i)) {
        r = [];
        for (let a = 0, o = i.length; a < o; a++)
          i[a].isDataTexture ? r.push(da(i[a].image)) : r.push(da(i[a]));
      } else
        r = da(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function da(s) {
  return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? Jc.getDataURL(s) : s.data ? {
    data: Array.from(s.data),
    width: s.width,
    height: s.height,
    type: s.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let th = 0;
class ke extends ss {
  constructor(t = ke.DEFAULT_IMAGE, e = ke.DEFAULT_MAPPING, n = 1001, i = 1001, r = 1006, a = 1008, o = 1023, l = 1009, c = ke.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: th++ }), this.uuid = Qn(), this.name = "", this.source = new oc(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new at(0, 0), this.repeat = new at(1, 1), this.center = new at(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Xt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== 300) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case 1e3:
          t.x = t.x - Math.floor(t.x);
          break;
        case 1001:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case 1e3:
          t.y = t.y - Math.floor(t.y);
          break;
        case 1001:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case 1002:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
ke.DEFAULT_IMAGE = null;
ke.DEFAULT_MAPPING = 300;
ke.DEFAULT_ANISOTROPY = 1;
class re {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    re.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = i;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, i) {
    return this.x = t, this.y = e, this.z = n, this.w = i, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, i = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * i + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * i + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * i + a[14] * r, this.w = a[3] * e + a[7] * n + a[11] * i + a[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, i, r;
    const l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], p = l[5], v = l[9], g = l[2], m = l[6], f = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - g) < 0.01 && Math.abs(v - m) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + g) < 0.1 && Math.abs(v + m) < 0.1 && Math.abs(c + p + f - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const S = (c + 1) / 2, M = (p + 1) / 2, I = (f + 1) / 2, C = (h + d) / 4, R = (u + g) / 4, P = (v + m) / 4;
      return S > M && S > I ? S < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(S), i = C / n, r = R / n) : M > I ? M < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(M), n = C / i, r = P / i) : I < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(I), n = R / r, i = P / r), this.set(n, i, r, e), this;
    }
    let w = Math.sqrt((m - v) * (m - v) + (u - g) * (u - g) + (d - h) * (d - h));
    return Math.abs(w) < 1e-3 && (w = 1), this.x = (m - v) / w, this.y = (u - g) / w, this.z = (d - h) / w, this.w = Math.acos((c + p + f - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class eh extends ss {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new re(0, 0, t, e), this.scissorTest = !1, this.viewport = new re(0, 0, t, e);
    const i = { width: t, height: e, depth: 1 };
    n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: 1006,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, n);
    const r = new ke(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    r.flipY = !1, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
    const a = n.count;
    for (let o = 0; o < a; o++)
      this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = !0;
    this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let i = 0, r = this.textures.length; i < r; i++)
        this.textures[i].image.width = t, this.textures[i].image.height = e, this.textures[i].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, i = t.textures.length; n < i; n++)
      this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new oc(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Mn extends eh {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class lc extends ke {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class nh extends ke {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Ns {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, a, o) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3];
    const d = r[a + 0], p = r[a + 1], v = r[a + 2], g = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = d, t[e + 1] = p, t[e + 2] = v, t[e + 3] = g;
      return;
    }
    if (u !== g || l !== d || c !== p || h !== v) {
      let m = 1 - o;
      const f = l * d + c * p + h * v + u * g, w = f >= 0 ? 1 : -1, S = 1 - f * f;
      if (S > Number.EPSILON) {
        const I = Math.sqrt(S), C = Math.atan2(I, f * w);
        m = Math.sin(m * C) / I, o = Math.sin(o * C) / I;
      }
      const M = o * w;
      if (l = l * m + d * M, c = c * m + p * M, h = h * m + v * M, u = u * m + g * M, m === 1 - o) {
        const I = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= I, c *= I, h *= I, u *= I;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, a) {
    const o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[a], d = r[a + 1], p = r[a + 2], v = r[a + 3];
    return t[e] = o * v + h * u + l * p - c * d, t[e + 1] = l * v + h * d + c * u - o * p, t[e + 2] = c * v + h * p + o * d - l * u, t[e + 3] = h * v - o * u - l * d - c * p, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, i) {
    return this._x = t, this._y = e, this._z = n, this._w = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, i = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), u = o(r / 2), d = l(n / 2), p = l(i / 2), v = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = d * h * u + c * p * v, this._y = c * p * u - d * h * v, this._z = c * h * v + d * p * u, this._w = c * h * u - d * p * v;
        break;
      case "YXZ":
        this._x = d * h * u + c * p * v, this._y = c * p * u - d * h * v, this._z = c * h * v - d * p * u, this._w = c * h * u + d * p * v;
        break;
      case "ZXY":
        this._x = d * h * u - c * p * v, this._y = c * p * u + d * h * v, this._z = c * h * v + d * p * u, this._w = c * h * u - d * p * v;
        break;
      case "ZYX":
        this._x = d * h * u - c * p * v, this._y = c * p * u + d * h * v, this._z = c * h * v - d * p * u, this._w = c * h * u + d * p * v;
        break;
      case "YZX":
        this._x = d * h * u + c * p * v, this._y = c * p * u + d * h * v, this._z = c * h * v - d * p * u, this._w = c * h * u - d * p * v;
        break;
      case "XZY":
        this._x = d * h * u - c * p * v, this._y = c * p * u - d * h * v, this._z = c * h * v + d * p * u, this._w = c * h * u + d * p * v;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, i = Math.sin(n);
    return this._x = t.x * i, this._y = t.y * i, this._z = t.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], i = e[4], r = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], u = e[10], d = n + o + u;
    if (d > 0) {
      const p = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / p, this._x = (h - l) * p, this._y = (r - c) * p, this._z = (a - i) * p;
    } else if (n > o && n > u) {
      const p = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / p, this._x = 0.25 * p, this._y = (i + a) / p, this._z = (r + c) / p;
    } else if (o > u) {
      const p = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / p, this._x = (i + a) / p, this._y = 0.25 * p, this._z = (l + h) / p;
    } else {
      const p = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - i) / p, this._x = (r + c) / p, this._y = (l + h) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(ze(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const i = Math.min(1, e / n);
    return this.slerp(t, i), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x, i = t._y, r = t._z, a = t._w, o = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + a * o + i * c - r * l, this._y = i * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - i * o, this._w = a * h - n * o - i * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, i = this._y, r = this._z, a = this._w;
    let o = a * t._w + n * t._x + i * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1)
      return this._w = a, this._x = n, this._y = i, this._z = r, this;
    const l = 1 - o * o;
    if (l <= Number.EPSILON) {
      const p = 1 - e;
      return this._w = p * a + e * this._w, this._x = p * n + e * this._x, this._y = p * i + e * this._y, this._z = p * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - e) * h) / c, d = Math.sin(e * h) / c;
    return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = i * u + this._y * d, this._z = r * u + this._z * d, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      i * Math.sin(t),
      i * Math.cos(t),
      r * Math.sin(e),
      r * Math.cos(e)
    );
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class b {
  constructor(t = 0, e = 0, n = 0) {
    b.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Ko.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Ko.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * i, this.y = r[1] * e + r[4] * n + r[7] * i, this.z = r[2] * e + r[5] * n + r[8] * i, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * i + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * i + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * i + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * i + r[14]) * a, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, i = this.z, r = t.x, a = t.y, o = t.z, l = t.w, c = 2 * (a * i - o * n), h = 2 * (o * e - r * i), u = 2 * (r * n - a * e);
    return this.x = e + l * c + a * u - o * h, this.y = n + l * h + o * c - r * u, this.z = i + l * u + r * h - a * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, i = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * i, this.y = r[1] * e + r[5] * n + r[9] * i, this.z = r[2] * e + r[6] * n + r[10] * i, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x, i = t.y, r = t.z, a = e.x, o = e.y, l = e.z;
    return this.x = i * l - r * o, this.y = r * a - n * l, this.z = n * o - i * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return fa.copy(this).projectOnVector(t), this.sub(fa);
  }
  reflect(t) {
    return this.sub(fa.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(ze(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, i = this.z - t.z;
    return e * e + n * n + i * i;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const i = Math.sin(e) * t;
    return this.x = i * Math.sin(n), this.y = Math.cos(e) * t, this.z = i * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = i, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const fa = /* @__PURE__ */ new b(), Ko = /* @__PURE__ */ new Ns();
class gi {
  constructor(t = new b(1 / 0, 1 / 0, 1 / 0), e = new b(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(mn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(mn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = mn.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
        for (let a = 0, o = r.count; a < o; a++)
          t.isMesh === !0 ? t.getVertexPosition(a, mn) : mn.fromBufferAttribute(r, a), mn.applyMatrix4(t.matrixWorld), this.expandByPoint(mn);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), rr.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), rr.copy(n.boundingBox)), rr.applyMatrix4(t.matrixWorld), this.union(rr);
    }
    const i = t.children;
    for (let r = 0, a = i.length; r < a; r++)
      this.expandByObject(i[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, mn), mn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(gs), ar.subVectors(this.max, gs), Fi.subVectors(t.a, gs), Ii.subVectors(t.b, gs), Ui.subVectors(t.c, gs), Xn.subVectors(Ii, Fi), qn.subVectors(Ui, Ii), ri.subVectors(Fi, Ui);
    let e = [
      0,
      -Xn.z,
      Xn.y,
      0,
      -qn.z,
      qn.y,
      0,
      -ri.z,
      ri.y,
      Xn.z,
      0,
      -Xn.x,
      qn.z,
      0,
      -qn.x,
      ri.z,
      0,
      -ri.x,
      -Xn.y,
      Xn.x,
      0,
      -qn.y,
      qn.x,
      0,
      -ri.y,
      ri.x,
      0
    ];
    return !pa(e, Fi, Ii, Ui, ar) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !pa(e, Fi, Ii, Ui, ar)) ? !1 : (or.crossVectors(Xn, qn), e = [or.x, or.y, or.z], pa(e, Fi, Ii, Ui, ar));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, mn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(mn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Dn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Dn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Dn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Dn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Dn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Dn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Dn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Dn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Dn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Dn = [
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b()
], mn = /* @__PURE__ */ new b(), rr = /* @__PURE__ */ new gi(), Fi = /* @__PURE__ */ new b(), Ii = /* @__PURE__ */ new b(), Ui = /* @__PURE__ */ new b(), Xn = /* @__PURE__ */ new b(), qn = /* @__PURE__ */ new b(), ri = /* @__PURE__ */ new b(), gs = /* @__PURE__ */ new b(), ar = /* @__PURE__ */ new b(), or = /* @__PURE__ */ new b(), ai = /* @__PURE__ */ new b();
function pa(s, t, e, n, i) {
  for (let r = 0, a = s.length - 3; r <= a; r += 3) {
    ai.fromArray(s, r);
    const o = i.x * Math.abs(ai.x) + i.y * Math.abs(ai.y) + i.z * Math.abs(ai.z), l = t.dot(ai), c = e.dot(ai), h = n.dot(ai);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o)
      return !1;
  }
  return !0;
}
const ih = /* @__PURE__ */ new gi(), vs = /* @__PURE__ */ new b(), ma = /* @__PURE__ */ new b();
class vi {
  constructor(t = new b(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : ih.setFromPoints(t).getCenter(n);
    let i = 0;
    for (let r = 0, a = t.length; r < a; r++)
      i = Math.max(i, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(i), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    vs.subVectors(t, this.center);
    const e = vs.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(vs, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (ma.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(vs.copy(t.center).add(ma)), this.expandByPoint(vs.copy(t.center).sub(ma))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Ln = /* @__PURE__ */ new b(), ga = /* @__PURE__ */ new b(), lr = /* @__PURE__ */ new b(), Yn = /* @__PURE__ */ new b(), va = /* @__PURE__ */ new b(), cr = /* @__PURE__ */ new b(), _a = /* @__PURE__ */ new b();
class ja {
  constructor(t = new b(), e = new b(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, Ln)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = Ln.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (Ln.copy(this.origin).addScaledVector(this.direction, e), Ln.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    ga.copy(t).add(e).multiplyScalar(0.5), lr.copy(e).sub(t).normalize(), Yn.copy(this.origin).sub(ga);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(lr), o = Yn.dot(this.direction), l = -Yn.dot(lr), c = Yn.lengthSq(), h = Math.abs(1 - a * a);
    let u, d, p, v;
    if (h > 0)
      if (u = a * l - o, d = a * o - l, v = r * h, u >= 0)
        if (d >= -v)
          if (d <= v) {
            const g = 1 / h;
            u *= g, d *= g, p = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * l) + c;
          } else
            d = r, u = Math.max(0, -(a * d + o)), p = -u * u + d * (d + 2 * l) + c;
        else
          d = -r, u = Math.max(0, -(a * d + o)), p = -u * u + d * (d + 2 * l) + c;
      else
        d <= -v ? (u = Math.max(0, -(-a * r + o)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), p = -u * u + d * (d + 2 * l) + c) : d <= v ? (u = 0, d = Math.min(Math.max(-r, -l), r), p = d * (d + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), p = -u * u + d * (d + 2 * l) + c);
    else
      d = a > 0 ? -r : r, u = Math.max(0, -(a * d + o)), p = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(ga).addScaledVector(lr, d), p;
  }
  intersectSphere(t, e) {
    Ln.subVectors(t.center, this.origin);
    const n = Ln.dot(this.direction), i = Ln.dot(Ln) - n * n, r = t.radius * t.radius;
    if (i > r) return null;
    const a = Math.sqrt(r - i), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, e) : this.at(o, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, i, r, a, o, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (n = (t.min.x - d.x) * c, i = (t.max.x - d.x) * c) : (n = (t.max.x - d.x) * c, i = (t.min.x - d.x) * c), h >= 0 ? (r = (t.min.y - d.y) * h, a = (t.max.y - d.y) * h) : (r = (t.max.y - d.y) * h, a = (t.min.y - d.y) * h), n > a || r > i || ((r > n || isNaN(n)) && (n = r), (a < i || isNaN(i)) && (i = a), u >= 0 ? (o = (t.min.z - d.z) * u, l = (t.max.z - d.z) * u) : (o = (t.max.z - d.z) * u, l = (t.min.z - d.z) * u), n > l || o > i) || ((o > n || n !== n) && (n = o), (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, Ln) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    va.subVectors(e, t), cr.subVectors(n, t), _a.crossVectors(va, cr);
    let a = this.direction.dot(_a), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    Yn.subVectors(this.origin, t);
    const l = o * this.direction.dot(cr.crossVectors(Yn, cr));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(va.cross(Yn));
    if (c < 0 || l + c > a)
      return null;
    const h = -o * Yn.dot(_a);
    return h < 0 ? null : this.at(h / a, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class ue {
  constructor(t, e, n, i, r, a, o, l, c, h, u, d, p, v, g, m) {
    ue.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c, h, u, d, p, v, g, m);
  }
  set(t, e, n, i, r, a, o, l, c, h, u, d, p, v, g, m) {
    const f = this.elements;
    return f[0] = t, f[4] = e, f[8] = n, f[12] = i, f[1] = r, f[5] = a, f[9] = o, f[13] = l, f[2] = c, f[6] = h, f[10] = u, f[14] = d, f[3] = p, f[7] = v, f[11] = g, f[15] = m, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new ue().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const e = this.elements, n = t.elements, i = 1 / Ni.setFromMatrixColumn(t, 0).length(), r = 1 / Ni.setFromMatrixColumn(t, 1).length(), a = 1 / Ni.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = a * h, p = a * u, v = o * h, g = o * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = p + v * c, e[5] = d - g * c, e[9] = -o * l, e[2] = g - d * c, e[6] = v + p * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const d = l * h, p = l * u, v = c * h, g = c * u;
      e[0] = d + g * o, e[4] = v * o - p, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = p * o - v, e[6] = g + d * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const d = l * h, p = l * u, v = c * h, g = c * u;
      e[0] = d - g * o, e[4] = -a * u, e[8] = v + p * o, e[1] = p + v * o, e[5] = a * h, e[9] = g - d * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const d = a * h, p = a * u, v = o * h, g = o * u;
      e[0] = l * h, e[4] = v * c - p, e[8] = d * c + g, e[1] = l * u, e[5] = g * c + d, e[9] = p * c - v, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const d = a * l, p = a * c, v = o * l, g = o * c;
      e[0] = l * h, e[4] = g - d * u, e[8] = v * u + p, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = p * u + v, e[10] = d - g * u;
    } else if (t.order === "XZY") {
      const d = a * l, p = a * c, v = o * l, g = o * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + g, e[5] = a * h, e[9] = p * u - v, e[2] = v * u - p, e[6] = o * h, e[10] = g * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(sh, t, rh);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return nn.subVectors(t, e), nn.lengthSq() === 0 && (nn.z = 1), nn.normalize(), $n.crossVectors(n, nn), $n.lengthSq() === 0 && (Math.abs(n.z) === 1 ? nn.x += 1e-4 : nn.z += 1e-4, nn.normalize(), $n.crossVectors(n, nn)), $n.normalize(), hr.crossVectors(nn, $n), i[0] = $n.x, i[4] = hr.x, i[8] = nn.x, i[1] = $n.y, i[5] = hr.y, i[9] = nn.y, i[2] = $n.z, i[6] = hr.z, i[10] = nn.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], p = n[13], v = n[2], g = n[6], m = n[10], f = n[14], w = n[3], S = n[7], M = n[11], I = n[15], C = i[0], R = i[4], P = i[8], T = i[12], y = i[1], L = i[5], V = i[9], k = i[13], q = i[2], et = i[6], $ = i[10], st = i[14], K = i[3], mt = i[7], xt = i[11], Pt = i[15];
    return r[0] = a * C + o * y + l * q + c * K, r[4] = a * R + o * L + l * et + c * mt, r[8] = a * P + o * V + l * $ + c * xt, r[12] = a * T + o * k + l * st + c * Pt, r[1] = h * C + u * y + d * q + p * K, r[5] = h * R + u * L + d * et + p * mt, r[9] = h * P + u * V + d * $ + p * xt, r[13] = h * T + u * k + d * st + p * Pt, r[2] = v * C + g * y + m * q + f * K, r[6] = v * R + g * L + m * et + f * mt, r[10] = v * P + g * V + m * $ + f * xt, r[14] = v * T + g * k + m * st + f * Pt, r[3] = w * C + S * y + M * q + I * K, r[7] = w * R + S * L + M * et + I * mt, r[11] = w * P + S * V + M * $ + I * xt, r[15] = w * T + S * k + M * st + I * Pt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], p = t[14], v = t[3], g = t[7], m = t[11], f = t[15];
    return v * (+r * l * u - i * c * u - r * o * d + n * c * d + i * o * p - n * l * p) + g * (+e * l * p - e * c * d + r * a * d - i * a * p + i * c * h - r * l * h) + m * (+e * c * u - e * o * p - r * a * u + n * a * p + r * o * h - n * c * h) + f * (-i * o * h - e * l * u + e * o * d + i * a * u - n * a * d + n * l * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const i = this.elements;
    return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = e, i[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], p = t[11], v = t[12], g = t[13], m = t[14], f = t[15], w = u * m * c - g * d * c + g * l * p - o * m * p - u * l * f + o * d * f, S = v * d * c - h * m * c - v * l * p + a * m * p + h * l * f - a * d * f, M = h * g * c - v * u * c + v * o * p - a * g * p - h * o * f + a * u * f, I = v * u * l - h * g * l - v * o * d + a * g * d + h * o * m - a * u * m, C = e * w + n * S + i * M + r * I;
    if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / C;
    return t[0] = w * R, t[1] = (g * d * r - u * m * r - g * i * p + n * m * p + u * i * f - n * d * f) * R, t[2] = (o * m * r - g * l * r + g * i * c - n * m * c - o * i * f + n * l * f) * R, t[3] = (u * l * r - o * d * r - u * i * c + n * d * c + o * i * p - n * l * p) * R, t[4] = S * R, t[5] = (h * m * r - v * d * r + v * i * p - e * m * p - h * i * f + e * d * f) * R, t[6] = (v * l * r - a * m * r - v * i * c + e * m * c + a * i * f - e * l * f) * R, t[7] = (a * d * r - h * l * r + h * i * c - e * d * c - a * i * p + e * l * p) * R, t[8] = M * R, t[9] = (v * u * r - h * g * r - v * n * p + e * g * p + h * n * f - e * u * f) * R, t[10] = (a * g * r - v * o * r + v * n * c - e * g * c - a * n * f + e * o * f) * R, t[11] = (h * o * r - a * u * r - h * n * c + e * u * c + a * n * p - e * o * p) * R, t[12] = I * R, t[13] = (h * g * i - v * u * i + v * n * d - e * g * d - h * n * m + e * u * m) * R, t[14] = (v * o * i - a * g * i - v * n * l + e * g * l + a * n * m - e * o * m) * R, t[15] = (a * u * i - h * o * i + h * n * l - e * u * l - a * n * d + e * o * d) * R, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z;
    return e[0] *= n, e[4] *= i, e[8] *= r, e[1] *= n, e[5] *= i, e[9] *= r, e[2] *= n, e[6] *= i, e[10] *= r, e[3] *= n, e[7] *= i, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, i));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e), i = Math.sin(e), r = 1 - n, a = t.x, o = t.y, l = t.z, c = r * a, h = r * o;
    return this.set(
      c * a + n,
      c * o - i * l,
      c * l + i * o,
      0,
      c * o + i * l,
      h * o + n,
      h * l - i * a,
      0,
      c * l - i * o,
      h * l + i * a,
      r * l * l + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, e, n, i, r, a) {
    return this.set(
      1,
      n,
      r,
      0,
      t,
      1,
      a,
      0,
      e,
      i,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const i = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, u = o + o, d = r * c, p = r * h, v = r * u, g = a * h, m = a * u, f = o * u, w = l * c, S = l * h, M = l * u, I = n.x, C = n.y, R = n.z;
    return i[0] = (1 - (g + f)) * I, i[1] = (p + M) * I, i[2] = (v - S) * I, i[3] = 0, i[4] = (p - M) * C, i[5] = (1 - (d + f)) * C, i[6] = (m + w) * C, i[7] = 0, i[8] = (v + S) * R, i[9] = (m - w) * R, i[10] = (1 - (d + g)) * R, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let r = Ni.set(i[0], i[1], i[2]).length();
    const a = Ni.set(i[4], i[5], i[6]).length(), o = Ni.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], gn.copy(this);
    const c = 1 / r, h = 1 / a, u = 1 / o;
    return gn.elements[0] *= c, gn.elements[1] *= c, gn.elements[2] *= c, gn.elements[4] *= h, gn.elements[5] *= h, gn.elements[6] *= h, gn.elements[8] *= u, gn.elements[9] *= u, gn.elements[10] *= u, e.setFromRotationMatrix(gn), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), d = (n + i) / (n - i);
    let p, v;
    if (o === 2e3)
      p = -(a + r) / (a - r), v = -2 * a * r / (a - r);
    else if (o === 2001)
      p = -a / (a - r), v = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = p, l[14] = v, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (a - r), d = (e + t) * c, p = (n + i) * h;
    let v, g;
    if (o === 2e3)
      v = (a + r) * u, g = -2 * u;
    else if (o === 2001)
      v = r * u, g = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -p, l[2] = 0, l[6] = 0, l[10] = g, l[14] = -v, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let i = 0; i < 16; i++)
      if (e[i] !== n[i]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
const Ni = /* @__PURE__ */ new b(), gn = /* @__PURE__ */ new ue(), sh = /* @__PURE__ */ new b(0, 0, 0), rh = /* @__PURE__ */ new b(1, 1, 1), $n = /* @__PURE__ */ new b(), hr = /* @__PURE__ */ new b(), nn = /* @__PURE__ */ new b(), Zo = /* @__PURE__ */ new ue(), jo = /* @__PURE__ */ new Ns();
class En {
  constructor(t = 0, e = 0, n = 0, i = En.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = i;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, i = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const i = t.elements, r = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], u = i[2], d = i[6], p = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(ze(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-ze(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(ze(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-ze(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, p), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(ze(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, p));
        break;
      case "XZY":
        this._z = Math.asin(-ze(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, p), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Zo.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Zo, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return jo.setFromEuler(this), this.setFromQuaternion(jo, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
En.DEFAULT_ORDER = "XYZ";
class cc {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let ah = 0;
const Jo = /* @__PURE__ */ new b(), Bi = /* @__PURE__ */ new Ns(), Fn = /* @__PURE__ */ new ue(), ur = /* @__PURE__ */ new b(), _s = /* @__PURE__ */ new b(), oh = /* @__PURE__ */ new b(), lh = /* @__PURE__ */ new Ns(), Qo = /* @__PURE__ */ new b(1, 0, 0), tl = /* @__PURE__ */ new b(0, 1, 0), el = /* @__PURE__ */ new b(0, 0, 1), nl = { type: "added" }, ch = { type: "removed" }, Oi = { type: "childadded", child: null }, xa = { type: "childremoved", child: null };
class Ae extends ss {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: ah++ }), this.uuid = Qn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ae.DEFAULT_UP.clone();
    const t = new b(), e = new En(), n = new Ns(), i = new b(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function a() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(r), n._onChange(a), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: i
      },
      modelViewMatrix: {
        value: new ue()
      },
      normalMatrix: {
        value: new Xt()
      }
    }), this.matrix = new ue(), this.matrixWorld = new ue(), this.matrixAutoUpdate = Ae.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new cc(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return Bi.setFromAxisAngle(t, e), this.quaternion.multiply(Bi), this;
  }
  rotateOnWorldAxis(t, e) {
    return Bi.setFromAxisAngle(t, e), this.quaternion.premultiply(Bi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Qo, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(tl, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(el, t);
  }
  translateOnAxis(t, e) {
    return Jo.copy(t).applyQuaternion(this.quaternion), this.position.add(Jo.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Qo, t);
  }
  translateY(t) {
    return this.translateOnAxis(tl, t);
  }
  translateZ(t) {
    return this.translateOnAxis(el, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Fn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? ur.copy(t) : ur.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), _s.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Fn.lookAt(_s, ur, this.up) : Fn.lookAt(ur, _s, this.up), this.quaternion.setFromRotationMatrix(Fn), i && (Fn.extractRotation(i.matrixWorld), Bi.setFromRotationMatrix(Fn), this.quaternion.premultiply(Bi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(nl), Oi.child = t, this.dispatchEvent(Oi), Oi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(ch), xa.child = t, this.dispatchEvent(xa), xa.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Fn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Fn.multiply(t.parent.matrixWorld)), t.applyMatrix4(Fn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(nl), Oi.child = t, this.dispatchEvent(Oi), Oi.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, i = this.children.length; n < i; n++) {
      const a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0)
        return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const i = this.children;
    for (let r = 0, a = i.length; r < a; r++)
      i[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(_s, t, oh), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(_s, lh, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, i = e.length; n < i; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const i = this.children;
      for (let r = 0, a = i.length; r < a; r++)
        i[r].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === !0 && (i.castShadow = !0), this.receiveShadow === !0 && (i.receiveShadow = !0), this.visible === !1 && (i.visible = !1), this.frustumCulled === !1 && (i.frustumCulled = !1), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (i.matrixAutoUpdate = !1), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.visibility = this._visibility, i.active = this._active, i.bounds = this._bounds.map((o) => ({
      boxInitialized: o.boxInitialized,
      boxMin: o.box.min.toArray(),
      boxMax: o.box.max.toArray(),
      sphereInitialized: o.sphereInitialized,
      sphereRadius: o.sphere.radius,
      sphereCenter: o.sphere.center.toArray()
    })), i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.geometryCount = this._geometryCount, i.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (i.boundingSphere = {
      center: i.boundingSphere.center.toArray(),
      radius: i.boundingSphere.radius
    }), this.boundingBox !== null && (i.boundingBox = {
      min: i.boundingBox.min.toArray(),
      max: i.boundingBox.max.toArray()
    }));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (i.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(t.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const l = o.shapes;
        if (Array.isArray(l))
          for (let c = 0, h = l.length; c < h; c++) {
            const u = l[c];
            r(t.shapes, u);
          }
        else
          r(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          o.push(r(t.materials, this.material[l]));
        i.material = o;
      } else
        i.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let o = 0; o < this.children.length; o++)
        i.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        i.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), d = a(t.skeletons), p = a(t.animations), v = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), p.length > 0 && (n.animations = p), v.length > 0 && (n.nodes = v);
    }
    return n.object = i, n;
    function a(o) {
      const l = [];
      for (const c in o) {
        const h = o[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const i = t.children[n];
        this.add(i.clone());
      }
    return this;
  }
}
Ae.DEFAULT_UP = /* @__PURE__ */ new b(0, 1, 0);
Ae.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const vn = /* @__PURE__ */ new b(), In = /* @__PURE__ */ new b(), Ma = /* @__PURE__ */ new b(), Un = /* @__PURE__ */ new b(), zi = /* @__PURE__ */ new b(), ki = /* @__PURE__ */ new b(), il = /* @__PURE__ */ new b(), ya = /* @__PURE__ */ new b(), Sa = /* @__PURE__ */ new b(), wa = /* @__PURE__ */ new b(), Ea = /* @__PURE__ */ new re(), Ta = /* @__PURE__ */ new re(), ba = /* @__PURE__ */ new re();
class un {
  constructor(t = new b(), e = new b(), n = new b()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), vn.subVectors(t, e), i.cross(vn);
    const r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, i, r) {
    vn.subVectors(i, e), In.subVectors(n, e), Ma.subVectors(t, e);
    const a = vn.dot(vn), o = vn.dot(In), l = vn.dot(Ma), c = In.dot(In), h = In.dot(Ma), u = a * c - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const d = 1 / u, p = (c * l - o * h) * d, v = (a * h - o * l) * d;
    return r.set(1 - p - v, v, p);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, Un) === null ? !1 : Un.x >= 0 && Un.y >= 0 && Un.x + Un.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, a, o, l) {
    return this.getBarycoord(t, e, n, i, Un) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Un.x), l.addScaledVector(a, Un.y), l.addScaledVector(o, Un.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, a) {
    return Ea.setScalar(0), Ta.setScalar(0), ba.setScalar(0), Ea.fromBufferAttribute(t, e), Ta.fromBufferAttribute(t, n), ba.fromBufferAttribute(t, i), a.setScalar(0), a.addScaledVector(Ea, r.x), a.addScaledVector(Ta, r.y), a.addScaledVector(ba, r.z), a;
  }
  static isFrontFacing(t, e, n, i) {
    return vn.subVectors(n, e), In.subVectors(t, e), vn.cross(In).dot(i) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, i) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[i]), this;
  }
  setFromAttributeAndIndices(t, e, n, i) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, i), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return vn.subVectors(this.c, this.b), In.subVectors(this.a, this.b), vn.cross(In).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return un.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return un.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return un.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return un.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return un.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, i = this.b, r = this.c;
    let a, o;
    zi.subVectors(i, n), ki.subVectors(r, n), ya.subVectors(t, n);
    const l = zi.dot(ya), c = ki.dot(ya);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Sa.subVectors(t, i);
    const h = zi.dot(Sa), u = ki.dot(Sa);
    if (h >= 0 && u <= h)
      return e.copy(i);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return a = l / (l - h), e.copy(n).addScaledVector(zi, a);
    wa.subVectors(t, r);
    const p = zi.dot(wa), v = ki.dot(wa);
    if (v >= 0 && p <= v)
      return e.copy(r);
    const g = p * c - l * v;
    if (g <= 0 && c >= 0 && v <= 0)
      return o = c / (c - v), e.copy(n).addScaledVector(ki, o);
    const m = h * v - p * u;
    if (m <= 0 && u - h >= 0 && p - v >= 0)
      return il.subVectors(r, i), o = (u - h) / (u - h + (p - v)), e.copy(i).addScaledVector(il, o);
    const f = 1 / (m + g + d);
    return a = g * f, o = d * f, e.copy(n).addScaledVector(zi, a).addScaledVector(ki, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const hc = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Kn = { h: 0, s: 0, l: 0 }, dr = { h: 0, s: 0, l: 0 };
function Aa(s, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s + (t - s) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s + (t - s) * 6 * (2 / 3 - e) : s;
}
class ht {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const i = t;
      i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Re) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, se.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = se.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, se.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = se.workingColorSpace) {
    if (t = Yc(t, 1), e = ze(e, 0, 1), n = ze(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Aa(a, r, t + 1 / 3), this.g = Aa(a, r, t), this.b = Aa(a, r, t - 1 / 3);
    }
    return se.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = Re) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const a = i[1], o = i[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              e
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setHSL(
              parseFloat(r[1]) / 360,
              parseFloat(r[2]) / 100,
              parseFloat(r[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = i[1], a = r.length;
      if (a === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e
        );
      if (a === 6)
        return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Re) {
    const n = hc[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = On(t.r), this.g = On(t.g), this.b = On(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Qi(t.r), this.g = Qi(t.g), this.b = Qi(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Re) {
    return se.fromWorkingColorSpace(Xe.copy(this), t), Math.round(ze(Xe.r * 255, 0, 255)) * 65536 + Math.round(ze(Xe.g * 255, 0, 255)) * 256 + Math.round(ze(Xe.b * 255, 0, 255));
  }
  getHexString(t = Re) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = se.workingColorSpace) {
    se.fromWorkingColorSpace(Xe.copy(this), e);
    const n = Xe.r, i = Xe.g, r = Xe.b, a = Math.max(n, i, r), o = Math.min(n, i, r);
    let l, c;
    const h = (o + a) / 2;
    if (o === a)
      l = 0, c = 0;
    else {
      const u = a - o;
      switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          l = (i - r) / u + (i < r ? 6 : 0);
          break;
        case i:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - i) / u + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = se.workingColorSpace) {
    return se.fromWorkingColorSpace(Xe.copy(this), e), t.r = Xe.r, t.g = Xe.g, t.b = Xe.b, t;
  }
  getStyle(t = Re) {
    se.fromWorkingColorSpace(Xe.copy(this), t);
    const e = Xe.r, n = Xe.g, i = Xe.b;
    return t !== Re ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Kn), this.setHSL(Kn.h + t, Kn.s + e, Kn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Kn), t.getHSL(dr);
    const n = ha(Kn.h, dr.h, e), i = ha(Kn.s, dr.s, e), r = ha(Kn.l, dr.l, e);
    return this.setHSL(n, i, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, i = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * i, this.g = r[1] * e + r[4] * n + r[7] * i, this.b = r[2] * e + r[5] * n + r[8] * i, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Xe = /* @__PURE__ */ new ht();
ht.NAMES = hc;
let hh = 0;
class ti extends ss {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: hh++ }), this.uuid = Qn(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ht(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  // onBeforeRender and onBeforeCompile only supported in WebGLRenderer
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const i = this[e];
        if (i === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        i && i.isColor ? i.set(n) : i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[e] = n;
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (n.blending = this.blending), this.side !== 0 && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== 204 && (n.blendSrc = this.blendSrc), this.blendDst !== 205 && (n.blendDst = this.blendDst), this.blendEquation !== 100 && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== 3 && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== 519 && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== 7680 && (n.stencilFail = this.stencilFail), this.stencilZFail !== 7680 && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== 7680 && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function i(r) {
      const a = [];
      for (const o in r) {
        const l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (e) {
      const r = i(t.textures), a = i(t.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const i = e.length;
      n = new Array(i);
      for (let r = 0; r !== i; ++r)
        n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class te extends ti {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new ht(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new En(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Pe = /* @__PURE__ */ new b(), fr = /* @__PURE__ */ new at();
class be {
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = 35044, this.updateRanges = [], this.gpuType = 1015, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let i = 0, r = this.itemSize; i < r; i++)
      this.array[t + i] = e.array[n + i];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        fr.fromBufferAttribute(this, e), fr.applyMatrix3(t), this.setXY(e, fr.x, fr.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Pe.fromBufferAttribute(this, e), Pe.applyMatrix3(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Pe.fromBufferAttribute(this, e), Pe.applyMatrix4(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Pe.fromBufferAttribute(this, e), Pe.applyNormalMatrix(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Pe.fromBufferAttribute(this, e), Pe.transformDirection(t), this.setXYZ(e, Pe.x, Pe.y, Pe.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = wn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ve(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = ve(e, this.array), n = ve(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), i = ve(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), i = ve(i, this.array), r = ve(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== 35044 && (t.usage = this.usage), t;
  }
}
class uc extends be {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class dc extends be {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class ae extends be {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let uh = 0;
const hn = /* @__PURE__ */ new ue(), Ca = /* @__PURE__ */ new Ae(), Gi = /* @__PURE__ */ new b(), sn = /* @__PURE__ */ new gi(), xs = /* @__PURE__ */ new gi(), Be = /* @__PURE__ */ new b();
class Se extends ss {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: uh++ }), this.uuid = Qn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (ac(t) ? dc : uc)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new Xt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return hn.makeRotationFromQuaternion(t), this.applyMatrix4(hn), this;
  }
  rotateX(t) {
    return hn.makeRotationX(t), this.applyMatrix4(hn), this;
  }
  rotateY(t) {
    return hn.makeRotationY(t), this.applyMatrix4(hn), this;
  }
  rotateZ(t) {
    return hn.makeRotationZ(t), this.applyMatrix4(hn), this;
  }
  translate(t, e, n) {
    return hn.makeTranslation(t, e, n), this.applyMatrix4(hn), this;
  }
  scale(t, e, n) {
    return hn.makeScale(t, e, n), this.applyMatrix4(hn), this;
  }
  lookAt(t) {
    return Ca.lookAt(t), Ca.updateMatrix(), this.applyMatrix4(Ca.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Gi).negate(), this.translate(Gi.x, Gi.y, Gi.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new ae(n, 3));
    } else {
      for (let n = 0, i = e.count; n < i; n++) {
        const r = t[n];
        e.setXYZ(n, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new gi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new b(-1 / 0, -1 / 0, -1 / 0),
        new b(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, i = e.length; n < i; n++) {
          const r = e[n];
          sn.setFromBufferAttribute(r), this.morphTargetsRelative ? (Be.addVectors(this.boundingBox.min, sn.min), this.boundingBox.expandByPoint(Be), Be.addVectors(this.boundingBox.max, sn.max), this.boundingBox.expandByPoint(Be)) : (this.boundingBox.expandByPoint(sn.min), this.boundingBox.expandByPoint(sn.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new vi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new b(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (sn.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          xs.setFromBufferAttribute(o), this.morphTargetsRelative ? (Be.addVectors(sn.min, xs.min), sn.expandByPoint(Be), Be.addVectors(sn.max, xs.max), sn.expandByPoint(Be)) : (sn.expandByPoint(xs.min), sn.expandByPoint(xs.max));
        }
      sn.getCenter(n);
      let i = 0;
      for (let r = 0, a = t.count; r < a; r++)
        Be.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(Be));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++)
            Be.fromBufferAttribute(o, c), l && (Gi.fromBufferAttribute(t, c), Be.add(Gi)), i = Math.max(i, n.distanceToSquared(Be));
        }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, i = e.normal, r = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new be(new Float32Array(4 * n.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let P = 0; P < n.count; P++)
      o[P] = new b(), l[P] = new b();
    const c = new b(), h = new b(), u = new b(), d = new at(), p = new at(), v = new at(), g = new b(), m = new b();
    function f(P, T, y) {
      c.fromBufferAttribute(n, P), h.fromBufferAttribute(n, T), u.fromBufferAttribute(n, y), d.fromBufferAttribute(r, P), p.fromBufferAttribute(r, T), v.fromBufferAttribute(r, y), h.sub(c), u.sub(c), p.sub(d), v.sub(d);
      const L = 1 / (p.x * v.y - v.x * p.y);
      isFinite(L) && (g.copy(h).multiplyScalar(v.y).addScaledVector(u, -p.y).multiplyScalar(L), m.copy(u).multiplyScalar(p.x).addScaledVector(h, -v.x).multiplyScalar(L), o[P].add(g), o[T].add(g), o[y].add(g), l[P].add(m), l[T].add(m), l[y].add(m));
    }
    let w = this.groups;
    w.length === 0 && (w = [{
      start: 0,
      count: t.count
    }]);
    for (let P = 0, T = w.length; P < T; ++P) {
      const y = w[P], L = y.start, V = y.count;
      for (let k = L, q = L + V; k < q; k += 3)
        f(
          t.getX(k + 0),
          t.getX(k + 1),
          t.getX(k + 2)
        );
    }
    const S = new b(), M = new b(), I = new b(), C = new b();
    function R(P) {
      I.fromBufferAttribute(i, P), C.copy(I);
      const T = o[P];
      S.copy(T), S.sub(I.multiplyScalar(I.dot(T))).normalize(), M.crossVectors(C, T);
      const L = M.dot(l[P]) < 0 ? -1 : 1;
      a.setXYZW(P, S.x, S.y, S.z, L);
    }
    for (let P = 0, T = w.length; P < T; ++P) {
      const y = w[P], L = y.start, V = y.count;
      for (let k = L, q = L + V; k < q; k += 3)
        R(t.getX(k + 0)), R(t.getX(k + 1)), R(t.getX(k + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new be(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let d = 0, p = n.count; d < p; d++)
          n.setXYZ(d, 0, 0, 0);
      const i = new b(), r = new b(), a = new b(), o = new b(), l = new b(), c = new b(), h = new b(), u = new b();
      if (t)
        for (let d = 0, p = t.count; d < p; d += 3) {
          const v = t.getX(d + 0), g = t.getX(d + 1), m = t.getX(d + 2);
          i.fromBufferAttribute(e, v), r.fromBufferAttribute(e, g), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), o.fromBufferAttribute(n, v), l.fromBufferAttribute(n, g), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(v, o.x, o.y, o.z), n.setXYZ(g, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
        }
      else
        for (let d = 0, p = e.count; d < p; d += 3)
          i.fromBufferAttribute(e, d + 0), r.fromBufferAttribute(e, d + 1), a.fromBufferAttribute(e, d + 2), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      Be.fromBufferAttribute(t, e), Be.normalize(), t.setXYZ(e, Be.x, Be.y, Be.z);
  }
  toNonIndexed() {
    function t(o, l) {
      const c = o.array, h = o.itemSize, u = o.normalized, d = new c.constructor(l.length * h);
      let p = 0, v = 0;
      for (let g = 0, m = l.length; g < m; g++) {
        o.isInterleavedBufferAttribute ? p = l[g] * o.data.stride + o.offset : p = l[g] * h;
        for (let f = 0; f < h; f++)
          d[v++] = c[p++];
      }
      return new be(d, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Se(), n = this.index.array, i = this.attributes;
    for (const o in i) {
      const l = i[o], c = t(l, n);
      e.setAttribute(o, c);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const l = [], c = r[o];
      for (let h = 0, u = c.length; h < u; h++) {
        const d = c[h], p = t(d, n);
        l.push(p);
      }
      e.morphAttributes[o] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      const c = a[o];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const l = this.parameters;
      for (const c in l)
        l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    const i = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, d = c.length; u < d; u++) {
        const p = c[u];
        h.push(p.toJSON(t.data));
      }
      h.length > 0 && (i[l] = h, r = !0);
    }
    r && (t.data.morphAttributes = i, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = {
      center: o.center.toArray(),
      radius: o.radius
    }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const i = t.attributes;
    for (const c in i) {
      const h = i[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [], u = r[c];
      for (let d = 0, p = u.length; d < p; d++)
        h.push(u[d].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const a = t.groups;
    for (let c = 0, h = a.length; c < h; c++) {
      const u = a[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const sl = /* @__PURE__ */ new ue(), oi = /* @__PURE__ */ new ja(), pr = /* @__PURE__ */ new vi(), rl = /* @__PURE__ */ new b(), mr = /* @__PURE__ */ new b(), gr = /* @__PURE__ */ new b(), vr = /* @__PURE__ */ new b(), Ra = /* @__PURE__ */ new b(), _r = /* @__PURE__ */ new b(), al = /* @__PURE__ */ new b(), xr = /* @__PURE__ */ new b();
class X extends Ae {
  constructor(t = new Se(), e = new te()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          const o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(i, t);
    const o = this.morphTargetInfluences;
    if (r && o) {
      _r.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], u = r[l];
        h !== 0 && (Ra.fromBufferAttribute(u, t), a ? _r.addScaledVector(Ra, h) : _r.addScaledVector(Ra.sub(e), h));
      }
      e.add(_r);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), pr.copy(n.boundingSphere), pr.applyMatrix4(r), oi.copy(t.ray).recast(t.near), !(pr.containsPoint(oi.origin) === !1 && (oi.intersectSphere(pr, rl) === null || oi.origin.distanceToSquared(rl) > (t.far - t.near) ** 2)) && (sl.copy(r).invert(), oi.copy(t.ray).applyMatrix4(sl), !(n.boundingBox !== null && oi.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, oi)));
  }
  _computeIntersections(t, e, n) {
    let i;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, p = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let v = 0, g = d.length; v < g; v++) {
          const m = d[v], f = a[m.materialIndex], w = Math.max(m.start, p.start), S = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
          for (let M = w, I = S; M < I; M += 3) {
            const C = o.getX(M), R = o.getX(M + 1), P = o.getX(M + 2);
            i = Mr(this, f, t, n, c, h, u, C, R, P), i && (i.faceIndex = Math.floor(M / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const v = Math.max(0, p.start), g = Math.min(o.count, p.start + p.count);
        for (let m = v, f = g; m < f; m += 3) {
          const w = o.getX(m), S = o.getX(m + 1), M = o.getX(m + 2);
          i = Mr(this, a, t, n, c, h, u, w, S, M), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let v = 0, g = d.length; v < g; v++) {
          const m = d[v], f = a[m.materialIndex], w = Math.max(m.start, p.start), S = Math.min(l.count, Math.min(m.start + m.count, p.start + p.count));
          for (let M = w, I = S; M < I; M += 3) {
            const C = M, R = M + 1, P = M + 2;
            i = Mr(this, f, t, n, c, h, u, C, R, P), i && (i.faceIndex = Math.floor(M / 3), i.face.materialIndex = m.materialIndex, e.push(i));
          }
        }
      else {
        const v = Math.max(0, p.start), g = Math.min(l.count, p.start + p.count);
        for (let m = v, f = g; m < f; m += 3) {
          const w = m, S = m + 1, M = m + 2;
          i = Mr(this, a, t, n, c, h, u, w, S, M), i && (i.faceIndex = Math.floor(m / 3), e.push(i));
        }
      }
  }
}
function dh(s, t, e, n, i, r, a, o) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(a, r, i, !0, o) : l = n.intersectTriangle(i, r, a, t.side === 0, o), l === null) return null;
  xr.copy(o), xr.applyMatrix4(s.matrixWorld);
  const c = e.ray.origin.distanceTo(xr);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: xr.clone(),
    object: s
  };
}
function Mr(s, t, e, n, i, r, a, o, l, c) {
  s.getVertexPosition(o, mr), s.getVertexPosition(l, gr), s.getVertexPosition(c, vr);
  const h = dh(s, t, e, n, mr, gr, vr, al);
  if (h) {
    const u = new b();
    un.getBarycoord(al, mr, gr, vr, u), i && (h.uv = un.getInterpolatedAttribute(i, o, l, c, u, new at())), r && (h.uv1 = un.getInterpolatedAttribute(r, o, l, c, u, new at())), a && (h.normal = un.getInterpolatedAttribute(a, o, l, c, u, new b()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = {
      a: o,
      b: l,
      c,
      normal: new b(),
      materialIndex: 0
    };
    un.getNormal(mr, gr, vr, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class _e extends Se {
  constructor(t = 1, e = 1, n = 1, i = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: i,
      heightSegments: r,
      depthSegments: a
    };
    const o = this;
    i = Math.floor(i), r = Math.floor(r), a = Math.floor(a);
    const l = [], c = [], h = [], u = [];
    let d = 0, p = 0;
    v("z", "y", "x", -1, -1, n, e, t, a, r, 0), v("z", "y", "x", 1, -1, n, e, -t, a, r, 1), v("x", "z", "y", 1, 1, t, n, e, i, a, 2), v("x", "z", "y", 1, -1, t, n, -e, i, a, 3), v("x", "y", "z", 1, -1, t, e, n, i, r, 4), v("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new ae(c, 3)), this.setAttribute("normal", new ae(h, 3)), this.setAttribute("uv", new ae(u, 2));
    function v(g, m, f, w, S, M, I, C, R, P, T) {
      const y = M / R, L = I / P, V = M / 2, k = I / 2, q = C / 2, et = R + 1, $ = P + 1;
      let st = 0, K = 0;
      const mt = new b();
      for (let xt = 0; xt < $; xt++) {
        const Pt = xt * L - k;
        for (let qt = 0; qt < et; qt++) {
          const ee = qt * y - V;
          mt[g] = ee * w, mt[m] = Pt * S, mt[f] = q, c.push(mt.x, mt.y, mt.z), mt[g] = 0, mt[m] = 0, mt[f] = C > 0 ? 1 : -1, h.push(mt.x, mt.y, mt.z), u.push(qt / R), u.push(1 - xt / P), st += 1;
        }
      }
      for (let xt = 0; xt < P; xt++)
        for (let Pt = 0; Pt < R; Pt++) {
          const qt = d + Pt + et * xt, ee = d + Pt + et * (xt + 1), J = d + (Pt + 1) + et * (xt + 1), lt = d + (Pt + 1) + et * xt;
          l.push(qt, ee, lt), l.push(ee, J, lt), K += 6;
        }
      o.addGroup(p, K, T), p += K, d += st;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _e(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function es(s) {
  const t = {};
  for (const e in s) {
    t[e] = {};
    for (const n in s[e]) {
      const i = s[e][n];
      i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = i.clone() : Array.isArray(i) ? t[e][n] = i.slice() : t[e][n] = i;
    }
  }
  return t;
}
function Ze(s) {
  const t = {};
  for (let e = 0; e < s.length; e++) {
    const n = es(s[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
function fh(s) {
  const t = [];
  for (let e = 0; e < s.length; e++)
    t.push(s[e].clone());
  return t;
}
function fc(s) {
  const t = s.getRenderTarget();
  return t === null ? s.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : se.workingColorSpace;
}
const Br = { clone: es, merge: Ze };
var ph = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, mh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Ee extends ti {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = ph, this.fragmentShader = mh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = es(t.uniforms), this.uniformsGroups = fh(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const i in this.uniforms) {
      const a = this.uniforms[i].value;
      a && a.isTexture ? e.uniforms[i] = {
        type: "t",
        value: a.toJSON(t).uuid
      } : a && a.isColor ? e.uniforms[i] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? e.uniforms[i] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? e.uniforms[i] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? e.uniforms[i] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? e.uniforms[i] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? e.uniforms[i] = {
        type: "m4",
        value: a.toArray()
      } : e.uniforms[i] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const i in this.extensions)
      this.extensions[i] === !0 && (n[i] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class pc extends Ae {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new ue(), this.projectionMatrix = new ue(), this.projectionMatrixInverse = new ue(), this.coordinateSystem = 2e3;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Zn = /* @__PURE__ */ new b(), ol = /* @__PURE__ */ new at(), ll = /* @__PURE__ */ new at();
class an extends pc {
  constructor(t = 50, e = 1, n = 0.1, i = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = i, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = Xa * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(ca * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Xa * 2 * Math.atan(
      Math.tan(ca * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets minTarget and maxTarget to the coordinates of the lower-left and upper-right corners of the view rectangle.
   */
  getViewBounds(t, e, n) {
    Zn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Zn.x, Zn.y).multiplyScalar(-t / Zn.z), Zn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(Zn.x, Zn.y).multiplyScalar(-t / Zn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, ol, ll), e.subVectors(ll, ol);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   */
  setViewOffset(t, e, n, i, r, a) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(ca * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * i / l, e -= a.offsetY * n / c, i *= a.width / l, n *= a.height / c;
    }
    const o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const Vi = -90, Hi = 1;
class gh extends Ae {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const i = new an(Vi, Hi, t, e);
    i.layers = this.layers, this.add(i);
    const r = new an(Vi, Hi, t, e);
    r.layers = this.layers, this.add(r);
    const a = new an(Vi, Hi, t, e);
    a.layers = this.layers, this.add(a);
    const o = new an(Vi, Hi, t, e);
    o.layers = this.layers, this.add(o);
    const l = new an(Vi, Hi, t, e);
    l.layers = this.layers, this.add(l);
    const c = new an(Vi, Hi, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, i, r, a, o, l] = e;
    for (const c of e) this.remove(c);
    if (t === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e)
      this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), p = t.getActiveMipmapLevel(), v = t.xr.enabled;
    t.xr.enabled = !1;
    const g = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, a), t.setRenderTarget(n, 2, i), t.render(e, o), t.setRenderTarget(n, 3, i), t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = g, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, d, p), t.xr.enabled = v, n.texture.needsPMREMUpdate = !0;
  }
}
class mc extends ke {
  constructor(t, e, n, i, r, a, o, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, super(t, e, n, i, r, a, o, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class vh extends Mn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new mc(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, i = new _e(5, 5, 5), r = new Ee({
      name: "CubemapFromEquirect",
      uniforms: es(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new X(i, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new gh(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
}
const Pa = /* @__PURE__ */ new b(), _h = /* @__PURE__ */ new b(), xh = /* @__PURE__ */ new Xt();
class fi {
  constructor(t = new b(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, i) {
    return this.normal.set(t, e, n), this.constant = i, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const i = Pa.subVectors(n, e).cross(_h.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(i, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const n = t.delta(Pa), i = this.normal.dot(n);
    if (i === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / i;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || xh.getNormalMatrix(t), i = this.coplanarPoint(Pa).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -i.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const li = /* @__PURE__ */ new vi(), yr = /* @__PURE__ */ new b();
class Ja {
  constructor(t = new fi(), e = new fi(), n = new fi(), i = new fi(), r = new fi(), a = new fi()) {
    this.planes = [t, e, n, i, r, a];
  }
  set(t, e, n, i, r, a) {
    const o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(i), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = 2e3) {
    const n = this.planes, i = t.elements, r = i[0], a = i[1], o = i[2], l = i[3], c = i[4], h = i[5], u = i[6], d = i[7], p = i[8], v = i[9], g = i[10], m = i[11], f = i[12], w = i[13], S = i[14], M = i[15];
    if (n[0].setComponents(l - r, d - c, m - p, M - f).normalize(), n[1].setComponents(l + r, d + c, m + p, M + f).normalize(), n[2].setComponents(l + a, d + h, m + v, M + w).normalize(), n[3].setComponents(l - a, d - h, m - v, M - w).normalize(), n[4].setComponents(l - o, d - u, m - g, M - S).normalize(), e === 2e3)
      n[5].setComponents(l + o, d + u, m + g, M + S).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, g, S).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(li);
  }
  intersectsSprite(t) {
    return li.center.set(0, 0, 0), li.radius = 0.7071067811865476, li.applyMatrix4(t.matrixWorld), this.intersectsSphere(li);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, i = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < i)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const i = e[n];
      if (yr.x = i.normal.x > 0 ? t.max.x : t.min.x, yr.y = i.normal.y > 0 ? t.max.y : t.min.y, yr.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(yr) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function gc() {
  let s = null, t = !1, e = null, n = null;
  function i(r, a) {
    e(r, a), n = s.requestAnimationFrame(i);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = s.requestAnimationFrame(i), t = !0);
    },
    stop: function() {
      s.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      s = r;
    }
  };
}
function Mh(s) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, u = c.byteLength, d = s.createBuffer();
    s.bindBuffer(l, d), s.bufferData(l, c, h), o.onUploadCallback();
    let p;
    if (c instanceof Float32Array)
      p = s.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? p = s.HALF_FLOAT : p = s.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      p = s.SHORT;
    else if (c instanceof Uint32Array)
      p = s.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      p = s.INT;
    else if (c instanceof Int8Array)
      p = s.BYTE;
    else if (c instanceof Uint8Array)
      p = s.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      p = s.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: d,
      type: p,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: o.version,
      size: u
    };
  }
  function n(o, l, c) {
    const h = l.array, u = l.updateRanges;
    if (s.bindBuffer(c, o), u.length === 0)
      s.bufferSubData(c, 0, h);
    else {
      u.sort((p, v) => p.start - v.start);
      let d = 0;
      for (let p = 1; p < u.length; p++) {
        const v = u[d], g = u[p];
        g.start <= v.start + v.count + 1 ? v.count = Math.max(
          v.count,
          g.start + g.count - v.start
        ) : (++d, u[d] = g);
      }
      u.length = d + 1;
      for (let p = 0, v = u.length; p < v; p++) {
        const g = u[p];
        s.bufferSubData(
          c,
          g.start * h.BYTES_PER_ELEMENT,
          h,
          g.start,
          g.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = t.get(o);
    l && (s.deleteBuffer(l.buffer), t.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      const h = t.get(o);
      (!h || h.version < o.version) && t.set(o, {
        buffer: o.buffer,
        type: o.type,
        bytesPerElement: o.elementSize,
        version: o.version
      });
      return;
    }
    const c = t.get(o);
    if (c === void 0)
      t.set(o, e(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return {
    get: i,
    remove: r,
    update: a
  };
}
class Fe extends Se {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, u = t / o, d = e / l, p = [], v = [], g = [], m = [];
    for (let f = 0; f < h; f++) {
      const w = f * d - a;
      for (let S = 0; S < c; S++) {
        const M = S * u - r;
        v.push(M, -w, 0), g.push(0, 0, 1), m.push(S / o), m.push(1 - f / l);
      }
    }
    for (let f = 0; f < l; f++)
      for (let w = 0; w < o; w++) {
        const S = w + c * f, M = w + c * (f + 1), I = w + 1 + c * (f + 1), C = w + 1 + c * f;
        p.push(S, M, C), p.push(M, I, C);
      }
    this.setIndex(p), this.setAttribute("position", new ae(v, 3)), this.setAttribute("normal", new ae(g, 3)), this.setAttribute("uv", new ae(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Fe(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var yh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Sh = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, wh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Eh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Th = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, bh = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Ah = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, Ch = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Rh = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, Ph = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Dh = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Lh = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Fh = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, Ih = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Uh = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, Nh = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, Bh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Oh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, zh = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, kh = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Gh = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Vh = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, Hh = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Wh = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Xh = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, qh = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Yh = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, $h = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Kh = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Zh = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, jh = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Jh = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Qh = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, tu = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, eu = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, nu = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, iu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, su = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, ru = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, au = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, ou = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, lu = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, cu = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, hu = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, uu = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, du = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, fu = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, pu = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, mu = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, gu = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, vu = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, _u = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, xu = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, Mu = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, yu = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Su = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, wu = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Eu = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Tu = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, bu = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Au = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Cu = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Ru = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Pu = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Du = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Lu = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Fu = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Iu = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Uu = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Nu = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, Bu = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Ou = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, zu = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, ku = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Gu = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Vu = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Hu = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Wu = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Xu = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, qu = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Yu = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, $u = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Ku = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, Zu = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, ju = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Ju = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Qu = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, td = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, ed = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, nd = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, id = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, sd = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, rd = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, ad = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, od = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, ld = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, cd = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, hd = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, ud = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, dd = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, fd = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, pd = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, md = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, gd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, vd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, _d = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, xd = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Md = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, yd = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Sd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, wd = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Ed = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Td = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, bd = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Ad = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Cd = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Rd = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, Pd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Dd = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Ld = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Fd = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Id = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, Ud = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Nd = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Bd = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Od = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, zd = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, kd = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Gd = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Vd = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Hd = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Wd = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Xd = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, qd = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Yd = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, $d = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Kd = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Zd = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, jd = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Jd = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Qd = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Yt = {
  alphahash_fragment: yh,
  alphahash_pars_fragment: Sh,
  alphamap_fragment: wh,
  alphamap_pars_fragment: Eh,
  alphatest_fragment: Th,
  alphatest_pars_fragment: bh,
  aomap_fragment: Ah,
  aomap_pars_fragment: Ch,
  batching_pars_vertex: Rh,
  batching_vertex: Ph,
  begin_vertex: Dh,
  beginnormal_vertex: Lh,
  bsdfs: Fh,
  iridescence_fragment: Ih,
  bumpmap_pars_fragment: Uh,
  clipping_planes_fragment: Nh,
  clipping_planes_pars_fragment: Bh,
  clipping_planes_pars_vertex: Oh,
  clipping_planes_vertex: zh,
  color_fragment: kh,
  color_pars_fragment: Gh,
  color_pars_vertex: Vh,
  color_vertex: Hh,
  common: Wh,
  cube_uv_reflection_fragment: Xh,
  defaultnormal_vertex: qh,
  displacementmap_pars_vertex: Yh,
  displacementmap_vertex: $h,
  emissivemap_fragment: Kh,
  emissivemap_pars_fragment: Zh,
  colorspace_fragment: jh,
  colorspace_pars_fragment: Jh,
  envmap_fragment: Qh,
  envmap_common_pars_fragment: tu,
  envmap_pars_fragment: eu,
  envmap_pars_vertex: nu,
  envmap_physical_pars_fragment: fu,
  envmap_vertex: iu,
  fog_vertex: su,
  fog_pars_vertex: ru,
  fog_fragment: au,
  fog_pars_fragment: ou,
  gradientmap_pars_fragment: lu,
  lightmap_pars_fragment: cu,
  lights_lambert_fragment: hu,
  lights_lambert_pars_fragment: uu,
  lights_pars_begin: du,
  lights_toon_fragment: pu,
  lights_toon_pars_fragment: mu,
  lights_phong_fragment: gu,
  lights_phong_pars_fragment: vu,
  lights_physical_fragment: _u,
  lights_physical_pars_fragment: xu,
  lights_fragment_begin: Mu,
  lights_fragment_maps: yu,
  lights_fragment_end: Su,
  logdepthbuf_fragment: wu,
  logdepthbuf_pars_fragment: Eu,
  logdepthbuf_pars_vertex: Tu,
  logdepthbuf_vertex: bu,
  map_fragment: Au,
  map_pars_fragment: Cu,
  map_particle_fragment: Ru,
  map_particle_pars_fragment: Pu,
  metalnessmap_fragment: Du,
  metalnessmap_pars_fragment: Lu,
  morphinstance_vertex: Fu,
  morphcolor_vertex: Iu,
  morphnormal_vertex: Uu,
  morphtarget_pars_vertex: Nu,
  morphtarget_vertex: Bu,
  normal_fragment_begin: Ou,
  normal_fragment_maps: zu,
  normal_pars_fragment: ku,
  normal_pars_vertex: Gu,
  normal_vertex: Vu,
  normalmap_pars_fragment: Hu,
  clearcoat_normal_fragment_begin: Wu,
  clearcoat_normal_fragment_maps: Xu,
  clearcoat_pars_fragment: qu,
  iridescence_pars_fragment: Yu,
  opaque_fragment: $u,
  packing: Ku,
  premultiplied_alpha_fragment: Zu,
  project_vertex: ju,
  dithering_fragment: Ju,
  dithering_pars_fragment: Qu,
  roughnessmap_fragment: td,
  roughnessmap_pars_fragment: ed,
  shadowmap_pars_fragment: nd,
  shadowmap_pars_vertex: id,
  shadowmap_vertex: sd,
  shadowmask_pars_fragment: rd,
  skinbase_vertex: ad,
  skinning_pars_vertex: od,
  skinning_vertex: ld,
  skinnormal_vertex: cd,
  specularmap_fragment: hd,
  specularmap_pars_fragment: ud,
  tonemapping_fragment: dd,
  tonemapping_pars_fragment: fd,
  transmission_fragment: pd,
  transmission_pars_fragment: md,
  uv_pars_fragment: gd,
  uv_pars_vertex: vd,
  uv_vertex: _d,
  worldpos_vertex: xd,
  background_vert: Md,
  background_frag: yd,
  backgroundCube_vert: Sd,
  backgroundCube_frag: wd,
  cube_vert: Ed,
  cube_frag: Td,
  depth_vert: bd,
  depth_frag: Ad,
  distanceRGBA_vert: Cd,
  distanceRGBA_frag: Rd,
  equirect_vert: Pd,
  equirect_frag: Dd,
  linedashed_vert: Ld,
  linedashed_frag: Fd,
  meshbasic_vert: Id,
  meshbasic_frag: Ud,
  meshlambert_vert: Nd,
  meshlambert_frag: Bd,
  meshmatcap_vert: Od,
  meshmatcap_frag: zd,
  meshnormal_vert: kd,
  meshnormal_frag: Gd,
  meshphong_vert: Vd,
  meshphong_frag: Hd,
  meshphysical_vert: Wd,
  meshphysical_frag: Xd,
  meshtoon_vert: qd,
  meshtoon_frag: Yd,
  points_vert: $d,
  points_frag: Kd,
  shadow_vert: Zd,
  shadow_frag: jd,
  sprite_vert: Jd,
  sprite_frag: Qd
}, pt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new ht(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Xt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Xt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Xt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Xt() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Xt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Xt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Xt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Xt() },
    normalScale: { value: /* @__PURE__ */ new at(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Xt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Xt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Xt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Xt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new ht(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new ht(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Xt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Xt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new ht(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new at(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Xt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Xt() },
    alphaTest: { value: 0 }
  }
}, Sn = {
  basic: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.specularmap,
      pt.envmap,
      pt.aomap,
      pt.lightmap,
      pt.fog
    ]),
    vertexShader: Yt.meshbasic_vert,
    fragmentShader: Yt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.specularmap,
      pt.envmap,
      pt.aomap,
      pt.lightmap,
      pt.emissivemap,
      pt.bumpmap,
      pt.normalmap,
      pt.displacementmap,
      pt.fog,
      pt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ht(0) }
      }
    ]),
    vertexShader: Yt.meshlambert_vert,
    fragmentShader: Yt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.specularmap,
      pt.envmap,
      pt.aomap,
      pt.lightmap,
      pt.emissivemap,
      pt.bumpmap,
      pt.normalmap,
      pt.displacementmap,
      pt.fog,
      pt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ht(0) },
        specular: { value: /* @__PURE__ */ new ht(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Yt.meshphong_vert,
    fragmentShader: Yt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.envmap,
      pt.aomap,
      pt.lightmap,
      pt.emissivemap,
      pt.bumpmap,
      pt.normalmap,
      pt.displacementmap,
      pt.roughnessmap,
      pt.metalnessmap,
      pt.fog,
      pt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ht(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Yt.meshphysical_vert,
    fragmentShader: Yt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.aomap,
      pt.lightmap,
      pt.emissivemap,
      pt.bumpmap,
      pt.normalmap,
      pt.displacementmap,
      pt.gradientmap,
      pt.fog,
      pt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ht(0) }
      }
    ]),
    vertexShader: Yt.meshtoon_vert,
    fragmentShader: Yt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.bumpmap,
      pt.normalmap,
      pt.displacementmap,
      pt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Yt.meshmatcap_vert,
    fragmentShader: Yt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Ze([
      pt.points,
      pt.fog
    ]),
    vertexShader: Yt.points_vert,
    fragmentShader: Yt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Yt.linedashed_vert,
    fragmentShader: Yt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.displacementmap
    ]),
    vertexShader: Yt.depth_vert,
    fragmentShader: Yt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.bumpmap,
      pt.normalmap,
      pt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Yt.meshnormal_vert,
    fragmentShader: Yt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Ze([
      pt.sprite,
      pt.fog
    ]),
    vertexShader: Yt.sprite_vert,
    fragmentShader: Yt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Xt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Yt.background_vert,
    fragmentShader: Yt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Xt() }
    },
    vertexShader: Yt.backgroundCube_vert,
    fragmentShader: Yt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Yt.cube_vert,
    fragmentShader: Yt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Yt.equirect_vert,
    fragmentShader: Yt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Ze([
      pt.common,
      pt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new b() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Yt.distanceRGBA_vert,
    fragmentShader: Yt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Ze([
      pt.lights,
      pt.fog,
      {
        color: { value: /* @__PURE__ */ new ht(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Yt.shadow_vert,
    fragmentShader: Yt.shadow_frag
  }
};
Sn.physical = {
  uniforms: /* @__PURE__ */ Ze([
    Sn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Xt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Xt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new at(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Xt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Xt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Xt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new ht(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Xt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Xt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Xt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new at() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Xt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new ht(0) },
      specularColor: { value: /* @__PURE__ */ new ht(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Xt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Xt() },
      anisotropyVector: { value: /* @__PURE__ */ new at() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Xt() }
    }
  ]),
  vertexShader: Yt.meshphysical_vert,
  fragmentShader: Yt.meshphysical_frag
};
const Sr = { r: 0, b: 0, g: 0 }, ci = /* @__PURE__ */ new En(), tf = /* @__PURE__ */ new ue();
function ef(s, t, e, n, i, r, a) {
  const o = new ht(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, d = 0, p = null;
  function v(w) {
    let S = w.isScene === !0 ? w.background : null;
    return S && S.isTexture && (S = (w.backgroundBlurriness > 0 ? e : t).get(S)), S;
  }
  function g(w) {
    let S = !1;
    const M = v(w);
    M === null ? f(o, l) : M && M.isColor && (f(M, 1), S = !0);
    const I = s.xr.getEnvironmentBlendMode();
    I === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : I === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s.autoClear || S) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
  }
  function m(w, S) {
    const M = v(S);
    M && (M.isCubeTexture || M.mapping === 306) ? (h === void 0 && (h = new X(
      new _e(1, 1, 1),
      new Ee({
        name: "BackgroundCubeMaterial",
        uniforms: es(Sn.backgroundCube.uniforms),
        vertexShader: Sn.backgroundCube.vertexShader,
        fragmentShader: Sn.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(I, C, R) {
      this.matrixWorld.copyPosition(R.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), i.update(h)), ci.copy(S.backgroundRotation), ci.x *= -1, ci.y *= -1, ci.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (ci.y *= -1, ci.z *= -1), h.material.uniforms.envMap.value = M, h.material.uniforms.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = S.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(tf.makeRotationFromEuler(ci)), h.material.toneMapped = se.getTransfer(M.colorSpace) !== ge, (u !== M || d !== M.version || p !== s.toneMapping) && (h.material.needsUpdate = !0, u = M, d = M.version, p = s.toneMapping), h.layers.enableAll(), w.unshift(h, h.geometry, h.material, 0, 0, null)) : M && M.isTexture && (c === void 0 && (c = new X(
      new Fe(2, 2),
      new Ee({
        name: "BackgroundMaterial",
        uniforms: es(Sn.background.uniforms),
        vertexShader: Sn.background.vertexShader,
        fragmentShader: Sn.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), i.update(c)), c.material.uniforms.t2D.value = M, c.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, c.material.toneMapped = se.getTransfer(M.colorSpace) !== ge, M.matrixAutoUpdate === !0 && M.updateMatrix(), c.material.uniforms.uvTransform.value.copy(M.matrix), (u !== M || d !== M.version || p !== s.toneMapping) && (c.material.needsUpdate = !0, u = M, d = M.version, p = s.toneMapping), c.layers.enableAll(), w.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function f(w, S) {
    w.getRGB(Sr, fc(s)), n.buffers.color.setClear(Sr.r, Sr.g, Sr.b, S, a);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(w, S = 1) {
      o.set(w), l = S, f(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(w) {
      l = w, f(o, l);
    },
    render: g,
    addToRenderList: m
  };
}
function nf(s, t) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = d(null);
  let r = i, a = !1;
  function o(y, L, V, k, q) {
    let et = !1;
    const $ = u(k, V, L);
    r !== $ && (r = $, c(r.object)), et = p(y, k, V, q), et && v(y, k, V, q), q !== null && t.update(q, s.ELEMENT_ARRAY_BUFFER), (et || a) && (a = !1, M(y, L, V, k), q !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(q).buffer));
  }
  function l() {
    return s.createVertexArray();
  }
  function c(y) {
    return s.bindVertexArray(y);
  }
  function h(y) {
    return s.deleteVertexArray(y);
  }
  function u(y, L, V) {
    const k = V.wireframe === !0;
    let q = n[y.id];
    q === void 0 && (q = {}, n[y.id] = q);
    let et = q[L.id];
    et === void 0 && (et = {}, q[L.id] = et);
    let $ = et[k];
    return $ === void 0 && ($ = d(l()), et[k] = $), $;
  }
  function d(y) {
    const L = [], V = [], k = [];
    for (let q = 0; q < e; q++)
      L[q] = 0, V[q] = 0, k[q] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: L,
      enabledAttributes: V,
      attributeDivisors: k,
      object: y,
      attributes: {},
      index: null
    };
  }
  function p(y, L, V, k) {
    const q = r.attributes, et = L.attributes;
    let $ = 0;
    const st = V.getAttributes();
    for (const K in st)
      if (st[K].location >= 0) {
        const xt = q[K];
        let Pt = et[K];
        if (Pt === void 0 && (K === "instanceMatrix" && y.instanceMatrix && (Pt = y.instanceMatrix), K === "instanceColor" && y.instanceColor && (Pt = y.instanceColor)), xt === void 0 || xt.attribute !== Pt || Pt && xt.data !== Pt.data) return !0;
        $++;
      }
    return r.attributesNum !== $ || r.index !== k;
  }
  function v(y, L, V, k) {
    const q = {}, et = L.attributes;
    let $ = 0;
    const st = V.getAttributes();
    for (const K in st)
      if (st[K].location >= 0) {
        let xt = et[K];
        xt === void 0 && (K === "instanceMatrix" && y.instanceMatrix && (xt = y.instanceMatrix), K === "instanceColor" && y.instanceColor && (xt = y.instanceColor));
        const Pt = {};
        Pt.attribute = xt, xt && xt.data && (Pt.data = xt.data), q[K] = Pt, $++;
      }
    r.attributes = q, r.attributesNum = $, r.index = k;
  }
  function g() {
    const y = r.newAttributes;
    for (let L = 0, V = y.length; L < V; L++)
      y[L] = 0;
  }
  function m(y) {
    f(y, 0);
  }
  function f(y, L) {
    const V = r.newAttributes, k = r.enabledAttributes, q = r.attributeDivisors;
    V[y] = 1, k[y] === 0 && (s.enableVertexAttribArray(y), k[y] = 1), q[y] !== L && (s.vertexAttribDivisor(y, L), q[y] = L);
  }
  function w() {
    const y = r.newAttributes, L = r.enabledAttributes;
    for (let V = 0, k = L.length; V < k; V++)
      L[V] !== y[V] && (s.disableVertexAttribArray(V), L[V] = 0);
  }
  function S(y, L, V, k, q, et, $) {
    $ === !0 ? s.vertexAttribIPointer(y, L, V, q, et) : s.vertexAttribPointer(y, L, V, k, q, et);
  }
  function M(y, L, V, k) {
    g();
    const q = k.attributes, et = V.getAttributes(), $ = L.defaultAttributeValues;
    for (const st in et) {
      const K = et[st];
      if (K.location >= 0) {
        let mt = q[st];
        if (mt === void 0 && (st === "instanceMatrix" && y.instanceMatrix && (mt = y.instanceMatrix), st === "instanceColor" && y.instanceColor && (mt = y.instanceColor)), mt !== void 0) {
          const xt = mt.normalized, Pt = mt.itemSize, qt = t.get(mt);
          if (qt === void 0) continue;
          const ee = qt.buffer, J = qt.type, lt = qt.bytesPerElement, Et = J === s.INT || J === s.UNSIGNED_INT || mt.gpuType === 1013;
          if (mt.isInterleavedBufferAttribute) {
            const ut = mt.data, Ct = ut.stride, Ft = mt.offset;
            if (ut.isInstancedInterleavedBuffer) {
              for (let kt = 0; kt < K.locationSize; kt++)
                f(K.location + kt, ut.meshPerAttribute);
              y.isInstancedMesh !== !0 && k._maxInstanceCount === void 0 && (k._maxInstanceCount = ut.meshPerAttribute * ut.count);
            } else
              for (let kt = 0; kt < K.locationSize; kt++)
                m(K.location + kt);
            s.bindBuffer(s.ARRAY_BUFFER, ee);
            for (let kt = 0; kt < K.locationSize; kt++)
              S(
                K.location + kt,
                Pt / K.locationSize,
                J,
                xt,
                Ct * lt,
                (Ft + Pt / K.locationSize * kt) * lt,
                Et
              );
          } else {
            if (mt.isInstancedBufferAttribute) {
              for (let ut = 0; ut < K.locationSize; ut++)
                f(K.location + ut, mt.meshPerAttribute);
              y.isInstancedMesh !== !0 && k._maxInstanceCount === void 0 && (k._maxInstanceCount = mt.meshPerAttribute * mt.count);
            } else
              for (let ut = 0; ut < K.locationSize; ut++)
                m(K.location + ut);
            s.bindBuffer(s.ARRAY_BUFFER, ee);
            for (let ut = 0; ut < K.locationSize; ut++)
              S(
                K.location + ut,
                Pt / K.locationSize,
                J,
                xt,
                Pt * lt,
                Pt / K.locationSize * ut * lt,
                Et
              );
          }
        } else if ($ !== void 0) {
          const xt = $[st];
          if (xt !== void 0)
            switch (xt.length) {
              case 2:
                s.vertexAttrib2fv(K.location, xt);
                break;
              case 3:
                s.vertexAttrib3fv(K.location, xt);
                break;
              case 4:
                s.vertexAttrib4fv(K.location, xt);
                break;
              default:
                s.vertexAttrib1fv(K.location, xt);
            }
        }
      }
    }
    w();
  }
  function I() {
    P();
    for (const y in n) {
      const L = n[y];
      for (const V in L) {
        const k = L[V];
        for (const q in k)
          h(k[q].object), delete k[q];
        delete L[V];
      }
      delete n[y];
    }
  }
  function C(y) {
    if (n[y.id] === void 0) return;
    const L = n[y.id];
    for (const V in L) {
      const k = L[V];
      for (const q in k)
        h(k[q].object), delete k[q];
      delete L[V];
    }
    delete n[y.id];
  }
  function R(y) {
    for (const L in n) {
      const V = n[L];
      if (V[y.id] === void 0) continue;
      const k = V[y.id];
      for (const q in k)
        h(k[q].object), delete k[q];
      delete V[y.id];
    }
  }
  function P() {
    T(), a = !0, r !== i && (r = i, c(r.object));
  }
  function T() {
    i.geometry = null, i.program = null, i.wireframe = !1;
  }
  return {
    setup: o,
    reset: P,
    resetDefaultState: T,
    dispose: I,
    releaseStatesOfGeometry: C,
    releaseStatesOfProgram: R,
    initAttributes: g,
    enableAttribute: m,
    disableUnusedAttributes: w
  };
}
function sf(s, t, e) {
  let n;
  function i(c) {
    n = c;
  }
  function r(c, h) {
    s.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function a(c, h, u) {
    u !== 0 && (s.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function o(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let p = 0;
    for (let v = 0; v < u; v++)
      p += h[v];
    e.update(p, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let v = 0; v < c.length; v++)
        a(c[v], h[v], d[v]);
    else {
      p.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let v = 0;
      for (let g = 0; g < u; g++)
        v += h[g] * d[g];
      e.update(v, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function rf(s, t, e, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const R = t.get("EXT_texture_filter_anisotropic");
      i = s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      i = 0;
    return i;
  }
  function a(R) {
    return !(R !== 1023 && n.convert(R) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    const P = R === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(R !== 1009 && n.convert(R) !== s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    R !== 1015 && !P);
  }
  function l(R) {
    if (R === "highp") {
      if (s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.HIGH_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.HIGH_FLOAT).precision > 0)
        return "highp";
      R = "mediump";
    }
    return R === "mediump" && s.getShaderPrecisionFormat(s.VERTEX_SHADER, s.MEDIUM_FLOAT).precision > 0 && s.getShaderPrecisionFormat(s.FRAGMENT_SHADER, s.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const u = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), p = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), v = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = s.getParameter(s.MAX_TEXTURE_SIZE), m = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), f = s.getParameter(s.MAX_VERTEX_ATTRIBS), w = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), S = s.getParameter(s.MAX_VARYING_VECTORS), M = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), I = v > 0, C = s.getParameter(s.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: d,
    maxTextures: p,
    maxVertexTextures: v,
    maxTextureSize: g,
    maxCubemapSize: m,
    maxAttributes: f,
    maxVertexUniforms: w,
    maxVaryings: S,
    maxFragmentUniforms: M,
    vertexTextures: I,
    maxSamples: C
  };
}
function af(s) {
  const t = this;
  let e = null, n = 0, i = !1, r = !1;
  const a = new fi(), o = new Xt(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
    const p = u.length !== 0 || d || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || i;
    return i = d, n = u.length, p;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, d) {
    e = h(u, d, 0);
  }, this.setState = function(u, d, p) {
    const v = u.clippingPlanes, g = u.clipIntersection, m = u.clipShadows, f = s.get(u);
    if (!i || v === null || v.length === 0 || r && !m)
      r ? h(null) : c();
    else {
      const w = r ? 0 : n, S = w * 4;
      let M = f.clippingState || null;
      l.value = M, M = h(v, d, S, p);
      for (let I = 0; I !== S; ++I)
        M[I] = e[I];
      f.clippingState = M, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += w;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, d, p, v) {
    const g = u !== null ? u.length : 0;
    let m = null;
    if (g !== 0) {
      if (m = l.value, v !== !0 || m === null) {
        const f = p + g * 4, w = d.matrixWorldInverse;
        o.getNormalMatrix(w), (m === null || m.length < f) && (m = new Float32Array(f));
        for (let S = 0, M = p; S !== g; ++S, M += 4)
          a.copy(u[S]).applyMatrix4(w, o), a.normal.toArray(m, M), m[M + 3] = a.constant;
      }
      l.value = m, l.needsUpdate = !0;
    }
    return t.numPlanes = g, t.numIntersection = 0, m;
  }
}
function of(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === 303 ? a.mapping = 301 : o === 304 && (a.mapping = 302), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      const o = a.mapping;
      if (o === 303 || o === 304)
        if (t.has(a)) {
          const l = t.get(a).texture;
          return e(l, a.mapping);
        } else {
          const l = a.image;
          if (l && l.height > 0) {
            const c = new vh(l.height);
            return c.fromEquirectangularTexture(s, a), t.set(a, c), a.addEventListener("dispose", i), e(c.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function i(a) {
    const o = a.target;
    o.removeEventListener("dispose", i);
    const l = t.get(o);
    l !== void 0 && (t.delete(o), l.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
class Qa extends pc {
  constructor(t = -1, e = 1, n = 1, i = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = i, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, i, r, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2;
    let r = n - t, a = n + t, o = i + e, l = i - e;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
const ji = 4, cl = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], mi = 20, Da = /* @__PURE__ */ new Qa(), hl = /* @__PURE__ */ new ht();
let La = null, Fa = 0, Ia = 0, Ua = !1;
const pi = (1 + Math.sqrt(5)) / 2, Wi = 1 / pi, ul = [
  /* @__PURE__ */ new b(-pi, Wi, 0),
  /* @__PURE__ */ new b(pi, Wi, 0),
  /* @__PURE__ */ new b(-Wi, 0, pi),
  /* @__PURE__ */ new b(Wi, 0, pi),
  /* @__PURE__ */ new b(0, pi, -Wi),
  /* @__PURE__ */ new b(0, pi, Wi),
  /* @__PURE__ */ new b(-1, 1, -1),
  /* @__PURE__ */ new b(1, 1, -1),
  /* @__PURE__ */ new b(-1, 1, 1),
  /* @__PURE__ */ new b(1, 1, 1)
];
class qa {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   */
  fromScene(t, e = 0, n = 0.1, i = 100) {
    La = this._renderer.getRenderTarget(), Fa = this._renderer.getActiveCubeFace(), Ia = this._renderer.getActiveMipmapLevel(), Ua = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(t, n, i, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported equirectangular image size is 64 x 32.
   */
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported cube size is 16 x 16.
   */
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = pl(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = fl(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(La, Fa, Ia), this._renderer.xr.enabled = Ua, t.scissorTest = !1, wr(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), La = this._renderer.getRenderTarget(), Fa = this._renderer.getActiveCubeFace(), Ia = this._renderer.getActiveMipmapLevel(), Ua = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
      magFilter: 1006,
      minFilter: 1006,
      generateMipmaps: !1,
      type: 1016,
      format: 1023,
      colorSpace: is,
      depthBuffer: !1
    }, i = dl(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = dl(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = lf(r)), this._blurMaterial = cf(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    const e = new X(this._lodPlanes[0], t);
    this._renderer.compile(e, Da);
  }
  _sceneToCubeUV(t, e, n, i) {
    const o = new an(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, d = h.toneMapping;
    h.getClearColor(hl), h.toneMapping = 0, h.autoClear = !1;
    const p = new te({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), v = new X(new _e(), p);
    let g = !1;
    const m = t.background;
    m ? m.isColor && (p.color.copy(m), t.background = null, g = !0) : (p.color.copy(hl), g = !0);
    for (let f = 0; f < 6; f++) {
      const w = f % 3;
      w === 0 ? (o.up.set(0, l[f], 0), o.lookAt(c[f], 0, 0)) : w === 1 ? (o.up.set(0, 0, l[f]), o.lookAt(0, c[f], 0)) : (o.up.set(0, l[f], 0), o.lookAt(0, 0, c[f]));
      const S = this._cubeSize;
      wr(i, w * S, f > 2 ? S : 0, S, S), h.setRenderTarget(i), g && h.render(v, o), h.render(t, o);
    }
    v.geometry.dispose(), v.material.dispose(), h.toneMapping = d, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, i = t.mapping === 301 || t.mapping === 302;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = pl()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = fl());
    const r = i ? this._cubemapMaterial : this._equirectMaterial, a = new X(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    wr(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, Da);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = ul[(i - r - 1) % ul.length];
      this._blur(t, r - 1, r, a, o);
    }
    e.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   */
  _blur(t, e, n, i, r) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      a,
      e,
      n,
      i,
      "latitudinal",
      r
    ), this._halfBlur(
      a,
      t,
      n,
      n,
      i,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, i, r, a, o) {
    const l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new X(this._lodPlanes[i], c), d = c.uniforms, p = this._sizeLods[n] - 1, v = isFinite(r) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * mi - 1), g = r / v, m = isFinite(r) ? 1 + Math.floor(h * g) : mi;
    m > mi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);
    const f = [];
    let w = 0;
    for (let R = 0; R < mi; ++R) {
      const P = R / g, T = Math.exp(-P * P / 2);
      f.push(T), R === 0 ? w += T : R < m && (w += 2 * T);
    }
    for (let R = 0; R < f.length; R++)
      f[R] = f[R] / w;
    d.envMap.value = t.texture, d.samples.value = m, d.weights.value = f, d.latitudinal.value = a === "latitudinal", o && (d.poleAxis.value = o);
    const { _lodMax: S } = this;
    d.dTheta.value = v, d.mipInt.value = S - n;
    const M = this._sizeLods[i], I = 3 * M * (i > S - ji ? i - S + ji : 0), C = 4 * (this._cubeSize - M);
    wr(e, I, C, 3 * M, 2 * M), l.setRenderTarget(e), l.render(u, Da);
  }
}
function lf(s) {
  const t = [], e = [], n = [];
  let i = s;
  const r = s - ji + 1 + cl.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, i);
    e.push(o);
    let l = 1 / o;
    a > s - ji ? l = cl[a - s + ji - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], p = 6, v = 6, g = 3, m = 2, f = 1, w = new Float32Array(g * v * p), S = new Float32Array(m * v * p), M = new Float32Array(f * v * p);
    for (let C = 0; C < p; C++) {
      const R = C % 3 * 2 / 3 - 1, P = C > 2 ? 0 : -1, T = [
        R,
        P,
        0,
        R + 2 / 3,
        P,
        0,
        R + 2 / 3,
        P + 1,
        0,
        R,
        P,
        0,
        R + 2 / 3,
        P + 1,
        0,
        R,
        P + 1,
        0
      ];
      w.set(T, g * v * C), S.set(d, m * v * C);
      const y = [C, C, C, C, C, C];
      M.set(y, f * v * C);
    }
    const I = new Se();
    I.setAttribute("position", new be(w, g)), I.setAttribute("uv", new be(S, m)), I.setAttribute("faceIndex", new be(M, f)), t.push(I), i > ji && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function dl(s, t, e) {
  const n = new Mn(s, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function wr(s, t, e, n, i) {
  s.viewport.set(t, e, n, i), s.scissor.set(t, e, n, i);
}
function cf(s, t, e) {
  const n = new Float32Array(mi), i = new b(0, 1, 0);
  return new Ee({
    name: "SphericalGaussianBlur",
    defines: {
      n: mi,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${s}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: i }
    },
    vertexShader: to(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function fl() {
  return new Ee({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: to(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function pl() {
  return new Ee({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: to(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: 0,
    depthTest: !1,
    depthWrite: !1
  });
}
function to() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function hf(s) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(o);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== d)
          return e === null && (e = new qa(s)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const p = o.image;
          return c && p && p.height > 0 || h && p && i(p) ? (e === null && (e = new qa(s)), u = c ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function i(o) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++)
      o[h] !== void 0 && l++;
    return l === c;
  }
  function r(o) {
    const l = o.target;
    l.removeEventListener("dispose", r);
    const c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function a() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: a
  };
}
function uf(s) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let i;
    switch (n) {
      case "WEBGL_depth_texture":
        i = s.getExtension("WEBGL_depth_texture") || s.getExtension("MOZ_WEBGL_depth_texture") || s.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        i = s.getExtension("EXT_texture_filter_anisotropic") || s.getExtension("MOZ_EXT_texture_filter_anisotropic") || s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        i = s.getExtension("WEBGL_compressed_texture_s3tc") || s.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        i = s.getExtension("WEBGL_compressed_texture_pvrtc") || s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        i = s.getExtension(n);
    }
    return t[n] = i, i;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const i = e(n);
      return i === null && Cs("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function df(s, t, e, n) {
  const i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const v in d.attributes)
      t.remove(d.attributes[v]);
    for (const v in d.morphAttributes) {
      const g = d.morphAttributes[v];
      for (let m = 0, f = g.length; m < f; m++)
        t.remove(g[m]);
    }
    d.removeEventListener("dispose", a), delete i[d.id];
    const p = r.get(d);
    p && (t.remove(p), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, d) {
    return i[d.id] === !0 || (d.addEventListener("dispose", a), i[d.id] = !0, e.memory.geometries++), d;
  }
  function l(u) {
    const d = u.attributes;
    for (const v in d)
      t.update(d[v], s.ARRAY_BUFFER);
    const p = u.morphAttributes;
    for (const v in p) {
      const g = p[v];
      for (let m = 0, f = g.length; m < f; m++)
        t.update(g[m], s.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const d = [], p = u.index, v = u.attributes.position;
    let g = 0;
    if (p !== null) {
      const w = p.array;
      g = p.version;
      for (let S = 0, M = w.length; S < M; S += 3) {
        const I = w[S + 0], C = w[S + 1], R = w[S + 2];
        d.push(I, C, C, R, R, I);
      }
    } else if (v !== void 0) {
      const w = v.array;
      g = v.version;
      for (let S = 0, M = w.length / 3 - 1; S < M; S += 3) {
        const I = S + 0, C = S + 1, R = S + 2;
        d.push(I, C, C, R, R, I);
      }
    } else
      return;
    const m = new (ac(d) ? dc : uc)(d, 1);
    m.version = g;
    const f = r.get(u);
    f && t.remove(f), r.set(u, m);
  }
  function h(u) {
    const d = r.get(u);
    if (d) {
      const p = u.index;
      p !== null && d.version < p.version && c(u);
    } else
      c(u);
    return r.get(u);
  }
  return {
    get: o,
    update: l,
    getWireframeAttribute: h
  };
}
function ff(s, t, e) {
  let n;
  function i(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    r = d.type, a = d.bytesPerElement;
  }
  function l(d, p) {
    s.drawElements(n, p, r, d * a), e.update(p, n, 1);
  }
  function c(d, p, v) {
    v !== 0 && (s.drawElementsInstanced(n, p, r, d * a, v), e.update(p, n, v));
  }
  function h(d, p, v) {
    if (v === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, d, 0, v);
    let m = 0;
    for (let f = 0; f < v; f++)
      m += p[f];
    e.update(m, n, 1);
  }
  function u(d, p, v, g) {
    if (v === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let f = 0; f < d.length; f++)
        c(d[f] / a, p[f], g[f]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, p, 0, r, d, 0, g, 0, v);
      let f = 0;
      for (let w = 0; w < v; w++)
        f += p[w] * g[w];
      e.update(f, n, 1);
    }
  }
  this.setMode = i, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function pf(s) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(r, a, o) {
    switch (e.calls++, a) {
      case s.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case s.LINES:
        e.lines += o * (r / 2);
        break;
      case s.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case s.LINE_LOOP:
        e.lines += o * r;
        break;
      case s.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function i() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: i,
    update: n
  };
}
function mf(s, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), i = new re();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(o);
    if (d === void 0 || d.count !== u) {
      let T = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", T);
      };
      d !== void 0 && d.texture.dispose();
      const p = o.morphAttributes.position !== void 0, v = o.morphAttributes.normal !== void 0, g = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], f = o.morphAttributes.normal || [], w = o.morphAttributes.color || [];
      let S = 0;
      p === !0 && (S = 1), v === !0 && (S = 2), g === !0 && (S = 3);
      let M = o.attributes.position.count * S, I = 1;
      M > t.maxTextureSize && (I = Math.ceil(M / t.maxTextureSize), M = t.maxTextureSize);
      const C = new Float32Array(M * I * 4 * u), R = new lc(C, M, I, u);
      R.type = 1015, R.needsUpdate = !0;
      const P = S * 4;
      for (let y = 0; y < u; y++) {
        const L = m[y], V = f[y], k = w[y], q = M * I * 4 * y;
        for (let et = 0; et < L.count; et++) {
          const $ = et * P;
          p === !0 && (i.fromBufferAttribute(L, et), C[q + $ + 0] = i.x, C[q + $ + 1] = i.y, C[q + $ + 2] = i.z, C[q + $ + 3] = 0), v === !0 && (i.fromBufferAttribute(V, et), C[q + $ + 4] = i.x, C[q + $ + 5] = i.y, C[q + $ + 6] = i.z, C[q + $ + 7] = 0), g === !0 && (i.fromBufferAttribute(k, et), C[q + $ + 8] = i.x, C[q + $ + 9] = i.y, C[q + $ + 10] = i.z, C[q + $ + 11] = k.itemSize === 4 ? i.w : 1);
        }
      }
      d = {
        count: u,
        texture: R,
        size: new at(M, I)
      }, n.set(o, d), o.addEventListener("dispose", T);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(s, "morphTexture", a.morphTexture, e);
    else {
      let p = 0;
      for (let g = 0; g < c.length; g++)
        p += c[g];
      const v = o.morphTargetsRelative ? 1 : 1 - p;
      l.getUniforms().setValue(s, "morphTargetBaseInfluence", v), l.getUniforms().setValue(s, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(s, "morphTargetsTextureSize", d.size);
  }
  return {
    update: r
  };
}
function gf(s, t, e, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (i.get(u) !== c && (t.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), i.get(l) !== c && (e.update(l.instanceMatrix, s.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, s.ARRAY_BUFFER), i.set(l, c))), l.isSkinnedMesh) {
      const d = l.skeleton;
      i.get(d) !== c && (d.update(), i.set(d, c));
    }
    return u;
  }
  function a() {
    i = /* @__PURE__ */ new WeakMap();
  }
  function o(l) {
    const c = l.target;
    c.removeEventListener("dispose", o), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
  }
  return {
    update: r,
    dispose: a
  };
}
class vc extends ke {
  constructor(t, e, n, i, r, a, o, l, c, h = 1026) {
    if (h !== 1026 && h !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === 1026 && (n = 1014), n === void 0 && h === 1027 && (n = 1020), super(null, i, r, a, o, l, h, n, c), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : 1003, this.minFilter = l !== void 0 ? l : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const _c = /* @__PURE__ */ new ke(), ml = /* @__PURE__ */ new vc(1, 1), xc = /* @__PURE__ */ new lc(), Mc = /* @__PURE__ */ new nh(), yc = /* @__PURE__ */ new mc(), gl = [], vl = [], _l = new Float32Array(16), xl = new Float32Array(9), Ml = new Float32Array(4);
function rs(s, t, e) {
  const n = s[0];
  if (n <= 0 || n > 0) return s;
  const i = t * e;
  let r = gl[i];
  if (r === void 0 && (r = new Float32Array(i), gl[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, s[a].toArray(r, o);
  }
  return r;
}
function Ie(s, t) {
  if (s.length !== t.length) return !1;
  for (let e = 0, n = s.length; e < n; e++)
    if (s[e] !== t[e]) return !1;
  return !0;
}
function Ue(s, t) {
  for (let e = 0, n = t.length; e < n; e++)
    s[e] = t[e];
}
function Vr(s, t) {
  let e = vl[t];
  e === void 0 && (e = new Int32Array(t), vl[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = s.allocateTextureUnit();
  return e;
}
function vf(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1f(this.addr, t), e[0] = t);
}
function _f(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ie(e, t)) return;
    s.uniform2fv(this.addr, t), Ue(e, t);
  }
}
function xf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Ie(e, t)) return;
    s.uniform3fv(this.addr, t), Ue(e, t);
  }
}
function Mf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ie(e, t)) return;
    s.uniform4fv(this.addr, t), Ue(e, t);
  }
}
function yf(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ie(e, t)) return;
    s.uniformMatrix2fv(this.addr, !1, t), Ue(e, t);
  } else {
    if (Ie(e, n)) return;
    Ml.set(n), s.uniformMatrix2fv(this.addr, !1, Ml), Ue(e, n);
  }
}
function Sf(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ie(e, t)) return;
    s.uniformMatrix3fv(this.addr, !1, t), Ue(e, t);
  } else {
    if (Ie(e, n)) return;
    xl.set(n), s.uniformMatrix3fv(this.addr, !1, xl), Ue(e, n);
  }
}
function wf(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ie(e, t)) return;
    s.uniformMatrix4fv(this.addr, !1, t), Ue(e, t);
  } else {
    if (Ie(e, n)) return;
    _l.set(n), s.uniformMatrix4fv(this.addr, !1, _l), Ue(e, n);
  }
}
function Ef(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1i(this.addr, t), e[0] = t);
}
function Tf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ie(e, t)) return;
    s.uniform2iv(this.addr, t), Ue(e, t);
  }
}
function bf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ie(e, t)) return;
    s.uniform3iv(this.addr, t), Ue(e, t);
  }
}
function Af(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ie(e, t)) return;
    s.uniform4iv(this.addr, t), Ue(e, t);
  }
}
function Cf(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1ui(this.addr, t), e[0] = t);
}
function Rf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ie(e, t)) return;
    s.uniform2uiv(this.addr, t), Ue(e, t);
  }
}
function Pf(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ie(e, t)) return;
    s.uniform3uiv(this.addr, t), Ue(e, t);
  }
}
function Df(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ie(e, t)) return;
    s.uniform4uiv(this.addr, t), Ue(e, t);
  }
}
function Lf(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s.SAMPLER_2D_SHADOW ? (ml.compareFunction = 515, r = ml) : r = _c, e.setTexture2D(t || r, i);
}
function Ff(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || Mc, i);
}
function If(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || yc, i);
}
function Uf(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || xc, i);
}
function Nf(s) {
  switch (s) {
    case 5126:
      return vf;
    // FLOAT
    case 35664:
      return _f;
    // _VEC2
    case 35665:
      return xf;
    // _VEC3
    case 35666:
      return Mf;
    // _VEC4
    case 35674:
      return yf;
    // _MAT2
    case 35675:
      return Sf;
    // _MAT3
    case 35676:
      return wf;
    // _MAT4
    case 5124:
    case 35670:
      return Ef;
    // INT, BOOL
    case 35667:
    case 35671:
      return Tf;
    // _VEC2
    case 35668:
    case 35672:
      return bf;
    // _VEC3
    case 35669:
    case 35673:
      return Af;
    // _VEC4
    case 5125:
      return Cf;
    // UINT
    case 36294:
      return Rf;
    // _VEC2
    case 36295:
      return Pf;
    // _VEC3
    case 36296:
      return Df;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Lf;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Ff;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return If;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Uf;
  }
}
function Bf(s, t) {
  s.uniform1fv(this.addr, t);
}
function Of(s, t) {
  const e = rs(t, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function zf(s, t) {
  const e = rs(t, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function kf(s, t) {
  const e = rs(t, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function Gf(s, t) {
  const e = rs(t, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function Vf(s, t) {
  const e = rs(t, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function Hf(s, t) {
  const e = rs(t, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function Wf(s, t) {
  s.uniform1iv(this.addr, t);
}
function Xf(s, t) {
  s.uniform2iv(this.addr, t);
}
function qf(s, t) {
  s.uniform3iv(this.addr, t);
}
function Yf(s, t) {
  s.uniform4iv(this.addr, t);
}
function $f(s, t) {
  s.uniform1uiv(this.addr, t);
}
function Kf(s, t) {
  s.uniform2uiv(this.addr, t);
}
function Zf(s, t) {
  s.uniform3uiv(this.addr, t);
}
function jf(s, t) {
  s.uniform4uiv(this.addr, t);
}
function Jf(s, t, e) {
  const n = this.cache, i = t.length, r = Vr(e, i);
  Ie(n, r) || (s.uniform1iv(this.addr, r), Ue(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2D(t[a] || _c, r[a]);
}
function Qf(s, t, e) {
  const n = this.cache, i = t.length, r = Vr(e, i);
  Ie(n, r) || (s.uniform1iv(this.addr, r), Ue(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture3D(t[a] || Mc, r[a]);
}
function tp(s, t, e) {
  const n = this.cache, i = t.length, r = Vr(e, i);
  Ie(n, r) || (s.uniform1iv(this.addr, r), Ue(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTextureCube(t[a] || yc, r[a]);
}
function ep(s, t, e) {
  const n = this.cache, i = t.length, r = Vr(e, i);
  Ie(n, r) || (s.uniform1iv(this.addr, r), Ue(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2DArray(t[a] || xc, r[a]);
}
function np(s) {
  switch (s) {
    case 5126:
      return Bf;
    // FLOAT
    case 35664:
      return Of;
    // _VEC2
    case 35665:
      return zf;
    // _VEC3
    case 35666:
      return kf;
    // _VEC4
    case 35674:
      return Gf;
    // _MAT2
    case 35675:
      return Vf;
    // _MAT3
    case 35676:
      return Hf;
    // _MAT4
    case 5124:
    case 35670:
      return Wf;
    // INT, BOOL
    case 35667:
    case 35671:
      return Xf;
    // _VEC2
    case 35668:
    case 35672:
      return qf;
    // _VEC3
    case 35669:
    case 35673:
      return Yf;
    // _VEC4
    case 5125:
      return $f;
    // UINT
    case 36294:
      return Kf;
    // _VEC2
    case 36295:
      return Zf;
    // _VEC3
    case 36296:
      return jf;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Jf;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Qf;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return tp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return ep;
  }
}
class ip {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Nf(e.type);
  }
}
class sp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = np(e.type);
  }
}
class rp {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const i = this.seq;
    for (let r = 0, a = i.length; r !== a; ++r) {
      const o = i[r];
      o.setValue(t, e[o.id], n);
    }
  }
}
const Na = /(\w+)(\])?(\[|\.)?/g;
function yl(s, t) {
  s.seq.push(t), s.map[t.id] = t;
}
function ap(s, t, e) {
  const n = s.name, i = n.length;
  for (Na.lastIndex = 0; ; ) {
    const r = Na.exec(n), a = Na.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
      yl(e, c === void 0 ? new ip(o, s, t) : new sp(o, s, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new rp(o), yl(e, u)), e = u;
    }
  }
}
class Ur {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      const r = t.getActiveUniform(e, i), a = t.getUniformLocation(e, r.name);
      ap(r, a, this);
    }
  }
  setValue(t, e, n, i) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, i);
  }
  setOptional(t, e, n) {
    const i = e[n];
    i !== void 0 && this.setValue(t, n, i);
  }
  static upload(t, e, n, i) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      const o = e[r], l = n[o.id];
      l.needsUpdate !== !1 && o.setValue(t, l.value, i);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let i = 0, r = t.length; i !== r; ++i) {
      const a = t[i];
      a.id in e && n.push(a);
    }
    return n;
  }
}
function Sl(s, t, e) {
  const n = s.createShader(t);
  return s.shaderSource(n, e), s.compileShader(n), n;
}
const op = 37297;
let lp = 0;
function cp(s, t) {
  const e = s.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = i; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const wl = /* @__PURE__ */ new Xt();
function hp(s) {
  se._getMatrix(wl, se.workingColorSpace, s);
  const t = `mat3( ${wl.elements.map((e) => e.toFixed(4))} )`;
  switch (se.getTransfer(s)) {
    case Gr:
      return [t, "LinearTransferOETF"];
    case ge:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [t, "LinearTransferOETF"];
  }
}
function El(s, t, e) {
  const n = s.getShaderParameter(t, s.COMPILE_STATUS), i = s.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + cp(s.getShaderSource(t), a);
  } else
    return i;
}
function up(s, t) {
  const e = hp(t);
  return [
    `vec4 ${s}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function dp(s, t) {
  let e;
  switch (t) {
    case 1:
      e = "Linear";
      break;
    case 2:
      e = "Reinhard";
      break;
    case 3:
      e = "Cineon";
      break;
    case 4:
      e = "ACESFilmic";
      break;
    case 6:
      e = "AgX";
      break;
    case 7:
      e = "Neutral";
      break;
    case 5:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + s + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const Er = /* @__PURE__ */ new b();
function fp() {
  se.getLuminanceCoefficients(Er);
  const s = Er.x.toFixed(4), t = Er.y.toFixed(4), e = Er.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function pp(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Rs).join(`
`);
}
function mp(s) {
  const t = [];
  for (const e in s) {
    const n = s[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function gp(s, t) {
  const e = {}, n = s.getProgramParameter(t, s.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < n; i++) {
    const r = s.getActiveAttrib(t, i), a = r.name;
    let o = 1;
    r.type === s.FLOAT_MAT2 && (o = 2), r.type === s.FLOAT_MAT3 && (o = 3), r.type === s.FLOAT_MAT4 && (o = 4), e[a] = {
      type: r.type,
      location: s.getAttribLocation(t, a),
      locationSize: o
    };
  }
  return e;
}
function Rs(s) {
  return s !== "";
}
function Tl(s, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function bl(s, t) {
  return s.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const vp = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ya(s) {
  return s.replace(vp, xp);
}
const _p = /* @__PURE__ */ new Map();
function xp(s, t) {
  let e = Yt[t];
  if (e === void 0) {
    const n = _p.get(t);
    if (n !== void 0)
      e = Yt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return Ya(e);
}
const Mp = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Al(s) {
  return s.replace(Mp, yp);
}
function yp(s, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function Cl(s) {
  let t = `precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;
  return s.precision === "highp" ? t += `
#define HIGH_PRECISION` : s.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : s.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Sp(s) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function wp(s) {
  let t = "ENVMAP_TYPE_CUBE";
  if (s.envMap)
    switch (s.envMapMode) {
      case 301:
      case 302:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case 306:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function Ep(s) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (s.envMap)
    switch (s.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function Tp(s) {
  let t = "ENVMAP_BLENDING_NONE";
  if (s.envMap)
    switch (s.combine) {
      case 0:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case 1:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case 2:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function bp(s) {
  const t = s.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function Ap(s, t, e, n) {
  const i = s.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = Sp(e), c = wp(e), h = Ep(e), u = Tp(e), d = bp(e), p = pp(e), v = mp(r), g = i.createProgram();
  let m, f, w = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v
  ].filter(Rs).join(`
`), m.length > 0 && (m += `
`), f = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v
  ].filter(Rs).join(`
`), f.length > 0 && (f += `
`)) : (m = [
    Cl(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v,
    e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    e.batching ? "#define USE_BATCHING" : "",
    e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + h : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    e.mapUv ? "#define MAP_UV " + e.mapUv : "",
    e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
    e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
    e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
    e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
    e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
    e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
    e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
    e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
    e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
    e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
    e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
    e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
    e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
    e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
    e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
    e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
    e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
    e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
    e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
    e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
    e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
    e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
    //
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.morphColors ? "#define USE_MORPHCOLORS" : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(Rs).join(`
`), f = [
    Cl(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + c : "",
    e.envMap ? "#define " + h : "",
    e.envMap ? "#define " + u : "",
    d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
    d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
    d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoat ? "#define USE_CLEARCOAT" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.dispersion ? "#define USE_DISPERSION" : "",
    e.iridescence ? "#define USE_IRIDESCENCE" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaTest ? "#define USE_ALPHATEST" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + l : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== 0 ? "#define TONE_MAPPING" : "",
    e.toneMapping !== 0 ? Yt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? dp("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Yt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    up("linearToOutputTexel", e.outputColorSpace),
    fp(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Rs).join(`
`)), a = Ya(a), a = Tl(a, e), a = bl(a, e), o = Ya(o), o = Tl(o, e), o = bl(o, e), a = Al(a), o = Al(o), e.isRawShaderMaterial !== !0 && (w = `#version 300 es
`, m = [
    p,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, f = [
    "#define varying in",
    e.glslVersion === Vo ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === Vo ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + f);
  const S = w + m + a, M = w + f + o, I = Sl(i, i.VERTEX_SHADER, S), C = Sl(i, i.FRAGMENT_SHADER, M);
  i.attachShader(g, I), i.attachShader(g, C), e.index0AttributeName !== void 0 ? i.bindAttribLocation(g, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(g, 0, "position"), i.linkProgram(g);
  function R(L) {
    if (s.debug.checkShaderErrors) {
      const V = i.getProgramInfoLog(g).trim(), k = i.getShaderInfoLog(I).trim(), q = i.getShaderInfoLog(C).trim();
      let et = !0, $ = !0;
      if (i.getProgramParameter(g, i.LINK_STATUS) === !1)
        if (et = !1, typeof s.debug.onShaderError == "function")
          s.debug.onShaderError(i, g, I, C);
        else {
          const st = El(i, I, "vertex"), K = El(i, C, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(g, i.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + V + `
` + st + `
` + K
          );
        }
      else V !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", V) : (k === "" || q === "") && ($ = !1);
      $ && (L.diagnostics = {
        runnable: et,
        programLog: V,
        vertexShader: {
          log: k,
          prefix: m
        },
        fragmentShader: {
          log: q,
          prefix: f
        }
      });
    }
    i.deleteShader(I), i.deleteShader(C), P = new Ur(i, g), T = gp(i, g);
  }
  let P;
  this.getUniforms = function() {
    return P === void 0 && R(this), P;
  };
  let T;
  this.getAttributes = function() {
    return T === void 0 && R(this), T;
  };
  let y = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return y === !1 && (y = i.getProgramParameter(g, op)), y;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(g), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = lp++, this.cacheKey = t, this.usedTimes = 1, this.program = g, this.vertexShader = I, this.fragmentShader = C, this;
}
let Cp = 0;
class Rp {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, i = this._getShaderStage(e), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
    return a.has(i) === !1 && (a.add(i), i.usedTimes++), a.has(r) === !1 && (a.add(r), r.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return n === void 0 && (n = new Pp(t), e.set(t, n)), n;
  }
}
class Pp {
  constructor(t) {
    this.id = Cp++, this.code = t, this.usedTimes = 0;
  }
}
function Dp(s, t, e, n, i, r, a) {
  const o = new cc(), l = new Rp(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, d = i.vertexTextures;
  let p = i.precision;
  const v = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function g(T) {
    return c.add(T), T === 0 ? "uv" : `uv${T}`;
  }
  function m(T, y, L, V, k) {
    const q = V.fog, et = k.geometry, $ = T.isMeshStandardMaterial ? V.environment : null, st = (T.isMeshStandardMaterial ? e : t).get(T.envMap || $), K = st && st.mapping === 306 ? st.image.height : null, mt = v[T.type];
    T.precision !== null && (p = i.getMaxPrecision(T.precision), p !== T.precision && console.warn("THREE.WebGLProgram.getParameters:", T.precision, "not supported, using", p, "instead."));
    const xt = et.morphAttributes.position || et.morphAttributes.normal || et.morphAttributes.color, Pt = xt !== void 0 ? xt.length : 0;
    let qt = 0;
    et.morphAttributes.position !== void 0 && (qt = 1), et.morphAttributes.normal !== void 0 && (qt = 2), et.morphAttributes.color !== void 0 && (qt = 3);
    let ee, J, lt, Et;
    if (mt) {
      const ce = Sn[mt];
      ee = ce.vertexShader, J = ce.fragmentShader;
    } else
      ee = T.vertexShader, J = T.fragmentShader, l.update(T), lt = l.getVertexShaderID(T), Et = l.getFragmentShaderID(T);
    const ut = s.getRenderTarget(), Ct = s.state.buffers.depth.getReversed(), Ft = k.isInstancedMesh === !0, kt = k.isBatchedMesh === !0, Kt = !!T.map, Qt = !!T.matcap, xe = !!st, B = !!T.aoMap, Ne = !!T.lightMap, $t = !!T.bumpMap, Gt = !!T.normalMap, Lt = !!T.displacementMap, fe = !!T.emissiveMap, Dt = !!T.metalnessMap, A = !!T.roughnessMap, x = T.anisotropy > 0, z = T.clearcoat > 0, Q = T.dispersion > 0, nt = T.iridescence > 0, j = T.sheen > 0, wt = T.transmission > 0, dt = x && !!T.anisotropyMap, yt = z && !!T.clearcoatMap, Zt = z && !!T.clearcoatNormalMap, rt = z && !!T.clearcoatRoughnessMap, Mt = nt && !!T.iridescenceMap, Nt = nt && !!T.iridescenceThicknessMap, Bt = j && !!T.sheenColorMap, St = j && !!T.sheenRoughnessMap, jt = !!T.specularMap, Ht = !!T.specularColorMap, oe = !!T.specularIntensityMap, F = wt && !!T.transmissionMap, ft = wt && !!T.thicknessMap, Y = !!T.gradientMap, tt = !!T.alphaMap, gt = T.alphaTest > 0, ct = !!T.alphaHash, zt = !!T.extensions;
    let le = 0;
    T.toneMapped && (ut === null || ut.isXRRenderTarget === !0) && (le = s.toneMapping);
    const De = {
      shaderID: mt,
      shaderType: T.type,
      shaderName: T.name,
      vertexShader: ee,
      fragmentShader: J,
      defines: T.defines,
      customVertexShaderID: lt,
      customFragmentShaderID: Et,
      isRawShaderMaterial: T.isRawShaderMaterial === !0,
      glslVersion: T.glslVersion,
      precision: p,
      batching: kt,
      batchingColor: kt && k._colorsTexture !== null,
      instancing: Ft,
      instancingColor: Ft && k.instanceColor !== null,
      instancingMorph: Ft && k.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: ut === null ? s.outputColorSpace : ut.isXRRenderTarget === !0 ? ut.texture.colorSpace : is,
      alphaToCoverage: !!T.alphaToCoverage,
      map: Kt,
      matcap: Qt,
      envMap: xe,
      envMapMode: xe && st.mapping,
      envMapCubeUVHeight: K,
      aoMap: B,
      lightMap: Ne,
      bumpMap: $t,
      normalMap: Gt,
      displacementMap: d && Lt,
      emissiveMap: fe,
      normalMapObjectSpace: Gt && T.normalMapType === 1,
      normalMapTangentSpace: Gt && T.normalMapType === 0,
      metalnessMap: Dt,
      roughnessMap: A,
      anisotropy: x,
      anisotropyMap: dt,
      clearcoat: z,
      clearcoatMap: yt,
      clearcoatNormalMap: Zt,
      clearcoatRoughnessMap: rt,
      dispersion: Q,
      iridescence: nt,
      iridescenceMap: Mt,
      iridescenceThicknessMap: Nt,
      sheen: j,
      sheenColorMap: Bt,
      sheenRoughnessMap: St,
      specularMap: jt,
      specularColorMap: Ht,
      specularIntensityMap: oe,
      transmission: wt,
      transmissionMap: F,
      thicknessMap: ft,
      gradientMap: Y,
      opaque: T.transparent === !1 && T.blending === 1 && T.alphaToCoverage === !1,
      alphaMap: tt,
      alphaTest: gt,
      alphaHash: ct,
      combine: T.combine,
      //
      mapUv: Kt && g(T.map.channel),
      aoMapUv: B && g(T.aoMap.channel),
      lightMapUv: Ne && g(T.lightMap.channel),
      bumpMapUv: $t && g(T.bumpMap.channel),
      normalMapUv: Gt && g(T.normalMap.channel),
      displacementMapUv: Lt && g(T.displacementMap.channel),
      emissiveMapUv: fe && g(T.emissiveMap.channel),
      metalnessMapUv: Dt && g(T.metalnessMap.channel),
      roughnessMapUv: A && g(T.roughnessMap.channel),
      anisotropyMapUv: dt && g(T.anisotropyMap.channel),
      clearcoatMapUv: yt && g(T.clearcoatMap.channel),
      clearcoatNormalMapUv: Zt && g(T.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: rt && g(T.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Mt && g(T.iridescenceMap.channel),
      iridescenceThicknessMapUv: Nt && g(T.iridescenceThicknessMap.channel),
      sheenColorMapUv: Bt && g(T.sheenColorMap.channel),
      sheenRoughnessMapUv: St && g(T.sheenRoughnessMap.channel),
      specularMapUv: jt && g(T.specularMap.channel),
      specularColorMapUv: Ht && g(T.specularColorMap.channel),
      specularIntensityMapUv: oe && g(T.specularIntensityMap.channel),
      transmissionMapUv: F && g(T.transmissionMap.channel),
      thicknessMapUv: ft && g(T.thicknessMap.channel),
      alphaMapUv: tt && g(T.alphaMap.channel),
      //
      vertexTangents: !!et.attributes.tangent && (Gt || x),
      vertexColors: T.vertexColors,
      vertexAlphas: T.vertexColors === !0 && !!et.attributes.color && et.attributes.color.itemSize === 4,
      pointsUvs: k.isPoints === !0 && !!et.attributes.uv && (Kt || tt),
      fog: !!q,
      useFog: T.fog === !0,
      fogExp2: !!q && q.isFogExp2,
      flatShading: T.flatShading === !0,
      sizeAttenuation: T.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Ct,
      skinning: k.isSkinnedMesh === !0,
      morphTargets: et.morphAttributes.position !== void 0,
      morphNormals: et.morphAttributes.normal !== void 0,
      morphColors: et.morphAttributes.color !== void 0,
      morphTargetsCount: Pt,
      morphTextureStride: qt,
      numDirLights: y.directional.length,
      numPointLights: y.point.length,
      numSpotLights: y.spot.length,
      numSpotLightMaps: y.spotLightMap.length,
      numRectAreaLights: y.rectArea.length,
      numHemiLights: y.hemi.length,
      numDirLightShadows: y.directionalShadowMap.length,
      numPointLightShadows: y.pointShadowMap.length,
      numSpotLightShadows: y.spotShadowMap.length,
      numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
      numLightProbes: y.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: T.dithering,
      shadowMapEnabled: s.shadowMap.enabled && L.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: le,
      decodeVideoTexture: Kt && T.map.isVideoTexture === !0 && se.getTransfer(T.map.colorSpace) === ge,
      decodeVideoTextureEmissive: fe && T.emissiveMap.isVideoTexture === !0 && se.getTransfer(T.emissiveMap.colorSpace) === ge,
      premultipliedAlpha: T.premultipliedAlpha,
      doubleSided: T.side === 2,
      flipSided: T.side === 1,
      useDepthPacking: T.depthPacking >= 0,
      depthPacking: T.depthPacking || 0,
      index0AttributeName: T.index0AttributeName,
      extensionClipCullDistance: zt && T.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (zt && T.extensions.multiDraw === !0 || kt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: T.customProgramCacheKey()
    };
    return De.vertexUv1s = c.has(1), De.vertexUv2s = c.has(2), De.vertexUv3s = c.has(3), c.clear(), De;
  }
  function f(T) {
    const y = [];
    if (T.shaderID ? y.push(T.shaderID) : (y.push(T.customVertexShaderID), y.push(T.customFragmentShaderID)), T.defines !== void 0)
      for (const L in T.defines)
        y.push(L), y.push(T.defines[L]);
    return T.isRawShaderMaterial === !1 && (w(y, T), S(y, T), y.push(s.outputColorSpace)), y.push(T.customProgramCacheKey), y.join();
  }
  function w(T, y) {
    T.push(y.precision), T.push(y.outputColorSpace), T.push(y.envMapMode), T.push(y.envMapCubeUVHeight), T.push(y.mapUv), T.push(y.alphaMapUv), T.push(y.lightMapUv), T.push(y.aoMapUv), T.push(y.bumpMapUv), T.push(y.normalMapUv), T.push(y.displacementMapUv), T.push(y.emissiveMapUv), T.push(y.metalnessMapUv), T.push(y.roughnessMapUv), T.push(y.anisotropyMapUv), T.push(y.clearcoatMapUv), T.push(y.clearcoatNormalMapUv), T.push(y.clearcoatRoughnessMapUv), T.push(y.iridescenceMapUv), T.push(y.iridescenceThicknessMapUv), T.push(y.sheenColorMapUv), T.push(y.sheenRoughnessMapUv), T.push(y.specularMapUv), T.push(y.specularColorMapUv), T.push(y.specularIntensityMapUv), T.push(y.transmissionMapUv), T.push(y.thicknessMapUv), T.push(y.combine), T.push(y.fogExp2), T.push(y.sizeAttenuation), T.push(y.morphTargetsCount), T.push(y.morphAttributeCount), T.push(y.numDirLights), T.push(y.numPointLights), T.push(y.numSpotLights), T.push(y.numSpotLightMaps), T.push(y.numHemiLights), T.push(y.numRectAreaLights), T.push(y.numDirLightShadows), T.push(y.numPointLightShadows), T.push(y.numSpotLightShadows), T.push(y.numSpotLightShadowsWithMaps), T.push(y.numLightProbes), T.push(y.shadowMapType), T.push(y.toneMapping), T.push(y.numClippingPlanes), T.push(y.numClipIntersection), T.push(y.depthPacking);
  }
  function S(T, y) {
    o.disableAll(), y.supportsVertexTextures && o.enable(0), y.instancing && o.enable(1), y.instancingColor && o.enable(2), y.instancingMorph && o.enable(3), y.matcap && o.enable(4), y.envMap && o.enable(5), y.normalMapObjectSpace && o.enable(6), y.normalMapTangentSpace && o.enable(7), y.clearcoat && o.enable(8), y.iridescence && o.enable(9), y.alphaTest && o.enable(10), y.vertexColors && o.enable(11), y.vertexAlphas && o.enable(12), y.vertexUv1s && o.enable(13), y.vertexUv2s && o.enable(14), y.vertexUv3s && o.enable(15), y.vertexTangents && o.enable(16), y.anisotropy && o.enable(17), y.alphaHash && o.enable(18), y.batching && o.enable(19), y.dispersion && o.enable(20), y.batchingColor && o.enable(21), T.push(o.mask), o.disableAll(), y.fog && o.enable(0), y.useFog && o.enable(1), y.flatShading && o.enable(2), y.logarithmicDepthBuffer && o.enable(3), y.reverseDepthBuffer && o.enable(4), y.skinning && o.enable(5), y.morphTargets && o.enable(6), y.morphNormals && o.enable(7), y.morphColors && o.enable(8), y.premultipliedAlpha && o.enable(9), y.shadowMapEnabled && o.enable(10), y.doubleSided && o.enable(11), y.flipSided && o.enable(12), y.useDepthPacking && o.enable(13), y.dithering && o.enable(14), y.transmission && o.enable(15), y.sheen && o.enable(16), y.opaque && o.enable(17), y.pointsUvs && o.enable(18), y.decodeVideoTexture && o.enable(19), y.decodeVideoTextureEmissive && o.enable(20), y.alphaToCoverage && o.enable(21), T.push(o.mask);
  }
  function M(T) {
    const y = v[T.type];
    let L;
    if (y) {
      const V = Sn[y];
      L = Br.clone(V.uniforms);
    } else
      L = T.uniforms;
    return L;
  }
  function I(T, y) {
    let L;
    for (let V = 0, k = h.length; V < k; V++) {
      const q = h[V];
      if (q.cacheKey === y) {
        L = q, ++L.usedTimes;
        break;
      }
    }
    return L === void 0 && (L = new Ap(s, y, T, r), h.push(L)), L;
  }
  function C(T) {
    if (--T.usedTimes === 0) {
      const y = h.indexOf(T);
      h[y] = h[h.length - 1], h.pop(), T.destroy();
    }
  }
  function R(T) {
    l.remove(T);
  }
  function P() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: f,
    getUniforms: M,
    acquireProgram: I,
    releaseProgram: C,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: P
  };
}
function Lp() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return s.has(a);
  }
  function e(a) {
    let o = s.get(a);
    return o === void 0 && (o = {}, s.set(a, o)), o;
  }
  function n(a) {
    s.delete(a);
  }
  function i(a, o, l) {
    s.get(a)[o] = l;
  }
  function r() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: i,
    dispose: r
  };
}
function Fp(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.material.id !== t.material.id ? s.material.id - t.material.id : s.z !== t.z ? s.z - t.z : s.id - t.id;
}
function Rl(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.z !== t.z ? t.z - s.z : s.id - t.id;
}
function Pl() {
  const s = [];
  let t = 0;
  const e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u, d, p, v, g, m) {
    let f = s[t];
    return f === void 0 ? (f = {
      id: u.id,
      object: u,
      geometry: d,
      material: p,
      groupOrder: v,
      renderOrder: u.renderOrder,
      z: g,
      group: m
    }, s[t] = f) : (f.id = u.id, f.object = u, f.geometry = d, f.material = p, f.groupOrder = v, f.renderOrder = u.renderOrder, f.z = g, f.group = m), t++, f;
  }
  function o(u, d, p, v, g, m) {
    const f = a(u, d, p, v, g, m);
    p.transmission > 0 ? n.push(f) : p.transparent === !0 ? i.push(f) : e.push(f);
  }
  function l(u, d, p, v, g, m) {
    const f = a(u, d, p, v, g, m);
    p.transmission > 0 ? n.unshift(f) : p.transparent === !0 ? i.unshift(f) : e.unshift(f);
  }
  function c(u, d) {
    e.length > 1 && e.sort(u || Fp), n.length > 1 && n.sort(d || Rl), i.length > 1 && i.sort(d || Rl);
  }
  function h() {
    for (let u = t, d = s.length; u < d; u++) {
      const p = s[u];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: i,
    init: r,
    push: o,
    unshift: l,
    finish: h,
    sort: c
  };
}
function Ip() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    const r = s.get(n);
    let a;
    return r === void 0 ? (a = new Pl(), s.set(n, [a])) : i >= r.length ? (a = new Pl(), r.push(a)) : a = r[i], a;
  }
  function e() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Up() {
  const s = {};
  return {
    get: function(t) {
      if (s[t.id] !== void 0)
        return s[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new b(),
            color: new ht()
          };
          break;
        case "SpotLight":
          e = {
            position: new b(),
            direction: new b(),
            color: new ht(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new b(),
            color: new ht(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new b(),
            skyColor: new ht(),
            groundColor: new ht()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new ht(),
            position: new b(),
            halfWidth: new b(),
            halfHeight: new b()
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
function Np() {
  const s = {};
  return {
    get: function(t) {
      if (s[t.id] !== void 0)
        return s[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new at()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new at()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new at(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
let Bp = 0;
function Op(s, t) {
  return (t.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s.map ? 1 : 0);
}
function zp(s) {
  const t = new Up(), e = Np(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let c = 0; c < 9; c++) n.probe.push(new b());
  const i = new b(), r = new ue(), a = new ue();
  function o(c) {
    let h = 0, u = 0, d = 0;
    for (let T = 0; T < 9; T++) n.probe[T].set(0, 0, 0);
    let p = 0, v = 0, g = 0, m = 0, f = 0, w = 0, S = 0, M = 0, I = 0, C = 0, R = 0;
    c.sort(Op);
    for (let T = 0, y = c.length; T < y; T++) {
      const L = c[T], V = L.color, k = L.intensity, q = L.distance, et = L.shadow && L.shadow.map ? L.shadow.map.texture : null;
      if (L.isAmbientLight)
        h += V.r * k, u += V.g * k, d += V.b * k;
      else if (L.isLightProbe) {
        for (let $ = 0; $ < 9; $++)
          n.probe[$].addScaledVector(L.sh.coefficients[$], k);
        R++;
      } else if (L.isDirectionalLight) {
        const $ = t.get(L);
        if ($.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const st = L.shadow, K = e.get(L);
          K.shadowIntensity = st.intensity, K.shadowBias = st.bias, K.shadowNormalBias = st.normalBias, K.shadowRadius = st.radius, K.shadowMapSize = st.mapSize, n.directionalShadow[p] = K, n.directionalShadowMap[p] = et, n.directionalShadowMatrix[p] = L.shadow.matrix, w++;
        }
        n.directional[p] = $, p++;
      } else if (L.isSpotLight) {
        const $ = t.get(L);
        $.position.setFromMatrixPosition(L.matrixWorld), $.color.copy(V).multiplyScalar(k), $.distance = q, $.coneCos = Math.cos(L.angle), $.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), $.decay = L.decay, n.spot[g] = $;
        const st = L.shadow;
        if (L.map && (n.spotLightMap[I] = L.map, I++, st.updateMatrices(L), L.castShadow && C++), n.spotLightMatrix[g] = st.matrix, L.castShadow) {
          const K = e.get(L);
          K.shadowIntensity = st.intensity, K.shadowBias = st.bias, K.shadowNormalBias = st.normalBias, K.shadowRadius = st.radius, K.shadowMapSize = st.mapSize, n.spotShadow[g] = K, n.spotShadowMap[g] = et, M++;
        }
        g++;
      } else if (L.isRectAreaLight) {
        const $ = t.get(L);
        $.color.copy(V).multiplyScalar(k), $.halfWidth.set(L.width * 0.5, 0, 0), $.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[m] = $, m++;
      } else if (L.isPointLight) {
        const $ = t.get(L);
        if ($.color.copy(L.color).multiplyScalar(L.intensity), $.distance = L.distance, $.decay = L.decay, L.castShadow) {
          const st = L.shadow, K = e.get(L);
          K.shadowIntensity = st.intensity, K.shadowBias = st.bias, K.shadowNormalBias = st.normalBias, K.shadowRadius = st.radius, K.shadowMapSize = st.mapSize, K.shadowCameraNear = st.camera.near, K.shadowCameraFar = st.camera.far, n.pointShadow[v] = K, n.pointShadowMap[v] = et, n.pointShadowMatrix[v] = L.shadow.matrix, S++;
        }
        n.point[v] = $, v++;
      } else if (L.isHemisphereLight) {
        const $ = t.get(L);
        $.skyColor.copy(L.color).multiplyScalar(k), $.groundColor.copy(L.groundColor).multiplyScalar(k), n.hemi[f] = $, f++;
      }
    }
    m > 0 && (s.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = pt.LTC_FLOAT_1, n.rectAreaLTC2 = pt.LTC_FLOAT_2) : (n.rectAreaLTC1 = pt.LTC_HALF_1, n.rectAreaLTC2 = pt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const P = n.hash;
    (P.directionalLength !== p || P.pointLength !== v || P.spotLength !== g || P.rectAreaLength !== m || P.hemiLength !== f || P.numDirectionalShadows !== w || P.numPointShadows !== S || P.numSpotShadows !== M || P.numSpotMaps !== I || P.numLightProbes !== R) && (n.directional.length = p, n.spot.length = g, n.rectArea.length = m, n.point.length = v, n.hemi.length = f, n.directionalShadow.length = w, n.directionalShadowMap.length = w, n.pointShadow.length = S, n.pointShadowMap.length = S, n.spotShadow.length = M, n.spotShadowMap.length = M, n.directionalShadowMatrix.length = w, n.pointShadowMatrix.length = S, n.spotLightMatrix.length = M + I - C, n.spotLightMap.length = I, n.numSpotLightShadowsWithMaps = C, n.numLightProbes = R, P.directionalLength = p, P.pointLength = v, P.spotLength = g, P.rectAreaLength = m, P.hemiLength = f, P.numDirectionalShadows = w, P.numPointShadows = S, P.numSpotShadows = M, P.numSpotMaps = I, P.numLightProbes = R, n.version = Bp++);
  }
  function l(c, h) {
    let u = 0, d = 0, p = 0, v = 0, g = 0;
    const m = h.matrixWorldInverse;
    for (let f = 0, w = c.length; f < w; f++) {
      const S = c[f];
      if (S.isDirectionalLight) {
        const M = n.directional[u];
        M.direction.setFromMatrixPosition(S.matrixWorld), i.setFromMatrixPosition(S.target.matrixWorld), M.direction.sub(i), M.direction.transformDirection(m), u++;
      } else if (S.isSpotLight) {
        const M = n.spot[p];
        M.position.setFromMatrixPosition(S.matrixWorld), M.position.applyMatrix4(m), M.direction.setFromMatrixPosition(S.matrixWorld), i.setFromMatrixPosition(S.target.matrixWorld), M.direction.sub(i), M.direction.transformDirection(m), p++;
      } else if (S.isRectAreaLight) {
        const M = n.rectArea[v];
        M.position.setFromMatrixPosition(S.matrixWorld), M.position.applyMatrix4(m), a.identity(), r.copy(S.matrixWorld), r.premultiply(m), a.extractRotation(r), M.halfWidth.set(S.width * 0.5, 0, 0), M.halfHeight.set(0, S.height * 0.5, 0), M.halfWidth.applyMatrix4(a), M.halfHeight.applyMatrix4(a), v++;
      } else if (S.isPointLight) {
        const M = n.point[d];
        M.position.setFromMatrixPosition(S.matrixWorld), M.position.applyMatrix4(m), d++;
      } else if (S.isHemisphereLight) {
        const M = n.hemi[g];
        M.direction.setFromMatrixPosition(S.matrixWorld), M.direction.transformDirection(m), g++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function Dl(s) {
  const t = new zp(s), e = [], n = [];
  function i(h) {
    c.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function a(h) {
    n.push(h);
  }
  function o() {
    t.setup(e);
  }
  function l(h) {
    t.setupView(e, h);
  }
  const c = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {}
  };
  return {
    init: i,
    state: c,
    setupLights: o,
    setupLightsView: l,
    pushLight: r,
    pushShadow: a
  };
}
function kp(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    const a = t.get(i);
    let o;
    return a === void 0 ? (o = new Dl(s), t.set(i, [o])) : r >= a.length ? (o = new Dl(s), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class Gp extends ti {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.depthPacking = 3200, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class Vp extends ti {
  static get type() {
    return "MeshDistanceMaterial";
  }
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
const Hp = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Wp = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Xp(s, t, e) {
  let n = new Ja();
  const i = new at(), r = new at(), a = new re(), o = new Gp({ depthPacking: 3201 }), l = new Vp(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, d = new Ee({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new at() },
      radius: { value: 4 }
    },
    vertexShader: Hp,
    fragmentShader: Wp
  }), p = d.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const v = new Se();
  v.setAttribute(
    "position",
    new be(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const g = new X(v, d), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let f = this.type;
  this.render = function(C, R, P) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || C.length === 0) return;
    const T = s.getRenderTarget(), y = s.getActiveCubeFace(), L = s.getActiveMipmapLevel(), V = s.state;
    V.setBlending(0), V.buffers.color.setClear(1, 1, 1, 1), V.buffers.depth.setTest(!0), V.setScissorTest(!1);
    const k = f !== 3 && this.type === 3, q = f === 3 && this.type !== 3;
    for (let et = 0, $ = C.length; et < $; et++) {
      const st = C[et], K = st.shadow;
      if (K === void 0) {
        console.warn("THREE.WebGLShadowMap:", st, "has no shadow.");
        continue;
      }
      if (K.autoUpdate === !1 && K.needsUpdate === !1) continue;
      i.copy(K.mapSize);
      const mt = K.getFrameExtents();
      if (i.multiply(mt), r.copy(K.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / mt.x), i.x = r.x * mt.x, K.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / mt.y), i.y = r.y * mt.y, K.mapSize.y = r.y)), K.map === null || k === !0 || q === !0) {
        const Pt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        K.map !== null && K.map.dispose(), K.map = new Mn(i.x, i.y, Pt), K.map.texture.name = st.name + ".shadowMap", K.camera.updateProjectionMatrix();
      }
      s.setRenderTarget(K.map), s.clear();
      const xt = K.getViewportCount();
      for (let Pt = 0; Pt < xt; Pt++) {
        const qt = K.getViewport(Pt);
        a.set(
          r.x * qt.x,
          r.y * qt.y,
          r.x * qt.z,
          r.y * qt.w
        ), V.viewport(a), K.updateMatrices(st, Pt), n = K.getFrustum(), M(R, P, K.camera, st, this.type);
      }
      K.isPointLightShadow !== !0 && this.type === 3 && w(K, P), K.needsUpdate = !1;
    }
    f = this.type, m.needsUpdate = !1, s.setRenderTarget(T, y, L);
  };
  function w(C, R) {
    const P = t.update(g);
    d.defines.VSM_SAMPLES !== C.blurSamples && (d.defines.VSM_SAMPLES = C.blurSamples, p.defines.VSM_SAMPLES = C.blurSamples, d.needsUpdate = !0, p.needsUpdate = !0), C.mapPass === null && (C.mapPass = new Mn(i.x, i.y)), d.uniforms.shadow_pass.value = C.map.texture, d.uniforms.resolution.value = C.mapSize, d.uniforms.radius.value = C.radius, s.setRenderTarget(C.mapPass), s.clear(), s.renderBufferDirect(R, null, P, d, g, null), p.uniforms.shadow_pass.value = C.mapPass.texture, p.uniforms.resolution.value = C.mapSize, p.uniforms.radius.value = C.radius, s.setRenderTarget(C.map), s.clear(), s.renderBufferDirect(R, null, P, p, g, null);
  }
  function S(C, R, P, T) {
    let y = null;
    const L = P.isPointLight === !0 ? C.customDistanceMaterial : C.customDepthMaterial;
    if (L !== void 0)
      y = L;
    else if (y = P.isPointLight === !0 ? l : o, s.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const V = y.uuid, k = R.uuid;
      let q = c[V];
      q === void 0 && (q = {}, c[V] = q);
      let et = q[k];
      et === void 0 && (et = y.clone(), q[k] = et, R.addEventListener("dispose", I)), y = et;
    }
    if (y.visible = R.visible, y.wireframe = R.wireframe, T === 3 ? y.side = R.shadowSide !== null ? R.shadowSide : R.side : y.side = R.shadowSide !== null ? R.shadowSide : u[R.side], y.alphaMap = R.alphaMap, y.alphaTest = R.alphaTest, y.map = R.map, y.clipShadows = R.clipShadows, y.clippingPlanes = R.clippingPlanes, y.clipIntersection = R.clipIntersection, y.displacementMap = R.displacementMap, y.displacementScale = R.displacementScale, y.displacementBias = R.displacementBias, y.wireframeLinewidth = R.wireframeLinewidth, y.linewidth = R.linewidth, P.isPointLight === !0 && y.isMeshDistanceMaterial === !0) {
      const V = s.properties.get(y);
      V.light = P;
    }
    return y;
  }
  function M(C, R, P, T, y) {
    if (C.visible === !1) return;
    if (C.layers.test(R.layers) && (C.isMesh || C.isLine || C.isPoints) && (C.castShadow || C.receiveShadow && y === 3) && (!C.frustumCulled || n.intersectsObject(C))) {
      C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, C.matrixWorld);
      const k = t.update(C), q = C.material;
      if (Array.isArray(q)) {
        const et = k.groups;
        for (let $ = 0, st = et.length; $ < st; $++) {
          const K = et[$], mt = q[K.materialIndex];
          if (mt && mt.visible) {
            const xt = S(C, mt, T, y);
            C.onBeforeShadow(s, C, R, P, k, xt, K), s.renderBufferDirect(P, null, k, xt, C, K), C.onAfterShadow(s, C, R, P, k, xt, K);
          }
        }
      } else if (q.visible) {
        const et = S(C, q, T, y);
        C.onBeforeShadow(s, C, R, P, k, et, null), s.renderBufferDirect(P, null, k, et, C, null), C.onAfterShadow(s, C, R, P, k, et, null);
      }
    }
    const V = C.children;
    for (let k = 0, q = V.length; k < q; k++)
      M(V[k], R, P, T, y);
  }
  function I(C) {
    C.target.removeEventListener("dispose", I);
    for (const P in c) {
      const T = c[P], y = C.target.uuid;
      y in T && (T[y].dispose(), delete T[y]);
    }
  }
}
const qp = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Yp(s, t) {
  function e() {
    let F = !1;
    const ft = new re();
    let Y = null;
    const tt = new re(0, 0, 0, 0);
    return {
      setMask: function(gt) {
        Y !== gt && !F && (s.colorMask(gt, gt, gt, gt), Y = gt);
      },
      setLocked: function(gt) {
        F = gt;
      },
      setClear: function(gt, ct, zt, le, De) {
        De === !0 && (gt *= le, ct *= le, zt *= le), ft.set(gt, ct, zt, le), tt.equals(ft) === !1 && (s.clearColor(gt, ct, zt, le), tt.copy(ft));
      },
      reset: function() {
        F = !1, Y = null, tt.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let F = !1, ft = !1, Y = null, tt = null, gt = null;
    return {
      setReversed: function(ct) {
        if (ft !== ct) {
          const zt = t.get("EXT_clip_control");
          ft ? zt.clipControlEXT(zt.LOWER_LEFT_EXT, zt.ZERO_TO_ONE_EXT) : zt.clipControlEXT(zt.LOWER_LEFT_EXT, zt.NEGATIVE_ONE_TO_ONE_EXT);
          const le = gt;
          gt = null, this.setClear(le);
        }
        ft = ct;
      },
      getReversed: function() {
        return ft;
      },
      setTest: function(ct) {
        ct ? ut(s.DEPTH_TEST) : Ct(s.DEPTH_TEST);
      },
      setMask: function(ct) {
        Y !== ct && !F && (s.depthMask(ct), Y = ct);
      },
      setFunc: function(ct) {
        if (ft && (ct = qp[ct]), tt !== ct) {
          switch (ct) {
            case 0:
              s.depthFunc(s.NEVER);
              break;
            case 1:
              s.depthFunc(s.ALWAYS);
              break;
            case 2:
              s.depthFunc(s.LESS);
              break;
            case 3:
              s.depthFunc(s.LEQUAL);
              break;
            case 4:
              s.depthFunc(s.EQUAL);
              break;
            case 5:
              s.depthFunc(s.GEQUAL);
              break;
            case 6:
              s.depthFunc(s.GREATER);
              break;
            case 7:
              s.depthFunc(s.NOTEQUAL);
              break;
            default:
              s.depthFunc(s.LEQUAL);
          }
          tt = ct;
        }
      },
      setLocked: function(ct) {
        F = ct;
      },
      setClear: function(ct) {
        gt !== ct && (ft && (ct = 1 - ct), s.clearDepth(ct), gt = ct);
      },
      reset: function() {
        F = !1, Y = null, tt = null, gt = null, ft = !1;
      }
    };
  }
  function i() {
    let F = !1, ft = null, Y = null, tt = null, gt = null, ct = null, zt = null, le = null, De = null;
    return {
      setTest: function(ce) {
        F || (ce ? ut(s.STENCIL_TEST) : Ct(s.STENCIL_TEST));
      },
      setMask: function(ce) {
        ft !== ce && !F && (s.stencilMask(ce), ft = ce);
      },
      setFunc: function(ce, Ye, on) {
        (Y !== ce || tt !== Ye || gt !== on) && (s.stencilFunc(ce, Ye, on), Y = ce, tt = Ye, gt = on);
      },
      setOp: function(ce, Ye, on) {
        (ct !== ce || zt !== Ye || le !== on) && (s.stencilOp(ce, Ye, on), ct = ce, zt = Ye, le = on);
      },
      setLocked: function(ce) {
        F = ce;
      },
      setClear: function(ce) {
        De !== ce && (s.clearStencil(ce), De = ce);
      },
      reset: function() {
        F = !1, ft = null, Y = null, tt = null, gt = null, ct = null, zt = null, le = null, De = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), p = [], v = null, g = !1, m = null, f = null, w = null, S = null, M = null, I = null, C = null, R = new ht(0, 0, 0), P = 0, T = !1, y = null, L = null, V = null, k = null, q = null;
  const et = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let $ = !1, st = 0;
  const K = s.getParameter(s.VERSION);
  K.indexOf("WebGL") !== -1 ? (st = parseFloat(/^WebGL (\d)/.exec(K)[1]), $ = st >= 1) : K.indexOf("OpenGL ES") !== -1 && (st = parseFloat(/^OpenGL ES (\d)/.exec(K)[1]), $ = st >= 2);
  let mt = null, xt = {};
  const Pt = s.getParameter(s.SCISSOR_BOX), qt = s.getParameter(s.VIEWPORT), ee = new re().fromArray(Pt), J = new re().fromArray(qt);
  function lt(F, ft, Y, tt) {
    const gt = new Uint8Array(4), ct = s.createTexture();
    s.bindTexture(F, ct), s.texParameteri(F, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(F, s.TEXTURE_MAG_FILTER, s.NEAREST);
    for (let zt = 0; zt < Y; zt++)
      F === s.TEXTURE_3D || F === s.TEXTURE_2D_ARRAY ? s.texImage3D(ft, 0, s.RGBA, 1, 1, tt, 0, s.RGBA, s.UNSIGNED_BYTE, gt) : s.texImage2D(ft + zt, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, gt);
    return ct;
  }
  const Et = {};
  Et[s.TEXTURE_2D] = lt(s.TEXTURE_2D, s.TEXTURE_2D, 1), Et[s.TEXTURE_CUBE_MAP] = lt(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Et[s.TEXTURE_2D_ARRAY] = lt(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), Et[s.TEXTURE_3D] = lt(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ut(s.DEPTH_TEST), a.setFunc(3), $t(!1), Gt(1), ut(s.CULL_FACE), B(0);
  function ut(F) {
    h[F] !== !0 && (s.enable(F), h[F] = !0);
  }
  function Ct(F) {
    h[F] !== !1 && (s.disable(F), h[F] = !1);
  }
  function Ft(F, ft) {
    return u[F] !== ft ? (s.bindFramebuffer(F, ft), u[F] = ft, F === s.DRAW_FRAMEBUFFER && (u[s.FRAMEBUFFER] = ft), F === s.FRAMEBUFFER && (u[s.DRAW_FRAMEBUFFER] = ft), !0) : !1;
  }
  function kt(F, ft) {
    let Y = p, tt = !1;
    if (F) {
      Y = d.get(ft), Y === void 0 && (Y = [], d.set(ft, Y));
      const gt = F.textures;
      if (Y.length !== gt.length || Y[0] !== s.COLOR_ATTACHMENT0) {
        for (let ct = 0, zt = gt.length; ct < zt; ct++)
          Y[ct] = s.COLOR_ATTACHMENT0 + ct;
        Y.length = gt.length, tt = !0;
      }
    } else
      Y[0] !== s.BACK && (Y[0] = s.BACK, tt = !0);
    tt && s.drawBuffers(Y);
  }
  function Kt(F) {
    return v !== F ? (s.useProgram(F), v = F, !0) : !1;
  }
  const Qt = {
    100: s.FUNC_ADD,
    101: s.FUNC_SUBTRACT,
    102: s.FUNC_REVERSE_SUBTRACT
  };
  Qt[103] = s.MIN, Qt[104] = s.MAX;
  const xe = {
    200: s.ZERO,
    201: s.ONE,
    202: s.SRC_COLOR,
    204: s.SRC_ALPHA,
    210: s.SRC_ALPHA_SATURATE,
    208: s.DST_COLOR,
    206: s.DST_ALPHA,
    203: s.ONE_MINUS_SRC_COLOR,
    205: s.ONE_MINUS_SRC_ALPHA,
    209: s.ONE_MINUS_DST_COLOR,
    207: s.ONE_MINUS_DST_ALPHA,
    211: s.CONSTANT_COLOR,
    212: s.ONE_MINUS_CONSTANT_COLOR,
    213: s.CONSTANT_ALPHA,
    214: s.ONE_MINUS_CONSTANT_ALPHA
  };
  function B(F, ft, Y, tt, gt, ct, zt, le, De, ce) {
    if (F === 0) {
      g === !0 && (Ct(s.BLEND), g = !1);
      return;
    }
    if (g === !1 && (ut(s.BLEND), g = !0), F !== 5) {
      if (F !== m || ce !== T) {
        if ((f !== 100 || M !== 100) && (s.blendEquation(s.FUNC_ADD), f = 100, M = 100), ce)
          switch (F) {
            case 1:
              s.blendFuncSeparate(s.ONE, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              s.blendFunc(s.ONE, s.ONE);
              break;
            case 3:
              s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
              break;
            case 4:
              s.blendFuncSeparate(s.ZERO, s.SRC_COLOR, s.ZERO, s.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", F);
              break;
          }
        else
          switch (F) {
            case 1:
              s.blendFuncSeparate(s.SRC_ALPHA, s.ONE_MINUS_SRC_ALPHA, s.ONE, s.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              s.blendFunc(s.SRC_ALPHA, s.ONE);
              break;
            case 3:
              s.blendFuncSeparate(s.ZERO, s.ONE_MINUS_SRC_COLOR, s.ZERO, s.ONE);
              break;
            case 4:
              s.blendFunc(s.ZERO, s.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", F);
              break;
          }
        w = null, S = null, I = null, C = null, R.set(0, 0, 0), P = 0, m = F, T = ce;
      }
      return;
    }
    gt = gt || ft, ct = ct || Y, zt = zt || tt, (ft !== f || gt !== M) && (s.blendEquationSeparate(Qt[ft], Qt[gt]), f = ft, M = gt), (Y !== w || tt !== S || ct !== I || zt !== C) && (s.blendFuncSeparate(xe[Y], xe[tt], xe[ct], xe[zt]), w = Y, S = tt, I = ct, C = zt), (le.equals(R) === !1 || De !== P) && (s.blendColor(le.r, le.g, le.b, De), R.copy(le), P = De), m = F, T = !1;
  }
  function Ne(F, ft) {
    F.side === 2 ? Ct(s.CULL_FACE) : ut(s.CULL_FACE);
    let Y = F.side === 1;
    ft && (Y = !Y), $t(Y), F.blending === 1 && F.transparent === !1 ? B(0) : B(F.blending, F.blendEquation, F.blendSrc, F.blendDst, F.blendEquationAlpha, F.blendSrcAlpha, F.blendDstAlpha, F.blendColor, F.blendAlpha, F.premultipliedAlpha), a.setFunc(F.depthFunc), a.setTest(F.depthTest), a.setMask(F.depthWrite), r.setMask(F.colorWrite);
    const tt = F.stencilWrite;
    o.setTest(tt), tt && (o.setMask(F.stencilWriteMask), o.setFunc(F.stencilFunc, F.stencilRef, F.stencilFuncMask), o.setOp(F.stencilFail, F.stencilZFail, F.stencilZPass)), fe(F.polygonOffset, F.polygonOffsetFactor, F.polygonOffsetUnits), F.alphaToCoverage === !0 ? ut(s.SAMPLE_ALPHA_TO_COVERAGE) : Ct(s.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function $t(F) {
    y !== F && (F ? s.frontFace(s.CW) : s.frontFace(s.CCW), y = F);
  }
  function Gt(F) {
    F !== 0 ? (ut(s.CULL_FACE), F !== L && (F === 1 ? s.cullFace(s.BACK) : F === 2 ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : Ct(s.CULL_FACE), L = F;
  }
  function Lt(F) {
    F !== V && ($ && s.lineWidth(F), V = F);
  }
  function fe(F, ft, Y) {
    F ? (ut(s.POLYGON_OFFSET_FILL), (k !== ft || q !== Y) && (s.polygonOffset(ft, Y), k = ft, q = Y)) : Ct(s.POLYGON_OFFSET_FILL);
  }
  function Dt(F) {
    F ? ut(s.SCISSOR_TEST) : Ct(s.SCISSOR_TEST);
  }
  function A(F) {
    F === void 0 && (F = s.TEXTURE0 + et - 1), mt !== F && (s.activeTexture(F), mt = F);
  }
  function x(F, ft, Y) {
    Y === void 0 && (mt === null ? Y = s.TEXTURE0 + et - 1 : Y = mt);
    let tt = xt[Y];
    tt === void 0 && (tt = { type: void 0, texture: void 0 }, xt[Y] = tt), (tt.type !== F || tt.texture !== ft) && (mt !== Y && (s.activeTexture(Y), mt = Y), s.bindTexture(F, ft || Et[F]), tt.type = F, tt.texture = ft);
  }
  function z() {
    const F = xt[mt];
    F !== void 0 && F.type !== void 0 && (s.bindTexture(F.type, null), F.type = void 0, F.texture = void 0);
  }
  function Q() {
    try {
      s.compressedTexImage2D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function nt() {
    try {
      s.compressedTexImage3D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function j() {
    try {
      s.texSubImage2D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function wt() {
    try {
      s.texSubImage3D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function dt() {
    try {
      s.compressedTexSubImage2D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function yt() {
    try {
      s.compressedTexSubImage3D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Zt() {
    try {
      s.texStorage2D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function rt() {
    try {
      s.texStorage3D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Mt() {
    try {
      s.texImage2D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Nt() {
    try {
      s.texImage3D.apply(s, arguments);
    } catch (F) {
      console.error("THREE.WebGLState:", F);
    }
  }
  function Bt(F) {
    ee.equals(F) === !1 && (s.scissor(F.x, F.y, F.z, F.w), ee.copy(F));
  }
  function St(F) {
    J.equals(F) === !1 && (s.viewport(F.x, F.y, F.z, F.w), J.copy(F));
  }
  function jt(F, ft) {
    let Y = c.get(ft);
    Y === void 0 && (Y = /* @__PURE__ */ new WeakMap(), c.set(ft, Y));
    let tt = Y.get(F);
    tt === void 0 && (tt = s.getUniformBlockIndex(ft, F.name), Y.set(F, tt));
  }
  function Ht(F, ft) {
    const tt = c.get(ft).get(F);
    l.get(ft) !== tt && (s.uniformBlockBinding(ft, tt, F.__bindingPointIndex), l.set(ft, tt));
  }
  function oe() {
    s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(!0, !0, !0, !0), s.clearColor(0, 0, 0, 0), s.depthMask(!0), s.depthFunc(s.LESS), a.setReversed(!1), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), h = {}, mt = null, xt = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), p = [], v = null, g = !1, m = null, f = null, w = null, S = null, M = null, I = null, C = null, R = new ht(0, 0, 0), P = 0, T = !1, y = null, L = null, V = null, k = null, q = null, ee.set(0, 0, s.canvas.width, s.canvas.height), J.set(0, 0, s.canvas.width, s.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: ut,
    disable: Ct,
    bindFramebuffer: Ft,
    drawBuffers: kt,
    useProgram: Kt,
    setBlending: B,
    setMaterial: Ne,
    setFlipSided: $t,
    setCullFace: Gt,
    setLineWidth: Lt,
    setPolygonOffset: fe,
    setScissorTest: Dt,
    activeTexture: A,
    bindTexture: x,
    unbindTexture: z,
    compressedTexImage2D: Q,
    compressedTexImage3D: nt,
    texImage2D: Mt,
    texImage3D: Nt,
    updateUBOMapping: jt,
    uniformBlockBinding: Ht,
    texStorage2D: Zt,
    texStorage3D: rt,
    texSubImage2D: j,
    texSubImage3D: wt,
    compressedTexSubImage2D: dt,
    compressedTexSubImage3D: yt,
    scissor: Bt,
    viewport: St,
    reset: oe
  };
}
function Ll(s, t, e, n) {
  const i = $p(n);
  switch (e) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case 1021:
      return s * t;
    case 1024:
      return s * t;
    case 1025:
      return s * t * 2;
    case 1028:
      return s * t / i.components * i.byteLength;
    case 1029:
      return s * t / i.components * i.byteLength;
    case 1030:
      return s * t * 2 / i.components * i.byteLength;
    case 1031:
      return s * t * 2 / i.components * i.byteLength;
    case 1022:
      return s * t * 3 / i.components * i.byteLength;
    case 1023:
      return s * t * 4 / i.components * i.byteLength;
    case 1033:
      return s * t * 4 / i.components * i.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case 33776:
    case 33777:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 33778:
    case 33779:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case 35841:
    case 35843:
      return Math.max(s, 16) * Math.max(t, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(s, 8) * Math.max(t, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case 36196:
    case 37492:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 37496:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case 37808:
      return Math.floor((s + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case 37809:
      return Math.floor((s + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case 37810:
      return Math.floor((s + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case 37811:
      return Math.floor((s + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case 37812:
      return Math.floor((s + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case 37813:
      return Math.floor((s + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case 37814:
      return Math.floor((s + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case 37815:
      return Math.floor((s + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case 37816:
      return Math.floor((s + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case 37817:
      return Math.floor((s + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case 37818:
      return Math.floor((s + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case 37819:
      return Math.floor((s + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case 37820:
      return Math.floor((s + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case 37821:
      return Math.floor((s + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case 36492:
    case 36494:
    case 36495:
      return Math.ceil(s / 4) * Math.ceil(t / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case 36283:
    case 36284:
      return Math.ceil(s / 4) * Math.ceil(t / 4) * 8;
    case 36285:
    case 36286:
      return Math.ceil(s / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function $p(s) {
  switch (s) {
    case 1009:
    case 1010:
      return { byteLength: 1, components: 1 };
    case 1012:
    case 1011:
    case 1016:
      return { byteLength: 2, components: 1 };
    case 1017:
    case 1018:
      return { byteLength: 2, components: 4 };
    case 1014:
    case 1013:
    case 1015:
      return { byteLength: 4, components: 1 };
    case 35902:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${s}.`);
}
function Kp(s, t, e, n, i, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new at(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let p = !1;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function v(A, x) {
    return p ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, x)
    ) : Us("canvas");
  }
  function g(A, x, z) {
    let Q = 1;
    const nt = Dt(A);
    if ((nt.width > z || nt.height > z) && (Q = z / Math.max(nt.width, nt.height)), Q < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const j = Math.floor(Q * nt.width), wt = Math.floor(Q * nt.height);
        u === void 0 && (u = v(j, wt));
        const dt = x ? v(j, wt) : u;
        return dt.width = j, dt.height = wt, dt.getContext("2d").drawImage(A, 0, 0, j, wt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + nt.width + "x" + nt.height + ") to (" + j + "x" + wt + ")."), dt;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + nt.width + "x" + nt.height + ")."), A;
    return A;
  }
  function m(A) {
    return A.generateMipmaps;
  }
  function f(A) {
    s.generateMipmap(A);
  }
  function w(A) {
    return A.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? s.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? s.TEXTURE_2D_ARRAY : s.TEXTURE_2D;
  }
  function S(A, x, z, Q, nt = !1) {
    if (A !== null) {
      if (s[A] !== void 0) return s[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let j = x;
    if (x === s.RED && (z === s.FLOAT && (j = s.R32F), z === s.HALF_FLOAT && (j = s.R16F), z === s.UNSIGNED_BYTE && (j = s.R8)), x === s.RED_INTEGER && (z === s.UNSIGNED_BYTE && (j = s.R8UI), z === s.UNSIGNED_SHORT && (j = s.R16UI), z === s.UNSIGNED_INT && (j = s.R32UI), z === s.BYTE && (j = s.R8I), z === s.SHORT && (j = s.R16I), z === s.INT && (j = s.R32I)), x === s.RG && (z === s.FLOAT && (j = s.RG32F), z === s.HALF_FLOAT && (j = s.RG16F), z === s.UNSIGNED_BYTE && (j = s.RG8)), x === s.RG_INTEGER && (z === s.UNSIGNED_BYTE && (j = s.RG8UI), z === s.UNSIGNED_SHORT && (j = s.RG16UI), z === s.UNSIGNED_INT && (j = s.RG32UI), z === s.BYTE && (j = s.RG8I), z === s.SHORT && (j = s.RG16I), z === s.INT && (j = s.RG32I)), x === s.RGB_INTEGER && (z === s.UNSIGNED_BYTE && (j = s.RGB8UI), z === s.UNSIGNED_SHORT && (j = s.RGB16UI), z === s.UNSIGNED_INT && (j = s.RGB32UI), z === s.BYTE && (j = s.RGB8I), z === s.SHORT && (j = s.RGB16I), z === s.INT && (j = s.RGB32I)), x === s.RGBA_INTEGER && (z === s.UNSIGNED_BYTE && (j = s.RGBA8UI), z === s.UNSIGNED_SHORT && (j = s.RGBA16UI), z === s.UNSIGNED_INT && (j = s.RGBA32UI), z === s.BYTE && (j = s.RGBA8I), z === s.SHORT && (j = s.RGBA16I), z === s.INT && (j = s.RGBA32I)), x === s.RGB && z === s.UNSIGNED_INT_5_9_9_9_REV && (j = s.RGB9_E5), x === s.RGBA) {
      const wt = nt ? Gr : se.getTransfer(Q);
      z === s.FLOAT && (j = s.RGBA32F), z === s.HALF_FLOAT && (j = s.RGBA16F), z === s.UNSIGNED_BYTE && (j = wt === ge ? s.SRGB8_ALPHA8 : s.RGBA8), z === s.UNSIGNED_SHORT_4_4_4_4 && (j = s.RGBA4), z === s.UNSIGNED_SHORT_5_5_5_1 && (j = s.RGB5_A1);
    }
    return (j === s.R16F || j === s.R32F || j === s.RG16F || j === s.RG32F || j === s.RGBA16F || j === s.RGBA32F) && t.get("EXT_color_buffer_float"), j;
  }
  function M(A, x) {
    let z;
    return A ? x === null || x === 1014 || x === 1020 ? z = s.DEPTH24_STENCIL8 : x === 1015 ? z = s.DEPTH32F_STENCIL8 : x === 1012 && (z = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === 1014 || x === 1020 ? z = s.DEPTH_COMPONENT24 : x === 1015 ? z = s.DEPTH_COMPONENT32F : x === 1012 && (z = s.DEPTH_COMPONENT16), z;
  }
  function I(A, x) {
    return m(A) === !0 || A.isFramebufferTexture && A.minFilter !== 1003 && A.minFilter !== 1006 ? Math.log2(Math.max(x.width, x.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? x.mipmaps.length : 1;
  }
  function C(A) {
    const x = A.target;
    x.removeEventListener("dispose", C), P(x), x.isVideoTexture && h.delete(x);
  }
  function R(A) {
    const x = A.target;
    x.removeEventListener("dispose", R), y(x);
  }
  function P(A) {
    const x = n.get(A);
    if (x.__webglInit === void 0) return;
    const z = A.source, Q = d.get(z);
    if (Q) {
      const nt = Q[x.__cacheKey];
      nt.usedTimes--, nt.usedTimes === 0 && T(A), Object.keys(Q).length === 0 && d.delete(z);
    }
    n.remove(A);
  }
  function T(A) {
    const x = n.get(A);
    s.deleteTexture(x.__webglTexture);
    const z = A.source, Q = d.get(z);
    delete Q[x.__cacheKey], a.memory.textures--;
  }
  function y(A) {
    const x = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let Q = 0; Q < 6; Q++) {
        if (Array.isArray(x.__webglFramebuffer[Q]))
          for (let nt = 0; nt < x.__webglFramebuffer[Q].length; nt++) s.deleteFramebuffer(x.__webglFramebuffer[Q][nt]);
        else
          s.deleteFramebuffer(x.__webglFramebuffer[Q]);
        x.__webglDepthbuffer && s.deleteRenderbuffer(x.__webglDepthbuffer[Q]);
      }
    else {
      if (Array.isArray(x.__webglFramebuffer))
        for (let Q = 0; Q < x.__webglFramebuffer.length; Q++) s.deleteFramebuffer(x.__webglFramebuffer[Q]);
      else
        s.deleteFramebuffer(x.__webglFramebuffer);
      if (x.__webglDepthbuffer && s.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && s.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer)
        for (let Q = 0; Q < x.__webglColorRenderbuffer.length; Q++)
          x.__webglColorRenderbuffer[Q] && s.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);
      x.__webglDepthRenderbuffer && s.deleteRenderbuffer(x.__webglDepthRenderbuffer);
    }
    const z = A.textures;
    for (let Q = 0, nt = z.length; Q < nt; Q++) {
      const j = n.get(z[Q]);
      j.__webglTexture && (s.deleteTexture(j.__webglTexture), a.memory.textures--), n.remove(z[Q]);
    }
    n.remove(A);
  }
  let L = 0;
  function V() {
    L = 0;
  }
  function k() {
    const A = L;
    return A >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + i.maxTextures), L += 1, A;
  }
  function q(A) {
    const x = [];
    return x.push(A.wrapS), x.push(A.wrapT), x.push(A.wrapR || 0), x.push(A.magFilter), x.push(A.minFilter), x.push(A.anisotropy), x.push(A.internalFormat), x.push(A.format), x.push(A.type), x.push(A.generateMipmaps), x.push(A.premultiplyAlpha), x.push(A.flipY), x.push(A.unpackAlignment), x.push(A.colorSpace), x.join();
  }
  function et(A, x) {
    const z = n.get(A);
    if (A.isVideoTexture && Lt(A), A.isRenderTargetTexture === !1 && A.version > 0 && z.__version !== A.version) {
      const Q = A.image;
      if (Q === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (Q.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        J(z, A, x);
        return;
      }
    }
    e.bindTexture(s.TEXTURE_2D, z.__webglTexture, s.TEXTURE0 + x);
  }
  function $(A, x) {
    const z = n.get(A);
    if (A.version > 0 && z.__version !== A.version) {
      J(z, A, x);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, z.__webglTexture, s.TEXTURE0 + x);
  }
  function st(A, x) {
    const z = n.get(A);
    if (A.version > 0 && z.__version !== A.version) {
      J(z, A, x);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, z.__webglTexture, s.TEXTURE0 + x);
  }
  function K(A, x) {
    const z = n.get(A);
    if (A.version > 0 && z.__version !== A.version) {
      lt(z, A, x);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, z.__webglTexture, s.TEXTURE0 + x);
  }
  const mt = {
    1e3: s.REPEAT,
    1001: s.CLAMP_TO_EDGE,
    1002: s.MIRRORED_REPEAT
  }, xt = {
    1003: s.NEAREST,
    1004: s.NEAREST_MIPMAP_NEAREST,
    1005: s.NEAREST_MIPMAP_LINEAR,
    1006: s.LINEAR,
    1007: s.LINEAR_MIPMAP_NEAREST,
    1008: s.LINEAR_MIPMAP_LINEAR
  }, Pt = {
    512: s.NEVER,
    519: s.ALWAYS,
    513: s.LESS,
    515: s.LEQUAL,
    514: s.EQUAL,
    518: s.GEQUAL,
    516: s.GREATER,
    517: s.NOTEQUAL
  };
  function qt(A, x) {
    if (x.type === 1015 && t.has("OES_texture_float_linear") === !1 && (x.magFilter === 1006 || x.magFilter === 1007 || x.magFilter === 1005 || x.magFilter === 1008 || x.minFilter === 1006 || x.minFilter === 1007 || x.minFilter === 1005 || x.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(A, s.TEXTURE_WRAP_S, mt[x.wrapS]), s.texParameteri(A, s.TEXTURE_WRAP_T, mt[x.wrapT]), (A === s.TEXTURE_3D || A === s.TEXTURE_2D_ARRAY) && s.texParameteri(A, s.TEXTURE_WRAP_R, mt[x.wrapR]), s.texParameteri(A, s.TEXTURE_MAG_FILTER, xt[x.magFilter]), s.texParameteri(A, s.TEXTURE_MIN_FILTER, xt[x.minFilter]), x.compareFunction && (s.texParameteri(A, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(A, s.TEXTURE_COMPARE_FUNC, Pt[x.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (x.magFilter === 1003 || x.minFilter !== 1005 && x.minFilter !== 1008 || x.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
        const z = t.get("EXT_texture_filter_anisotropic");
        s.texParameterf(A, z.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, i.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
      }
    }
  }
  function ee(A, x) {
    let z = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, x.addEventListener("dispose", C));
    const Q = x.source;
    let nt = d.get(Q);
    nt === void 0 && (nt = {}, d.set(Q, nt));
    const j = q(x);
    if (j !== A.__cacheKey) {
      nt[j] === void 0 && (nt[j] = {
        texture: s.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, z = !0), nt[j].usedTimes++;
      const wt = nt[A.__cacheKey];
      wt !== void 0 && (nt[A.__cacheKey].usedTimes--, wt.usedTimes === 0 && T(x)), A.__cacheKey = j, A.__webglTexture = nt[j].texture;
    }
    return z;
  }
  function J(A, x, z) {
    let Q = s.TEXTURE_2D;
    (x.isDataArrayTexture || x.isCompressedArrayTexture) && (Q = s.TEXTURE_2D_ARRAY), x.isData3DTexture && (Q = s.TEXTURE_3D);
    const nt = ee(A, x), j = x.source;
    e.bindTexture(Q, A.__webglTexture, s.TEXTURE0 + z);
    const wt = n.get(j);
    if (j.version !== wt.__version || nt === !0) {
      e.activeTexture(s.TEXTURE0 + z);
      const dt = se.getPrimaries(se.workingColorSpace), yt = x.colorSpace === "" ? null : se.getPrimaries(x.colorSpace), Zt = x.colorSpace === "" || dt === yt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, x.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, x.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, Zt);
      let rt = g(x.image, !1, i.maxTextureSize);
      rt = fe(x, rt);
      const Mt = r.convert(x.format, x.colorSpace), Nt = r.convert(x.type);
      let Bt = S(x.internalFormat, Mt, Nt, x.colorSpace, x.isVideoTexture);
      qt(Q, x);
      let St;
      const jt = x.mipmaps, Ht = x.isVideoTexture !== !0, oe = wt.__version === void 0 || nt === !0, F = j.dataReady, ft = I(x, rt);
      if (x.isDepthTexture)
        Bt = M(x.format === 1027, x.type), oe && (Ht ? e.texStorage2D(s.TEXTURE_2D, 1, Bt, rt.width, rt.height) : e.texImage2D(s.TEXTURE_2D, 0, Bt, rt.width, rt.height, 0, Mt, Nt, null));
      else if (x.isDataTexture)
        if (jt.length > 0) {
          Ht && oe && e.texStorage2D(s.TEXTURE_2D, ft, Bt, jt[0].width, jt[0].height);
          for (let Y = 0, tt = jt.length; Y < tt; Y++)
            St = jt[Y], Ht ? F && e.texSubImage2D(s.TEXTURE_2D, Y, 0, 0, St.width, St.height, Mt, Nt, St.data) : e.texImage2D(s.TEXTURE_2D, Y, Bt, St.width, St.height, 0, Mt, Nt, St.data);
          x.generateMipmaps = !1;
        } else
          Ht ? (oe && e.texStorage2D(s.TEXTURE_2D, ft, Bt, rt.width, rt.height), F && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, rt.width, rt.height, Mt, Nt, rt.data)) : e.texImage2D(s.TEXTURE_2D, 0, Bt, rt.width, rt.height, 0, Mt, Nt, rt.data);
      else if (x.isCompressedTexture)
        if (x.isCompressedArrayTexture) {
          Ht && oe && e.texStorage3D(s.TEXTURE_2D_ARRAY, ft, Bt, jt[0].width, jt[0].height, rt.depth);
          for (let Y = 0, tt = jt.length; Y < tt; Y++)
            if (St = jt[Y], x.format !== 1023)
              if (Mt !== null)
                if (Ht) {
                  if (F)
                    if (x.layerUpdates.size > 0) {
                      const gt = Ll(St.width, St.height, x.format, x.type);
                      for (const ct of x.layerUpdates) {
                        const zt = St.data.subarray(
                          ct * gt / St.data.BYTES_PER_ELEMENT,
                          (ct + 1) * gt / St.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, Y, 0, 0, ct, St.width, St.height, 1, Mt, zt);
                      }
                      x.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, Y, 0, 0, 0, St.width, St.height, rt.depth, Mt, St.data);
                } else
                  e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, Y, Bt, St.width, St.height, rt.depth, 0, St.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Ht ? F && e.texSubImage3D(s.TEXTURE_2D_ARRAY, Y, 0, 0, 0, St.width, St.height, rt.depth, Mt, Nt, St.data) : e.texImage3D(s.TEXTURE_2D_ARRAY, Y, Bt, St.width, St.height, rt.depth, 0, Mt, Nt, St.data);
        } else {
          Ht && oe && e.texStorage2D(s.TEXTURE_2D, ft, Bt, jt[0].width, jt[0].height);
          for (let Y = 0, tt = jt.length; Y < tt; Y++)
            St = jt[Y], x.format !== 1023 ? Mt !== null ? Ht ? F && e.compressedTexSubImage2D(s.TEXTURE_2D, Y, 0, 0, St.width, St.height, Mt, St.data) : e.compressedTexImage2D(s.TEXTURE_2D, Y, Bt, St.width, St.height, 0, St.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Ht ? F && e.texSubImage2D(s.TEXTURE_2D, Y, 0, 0, St.width, St.height, Mt, Nt, St.data) : e.texImage2D(s.TEXTURE_2D, Y, Bt, St.width, St.height, 0, Mt, Nt, St.data);
        }
      else if (x.isDataArrayTexture)
        if (Ht) {
          if (oe && e.texStorage3D(s.TEXTURE_2D_ARRAY, ft, Bt, rt.width, rt.height, rt.depth), F)
            if (x.layerUpdates.size > 0) {
              const Y = Ll(rt.width, rt.height, x.format, x.type);
              for (const tt of x.layerUpdates) {
                const gt = rt.data.subarray(
                  tt * Y / rt.data.BYTES_PER_ELEMENT,
                  (tt + 1) * Y / rt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, tt, rt.width, rt.height, 1, Mt, Nt, gt);
              }
              x.clearLayerUpdates();
            } else
              e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, rt.width, rt.height, rt.depth, Mt, Nt, rt.data);
        } else
          e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Bt, rt.width, rt.height, rt.depth, 0, Mt, Nt, rt.data);
      else if (x.isData3DTexture)
        Ht ? (oe && e.texStorage3D(s.TEXTURE_3D, ft, Bt, rt.width, rt.height, rt.depth), F && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, rt.width, rt.height, rt.depth, Mt, Nt, rt.data)) : e.texImage3D(s.TEXTURE_3D, 0, Bt, rt.width, rt.height, rt.depth, 0, Mt, Nt, rt.data);
      else if (x.isFramebufferTexture) {
        if (oe)
          if (Ht)
            e.texStorage2D(s.TEXTURE_2D, ft, Bt, rt.width, rt.height);
          else {
            let Y = rt.width, tt = rt.height;
            for (let gt = 0; gt < ft; gt++)
              e.texImage2D(s.TEXTURE_2D, gt, Bt, Y, tt, 0, Mt, Nt, null), Y >>= 1, tt >>= 1;
          }
      } else if (jt.length > 0) {
        if (Ht && oe) {
          const Y = Dt(jt[0]);
          e.texStorage2D(s.TEXTURE_2D, ft, Bt, Y.width, Y.height);
        }
        for (let Y = 0, tt = jt.length; Y < tt; Y++)
          St = jt[Y], Ht ? F && e.texSubImage2D(s.TEXTURE_2D, Y, 0, 0, Mt, Nt, St) : e.texImage2D(s.TEXTURE_2D, Y, Bt, Mt, Nt, St);
        x.generateMipmaps = !1;
      } else if (Ht) {
        if (oe) {
          const Y = Dt(rt);
          e.texStorage2D(s.TEXTURE_2D, ft, Bt, Y.width, Y.height);
        }
        F && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, Mt, Nt, rt);
      } else
        e.texImage2D(s.TEXTURE_2D, 0, Bt, Mt, Nt, rt);
      m(x) && f(Q), wt.__version = j.version, x.onUpdate && x.onUpdate(x);
    }
    A.__version = x.version;
  }
  function lt(A, x, z) {
    if (x.image.length !== 6) return;
    const Q = ee(A, x), nt = x.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, A.__webglTexture, s.TEXTURE0 + z);
    const j = n.get(nt);
    if (nt.version !== j.__version || Q === !0) {
      e.activeTexture(s.TEXTURE0 + z);
      const wt = se.getPrimaries(se.workingColorSpace), dt = x.colorSpace === "" ? null : se.getPrimaries(x.colorSpace), yt = x.colorSpace === "" || wt === dt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, x.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, x.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, yt);
      const Zt = x.isCompressedTexture || x.image[0].isCompressedTexture, rt = x.image[0] && x.image[0].isDataTexture, Mt = [];
      for (let tt = 0; tt < 6; tt++)
        !Zt && !rt ? Mt[tt] = g(x.image[tt], !0, i.maxCubemapSize) : Mt[tt] = rt ? x.image[tt].image : x.image[tt], Mt[tt] = fe(x, Mt[tt]);
      const Nt = Mt[0], Bt = r.convert(x.format, x.colorSpace), St = r.convert(x.type), jt = S(x.internalFormat, Bt, St, x.colorSpace), Ht = x.isVideoTexture !== !0, oe = j.__version === void 0 || Q === !0, F = nt.dataReady;
      let ft = I(x, Nt);
      qt(s.TEXTURE_CUBE_MAP, x);
      let Y;
      if (Zt) {
        Ht && oe && e.texStorage2D(s.TEXTURE_CUBE_MAP, ft, jt, Nt.width, Nt.height);
        for (let tt = 0; tt < 6; tt++) {
          Y = Mt[tt].mipmaps;
          for (let gt = 0; gt < Y.length; gt++) {
            const ct = Y[gt];
            x.format !== 1023 ? Bt !== null ? Ht ? F && e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt, 0, 0, ct.width, ct.height, Bt, ct.data) : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt, jt, ct.width, ct.height, 0, ct.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ht ? F && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt, 0, 0, ct.width, ct.height, Bt, St, ct.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt, jt, ct.width, ct.height, 0, Bt, St, ct.data);
          }
        }
      } else {
        if (Y = x.mipmaps, Ht && oe) {
          Y.length > 0 && ft++;
          const tt = Dt(Mt[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, ft, jt, tt.width, tt.height);
        }
        for (let tt = 0; tt < 6; tt++)
          if (rt) {
            Ht ? F && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, 0, 0, Mt[tt].width, Mt[tt].height, Bt, St, Mt[tt].data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, jt, Mt[tt].width, Mt[tt].height, 0, Bt, St, Mt[tt].data);
            for (let gt = 0; gt < Y.length; gt++) {
              const zt = Y[gt].image[tt].image;
              Ht ? F && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt + 1, 0, 0, zt.width, zt.height, Bt, St, zt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt + 1, jt, zt.width, zt.height, 0, Bt, St, zt.data);
            }
          } else {
            Ht ? F && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, 0, 0, Bt, St, Mt[tt]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, 0, jt, Bt, St, Mt[tt]);
            for (let gt = 0; gt < Y.length; gt++) {
              const ct = Y[gt];
              Ht ? F && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt + 1, 0, 0, Bt, St, ct.image[tt]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + tt, gt + 1, jt, Bt, St, ct.image[tt]);
            }
          }
      }
      m(x) && f(s.TEXTURE_CUBE_MAP), j.__version = nt.version, x.onUpdate && x.onUpdate(x);
    }
    A.__version = x.version;
  }
  function Et(A, x, z, Q, nt, j) {
    const wt = r.convert(z.format, z.colorSpace), dt = r.convert(z.type), yt = S(z.internalFormat, wt, dt, z.colorSpace), Zt = n.get(x), rt = n.get(z);
    if (rt.__renderTarget = x, !Zt.__hasExternalTextures) {
      const Mt = Math.max(1, x.width >> j), Nt = Math.max(1, x.height >> j);
      nt === s.TEXTURE_3D || nt === s.TEXTURE_2D_ARRAY ? e.texImage3D(nt, j, yt, Mt, Nt, x.depth, 0, wt, dt, null) : e.texImage2D(nt, j, yt, Mt, Nt, 0, wt, dt, null);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, A), Gt(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, Q, nt, rt.__webglTexture, 0, $t(x)) : (nt === s.TEXTURE_2D || nt >= s.TEXTURE_CUBE_MAP_POSITIVE_X && nt <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, Q, nt, rt.__webglTexture, j), e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function ut(A, x, z) {
    if (s.bindRenderbuffer(s.RENDERBUFFER, A), x.depthBuffer) {
      const Q = x.depthTexture, nt = Q && Q.isDepthTexture ? Q.type : null, j = M(x.stencilBuffer, nt), wt = x.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, dt = $t(x);
      Gt(x) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, dt, j, x.width, x.height) : z ? s.renderbufferStorageMultisample(s.RENDERBUFFER, dt, j, x.width, x.height) : s.renderbufferStorage(s.RENDERBUFFER, j, x.width, x.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, wt, s.RENDERBUFFER, A);
    } else {
      const Q = x.textures;
      for (let nt = 0; nt < Q.length; nt++) {
        const j = Q[nt], wt = r.convert(j.format, j.colorSpace), dt = r.convert(j.type), yt = S(j.internalFormat, wt, dt, j.colorSpace), Zt = $t(x);
        z && Gt(x) === !1 ? s.renderbufferStorageMultisample(s.RENDERBUFFER, Zt, yt, x.width, x.height) : Gt(x) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, Zt, yt, x.width, x.height) : s.renderbufferStorage(s.RENDERBUFFER, yt, x.width, x.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function Ct(A, x) {
    if (x && x.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s.FRAMEBUFFER, A), !(x.depthTexture && x.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const Q = n.get(x.depthTexture);
    Q.__renderTarget = x, (!Q.__webglTexture || x.depthTexture.image.width !== x.width || x.depthTexture.image.height !== x.height) && (x.depthTexture.image.width = x.width, x.depthTexture.image.height = x.height, x.depthTexture.needsUpdate = !0), et(x.depthTexture, 0);
    const nt = Q.__webglTexture, j = $t(x);
    if (x.depthTexture.format === 1026)
      Gt(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, nt, 0, j) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, nt, 0);
    else if (x.depthTexture.format === 1027)
      Gt(x) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, nt, 0, j) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, nt, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Ft(A) {
    const x = n.get(A), z = A.isWebGLCubeRenderTarget === !0;
    if (x.__boundDepthTexture !== A.depthTexture) {
      const Q = A.depthTexture;
      if (x.__depthDisposeCallback && x.__depthDisposeCallback(), Q) {
        const nt = () => {
          delete x.__boundDepthTexture, delete x.__depthDisposeCallback, Q.removeEventListener("dispose", nt);
        };
        Q.addEventListener("dispose", nt), x.__depthDisposeCallback = nt;
      }
      x.__boundDepthTexture = Q;
    }
    if (A.depthTexture && !x.__autoAllocateDepthBuffer) {
      if (z) throw new Error("target.depthTexture not supported in Cube render targets");
      Ct(x.__webglFramebuffer, A);
    } else if (z) {
      x.__webglDepthbuffer = [];
      for (let Q = 0; Q < 6; Q++)
        if (e.bindFramebuffer(s.FRAMEBUFFER, x.__webglFramebuffer[Q]), x.__webglDepthbuffer[Q] === void 0)
          x.__webglDepthbuffer[Q] = s.createRenderbuffer(), ut(x.__webglDepthbuffer[Q], A, !1);
        else {
          const nt = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, j = x.__webglDepthbuffer[Q];
          s.bindRenderbuffer(s.RENDERBUFFER, j), s.framebufferRenderbuffer(s.FRAMEBUFFER, nt, s.RENDERBUFFER, j);
        }
    } else if (e.bindFramebuffer(s.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0)
      x.__webglDepthbuffer = s.createRenderbuffer(), ut(x.__webglDepthbuffer, A, !1);
    else {
      const Q = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, nt = x.__webglDepthbuffer;
      s.bindRenderbuffer(s.RENDERBUFFER, nt), s.framebufferRenderbuffer(s.FRAMEBUFFER, Q, s.RENDERBUFFER, nt);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function kt(A, x, z) {
    const Q = n.get(A);
    x !== void 0 && Et(Q.__webglFramebuffer, A, A.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), z !== void 0 && Ft(A);
  }
  function Kt(A) {
    const x = A.texture, z = n.get(A), Q = n.get(x);
    A.addEventListener("dispose", R);
    const nt = A.textures, j = A.isWebGLCubeRenderTarget === !0, wt = nt.length > 1;
    if (wt || (Q.__webglTexture === void 0 && (Q.__webglTexture = s.createTexture()), Q.__version = x.version, a.memory.textures++), j) {
      z.__webglFramebuffer = [];
      for (let dt = 0; dt < 6; dt++)
        if (x.mipmaps && x.mipmaps.length > 0) {
          z.__webglFramebuffer[dt] = [];
          for (let yt = 0; yt < x.mipmaps.length; yt++)
            z.__webglFramebuffer[dt][yt] = s.createFramebuffer();
        } else
          z.__webglFramebuffer[dt] = s.createFramebuffer();
    } else {
      if (x.mipmaps && x.mipmaps.length > 0) {
        z.__webglFramebuffer = [];
        for (let dt = 0; dt < x.mipmaps.length; dt++)
          z.__webglFramebuffer[dt] = s.createFramebuffer();
      } else
        z.__webglFramebuffer = s.createFramebuffer();
      if (wt)
        for (let dt = 0, yt = nt.length; dt < yt; dt++) {
          const Zt = n.get(nt[dt]);
          Zt.__webglTexture === void 0 && (Zt.__webglTexture = s.createTexture(), a.memory.textures++);
        }
      if (A.samples > 0 && Gt(A) === !1) {
        z.__webglMultisampledFramebuffer = s.createFramebuffer(), z.__webglColorRenderbuffer = [], e.bindFramebuffer(s.FRAMEBUFFER, z.__webglMultisampledFramebuffer);
        for (let dt = 0; dt < nt.length; dt++) {
          const yt = nt[dt];
          z.__webglColorRenderbuffer[dt] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, z.__webglColorRenderbuffer[dt]);
          const Zt = r.convert(yt.format, yt.colorSpace), rt = r.convert(yt.type), Mt = S(yt.internalFormat, Zt, rt, yt.colorSpace, A.isXRRenderTarget === !0), Nt = $t(A);
          s.renderbufferStorageMultisample(s.RENDERBUFFER, Nt, Mt, A.width, A.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + dt, s.RENDERBUFFER, z.__webglColorRenderbuffer[dt]);
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null), A.depthBuffer && (z.__webglDepthRenderbuffer = s.createRenderbuffer(), ut(z.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(s.FRAMEBUFFER, null);
      }
    }
    if (j) {
      e.bindTexture(s.TEXTURE_CUBE_MAP, Q.__webglTexture), qt(s.TEXTURE_CUBE_MAP, x);
      for (let dt = 0; dt < 6; dt++)
        if (x.mipmaps && x.mipmaps.length > 0)
          for (let yt = 0; yt < x.mipmaps.length; yt++)
            Et(z.__webglFramebuffer[dt][yt], A, x, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + dt, yt);
        else
          Et(z.__webglFramebuffer[dt], A, x, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + dt, 0);
      m(x) && f(s.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (wt) {
      for (let dt = 0, yt = nt.length; dt < yt; dt++) {
        const Zt = nt[dt], rt = n.get(Zt);
        e.bindTexture(s.TEXTURE_2D, rt.__webglTexture), qt(s.TEXTURE_2D, Zt), Et(z.__webglFramebuffer, A, Zt, s.COLOR_ATTACHMENT0 + dt, s.TEXTURE_2D, 0), m(Zt) && f(s.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let dt = s.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (dt = A.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), e.bindTexture(dt, Q.__webglTexture), qt(dt, x), x.mipmaps && x.mipmaps.length > 0)
        for (let yt = 0; yt < x.mipmaps.length; yt++)
          Et(z.__webglFramebuffer[yt], A, x, s.COLOR_ATTACHMENT0, dt, yt);
      else
        Et(z.__webglFramebuffer, A, x, s.COLOR_ATTACHMENT0, dt, 0);
      m(x) && f(dt), e.unbindTexture();
    }
    A.depthBuffer && Ft(A);
  }
  function Qt(A) {
    const x = A.textures;
    for (let z = 0, Q = x.length; z < Q; z++) {
      const nt = x[z];
      if (m(nt)) {
        const j = w(A), wt = n.get(nt).__webglTexture;
        e.bindTexture(j, wt), f(j), e.unbindTexture();
      }
    }
  }
  const xe = [], B = [];
  function Ne(A) {
    if (A.samples > 0) {
      if (Gt(A) === !1) {
        const x = A.textures, z = A.width, Q = A.height;
        let nt = s.COLOR_BUFFER_BIT;
        const j = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, wt = n.get(A), dt = x.length > 1;
        if (dt)
          for (let yt = 0; yt < x.length; yt++)
            e.bindFramebuffer(s.FRAMEBUFFER, wt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.RENDERBUFFER, null), e.bindFramebuffer(s.FRAMEBUFFER, wt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s.READ_FRAMEBUFFER, wt.__webglMultisampledFramebuffer), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, wt.__webglFramebuffer);
        for (let yt = 0; yt < x.length; yt++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (nt |= s.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (nt |= s.STENCIL_BUFFER_BIT)), dt) {
            s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, wt.__webglColorRenderbuffer[yt]);
            const Zt = n.get(x[yt]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, Zt, 0);
          }
          s.blitFramebuffer(0, 0, z, Q, 0, 0, z, Q, nt, s.NEAREST), l === !0 && (xe.length = 0, B.length = 0, xe.push(s.COLOR_ATTACHMENT0 + yt), A.depthBuffer && A.resolveDepthBuffer === !1 && (xe.push(j), B.push(j), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, B)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, xe));
        }
        if (e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), dt)
          for (let yt = 0; yt < x.length; yt++) {
            e.bindFramebuffer(s.FRAMEBUFFER, wt.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.RENDERBUFFER, wt.__webglColorRenderbuffer[yt]);
            const Zt = n.get(x[yt]).__webglTexture;
            e.bindFramebuffer(s.FRAMEBUFFER, wt.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.TEXTURE_2D, Zt, 0);
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, wt.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const x = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [x]);
      }
    }
  }
  function $t(A) {
    return Math.min(i.maxSamples, A.samples);
  }
  function Gt(A) {
    const x = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && x.__useRenderToTexture !== !1;
  }
  function Lt(A) {
    const x = a.render.frame;
    h.get(A) !== x && (h.set(A, x), A.update());
  }
  function fe(A, x) {
    const z = A.colorSpace, Q = A.format, nt = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || z !== is && z !== "" && (se.getTransfer(z) === ge ? (Q !== 1023 || nt !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", z)), x;
  }
  function Dt(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = k, this.resetTextureUnits = V, this.setTexture2D = et, this.setTexture2DArray = $, this.setTexture3D = st, this.setTextureCube = K, this.rebindTextures = kt, this.setupRenderTarget = Kt, this.updateRenderTargetMipmap = Qt, this.updateMultisampleRenderTarget = Ne, this.setupDepthRenderbuffer = Ft, this.setupFrameBufferTexture = Et, this.useMultisampledRTT = Gt;
}
function Zp(s, t) {
  function e(n, i = "") {
    let r;
    const a = se.getTransfer(i);
    if (n === 1009) return s.UNSIGNED_BYTE;
    if (n === 1017) return s.UNSIGNED_SHORT_4_4_4_4;
    if (n === 1018) return s.UNSIGNED_SHORT_5_5_5_1;
    if (n === 35902) return s.UNSIGNED_INT_5_9_9_9_REV;
    if (n === 1010) return s.BYTE;
    if (n === 1011) return s.SHORT;
    if (n === 1012) return s.UNSIGNED_SHORT;
    if (n === 1013) return s.INT;
    if (n === 1014) return s.UNSIGNED_INT;
    if (n === 1015) return s.FLOAT;
    if (n === 1016) return s.HALF_FLOAT;
    if (n === 1021) return s.ALPHA;
    if (n === 1022) return s.RGB;
    if (n === 1023) return s.RGBA;
    if (n === 1024) return s.LUMINANCE;
    if (n === 1025) return s.LUMINANCE_ALPHA;
    if (n === 1026) return s.DEPTH_COMPONENT;
    if (n === 1027) return s.DEPTH_STENCIL;
    if (n === 1028) return s.RED;
    if (n === 1029) return s.RED_INTEGER;
    if (n === 1030) return s.RG;
    if (n === 1031) return s.RG_INTEGER;
    if (n === 1033) return s.RGBA_INTEGER;
    if (n === 33776 || n === 33777 || n === 33778 || n === 33779)
      if (a === ge)
        if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (n === 33776) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === 33777) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === 33778) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === 33779) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === 33776) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === 33777) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === 33778) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === 33779) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === 35840 || n === 35841 || n === 35842 || n === 35843)
      if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === 35840) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === 35841) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === 35842) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === 35843) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === 36196 || n === 37492 || n === 37496)
      if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === 36196 || n === 37492) return a === ge ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return a === ge ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return a === ge ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === 36494) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === 36495) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === 36283 || n === 36284 || n === 36285 || n === 36286)
      if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === 36492) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === 36284) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === 36285) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === 36286) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === 1020 ? s.UNSIGNED_INT_24_8 : s[n] !== void 0 ? s[n] : null;
  }
  return { convert: e };
}
class jp extends an {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class ye extends Ae {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Jp = { type: "move" };
class Ba {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new ye(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new ye(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new b(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new b()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new ye(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new b(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new b()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e)
        for (const n of t.hand.values())
          this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, n) {
    let i = null, r = null, a = null;
    const o = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        a = !0;
        for (const g of t.hand.values()) {
          const m = e.getJointPose(g, n), f = this._getHandJoint(c, g);
          m !== null && (f.matrix.fromArray(m.transform.matrix), f.matrix.decompose(f.position, f.rotation, f.scale), f.matrixWorldNeedsUpdate = !0, f.jointRadius = m.radius), f.visible = m !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), p = 0.02, v = 5e-3;
        c.inputState.pinching && d > p + v ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && d <= p - v && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Jp)));
    }
    return o !== null && (o.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new ye();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const Qp = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, tm = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class em {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const i = new ke(), r = t.properties.get(i);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Ee({
        vertexShader: Qp,
        fragmentShader: tm,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new X(new Fe(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class nm extends ss {
  constructor(t, e) {
    super();
    const n = this;
    let i = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, d = null, p = null, v = null;
    const g = new em(), m = e.getContextAttributes();
    let f = null, w = null;
    const S = [], M = [], I = new at();
    let C = null;
    const R = new an();
    R.viewport = new re();
    const P = new an();
    P.viewport = new re();
    const T = [R, P], y = new jp();
    let L = null, V = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(J) {
      let lt = S[J];
      return lt === void 0 && (lt = new Ba(), S[J] = lt), lt.getTargetRaySpace();
    }, this.getControllerGrip = function(J) {
      let lt = S[J];
      return lt === void 0 && (lt = new Ba(), S[J] = lt), lt.getGripSpace();
    }, this.getHand = function(J) {
      let lt = S[J];
      return lt === void 0 && (lt = new Ba(), S[J] = lt), lt.getHandSpace();
    };
    function k(J) {
      const lt = M.indexOf(J.inputSource);
      if (lt === -1)
        return;
      const Et = S[lt];
      Et !== void 0 && (Et.update(J.inputSource, J.frame, c || a), Et.dispatchEvent({ type: J.type, data: J.inputSource }));
    }
    function q() {
      i.removeEventListener("select", k), i.removeEventListener("selectstart", k), i.removeEventListener("selectend", k), i.removeEventListener("squeeze", k), i.removeEventListener("squeezestart", k), i.removeEventListener("squeezeend", k), i.removeEventListener("end", q), i.removeEventListener("inputsourceschange", et);
      for (let J = 0; J < S.length; J++) {
        const lt = M[J];
        lt !== null && (M[J] = null, S[J].disconnect(lt));
      }
      L = null, V = null, g.reset(), t.setRenderTarget(f), p = null, d = null, u = null, i = null, w = null, ee.stop(), n.isPresenting = !1, t.setPixelRatio(C), t.setSize(I.width, I.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(J) {
      r = J, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(J) {
      o = J, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(J) {
      c = J;
    }, this.getBaseLayer = function() {
      return d !== null ? d : p;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return v;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(J) {
      if (i = J, i !== null) {
        if (f = t.getRenderTarget(), i.addEventListener("select", k), i.addEventListener("selectstart", k), i.addEventListener("selectend", k), i.addEventListener("squeeze", k), i.addEventListener("squeezestart", k), i.addEventListener("squeezeend", k), i.addEventListener("end", q), i.addEventListener("inputsourceschange", et), m.xrCompatible !== !0 && await e.makeXRCompatible(), C = t.getPixelRatio(), t.getSize(I), i.renderState.layers === void 0) {
          const lt = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          p = new XRWebGLLayer(i, e, lt), i.updateRenderState({ baseLayer: p }), t.setPixelRatio(1), t.setSize(p.framebufferWidth, p.framebufferHeight, !1), w = new Mn(
            p.framebufferWidth,
            p.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: t.outputColorSpace,
              stencilBuffer: m.stencil
            }
          );
        } else {
          let lt = null, Et = null, ut = null;
          m.depth && (ut = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, lt = m.stencil ? 1027 : 1026, Et = m.stencil ? 1020 : 1014);
          const Ct = {
            colorFormat: e.RGBA8,
            depthFormat: ut,
            scaleFactor: r
          };
          u = new XRWebGLBinding(i, e), d = u.createProjectionLayer(Ct), i.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), w = new Mn(
            d.textureWidth,
            d.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new vc(d.textureWidth, d.textureHeight, Et, void 0, void 0, void 0, void 0, void 0, void 0, lt),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1
            }
          );
        }
        w.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), ee.setContext(i), ee.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null)
        return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function et(J) {
      for (let lt = 0; lt < J.removed.length; lt++) {
        const Et = J.removed[lt], ut = M.indexOf(Et);
        ut >= 0 && (M[ut] = null, S[ut].disconnect(Et));
      }
      for (let lt = 0; lt < J.added.length; lt++) {
        const Et = J.added[lt];
        let ut = M.indexOf(Et);
        if (ut === -1) {
          for (let Ft = 0; Ft < S.length; Ft++)
            if (Ft >= M.length) {
              M.push(Et), ut = Ft;
              break;
            } else if (M[Ft] === null) {
              M[Ft] = Et, ut = Ft;
              break;
            }
          if (ut === -1) break;
        }
        const Ct = S[ut];
        Ct && Ct.connect(Et);
      }
    }
    const $ = new b(), st = new b();
    function K(J, lt, Et) {
      $.setFromMatrixPosition(lt.matrixWorld), st.setFromMatrixPosition(Et.matrixWorld);
      const ut = $.distanceTo(st), Ct = lt.projectionMatrix.elements, Ft = Et.projectionMatrix.elements, kt = Ct[14] / (Ct[10] - 1), Kt = Ct[14] / (Ct[10] + 1), Qt = (Ct[9] + 1) / Ct[5], xe = (Ct[9] - 1) / Ct[5], B = (Ct[8] - 1) / Ct[0], Ne = (Ft[8] + 1) / Ft[0], $t = kt * B, Gt = kt * Ne, Lt = ut / (-B + Ne), fe = Lt * -B;
      if (lt.matrixWorld.decompose(J.position, J.quaternion, J.scale), J.translateX(fe), J.translateZ(Lt), J.matrixWorld.compose(J.position, J.quaternion, J.scale), J.matrixWorldInverse.copy(J.matrixWorld).invert(), Ct[10] === -1)
        J.projectionMatrix.copy(lt.projectionMatrix), J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);
      else {
        const Dt = kt + Lt, A = Kt + Lt, x = $t - fe, z = Gt + (ut - fe), Q = Qt * Kt / A * Dt, nt = xe * Kt / A * Dt;
        J.projectionMatrix.makePerspective(x, z, Q, nt, Dt, A), J.projectionMatrixInverse.copy(J.projectionMatrix).invert();
      }
    }
    function mt(J, lt) {
      lt === null ? J.matrixWorld.copy(J.matrix) : J.matrixWorld.multiplyMatrices(lt.matrixWorld, J.matrix), J.matrixWorldInverse.copy(J.matrixWorld).invert();
    }
    this.updateCamera = function(J) {
      if (i === null) return;
      let lt = J.near, Et = J.far;
      g.texture !== null && (g.depthNear > 0 && (lt = g.depthNear), g.depthFar > 0 && (Et = g.depthFar)), y.near = P.near = R.near = lt, y.far = P.far = R.far = Et, (L !== y.near || V !== y.far) && (i.updateRenderState({
        depthNear: y.near,
        depthFar: y.far
      }), L = y.near, V = y.far), R.layers.mask = J.layers.mask | 2, P.layers.mask = J.layers.mask | 4, y.layers.mask = R.layers.mask | P.layers.mask;
      const ut = J.parent, Ct = y.cameras;
      mt(y, ut);
      for (let Ft = 0; Ft < Ct.length; Ft++)
        mt(Ct[Ft], ut);
      Ct.length === 2 ? K(y, R, P) : y.projectionMatrix.copy(R.projectionMatrix), xt(J, y, ut);
    };
    function xt(J, lt, Et) {
      Et === null ? J.matrix.copy(lt.matrixWorld) : (J.matrix.copy(Et.matrixWorld), J.matrix.invert(), J.matrix.multiply(lt.matrixWorld)), J.matrix.decompose(J.position, J.quaternion, J.scale), J.updateMatrixWorld(!0), J.projectionMatrix.copy(lt.projectionMatrix), J.projectionMatrixInverse.copy(lt.projectionMatrixInverse), J.isPerspectiveCamera && (J.fov = Xa * 2 * Math.atan(1 / J.projectionMatrix.elements[5]), J.zoom = 1);
    }
    this.getCamera = function() {
      return y;
    }, this.getFoveation = function() {
      if (!(d === null && p === null))
        return l;
    }, this.setFoveation = function(J) {
      l = J, d !== null && (d.fixedFoveation = J), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = J);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(y);
    };
    let Pt = null;
    function qt(J, lt) {
      if (h = lt.getViewerPose(c || a), v = lt, h !== null) {
        const Et = h.views;
        p !== null && (t.setRenderTargetFramebuffer(w, p.framebuffer), t.setRenderTarget(w));
        let ut = !1;
        Et.length !== y.cameras.length && (y.cameras.length = 0, ut = !0);
        for (let Ft = 0; Ft < Et.length; Ft++) {
          const kt = Et[Ft];
          let Kt = null;
          if (p !== null)
            Kt = p.getViewport(kt);
          else {
            const xe = u.getViewSubImage(d, kt);
            Kt = xe.viewport, Ft === 0 && (t.setRenderTargetTextures(
              w,
              xe.colorTexture,
              d.ignoreDepthValues ? void 0 : xe.depthStencilTexture
            ), t.setRenderTarget(w));
          }
          let Qt = T[Ft];
          Qt === void 0 && (Qt = new an(), Qt.layers.enable(Ft), Qt.viewport = new re(), T[Ft] = Qt), Qt.matrix.fromArray(kt.transform.matrix), Qt.matrix.decompose(Qt.position, Qt.quaternion, Qt.scale), Qt.projectionMatrix.fromArray(kt.projectionMatrix), Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(), Qt.viewport.set(Kt.x, Kt.y, Kt.width, Kt.height), Ft === 0 && (y.matrix.copy(Qt.matrix), y.matrix.decompose(y.position, y.quaternion, y.scale)), ut === !0 && y.cameras.push(Qt);
        }
        const Ct = i.enabledFeatures;
        if (Ct && Ct.includes("depth-sensing")) {
          const Ft = u.getDepthInformation(Et[0]);
          Ft && Ft.isValid && Ft.texture && g.init(t, Ft, i.renderState);
        }
      }
      for (let Et = 0; Et < S.length; Et++) {
        const ut = M[Et], Ct = S[Et];
        ut !== null && Ct !== void 0 && Ct.update(ut, lt, c || a);
      }
      Pt && Pt(J, lt), lt.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: lt }), v = null;
    }
    const ee = new gc();
    ee.setAnimationLoop(qt), this.setAnimationLoop = function(J) {
      Pt = J;
    }, this.dispose = function() {
    };
  }
}
const hi = /* @__PURE__ */ new En(), im = /* @__PURE__ */ new ue();
function sm(s, t) {
  function e(m, f) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), f.value.copy(m.matrix);
  }
  function n(m, f) {
    f.color.getRGB(m.fogColor.value, fc(s)), f.isFog ? (m.fogNear.value = f.near, m.fogFar.value = f.far) : f.isFogExp2 && (m.fogDensity.value = f.density);
  }
  function i(m, f, w, S, M) {
    f.isMeshBasicMaterial || f.isMeshLambertMaterial ? r(m, f) : f.isMeshToonMaterial ? (r(m, f), u(m, f)) : f.isMeshPhongMaterial ? (r(m, f), h(m, f)) : f.isMeshStandardMaterial ? (r(m, f), d(m, f), f.isMeshPhysicalMaterial && p(m, f, M)) : f.isMeshMatcapMaterial ? (r(m, f), v(m, f)) : f.isMeshDepthMaterial ? r(m, f) : f.isMeshDistanceMaterial ? (r(m, f), g(m, f)) : f.isMeshNormalMaterial ? r(m, f) : f.isLineBasicMaterial ? (a(m, f), f.isLineDashedMaterial && o(m, f)) : f.isPointsMaterial ? l(m, f, w, S) : f.isSpriteMaterial ? c(m, f) : f.isShadowMaterial ? (m.color.value.copy(f.color), m.opacity.value = f.opacity) : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function r(m, f) {
    m.opacity.value = f.opacity, f.color && m.diffuse.value.copy(f.color), f.emissive && m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity), f.map && (m.map.value = f.map, e(f.map, m.mapTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.bumpMap && (m.bumpMap.value = f.bumpMap, e(f.bumpMap, m.bumpMapTransform), m.bumpScale.value = f.bumpScale, f.side === 1 && (m.bumpScale.value *= -1)), f.normalMap && (m.normalMap.value = f.normalMap, e(f.normalMap, m.normalMapTransform), m.normalScale.value.copy(f.normalScale), f.side === 1 && m.normalScale.value.negate()), f.displacementMap && (m.displacementMap.value = f.displacementMap, e(f.displacementMap, m.displacementMapTransform), m.displacementScale.value = f.displacementScale, m.displacementBias.value = f.displacementBias), f.emissiveMap && (m.emissiveMap.value = f.emissiveMap, e(f.emissiveMap, m.emissiveMapTransform)), f.specularMap && (m.specularMap.value = f.specularMap, e(f.specularMap, m.specularMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
    const w = t.get(f), S = w.envMap, M = w.envMapRotation;
    S && (m.envMap.value = S, hi.copy(M), hi.x *= -1, hi.y *= -1, hi.z *= -1, S.isCubeTexture && S.isRenderTargetTexture === !1 && (hi.y *= -1, hi.z *= -1), m.envMapRotation.value.setFromMatrix4(im.makeRotationFromEuler(hi)), m.flipEnvMap.value = S.isCubeTexture && S.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = f.reflectivity, m.ior.value = f.ior, m.refractionRatio.value = f.refractionRatio), f.lightMap && (m.lightMap.value = f.lightMap, m.lightMapIntensity.value = f.lightMapIntensity, e(f.lightMap, m.lightMapTransform)), f.aoMap && (m.aoMap.value = f.aoMap, m.aoMapIntensity.value = f.aoMapIntensity, e(f.aoMap, m.aoMapTransform));
  }
  function a(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, f.map && (m.map.value = f.map, e(f.map, m.mapTransform));
  }
  function o(m, f) {
    m.dashSize.value = f.dashSize, m.totalSize.value = f.dashSize + f.gapSize, m.scale.value = f.scale;
  }
  function l(m, f, w, S) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.size.value = f.size * w, m.scale.value = S * 0.5, f.map && (m.map.value = f.map, e(f.map, m.uvTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function c(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.rotation.value = f.rotation, f.map && (m.map.value = f.map, e(f.map, m.mapTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, e(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function h(m, f) {
    m.specular.value.copy(f.specular), m.shininess.value = Math.max(f.shininess, 1e-4);
  }
  function u(m, f) {
    f.gradientMap && (m.gradientMap.value = f.gradientMap);
  }
  function d(m, f) {
    m.metalness.value = f.metalness, f.metalnessMap && (m.metalnessMap.value = f.metalnessMap, e(f.metalnessMap, m.metalnessMapTransform)), m.roughness.value = f.roughness, f.roughnessMap && (m.roughnessMap.value = f.roughnessMap, e(f.roughnessMap, m.roughnessMapTransform)), f.envMap && (m.envMapIntensity.value = f.envMapIntensity);
  }
  function p(m, f, w) {
    m.ior.value = f.ior, f.sheen > 0 && (m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen), m.sheenRoughness.value = f.sheenRoughness, f.sheenColorMap && (m.sheenColorMap.value = f.sheenColorMap, e(f.sheenColorMap, m.sheenColorMapTransform)), f.sheenRoughnessMap && (m.sheenRoughnessMap.value = f.sheenRoughnessMap, e(f.sheenRoughnessMap, m.sheenRoughnessMapTransform))), f.clearcoat > 0 && (m.clearcoat.value = f.clearcoat, m.clearcoatRoughness.value = f.clearcoatRoughness, f.clearcoatMap && (m.clearcoatMap.value = f.clearcoatMap, e(f.clearcoatMap, m.clearcoatMapTransform)), f.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap, e(f.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), f.clearcoatNormalMap && (m.clearcoatNormalMap.value = f.clearcoatNormalMap, e(f.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale), f.side === 1 && m.clearcoatNormalScale.value.negate())), f.dispersion > 0 && (m.dispersion.value = f.dispersion), f.iridescence > 0 && (m.iridescence.value = f.iridescence, m.iridescenceIOR.value = f.iridescenceIOR, m.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1], f.iridescenceMap && (m.iridescenceMap.value = f.iridescenceMap, e(f.iridescenceMap, m.iridescenceMapTransform)), f.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = f.iridescenceThicknessMap, e(f.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), f.transmission > 0 && (m.transmission.value = f.transmission, m.transmissionSamplerMap.value = w.texture, m.transmissionSamplerSize.value.set(w.width, w.height), f.transmissionMap && (m.transmissionMap.value = f.transmissionMap, e(f.transmissionMap, m.transmissionMapTransform)), m.thickness.value = f.thickness, f.thicknessMap && (m.thicknessMap.value = f.thicknessMap, e(f.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = f.attenuationDistance, m.attenuationColor.value.copy(f.attenuationColor)), f.anisotropy > 0 && (m.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation), f.anisotropy * Math.sin(f.anisotropyRotation)), f.anisotropyMap && (m.anisotropyMap.value = f.anisotropyMap, e(f.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = f.specularIntensity, m.specularColor.value.copy(f.specularColor), f.specularColorMap && (m.specularColorMap.value = f.specularColorMap, e(f.specularColorMap, m.specularColorMapTransform)), f.specularIntensityMap && (m.specularIntensityMap.value = f.specularIntensityMap, e(f.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function v(m, f) {
    f.matcap && (m.matcap.value = f.matcap);
  }
  function g(m, f) {
    const w = t.get(f).light;
    m.referencePosition.value.setFromMatrixPosition(w.matrixWorld), m.nearDistance.value = w.shadow.camera.near, m.farDistance.value = w.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: i
  };
}
function rm(s, t, e, n) {
  let i = {}, r = {}, a = [];
  const o = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(w, S) {
    const M = S.program;
    n.uniformBlockBinding(w, M);
  }
  function c(w, S) {
    let M = i[w.id];
    M === void 0 && (v(w), M = h(w), i[w.id] = M, w.addEventListener("dispose", m));
    const I = S.program;
    n.updateUBOMapping(w, I);
    const C = t.render.frame;
    r[w.id] !== C && (d(w), r[w.id] = C);
  }
  function h(w) {
    const S = u();
    w.__bindingPointIndex = S;
    const M = s.createBuffer(), I = w.__size, C = w.usage;
    return s.bindBuffer(s.UNIFORM_BUFFER, M), s.bufferData(s.UNIFORM_BUFFER, I, C), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, S, M), M;
  }
  function u() {
    for (let w = 0; w < o; w++)
      if (a.indexOf(w) === -1)
        return a.push(w), w;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(w) {
    const S = i[w.id], M = w.uniforms, I = w.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, S);
    for (let C = 0, R = M.length; C < R; C++) {
      const P = Array.isArray(M[C]) ? M[C] : [M[C]];
      for (let T = 0, y = P.length; T < y; T++) {
        const L = P[T];
        if (p(L, C, T, I) === !0) {
          const V = L.__offset, k = Array.isArray(L.value) ? L.value : [L.value];
          let q = 0;
          for (let et = 0; et < k.length; et++) {
            const $ = k[et], st = g($);
            typeof $ == "number" || typeof $ == "boolean" ? (L.__data[0] = $, s.bufferSubData(s.UNIFORM_BUFFER, V + q, L.__data)) : $.isMatrix3 ? (L.__data[0] = $.elements[0], L.__data[1] = $.elements[1], L.__data[2] = $.elements[2], L.__data[3] = 0, L.__data[4] = $.elements[3], L.__data[5] = $.elements[4], L.__data[6] = $.elements[5], L.__data[7] = 0, L.__data[8] = $.elements[6], L.__data[9] = $.elements[7], L.__data[10] = $.elements[8], L.__data[11] = 0) : ($.toArray(L.__data, q), q += st.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s.bufferSubData(s.UNIFORM_BUFFER, V, L.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function p(w, S, M, I) {
    const C = w.value, R = S + "_" + M;
    if (I[R] === void 0)
      return typeof C == "number" || typeof C == "boolean" ? I[R] = C : I[R] = C.clone(), !0;
    {
      const P = I[R];
      if (typeof C == "number" || typeof C == "boolean") {
        if (P !== C)
          return I[R] = C, !0;
      } else if (P.equals(C) === !1)
        return P.copy(C), !0;
    }
    return !1;
  }
  function v(w) {
    const S = w.uniforms;
    let M = 0;
    const I = 16;
    for (let R = 0, P = S.length; R < P; R++) {
      const T = Array.isArray(S[R]) ? S[R] : [S[R]];
      for (let y = 0, L = T.length; y < L; y++) {
        const V = T[y], k = Array.isArray(V.value) ? V.value : [V.value];
        for (let q = 0, et = k.length; q < et; q++) {
          const $ = k[q], st = g($), K = M % I, mt = K % st.boundary, xt = K + mt;
          M += mt, xt !== 0 && I - xt < st.storage && (M += I - xt), V.__data = new Float32Array(st.storage / Float32Array.BYTES_PER_ELEMENT), V.__offset = M, M += st.storage;
        }
      }
    }
    const C = M % I;
    return C > 0 && (M += I - C), w.__size = M, w.__cache = {}, this;
  }
  function g(w) {
    const S = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof w == "number" || typeof w == "boolean" ? (S.boundary = 4, S.storage = 4) : w.isVector2 ? (S.boundary = 8, S.storage = 8) : w.isVector3 || w.isColor ? (S.boundary = 16, S.storage = 12) : w.isVector4 ? (S.boundary = 16, S.storage = 16) : w.isMatrix3 ? (S.boundary = 48, S.storage = 48) : w.isMatrix4 ? (S.boundary = 64, S.storage = 64) : w.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", w), S;
  }
  function m(w) {
    const S = w.target;
    S.removeEventListener("dispose", m);
    const M = a.indexOf(S.__bindingPointIndex);
    a.splice(M, 1), s.deleteBuffer(i[S.id]), delete i[S.id], delete r[S.id];
  }
  function f() {
    for (const w in i)
      s.deleteBuffer(i[w]);
    a = [], i = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: f
  };
}
class am {
  constructor(t = {}) {
    const {
      canvas: e = $c(),
      context: n = null,
      depth: i = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: d = !1
    } = t;
    this.isWebGLRenderer = !0;
    let p;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      p = n.getContextAttributes().alpha;
    } else
      p = a;
    const v = new Uint32Array(4), g = new Int32Array(4);
    let m = null, f = null;
    const w = [], S = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Re, this.toneMapping = 0, this.toneMappingExposure = 1;
    const M = this;
    let I = !1, C = 0, R = 0, P = null, T = -1, y = null;
    const L = new re(), V = new re();
    let k = null;
    const q = new ht(0);
    let et = 0, $ = e.width, st = e.height, K = 1, mt = null, xt = null;
    const Pt = new re(0, 0, $, st), qt = new re(0, 0, $, st);
    let ee = !1;
    const J = new Ja();
    let lt = !1, Et = !1;
    const ut = new ue(), Ct = new ue(), Ft = new b(), kt = new re(), Kt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Qt = !1;
    function xe() {
      return P === null ? K : 1;
    }
    let B = n;
    function Ne(E, U) {
      return e.getContext(E, U);
    }
    try {
      const E = {
        alpha: !0,
        depth: i,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", tt, !1), e.addEventListener("webglcontextrestored", gt, !1), e.addEventListener("webglcontextcreationerror", ct, !1), B === null) {
        const U = "webgl2";
        if (B = Ne(U, E), B === null)
          throw Ne(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (E) {
      throw console.error("THREE.WebGLRenderer: " + E.message), E;
    }
    let $t, Gt, Lt, fe, Dt, A, x, z, Q, nt, j, wt, dt, yt, Zt, rt, Mt, Nt, Bt, St, jt, Ht, oe, F;
    function ft() {
      $t = new uf(B), $t.init(), Ht = new Zp(B, $t), Gt = new rf(B, $t, t, Ht), Lt = new Yp(B, $t), Gt.reverseDepthBuffer && d && Lt.buffers.depth.setReversed(!0), fe = new pf(B), Dt = new Lp(), A = new Kp(B, $t, Lt, Dt, Gt, Ht, fe), x = new of(M), z = new hf(M), Q = new Mh(B), oe = new nf(B, Q), nt = new df(B, Q, fe, oe), j = new gf(B, nt, Q, fe), Bt = new mf(B, Gt, A), rt = new af(Dt), wt = new Dp(M, x, z, $t, Gt, oe, rt), dt = new sm(M, Dt), yt = new Ip(), Zt = new kp($t), Nt = new ef(M, x, z, Lt, j, p, l), Mt = new Xp(M, j, Gt), F = new rm(B, fe, Gt, Lt), St = new sf(B, $t, fe), jt = new ff(B, $t, fe), fe.programs = wt.programs, M.capabilities = Gt, M.extensions = $t, M.properties = Dt, M.renderLists = yt, M.shadowMap = Mt, M.state = Lt, M.info = fe;
    }
    ft();
    const Y = new nm(M, B);
    this.xr = Y, this.getContext = function() {
      return B;
    }, this.getContextAttributes = function() {
      return B.getContextAttributes();
    }, this.forceContextLoss = function() {
      const E = $t.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      const E = $t.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return K;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (K = E, this.setSize($, st, !1));
    }, this.getSize = function(E) {
      return E.set($, st);
    }, this.setSize = function(E, U, H = !0) {
      if (Y.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      $ = E, st = U, e.width = Math.floor(E * K), e.height = Math.floor(U * K), H === !0 && (e.style.width = E + "px", e.style.height = U + "px"), this.setViewport(0, 0, E, U);
    }, this.getDrawingBufferSize = function(E) {
      return E.set($ * K, st * K).floor();
    }, this.setDrawingBufferSize = function(E, U, H) {
      $ = E, st = U, K = H, e.width = Math.floor(E * H), e.height = Math.floor(U * H), this.setViewport(0, 0, E, U);
    }, this.getCurrentViewport = function(E) {
      return E.copy(L);
    }, this.getViewport = function(E) {
      return E.copy(Pt);
    }, this.setViewport = function(E, U, H, W) {
      E.isVector4 ? Pt.set(E.x, E.y, E.z, E.w) : Pt.set(E, U, H, W), Lt.viewport(L.copy(Pt).multiplyScalar(K).round());
    }, this.getScissor = function(E) {
      return E.copy(qt);
    }, this.setScissor = function(E, U, H, W) {
      E.isVector4 ? qt.set(E.x, E.y, E.z, E.w) : qt.set(E, U, H, W), Lt.scissor(V.copy(qt).multiplyScalar(K).round());
    }, this.getScissorTest = function() {
      return ee;
    }, this.setScissorTest = function(E) {
      Lt.setScissorTest(ee = E);
    }, this.setOpaqueSort = function(E) {
      mt = E;
    }, this.setTransparentSort = function(E) {
      xt = E;
    }, this.getClearColor = function(E) {
      return E.copy(Nt.getClearColor());
    }, this.setClearColor = function() {
      Nt.setClearColor.apply(Nt, arguments);
    }, this.getClearAlpha = function() {
      return Nt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Nt.setClearAlpha.apply(Nt, arguments);
    }, this.clear = function(E = !0, U = !0, H = !0) {
      let W = 0;
      if (E) {
        let N = !1;
        if (P !== null) {
          const ot = P.texture.format;
          N = ot === 1033 || ot === 1031 || ot === 1029;
        }
        if (N) {
          const ot = P.texture.type, vt = ot === 1009 || ot === 1014 || ot === 1012 || ot === 1020 || ot === 1017 || ot === 1018, bt = Nt.getClearColor(), Tt = Nt.getClearAlpha(), It = bt.r, Vt = bt.g, At = bt.b;
          vt ? (v[0] = It, v[1] = Vt, v[2] = At, v[3] = Tt, B.clearBufferuiv(B.COLOR, 0, v)) : (g[0] = It, g[1] = Vt, g[2] = At, g[3] = Tt, B.clearBufferiv(B.COLOR, 0, g));
        } else
          W |= B.COLOR_BUFFER_BIT;
      }
      U && (W |= B.DEPTH_BUFFER_BIT), H && (W |= B.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), B.clear(W);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", tt, !1), e.removeEventListener("webglcontextrestored", gt, !1), e.removeEventListener("webglcontextcreationerror", ct, !1), yt.dispose(), Zt.dispose(), Dt.dispose(), x.dispose(), z.dispose(), j.dispose(), oe.dispose(), F.dispose(), wt.dispose(), Y.dispose(), Y.removeEventListener("sessionstart", _i), Y.removeEventListener("sessionend", Os), dn.stop();
    };
    function tt(E) {
      E.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), I = !0;
    }
    function gt() {
      console.log("THREE.WebGLRenderer: Context Restored."), I = !1;
      const E = fe.autoReset, U = Mt.enabled, H = Mt.autoUpdate, W = Mt.needsUpdate, N = Mt.type;
      ft(), fe.autoReset = E, Mt.enabled = U, Mt.autoUpdate = H, Mt.needsUpdate = W, Mt.type = N;
    }
    function ct(E) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function zt(E) {
      const U = E.target;
      U.removeEventListener("dispose", zt), le(U);
    }
    function le(E) {
      De(E), Dt.remove(E);
    }
    function De(E) {
      const U = Dt.get(E).programs;
      U !== void 0 && (U.forEach(function(H) {
        wt.releaseProgram(H);
      }), E.isShaderMaterial && wt.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, U, H, W, N, ot) {
      U === null && (U = Kt);
      const vt = N.isMesh && N.matrixWorld.determinant() < 0, bt = Gs(E, U, H, W, N);
      Lt.setMaterial(W, vt);
      let Tt = H.index, It = 1;
      if (W.wireframe === !0) {
        if (Tt = nt.getWireframeAttribute(H), Tt === void 0) return;
        It = 2;
      }
      const Vt = H.drawRange, At = H.attributes.position;
      let Jt = Vt.start * It, he = (Vt.start + Vt.count) * It;
      ot !== null && (Jt = Math.max(Jt, ot.start * It), he = Math.min(he, (ot.start + ot.count) * It)), Tt !== null ? (Jt = Math.max(Jt, 0), he = Math.min(he, Tt.count)) : At != null && (Jt = Math.max(Jt, 0), he = Math.min(he, At.count));
      const pe = he - Jt;
      if (pe < 0 || pe === 1 / 0) return;
      oe.setup(N, W, bt, H, Tt);
      let Te, ie = St;
      if (Tt !== null && (Te = Q.get(Tt), ie = jt, ie.setIndex(Te)), N.isMesh)
        W.wireframe === !0 ? (Lt.setLineWidth(W.wireframeLinewidth * xe()), ie.setMode(B.LINES)) : ie.setMode(B.TRIANGLES);
      else if (N.isLine) {
        let Rt = W.linewidth;
        Rt === void 0 && (Rt = 1), Lt.setLineWidth(Rt * xe()), N.isLineSegments ? ie.setMode(B.LINES) : N.isLineLoop ? ie.setMode(B.LINE_LOOP) : ie.setMode(B.LINE_STRIP);
      } else N.isPoints ? ie.setMode(B.POINTS) : N.isSprite && ie.setMode(B.TRIANGLES);
      if (N.isBatchedMesh)
        if (N._multiDrawInstances !== null)
          ie.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
        else if ($t.get("WEBGL_multi_draw"))
          ie.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
        else {
          const Rt = N._multiDrawStarts, tn = N._multiDrawCounts, ne = N._multiDrawCount, je = Tt ? Q.get(Tt).bytesPerElement : 1, An = Dt.get(W).currentProgram.getUniforms();
          for (let Ge = 0; Ge < ne; Ge++)
            An.setValue(B, "_gl_DrawID", Ge), ie.render(Rt[Ge] / je, tn[Ge]);
        }
      else if (N.isInstancedMesh)
        ie.renderInstances(Jt, pe, N.count);
      else if (H.isInstancedBufferGeometry) {
        const Rt = H._maxInstanceCount !== void 0 ? H._maxInstanceCount : 1 / 0, tn = Math.min(H.instanceCount, Rt);
        ie.renderInstances(Jt, pe, tn);
      } else
        ie.render(Jt, pe);
    };
    function ce(E, U, H) {
      E.transparent === !0 && E.side === 2 && E.forceSinglePass === !1 ? (E.side = 1, E.needsUpdate = !0, bn(E, U, H), E.side = 0, E.needsUpdate = !0, bn(E, U, H), E.side = 2) : bn(E, U, H);
    }
    this.compile = function(E, U, H = null) {
      H === null && (H = E), f = Zt.get(H), f.init(U), S.push(f), H.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (f.pushLight(N), N.castShadow && f.pushShadow(N));
      }), E !== H && E.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (f.pushLight(N), N.castShadow && f.pushShadow(N));
      }), f.setupLights();
      const W = /* @__PURE__ */ new Set();
      return E.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite))
          return;
        const ot = N.material;
        if (ot)
          if (Array.isArray(ot))
            for (let vt = 0; vt < ot.length; vt++) {
              const bt = ot[vt];
              ce(bt, H, N), W.add(bt);
            }
          else
            ce(ot, H, N), W.add(ot);
      }), S.pop(), f = null, W;
    }, this.compileAsync = function(E, U, H = null) {
      const W = this.compile(E, U, H);
      return new Promise((N) => {
        function ot() {
          if (W.forEach(function(vt) {
            Dt.get(vt).currentProgram.isReady() && W.delete(vt);
          }), W.size === 0) {
            N(E);
            return;
          }
          setTimeout(ot, 10);
        }
        $t.get("KHR_parallel_shader_compile") !== null ? ot() : setTimeout(ot, 10);
      });
    };
    let Ye = null;
    function on(E) {
      Ye && Ye(E);
    }
    function _i() {
      dn.stop();
    }
    function Os() {
      dn.start();
    }
    const dn = new gc();
    dn.setAnimationLoop(on), typeof self < "u" && dn.setContext(self), this.setAnimationLoop = function(E) {
      Ye = E, Y.setAnimationLoop(E), E === null ? dn.stop() : dn.start();
    }, Y.addEventListener("sessionstart", _i), Y.addEventListener("sessionend", Os), this.render = function(E, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (I === !0) return;
      if (E.matrixWorldAutoUpdate === !0 && E.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), Y.enabled === !0 && Y.isPresenting === !0 && (Y.cameraAutoUpdate === !0 && Y.updateCamera(U), U = Y.getCamera()), E.isScene === !0 && E.onBeforeRender(M, E, U, P), f = Zt.get(E, S.length), f.init(U), S.push(f), Ct.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), J.setFromProjectionMatrix(Ct), Et = this.localClippingEnabled, lt = rt.init(this.clippingPlanes, Et), m = yt.get(E, w.length), m.init(), w.push(m), Y.enabled === !0 && Y.isPresenting === !0) {
        const ot = M.xr.getDepthSensingMesh();
        ot !== null && Qe(ot, U, -1 / 0, M.sortObjects);
      }
      Qe(E, U, 0, M.sortObjects), m.finish(), M.sortObjects === !0 && m.sort(mt, xt), Qt = Y.enabled === !1 || Y.isPresenting === !1 || Y.hasDepthSensing() === !1, Qt && Nt.addToRenderList(m, E), this.info.render.frame++, lt === !0 && rt.beginShadows();
      const H = f.state.shadowsArray;
      Mt.render(H, E, U), lt === !0 && rt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const W = m.opaque, N = m.transmissive;
      if (f.setupLights(), U.isArrayCamera) {
        const ot = U.cameras;
        if (N.length > 0)
          for (let vt = 0, bt = ot.length; vt < bt; vt++) {
            const Tt = ot[vt];
            as(W, N, E, Tt);
          }
        Qt && Nt.render(E);
        for (let vt = 0, bt = ot.length; vt < bt; vt++) {
          const Tt = ot[vt];
          zs(m, E, Tt, Tt.viewport);
        }
      } else
        N.length > 0 && as(W, N, E, U), Qt && Nt.render(E), zs(m, E, U);
      P !== null && (A.updateMultisampleRenderTarget(P), A.updateRenderTargetMipmap(P)), E.isScene === !0 && E.onAfterRender(M, E, U), oe.resetDefaultState(), T = -1, y = null, S.pop(), S.length > 0 ? (f = S[S.length - 1], lt === !0 && rt.setGlobalState(M.clippingPlanes, f.state.camera)) : f = null, w.pop(), w.length > 0 ? m = w[w.length - 1] : m = null;
    };
    function Qe(E, U, H, W) {
      if (E.visible === !1) return;
      if (E.layers.test(U.layers)) {
        if (E.isGroup)
          H = E.renderOrder;
        else if (E.isLOD)
          E.autoUpdate === !0 && E.update(U);
        else if (E.isLight)
          f.pushLight(E), E.castShadow && f.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || J.intersectsSprite(E)) {
            W && kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);
            const vt = j.update(E), bt = E.material;
            bt.visible && m.push(E, vt, bt, H, kt.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || J.intersectsObject(E))) {
          const vt = j.update(E), bt = E.material;
          if (W && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), kt.copy(E.boundingSphere.center)) : (vt.boundingSphere === null && vt.computeBoundingSphere(), kt.copy(vt.boundingSphere.center)), kt.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)), Array.isArray(bt)) {
            const Tt = vt.groups;
            for (let It = 0, Vt = Tt.length; It < Vt; It++) {
              const At = Tt[It], Jt = bt[At.materialIndex];
              Jt && Jt.visible && m.push(E, vt, Jt, H, kt.z, At);
            }
          } else bt.visible && m.push(E, vt, bt, H, kt.z, null);
        }
      }
      const ot = E.children;
      for (let vt = 0, bt = ot.length; vt < bt; vt++)
        Qe(ot[vt], U, H, W);
    }
    function zs(E, U, H, W) {
      const N = E.opaque, ot = E.transmissive, vt = E.transparent;
      f.setupLightsView(H), lt === !0 && rt.setGlobalState(M.clippingPlanes, H), W && Lt.viewport(L.copy(W)), N.length > 0 && zn(N, U, H), ot.length > 0 && zn(ot, U, H), vt.length > 0 && zn(vt, U, H), Lt.buffers.depth.setTest(!0), Lt.buffers.depth.setMask(!0), Lt.buffers.color.setMask(!0), Lt.setPolygonOffset(!1);
    }
    function as(E, U, H, W) {
      if ((H.isScene === !0 ? H.overrideMaterial : null) !== null)
        return;
      f.state.transmissionRenderTarget[W.id] === void 0 && (f.state.transmissionRenderTarget[W.id] = new Mn(1, 1, {
        generateMipmaps: !0,
        type: $t.has("EXT_color_buffer_half_float") || $t.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: se.workingColorSpace
      }));
      const ot = f.state.transmissionRenderTarget[W.id], vt = W.viewport || L;
      ot.setSize(vt.z, vt.w);
      const bt = M.getRenderTarget();
      M.setRenderTarget(ot), M.getClearColor(q), et = M.getClearAlpha(), et < 1 && M.setClearColor(16777215, 0.5), M.clear(), Qt && Nt.render(H);
      const Tt = M.toneMapping;
      M.toneMapping = 0;
      const It = W.viewport;
      if (W.viewport !== void 0 && (W.viewport = void 0), f.setupLightsView(W), lt === !0 && rt.setGlobalState(M.clippingPlanes, W), zn(E, H, W), A.updateMultisampleRenderTarget(ot), A.updateRenderTargetMipmap(ot), $t.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Vt = !1;
        for (let At = 0, Jt = U.length; At < Jt; At++) {
          const he = U[At], pe = he.object, Te = he.geometry, ie = he.material, Rt = he.group;
          if (ie.side === 2 && pe.layers.test(W.layers)) {
            const tn = ie.side;
            ie.side = 1, ie.needsUpdate = !0, ei(pe, H, W, Te, ie, Rt), ie.side = tn, ie.needsUpdate = !0, Vt = !0;
          }
        }
        Vt === !0 && (A.updateMultisampleRenderTarget(ot), A.updateRenderTargetMipmap(ot));
      }
      M.setRenderTarget(bt), M.setClearColor(q, et), It !== void 0 && (W.viewport = It), M.toneMapping = Tt;
    }
    function zn(E, U, H) {
      const W = U.isScene === !0 ? U.overrideMaterial : null;
      for (let N = 0, ot = E.length; N < ot; N++) {
        const vt = E[N], bt = vt.object, Tt = vt.geometry, It = W === null ? vt.material : W, Vt = vt.group;
        bt.layers.test(H.layers) && ei(bt, U, H, Tt, It, Vt);
      }
    }
    function ei(E, U, H, W, N, ot) {
      E.onBeforeRender(M, U, H, W, N, ot), E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix), N.onBeforeRender(M, U, H, W, E, ot), N.transparent === !0 && N.side === 2 && N.forceSinglePass === !1 ? (N.side = 1, N.needsUpdate = !0, M.renderBufferDirect(H, U, W, N, E, ot), N.side = 0, N.needsUpdate = !0, M.renderBufferDirect(H, U, W, N, E, ot), N.side = 2) : M.renderBufferDirect(H, U, W, N, E, ot), E.onAfterRender(M, U, H, W, N, ot);
    }
    function bn(E, U, H) {
      U.isScene !== !0 && (U = Kt);
      const W = Dt.get(E), N = f.state.lights, ot = f.state.shadowsArray, vt = N.state.version, bt = wt.getParameters(E, N.state, ot, U, H), Tt = wt.getProgramCacheKey(bt);
      let It = W.programs;
      W.environment = E.isMeshStandardMaterial ? U.environment : null, W.fog = U.fog, W.envMap = (E.isMeshStandardMaterial ? z : x).get(E.envMap || W.environment), W.envMapRotation = W.environment !== null && E.envMap === null ? U.environmentRotation : E.envMapRotation, It === void 0 && (E.addEventListener("dispose", zt), It = /* @__PURE__ */ new Map(), W.programs = It);
      let Vt = It.get(Tt);
      if (Vt !== void 0) {
        if (W.currentProgram === Vt && W.lightsStateVersion === vt)
          return xi(E, bt), Vt;
      } else
        bt.uniforms = wt.getUniforms(E), E.onBeforeCompile(bt, M), Vt = wt.acquireProgram(bt, Tt), It.set(Tt, Vt), W.uniforms = bt.uniforms;
      const At = W.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === !0) && (At.clippingPlanes = rt.uniform), xi(E, bt), W.needsLights = kn(E), W.lightsStateVersion = vt, W.needsLights && (At.ambientLightColor.value = N.state.ambient, At.lightProbe.value = N.state.probe, At.directionalLights.value = N.state.directional, At.directionalLightShadows.value = N.state.directionalShadow, At.spotLights.value = N.state.spot, At.spotLightShadows.value = N.state.spotShadow, At.rectAreaLights.value = N.state.rectArea, At.ltc_1.value = N.state.rectAreaLTC1, At.ltc_2.value = N.state.rectAreaLTC2, At.pointLights.value = N.state.point, At.pointLightShadows.value = N.state.pointShadow, At.hemisphereLights.value = N.state.hemi, At.directionalShadowMap.value = N.state.directionalShadowMap, At.directionalShadowMatrix.value = N.state.directionalShadowMatrix, At.spotShadowMap.value = N.state.spotShadowMap, At.spotLightMatrix.value = N.state.spotLightMatrix, At.spotLightMap.value = N.state.spotLightMap, At.pointShadowMap.value = N.state.pointShadowMap, At.pointShadowMatrix.value = N.state.pointShadowMatrix), W.currentProgram = Vt, W.uniformsList = null, Vt;
    }
    function ks(E) {
      if (E.uniformsList === null) {
        const U = E.currentProgram.getUniforms();
        E.uniformsList = Ur.seqWithValue(U.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function xi(E, U) {
      const H = Dt.get(E);
      H.outputColorSpace = U.outputColorSpace, H.batching = U.batching, H.batchingColor = U.batchingColor, H.instancing = U.instancing, H.instancingColor = U.instancingColor, H.instancingMorph = U.instancingMorph, H.skinning = U.skinning, H.morphTargets = U.morphTargets, H.morphNormals = U.morphNormals, H.morphColors = U.morphColors, H.morphTargetsCount = U.morphTargetsCount, H.numClippingPlanes = U.numClippingPlanes, H.numIntersection = U.numClipIntersection, H.vertexAlphas = U.vertexAlphas, H.vertexTangents = U.vertexTangents, H.toneMapping = U.toneMapping;
    }
    function Gs(E, U, H, W, N) {
      U.isScene !== !0 && (U = Kt), A.resetTextureUnits();
      const ot = U.fog, vt = W.isMeshStandardMaterial ? U.environment : null, bt = P === null ? M.outputColorSpace : P.isXRRenderTarget === !0 ? P.texture.colorSpace : is, Tt = (W.isMeshStandardMaterial ? z : x).get(W.envMap || vt), It = W.vertexColors === !0 && !!H.attributes.color && H.attributes.color.itemSize === 4, Vt = !!H.attributes.tangent && (!!W.normalMap || W.anisotropy > 0), At = !!H.morphAttributes.position, Jt = !!H.morphAttributes.normal, he = !!H.morphAttributes.color;
      let pe = 0;
      W.toneMapped && (P === null || P.isXRRenderTarget === !0) && (pe = M.toneMapping);
      const Te = H.morphAttributes.position || H.morphAttributes.normal || H.morphAttributes.color, ie = Te !== void 0 ? Te.length : 0, Rt = Dt.get(W), tn = f.state.lights;
      if (lt === !0 && (Et === !0 || E !== y)) {
        const $e = E === y && W.id === T;
        rt.setState(W, E, $e);
      }
      let ne = !1;
      W.version === Rt.__version ? (Rt.needsLights && Rt.lightsStateVersion !== tn.state.version || Rt.outputColorSpace !== bt || N.isBatchedMesh && Rt.batching === !1 || !N.isBatchedMesh && Rt.batching === !0 || N.isBatchedMesh && Rt.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && Rt.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && Rt.instancing === !1 || !N.isInstancedMesh && Rt.instancing === !0 || N.isSkinnedMesh && Rt.skinning === !1 || !N.isSkinnedMesh && Rt.skinning === !0 || N.isInstancedMesh && Rt.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && Rt.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && Rt.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && Rt.instancingMorph === !1 && N.morphTexture !== null || Rt.envMap !== Tt || W.fog === !0 && Rt.fog !== ot || Rt.numClippingPlanes !== void 0 && (Rt.numClippingPlanes !== rt.numPlanes || Rt.numIntersection !== rt.numIntersection) || Rt.vertexAlphas !== It || Rt.vertexTangents !== Vt || Rt.morphTargets !== At || Rt.morphNormals !== Jt || Rt.morphColors !== he || Rt.toneMapping !== pe || Rt.morphTargetsCount !== ie) && (ne = !0) : (ne = !0, Rt.__version = W.version);
      let je = Rt.currentProgram;
      ne === !0 && (je = bn(W, U, N));
      let An = !1, Ge = !1, Gn = !1;
      const me = je.getUniforms(), en = Rt.uniforms;
      if (Lt.useProgram(je.program) && (An = !0, Ge = !0, Gn = !0), W.id !== T && (T = W.id, Ge = !0), An || y !== E) {
        Lt.buffers.depth.getReversed() ? (ut.copy(E.projectionMatrix), Zc(ut), jc(ut), me.setValue(B, "projectionMatrix", ut)) : me.setValue(B, "projectionMatrix", E.projectionMatrix), me.setValue(B, "viewMatrix", E.matrixWorldInverse);
        const ln = me.map.cameraPosition;
        ln !== void 0 && ln.setValue(B, Ft.setFromMatrixPosition(E.matrixWorld)), Gt.logarithmicDepthBuffer && me.setValue(
          B,
          "logDepthBufFC",
          2 / (Math.log(E.far + 1) / Math.LN2)
        ), (W.isMeshPhongMaterial || W.isMeshToonMaterial || W.isMeshLambertMaterial || W.isMeshBasicMaterial || W.isMeshStandardMaterial || W.isShaderMaterial) && me.setValue(B, "isOrthographic", E.isOrthographicCamera === !0), y !== E && (y = E, Ge = !0, Gn = !0);
      }
      if (N.isSkinnedMesh) {
        me.setOptional(B, N, "bindMatrix"), me.setOptional(B, N, "bindMatrixInverse");
        const $e = N.skeleton;
        $e && ($e.boneTexture === null && $e.computeBoneTexture(), me.setValue(B, "boneTexture", $e.boneTexture, A));
      }
      N.isBatchedMesh && (me.setOptional(B, N, "batchingTexture"), me.setValue(B, "batchingTexture", N._matricesTexture, A), me.setOptional(B, N, "batchingIdTexture"), me.setValue(B, "batchingIdTexture", N._indirectTexture, A), me.setOptional(B, N, "batchingColorTexture"), N._colorsTexture !== null && me.setValue(B, "batchingColorTexture", N._colorsTexture, A));
      const Cn = H.morphAttributes;
      if ((Cn.position !== void 0 || Cn.normal !== void 0 || Cn.color !== void 0) && Bt.update(N, H, je), (Ge || Rt.receiveShadow !== N.receiveShadow) && (Rt.receiveShadow = N.receiveShadow, me.setValue(B, "receiveShadow", N.receiveShadow)), W.isMeshGouraudMaterial && W.envMap !== null && (en.envMap.value = Tt, en.flipEnvMap.value = Tt.isCubeTexture && Tt.isRenderTargetTexture === !1 ? -1 : 1), W.isMeshStandardMaterial && W.envMap === null && U.environment !== null && (en.envMapIntensity.value = U.environmentIntensity), Ge && (me.setValue(B, "toneMappingExposure", M.toneMappingExposure), Rt.needsLights && Mi(en, Gn), ot && W.fog === !0 && dt.refreshFogUniforms(en, ot), dt.refreshMaterialUniforms(en, W, K, st, f.state.transmissionRenderTarget[E.id]), Ur.upload(B, ks(Rt), en, A)), W.isShaderMaterial && W.uniformsNeedUpdate === !0 && (Ur.upload(B, ks(Rt), en, A), W.uniformsNeedUpdate = !1), W.isSpriteMaterial && me.setValue(B, "center", N.center), me.setValue(B, "modelViewMatrix", N.modelViewMatrix), me.setValue(B, "normalMatrix", N.normalMatrix), me.setValue(B, "modelMatrix", N.matrixWorld), W.isShaderMaterial || W.isRawShaderMaterial) {
        const $e = W.uniformsGroups;
        for (let ln = 0, cn = $e.length; ln < cn; ln++) {
          const yi = $e[ln];
          F.update(yi, je), F.bind(yi, je);
        }
      }
      return je;
    }
    function Mi(E, U) {
      E.ambientLightColor.needsUpdate = U, E.lightProbe.needsUpdate = U, E.directionalLights.needsUpdate = U, E.directionalLightShadows.needsUpdate = U, E.pointLights.needsUpdate = U, E.pointLightShadows.needsUpdate = U, E.spotLights.needsUpdate = U, E.spotLightShadows.needsUpdate = U, E.rectAreaLights.needsUpdate = U, E.hemisphereLights.needsUpdate = U;
    }
    function kn(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return C;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return P;
    }, this.setRenderTargetTextures = function(E, U, H) {
      Dt.get(E.texture).__webglTexture = U, Dt.get(E.depthTexture).__webglTexture = H;
      const W = Dt.get(E);
      W.__hasExternalTextures = !0, W.__autoAllocateDepthBuffer = H === void 0, W.__autoAllocateDepthBuffer || $t.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), W.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(E, U) {
      const H = Dt.get(E);
      H.__webglFramebuffer = U, H.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(E, U = 0, H = 0) {
      P = E, C = U, R = H;
      let W = !0, N = null, ot = !1, vt = !1;
      if (E) {
        const Tt = Dt.get(E);
        if (Tt.__useDefaultFramebuffer !== void 0)
          Lt.bindFramebuffer(B.FRAMEBUFFER, null), W = !1;
        else if (Tt.__webglFramebuffer === void 0)
          A.setupRenderTarget(E);
        else if (Tt.__hasExternalTextures)
          A.rebindTextures(E, Dt.get(E.texture).__webglTexture, Dt.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          const At = E.depthTexture;
          if (Tt.__boundDepthTexture !== At) {
            if (At !== null && Dt.has(At) && (E.width !== At.image.width || E.height !== At.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(E);
          }
        }
        const It = E.texture;
        (It.isData3DTexture || It.isDataArrayTexture || It.isCompressedArrayTexture) && (vt = !0);
        const Vt = Dt.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(Vt[U]) ? N = Vt[U][H] : N = Vt[U], ot = !0) : E.samples > 0 && A.useMultisampledRTT(E) === !1 ? N = Dt.get(E).__webglMultisampledFramebuffer : Array.isArray(Vt) ? N = Vt[H] : N = Vt, L.copy(E.viewport), V.copy(E.scissor), k = E.scissorTest;
      } else
        L.copy(Pt).multiplyScalar(K).floor(), V.copy(qt).multiplyScalar(K).floor(), k = ee;
      if (Lt.bindFramebuffer(B.FRAMEBUFFER, N) && W && Lt.drawBuffers(E, N), Lt.viewport(L), Lt.scissor(V), Lt.setScissorTest(k), ot) {
        const Tt = Dt.get(E.texture);
        B.framebufferTexture2D(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, B.TEXTURE_CUBE_MAP_POSITIVE_X + U, Tt.__webglTexture, H);
      } else if (vt) {
        const Tt = Dt.get(E.texture), It = U || 0;
        B.framebufferTextureLayer(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, Tt.__webglTexture, H || 0, It);
      }
      T = -1;
    }, this.readRenderTargetPixels = function(E, U, H, W, N, ot, vt) {
      if (!(E && E.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let bt = Dt.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && vt !== void 0 && (bt = bt[vt]), bt) {
        Lt.bindFramebuffer(B.FRAMEBUFFER, bt);
        try {
          const Tt = E.texture, It = Tt.format, Vt = Tt.type;
          if (!Gt.textureFormatReadable(It)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Gt.textureTypeReadable(Vt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= E.width - W && H >= 0 && H <= E.height - N && B.readPixels(U, H, W, N, Ht.convert(It), Ht.convert(Vt), ot);
        } finally {
          const Tt = P !== null ? Dt.get(P).__webglFramebuffer : null;
          Lt.bindFramebuffer(B.FRAMEBUFFER, Tt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, U, H, W, N, ot, vt) {
      if (!(E && E.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let bt = Dt.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && vt !== void 0 && (bt = bt[vt]), bt) {
        const Tt = E.texture, It = Tt.format, Vt = Tt.type;
        if (!Gt.textureFormatReadable(It))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Gt.textureTypeReadable(Vt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (U >= 0 && U <= E.width - W && H >= 0 && H <= E.height - N) {
          Lt.bindFramebuffer(B.FRAMEBUFFER, bt);
          const At = B.createBuffer();
          B.bindBuffer(B.PIXEL_PACK_BUFFER, At), B.bufferData(B.PIXEL_PACK_BUFFER, ot.byteLength, B.STREAM_READ), B.readPixels(U, H, W, N, Ht.convert(It), Ht.convert(Vt), 0);
          const Jt = P !== null ? Dt.get(P).__webglFramebuffer : null;
          Lt.bindFramebuffer(B.FRAMEBUFFER, Jt);
          const he = B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return B.flush(), await Kc(B, he, 4), B.bindBuffer(B.PIXEL_PACK_BUFFER, At), B.getBufferSubData(B.PIXEL_PACK_BUFFER, 0, ot), B.deleteBuffer(At), B.deleteSync(he), ot;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(E, U = null, H = 0) {
      E.isTexture !== !0 && (Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."), U = arguments[0] || null, E = arguments[1]);
      const W = Math.pow(2, -H), N = Math.floor(E.image.width * W), ot = Math.floor(E.image.height * W), vt = U !== null ? U.x : 0, bt = U !== null ? U.y : 0;
      A.setTexture2D(E, 0), B.copyTexSubImage2D(B.TEXTURE_2D, H, 0, 0, vt, bt, N, ot), Lt.unbindTexture();
    }, this.copyTextureToTexture = function(E, U, H = null, W = null, N = 0) {
      E.isTexture !== !0 && (Cs("WebGLRenderer: copyTextureToTexture function signature has changed."), W = arguments[0] || null, E = arguments[1], U = arguments[2], N = arguments[3] || 0, H = null);
      let ot, vt, bt, Tt, It, Vt, At, Jt, he;
      const pe = E.isCompressedTexture ? E.mipmaps[N] : E.image;
      H !== null ? (ot = H.max.x - H.min.x, vt = H.max.y - H.min.y, bt = H.isBox3 ? H.max.z - H.min.z : 1, Tt = H.min.x, It = H.min.y, Vt = H.isBox3 ? H.min.z : 0) : (ot = pe.width, vt = pe.height, bt = pe.depth || 1, Tt = 0, It = 0, Vt = 0), W !== null ? (At = W.x, Jt = W.y, he = W.z) : (At = 0, Jt = 0, he = 0);
      const Te = Ht.convert(U.format), ie = Ht.convert(U.type);
      let Rt;
      U.isData3DTexture ? (A.setTexture3D(U, 0), Rt = B.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (A.setTexture2DArray(U, 0), Rt = B.TEXTURE_2D_ARRAY) : (A.setTexture2D(U, 0), Rt = B.TEXTURE_2D), B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL, U.flipY), B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), B.pixelStorei(B.UNPACK_ALIGNMENT, U.unpackAlignment);
      const tn = B.getParameter(B.UNPACK_ROW_LENGTH), ne = B.getParameter(B.UNPACK_IMAGE_HEIGHT), je = B.getParameter(B.UNPACK_SKIP_PIXELS), An = B.getParameter(B.UNPACK_SKIP_ROWS), Ge = B.getParameter(B.UNPACK_SKIP_IMAGES);
      B.pixelStorei(B.UNPACK_ROW_LENGTH, pe.width), B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, pe.height), B.pixelStorei(B.UNPACK_SKIP_PIXELS, Tt), B.pixelStorei(B.UNPACK_SKIP_ROWS, It), B.pixelStorei(B.UNPACK_SKIP_IMAGES, Vt);
      const Gn = E.isDataArrayTexture || E.isData3DTexture, me = U.isDataArrayTexture || U.isData3DTexture;
      if (E.isRenderTargetTexture || E.isDepthTexture) {
        const en = Dt.get(E), Cn = Dt.get(U), $e = Dt.get(en.__renderTarget), ln = Dt.get(Cn.__renderTarget);
        Lt.bindFramebuffer(B.READ_FRAMEBUFFER, $e.__webglFramebuffer), Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER, ln.__webglFramebuffer);
        for (let cn = 0; cn < bt; cn++)
          Gn && B.framebufferTextureLayer(B.READ_FRAMEBUFFER, B.COLOR_ATTACHMENT0, Dt.get(E).__webglTexture, N, Vt + cn), E.isDepthTexture ? (me && B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER, B.COLOR_ATTACHMENT0, Dt.get(U).__webglTexture, N, he + cn), B.blitFramebuffer(Tt, It, ot, vt, At, Jt, ot, vt, B.DEPTH_BUFFER_BIT, B.NEAREST)) : me ? B.copyTexSubImage3D(Rt, N, At, Jt, he + cn, Tt, It, ot, vt) : B.copyTexSubImage2D(Rt, N, At, Jt, he + cn, Tt, It, ot, vt);
        Lt.bindFramebuffer(B.READ_FRAMEBUFFER, null), Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER, null);
      } else
        me ? E.isDataTexture || E.isData3DTexture ? B.texSubImage3D(Rt, N, At, Jt, he, ot, vt, bt, Te, ie, pe.data) : U.isCompressedArrayTexture ? B.compressedTexSubImage3D(Rt, N, At, Jt, he, ot, vt, bt, Te, pe.data) : B.texSubImage3D(Rt, N, At, Jt, he, ot, vt, bt, Te, ie, pe) : E.isDataTexture ? B.texSubImage2D(B.TEXTURE_2D, N, At, Jt, ot, vt, Te, ie, pe.data) : E.isCompressedTexture ? B.compressedTexSubImage2D(B.TEXTURE_2D, N, At, Jt, pe.width, pe.height, Te, pe.data) : B.texSubImage2D(B.TEXTURE_2D, N, At, Jt, ot, vt, Te, ie, pe);
      B.pixelStorei(B.UNPACK_ROW_LENGTH, tn), B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, ne), B.pixelStorei(B.UNPACK_SKIP_PIXELS, je), B.pixelStorei(B.UNPACK_SKIP_ROWS, An), B.pixelStorei(B.UNPACK_SKIP_IMAGES, Ge), N === 0 && U.generateMipmaps && B.generateMipmap(Rt), Lt.unbindTexture();
    }, this.copyTextureToTexture3D = function(E, U, H = null, W = null, N = 0) {
      return E.isTexture !== !0 && (Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."), H = arguments[0] || null, W = arguments[1] || null, E = arguments[2], U = arguments[3], N = arguments[4] || 0), Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(E, U, H, W, N);
    }, this.initRenderTarget = function(E) {
      Dt.get(E).__webglFramebuffer === void 0 && A.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? A.setTextureCube(E, 0) : E.isData3DTexture ? A.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? A.setTexture2DArray(E, 0) : A.setTexture2D(E, 0), Lt.unbindTexture();
    }, this.resetState = function() {
      C = 0, R = 0, P = null, Lt.reset(), oe.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return 2e3;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorspace = se._getDrawingBufferColorSpace(t), e.unpackColorSpace = se._getUnpackColorSpace();
  }
}
class eo {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new ht(t), this.density = e;
  }
  clone() {
    return new eo(this.color, this.density);
  }
  toJSON() {
    return {
      type: "FogExp2",
      name: this.name,
      color: this.color.getHex(),
      density: this.density
    };
  }
}
class Sc extends Ae {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new En(), this.environmentIntensity = 1, this.environmentRotation = new En(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class om {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = Qn();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let i = 0, r = this.stride; i < r; i++)
      this.array[t + i] = e.array[n + i];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Qn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Qn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const Ke = /* @__PURE__ */ new b();
class Or {
  constructor(t, e, n, i = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = i;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++)
      Ke.fromBufferAttribute(this, e), Ke.applyMatrix4(t), this.setXYZ(e, Ke.x, Ke.y, Ke.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ke.fromBufferAttribute(this, e), Ke.applyNormalMatrix(t), this.setXYZ(e, Ke.x, Ke.y, Ke.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ke.fromBufferAttribute(this, e), Ke.transformDirection(t), this.setXYZ(e, Ke.x, Ke.y, Ke.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = wn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ve(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ve(e, this.array), n = ve(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), i = ve(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), i = ve(i, this.array), r = ve(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[i + r]);
      }
      return new be(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Or(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[i + r]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: e,
        normalized: this.normalized
      };
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
  }
}
class Jn extends ti {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new ht(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Xi;
const Ms = /* @__PURE__ */ new b(), qi = /* @__PURE__ */ new b(), Yi = /* @__PURE__ */ new b(), $i = /* @__PURE__ */ new at(), ys = /* @__PURE__ */ new at(), wc = /* @__PURE__ */ new ue(), Tr = /* @__PURE__ */ new b(), Ss = /* @__PURE__ */ new b(), br = /* @__PURE__ */ new b(), Fl = /* @__PURE__ */ new at(), Oa = /* @__PURE__ */ new at(), Il = /* @__PURE__ */ new at();
class ui extends Ae {
  constructor(t = new Jn()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Xi === void 0) {
      Xi = new Se();
      const e = new Float32Array([
        -0.5,
        -0.5,
        0,
        0,
        0,
        0.5,
        -0.5,
        0,
        1,
        0,
        0.5,
        0.5,
        0,
        1,
        1,
        -0.5,
        0.5,
        0,
        0,
        1
      ]), n = new om(e, 5);
      Xi.setIndex([0, 1, 2, 0, 2, 3]), Xi.setAttribute("position", new Or(n, 3, 0, !1)), Xi.setAttribute("uv", new Or(n, 2, 3, !1));
    }
    this.geometry = Xi, this.material = t, this.center = new at(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), qi.setFromMatrixScale(this.matrixWorld), wc.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Yi.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && qi.multiplyScalar(-Yi.z);
    const n = this.material.rotation;
    let i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    const a = this.center;
    Ar(Tr.set(-0.5, -0.5, 0), Yi, a, qi, i, r), Ar(Ss.set(0.5, -0.5, 0), Yi, a, qi, i, r), Ar(br.set(0.5, 0.5, 0), Yi, a, qi, i, r), Fl.set(0, 0), Oa.set(1, 0), Il.set(1, 1);
    let o = t.ray.intersectTriangle(Tr, Ss, br, !1, Ms);
    if (o === null && (Ar(Ss.set(-0.5, 0.5, 0), Yi, a, qi, i, r), Oa.set(0, 1), o = t.ray.intersectTriangle(Tr, br, Ss, !1, Ms), o === null))
      return;
    const l = t.ray.origin.distanceTo(Ms);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: Ms.clone(),
      uv: un.getInterpolation(Ms, Tr, Ss, br, Fl, Oa, Il, new at()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Ar(s, t, e, n, i, r) {
  $i.subVectors(s, e).addScalar(0.5).multiply(n), i !== void 0 ? (ys.x = r * $i.x - i * $i.y, ys.y = i * $i.x + r * $i.y) : ys.copy($i), s.copy(t), s.x += ys.x, s.y += ys.y, s.applyMatrix4(wc);
}
class lm extends ke {
  constructor(t = null, e = 1, n = 1, i, r, a, o, l, c = 1003, h = 1003, u, d) {
    super(null, a, o, l, c, h, i, r, u, d), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class $a extends be {
  constructor(t, e, n, i = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = i;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}
const Ki = /* @__PURE__ */ new ue(), Ul = /* @__PURE__ */ new ue(), Cr = [], Nl = /* @__PURE__ */ new gi(), cm = /* @__PURE__ */ new ue(), ws = /* @__PURE__ */ new X(), Es = /* @__PURE__ */ new vi();
class Ec extends X {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new $a(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++)
      this.setMatrixAt(i, cm);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new gi()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ki), Nl.copy(t.boundingBox).applyMatrix4(Ki), this.boundingBox.union(Nl);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new vi()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ki), Es.copy(t.boundingSphere).applyMatrix4(Ki), this.boundingSphere.union(Es);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    const n = e.morphTargetInfluences, i = this.morphTexture.source.data.data, r = n.length + 1, a = t * r + 1;
    for (let o = 0; o < n.length; o++)
      n[o] = i[a + o];
  }
  raycast(t, e) {
    const n = this.matrixWorld, i = this.count;
    if (ws.geometry = this.geometry, ws.material = this.material, ws.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Es.copy(this.boundingSphere), Es.applyMatrix4(n), t.ray.intersectsSphere(Es) !== !1))
      for (let r = 0; r < i; r++) {
        this.getMatrixAt(r, Ki), Ul.multiplyMatrices(n, Ki), ws.matrixWorld = Ul, ws.raycast(t, Cr);
        for (let a = 0, o = Cr.length; a < o; a++) {
          const l = Cr[a];
          l.instanceId = r, l.object = this, e.push(l);
        }
        Cr.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new $a(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new lm(new Float32Array(i * this.count), i, this.count, 1028, 1015));
    const r = this.morphTexture.source.data.data;
    let a = 0;
    for (let c = 0; c < n.length; c++)
      a += n[c];
    const o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = i * t;
    r[l] = o, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class Tc extends ti {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new ht(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const zr = /* @__PURE__ */ new b(), kr = /* @__PURE__ */ new b(), Bl = /* @__PURE__ */ new ue(), Ts = /* @__PURE__ */ new ja(), Rr = /* @__PURE__ */ new vi(), za = /* @__PURE__ */ new b(), Ol = /* @__PURE__ */ new b();
class hm extends Ae {
  constructor(t = new Se(), e = new Tc()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [0];
      for (let i = 1, r = e.count; i < r; i++)
        zr.fromBufferAttribute(e, i - 1), kr.fromBufferAttribute(e, i), n[i] = n[i - 1], n[i] += zr.distanceTo(kr);
      t.setAttribute("lineDistance", new ae(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Rr.copy(n.boundingSphere), Rr.applyMatrix4(i), Rr.radius += r, t.ray.intersectsSphere(Rr) === !1) return;
    Bl.copy(i).invert(), Ts.copy(t.ray).applyMatrix4(Bl);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
    if (h !== null) {
      const p = Math.max(0, a.start), v = Math.min(h.count, a.start + a.count);
      for (let g = p, m = v - 1; g < m; g += c) {
        const f = h.getX(g), w = h.getX(g + 1), S = Pr(this, t, Ts, l, f, w);
        S && e.push(S);
      }
      if (this.isLineLoop) {
        const g = h.getX(v - 1), m = h.getX(p), f = Pr(this, t, Ts, l, g, m);
        f && e.push(f);
      }
    } else {
      const p = Math.max(0, a.start), v = Math.min(d.count, a.start + a.count);
      for (let g = p, m = v - 1; g < m; g += c) {
        const f = Pr(this, t, Ts, l, g, g + 1);
        f && e.push(f);
      }
      if (this.isLineLoop) {
        const g = Pr(this, t, Ts, l, v - 1, p);
        g && e.push(g);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          const o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function Pr(s, t, e, n, i, r) {
  const a = s.geometry.attributes.position;
  if (zr.fromBufferAttribute(a, i), kr.fromBufferAttribute(a, r), e.distanceSqToSegment(zr, kr, za, Ol) > n) return;
  za.applyMatrix4(s.matrixWorld);
  const l = t.ray.origin.distanceTo(za);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Ol.clone().applyMatrix4(s.matrixWorld),
      index: i,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: s
    };
}
const zl = /* @__PURE__ */ new b(), kl = /* @__PURE__ */ new b();
class um extends hm {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let i = 0, r = e.count; i < r; i += 2)
        zl.fromBufferAttribute(e, i), kl.fromBufferAttribute(e, i + 1), n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + zl.distanceTo(kl);
      t.setAttribute("lineDistance", new ae(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Ps extends ti {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new ht(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const Gl = /* @__PURE__ */ new ue(), Ka = /* @__PURE__ */ new ja(), Dr = /* @__PURE__ */ new vi(), Lr = /* @__PURE__ */ new b();
class bs extends Ae {
  constructor(t = new Se(), e = new Ps()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Dr.copy(n.boundingSphere), Dr.applyMatrix4(i), Dr.radius += r, t.ray.intersectsSphere(Dr) === !1) return;
    Gl.copy(i).invert(), Ka.copy(t.ray).applyMatrix4(Gl);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, u = n.attributes.position;
    if (c !== null) {
      const d = Math.max(0, a.start), p = Math.min(c.count, a.start + a.count);
      for (let v = d, g = p; v < g; v++) {
        const m = c.getX(v);
        Lr.fromBufferAttribute(u, m), Vl(Lr, m, l, i, t, e, this);
      }
    } else {
      const d = Math.max(0, a.start), p = Math.min(u.count, a.start + a.count);
      for (let v = d, g = p; v < g; v++)
        Lr.fromBufferAttribute(u, v), Vl(Lr, v, l, i, t, e, this);
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const i = e[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = i.length; r < a; r++) {
          const o = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function Vl(s, t, e, n, i, r, a) {
  const o = Ka.distanceSqToPoint(s);
  if (o < e) {
    const l = new b();
    Ka.closestPointToPoint(s, l), l.applyMatrix4(n);
    const c = i.ray.origin.distanceTo(l);
    if (c < i.near || c > i.far) return;
    r.push({
      distance: c,
      distanceToRay: Math.sqrt(o),
      point: l,
      index: t,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: a
    });
  }
}
class Je extends ke {
  constructor(t, e, n, i, r, a, o, l, c) {
    super(t, e, n, i, r, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Tn {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200;
  }
  // Virtual base class method to overwrite and implement in subclasses
  //	- t [0 .. 1]
  getPoint() {
    return console.warn("THREE.Curve: .getPoint() not implemented."), null;
  }
  // Get point at relative position in curve according to arc length
  // - u [0 .. 1]
  getPointAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  // Get sequence of points using getPoint( t )
  getPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return e;
  }
  // Get sequence of points using getPointAt( u )
  getSpacedPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPointAt(n / t));
    return e;
  }
  // Get total curve arc length
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  // Get list of cumulative segment lengths
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let n, i = this.getPoint(0), r = 0;
    e.push(0);
    for (let a = 1; a <= t; a++)
      n = this.getPoint(a / t), r += n.distanceTo(i), e.push(r), i = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let i = 0;
    const r = n.length;
    let a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; )
      if (i = Math.floor(o + (l - o) / 2), c = n[i] - a, c < 0)
        o = i + 1;
      else if (c > 0)
        l = i - 1;
      else {
        l = i;
        break;
      }
    if (i = l, n[i] === a)
      return i / (r - 1);
    const h = n[i], d = n[i + 1] - h, p = (a - h) / d;
    return (i + p) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    const a = this.getPoint(i), o = this.getPoint(r), l = e || (a.isVector2 ? new at() : new b());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new b(), i = [], r = [], a = [], o = new b(), l = new ue();
    for (let p = 0; p <= t; p++) {
      const v = p / t;
      i[p] = this.getTangentAt(v, new b());
    }
    r[0] = new b(), a[0] = new b();
    let c = Number.MAX_VALUE;
    const h = Math.abs(i[0].x), u = Math.abs(i[0].y), d = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], o), a[0].crossVectors(i[0], r[0]);
    for (let p = 1; p <= t; p++) {
      if (r[p] = r[p - 1].clone(), a[p] = a[p - 1].clone(), o.crossVectors(i[p - 1], i[p]), o.length() > Number.EPSILON) {
        o.normalize();
        const v = Math.acos(ze(i[p - 1].dot(i[p]), -1, 1));
        r[p].applyMatrix4(l.makeRotationAxis(o, v));
      }
      a[p].crossVectors(i[p], r[p]);
    }
    if (e === !0) {
      let p = Math.acos(ze(r[0].dot(r[t]), -1, 1));
      p /= t, i[0].dot(o.crossVectors(r[0], r[t])) > 0 && (p = -p);
      for (let v = 1; v <= t; v++)
        r[v].applyMatrix4(l.makeRotationAxis(i[v], p * v)), a[v].crossVectors(i[v], r[v]);
    }
    return {
      tangents: i,
      normals: r,
      binormals: a
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}
class no extends Tn {
  constructor(t = 0, e = 0, n = 1, i = 1, r = 0, a = Math.PI * 2, o = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new at()) {
    const n = e, i = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (a ? r = 0 : r = i), this.aClockwise === !0 && !a && (r === i ? r = -i : r = r - i);
    const o = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, p = c - this.aY;
      l = d * h - p * u + this.aX, c = d * u + p * h + this.aY;
    }
    return n.set(l, c);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}
class dm extends no {
  constructor(t, e, n, i, r, a) {
    super(t, e, n, n, i, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function io() {
  let s = 0, t = 0, e = 0, n = 0;
  function i(r, a, o, l) {
    s = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return {
    initCatmullRom: function(r, a, o, l, c) {
      i(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
      let d = (a - r) / c - (o - r) / (c + h) + (o - a) / h, p = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
      d *= h, p *= h, i(a, o, d, p);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return s + t * r + e * a + n * o;
    }
  };
}
const Fr = /* @__PURE__ */ new b(), ka = /* @__PURE__ */ new io(), Ga = /* @__PURE__ */ new io(), Va = /* @__PURE__ */ new io();
class Bn extends Tn {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new b()) {
    const n = e, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = i[(o - 1) % r] : (Fr.subVectors(i[0], i[1]).add(i[0]), c = Fr);
    const u = i[o % r], d = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (Fr.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = Fr), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let v = Math.pow(c.distanceToSquared(u), p), g = Math.pow(u.distanceToSquared(d), p), m = Math.pow(d.distanceToSquared(h), p);
      g < 1e-4 && (g = 1), v < 1e-4 && (v = g), m < 1e-4 && (m = g), ka.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, v, g, m), Ga.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, v, g, m), Va.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, v, g, m);
    } else this.curveType === "catmullrom" && (ka.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), Ga.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), Va.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(
      ka.calc(l),
      Ga.calc(l),
      Va.calc(l)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(new b().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function Hl(s, t, e, n, i) {
  const r = (n - t) * 0.5, a = (i - e) * 0.5, o = s * s, l = s * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * s + e;
}
function fm(s, t) {
  const e = 1 - s;
  return e * e * t;
}
function pm(s, t) {
  return 2 * (1 - s) * s * t;
}
function mm(s, t) {
  return s * s * t;
}
function Ds(s, t, e, n) {
  return fm(s, t) + pm(s, e) + mm(s, n);
}
function gm(s, t) {
  const e = 1 - s;
  return e * e * e * t;
}
function vm(s, t) {
  const e = 1 - s;
  return 3 * e * e * s * t;
}
function _m(s, t) {
  return 3 * (1 - s) * s * s * t;
}
function xm(s, t) {
  return s * s * s * t;
}
function Ls(s, t, e, n, i) {
  return gm(s, t) + vm(s, e) + _m(s, n) + xm(s, i);
}
class bc extends Tn {
  constructor(t = new at(), e = new at(), n = new at(), i = new at()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new at()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      Ls(t, i.x, r.x, a.x, o.x),
      Ls(t, i.y, r.y, a.y, o.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class Mm extends Tn {
  constructor(t = new b(), e = new b(), n = new b(), i = new b()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new b()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      Ls(t, i.x, r.x, a.x, o.x),
      Ls(t, i.y, r.y, a.y, o.y),
      Ls(t, i.z, r.z, a.z, o.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class Ac extends Tn {
  constructor(t = new at(), e = new at()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new at()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new at()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Cc extends Tn {
  constructor(t = new b(), e = new b()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new b()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new b()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Rc extends Tn {
  constructor(t = new at(), e = new at(), n = new at()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new at()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      Ds(t, i.x, r.x, a.x),
      Ds(t, i.y, r.y, a.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Pc extends Tn {
  constructor(t = new b(), e = new b(), n = new b()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new b()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      Ds(t, i.x, r.x, a.x),
      Ds(t, i.y, r.y, a.y),
      Ds(t, i.z, r.z, a.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Dc extends Tn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new at()) {
    const n = e, i = this.points, r = (i.length - 1) * t, a = Math.floor(r), o = r - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], u = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(
      Hl(o, l.x, c.x, h.x, u.x),
      Hl(o, l.y, c.y, h.y, u.y)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const i = this.points[e];
      t.points.push(i.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const i = t.points[e];
      this.points.push(new at().fromArray(i));
    }
    return this;
  }
}
var Za = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: dm,
  CatmullRomCurve3: Bn,
  CubicBezierCurve: bc,
  CubicBezierCurve3: Mm,
  EllipseCurve: no,
  LineCurve: Ac,
  LineCurve3: Cc,
  QuadraticBezierCurve: Rc,
  QuadraticBezierCurve3: Pc,
  SplineCurve: Dc
});
class ym extends Tn {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    const t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      const n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new Za[n](e, t));
    }
    return this;
  }
  // To get accurate point with reference to
  // entire path distance at time t,
  // following has to be done:
  // 1. Length of each sub path have to be known
  // 2. Locate and identify type of curve
  // 3. Get t for the curve
  // 4. Return curve.getPointAt(t')
  getPoint(t, e) {
    const n = t * this.getLength(), i = this.getCurveLengths();
    let r = 0;
    for (; r < i.length; ) {
      if (i[r] >= n) {
        const a = i[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
        return o.getPointAt(c, e);
      }
      r++;
    }
    return null;
  }
  // We cannot use the default THREE.Curve getPoint() with getLength() because in
  // THREE.Curve, getLength() depends on getPoint() but in THREE.CurvePath
  // getPoint() depends on getLength
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  // cacheLengths must be recalculated.
  updateArcLengths() {
    this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
  }
  // Compute lengths and cache them
  // We cannot overwrite getLengths() because UtoT mapping uses it.
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let n = 0, i = this.curves.length; n < i; n++)
      e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    const e = [];
    let n;
    for (let i = 0, r = this.curves; i < r.length; i++) {
      const a = r[i], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, l = a.getPoints(o);
      for (let c = 0; c < l.length; c++) {
        const h = l[c];
        n && n.equals(h) || (e.push(h), n = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const i = t.curves[e];
      this.curves.push(i.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const i = this.curves[e];
      t.curves.push(i.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const i = t.curves[e];
      this.curves.push(new Za[i.type]().fromJSON(i));
    }
    return this;
  }
}
class Sm extends ym {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new at(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++)
      this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    const n = new Ac(this.currentPoint.clone(), new at(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const r = new Rc(
      this.currentPoint.clone(),
      new at(t, e),
      new at(n, i)
    );
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, a) {
    const o = new bc(
      this.currentPoint.clone(),
      new at(t, e),
      new at(n, i),
      new at(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new Dc(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, i, r, a) {
    const o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(
      t + o,
      e + l,
      n,
      i,
      r,
      a
    ), this;
  }
  absarc(t, e, n, i, r, a) {
    return this.absellipse(t, e, n, n, i, r, a), this;
  }
  ellipse(t, e, n, i, r, a, o, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, n, i, r, a, o, l), this;
  }
  absellipse(t, e, n, i, r, a, o, l) {
    const c = new no(t, e, n, i, r, a, o, l);
    if (this.curves.length > 0) {
      const u = c.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(c);
    const h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}
class so extends Se {
  constructor(t = [new at(0, -0.5), new at(0.5, 0), new at(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: i
    }, e = Math.floor(e), i = ze(i, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new b(), d = new at(), p = new b(), v = new b(), g = new b();
    let m = 0, f = 0;
    for (let w = 0; w <= t.length - 1; w++)
      switch (w) {
        case 0:
          m = t[w + 1].x - t[w].x, f = t[w + 1].y - t[w].y, p.x = f * 1, p.y = -m, p.z = f * 0, g.copy(p), p.normalize(), l.push(p.x, p.y, p.z);
          break;
        case t.length - 1:
          l.push(g.x, g.y, g.z);
          break;
        default:
          m = t[w + 1].x - t[w].x, f = t[w + 1].y - t[w].y, p.x = f * 1, p.y = -m, p.z = f * 0, v.copy(p), p.x += g.x, p.y += g.y, p.z += g.z, p.normalize(), l.push(p.x, p.y, p.z), g.copy(v);
      }
    for (let w = 0; w <= e; w++) {
      const S = n + w * h * i, M = Math.sin(S), I = Math.cos(S);
      for (let C = 0; C <= t.length - 1; C++) {
        u.x = t[C].x * M, u.y = t[C].y, u.z = t[C].x * I, a.push(u.x, u.y, u.z), d.x = w / e, d.y = C / (t.length - 1), o.push(d.x, d.y);
        const R = l[3 * C + 0] * M, P = l[3 * C + 1], T = l[3 * C + 0] * I;
        c.push(R, P, T);
      }
    }
    for (let w = 0; w < e; w++)
      for (let S = 0; S < t.length - 1; S++) {
        const M = S + w * t.length, I = M, C = M + t.length, R = M + t.length + 1, P = M + 1;
        r.push(I, C, P), r.push(R, P, C);
      }
    this.setIndex(r), this.setAttribute("position", new ae(a, 3)), this.setAttribute("uv", new ae(o, 2)), this.setAttribute("normal", new ae(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new so(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class Fs extends so {
  constructor(t = 1, e = 1, n = 4, i = 8) {
    const r = new Sm();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: i
    };
  }
  static fromJSON(t) {
    return new Fs(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class _n extends Se {
  constructor(t = 1, e = 32, n = 0, i = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: i
    }, e = Math.max(3, e);
    const r = [], a = [], o = [], l = [], c = new b(), h = new at();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, d = 3; u <= e; u++, d += 3) {
      const p = n + u / e * i;
      c.x = t * Math.cos(p), c.y = t * Math.sin(p), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[d] / t + 1) / 2, h.y = (a[d + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new ae(a, 3)), this.setAttribute("normal", new ae(o, 3)), this.setAttribute("uv", new ae(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new _n(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class we extends Se {
  constructor(t = 1, e = 1, n = 1, i = 32, r = 1, a = !1, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: i,
      heightSegments: r,
      openEnded: a,
      thetaStart: o,
      thetaLength: l
    };
    const c = this;
    i = Math.floor(i), r = Math.floor(r);
    const h = [], u = [], d = [], p = [];
    let v = 0;
    const g = [], m = n / 2;
    let f = 0;
    w(), a === !1 && (t > 0 && S(!0), e > 0 && S(!1)), this.setIndex(h), this.setAttribute("position", new ae(u, 3)), this.setAttribute("normal", new ae(d, 3)), this.setAttribute("uv", new ae(p, 2));
    function w() {
      const M = new b(), I = new b();
      let C = 0;
      const R = (e - t) / n;
      for (let P = 0; P <= r; P++) {
        const T = [], y = P / r, L = y * (e - t) + t;
        for (let V = 0; V <= i; V++) {
          const k = V / i, q = k * l + o, et = Math.sin(q), $ = Math.cos(q);
          I.x = L * et, I.y = -y * n + m, I.z = L * $, u.push(I.x, I.y, I.z), M.set(et, R, $).normalize(), d.push(M.x, M.y, M.z), p.push(k, 1 - y), T.push(v++);
        }
        g.push(T);
      }
      for (let P = 0; P < i; P++)
        for (let T = 0; T < r; T++) {
          const y = g[T][P], L = g[T + 1][P], V = g[T + 1][P + 1], k = g[T][P + 1];
          (t > 0 || T !== 0) && (h.push(y, L, k), C += 3), (e > 0 || T !== r - 1) && (h.push(L, V, k), C += 3);
        }
      c.addGroup(f, C, 0), f += C;
    }
    function S(M) {
      const I = v, C = new at(), R = new b();
      let P = 0;
      const T = M === !0 ? t : e, y = M === !0 ? 1 : -1;
      for (let V = 1; V <= i; V++)
        u.push(0, m * y, 0), d.push(0, y, 0), p.push(0.5, 0.5), v++;
      const L = v;
      for (let V = 0; V <= i; V++) {
        const q = V / i * l + o, et = Math.cos(q), $ = Math.sin(q);
        R.x = T * $, R.y = m * y, R.z = T * et, u.push(R.x, R.y, R.z), d.push(0, y, 0), C.x = et * 0.5 + 0.5, C.y = $ * 0.5 * y + 0.5, p.push(C.x, C.y), v++;
      }
      for (let V = 0; V < i; V++) {
        const k = I + V, q = L + V;
        M === !0 ? h.push(q, q + 1, k) : h.push(q + 1, q, k), P += 3;
      }
      c.addGroup(f, P, M === !0 ? 1 : 2), f += P;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new we(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class ts extends we {
  constructor(t = 1, e = 1, n = 32, i = 1, r = !1, a = 0, o = Math.PI * 2) {
    super(0, t, e, n, i, r, a, o), this.type = "ConeGeometry", this.parameters = {
      radius: t,
      height: e,
      radialSegments: n,
      heightSegments: i,
      openEnded: r,
      thetaStart: a,
      thetaLength: o
    };
  }
  static fromJSON(t) {
    return new ts(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Hr extends Se {
  constructor(t = [], e = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: i
    };
    const r = [], a = [];
    o(i), c(n), h(), this.setAttribute("position", new ae(r, 3)), this.setAttribute("normal", new ae(r.slice(), 3)), this.setAttribute("uv", new ae(a, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(w) {
      const S = new b(), M = new b(), I = new b();
      for (let C = 0; C < e.length; C += 3)
        p(e[C + 0], S), p(e[C + 1], M), p(e[C + 2], I), l(S, M, I, w);
    }
    function l(w, S, M, I) {
      const C = I + 1, R = [];
      for (let P = 0; P <= C; P++) {
        R[P] = [];
        const T = w.clone().lerp(M, P / C), y = S.clone().lerp(M, P / C), L = C - P;
        for (let V = 0; V <= L; V++)
          V === 0 && P === C ? R[P][V] = T : R[P][V] = T.clone().lerp(y, V / L);
      }
      for (let P = 0; P < C; P++)
        for (let T = 0; T < 2 * (C - P) - 1; T++) {
          const y = Math.floor(T / 2);
          T % 2 === 0 ? (d(R[P][y + 1]), d(R[P + 1][y]), d(R[P][y])) : (d(R[P][y + 1]), d(R[P + 1][y + 1]), d(R[P + 1][y]));
        }
    }
    function c(w) {
      const S = new b();
      for (let M = 0; M < r.length; M += 3)
        S.x = r[M + 0], S.y = r[M + 1], S.z = r[M + 2], S.normalize().multiplyScalar(w), r[M + 0] = S.x, r[M + 1] = S.y, r[M + 2] = S.z;
    }
    function h() {
      const w = new b();
      for (let S = 0; S < r.length; S += 3) {
        w.x = r[S + 0], w.y = r[S + 1], w.z = r[S + 2];
        const M = m(w) / 2 / Math.PI + 0.5, I = f(w) / Math.PI + 0.5;
        a.push(M, 1 - I);
      }
      v(), u();
    }
    function u() {
      for (let w = 0; w < a.length; w += 6) {
        const S = a[w + 0], M = a[w + 2], I = a[w + 4], C = Math.max(S, M, I), R = Math.min(S, M, I);
        C > 0.9 && R < 0.1 && (S < 0.2 && (a[w + 0] += 1), M < 0.2 && (a[w + 2] += 1), I < 0.2 && (a[w + 4] += 1));
      }
    }
    function d(w) {
      r.push(w.x, w.y, w.z);
    }
    function p(w, S) {
      const M = w * 3;
      S.x = t[M + 0], S.y = t[M + 1], S.z = t[M + 2];
    }
    function v() {
      const w = new b(), S = new b(), M = new b(), I = new b(), C = new at(), R = new at(), P = new at();
      for (let T = 0, y = 0; T < r.length; T += 9, y += 6) {
        w.set(r[T + 0], r[T + 1], r[T + 2]), S.set(r[T + 3], r[T + 4], r[T + 5]), M.set(r[T + 6], r[T + 7], r[T + 8]), C.set(a[y + 0], a[y + 1]), R.set(a[y + 2], a[y + 3]), P.set(a[y + 4], a[y + 5]), I.copy(w).add(S).add(M).divideScalar(3);
        const L = m(I);
        g(C, y + 0, w, L), g(R, y + 2, S, L), g(P, y + 4, M, L);
      }
    }
    function g(w, S, M, I) {
      I < 0 && w.x === 1 && (a[S] = w.x - 1), M.x === 0 && M.z === 0 && (a[S] = I / 2 / Math.PI + 0.5);
    }
    function m(w) {
      return Math.atan2(w.z, -w.x);
    }
    function f(w) {
      return Math.atan2(-w.y, Math.sqrt(w.x * w.x + w.z * w.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Hr(t.vertices, t.indices, t.radius, t.details);
  }
}
class ro extends Hr {
  constructor(t = 1, e = 0) {
    const n = (1 + Math.sqrt(5)) / 2, i = [
      -1,
      n,
      0,
      1,
      n,
      0,
      -1,
      -n,
      0,
      1,
      -n,
      0,
      0,
      -1,
      n,
      0,
      1,
      n,
      0,
      -1,
      -n,
      0,
      1,
      -n,
      n,
      0,
      -1,
      n,
      0,
      1,
      -n,
      0,
      -1,
      -n,
      0,
      1
    ], r = [
      0,
      11,
      5,
      0,
      5,
      1,
      0,
      1,
      7,
      0,
      7,
      10,
      0,
      10,
      11,
      1,
      5,
      9,
      5,
      11,
      4,
      11,
      10,
      2,
      10,
      7,
      6,
      7,
      1,
      8,
      3,
      9,
      4,
      3,
      4,
      2,
      3,
      2,
      6,
      3,
      6,
      8,
      3,
      8,
      9,
      4,
      9,
      5,
      2,
      4,
      11,
      6,
      2,
      10,
      8,
      6,
      7,
      9,
      8,
      1
    ];
    super(i, r, t, e), this.type = "IcosahedronGeometry", this.parameters = {
      radius: t,
      detail: e
    };
  }
  static fromJSON(t) {
    return new ro(t.radius, t.detail);
  }
}
class Ji extends Hr {
  constructor(t = 1, e = 0) {
    const n = [
      1,
      0,
      0,
      -1,
      0,
      0,
      0,
      1,
      0,
      0,
      -1,
      0,
      0,
      0,
      1,
      0,
      0,
      -1
    ], i = [
      0,
      2,
      4,
      0,
      4,
      3,
      0,
      3,
      5,
      0,
      5,
      2,
      1,
      2,
      5,
      1,
      5,
      3,
      1,
      3,
      4,
      1,
      4,
      2
    ];
    super(n, i, t, e), this.type = "OctahedronGeometry", this.parameters = {
      radius: t,
      detail: e
    };
  }
  static fromJSON(t) {
    return new Ji(t.radius, t.detail);
  }
}
class qe extends Se {
  constructor(t = 1, e = 32, n = 16, i = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: i,
      phiLength: r,
      thetaStart: a,
      thetaLength: o
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const l = Math.min(a + o, Math.PI);
    let c = 0;
    const h = [], u = new b(), d = new b(), p = [], v = [], g = [], m = [];
    for (let f = 0; f <= n; f++) {
      const w = [], S = f / n;
      let M = 0;
      f === 0 && a === 0 ? M = 0.5 / e : f === n && l === Math.PI && (M = -0.5 / e);
      for (let I = 0; I <= e; I++) {
        const C = I / e;
        u.x = -t * Math.cos(i + C * r) * Math.sin(a + S * o), u.y = t * Math.cos(a + S * o), u.z = t * Math.sin(i + C * r) * Math.sin(a + S * o), v.push(u.x, u.y, u.z), d.copy(u).normalize(), g.push(d.x, d.y, d.z), m.push(C + M, 1 - S), w.push(c++);
      }
      h.push(w);
    }
    for (let f = 0; f < n; f++)
      for (let w = 0; w < e; w++) {
        const S = h[f][w + 1], M = h[f][w], I = h[f + 1][w], C = h[f + 1][w + 1];
        (f !== 0 || a > 0) && p.push(S, M, C), (f !== n - 1 || l < Math.PI) && p.push(M, I, C);
      }
    this.setIndex(p), this.setAttribute("position", new ae(v, 3)), this.setAttribute("normal", new ae(g, 3)), this.setAttribute("uv", new ae(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new qe(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class Oe extends Se {
  constructor(t = 1, e = 0.4, n = 12, i = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: i,
      arc: r
    }, n = Math.floor(n), i = Math.floor(i);
    const a = [], o = [], l = [], c = [], h = new b(), u = new b(), d = new b();
    for (let p = 0; p <= n; p++)
      for (let v = 0; v <= i; v++) {
        const g = v / i * r, m = p / n * Math.PI * 2;
        u.x = (t + e * Math.cos(m)) * Math.cos(g), u.y = (t + e * Math.cos(m)) * Math.sin(g), u.z = e * Math.sin(m), o.push(u.x, u.y, u.z), h.x = t * Math.cos(g), h.y = t * Math.sin(g), d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(v / i), c.push(p / n);
      }
    for (let p = 1; p <= n; p++)
      for (let v = 1; v <= i; v++) {
        const g = (i + 1) * p + v - 1, m = (i + 1) * (p - 1) + v - 1, f = (i + 1) * (p - 1) + v, w = (i + 1) * p + v;
        a.push(g, m, w), a.push(m, f, w);
      }
    this.setIndex(a), this.setAttribute("position", new ae(o, 3)), this.setAttribute("normal", new ae(l, 3)), this.setAttribute("uv", new ae(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Oe(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class xn extends Se {
  constructor(t = new Pc(new b(-1, -1, 0), new b(-1, 1, 0), new b(1, 1, 0)), e = 64, n = 1, i = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: i,
      closed: r
    };
    const a = t.computeFrenetFrames(e, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    const o = new b(), l = new b(), c = new at();
    let h = new b();
    const u = [], d = [], p = [], v = [];
    g(), this.setIndex(v), this.setAttribute("position", new ae(u, 3)), this.setAttribute("normal", new ae(d, 3)), this.setAttribute("uv", new ae(p, 2));
    function g() {
      for (let S = 0; S < e; S++)
        m(S);
      m(r === !1 ? e : 0), w(), f();
    }
    function m(S) {
      h = t.getPointAt(S / e, h);
      const M = a.normals[S], I = a.binormals[S];
      for (let C = 0; C <= i; C++) {
        const R = C / i * Math.PI * 2, P = Math.sin(R), T = -Math.cos(R);
        l.x = T * M.x + P * I.x, l.y = T * M.y + P * I.y, l.z = T * M.z + P * I.z, l.normalize(), d.push(l.x, l.y, l.z), o.x = h.x + n * l.x, o.y = h.y + n * l.y, o.z = h.z + n * l.z, u.push(o.x, o.y, o.z);
      }
    }
    function f() {
      for (let S = 1; S <= e; S++)
        for (let M = 1; M <= i; M++) {
          const I = (i + 1) * (S - 1) + (M - 1), C = (i + 1) * S + (M - 1), R = (i + 1) * S + M, P = (i + 1) * (S - 1) + M;
          v.push(I, C, P), v.push(C, R, P);
        }
    }
    function w() {
      for (let S = 0; S <= e; S++)
        for (let M = 0; M <= i; M++)
          c.x = S / e, c.y = M / i, p.push(c.x, c.y);
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.path = this.parameters.path.toJSON(), t;
  }
  static fromJSON(t) {
    return new xn(
      new Za[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class Ce extends ti {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new ht(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ht(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new at(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new En(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class Wl extends Ce {
  static get type() {
    return "MeshPhysicalMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new at(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return ze(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new ht(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new ht(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new ht(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(t) {
    this._anisotropy > 0 != t > 0 && this.version++, this._anisotropy = t;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(t) {
    this._clearcoat > 0 != t > 0 && this.version++, this._clearcoat = t;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(t) {
    this._iridescence > 0 != t > 0 && this.version++, this._iridescence = t;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(t) {
    this._dispersion > 0 != t > 0 && this.version++, this._dispersion = t;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(t) {
    this._sheen > 0 != t > 0 && this.version++, this._sheen = t;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(t) {
    this._transmission > 0 != t > 0 && this.version++, this._transmission = t;
  }
  copy(t) {
    return super.copy(t), this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropy = t.anisotropy, this.anisotropyRotation = t.anisotropyRotation, this.anisotropyMap = t.anisotropyMap, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, this.clearcoatRoughness = t.clearcoatRoughness, this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale), this.dispersion = t.dispersion, this.ior = t.ior, this.iridescence = t.iridescence, this.iridescenceMap = t.iridescenceMap, this.iridescenceIOR = t.iridescenceIOR, this.iridescenceThicknessRange = [...t.iridescenceThicknessRange], this.iridescenceThicknessMap = t.iridescenceThicknessMap, this.sheen = t.sheen, this.sheenColor.copy(t.sheenColor), this.sheenColorMap = t.sheenColorMap, this.sheenRoughness = t.sheenRoughness, this.sheenRoughnessMap = t.sheenRoughnessMap, this.transmission = t.transmission, this.transmissionMap = t.transmissionMap, this.thickness = t.thickness, this.thicknessMap = t.thicknessMap, this.attenuationDistance = t.attenuationDistance, this.attenuationColor.copy(t.attenuationColor), this.specularIntensity = t.specularIntensity, this.specularIntensityMap = t.specularIntensityMap, this.specularColor.copy(t.specularColor), this.specularColorMap = t.specularColorMap, this;
  }
}
const Xl = {
  enabled: !1,
  files: {},
  add: function(s, t) {
    this.enabled !== !1 && (this.files[s] = t);
  },
  get: function(s) {
    if (this.enabled !== !1)
      return this.files[s];
  },
  remove: function(s) {
    delete this.files[s];
  },
  clear: function() {
    this.files = {};
  }
};
class wm {
  constructor(t, e, n) {
    const i = this;
    let r = !1, a = 0, o = 0, l;
    const c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
      o++, r === !1 && i.onStart !== void 0 && i.onStart(h, a, o), r = !0;
    }, this.itemEnd = function(h) {
      a++, i.onProgress !== void 0 && i.onProgress(h, a, o), a === o && (r = !1, i.onLoad !== void 0 && i.onLoad());
    }, this.itemError = function(h) {
      i.onError !== void 0 && i.onError(h);
    }, this.resolveURL = function(h) {
      return l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, u) {
      return c.push(h, u), this;
    }, this.removeHandler = function(h) {
      const u = c.indexOf(h);
      return u !== -1 && c.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, d = c.length; u < d; u += 2) {
        const p = c[u], v = c[u + 1];
        if (p.global && (p.lastIndex = 0), p.test(h))
          return v;
      }
      return null;
    };
  }
}
const Em = /* @__PURE__ */ new wm();
class ao {
  constructor(t) {
    this.manager = t !== void 0 ? t : Em, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    const n = this;
    return new Promise(function(i, r) {
      n.load(t, i, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
}
ao.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class Tm extends ao {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, a = Xl.get(t);
    if (a !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(a), r.manager.itemEnd(t);
      }, 0), a;
    const o = Us("img");
    function l() {
      h(), Xl.add(t, this), e && e(this), r.manager.itemEnd(t);
    }
    function c(u) {
      h(), i && i(u), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function h() {
      o.removeEventListener("load", l, !1), o.removeEventListener("error", c, !1);
    }
    return o.addEventListener("load", l, !1), o.addEventListener("error", c, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), r.manager.itemStart(t), o.src = t, o;
  }
}
class bm extends ao {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const r = new ke(), a = new Tm(this.manager);
    return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
      r.image = o, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, i), r;
  }
}
class oo extends Ae {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new ht(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}
class Am extends oo {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Ae.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ht(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Ha = /* @__PURE__ */ new ue(), ql = /* @__PURE__ */ new b(), Yl = /* @__PURE__ */ new b();
class Lc {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new at(512, 512), this.map = null, this.mapPass = null, this.matrix = new ue(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Ja(), this._frameExtents = new at(1, 1), this._viewportCount = 1, this._viewports = [
      new re(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    ql.setFromMatrixPosition(t.matrixWorld), e.position.copy(ql), Yl.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(Yl), e.updateMatrixWorld(), Ha.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ha), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(Ha);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
const $l = /* @__PURE__ */ new ue(), As = /* @__PURE__ */ new b(), Wa = /* @__PURE__ */ new b();
class Cm extends Lc {
  constructor() {
    super(new an(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new at(4, 2), this._viewportCount = 6, this._viewports = [
      // These viewports map a cube-map onto a 2D texture with the
      // following orientation:
      //
      //  xzXZ
      //   y Y
      //
      // X - Positive x direction
      // x - Negative x direction
      // Y - Positive y direction
      // y - Negative y direction
      // Z - Positive z direction
      // z - Negative z direction
      // positive X
      new re(2, 1, 1, 1),
      // negative X
      new re(0, 1, 1, 1),
      // positive Z
      new re(3, 1, 1, 1),
      // negative Z
      new re(1, 1, 1, 1),
      // positive Y
      new re(3, 0, 1, 1),
      // negative Y
      new re(1, 0, 1, 1)
    ], this._cubeDirections = [
      new b(1, 0, 0),
      new b(-1, 0, 0),
      new b(0, 0, 1),
      new b(0, 0, -1),
      new b(0, 1, 0),
      new b(0, -1, 0)
    ], this._cubeUps = [
      new b(0, 1, 0),
      new b(0, 1, 0),
      new b(0, 1, 0),
      new b(0, 1, 0),
      new b(0, 0, 1),
      new b(0, 0, -1)
    ];
  }
  updateMatrices(t, e = 0) {
    const n = this.camera, i = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), As.setFromMatrixPosition(t.matrixWorld), n.position.copy(As), Wa.copy(n.position), Wa.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Wa), n.updateMatrixWorld(), i.makeTranslation(-As.x, -As.y, -As.z), $l.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix($l);
  }
}
class Nn extends oo {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new Cm();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}
class Rm extends Lc {
  constructor() {
    super(new Qa(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Kl extends oo {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Ae.DEFAULT_UP), this.updateMatrix(), this.target = new Ae(), this.shadow = new Rm();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Pm {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = Zl(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
  }
  stop() {
    this.getElapsedTime(), this.running = !1, this.autoStart = !1;
  }
  getElapsedTime() {
    return this.getDelta(), this.elapsedTime;
  }
  getDelta() {
    let t = 0;
    if (this.autoStart && !this.running)
      return this.start(), 0;
    if (this.running) {
      const e = Zl();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function Zl() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const Fc = {
  name: "CopyShader",
  uniforms: {
    tDiffuse: { value: null },
    opacity: { value: 1 }
  },
  vertexShader: (
    /* glsl */
    `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`
  ),
  fragmentShader: (
    /* glsl */
    `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`
  )
};
class Bs {
  constructor() {
    this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1;
  }
  setSize() {
  }
  render() {
    console.error("THREE.Pass: .render() must be implemented in derived pass.");
  }
  dispose() {
  }
}
const Dm = new Qa(-1, 1, 1, -1, 0, 1);
class Lm extends Se {
  constructor() {
    super(), this.setAttribute("position", new ae([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new ae([0, 2, 0, 0, 2, 0], 2));
  }
}
const Fm = new Lm();
class Ic {
  constructor(t) {
    this._mesh = new X(Fm, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, Dm);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class Im extends Bs {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Ee ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = Br.clone(t.uniforms), this.material = new Ee({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new Ic(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class jl extends Bs {
  constructor(t, e) {
    super(), this.scene = t, this.camera = e, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
  }
  render(t, e, n) {
    const i = t.getContext(), r = t.state;
    r.buffers.color.setMask(!1), r.buffers.depth.setMask(!1), r.buffers.color.setLocked(!0), r.buffers.depth.setLocked(!0);
    let a, o;
    this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), r.buffers.stencil.setTest(!0), r.buffers.stencil.setOp(i.REPLACE, i.REPLACE, i.REPLACE), r.buffers.stencil.setFunc(i.ALWAYS, a, 4294967295), r.buffers.stencil.setClear(o), r.buffers.stencil.setLocked(!0), t.setRenderTarget(n), this.clear && t.clear(), t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), t.render(this.scene, this.camera), r.buffers.color.setLocked(!1), r.buffers.depth.setLocked(!1), r.buffers.color.setMask(!0), r.buffers.depth.setMask(!0), r.buffers.stencil.setLocked(!1), r.buffers.stencil.setFunc(i.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(i.KEEP, i.KEEP, i.KEEP), r.buffers.stencil.setLocked(!0);
  }
}
class Um extends Bs {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class Nm {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new at());
      this._width = n.width, this._height = n.height, e = new Mn(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Im(Fc), this.copyPass.material.blending = 0, this.clock = new Pm();
  }
  swapBuffers() {
    const t = this.readBuffer;
    this.readBuffer = this.writeBuffer, this.writeBuffer = t;
  }
  addPass(t) {
    this.passes.push(t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  insertPass(t, e) {
    this.passes.splice(e, 0, t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  removePass(t) {
    const e = this.passes.indexOf(t);
    e !== -1 && this.passes.splice(e, 1);
  }
  isLastEnabledPass(t) {
    for (let e = t + 1; e < this.passes.length; e++)
      if (this.passes[e].enabled)
        return !1;
    return !0;
  }
  render(t) {
    t === void 0 && (t = this.clock.getDelta());
    const e = this.renderer.getRenderTarget();
    let n = !1;
    for (let i = 0, r = this.passes.length; i < r; i++) {
      const a = this.passes[i];
      if (a.enabled !== !1) {
        if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(i), a.render(this.renderer, this.writeBuffer, this.readBuffer, t, n), a.needsSwap) {
          if (n) {
            const o = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), l.setFunc(o.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        jl !== void 0 && (a instanceof jl ? n = !0 : a instanceof Um && (n = !1));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      const e = this.renderer.getSize(new at());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = e.width, this._height = e.height, t = this.renderTarget1.clone(), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
  }
  setSize(t, e) {
    this._width = t, this._height = e;
    const n = this._width * this._pixelRatio, i = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, i), this.renderTarget2.setSize(n, i);
    for (let r = 0; r < this.passes.length; r++)
      this.passes[r].setSize(n, i);
  }
  setPixelRatio(t) {
    this._pixelRatio = t, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
}
class Bm extends Bs {
  constructor(t, e, n = null, i = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = i, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new ht();
  }
  render(t, e, n) {
    const i = t.autoClear;
    t.autoClear = !1;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), t.autoClear = i;
  }
}
const Om = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new ht(0) },
    defaultOpacity: { value: 0 }
  },
  vertexShader: (
    /* glsl */
    `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`
  ),
  fragmentShader: (
    /* glsl */
    `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`
  )
};
class ns extends Bs {
  constructor(t, e, n, i) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = i, this.resolution = t !== void 0 ? new at(t.x, t.y) : new at(256, 256), this.clearColor = new ht(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new Mn(r, a, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const d = new Mn(r, a, { type: 1016 });
      d.texture.name = "UnrealBloomPass.h" + u, d.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(d);
      const p = new Mn(r, a, { type: 1016 });
      p.texture.name = "UnrealBloomPass.v" + u, p.texture.generateMipmaps = !1, this.renderTargetsVertical.push(p), r = Math.round(r / 2), a = Math.round(a / 2);
    }
    const o = Om;
    this.highPassUniforms = Br.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Ee({
      uniforms: this.highPassUniforms,
      vertexShader: o.vertexShader,
      fragmentShader: o.fragmentShader
    }), this.separableBlurMaterials = [];
    const l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    for (let u = 0; u < this.nMips; u++)
      this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new at(1 / r, 1 / a), r = Math.round(r / 2), a = Math.round(a / 2);
    this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    const c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
    const h = Fc;
    this.copyUniforms = Br.clone(h.uniforms), this.blendMaterial = new Ee({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new ht(), this.oldClearAlpha = 1, this.basic = new te(), this.fsQuad = new Ic(null);
  }
  dispose() {
    for (let t = 0; t < this.renderTargetsHorizontal.length; t++)
      this.renderTargetsHorizontal[t].dispose();
    for (let t = 0; t < this.renderTargetsVertical.length; t++)
      this.renderTargetsVertical[t].dispose();
    this.renderTargetBright.dispose();
    for (let t = 0; t < this.separableBlurMaterials.length; t++)
      this.separableBlurMaterials[t].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this.basic.dispose(), this.fsQuad.dispose();
  }
  setSize(t, e) {
    let n = Math.round(t / 2), i = Math.round(e / 2);
    this.renderTargetBright.setSize(n, i);
    for (let r = 0; r < this.nMips; r++)
      this.renderTargetsHorizontal[r].setSize(n, i), this.renderTargetsVertical[r].setSize(n, i), this.separableBlurMaterials[r].uniforms.invSize.value = new at(1 / n, 1 / i), n = Math.round(n / 2), i = Math.round(i / 2);
  }
  render(t, e, n, i, r) {
    t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
    const a = t.autoClear;
    t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
    let o = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++)
      this.fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture, this.separableBlurMaterials[l].uniforms.direction.value = ns.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = ns.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), t.clear(), this.fsQuad.render(t), o = this.renderTargetsVertical[l];
    this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = a;
  }
  getSeperableBlurMaterial(t) {
    const e = [];
    for (let n = 0; n < t; n++)
      e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new Ee({
      defines: {
        KERNEL_RADIUS: t
      },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new at(0.5, 0.5) },
        // inverse texture size
        direction: { value: new at(0.5, 0.5) },
        gaussianCoefficients: { value: e }
        // precomputed Gaussian coefficients
      },
      vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
      fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`
    });
  }
  getCompositeMaterial(t) {
    return new Ee({
      defines: {
        NUM_MIPS: t
      },
      uniforms: {
        blurTexture1: { value: null },
        blurTexture2: { value: null },
        blurTexture3: { value: null },
        blurTexture4: { value: null },
        blurTexture5: { value: null },
        bloomStrength: { value: 1 },
        bloomFactors: { value: null },
        bloomTintColors: { value: null },
        bloomRadius: { value: 0 }
      },
      vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,
      fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`
    });
  }
}
ns.BlurDirectionX = new at(1, 0);
ns.BlurDirectionY = new at(0, 1);
class zm {
  ctx = null;
  masterGain = null;
  waterfallGain = null;
  waterfallPanner = null;
  ambientNodes = [];
  oscillators = [];
  sources = [];
  muted = !1;
  initialized = !1;
  whisperTimer = null;
  stepAccum = 0;
  constructor(t = !1) {
    this.muted = t;
  }
  init() {
    if (this.initialized) {
      this.ctx?.state === "suspended" && this.ctx.resume().catch(() => {
      });
      return;
    }
    try {
      const t = window.AudioContext || window.webkitAudioContext;
      if (!t) return;
      const e = new t();
      this.ctx = e;
      const n = e.createGain();
      n.gain.value = this.muted ? 0 : 0.72, n.connect(e.destination), this.masterGain = n, this.buildDreamPad(e, n), this.buildWindLayer(e, n), this.buildWaterfallSpatial(e, n), this.scheduleWhispers(), this.initialized = !0, e.state === "suspended" && e.resume().catch(() => {
      });
    } catch {
    }
  }
  setMuted(t) {
    if (this.muted = t, this.ctx && this.masterGain) {
      const e = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(e), this.masterGain.gain.setTargetAtTime(t ? 0 : 0.72, e, 0.14);
    }
  }
  fadeToSilence(t = 2.4) {
    if (!(!this.ctx || !this.masterGain))
      try {
        const e = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(e), this.masterGain.gain.setTargetAtTime(1e-4, e, Math.max(0.2, t * 0.35));
      } catch {
      }
  }
  isMuted() {
    return this.muted;
  }
  createPinkNoiseBuffer(t, e = 4) {
    const n = t.sampleRate * e, i = t.createBuffer(1, n, t.sampleRate), r = i.getChannelData(0);
    let a = 0, o = 0, l = 0, c = 0, h = 0, u = 0, d = 0;
    for (let p = 0; p < n; p++) {
      const v = Math.random() * 2 - 1;
      a = 0.99886 * a + v * 0.0555179, o = 0.99332 * o + v * 0.0750759, l = 0.969 * l + v * 0.153852, c = 0.8665 * c + v * 0.3104856, h = 0.55 * h + v * 0.5329522, u = -0.7616 * u - v * 0.016898, r[p] = (a + o + l + c + h + u + d + v * 0.5362) * 0.04, d = v * 0.115926;
    }
    return i;
  }
  buildDreamPad(t, e) {
    const n = [110, 164.81, 220, 277.18, 329.63, 415.3], i = t.createBiquadFilter();
    i.type = "lowpass", i.frequency.value = 540, i.Q.value = 1.4;
    const r = t.createOscillator();
    r.type = "sine", r.frequency.value = 0.07;
    const a = t.createGain();
    a.gain.value = 260, r.connect(a).connect(i.frequency), r.start(), this.oscillators.push(r);
    const o = t.createGain();
    o.gain.value = 0.14, i.connect(o).connect(e), n.forEach((l, c) => {
      const h = t.createOscillator();
      h.type = c % 2 === 0 ? "sine" : "triangle", h.frequency.value = l, h.detune.value = (c - 2.5) * 4.5;
      const u = t.createGain();
      u.gain.value = c < 2 ? 0.24 : 0.095, h.connect(u).connect(i), h.start(), this.oscillators.push(h), this.ambientNodes.push(u);
    }), this.ambientNodes.push(i, o, a);
  }
  buildWindLayer(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 5), n.loop = !0;
    const i = t.createBiquadFilter();
    i.type = "bandpass", i.frequency.value = 340, i.Q.value = 1.8;
    const r = t.createOscillator();
    r.frequency.value = 0.11;
    const a = t.createGain();
    a.gain.value = 170, r.connect(a).connect(i.frequency), r.start(), this.oscillators.push(r);
    const o = t.createGain();
    o.gain.value = 0.2, n.connect(i).connect(o).connect(e), n.start(), this.sources.push(n), this.ambientNodes.push(i, o, a);
  }
  buildWaterfallSpatial(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 4), n.loop = !0;
    const i = t.createBiquadFilter();
    i.type = "lowpass", i.frequency.value = 1250;
    const r = t.createGain();
    r.gain.value = 0.42;
    try {
      const a = t.createPanner();
      a.panningModel = "HRTF", a.distanceModel = "inverse", a.refDistance = 9, a.maxDistance = 68, a.rolloffFactor = 1.25, a.positionX.value = -24, a.positionY.value = 1.5, a.positionZ.value = -50, n.connect(i).connect(r).connect(a).connect(e), this.waterfallPanner = a;
    } catch {
      n.connect(i).connect(r).connect(e);
    }
    n.start(), this.sources.push(n), this.waterfallGain = r, this.ambientNodes.push(i, r);
  }
  scheduleWhispers() {
    const t = () => {
      this.whisperTimer = window.setTimeout(() => {
        if (!this.ctx || !this.masterGain || this.muted) {
          t();
          return;
        }
        try {
          const e = this.ctx, n = e.currentTime, i = e.createBufferSource();
          i.buffer = this.createPinkNoiseBuffer(e, 1.8);
          const r = e.createBiquadFilter();
          r.type = "bandpass", r.frequency.setValueAtTime(520 + Math.random() * 480, n), r.frequency.exponentialRampToValueAtTime(1180 + Math.random() * 620, n + 0.9), r.Q.value = 6.5;
          const a = e.createGain();
          a.gain.setValueAtTime(1e-4, n), a.gain.linearRampToValueAtTime(0.06, n + 0.5), a.gain.exponentialRampToValueAtTime(1e-4, n + 1.65);
          const o = e.createStereoPanner?.();
          o ? (o.pan.value = Math.random() * 1.6 - 0.8, i.connect(r).connect(a).connect(o).connect(this.masterGain)) : i.connect(r).connect(a).connect(this.masterGain), i.start(n), i.stop(n + 1.75);
        } catch {
        }
        t();
      }, 9e3 + Math.random() * 12e3);
    };
    t();
  }
  updateListener(t, e, n, i, r) {
    if (!this.ctx || !this.initialized) return;
    const a = this.ctx.listener;
    try {
      if (a.positionX && (a.positionX.value = t, a.positionY.value = e, a.positionZ.value = n, a.forwardX.value = i, a.forwardY.value = 0, a.forwardZ.value = r, a.upX.value = 0, a.upY.value = 1, a.upZ.value = 0), this.waterfallPanner && this.waterfallGain) {
        const o = Math.hypot(t + 24, n + 50), l = Math.max(0.06, Math.min(0.65, 1 - o / 64));
        this.waterfallGain.gain.setTargetAtTime(l, this.ctx.currentTime, 0.2);
      }
    } catch {
    }
  }
  tickFootsteps(t, e, n) {
    if (!n || e < 0.7 || !this.ctx || !this.masterGain || this.muted) {
      this.stepAccum = 0;
      return;
    }
    const i = e > 8 ? 0.34 : 0.48;
    this.stepAccum += t, this.stepAccum >= i && (this.stepAccum = 0, this.playFootstep());
  }
  playFootstep() {
    if (!(!this.ctx || !this.masterGain || this.muted))
      try {
        const t = this.ctx, e = t.currentTime, n = t.createOscillator();
        n.type = "sine", n.frequency.setValueAtTime(105 + Math.random() * 28, e), n.frequency.exponentialRampToValueAtTime(42, e + 0.08);
        const i = t.createGain();
        i.gain.setValueAtTime(0.045, e), i.gain.exponentialRampToValueAtTime(1e-4, e + 0.09), n.connect(i).connect(this.masterGain), n.start(e), n.stop(e + 0.1);
      } catch {
      }
  }
  playPortalWhoosh(t = !1) {
    if (this.init(), !(!this.ctx || !this.masterGain || this.muted))
      try {
        const e = this.ctx, n = e.currentTime, i = t ? 1.8 : 3.2, r = e.createOscillator();
        r.type = "sine", t ? (r.frequency.setValueAtTime(48, n), r.frequency.exponentialRampToValueAtTime(220, n + i)) : (r.frequency.setValueAtTime(150, n), r.frequency.exponentialRampToValueAtTime(36, n + i * 0.78), r.frequency.exponentialRampToValueAtTime(88, n + i));
        const a = e.createGain();
        a.gain.setValueAtTime(1e-3, n), a.gain.linearRampToValueAtTime(0.32, n + i * 0.3), a.gain.exponentialRampToValueAtTime(1e-4, n + i), r.connect(a).connect(this.masterGain), r.start(n), r.stop(n + i + 0.05);
        const o = e.createBufferSource();
        o.buffer = this.createPinkNoiseBuffer(e, i);
        const l = e.createBiquadFilter();
        l.type = "bandpass", l.Q.value = 3, l.frequency.setValueAtTime(t ? 1800 : 180, n), l.frequency.exponentialRampToValueAtTime(t ? 240 : 2100, n + i * 0.85);
        const c = e.createGain();
        c.gain.setValueAtTime(1e-3, n), c.gain.linearRampToValueAtTime(0.38, n + i * 0.45), c.gain.exponentialRampToValueAtTime(1e-4, n + i), o.connect(l).connect(c).connect(this.masterGain), o.start(n), o.stop(n + i + 0.05);
      } catch {
      }
  }
  playChime(t = [523.25, 659.25, 783.99, 1046.5]) {
    if (!(!this.ctx || !this.masterGain || this.muted))
      try {
        const e = this.ctx, n = e.currentTime;
        t.forEach((i, r) => {
          const a = n + r * 0.085, o = e.createOscillator();
          o.type = "triangle", o.frequency.setValueAtTime(i, a);
          const l = e.createGain();
          l.gain.setValueAtTime(1e-4, a), l.gain.linearRampToValueAtTime(0.09, a + 0.02), l.gain.exponentialRampToValueAtTime(1e-4, a + 0.9), o.connect(l).connect(this.masterGain), o.start(a), o.stop(a + 0.95);
        });
      } catch {
      }
  }
  playFragmentUnlock() {
    this.playChime([392, 493.88, 587.33, 783.99, 987.77, 1174.66]);
  }
  playWishRise() {
    this.playChime([329.63, 440, 554.37, 659.25, 880]);
  }
  dispose() {
    this.whisperTimer !== null && (window.clearTimeout(this.whisperTimer), this.whisperTimer = null), this.oscillators.forEach((t) => {
      try {
        t.stop(), t.disconnect();
      } catch {
      }
    }), this.sources.forEach((t) => {
      try {
        t.stop(), t.disconnect();
      } catch {
      }
    }), this.ambientNodes.forEach((t) => {
      try {
        t.disconnect();
      } catch {
      }
    }), this.oscillators = [], this.sources = [], this.ambientNodes = [], this.ctx && (this.ctx.close().catch(() => {
    }), this.ctx = null), this.masterGain = null, this.initialized = !1;
  }
}
const Nr = 1.72, km = 0.48, Zi = { x: 0, y: 0.4, z: 16.5 };
class Gm {
  islands = [];
  slabs = [];
  colliders = [];
  getIslandSurfaceY(t, e, n) {
    const i = e - t.x, r = n - t.z, a = Math.hypot(i, r);
    if (a > t.radius + 0.35) return null;
    const o = Math.min(1, a / t.radius), l = Math.cos(o * Math.PI * 0.5) * 0.35, c = t.heightOffset ? t.heightOffset(i, r, o) : 0;
    return t.y + l + c;
  }
  getSlabSurfaceY(t, e, n) {
    if (!t.active) return null;
    const i = e - t.cx, r = n - t.cz, a = Math.cos(-t.yaw), o = Math.sin(-t.yaw), l = i * a - r * o, c = i * o + r * a;
    if (Math.abs(l) > t.halfW + 0.32 || Math.abs(c) > t.halfL + 0.32) return null;
    const h = Math.max(0, Math.min(1, (t.halfL - c) / (t.halfL * 2)));
    return t.yStart + (t.yEnd - t.yStart) * h;
  }
  getGroundHeightAt(t, e, n) {
    let i = null;
    const r = 1.65;
    for (const a of this.islands) {
      const o = this.getIslandSurfaceY(a, t, e);
      o !== null && o <= n + r && (i === null || o > i) && (i = o);
    }
    for (const a of this.slabs) {
      const o = this.getSlabSurfaceY(a, t, e);
      o !== null && o <= n + r && (i === null || o > i) && (i = o);
    }
    return i;
  }
  step(t, e, n, i) {
    const r = Math.min(n, 0.05), l = e.sprint ? 10.6 : 6.2, c = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -c, d = -h, p = h, v = -c;
    let g = u * e.forward + p * e.right, m = d * e.forward + v * e.right;
    const f = Math.hypot(g, m);
    f > 1 && (g /= f, m /= f);
    const w = t.grounded ? 13.5 : 5.2, S = t.grounded ? 10.2 : 1.6;
    f > 0.01 ? (t.vx += (g * l - t.vx) * Math.min(1, w * r), t.vz += (m * l - t.vz) * Math.min(1, w * r)) : (t.vx -= t.vx * Math.min(1, S * r), t.vz -= t.vz * Math.min(1, S * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const M = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - M * r);
    let I = t.x + t.vx * r, C = t.z + t.vz * r, R = t.y + t.vy * r;
    for (const T of this.colliders) {
      if (R + Nr < T.minY || R > T.maxY) continue;
      const y = I - T.x, L = C - T.z, V = Math.hypot(y, L), k = T.radius + km;
      if (V < k)
        if (V > 1e-4) {
          const q = y / V, et = L / V;
          I = T.x + q * k, C = T.z + et * k;
        } else
          I = T.x + k;
    }
    const P = this.getGroundHeightAt(I, C, t.y);
    P !== null && R <= P + 0.08 && t.vy <= 0.1 ? (R = P, t.vy = 0, t.grounded = !0) : P !== null && t.grounded && R - P < 0.65 && t.vy <= 0 ? (R = P, t.vy = 0) : t.grounded = !1, t.x = I, t.y = R, t.z = C, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, i());
  }
}
function Wr(s, t, e, n) {
  const i = document.createElement("canvas");
  i.width = t, i.height = e;
  const r = i.getContext("2d"), a = r.createImageData(t, e), o = a.data, l = (h, u) => s[(u + e) % e * t + (h + t) % t];
  for (let h = 0; h < e; h++)
    for (let u = 0; u < t; u++) {
      const d = (l(u + 1, h) - l(u - 1, h)) * n, p = (l(u, h + 1) - l(u, h - 1)) * n, v = 1 / Math.hypot(d, p, 1), g = (h * t + u) * 4;
      o[g] = Math.round((-d * v * 0.5 + 0.5) * 255), o[g + 1] = Math.round((-p * v * 0.5 + 0.5) * 255), o[g + 2] = Math.round((v * 0.5 + 0.5) * 255), o[g + 3] = 255;
    }
  r.putImageData(a, 0, 0);
  const c = new Je(i);
  return c.wrapS = c.wrapT = 1e3, c.needsUpdate = !0, c;
}
function Vm() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const p = d / 256 * Math.PI * 2, v = u / 256 * Math.PI * 2, g = Math.sin(v * 18 + Math.sin(p * 2) * 0.65) * 0.36 + Math.sin(v * 37 - Math.cos(p * 3 + v) * 0.45) * 0.22 + Math.cos(v * 9 + p) * 0.14 + (Math.random() - 0.5) * 0.14, m = Math.max(0, Math.min(1, 0.5 + g * 0.52));
      o[u * 256 + d] = m;
      const f = Math.max(0, Math.sin(v * 3 + Math.cos(p * 2)) * 0.5 - 0.15), w = (u * 256 + d) * 4;
      n.data[w] = Math.round(48 + m * 44 - f * 14), n.data[w + 1] = Math.round(52 + m * 46 + f * 34), n.data[w + 2] = Math.round(46 + m * 40 + f * 18), n.data[w + 3] = 255;
      const S = Math.round(212 + (1 - m) * 38);
      a.data[w] = S, a.data[w + 1] = S, a.data[w + 2] = S, a.data[w + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new Je(t);
  l.colorSpace = Re, l.wrapS = l.wrapT = 1e3, l.repeat.set(3, 2);
  const c = new Je(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(3, 2);
  const h = Wr(o, 256, 256, 3.2);
  return h.repeat.set(3, 2), { map: l, normalMap: h, roughnessMap: c };
}
function Hm() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const p = Math.floor(u / 64), v = (d + p % 2 * 64) % 128, g = u % 64, m = v < 3 || g < 3 ? 0.15 : 0, f = Math.sin(d * 0.11 + Math.cos(u * 0.09) * 1.4) * 0.16 + Math.cos(u * 0.17 - d * 0.07) * 0.12 + (Math.random() - 0.5) * 0.1, w = Math.max(0, Math.min(1, 0.56 + f - m));
      o[u * 256 + d] = w;
      const S = (u * 256 + d) * 4;
      n.data[S] = Math.round(52 + w * 42), n.data[S + 1] = Math.round(62 + w * 48), n.data[S + 2] = Math.round(72 + w * 54), n.data[S + 3] = 255;
      const M = Math.round(215 + (1 - w) * 38);
      a.data[S] = a.data[S + 1] = a.data[S + 2] = M, a.data[S + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new Je(t);
  l.colorSpace = Re, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2);
  const c = new Je(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = Wr(o, 256, 256, 1.4);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function Wm() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const p = d / 256 * Math.PI * 2, v = u / 256 * Math.PI * 2, g = Math.sin(p * 3 + Math.cos(v * 4)) * 0.24 + Math.cos(v * 5 - Math.sin(p * 3)) * 0.22 + Math.sin(p * 11 + v * 9) * 0.1 + (Math.random() - 0.5) * 0.12, m = Math.max(0, Math.min(1, 0.52 + g * 0.45));
      o[u * 256 + d] = m;
      const f = (u * 256 + d) * 4;
      n.data[f] = Math.round(42 + m * 40), n.data[f + 1] = Math.round(52 + m * 46), n.data[f + 2] = Math.round(62 + m * 50), n.data[f + 3] = 255;
      const w = Math.round(220 + (1 - m) * 32);
      a.data[f] = w, a.data[f + 1] = w, a.data[f + 2] = w, a.data[f + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new Je(t);
  l.colorSpace = Re, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2);
  const c = new Je(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = Wr(o, 256, 256, 2.2);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function Xm() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), i = document.createElement("canvas");
  i.width = i.height = 256;
  const r = i.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const p = d / 256 * Math.PI * 2, v = u / 256 * Math.PI * 2, g = Math.sin(p * 4 + Math.cos(v * 3)) * 0.3 + Math.cos(v * 7 - Math.sin(p * 5)) * 0.22 + (Math.random() - 0.5) * 0.24, m = Math.max(0, Math.min(1, 0.5 + g * 0.52));
      o[u * 256 + d] = m;
      const f = (u * 256 + d) * 4;
      n.data[f] = Math.round(14 + m * 26), n.data[f + 1] = Math.round(36 + m * 54), n.data[f + 2] = Math.round(30 + m * 38), n.data[f + 3] = 255;
      const w = Math.round(234 + (1 - m) * 20);
      a.data[f] = w, a.data[f + 1] = w, a.data[f + 2] = w, a.data[f + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new Je(t);
  l.colorSpace = Re, l.wrapS = l.wrapT = 1e3, l.repeat.set(6, 6);
  const c = new Je(i);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(6, 6);
  const h = Wr(o, 256, 256, 1.4);
  return h.repeat.set(6, 6), { map: l, normalMap: h, roughnessMap: c };
}
function qm() {
  const s = document.createElement("canvas");
  s.width = s.height = 256;
  const t = s.getContext("2d");
  t.clearRect(0, 0, 256, 256);
  const e = 42;
  for (let i = 0; i < e; i++) {
    const r = i / e * Math.PI * 2 + (Math.random() - 0.5) * 0.35, a = 16 + Math.random() * 76, o = 128 + Math.cos(r) * a, l = 128 + Math.sin(r) * a, c = 24 + Math.random() * 20, h = 12 + Math.random() * 11;
    t.save(), t.translate(o, l), t.rotate(r + (Math.random() - 0.5) * 0.4);
    const u = i % 4 === 0 ? "#3E8F78" : i % 3 === 0 ? "#246652" : "#134234";
    t.fillStyle = u, t.globalAlpha = 0.85 + Math.random() * 0.15, t.beginPath(), t.ellipse(0, 0, c, h, 0, 0, Math.PI * 2), t.fill(), t.restore();
  }
  t.globalAlpha = 1;
  const n = new Je(s);
  return n.colorSpace = Re, n.needsUpdate = !0, n;
}
function Ym() {
  const s = document.createElement("canvas");
  s.width = 128, s.height = 128;
  const t = s.getContext("2d");
  t.clearRect(0, 0, 128, 128);
  const e = t.createLinearGradient(0, 64, 128, 24);
  e.addColorStop(0, "rgba(255, 230, 163, 0.96)"), e.addColorStop(0.5, "rgba(120, 220, 232, 0.88)"), e.addColorStop(1, "rgba(61, 224, 168, 0.65)"), t.fillStyle = e, t.beginPath(), t.moveTo(10, 66), t.bezierCurveTo(22, 16, 108, 6, 118, 42), t.bezierCurveTo(124, 62, 74, 70, 56, 72), t.bezierCurveTo(96, 86, 84, 122, 42, 108), t.bezierCurveTo(18, 98, 12, 82, 10, 66), t.fill(), t.strokeStyle = "rgba(228, 245, 255, 0.6)", t.lineWidth = 1.6, t.beginPath(), t.moveTo(12, 66), t.quadraticCurveTo(64, 34, 108, 40), t.moveTo(14, 68), t.quadraticCurveTo(56, 56, 94, 58), t.moveTo(16, 70), t.quadraticCurveTo(46, 88, 66, 102), t.stroke();
  const n = new Je(s);
  return n.colorSpace = Re, n.needsUpdate = !0, n;
}
function $m(s) {
  const t = document.createElement("canvas");
  t.width = 640, t.height = 400;
  const e = t.getContext("2d");
  e.fillStyle = "#070E18", e.fillRect(0, 0, 640, 400), e.fillStyle = "#0D1726", e.fillRect(0, 0, 640, 38);
  const n = ["DreamWorld.ts", "irisShader.glsl", "PortalRig.tsx"];
  e.fillStyle = "#3DE0A8", e.font = '600 15px "JetBrains Mono", monospace', e.fillText(`●  ${n[s % 3]}`, 20, 24);
  const i = [
    [
      ["const ", "#8885C9", "world = ", "#E4F5FF", "new ", "#8885C9", "DreamWorld({", "#FFE6A3"],
      ["  palette: ", "#78DCE8", "'midnight-emerald',", "#3DE0A8"],
      ["  ibl: ", "#78DCE8", "pmrem.fromScene(twilight),", "#E4F5FF"],
      ["  flowers: ", "#78DCE8", "3200, ", "#FFE6A3", "reactive: ", "#78DCE8", "true", "#3DE0A8"],
      ["});", "#FFE6A3"],
      ["", ""],
      ["world.on(", "#E4F5FF", "'fragment:all', ", "#3DE0A8", "() => {", "#FFE6A3"],
      ["  skyEye.awaken();", "#78DCE8"],
      ["  camera.pullBackToIris();", "#E4F5FF"],
      ["});", "#FFE6A3"]
    ],
    [
      ["uniform float ", "#8885C9", "uTime, uAscend;", "#E4F5FF"],
      ["uniform vec3 ", "#8885C9", "uPlayerPos;", "#E4F5FF"],
      ["varying float ", "#8885C9", "vGlow;", "#78DCE8"],
      ["", ""],
      ["void ", "#8885C9", "main() {", "#FFE6A3"],
      ["  float d = ", "#E4F5FF", "length(wp.xz - uPlayerPos.xz);", "#78DCE8"],
      ["  float bloom = ", "#E4F5FF", "smoothstep(5.5, 0.9, d);", "#3DE0A8"],
      ["  wp.y += ", "#E4F5FF", "uAscend * (18.0 + aSeed * 32.0);", "#FFE6A3"],
      ["  gl_FragColor = ", "#E4F5FF", "vec4(col * vGlow, alpha);", "#78DCE8"],
      ["}", "#FFE6A3"]
    ],
    [
      ["export function ", "#8885C9", "IrisPortal() {", "#FFE6A3"],
      ["  const ", "#8885C9", "pupil = usePupilTracking({", "#E4F5FF"],
      ["    blinkInterval: ", "#78DCE8", "[4000, 9000],", "#3DE0A8"],
      ["    reflectForest: ", "#78DCE8", "true", "#3DE0A8"],
      ["  });", "#E4F5FF"],
      ["", ""],
      ["  return ", "#8885C9", '<canvas className="iris" />', "#78DCE8"],
      ["}", "#FFE6A3"]
    ]
  ];
  e.font = '500 18px "JetBrains Mono", monospace', i[s % 3].forEach((o, l) => {
    let c = 28;
    const h = 84 + l * 30;
    e.fillStyle = "rgba(228,245,255,0.22)", e.fillText(String(l + 1).padStart(2, " "), 8, h), c = 46;
    for (let u = 0; u < o.length; u += 2) {
      const d = o[u], p = o[u + 1] || "#E4F5FF";
      e.fillStyle = p, e.fillText(d, c, h), c += e.measureText(d).width;
    }
  }), e.strokeStyle = "rgba(61, 224, 168, 0.45)", e.lineWidth = 3, e.strokeRect(2, 2, 636, 396);
  const a = new Je(t);
  return a.colorSpace = Re, a.needsUpdate = !0, a;
}
function Km() {
  const s = new Sc();
  s.background = new ht("#0E1E2C");
  const t = new X(
    new qe(20, 16, 12),
    new te({ color: "#1B3A4A", side: 1 })
  );
  s.add(t);
  const e = new X(new Fe(18, 18), new te({ color: "#8ED1EC", side: 2 }));
  e.position.set(0, 11, -8), e.rotation.x = Math.PI * 0.4, s.add(e);
  const n = new X(new Fe(24, 24), new te({ color: "#1B5E4B", side: 2 }));
  n.position.set(0, -10, 0), n.rotation.x = -Math.PI * 0.5, s.add(n);
  const i = new X(new qe(3.2, 8, 8), new te({ color: "#FFE6A3" }));
  return i.position.set(10, 4, 8), s.add(i), s;
}
function Zm(s) {
  return new Ee({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uDeepSpace: { value: new ht("#040912") },
      uMidnight: { value: new ht("#0E2038") },
      uEmerald: { value: new ht("#1B5644") },
      uMoonlight: { value: new ht("#E4F5FF") },
      uCyan: { value: new ht("#78DCE8") },
      uJade: { value: new ht("#3DE0A8") },
      uGold: { value: new ht("#FFE6A3") },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime;
      uniform vec3 uMoonDir;
      uniform vec3 uDeepSpace;
      uniform vec3 uMidnight;
      uniform vec3 uEmerald;
      uniform vec3 uMoonlight;
      uniform vec3 uCyan;
      uniform vec3 uJade;
      uniform vec3 uGold;
      uniform float uFragmentRatio;
      uniform float uDesaturate;
      varying vec3 vWorldDir;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5; mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = r * p * 2.02; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        vec3 col = mix(uDeepSpace, uMidnight, smoothstep(0.06, 0.52, h));
        col = mix(col, uDeepSpace * 0.8, smoothstep(0.66, 1.0, h));

        // Layered emerald-teal twilight horizon haze bridging the Hero green eye!
        float horizon = exp(-pow((dir.y - 0.04) * 5.2, 2.0));
        col += mix(uEmerald, uMidnight * 1.4, 0.35) * horizon * 0.65;

        // Soft drifting nebula veil (jade + cyan + moonlight)
        vec2 uvSky = dir.xz / (abs(dir.y) + 0.42);
        float n1 = fbm(uvSky * 1.4 + vec2(uTime * 0.008, -uTime * 0.005));
        float n2 = fbm(uvSky * 2.5 - vec2(uTime * 0.006, uTime * 0.01));
        float veil = smoothstep(0.42, 0.88, n1) * smoothstep(0.03, 0.44, dir.y) * smoothstep(0.92, 0.3, dir.y);
        col += mix(uJade * 0.55, uCyan * 0.72, n2) * veil * (0.2 + uFragmentRatio * 0.14);

        // Moonlight & warm gold corona
        float md = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonlight * pow(md, 14.0) * (0.26 + uFragmentRatio * 0.16);
        col += uCyan * pow(md, 4.8) * 0.12;
        col += uGold * pow(md, 20.0) * (0.06 + uFragmentRatio * 0.12);

        // Subtle film dither to kill dark gradient banding
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.012;

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum * 0.85), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  });
}
function jm() {
  return new Ee({
    transparent: !0,
    depthWrite: !1,
    fog: !1,
    uniforms: {
      uLightDir: { value: new b(0.66, 0.34, 0.66).normalize() },
      uLitColor: { value: new ht("#E4F5FF") },
      uAtmoColor: { value: new ht("#78DCE8") },
      uGoldTint: { value: new ht("#FFE6A3") },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec3 vNormal; varying vec3 vViewPos; varying vec2 vUv;
      void main() {
        vUv = uv; vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform vec3 uLightDir, uLitColor, uAtmoColor, uGoldTint;
      uniform float uFragmentRatio, uDesaturate;
      varying vec3 vNormal, vViewPos; varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal); vec3 v = normalize(vViewPos); vec3 l = normalize(uLightDir);
        float crescent = smoothstep(-0.1, 0.56, dot(n, l));
        float bands = sin(vUv.y * 38.0 + sin(vUv.x * 8.0) * 1.4) * 0.08 + 0.92;
        float rim = pow(1.0 - max(dot(n, v), 0.0), 3.2);
        vec3 lit = mix(uLitColor, uGoldTint, uFragmentRatio * 0.4) * bands;
        vec3 col = mix(vec3(0.03, 0.06, 0.12), lit, crescent) + uAtmoColor * rim * (0.42 + crescent * 0.45);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(crescent * 0.94 + rim * 0.65 + 0.12, 0.0, 0.96));
      }
    `
    )
  });
}
function Jm() {
  return new Ee({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new ht("#B5EFE8") },
      uOpacity: { value: 0.065 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uOpacity; uniform vec3 uColor; varying vec2 vUv;
      void main() {
        float sideFade = pow(sin(vUv.x * 3.14159), 1.8);
        float vertFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
        float shimmer = 0.78 + 0.22 * sin(uTime * 0.6 + vUv.x * 6.0);
        gl_FragColor = vec4(uColor, sideFade * vertFade * shimmer * uOpacity);
      }
    `
    )
  });
}
function Qm() {
  return new Ee({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uDesaturate; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        // Organic FBM iris fibers (zero uniform toothpaste-wheel spokes, zero hard backing disc!)
        float n1 = noise(vec2(a * 6.5, r * 4.2 - uTime * 0.25));
        float n2 = noise(vec2(a * 14.0 + 3.1, r * 9.0 + uTime * 0.18));
        float fibers = 0.45 + 0.55 * (n1 * 0.65 + n2 * 0.35);
        float irisBand = smoothstep(0.18, 0.38, r) * smoothstep(0.95, 0.42, r);
        float innerRim = exp(-pow((r - 0.32) * 8.0, 2.0)) * 0.65;
        vec3 col = mix(vec3(0.08, 0.42, 0.34), vec3(0.24, 0.88, 0.66), fibers);
        col = mix(col, vec3(0.47, 0.86, 0.91), smoothstep(0.55, 0.88, n1) * 0.6);
        col += vec3(1.0, 0.9, 0.64) * innerRim;
        col *= irisBand * 1.15 + innerRim * 0.6;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        float alpha = clamp((irisBand * fibers + innerRim * 0.5) * smoothstep(1.0, 0.62, r), 0.0, 0.88);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function tg() {
  return new Ee({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new ht("#78DCE8") },
      uMoon: { value: new ht("#E4F5FF") }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime; uniform vec3 uCyan, uMoon; varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ring = 0.5 + 0.5 * sin(r * 22.0 - uTime * 3.2);
        float edge = smoothstep(1.0, 0.28, r);
        vec3 col = mix(vec3(0.05, 0.16, 0.22), uCyan, ring * 0.45 * edge);
        col = mix(col, uMoon, smoothstep(0.45, 0.0, r) * 0.42);
        gl_FragColor = vec4(col, edge * 0.82);
      }
    `
    )
  });
}
function eg(s) {
  const t = [
    new re(0, 0, -100, 0),
    new re(0, 0, -100, 0),
    new re(0, 0, -100, 0),
    new re(0, 0, -100, 0)
  ];
  return new Ee({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uDeep: { value: new ht("#040A14") },
      uShallow: { value: new ht("#0D2733") },
      uCyan: { value: new ht("#78DCE8") },
      uMoon: { value: new ht("#E4F5FF") },
      uGold: { value: new ht("#FFE6A3") },
      uRipples: { value: t },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime; varying vec3 vWorldPos; varying float vWave;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.055 + uTime * 0.65) * cos(p.z * 0.048 + uTime * 0.52) * 0.24;
        float w2 = sin((p.x + p.z) * 0.095 - uTime * 0.85) * 0.14;
        p.y += w1 + w2; vWave = w1 + w2;
        vec4 wp = modelMatrix * vec4(p, 1.0); vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uDesaturate;
      uniform vec3 uMoonDir, uDeep, uShallow, uCyan, uMoon, uGold;
      uniform vec4 uRipples[4];
      varying vec3 vWorldPos; varying float vWave;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 uv = vWorldPos.xz * 0.068;
        float n1 = noise(uv + vec2(uTime * 0.055, uTime * 0.035));
        float n2 = noise(uv * 2.3 - vec2(uTime * 0.075, -uTime * 0.045));
        float caustic = smoothstep(0.68, 0.96, n1 * 0.55 + n2 * 0.45);
        float rippleSum = 0.0;
        for (int i = 0; i < 4; i++) {
          float age = uTime - uRipples[i].z;
          if (age > 0.0 && age < 4.5 && uRipples[i].w > 0.01) {
            float d = length(vWorldPos.xz - uRipples[i].xy);
            rippleSum += sin((d - age * 8.5) * 2.4) * exp(-pow(d - age * 8.5, 2.0) * 0.045) * (1.0 - age / 4.5) * uRipples[i].w;
          }
        }
        vec3 normal = normalize(vec3((n1 - 0.5) * 0.2 + vWave * 0.12 + rippleSum * 0.35, 1.0, (n2 - 0.5) * 0.2 + rippleSum * 0.35));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);
        vec3 reflDir = reflect(-viewDir, normal);
        vec3 col = mix(uDeep, uShallow, 0.4 + fresnel * 0.5);
        col = mix(col, uCyan * 0.5, fresnel * 0.36);
        col += uCyan * (caustic * 0.16 + abs(rippleSum) * 0.45);
        col += uMoon * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 9.0) * 0.2;
        col += mix(uMoon, uGold, 0.28) * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 54.0) * 1.15;
        float fog = smoothstep(85.0, 290.0, length(vWorldPos.xz - cameraPosition.xz));
        col = mix(col, vec3(0.05, 0.11, 0.17), fog);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 0.94);
      }
    `
    ),
    transparent: !0
  });
}
function ng() {
  return new Ee({
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new b(0, 0, 0) },
      uBaseColor: { value: new ht("#0B1E18") },
      uMidColor: { value: new ht("#1B5241") },
      uTipColor: { value: new ht("#479480") },
      uMoonTip: { value: new ht("#9CDCC8") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime; uniform vec3 uPlayerPos;
      varying float vH, vSeed, vProx;
      attribute float aSeed;
      void main() {
        vH = uv.y; vSeed = aSeed;
        vec3 pos = position;
        vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float bend = pow(uv.y, 1.55);
        pos.x += (sin(uTime * 1.45 + instWorld.x * 0.36 + instWorld.z * 0.32 + aSeed * 6.28) * 0.17 + cos(uTime * 0.62 + instWorld.z * 0.18) * 0.08) * bend;
        pos.z += cos(uTime * 1.2 + instWorld.x * 0.34) * 0.1 * bend;
        // Organic outward natural curve on blade tip
        pos.x += (aSeed - 0.5) * 0.14 * uv.y * uv.y;
        vec2 toPlayer = instWorld.xz - uPlayerPos.xz;
        float pd = length(toPlayer);
        vProx = smoothstep(4.2, 0.6, pd) * step(abs(instWorld.y - uPlayerPos.y), 2.5);
        if (pd < 2.25 && abs(instWorld.y - uPlayerPos.y) < 2.2) {
          float push = (1.0 - pd / 2.25) * bend * 0.72;
          vec2 dir = normalize(toPlayer + vec2(0.0001));
          pos.x += dir.x * push; pos.z += dir.y * push; pos.y -= push * 0.25;
        }
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform vec3 uBaseColor, uMidColor, uTipColor, uMoonTip; uniform float uDesaturate;
      varying float vH, vSeed, vProx;
      void main() {
        vec3 tip = mix(uTipColor, uMoonTip, step(0.62, vSeed) * 0.65);
        vec3 col = mix(uBaseColor, uMidColor, smoothstep(0.0, 0.55, vH));
        col = mix(col, tip, smoothstep(0.55, 1.0, vH));
        col += tip * pow(vH, 3.0) * (0.1 + vProx * 0.24);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  });
}
function ig() {
  return new Ee({
    transparent: !0,
    depthWrite: !1,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new b(0, 0, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uMaxPx: { value: window.innerWidth <= 640 ? 11 : 15 },
      uDesaturate: { value: 0 },
      uCollapse: { value: 0 },
      uAscend: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime, uPixelRatio, uMaxPx, uCollapse, uAscend;
      uniform vec3 uPlayerPos;
      attribute vec3 aColor; attribute float aSeed, aSize;
      varying vec3 vColor; varying float vGlow;
      void main() {
        vColor = aColor;
        vec3 wp = position;
        float d = length(wp.xz - uPlayerPos.xz);
        float stepGlow = smoothstep(5.2, 0.9, d) * step(abs(wp.y - uPlayerPos.y), 2.8);
        float twinkle = 0.58 + 0.42 * sin(uTime * 1.9 + aSeed * 23.0);
        vGlow = 0.42 + twinkle * 0.44 + stepGlow * 1.05 + uAscend * 0.85;
        wp.y += sin(uTime * 1.2 + aSeed * 15.0) * 0.025 + uAscend * uAscend * (14.0 + aSeed * 38.0);
        wp = mix(wp, vec3(0.0, 12.0, -45.0), uCollapse * uCollapse);
        vec4 mv = modelViewMatrix * vec4(wp, 1.0);
        float dist = max(1.6, -mv.z);
        gl_PointSize = clamp((aSize * (1.0 + stepGlow * 0.4) * 115.0 * uPixelRatio) / dist, 1.8, uMaxPx);
        gl_Position = projectionMatrix * mv;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uDesaturate; varying vec3 vColor; varying float vGlow;
      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float core = exp(-r * r * 42.0);
        float halo = exp(-r * r * 10.5) * 0.42;
        vec3 col = mix(vColor, vec3(1.0), core * 0.5) * vGlow;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(core + halo, 0.0, 1.0) * 0.88);
      }
    `
    )
  });
}
function sg() {
  return new Ee({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new ht("#78DCE8") },
      uMoon: { value: new ht("#E4F5FF") },
      uDeep: { value: new ht("#0E2534") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uDesaturate; uniform vec3 uCyan, uMoon, uDeep; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 s1 = vec2(vUv.x * 8.0, vUv.y * 2.5 + uTime * 1.25);
        vec2 s2 = vec2(vUv.x * 15.0 + 2.1, vUv.y * 4.2 + uTime * 2.0);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.84, 1.0, vUv.y);
        float foamBot = smoothstep(0.28, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
        vec3 col = mix(uDeep, uCyan * 0.85, smoothstep(0.2, 0.84, streak));
        col = mix(col, uMoon * 0.9, clamp(foamTop * 0.7 + foamBot * 0.52 + pow(streak, 2.8) * 0.24, 0.0, 0.86));
        float alpha = (0.34 + streak * 0.32 + foamTop * 0.22) * edgeFade * (1.0 - foamBot * 0.62);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function Ir(s = "#E4F5FF", t = "rgba(120,220,232,0)") {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const n = e.getContext("2d"), i = n.createRadialGradient(64, 64, 2, 64, 64, 64);
  i.addColorStop(0, s), i.addColorStop(0.26, s + "AA"), i.addColorStop(0.58, t), i.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = i, n.fillRect(0, 0, 128, 128);
  const r = new Je(e);
  return r.needsUpdate = !0, r;
}
const Uc = "pixelhaus_beyond_the_iris_v1", rn = ["frag-origin", "frag-archive", "frag-waterfall", "frag-workshop", "frag-astronaut"], Is = {
  "frag-origin": {
    name: "Iris of Memory",
    clue: "Nestled among the glowing roots of the Great Ancient Tree at The Origin."
  },
  "frag-archive": {
    name: "Iris of Creation",
    clue: "Atop the high fractured pedestal behind The Archive’s glowing portals."
  },
  "frag-waterfall": {
    name: "Iris of Tides",
    clue: "Step straight through the luminous waterfall curtain to find the hidden grotto."
  },
  "frag-workshop": {
    name: "Iris of Craft",
    clue: "Orbiting the floating rock beside the Clock that runs backwards."
  },
  "frag-astronaut": {
    name: "Iris of Wonder",
    clue: "Drifting near the lone astronaut on the far eastern mist ledge."
  }
};
function rg() {
  if (typeof window > "u") return "medium";
  const s = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return s || t <= 4 || e <= 4 ? "medium" : "high";
}
function ag() {
  const s = {
    fragments: [],
    secretUnlocked: !1,
    secretSeen: !1,
    quality: rg(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(Uc);
    if (!t) return s;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((r) => rn.includes(r)))) : [], i = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : s.quality;
    return {
      fragments: n,
      secretUnlocked: !!(e.secretUnlocked || n.length >= rn.length),
      secretSeen: !!e.secretSeen,
      quality: i,
      muted: !!e.muted,
      wishesSent: typeof e.wishesSent == "number" && e.wishesSent >= 0 ? e.wishesSent : 0,
      lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch {
    return s;
  }
}
function di(s) {
  try {
    s.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(Uc, JSON.stringify(s));
  } catch {
  }
}
function Me(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const Jl = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>', Ql = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>', og = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>', lg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>', tc = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
function ec(s) {
  const n = 2 * Math.PI * 8.5, i = n / 5, r = 2.6;
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: 5 }, (o, l) => {
    const c = l < s, h = -l * i;
    return `<circle cx="12" cy="12" r="${8.5}" fill="none" stroke="${c ? "#78DCE8" : "rgba(228,245,255,0.22)"}" stroke-width="${c ? "2.2" : "1.4"}" stroke-dasharray="${(i - r).toFixed(2)} ${n.toFixed(2)}" stroke-dashoffset="${h.toFixed(2)}" stroke-linecap="round"/>`;
  }).join("")}<circle cx="12" cy="12" r="2.2" fill="${s >= 5 ? "#FFE6A3" : "#E4F5FF"}"/></svg>`;
}
class cg {
  el;
  canvas;
  curtain;
  lookHint;
  touchLayer;
  joystick;
  joystickKnob;
  hudTop;
  reticle;
  promptBtn;
  promptText;
  controlsHint;
  zoneLabel;
  zoneTitle;
  zoneSub;
  toastEl;
  muteBtn;
  fragBtn;
  settingsEl;
  mapEl;
  mapPlayer;
  mapCone;
  mapFragsGroup;
  modalWrap;
  modalBody;
  arrivalLayer;
  arrivalText;
  arrivalCanvas;
  toastTimer = null;
  zoneTimer = null;
  arrivalRaf = 0;
  lastZoneId = "";
  modalOpen = !1;
  isTouch = !1;
  assetBase;
  currentQuality;
  currentMuted;
  callbacks;
  constructor(t, e, n, i, r, a, o) {
    this.callbacks = o, this.assetBase = a, this.currentQuality = n, this.currentMuted = i, this.isTouch = (window.matchMedia?.("(pointer: coarse)").matches ?? !1) || window.innerWidth <= 768;
    const l = document.createElement("div");
    l.className = "bti-root", l.setAttribute("role", "region"), l.setAttribute("aria-label", "Beyond the Iris — 3D Dream World");
    const c = e.filter((d) => ["origin", "archive", "workshop", "wishing-well", "unknown", "hidden-grotto"].includes(d.id));
    l.innerHTML = `
      <canvas class="bti-canvas"></canvas>
      <div class="bti-grain" aria-hidden="true"></div>
      <div class="bti-vignette" aria-hidden="true"></div>

      <div class="bti-arrival" aria-hidden="true" hidden>
        <div class="bti-arrival__text"></div>
        <canvas class="bti-arrival__canvas"></canvas>
      </div>

      <div class="bti-hud-top">
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" aria-label="${i ? "Unmute audio" : "Mute audio"}">${i ? Ql : Jl}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" aria-label="Iris fragments collected (${r} of ${rn.length})">
            ${ec(r)}
            <span class="bti-frag-count">${r}/${rn.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map (M)" aria-label="Toggle celestial constellation map">${og}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" aria-label="Open dream world settings">${lg}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${tc}
          </button>
        </div>
      </div>

      <div class="bti-settings" hidden>
        <div class="bti-settings__title">Atmosphere</div>
        <div class="bti-settings__row">
          <span>Graphics</span>
          <div class="bti-seg">
            <button type="button" data-q="low" class="${n === "low" ? "is-on" : ""}">Low</button>
            <button type="button" data-q="medium" class="${n === "medium" ? "is-on" : ""}">Med</button>
            <button type="button" data-q="high" class="${n === "high" ? "is-on" : ""}">High</button>
          </div>
        </div>
        <div class="bti-settings__row">
          <span>Sound</span>
          <button type="button" class="bti-settings__toggle" data-act="mute-mirror">${i ? "Muted" : "Enabled"}</button>
        </div>
        <button type="button" class="bti-settings__reset" data-act="reset-prog">Reset Fragment Progress</button>
      </div>

      <div class="bti-zone-label">
        <div class="bti-zone-label__title"></div>
        <div class="bti-zone-label__sub"></div>
      </div>

      <div class="bti-reticle"></div>
      <button type="button" class="bti-prompt" hidden>
        <kbd>E</kbd><span class="bti-prompt__text"></span>
      </button>

      <div class="bti-controls-hint">
        <span><strong>WASD</strong> Move</span>
        <span><strong>Drag</strong> Look</span>
        <span><strong>Space</strong> Jump</span>
        <span><strong>Shift</strong> Run</span>
        <span><strong>E</strong> Interact</span>
        <span><strong>M</strong> Map</span>
      </div>

      <div class="bti-toast" role="status" aria-live="polite"></div>

      <div class="bti-map" hidden>
        <div class="bti-map__head"><span>Celestial Chart</span><span>N</span></div>
        <svg viewBox="-68 -132 142 162" width="100%" height="202">
          <g stroke="rgba(228,245,255,0.22)" stroke-width="0.9" stroke-dasharray="1.8 2.4">
            <line x1="0" y1="0" x2="-42" y2="-24"/>
            <line x1="0" y1="0" x2="40" y2="-22"/>
            <line x1="0" y1="0" x2="0" y2="-56"/>
            <line x1="0" y1="-56" x2="0" y2="-108"/>
            <line x1="0" y1="0" x2="-24" y2="-57.5"/>
          </g>
          ${c.map(
      (d) => `
            <circle cx="${d.x}" cy="${d.z}" r="${d.id === "hidden-grotto" ? 2.4 : 4.2}" fill="#080F21" stroke="${d.color}" stroke-width="1.2"/>
            <circle cx="${d.x}" cy="${d.z}" r="1.4" fill="#E4F5FF"/>
            ${d.id !== "hidden-grotto" ? `<text x="${d.x}" y="${d.z + 11.5}" fill="rgba(228,245,255,0.78)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${Me(d.label.replace("The ", ""))}</text>` : ""}
          `
    ).join("")}
          <g class="bti-map-frags"></g>
          <path class="bti-map-cone" fill="rgba(120,220,232,0.34)" d=""/>
          <circle class="bti-map-player" cx="0" cy="16" r="3.1" fill="#FFE6A3" stroke="#E4F5FF" stroke-width="1.1"/>
        </svg>
      </div>

      <div class="bti-touch" ${this.isTouch ? "" : "hidden"}>
        <div class="bti-joystick"><div class="bti-joystick__knob"></div></div>
        <div class="bti-touch-actions">
          <button type="button" class="bti-touch-btn bti-touch-btn--act" data-touch="interact">Use</button>
          <button type="button" class="bti-touch-btn" data-touch="jump">Jump</button>
          <button type="button" class="bti-touch-btn" data-touch="sprint">Run</button>
        </div>
      </div>

      <div class="bti-modal-wrap" hidden role="dialog" aria-modal="true">
        <div class="bti-modal">
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${tc}</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `, t.appendChild(l), this.el = l, this.canvas = l.querySelector(".bti-canvas"), this.curtain = l.querySelector(".bti-curtain"), this.hudTop = l.querySelector(".bti-hud-top"), this.reticle = l.querySelector(".bti-reticle"), this.promptBtn = l.querySelector(".bti-prompt"), this.promptText = l.querySelector(".bti-prompt__text"), this.controlsHint = l.querySelector(".bti-controls-hint"), this.lookHint = document.createElement("button"), this.lookHint.hidden = !0, this.zoneLabel = l.querySelector(".bti-zone-label"), this.zoneTitle = l.querySelector(".bti-zone-label__title"), this.zoneSub = l.querySelector(".bti-zone-label__sub"), this.toastEl = l.querySelector(".bti-toast"), this.muteBtn = l.querySelector('[data-act="mute"]'), this.fragBtn = l.querySelector('[data-act="fragments"]'), this.settingsEl = l.querySelector(".bti-settings"), this.mapEl = l.querySelector(".bti-map"), this.mapPlayer = l.querySelector(".bti-map-player"), this.mapCone = l.querySelector(".bti-map-cone"), this.mapFragsGroup = l.querySelector(".bti-map-frags"), this.touchLayer = l.querySelector(".bti-touch"), this.joystick = l.querySelector(".bti-joystick"), this.joystickKnob = l.querySelector(".bti-joystick__knob"), this.modalWrap = l.querySelector(".bti-modal-wrap"), this.modalBody = l.querySelector(".bti-modal__body"), this.arrivalLayer = l.querySelector(".bti-arrival"), this.arrivalText = l.querySelector(".bti-arrival__text"), this.arrivalCanvas = l.querySelector(".bti-arrival__canvas"), l.querySelector('[data-act="wake"]').addEventListener("click", () => this.callbacks.onWakeUp()), this.muteBtn.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="mute-mirror"]')?.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="map"]').addEventListener("click", () => this.toggleMap()), l.querySelector('[data-act="settings"]').addEventListener("click", () => this.toggleSettings()), l.querySelectorAll("[data-q]").forEach((d) => {
      d.addEventListener("click", () => {
        const p = d.getAttribute("data-q");
        this.callbacks.onSetQuality(p);
      });
    });
    let h = !1;
    const u = l.querySelector('[data-act="reset-prog"]');
    u?.addEventListener("click", () => {
      if (!h) {
        h = !0, u.textContent = "Click again to confirm reset", window.setTimeout(() => {
          h = !1, u.isConnected && (u.textContent = "Reset Fragment Progress");
        }, 3500);
        return;
      }
      h = !1, u.textContent = "Reset Fragment Progress", this.callbacks.onResetProgress(), this.settingsEl.hidden = !0;
    }), this.promptBtn.addEventListener("click", () => this.callbacks.onInteract()), l.querySelector(".bti-modal__close").addEventListener("click", () => this.closeModal()), this.modalWrap.addEventListener("click", (d) => {
      d.target === this.modalWrap && this.closeModal();
    }), this.modalWrap.addEventListener("keydown", (d) => {
      if (d.key !== "Tab" || !this.modalOpen) return;
      const p = Array.from(this.modalWrap.querySelectorAll('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])')).filter((m) => !m.hasAttribute("disabled") && m.offsetParent !== null);
      if (!p.length) return;
      const v = p[0], g = p[p.length - 1];
      d.shiftKey && document.activeElement === v ? (d.preventDefault(), g.focus()) : !d.shiftKey && document.activeElement === g && (d.preventDefault(), v.focus());
    }), this.updateResponsiveUI();
  }
  updateResponsiveUI() {
    const t = window.matchMedia?.("(pointer: coarse)").matches ?? !1;
    this.isTouch = t || window.innerWidth <= 768, this.touchLayer.hidden = !this.isTouch, this.isTouch && this.controlsHint.classList.remove("is-visible");
  }
  enableTouchMode() {
    this.isTouch = !0, this.touchLayer.hidden = !1, this.controlsHint.classList.remove("is-visible");
  }
  dimControlsHint() {
    this.controlsHint.classList.add("is-dim");
  }
  revealScene() {
    requestAnimationFrame(() => {
      this.curtain.classList.add("is-clear");
    });
  }
  fadeToDark() {
    this.curtain.classList.remove("is-clear");
  }
  setArrivalHidden(t) {
    this.hudTop.classList.toggle("is-arrival-hidden", t), this.reticle.classList.toggle("is-arrival-hidden", t), t ? (this.lookHint.classList.add("is-hidden"), this.closePopovers()) : this.isTouch || this.lookHint.classList.remove("is-hidden");
  }
  playArrivalTitle(t, e) {
    if (this.arrivalText.textContent = t, this.arrivalLayer.hidden = !1, this.arrivalText.classList.remove("is-dissolve"), window.requestAnimationFrame(() => this.arrivalText.classList.add("is-shown")), e) {
      window.setTimeout(() => {
        this.arrivalText.classList.remove("is-shown"), this.arrivalLayer.hidden = !0;
      }, 1500);
      return;
    }
    window.setTimeout(() => {
      const n = this.arrivalText.getBoundingClientRect();
      this.arrivalText.classList.add("is-dissolve");
      const i = this.arrivalCanvas.width = window.innerWidth, r = this.arrivalCanvas.height = window.innerHeight, a = this.arrivalCanvas.getContext("2d");
      if (!a) return;
      const o = Array.from({ length: 90 }, () => ({
        x: n.left + Math.random() * Math.max(200, n.width),
        y: n.top + Math.random() * Math.max(28, n.height),
        vx: (Math.random() - 0.5) * 42,
        vy: -14 - Math.random() * 48,
        r: 0.9 + Math.random() * 1.9,
        life: 0.7 + Math.random() * 0.9,
        age: 0,
        c: ["#E4F5FF", "#FFE6A3", "#78DCE8"][Math.floor(Math.random() * 3)]
      }));
      let l = performance.now();
      const c = (h) => {
        const u = Math.min(0.05, (h - l) / 1e3);
        l = h, a.clearRect(0, 0, i, r);
        let d = 0;
        for (const p of o) {
          if (p.age += u, p.age >= p.life) continue;
          d++, p.x += p.vx * u, p.y += p.vy * u, p.vy -= 12 * u;
          const v = 1 - p.age / p.life;
          a.globalAlpha = v * 0.9, a.fillStyle = p.c, a.beginPath(), a.arc(p.x, p.y, p.r, 0, Math.PI * 2), a.fill();
        }
        a.globalAlpha = 1, d > 0 ? this.arrivalRaf = window.requestAnimationFrame(c) : this.arrivalLayer.hidden = !0;
      };
      this.arrivalRaf = window.requestAnimationFrame(c);
    }, 1850);
  }
  showSpawnControlsHint(t) {
    this.controlsHint.classList.toggle("is-visible", t && !this.isTouch);
  }
  setMuted(t) {
    this.currentMuted = t, this.muteBtn.innerHTML = t ? Ql : Jl, this.muteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio");
    const e = this.el.querySelector('[data-act="mute-mirror"]');
    e && (e.textContent = t ? "Muted" : "Enabled");
  }
  setQuality(t) {
    this.currentQuality = t, this.el.querySelectorAll("[data-q]").forEach((e) => {
      e.classList.toggle("is-on", e.getAttribute("data-q") === t);
    });
  }
  setFragmentCount(t, e) {
    this.fragBtn.innerHTML = `${ec(t)}<span class="bti-frag-count">${t}/${rn.length}</span>`, this.fragBtn.setAttribute("aria-label", `Iris fragments collected (${t} of ${rn.length})`), this.fragBtn.onclick = () => this.showFragmentLog(e);
    const n = [
      { id: "frag-origin", x: -3.2, z: -3.8 },
      { id: "frag-archive", x: -49, z: -36.5 },
      { id: "frag-waterfall", x: -24, z: -57.5 },
      { id: "frag-workshop", x: 54.5, z: -26.5 },
      { id: "frag-astronaut", x: 46, z: -3.4 }
    ];
    this.mapFragsGroup.innerHTML = n.filter((i) => !e.includes(i.id)).map((i) => `<circle cx="${i.x}" cy="${i.z}" r="2.0" fill="#FFE6A3" opacity="0.92"/>`).join("");
  }
  setTargetInteractable(t) {
    const e = !!(t && !this.modalOpen);
    this.reticle.classList.toggle("is-active", e), this.promptBtn.hidden = !e, this.promptBtn.classList.toggle("is-visible", e), e && t && (this.promptText.textContent = t.prompt);
  }
  showZoneBanner(t) {
    !t || t.id === this.lastZoneId || (this.lastZoneId = t.id, t.id === "sanctuary" && (this.toastEl.classList.remove("is-visible"), this.toastTimer !== null && window.clearTimeout(this.toastTimer)), this.zoneTitle.textContent = t.label, this.zoneSub.textContent = t.subtitle, this.zoneLabel.classList.add("is-visible"), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.zoneTimer = window.setTimeout(() => {
      this.zoneLabel.classList.remove("is-visible");
    }, 3400));
  }
  updateMap(t, e, n) {
    this.mapPlayer.setAttribute("cx", t.toFixed(1)), this.mapPlayer.setAttribute("cy", e.toFixed(1));
    const i = 0.52, r = 14, a = t + -Math.sin(n + i) * r, o = e + -Math.cos(n + i) * r, l = t + -Math.sin(n - i) * r, c = e + -Math.cos(n - i) * r;
    Number.isFinite(a + c) && this.mapCone.setAttribute("d", `M ${t.toFixed(1)} ${e.toFixed(1)} L ${a.toFixed(1)} ${o.toFixed(1)} L ${l.toFixed(1)} ${c.toFixed(1)} Z`);
  }
  toggleMap() {
    const t = this.mapEl.hidden;
    this.mapEl.hidden = !t, t && (this.settingsEl.hidden = !0);
  }
  toggleSettings() {
    const t = this.settingsEl.hidden;
    this.settingsEl.hidden = !t, t && (this.mapEl.hidden = !0, this.setQuality(this.currentQuality), this.setMuted(this.currentMuted));
  }
  closePopovers() {
    this.mapEl.hidden = !0, this.settingsEl.hidden = !0;
  }
  showToast(t, e = 3600) {
    this.toastEl.textContent = t, this.toastEl.classList.add("is-visible"), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove("is-visible");
    }, e);
  }
  isModalOpen() {
    return this.modalOpen;
  }
  openModal(t) {
    this.closePopovers(), this.modalBody.innerHTML = t, this.modalWrap.hidden = !1, this.modalOpen = !0, this.setTargetInteractable(null), this.callbacks.onModalToggle(!0), window.setTimeout(() => {
      this.modalWrap.querySelector(".bti-modal__close")?.focus();
    }, 30);
  }
  closeModal() {
    this.modalOpen && (this.modalWrap.hidden = !0, this.modalOpen = !1, this.callbacks.onModalToggle(!1));
  }
  showFragmentLog(t) {
    const e = rn.map((n) => {
      const i = Is[n], r = t.includes(n);
      return `<div class="bti-list-item ${r ? "is-found" : ""}"><strong>${Me(i.name)} ${r ? "— Collected" : ""}</strong><span>${r ? "Resonating inside the Unknown Gate." : Me(i.clue)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Ring · ${t.length} of ${rn.length}</div>
      <h2>Fragments of the Iris</h2>
      <p>Gather all five segments to awaken the seal behind <strong>The Unknown</strong>.</p>
      <div class="bti-list">${e}</div>
    `);
  }
  showOriginModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari", n = t?.brand?.name ?? "PixelhausGoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${Me(e)} — ${Me(n)}</h2>
      <p>Every path inside this dream world originates from <strong>${Me(n)}</strong>. I design and build custom websites, interactive leaderboards, and creator platforms where visual atmosphere meets crisp engineering.</p>
      <div class="bti-list">
        <div class="bti-list-item"><strong>Tagline</strong><span>${Me(t?.brand?.tagline ?? "Pixels That Hit Different.")}</span></div>
        <div class="bti-list-item"><strong>Across the Sky</strong><span>West to <em>The Archive</em> · East to <em>The Workshop</em> · North to <em>The Wishing Well</em> · Far beyond lies <em>The Unknown</em>.</span></div>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Continue Exploring</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showProjectModal(t) {
    const e = t.desktopWebp || t.desktopFallback || "", n = e.startsWith("http") ? e : `${this.assetBase}${e}`;
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 02 · The Archive · ${Me(t.category)}</div>
      <h2>${Me(t.title)}</h2>
      ${e ? `<img class="bti-modal__shot" src="${Me(n)}" alt="${Me(t.title)} preview">` : ""}
      <p>${Me(t.description)}</p>
      <ul class="bti-tags">${(t.tags || []).map((i) => `<li>${Me(i)}</li>`).join("")}</ul>
      <div class="bti-note"><strong>${Me(t.badge ?? "Concept Project")}:</strong> Interactive demonstration showcase from dakshit.xyz.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${Me(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website</a>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Return to Archive</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showWorkshopModal(t) {
    const e = (t?.services ?? []).map((i) => `<div class="bti-list-item"><strong>${Me(i.num)} · ${Me(i.title)}</strong><span>${Me(i.short)}</span></div>`).join(""), n = (t?.techStack ?? []).map((i) => `<li>${Me(i.name)}</li>`).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 03 · The Workshop</div>
      <h2>Craft, Code &amp; Services</h2>
      <p>Verified capabilities behind every PixelhausGoat platform and interactive build.</p>
      ${n ? `<ul class="bti-tags">${n}</ul>` : ""}
      <div class="bti-list">${e || '<div class="bti-list-item"><strong>Custom Web &amp; Interactive UI</strong><span>Responsive sites, leaderboards, and creator platforms.</span></div>'}</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Close</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showWishingWellModal(t) {
    const e = t?.contact?.email ?? "dakshitunoffical@gmail.com", n = t?.contact?.instagram ?? "https://www.instagram.com/pixelhausgoat/", i = t?.contact?.instagramHandle ?? "@pixelhausgoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 04 · The Wishing Well</div>
      <h2>Send a Message to the Sky</h2>
      <p>Leave a thought or project brief. Opening your email draft or copying it releases a glowing star upward into the sky.</p>
      <div class="bti-note"><strong>Direct Delivery:</strong> No fake backend stores wishes. Your brief opens directly in your email client (<strong>${Me(e)}</strong>) or copies cleanly to your clipboard.</div>
      <div class="bti-field">
        <label for="bti-wish-name">Your Name / Brand</label>
        <input id="bti-wish-name" type="text" placeholder="e.g. Alex / Streamer">
      </div>
      <div class="bti-field">
        <label for="bti-wish-msg">Message or Project Idea</label>
        <textarea id="bti-wish-msg" rows="3" placeholder="Tell me what you'd like to build or leave a quiet wish..."></textarea>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-wish-mail">Open Email &amp; Release Star</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-wish-copy">Copy Brief &amp; Release Star</button>
      </div>
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${Me(n)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${Me(i)}</a> on Instagram.</p>
    `);
    const r = () => {
      const a = this.modalBody.querySelector("#bti-wish-name").value.trim() || "Dreamer", o = this.modalBody.querySelector("#bti-wish-msg").value.trim();
      return { name: a, msg: o };
    };
    this.modalBody.querySelector("#bti-wish-mail")?.addEventListener("click", () => {
      const { name: a, msg: o } = r();
      if (o.length < 4) {
        this.showToast("Write a brief line before releasing your wish.");
        return;
      }
      this.callbacks.onWishAction("mailto", a, o);
    }), this.modalBody.querySelector("#bti-wish-copy")?.addEventListener("click", () => {
      const { name: a, msg: o } = r();
      if (o.length < 4) {
        this.showToast("Write a brief line before copying.");
        return;
      }
      this.callbacks.onWishAction("copy", a, o);
    });
  }
  showUnknownDoorModal(t) {
    const e = rn.filter((n) => !t.includes(n));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Unknown</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${t.length} of ${rn.length} segments burn dimly. Gather the remaining fragments to open the gate.</p>
      <div class="bti-list">
        ${e.map((n) => `<div class="bti-list-item"><strong>${Me(Is[n].name)}</strong><span>${Me(Is[n].clue)}</span></div>`).join("")}
      </div>
    `);
  }
  showSanctuaryModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari";
    this.openModal(`
      <div class="bti-modal__eyebrow">Sanctuary Unlocked · 5 / 5 Iris Segments</div>
      <h2>The Lucid Sanctuary</h2>
      <p>You found every fragment behind the waterfall, the archives, the backwards clock, and the quiet orbit of the astronaut.</p>
      <p>Most visitors never look closely at the eye. Thank you for exploring what lives behind mine — curiosity is where every unforgettable build starts.</p>
      <div class="bti-note"><strong>— ${Me(e)} (PixelhausGoat)</strong><br/>Pixels That Hit Different.</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay in the Sanctuary</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  dispose() {
    window.cancelAnimationFrame(this.arrivalRaf), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.el.remove();
  }
}
function jn(s, t, e) {
  const n = document.createElement("canvas");
  n.width = s, n.height = t;
  const i = n.getContext("2d");
  e(i, s, t);
  const r = new Je(n);
  return r.colorSpace = Re, r.needsUpdate = !0, r;
}
function nc(s, t) {
  const e = new we(s, s * 0.85, 1.5, 42, 3);
  e.translate(0, -0.75, 0);
  const n = e.attributes.position;
  for (let i = 0; i < n.count; i++) {
    const r = n.getX(i), a = n.getY(i), o = n.getZ(i), l = Math.atan2(o, r), c = Math.hypot(r, o), h = Math.sin(l * 5 + t) * 0.068 + Math.cos(l * 9 - t * 1.4) * 0.04 + Math.sin(l * 13 + t * 0.7) * 0.018;
    if (c > 0.2 && (n.setX(i, r * (1 + h)), n.setZ(i, o * (1 + h))), a > -0.1) {
      const u = Math.min(1, c / s);
      n.setY(i, Math.cos(u * Math.PI * 0.5) * 0.35 + Math.sin(r * 0.22 + o * 0.18 + t) * 0.06 * u);
    }
  }
  return e.computeVertexNormals(), e;
}
function ic(s, t, e) {
  const n = new ts(s * 0.88, t, 28, 7);
  n.rotateX(Math.PI), n.translate(0, -1.4 - t * 0.5, 0);
  const i = n.attributes.position;
  for (let r = 0; r < i.count; r++) {
    const a = i.getX(r), o = i.getY(r), l = i.getZ(r), c = Math.max(0, Math.min(1, (-o - 1.4) / t)), h = Math.atan2(l, a), u = (Math.sin(h * 4 + o * 0.32 + e) * 0.22 + Math.cos(h * 7 - o * 0.28 + e * 2.1) * 0.12 + Math.sin(h * 11 + e) * 0.05) * (1 - c * 0.56);
    i.setX(r, a * (1 + u)), i.setZ(r, l * (1 + u)), i.setY(r, o + Math.sin(c * Math.PI * 5 + e) * 0.48 * (1 - c));
  }
  return n.computeVertexNormals(), n;
}
function sc(s, t, e) {
  const i = new we(s, s * 1.02, t, 128, 1, !0), r = i.attributes.position;
  for (let a = 0; a < r.count; a++) {
    const o = r.getY(a);
    if (o > 0) {
      const l = r.getX(a), c = r.getZ(a), h = Math.atan2(c, l), u = Math.sin(h * 5 + e) * 14 + Math.cos(h * 11 - e * 1.4) * 9 + Math.sin(h * 23 + e * 0.8) * 5.2 + Math.cos(h * 37 + e) * 2.6;
      r.setY(a, o + u);
    }
  }
  return i.computeVertexNormals(), i;
}
function rc(s, t) {
  const e = new ro(s, 2), n = e.attributes.position;
  for (let i = 0; i < n.count; i++) {
    const r = n.getX(i), a = n.getY(i), o = n.getZ(i), l = 1 + Math.sin(r * 1.8 + t) * 0.14 + Math.cos(a * 2.2 - t) * 0.1 + Math.sin(o * 1.9 + t * 2) * 0.12;
    n.setXYZ(i, r * l, a * l * 0.82, o * l);
  }
  return e.computeVertexNormals(), e;
}
function hg(s, t) {
  const e = new ye(), n = t(new Ce({ color: "#394654", roughness: 0.3, metalness: 0.85 })), i = t(new Ce({ color: "#C2D4E0", roughness: 0.18, metalness: 0.94 })), r = t(new Ce({ color: "#1F252C", roughness: 0.85, metalness: 0.08 })), a = t(new Ce({ color: "#4A3122", roughness: 0.82 })), o = s(new Oe(0.42, 0.036, 10, 32)), l = s(new Oe(0.385, 0.015, 8, 32)), c = s(new we(0.038, 0.038, 0.1, 10));
  c.rotateX(Math.PI / 2), [-0.58, 0.58].forEach((I) => {
    const C = new ye();
    C.position.set(I, 0.42, 0), C.add(new X(o, r)), C.add(new X(l, i)), C.add(new X(c, i));
    for (let R = 0; R < 8; R++) {
      const P = new X(s(new we(5e-3, 5e-3, 0.76, 4)), i);
      P.rotation.z = R / 8 * Math.PI, C.add(P);
    }
    e.add(C);
  });
  const h = (I, C, R = 0.022, P = n) => {
    e.add(new X(s(new xn(new Cc(I, C), 2, R, 8, !1)), P));
  }, u = new b(-0.58, 0.42, 0), d = new b(0.58, 0.42, 0), p = new b(-0.1, 0.34, 0), v = new b(-0.26, 0.94, 0), g = new b(0.38, 0.96, 0), m = new b(0.43, 0.82, 0);
  h(u, p, 0.018), h(u, v, 0.016), h(p, v, 0.024), h(p, m, 0.026), h(v, g, 0.022), h(m, g, 0.026), h(m, d, 0.018, i);
  const f = new b(0.41, 1.12, 0);
  h(g, f, 0.018, i);
  const w = new Bn([
    new b(0.35, 1.11, -0.26),
    new b(0.42, 1.13, -0.14),
    f,
    new b(0.42, 1.13, 0.14),
    new b(0.35, 1.11, 0.26)
  ]);
  e.add(new X(s(new xn(w, 14, 0.016, 7, !1)), i)), h(v, new b(-0.29, 1.06, 0), 0.016, i);
  const S = new X(s(new _e(0.24, 0.048, 0.13)), a);
  S.position.set(-0.31, 1.07, 0), e.add(S);
  const M = new X(s(new qe(0.052, 12, 10)), t(new te({ color: "#FFE6A3" })));
  return M.position.set(0.48, 0.99, 0), e.add(M), e;
}
function Nc(s, t, e, n, i, r, a) {
  const o = new Ec(r, a, i), l = new Ae(), c = new ht(), h = ["#194D3C", "#246652", "#35806E", "#579E8D"];
  for (let u = 0; u < i; u++) {
    const d = Math.random() * Math.PI * 2, p = Math.pow(Math.random(), 0.65) * e, v = t + Math.cos(p / Math.max(0.1, e) * Math.PI * 0.5) * n + (Math.random() - 0.5) * 1.9;
    l.position.set(Math.cos(d) * p, v, Math.sin(d) * p), l.rotation.set((Math.random() - 0.5) * 1.2, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.8);
    const g = 0.85 + Math.random() * 0.95;
    l.scale.set(g * 1.15, g, g), l.updateMatrix(), o.setMatrixAt(u, l.matrix), c.set(h[u % h.length]), o.setColorAt(u, c);
  }
  return o.instanceMatrix.needsUpdate = !0, o.instanceColor && (o.instanceColor.needsUpdate = !0), s.add(o), o;
}
function ug(s, t, e, n, i, r, a) {
  const o = new ye(), l = new Bn([
    new b(0, -0.35, 0),
    new b(Math.sin(t) * 0.42, s * 0.35, Math.cos(t) * 0.32),
    new b(-Math.cos(t) * 0.5, s * 0.68, Math.sin(t * 2) * 0.38),
    new b(Math.sin(t * 1.4) * 0.25, s * 0.92, -Math.cos(t) * 0.18)
  ]);
  o.add(new X(r(new xn(l, 14, 0.32 + (s > 7.5 ? 0.1 : 0.04), 9, !1)), e));
  for (let c = 0; c < 5; c++) {
    const h = c / 5 * Math.PI * 2 + t, u = new Bn([
      new b(Math.cos(h) * 0.18, 0.95, Math.sin(h) * 0.18),
      new b(Math.cos(h) * 0.72, 0.26, Math.sin(h) * 0.72),
      new b(Math.cos(h) * 1.45, -0.22, Math.sin(h) * 1.45)
    ]);
    o.add(new X(r(new xn(u, 6, 0.15, 6, !1)), e));
  }
  for (let c = 0; c < 4; c++) {
    const h = c / 4 * Math.PI * 2 + t * 1.3, u = new b(Math.cos(h) * (1.7 + c % 2 * 0.6), s * (0.82 + c % 2 * 0.08), Math.sin(h) * (1.7 + c % 2 * 0.5)), d = new Bn([
      new b(0, s * 0.64, 0),
      u.clone().multiplyScalar(0.55).setY(s * 0.78),
      u
    ]);
    o.add(new X(r(new xn(d, 6, 0.11, 6, !1)), e));
  }
  return Nc(o, s * 0.85, 3.2, 1.8, a === "low" ? 18 : 30, n, i), o;
}
function dg(s, t, e, n, i = "./") {
  const r = new ye(), a = [], o = [], l = [], c = [], h = [], u = [], d = [], p = [], v = (_) => (u.push(_), _), g = (_) => (d.push(_), _), m = (_) => (p.push(_), _), f = Vm(), w = Wm(), S = Hm(), M = Xm();
  [f, w, S, M].forEach((_) => {
    v(_.map), v(_.normalMap), v(_.roughnessMap);
  });
  const I = v(qm()), C = v(Ym()), R = v(Ir("#E4F5FF", "rgba(120,220,232,0)")), P = v(Ir("#FFE6A3", "rgba(255,230,163,0)")), T = v(Ir("#78DCE8", "rgba(120,220,232,0)")), y = v(Ir("#3DE0A8", "rgba(61,224,168,0)")), L = new b(0.32, 0.34, -0.88).normalize(), V = m(Zm(L)), k = m(jm()), q = m(eg(L)), et = m(ng()), $ = m(ig()), st = m(sg()), K = m(tg()), mt = m(Jm()), xt = m(Qm()), Pt = m(
    new Ce({
      color: "#FFFFFF",
      map: w.map,
      normalMap: w.normalMap,
      normalScale: new at(0.85, 0.85),
      roughnessMap: w.roughnessMap,
      roughness: 0.94,
      metalness: 0,
      flatShading: !1
    })
  ), qt = m(
    new Ce({
      color: "#9CB8AE",
      map: M.map,
      normalMap: M.normalMap,
      normalScale: new at(0.55, 0.55),
      roughnessMap: M.roughnessMap,
      roughness: 0.98,
      metalness: 0
    })
  ), ee = m(
    new Ce({
      color: "#B8B6AC",
      emissive: "#102420",
      emissiveIntensity: 0.25,
      map: f.map,
      normalMap: f.normalMap,
      normalScale: new at(0.95, 0.95),
      roughnessMap: f.roughnessMap,
      roughness: 0.92,
      metalness: 0.02
    })
  ), J = g(new Fe(3.4, 3)), lt = m(
    new Ce({
      map: I,
      alphaTest: 0.28,
      side: 2,
      emissive: "#0F2E26",
      emissiveIntensity: 0.38,
      roughness: 0.9,
      metalness: 0
    })
  ), Et = m(
    new Ce({
      color: "#FFFFFF",
      map: S.map,
      normalMap: S.normalMap,
      normalScale: new at(0.7, 0.7),
      roughnessMap: S.roughnessMap,
      roughness: 0.9,
      metalness: 0.04
    })
  ), ut = m(
    new Ce({
      color: "#DCE4EC",
      map: S.map,
      normalMap: S.normalMap,
      normalScale: new at(0.85, 0.85),
      roughnessMap: S.roughnessMap,
      roughness: 0.88,
      metalness: 0.05
    })
  ), Ct = m(
    new Ce({
      color: "#2C3846",
      roughness: 0.34,
      metalness: 0.84
    })
  ), Ft = m(
    new Ce({
      color: "#EBD395",
      emissive: "#6E5A30",
      emissiveIntensity: 0.32,
      roughness: 0.28,
      metalness: 0.9
    })
  ), kt = m(
    new Ce({
      color: "#78DCE8",
      emissive: "#78DCE8",
      emissiveIntensity: 1.35,
      roughness: 0.2
    })
  );
  r.add(new Am("#9FD4EB", "#224F42", 1.32));
  const Kt = new Kl("#D2EEFF", 1.85);
  Kt.position.set(42, 68, -110), t === "high" && (Kt.castShadow = !0, Kt.shadow.mapSize.set(1024, 1024), Kt.shadow.camera.near = 20, Kt.shadow.camera.far = 260, Kt.shadow.camera.left = -80, Kt.shadow.camera.right = 80, Kt.shadow.camera.top = 80, Kt.shadow.camera.bottom = -80, Kt.shadow.bias = -5e-4, Kt.shadow.normalBias = 0.04), r.add(Kt);
  const Qt = new Kl("#8CC8D8", 0.58);
  Qt.position.set(-28, 32, 80), r.add(Qt), r.add(new X(g(new qe(360, 32, 24)), V));
  const xe = new X(g(new qe(38, 40, 32)), k);
  xe.position.copy(L.clone().multiplyScalar(248)).add(new b(-4, 22, 0)), xe.renderOrder = -2, r.add(xe);
  const B = new ui(
    m(new Jn({ map: R, color: "#78DCE8", transparent: !0, opacity: 0.2, depthWrite: !1, fog: !1, blending: 2 }))
  );
  B.position.copy(xe.position), B.scale.set(172, 172, 1), r.add(B);
  const Ne = t === "low" ? 1e3 : t === "medium" ? 1750 : 2600, $t = new Float32Array(Ne * 3), Gt = new Float32Array(Ne * 3), Lt = new Float32Array(Ne * 3), fe = [new ht("#E4F5FF"), new ht("#FFE6A3"), new ht("#78DCE8"), new ht("#3DE0A8")];
  for (let _ = 0; _ < Ne; _++) {
    const D = Math.random() * Math.PI * 2, G = Math.acos(Math.random() * 0.88 + 0.08), Z = 235 + Math.random() * 92, it = Z * Math.sin(G) * Math.cos(D), _t = Z * Math.cos(G) + 12, Ut = Z * Math.sin(G) * Math.sin(D);
    $t[_ * 3] = Gt[_ * 3] = it, $t[_ * 3 + 1] = Gt[_ * 3 + 1] = _t, $t[_ * 3 + 2] = Gt[_ * 3 + 2] = Ut;
    const Ot = fe[_ % fe.length];
    Lt[_ * 3] = Ot.r, Lt[_ * 3 + 1] = Ot.g, Lt[_ * 3 + 2] = Ot.b;
  }
  const Dt = g(new Se());
  Dt.setAttribute("position", new be($t, 3)), Dt.setAttribute("color", new be(Lt, 3));
  const A = new bs(
    Dt,
    m(new Ps({ size: 1.5, map: R, vertexColors: !0, transparent: !0, opacity: 0.9, depthWrite: !1, fog: !1, blending: 2 }))
  );
  r.add(A);
  const x = new ye();
  x.position.set(18, 86, -68), x.rotation.x = 0.72;
  const z = [
    new b(-18, -6, 0),
    new b(-18, 6, 0),
    new b(-18, 6, 0),
    new b(-11, 6, 0),
    new b(-11, 6, 0),
    new b(-11, 1, 0),
    new b(-11, 1, 0),
    new b(-18, 1, 0),
    new b(-4, -6, 0),
    new b(-4, 6, 0),
    new b(3, -6, 0),
    new b(3, 6, 0),
    new b(-4, 0, 0),
    new b(3, 0, 0),
    new b(10, 0, 0),
    new b(16, 6, 0),
    new b(16, 6, 0),
    new b(22, 0, 0),
    new b(22, 0, 0),
    new b(16, -6, 0),
    new b(16, -6, 0),
    new b(10, 0, 0),
    new b(16, 2, 0),
    new b(16, -2, 0)
  ], Q = m(new Tc({ color: "#78DCE8", transparent: !0, opacity: 0.28, fog: !1 }));
  x.add(new um(g(new Se().setFromPoints(z)), Q)), x.add(new bs(g(new Se().setFromPoints(z)), m(new Ps({ size: 2, map: T, color: "#E4F5FF", transparent: !0, opacity: 0.85, depthWrite: !1, fog: !1, blending: 2 })))), r.add(x);
  const nt = [];
  for (let _ = 0; _ < 3; _++) {
    const D = new X(
      g(new we(0.02, 0.2, 16, 6)),
      m(new te({ color: _ === 1 ? "#FFE6A3" : "#E4F5FF", transparent: !0, opacity: 0, depthWrite: !1, fog: !1, blending: 2 }))
    );
    D.rotation.z = Math.PI * 0.36, r.add(D), nt.push({ mesh: D, vel: new b(-44, -14, -10), timer: -1, delay: 4.5 + _ * 6.5 });
  }
  const j = new b(0, 26, -198), wt = new ye();
  wt.position.copy(j);
  const dt = m(new te({ color: "#CFE8F2", transparent: !0, opacity: 0.06, fog: !0 }));
  wt.add(new X(g(new qe(32, 32, 24)), dt));
  const yt = v(
    jn(512, 512, (_, D, G) => {
      const Z = D / 2, it = G / 2, _t = _.createRadialGradient(Z, it, 24, Z, it, 250);
      _t.addColorStop(0, "rgba(3,6,9,0.98)"), _t.addColorStop(0.24, "rgba(5,20,16,0.92)"), _t.addColorStop(0.38, "rgba(61,224,168,0.8)"), _t.addColorStop(0.64, "rgba(18,75,58,0.55)"), _t.addColorStop(0.86, "rgba(8,25,38,0.2)"), _t.addColorStop(1, "rgba(3,6,9,0)"), _.fillStyle = _t, _.fillRect(0, 0, D, G), _.strokeStyle = "rgba(120,220,232,0.34)", _.lineWidth = 2.2;
      for (let Ut = 0; Ut < 72; Ut++) {
        const Ot = Ut / 72 * Math.PI * 2;
        _.beginPath(), _.moveTo(Z + Math.cos(Ot) * 60, it + Math.sin(Ot) * 60), _.lineTo(Z + Math.cos(Ot) * (175 + Math.sin(Ut * 3) * 28), it + Math.sin(Ot) * (175 + Math.sin(Ut * 3) * 28)), _.stroke();
      }
    })
  ), Zt = m(new te({ map: yt, transparent: !0, opacity: 0.14, fog: !0, depthWrite: !1 })), rt = new X(g(new _n(21, 40)), Zt);
  rt.position.z = 30.8, wt.add(rt), r.add(wt);
  const Mt = new X(g(new Fe(760, 760, 72, 72)), q);
  Mt.rotation.x = -Math.PI / 2, Mt.position.y = -24, r.add(Mt);
  const Nt = new X(
    g(sc(265, 58, 2.3)),
    m(new te({ color: "#0A1A28", side: 1, transparent: !0, opacity: 0.82 }))
  );
  Nt.position.y = -6;
  const Bt = new X(
    g(sc(225, 38, 7.1)),
    m(new te({ color: "#0F2A30", side: 1, transparent: !0, opacity: 0.65 }))
  );
  Bt.position.y = -12, r.add(Nt, Bt), [
    { x: -112, y: 18, z: -148, s: 1.45 },
    { x: 118, y: 22, z: -158, s: 1.25 }
  ].forEach((_, D) => {
    const G = new ye();
    G.position.set(_.x, _.y, _.z), G.add(new X(g(nc(14 * _.s, D + 12)), qt)), G.add(new X(g(ic(14 * _.s, 28 * _.s, D + 19)), Pt));
    const Z = new X(g(new Fe(3.6 * _.s, 42)), st);
    Z.position.set(0, -21, 11.5 * _.s), Z.lookAt(0, -21, 0), G.add(Z), r.add(G);
  });
  const St = v(
    jn(256, 256, (_, D, G) => {
      const Z = _.createRadialGradient(D / 2, G / 2, 16, D / 2, G / 2, D / 2);
      Z.addColorStop(0, "rgba(136,184,204,0.3)"), Z.addColorStop(0.5, "rgba(24,54,68,0.2)"), Z.addColorStop(1, "rgba(4,9,18,0)"), _.fillStyle = Z, _.fillRect(0, 0, D, G);
    })
  ), jt = [], Ht = t === "low" ? 30 : t === "medium" ? 54 : 78;
  for (let _ = 0; _ < Ht; _++) {
    const D = new ui(
      m(new Jn({ map: St, color: _ % 3 === 0 ? "#78DCE8" : "#A9CADB", transparent: !0, opacity: 0.24 + Math.random() * 0.16, depthWrite: !1 }))
    ), G = (Math.random() - 0.5) * 260, Z = 36 + Math.random() * 44;
    D.position.set(G, -11.5 - Math.random() * 10, -30 + (Math.random() - 0.5) * 260), D.scale.set(Z * 1.45, Z * 0.48, 1), r.add(D), jt.push({ sprite: D, baseX: G, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }
  const oe = new ye();
  oe.position.set(-72, -16.5, -88), oe.rotation.set(-0.22, 0.55, 0.08);
  const F = m(new Ce({ color: "#1F3142", roughness: 0.94, metalness: 0.02 })), ft = new X(g(new qe(11, 20, 16)), F);
  ft.scale.set(1, 0.65, 1.35);
  const Y = new X(g(new ts(2.6, 8, 8)), F);
  Y.position.set(0, 6.2, 1.5), Y.rotation.x = 0.2;
  const tt = new X(g(new _e(11, 2.2, 2.8)), F);
  tt.position.set(0, 4.8, -3.5);
  const gt = new X(g(new qe(17, 16, 12)), F);
  gt.scale.set(1.5, 0.45, 0.95), gt.position.set(0, -3.5, -18), oe.add(ft, Y, tt, gt), r.add(oe);
  const ct = (_, D, G) => {
    a.push(_);
    const Z = new ye();
    Z.position.set(_.x, _.y, _.z);
    const it = new X(g(nc(_.radius, G)), qt);
    it.receiveShadow = t === "high", Z.add(it), Z.add(new X(g(ic(_.radius, D, G)), Pt));
    const _t = Math.max(4, Math.min(10, Math.floor(_.radius * 0.45)));
    for (let Ot = 0; Ot < _t; Ot++) {
      const O = Ot / _t * Math.PI * 2 + G * 1.3, Wt = _.radius * (0.58 + Math.random() * 0.28), de = 2.8 + Math.random() * 5.2, Le = new Bn([
        new b(Math.cos(O) * Wt, -1.1, Math.sin(O) * Wt),
        new b(Math.cos(O) * (Wt * 0.92), -1.1 - de * 0.5, Math.sin(O) * (Wt * 0.92)),
        new b(Math.cos(O + 0.08) * (Wt * 0.85), -1.1 - de, Math.sin(O + 0.08) * (Wt * 0.85))
      ]);
      Z.add(new X(g(new xn(Le, 6, 0.08, 5, !1)), ee));
    }
    r.add(Z);
    const Ut = new b(_.x, 0, _.z);
    return Ut.lengthSq() > 0.1 && Ut.normalize(), o.push({ group: Z, base: new b(_.x, _.y, _.z), dir: Ut }), Z;
  }, zt = (_, D, G, Z, it, _t, Ut, Ot = 3.2, O = !0, Wt = "#2A3B48") => {
    const de = it - D, Le = Ut - Z, fn = Math.hypot(de, Le), pn = (D + it) * 0.5, Wn = (Z + Ut) * 0.5, sr = (G + _t) * 0.5, Di = Math.atan2(-de, -Le), He = { id: _, cx: pn, cz: Wn, halfW: Ot * 0.5, halfL: fn * 0.5, yaw: Di, yStart: G, yEnd: _t, active: O };
    l.push(He);
    const ms = m(new Ce({ color: Wt, emissive: "#14333C", emissiveIntensity: 0.28, roughness: 0.72, metalness: 0.18, transparent: !O, opacity: O ? 1 : 0 })), yn = new X(g(new _e(Ot, 0.42, fn + 0.35)), ms);
    yn.position.set(pn, sr - 0.21, Wn), yn.rotation.order = "YXZ", yn.rotation.y = Di, yn.rotation.x = Math.atan2(_t - G, fn);
    const Go = new X(g(new _e(Ot + 0.05, 0.04, fn * 0.86)), m(new te({ color: "#78DCE8", transparent: !0, opacity: O ? 0.42 : 0.06 })));
    return Go.position.y = 0.22, yn.add(Go), r.add(yn), { mesh: yn, slab: He };
  }, le = (_, D, G, Z, it, _t, Ut, Ot, O = 3.2) => {
    for (let Wt = 0; Wt < Ot; Wt++) {
      const de = Wt / Ot, Le = (Wt + 0.86) / Ot;
      zt(`${_}-${Wt}`, D + (it - D) * de, G + (_t - G) * de, Z + (Ut - Z) * de, D + (it - D) * Le, G + (_t - G) * Le, Z + (Ut - Z) * Le, O);
    }
  }, De = (_, D, G, Z = !1) => {
    const it = Z ? "#FFE6A3" : "#A9F0E2", _t = new X(g(new we(0.032, 0.048, 0.72, 6)), Ct);
    _t.position.set(_, D + 0.36, G);
    const Ut = new X(g(new ts(0.16, 0.14, 6)), Ct);
    Ut.position.set(_, D + 0.94, G);
    const Ot = new X(g(new qe(0.085, 10, 8)), m(new te({ color: it })));
    Ot.position.set(_, D + 0.78, G);
    const O = new ui(m(new Jn({ map: Z ? P : y, transparent: !0, opacity: 0.58, depthWrite: !1, blending: 2 })));
    O.position.set(_, D + 0.78, G), O.scale.set(0.85, 0.85, 1);
    const Wt = new X(
      g(new _n(1.45, 20)),
      m(new te({ map: Z ? P : y, transparent: !0, opacity: 0.24, depthWrite: !1, blending: 2 }))
    );
    Wt.rotation.x = -Math.PI / 2, Wt.position.set(_, D + 0.06, G), r.add(_t, Ut, Ot, O, Wt);
  }, ce = (_, D = 1) => {
    const G = new ye(), Z = new X(
      g(new Ji(0.46 * D, 1)),
      m(new Wl({ color: "#E4F5FF", emissive: _, emissiveIntensity: 0.42, roughness: 0.08, metalness: 0.22, clearcoat: 1, transparent: !0, opacity: 0.88 }))
    );
    Z.scale.set(0.72, 1.38, 0.72);
    const it = new X(
      g(new Ji(0.22 * D, 0)),
      m(new te({ color: "#FFE6A3" }))
    );
    it.scale.set(0.7, 1.3, 0.7);
    const _t = new X(g(new Oe(0.78 * D, 0.022 * D, 10, 48)), Ft), Ut = new X(g(new Oe(0.96 * D, 0.016 * D, 10, 48)), kt);
    Ut.rotation.x = Math.PI * 0.42;
    const Ot = new ui(m(new Jn({ map: T, transparent: !0, opacity: 0.46, depthWrite: !1, blending: 2 })));
    return Ot.scale.set(2.4 * D, 2.4 * D, 1), G.add(Z, it, _t, Ut, Ot), { group: G, ringA: _t, ringB: Ut };
  };
  ct({ id: "origin", label: "The Origin", subtitle: "Identity & Ancient Tree", x: 0, y: 0, z: 0, radius: 22, color: "#3DE0A8" }, 18, 1.1);
  for (let _ = 0; _ < 9; _++) {
    const D = 15.2 - _ * 1.65, G = Math.sin(_ * 0.55) * 0.55, Z = new X(g(new we(1.05, 1.22, 0.14, 16)), Et);
    Z.position.set(G, 0.34, D), r.add(Z), _ % 2 === 1 && De(G + (_ % 4 === 1 ? -2.35 : 2.35), 0.28, D, _ === 5);
  }
  [
    { x: -5.8, z: 12.2, h: 7.4, s: 1.2 },
    { x: 5.9, z: 11.4, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 }
  ].forEach((_) => {
    const D = ug(_.h, _.s, ee, J, lt, g, t);
    D.position.set(_.x, 0.25, _.z), r.add(D);
  });
  const Ye = hg(g, m);
  Ye.position.set(-3.2, 0.3, 11.6), Ye.rotation.set(0.18, 0.56, -0.05), r.add(Ye);
  const on = new Nn("#FFE6A3", 2.2, 9, 1.6);
  on.position.set(-2.5, 1.45, 12.2), r.add(on);
  const _i = new X(
    g(new _n(2.4, 24)),
    m(new te({ map: P, transparent: !0, opacity: 0.26, depthWrite: !1, blending: 2 }))
  );
  _i.rotation.x = -Math.PI / 2, _i.position.set(-2.55, 0.36, 12), r.add(_i);
  const Os = v(
    jn(512, 224, (_, D, G) => {
      _.clearRect(0, 0, D, G);
      const Z = _.createLinearGradient(0, 0, 0, G);
      Z.addColorStop(0, "rgba(10, 24, 30, 0.88)"), Z.addColorStop(1, "rgba(6, 16, 22, 0.94)"), _.fillStyle = Z, _.beginPath(), _.roundRect(12, 12, D - 24, G - 24, 22), _.fill(), _.strokeStyle = "rgba(120, 220, 232, 0.45)", _.lineWidth = 2.5, _.beginPath(), _.roundRect(12, 12, D - 24, G - 24, 22), _.stroke(), _.fillStyle = "#E4F5FF", _.font = '600 26px "Space Grotesk", sans-serif', _.textAlign = "center", _.fillText("Welcome to the world", D / 2, 98), _.fillStyle = "#FFE6A3", _.fillText("behind my eyes.", D / 2, 140);
    })
  ), dn = new X(
    g(new Fe(2.75, 1.2)),
    m(new te({ map: Os, transparent: !0 }))
  );
  dn.position.set(4.15, 1.95, 10.6), dn.rotation.y = -0.34, r.add(dn);
  const Qe = new ye();
  Qe.position.set(0, 0.22, -2.5);
  const zs = new Bn([
    new b(0, -0.6, 0),
    new b(0.42, 3, 0.28),
    new b(-0.32, 6.8, -0.2),
    new b(0.18, 9.4, 0.1)
  ]), as = new X(g(new xn(zs, 22, 1.38, 16, !1)), ee);
  as.castShadow = t === "high", Qe.add(as), c.push({ x: 0, z: -2.5, radius: 1.75, minY: 0, maxY: 13 });
  for (let _ = 0; _ < 7; _++) {
    const D = _ / 7 * Math.PI * 2;
    Qe.add(new X(g(new xn(new Bn([
      new b(Math.cos(D) * 0.9, 1.65, Math.sin(D) * 0.9),
      new b(Math.cos(D) * 3.4, 0.42, Math.sin(D) * 3.4),
      new b(Math.cos(D) * 5.6, -0.45, Math.sin(D) * 5.6)
    ]), 10, 0.4, 8, !1)), ee)), Qe.add(new X(g(new xn(new Bn([
      new b(Math.cos(D) * 0.35, 7.2, Math.sin(D) * 0.35),
      new b(Math.cos(D) * 2.8, 9.2 + _ % 2 * 0.8, Math.sin(D) * 2.8),
      new b(Math.cos(D) * 4.5, 10.9 + _ % 3 * 0.5, Math.sin(D) * 4.5)
    ]), 10, 0.24, 8, !1)), ee));
  }
  Nc(Qe, 9.2, 8.8, 4.4, t === "low" ? 75 : t === "medium" ? 120 : 175, J, lt);
  for (let _ = 0; _ < 3; _++) {
    const D = new X(g(new Fe(5.5 + _ * 2, 24)), mt);
    D.position.set(-4 + _ * 4.2, 8.5, -1.5 + _ * 1.4), D.rotation.set(0.18, 0.35 - _ * 0.25, -0.34), Qe.add(D);
  }
  const zn = t === "low" ? 180 : t === "medium" ? 380 : 620, ei = new Float32Array(zn * 3), bn = new Float32Array(zn * 3), ks = [new ht("#E4F5FF"), new ht("#FFE6A3"), new ht("#3DE0A8")];
  for (let _ = 0; _ < zn; _++) {
    const D = Math.random() * Math.PI * 2, G = 1.6 + Math.random() * 8.4;
    ei[_ * 3] = Math.cos(D) * G, ei[_ * 3 + 1] = 4.6 + Math.random() * 8.6, ei[_ * 3 + 2] = Math.sin(D) * G;
    const Z = ks[_ % 3];
    bn[_ * 3] = Z.r, bn[_ * 3 + 1] = Z.g, bn[_ * 3 + 2] = Z.b;
  }
  const xi = g(new Se());
  xi.setAttribute("position", new be(ei, 3)), xi.setAttribute("color", new be(bn, 3));
  const Gs = new bs(xi, m(new Ps({ size: 0.4, map: R, vertexColors: !0, transparent: !0, opacity: 0.9, depthWrite: !1, blending: 2 })));
  Qe.add(Gs);
  const Mi = new Nn("#3DE0A8", 2.8, 30, 1.4);
  Mi.position.set(0, 6.2, 2.2), Qe.add(Mi), r.add(Qe), h.push({ id: "origin-tree", label: "The Ancient Tree", prompt: "Commune with The Origin", x: 0, y: 1.8, z: 1.5, radius: 6.2, type: "origin-tree", active: !0 });
  const kn = new ye();
  kn.position.set(-10.8, 2.6, -1.6), kn.rotation.y = 0.85, kn.add(new X(g(new Oe(2.15, 0.16, 12, 48)), Ct)), kn.add(new X(g(new Oe(2.02, 0.04, 10, 48)), Ft));
  const E = v(
    jn(512, 512, (_, D, G) => {
      const Z = _.createRadialGradient(D / 2, G * 0.42, 18, D / 2, G / 2, D * 0.52);
      Z.addColorStop(0, "#FFE6A3"), Z.addColorStop(0.28, "#3DE0A8"), Z.addColorStop(0.65, "#123A42"), Z.addColorStop(1, "#08121A"), _.fillStyle = Z, _.fillRect(0, 0, D, G);
    })
  );
  kn.add(new X(g(new _n(1.98, 40)), m(new te({ map: E })))), r.add(kn), h.push({ id: "alt-mirror", label: "The Memory Window", prompt: "Peer into the other dusk", x: -10.8, y: 1.8, z: -1.6, radius: 4.6, type: "mirror", active: !0 }), ct({ id: "archive", label: "The Archive", subtitle: "Projects & Portals", x: -42, y: 3.5, z: -24, radius: 16.5, color: "#78DCE8" }, 15, 2.4), le("br-origin-archive", -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);
  const U = s?.projects ?? [], H = new bm();
  U.forEach((_, D) => {
    const G = Math.max(U.length - 1, 1), Z = Math.PI * 0.16 + D / G * Math.PI * 0.68, it = -42 - Math.cos(Z) * 9.8, _t = -24 - Math.sin(Z) * 9.2, Ut = 5.8 + D % 2 * 0.35, Ot = new ye();
    Ot.position.set(it, Ut, _t), Ot.lookAt(-42, Ut, -24);
    const O = _.accent || "#78DCE8";
    Ot.add(new X(g(new _e(5.32, 3.32, 0.16)), Ct)), Ot.add(new X(g(new _e(5.2, 3.2, 0.18)), m(new te({ color: O, transparent: !0, opacity: 0.45 }))));
    const Wt = m(new te({ color: "#101829" })), de = _.desktopWebp || _.desktopFallback;
    de && H.load(de.startsWith("http") ? de : `${i}${de}`, (He) => {
      He.colorSpace = Re, Wt.map = He, Wt.color.set("#FFFFFF"), Wt.needsUpdate = !0, u.push(He);
    }, void 0, () => {
    });
    const Le = new X(g(new Fe(5.06, 3.06)), Wt);
    Le.position.z = 0.1, Ot.add(Le);
    const fn = v(jn(512, 80, (He, ms, yn) => {
      He.fillStyle = "rgba(8,18,26,0.92)", He.fillRect(0, 0, ms, yn), He.strokeStyle = O, He.lineWidth = 3, He.strokeRect(2, 2, ms - 4, yn - 4), He.fillStyle = "#E4F5FF", He.font = '600 28px "Space Grotesk", sans-serif', He.textAlign = "center", He.fillText(_.title, ms / 2, 50);
    })), pn = new X(g(new Fe(3.4, 0.56)), m(new te({ map: fn })));
    pn.position.set(0, -2.18, 0.1), Ot.add(pn);
    const Wn = new X(g(new we(0.24, 0.62, 1.6, 12)), Ct);
    Wn.position.set(0, -2.52, -0.22), Ot.add(Wn);
    const sr = new X(g(new _e(2.2, 0.14, 0.16)), Ct);
    sr.position.set(0, -1.73, -0.14), Ot.add(sr), r.add(Ot);
    const Di = new X(g(new _n(3.4, 24)), m(new te({ map: R, color: O, transparent: !0, opacity: 0.16, depthWrite: !1, blending: 2 })));
    Di.rotation.x = -Math.PI / 2, Di.position.set(it, 3.92, _t), r.add(Di), h.push({ id: `proj-${_.id}`, label: _.title, prompt: `Inspect ${_.title}`, x: it, y: 4.5, z: _t, radius: 4.8, type: "project", payload: { project: _ }, active: !0 });
  }), ct({ id: "archive-spire", label: "Archive Spire", subtitle: "High Pedestal", x: -50.5, y: 7.4, z: -38, radius: 3.4, color: "#FFE6A3" }, 9, 4.1), le("br-archive-spire", -46.5, 3.8, -32, -49.5, 7.5, -36.5, 3, 2.4), ct({ id: "workshop", label: "The Workshop", subtitle: "Creative Laboratory", x: 40, y: 2.5, z: -22, radius: 16, color: "#3DE0A8" }, 15, 3.7), le("br-origin-workshop", 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6), [-4.5, 0, 4.5].forEach((_, D) => {
    const G = v($m(D)), Z = new X(g(new _e(3.85, 2.4, 0.1)), Ct);
    Z.position.set(40 + _, 5.2 + (D === 1 ? 0.3 : 0), -25.6 + Math.abs(_) * 0.25), Z.rotation.y = -_ * 0.09;
    const it = new X(g(new Fe(3.68, 2.24)), m(new te({ map: G })));
    it.position.z = 0.06, Z.add(it), r.add(Z);
  });
  const W = new X(g(new _e(6.4, 0.18, 2.6)), m(new Wl({ color: "#1B3440", roughness: 0.18, metalness: 0.55, transparent: !0, opacity: 0.85 })));
  W.position.set(40, 3.7, -21.8), r.add(W);
  const N = new X(g(new we(0.28, 0.65, 1.05, 12)), Ct);
  N.position.set(40, 3.12, -21.8), r.add(N);
  const ot = v(jn(512, 192, (_, D, G) => {
    _.fillStyle = "#0D1724", _.fillRect(0, 0, D, G);
    for (let Z = 0; Z < 5; Z++) for (let it = 0; it < 14; it++)
      _.fillStyle = (Z + it) % 7 === 0 ? "#3DE0A8" : (Z + it) % 5 === 0 ? "#FFE6A3" : "#263848", _.fillRect(20 + it * 34, 22 + Z * 30, 26, 22);
  })), vt = new X(g(new _e(4.6, 0.12, 1.75)), m(new Ce({ map: ot, emissive: "#183C42", emissiveMap: ot, emissiveIntensity: 0.55, roughness: 0.42 })));
  vt.position.set(40, 3.85, -21.8), r.add(vt);
  const bt = (s?.techStack ?? [
    { id: "react", name: "React", role: "UI" },
    { id: "ts", name: "TS", role: "Types" },
    { id: "css", name: "CSS3", role: "Motion" },
    { id: "js", name: "JS", role: "Core" },
    { id: "vite", name: "Vite", role: "Build" },
    { id: "git", name: "Git", role: "Ship" }
  ]).slice(0, 6), Tt = new ye();
  Tt.position.set(40, 3.4, -25.4), bt.forEach((_, D) => {
    const G = (D - (bt.length - 1) * 0.5) * 2.4, Z = v(jn(220, 72, (_t, Ut, Ot) => {
      _t.fillStyle = "rgba(8, 20, 30, 0.85)", _t.beginPath(), _t.roundRect(4, 4, Ut - 8, Ot - 8, 16), _t.fill(), _t.strokeStyle = D % 2 ? "rgba(255,230,163,0.55)" : "rgba(61,224,168,0.55)", _t.lineWidth = 3, _t.stroke(), _t.fillStyle = "#E4F5FF", _t.font = '600 24px "Space Grotesk", sans-serif', _t.textAlign = "center", _t.fillText(_.name, Ut / 2, 44);
    })), it = new X(g(new Fe(1.9, 0.62)), m(new te({ map: Z, transparent: !0, side: 2 })));
    it.position.set(G, 4.3 + D % 2 * 0.45, -2.2 - Math.abs(G) * 0.12), Tt.add(it);
  }), r.add(Tt), h.push({ id: "workshop-console", label: "The Workshop", prompt: "Explore Skills & Services", x: 40, y: 3.4, z: -21.8, radius: 5.5, type: "workshop", active: !0 });
  const It = new ye();
  It.position.set(55.5, 7.6, -26.5), It.rotation.y = -0.9;
  const Vt = v(jn(512, 512, (_, D, G) => {
    const Z = D / 2, it = G / 2;
    _.fillStyle = "#091420", _.beginPath(), _.arc(Z, it, 240, 0, Math.PI * 2), _.fill(), _.strokeStyle = "rgba(255,230,163,0.4)", _.lineWidth = 3, _.beginPath(), _.arc(Z, it, 145, 0, Math.PI * 2), _.stroke(), _.strokeStyle = "#FFE6A3", _.lineWidth = 10, _.beginPath(), _.arc(Z, it, 236, 0, Math.PI * 2), _.stroke(), _.fillStyle = "#E4F5FF", _.font = "700 34px Georgia, serif", _.textAlign = "center", _.textBaseline = "middle", ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((_t, Ut) => {
      const Ot = Ut / 12 * Math.PI * 2 - Math.PI / 2;
      _.fillText(_t, Z + Math.cos(Ot) * 185, it + Math.sin(Ot) * 185);
    });
  }));
  It.add(new X(g(new _n(2.6, 40)), m(new te({ map: Vt, side: 2 })))), It.add(new X(g(new Oe(2.65, 0.14, 12, 48)), Ft));
  const At = new X(g(new Oe(3.2, 0.04, 8, 48)), kt);
  It.add(At);
  const Jt = new X(g(new _e(0.11, 1.9, 0.06)), m(new te({ color: "#FFE6A3" })));
  Jt.geometry.translate(0, 0.8, 0), Jt.position.z = 0.08;
  const he = new X(g(new _e(0.14, 1.25, 0.06)), kt);
  he.geometry.translate(0, 0.5, 0), he.position.z = 0.1, It.add(Jt, he);
  const pe = new Nn("#FFE6A3", 2.2, 16, 1.5);
  pe.position.set(0, 0, 2.2), It.add(pe), r.add(It), h.push({ id: "backwards-clock", label: "Chrono-Reverse Dial", prompt: "Observe the backwards clock", x: 55.5, y: 5, z: -26.5, radius: 7.2, type: "clock", active: !0 }), ct({ id: "workshop-spire", label: "Clock Spire", subtitle: "Floating Shard", x: 55.5, y: 4, z: -26.5, radius: 3.4, color: "#FFE6A3" }, 8, 5.2), le("br-workshop-spire", 49.8, 2.8, -24.5, 53.8, 4.1, -26, 2, 2.6), ct({ id: "wishing-well", label: "The Wishing Well", subtitle: "Send a Message to the Sky", x: 0, y: 1.5, z: -56, radius: 14, color: "#FFE6A3" }, 14, 6.3), le("br-origin-well", 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);
  const Te = new ye();
  Te.position.set(0, 1.85, -56);
  const ie = new X(g(new we(2.6, 2.95, 1.6, 20, 1, !0)), ut);
  ie.position.y = 0.8;
  const Rt = new X(g(new Oe(2.65, 0.34, 12, 32)), Et);
  Rt.rotation.x = Math.PI / 2, Rt.position.y = 1.62;
  const tn = new X(g(new _n(2.55, 32)), K);
  tn.rotation.x = -Math.PI / 2, tn.position.y = 1.52;
  const ne = new X(g(new we(0.08, 0.08, 5.2, 8)), ee);
  ne.rotation.z = Math.PI / 2, ne.position.y = 4.6;
  const je = new X(g(new we(0.025, 0.025, 2.1, 6)), Ft);
  je.position.y = 3.55;
  const An = new X(g(new we(0.32, 0.24, 0.48, 10)), ee);
  An.position.y = 2.4, Te.add(ie, Rt, tn, ne, je, An), [-2.5, 2.5].forEach((_) => {
    const D = new X(g(new we(0.24, 0.28, 3.8, 10)), Et);
    D.position.set(_, 3.3, 0), Te.add(D);
  });
  const Ge = new X(g(new ts(4.1, 2.1, 6)), Ct);
  Ge.position.y = 5.6, Te.add(Ge);
  const Gn = new Nn("#78DCE8", 4.5, 24, 1.3);
  Gn.position.y = 2.8, Te.add(Gn);
  const me = new Nn("#FFE6A3", 2.2, 18, 1.4);
  me.position.set(0, 4.4, 2.4), Te.add(me), r.add(Te);
  const en = [];
  for (let _ = 0; _ < 6; _++) {
    const D = new X(g(new we(0.2, 0.16, 0.36, 8)), m(new te({ color: "#FFE6A3", transparent: !0, opacity: 0.82 }))), G = _ / 6 * Math.PI * 2, Z = Math.cos(G) * (5.2 + _ % 2 * 1.4), it = -56 + Math.sin(G) * (5.2 + _ % 2 * 1.4);
    D.position.set(Z, 3.5 + _ * 1.4, it), r.add(D), en.push({ mesh: D, baseX: Z, baseZ: it, offset: _ * 1.1, speed: 0.55 + Math.random() * 0.4 });
  }
  c.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 }), h.push({ id: "wishing-well", label: "The Wishing Well", prompt: "Leave a wish (Email / Brief)", x: 0, y: 2.8, z: -56, radius: 5.5, type: "wishing-well", active: !0 }), ct({ id: "waterfall-ledge", label: "Misty Waterfall", subtitle: "Something Hides Behind It", x: -24, y: 2, z: -48, radius: 9.2, color: "#78DCE8" }, 12, 7.8), le("br-origin-wf", -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3);
  const Cn = new X(g(rc(4.4, 3.4)), Pt);
  Cn.scale.set(1.85, 0.34, 0.9), Cn.position.set(-24, 2.15, -50.2), r.add(Cn);
  const $e = new X(g(new Fe(10.8, 26.2)), st);
  $e.position.set(-24, -10.8, -50.4);
  const ln = new X(g(new Fe(8.6, 26.2)), st);
  ln.position.set(-24, -10.8, -51.1), ln.rotation.y = 0.08;
  const cn = new ui(m(new Jn({ map: T, transparent: !0, opacity: 0.5, depthWrite: !1, blending: 2 })));
  cn.position.set(-24, -10.5, -49.5), cn.scale.set(24, 15, 1);
  const yi = new X(g(new _n(6.2, 36)), K);
  yi.rotation.x = -Math.PI / 2, yi.position.set(-24, 2.38, -46.8), r.add($e, ln, cn, yi), ct({ id: "hidden-grotto", label: "Hidden Grotto", subtitle: "Behind the Waterfall", x: -24, y: 2.1, z: -57.5, radius: 5.8, color: "#FFE6A3" }, 10, 8.5), zt("wf-pass", -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, !0, "#253642");
  const lo = new Nn("#3DE0A8", 3.4, 20, 1.4);
  lo.position.set(-24, 4.2, -57.5), r.add(lo);
  const Xr = new X(g(new Oe(4.9, 1.15, 12, 28, Math.PI)), Pt);
  Xr.position.set(-24, 2.6, -59.2), Xr.scale.set(1, 0.92, 1.4), r.add(Xr);
  for (let _ = 0; _ < 6; _++) {
    const D = _ / 6 * Math.PI * 2, G = new X(g(new we(0.05, 0.08, 0.45, 6)), m(new te({ color: "#CFE8F2" }))), Z = new X(g(new qe(0.24, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5)), m(new te({ color: _ % 2 ? "#3DE0A8" : "#78DCE8" })));
    G.position.set(-24 + Math.cos(D) * 3.1, 2.42, -57.5 + Math.sin(D) * 3.1), Z.position.set(G.position.x, 2.62, G.position.z), r.add(G, Z);
  }
  ct({ id: "unknown", label: "The Unknown", subtitle: "Sanctuary Behind the Mist", x: 0, y: 9.5, z: -108, radius: 17, color: "#78DCE8" }, 20, 9.2), le("br-well-unknown", 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);
  const qr = [];
  for (let _ = 0; _ < 6; _++) {
    const D = _ / 6, G = (_ + 0.85) / 6;
    qr.push({ ...zt(`quantum-${_}`, -42 + 26 * D, 4 + 5.7 * D, -38 - 58 * D, -42 + 26 * G, 4 + 5.7 * G, -38 - 58 * G, 3, !1, "#2E4354"), visibleAlpha: 0 });
  }
  const ni = new ye();
  ni.position.set(0, 9.8, -108.5);
  const co = new X(g(new _e(11.6, 0.55, 4.4)), ut);
  co.position.set(0, 0.28, 0.8);
  const Yr = new X(g(new _e(1.7, 9.2, 1.7)), ut);
  Yr.position.set(-3.6, 4.6, 0);
  const ho = Yr.clone();
  ho.position.x = 3.6;
  const uo = new X(g(new _e(10.2, 1.9, 2.2)), ut);
  uo.position.set(0, 9.3, 0);
  const $r = new X(g(new _e(0.14, 8.6, 0.14)), kt);
  $r.position.set(-2.72, 4.5, 0.86);
  const fo = $r.clone();
  fo.position.x = 2.72;
  const Vs = new X(g(new _e(0.28, 8.2, 0.65)), Ft);
  Vs.position.set(0, 4.1, 0.08), ni.add(co, Yr, ho, uo, $r, fo, Vs), [-5.6, 5.6].forEach((_) => {
    De(_, 9.8, -106.4, !0);
  });
  const po = m(new Ce({ color: "#1F2F42", emissive: "#102438", emissiveIntensity: 0.4, roughness: 0.52, metalness: 0.5 })), Si = new X(g(new _e(2.8, 8.2, 0.55)), po);
  Si.position.set(-1.4, 4.1, 0);
  const wi = new X(g(new _e(2.8, 8.2, 0.55)), po);
  wi.position.set(1.4, 4.1, 0), ni.add(Si, wi);
  const Kr = [];
  for (let _ = 0; _ < 5; _++) {
    const D = (_ - 2) * 0.38 + Math.PI * 0.5, G = new X(
      g(new Ji(0.38, 1)),
      m(new Ce({ color: "#283A4A", emissive: "#3DE0A8", emissiveIntensity: e.length > _ ? 1.8 : 0.1, roughness: 0.18 }))
    );
    G.position.set(Math.cos(D) * 3.8, 7.6 + Math.sin(D) * 2.1, 1.15), ni.add(G), Kr.push(G);
  }
  const os = new Nn("#78DCE8", n ? 4.8 : 2.8, 34, 1.3);
  os.position.set(0, 5.2, 4.2), ni.add(os);
  for (let _ = 0; _ < 4; _++) {
    const D = new ui(m(new Jn({ map: St, color: "#78DCE8", transparent: !0, opacity: 0.34, depthWrite: !1 })));
    D.position.set((_ - 1.5) * 4.2, 1.4, 2.2 + _ % 2 * 1.4), D.scale.set(10, 4.2, 1), ni.add(D);
  }
  r.add(ni);
  const mo = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  n ? Vs.visible = !1 : c.push(mo), h.push({ id: "unknown-door", label: "The Locked Iris Gate", prompt: "Inspect the 5-Socket Seal", x: 0, y: 11.2, z: -106.5, radius: 5.5, type: "unknown-door", active: !n });
  const ii = new ye();
  ii.position.set(0, 9.8, -118);
  const go = new X(g(new we(5.2, 5.6, 0.45, 36)), ut);
  go.position.y = 0.22;
  const vo = new X(g(new we(3.6, 4, 0.45, 36)), Et);
  vo.position.y = 0.65;
  const Zr = new X(g(new we(0.14, 0.22, 1.5, 10)), Ft);
  Zr.position.set(-2.7, 1.58, 0);
  const _o = Zr.clone();
  _o.position.x = 2.7;
  const xo = new X(g(new _n(3.05, 48)), xt);
  xo.position.y = 5.45;
  const jr = new X(g(new Oe(2.8, 0.08, 12, 64)), Ft);
  jr.position.y = 5.45;
  const Hs = new X(g(new Oe(3.25, 0.055, 12, 64)), kt);
  Hs.position.y = 5.45, Hs.rotation.x = Math.PI * 0.42;
  const Ws = new X(g(new Oe(3.62, 0.042, 10, 64)), Ft);
  Ws.position.y = 5.45, Ws.rotation.y = Math.PI * 0.35;
  const Mo = new Nn("#3DE0A8", 4, 26, 1.3);
  Mo.position.y = 5.45, ii.add(go, vo, Zr, _o, xo, jr, Hs, Ws, Mo), ii.visible = n, r.add(ii), h.push({ id: "sanctuary-core", label: "Heart of the Iris", prompt: "Awaken the Universe (Secret Ending)", x: 0, y: 11.4, z: -115.5, radius: 5.5, type: "sanctuary-core", active: n }), ct({ id: "astronaut-ledge", label: "Outer Drift Ledge", subtitle: "Quiet Orbit", x: 46, y: 4.5, z: -2, radius: 5.2, color: "#78DCE8" }, 10, 10.4), le("br-workshop-astro", 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);
  const ls = new ye();
  ls.position.set(46.2, 7.6, -2);
  const Xs = m(new Ce({ color: "#DDE8F2", roughness: 0.42, metalness: 0.25 })), Bc = new X(g(new Fs(0.55, 0.9, 6, 12)), Xs), yo = new X(g(new qe(0.52, 18, 16)), Xs);
  yo.position.y = 1.08;
  const Jr = new X(g(new qe(0.42, 20, 16)), m(new Ce({ color: "#0A2538", emissive: "#3DE0A8", emissiveIntensity: 0.85, roughness: 0.08, metalness: 0.96 })));
  Jr.position.set(0, 1.09, 0.28), Jr.scale.set(0.95, 0.78, 0.82);
  const So = new X(g(new qe(0.08, 8, 8)), m(new te({ color: "#FFE6A3" })));
  So.position.set(0, 0.3, 0.56);
  const wo = new X(g(new _e(0.75, 0.95, 0.42)), Ct);
  wo.position.set(0, 0.15, -0.58);
  const qs = new X(g(new Fs(0.18, 0.65, 5, 8)), Xs);
  qs.position.set(-0.26, -0.95, 0.1), qs.rotation.x = 0.25;
  const Qr = qs.clone();
  Qr.position.x = 0.26, Qr.rotation.x = -0.18;
  const Ys = new X(g(new Fs(0.15, 0.58, 5, 8)), Xs);
  Ys.position.set(-0.72, 0.28, 0.18), Ys.rotation.z = 0.62;
  const ta = Ys.clone();
  ta.position.x = 0.72, ta.rotation.z = -0.45;
  const ea = new X(g(new Oe(0.46, 0.065, 8, 20)), Ft);
  ea.rotation.x = Math.PI / 2, ea.position.y = 0.72;
  const Eo = new X(g(new we(0.015, 0.015, 0.9, 6)), Ct);
  Eo.position.set(-0.28, 1.02, -0.58);
  const To = new X(g(new qe(0.065, 8, 8)), m(new te({ color: "#FFE6A3" })));
  To.position.set(-0.28, 1.48, -0.58);
  const na = new X(g(new Oe(1.15, 0.02, 8, 36)), kt);
  na.position.set(-0.28, 1.48, -0.58), na.rotation.x = Math.PI * 0.35;
  const ia = new X(g(new Oe(1.75, 0.015, 8, 36)), m(new te({ color: "#3DE0A8", transparent: !0, opacity: 0.48 })));
  ia.position.set(-0.28, 1.48, -0.58), ia.rotation.x = Math.PI * 0.35;
  const bo = new Nn("#78DCE8", 3.4, 14, 1.4);
  bo.position.set(0.8, 1.4, 2.2), ls.add(Bc, yo, Jr, ea, So, wo, Eo, To, na, ia, qs, Qr, Ys, ta, bo), r.add(ls), h.push({ id: "floating-astronaut", label: "The Drifting Astronaut", prompt: "Listen to the radio signal", x: 46.2, y: 6.2, z: -2, radius: 6.2, type: "astronaut", active: !0 });
  const Rn = [new b(14.2, 0.35, 6.2), new b(-15.5, 0.35, 7.4), new b(31, 2.8, -14.5)], Vn = new ye();
  Vn.position.copy(Rn[0]), Vn.rotation.y = -0.85;
  const Ao = new X(g(new _e(2.35, 3.8, 0.24)), Ft);
  Ao.position.y = 1.9;
  const Co = new X(g(new _e(1.75, 3.3, 0.28)), Ct);
  Co.position.y = 1.85, Vn.add(Ao, Co), r.add(Vn);
  const cs = { id: "shifting-door", label: "The Restless Door", prompt: "Step closer to the shifting door", x: Rn[0].x, y: Rn[0].y + 1.5, z: Rn[0].z, radius: 4, type: "shifting-door", active: !0 };
  h.push(cs);
  const Oc = [
    { id: "frag-origin", x: -3.4, y: 1.9, z: -3.8, hex: "#3DE0A8" },
    { id: "frag-archive", x: -50.5, y: 9.2, z: -38, hex: "#78DCE8" },
    { id: "frag-waterfall", x: -24, y: 3.8, z: -57.5, hex: "#78DCE8" },
    { id: "frag-workshop", x: 52.8, y: 5.4, z: -21.8, hex: "#FFE6A3" },
    { id: "frag-astronaut", x: 48.2, y: 6, z: -1.4, hex: "#3DE0A8" }
  ], hs = /* @__PURE__ */ new Map();
  Oc.forEach((_) => {
    const D = e.includes(_.id), G = ce(_.hex, 0.92);
    G.group.position.set(_.x, _.y, _.z), G.group.visible = !D, r.add(G.group), hs.set(_.id, { id: _.id, group: G.group, ringA: G.ringA, ringB: G.ringB, baseY: _.y, collected: D }), h.push({ id: _.id, label: Is[_.id]?.name ?? "Iris Fragment", prompt: `Collect ${Is[_.id]?.name ?? "Iris Fragment"}`, x: _.x, y: _.y, z: _.z, radius: 3.5, type: "fragment", payload: { fragmentId: _.id }, active: !D });
  });
  const Ro = [];
  for (let _ = 0; _ < 30; _++) {
    const D = _ / 30 * Math.PI * 2 + _ * 0.4, G = 42 + Math.random() * 84;
    let Z = Math.cos(D) * G, it = -34 + Math.sin(D) * G;
    Math.abs(Z + 24) < 12 && it > -62 && it < -28 && (Z += 18);
    const _t = -6 + Math.random() * 30, Ut = new X(g(rc(0.9 + Math.random() * 1.9, _ * 1.7)), Pt);
    Ut.position.set(Z, _t, it), Ut.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), r.add(Ut), Ro.push({ mesh: Ut, baseY: _t, phase: Math.random() * 6.28 });
  }
  const us = t === "low" ? 1800 : t === "medium" ? 3800 : 6800, $s = g(new Fe(0.11, 0.56, 1, 3));
  $s.translate(0, 0.28, 0);
  const Ks = $s.attributes.position;
  for (let _ = 0; _ < Ks.count; _++) Ks.setX(_, Ks.getX(_) * (1 - Ks.getY(_) / 0.56 * 0.85));
  const Po = new Float32Array(us);
  for (let _ = 0; _ < us; _++) Po[_] = Math.random();
  $s.setAttribute("aSeed", new $a(Po, 1));
  const Zs = new Ec($s, et, us), ds = new Ae(), js = new ht();
  let sa = 0;
  const Js = a.filter((_) => ["origin", "archive", "workshop", "wishing-well", "unknown"].includes(_.id)), zc = Math.floor(us / Js.length), kc = (_, D) => Math.abs(_) < 1.85 && D > 0.2 && D < 16.8 || Math.hypot(_ - 0, D + 56) < 3.4 || Math.hypot(_ - 0, D + 118) < 5.9 || Math.abs(_) < 4.5 && D < -106.5 && D > -110.5 || Math.hypot(_ - 55.5, D + 26.5) < 2.2;
  Js.forEach((_) => {
    for (let D = 0; D < zc && sa < us; D++) {
      const G = Math.random() * Math.PI * 2, Z = Math.sqrt(Math.random()) * (_.radius - 1.3), it = _.x + Math.cos(G) * Z, _t = _.z + Math.sin(G) * Z;
      if (kc(it, _t)) continue;
      ds.position.set(it, _.y + Math.cos(Z / _.radius * Math.PI * 0.5) * 0.35, _t), ds.rotation.set(0, Math.random() * Math.PI, 0);
      const Ut = 0.72 + Math.random() * 0.78;
      ds.scale.set(Ut, Ut, Ut), ds.updateMatrix(), Zs.setMatrixAt(sa++, ds.matrix);
    }
  }), Zs.count = sa, Zs.instanceMatrix.needsUpdate = !0, r.add(Zs);
  const Hn = t === "low" ? 950 : t === "medium" ? 2e3 : 3200, Qs = new Float32Array(Hn * 3), tr = new Float32Array(Hn * 3), Do = new Float32Array(Hn), Lo = new Float32Array(Hn), Fo = ["#E4F5FF", "#FFE6A3", "#78DCE8", "#3DE0A8"];
  let Ve = 0;
  const Io = (_, D, G, Z, it) => {
    Qs[Ve * 3] = _, Qs[Ve * 3 + 1] = D, Qs[Ve * 3 + 2] = G, js.set(Z), tr[Ve * 3] = js.r, tr[Ve * 3 + 1] = js.g, tr[Ve * 3 + 2] = js.b, Do[Ve] = Math.random(), Lo[Ve] = it, Ve++;
  }, Uo = Math.floor(Hn * 0.44);
  for (let _ = 0; _ < Uo && Ve < Hn; _++) {
    const D = 18 - Math.random() * 22, Z = (Math.random() < 0.5 ? -1 : 1) * (1.1 + Math.pow(Math.random(), 0.7) * 9.5), it = Math.min(1, Math.hypot(Z, D) / 22);
    Io(Z, Math.cos(it * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.22, D, Fo[_ % 4], 0.42 + Math.random() * 0.5);
  }
  Js.forEach((_) => {
    const D = Math.floor((Hn - Uo) / Js.length);
    for (let G = 0; G < D && Ve < Hn; G++) {
      const Z = Math.random() * Math.PI * 2, it = 1.6 + Math.sqrt(Math.random()) * (_.radius - 2.2);
      Io(_.x + Math.cos(Z) * it, _.y + Math.cos(it / _.radius * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.2, _.z + Math.sin(Z) * it, Fo[(G + Ve) % 4], 0.42 + Math.random() * 0.48);
    }
  });
  const fs = g(new Se());
  fs.setAttribute("position", new be(Qs.subarray(0, Ve * 3), 3)), fs.setAttribute("aColor", new be(tr.subarray(0, Ve * 3), 3)), fs.setAttribute("aSeed", new be(Do.subarray(0, Ve), 1)), fs.setAttribute("aSize", new be(Lo.subarray(0, Ve), 1)), r.add(new bs(fs, $));
  const ra = g(new Fe(0.32, 0.32));
  ra.translate(0.16, 0, 0);
  const No = [], Bo = t === "low" ? 14 : 26;
  for (let _ = 0; _ < Bo; _++) {
    const D = _ === 0, G = new ye(), Z = m(new te({ map: C, color: D ? "#FFE6A3" : _ % 2 ? "#78DCE8" : "#3DE0A8", side: 2, transparent: !0, opacity: D ? 0.96 : 0.82, depthWrite: !1 })), it = new X(ra, Z), _t = new X(ra, Z);
    if (_t.scale.x = -1, G.add(_t, it), D) {
      const Ot = new ui(m(new Jn({ map: P, transparent: !0, opacity: 0.45, depthWrite: !1, blending: 2 })));
      Ot.scale.set(0.85, 0.85, 1), G.add(Ot), G.scale.setScalar(1.18);
    }
    const Ut = D ? new b(0.35, 2, 12.2) : _ > Bo * 0.65 ? new b((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new b((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    G.position.copy(Ut), r.add(G), No.push({ group: G, leftWing: _t, rightWing: it, origin: Ut, pos: Ut.clone(), scatterVel: new b(), phase: Math.random() * 6.28, speed: 0.36 + Math.random() * 0.45, radius: 1.8 + Math.random() * 3.8, isGuide: D });
  }
  const ps = t === "low" ? 140 : t === "medium" ? 260 : 400, er = new Float32Array(ps * 3), Ei = new Float32Array(ps * 3), nr = new Float32Array(ps * 3);
  for (let _ = 0; _ < ps; _++) {
    const D = (Math.random() - 0.5) * 110, G = 0.8 + Math.random() * 14, Z = -34 + (Math.random() - 0.5) * 120;
    er[_ * 3] = Ei[_ * 3] = D, er[_ * 3 + 1] = Ei[_ * 3 + 1] = G, er[_ * 3 + 2] = Ei[_ * 3 + 2] = Z;
    const it = _ % 3 === 0 ? new ht("#FFE6A3") : _ % 2 === 0 ? new ht("#3DE0A8") : new ht("#E4F5FF");
    nr[_ * 3] = it.r, nr[_ * 3 + 1] = it.g, nr[_ * 3 + 2] = it.b;
  }
  const ir = g(new Se());
  ir.setAttribute("position", new be(er, 3)), ir.setAttribute("color", new be(nr, 3)), r.add(new bs(ir, m(new Ps({ size: 0.45, map: P, vertexColors: !0, transparent: !0, opacity: 0.8, depthWrite: !1, blending: 2 }))));
  const Oo = [], Gc = (_ = 1) => {
    for (let D = 0; D < Math.min(3, Math.max(1, _)); D++) {
      const G = new X(g(new Ji(0.38, 1)), m(new te({ color: D % 2 ? "#FFE6A3" : "#E4F5FF" }))), Z = new b(0, 3.6, -56), it = new b((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      G.position.copy(Z), r.add(G), Oo.push({ mesh: G, startPos: Z, targetPos: it, progress: -D * 0.12, settled: !1 });
    }
  };
  let Ti = n ? 1 : 0, zo = !1, si = 0, aa = 0, ko = 0, bi = e.length / 5, Ai = 0, Ci = 0, Pn = 0;
  const oa = (_) => {
    bi = Math.max(0, Math.min(1, _)), V.uniforms.uFragmentRatio.value = bi, k.uniforms.uFragmentRatio.value = bi, B.material.opacity = 0.18 + bi * 0.18;
  };
  oa(bi);
  const Vc = (_) => {
    const D = hs.get(_);
    D && (D.collected = !0, D.group.visible = !1);
    const G = h.find((it) => it.id === _);
    G && (G.active = !1);
    const Z = Array.from(hs.values()).filter((it) => it.collected).length;
    oa(Z / 5), Ai = 1, Kr.forEach((it, _t) => {
      const Ut = it.material;
      Ut.emissiveIntensity = _t < Z ? 2.1 : 0.1, Ut.color.set(_t < Z ? "#3DE0A8" : "#283A4A");
    });
  }, Hc = (_, D, G = 1) => {
    q.uniforms.uRipples.value[aa].set(_, D, ko, G), aa = (aa + 1) % 4;
  }, Wc = (_) => {
    const D = Math.max(0, Math.min(1, _));
    [V, k, q, et, st, $, xt].forEach((it) => {
      it.uniforms.uDesaturate && (it.uniforms.uDesaturate.value = D);
    }), $.uniforms.uCollapse.value = D;
    const G = Dt.attributes.position, Z = D * D;
    for (let it = 0; it < Ne; it++)
      G.setXYZ(it, Gt[it * 3] * (1 - Z), Gt[it * 3 + 1] + (14 - Gt[it * 3 + 1]) * Z, Gt[it * 3 + 2] + (-45 - Gt[it * 3 + 2]) * Z);
    G.needsUpdate = !0;
  }, Xc = (_) => {
    Pn = Math.max(0, Math.min(1, _)), $.uniforms.uAscend.value = Pn, o.forEach((D, G) => {
      if (G === 0) return;
      const Z = Pn * 18;
      D.group.position.set(
        D.base.x + D.dir.x * Z,
        D.base.y + Math.sin(Pn * Math.PI * 0.5 + G) * Pn * 12,
        D.base.z + D.dir.z * Z
      );
    }), dt.opacity = Math.max(0.14, 0.14 + Pn * 0.8), Zt.opacity = Math.max(0.24, 0.24 + Pn * 0.74), wt.scale.setScalar(1 + Pn * 1.45);
  }, qc = (_ = !0) => {
    zo = !0, ii.visible = !0, Vs.visible = !1;
    const D = c.indexOf(mo);
    D >= 0 && c.splice(D, 1);
    const G = h.find((it) => it.id === "unknown-door");
    G && (G.active = !1);
    const Z = h.find((it) => it.id === "sanctuary-core");
    Z && (Z.active = !0), _ || (Ti = 1, Si.visible = !1, wi.visible = !1), os.intensity = 5, os.color.set("#3DE0A8");
  }, Ri = { group: Vn, interactable: cs, spotIdx: 0, cooldown: 0 }, la = new b(), Pi = new b();
  return {
    root: r,
    islands: a,
    slabs: l,
    colliders: c,
    interactables: h,
    grassMat: et,
    skyMat: V,
    oceanMat: q,
    waterfallMat: st,
    flowerMat: $,
    fragments: hs,
    doorSockets: Kr,
    doorLeft: Si,
    doorRight: wi,
    sanctuaryGroup: ii,
    quantumSteps: qr,
    shiftingDoor: Ri,
    unknownGateLight: os,
    giantEyeWorldPos: j,
    update: (_, D, G, Z, it = 0) => {
      if (ko = _, [V, q, st, et, $, mt, xt, K].forEach((O) => {
        O.uniforms.uTime && (O.uniforms.uTime.value = _);
      }), et.uniforms.uPlayerPos.value.copy(G), $.uniforms.uPlayerPos.value.copy(G), Ai > 0 ? (Ai = Math.max(0, Ai - D * 0.55), Mi.intensity = 2.8 + Ai * 3.8, Kt.intensity = 1.85 + Ai * 0.85) : (Mi.intensity = 2.8 + Math.sin(_ * 0.8) * 0.25, Kt.intensity = 1.85 + bi * 0.35), A.rotation.y = _ * 5e-3, Q.opacity = 0.22 + Math.sin(_ * 0.7) * 0.12, Pn < 0.02) {
        const O = Math.max(0, Math.sin(_ * 0.14) - 0.35) / 0.65;
        dt.opacity = 0.04 + O * 0.14, Zt.opacity = 0.1 + O * 0.28;
      }
      wt.lookAt(G.x, Math.max(8, G.y), G.z);
      for (const O of jt) O.sprite.position.x = O.baseX + Math.sin(_ * 0.036 * O.speed + O.phase) * 14;
      for (const O of en) {
        const Wt = (_ * O.speed + O.offset) % 16;
        O.mesh.position.set(O.baseX + Math.sin(_ * 0.7 + O.offset) * 0.6, 3.2 + Wt, O.baseZ + Math.cos(_ * 0.6 + O.offset) * 0.6);
      }
      for (const O of nt)
        O.delay -= D, O.delay <= 0 && O.timer < 0 && (O.timer = 1.5, O.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35)), O.timer >= 0 && (O.timer -= D, O.mesh.position.addScaledVector(O.vel, D), O.mesh.material.opacity = Math.sin(O.timer / 1.5 * Math.PI) * 0.85, O.timer < 0 && (O.mesh.material.opacity = 0, O.delay = 7 + Math.random() * 11));
      for (const O of Ro)
        O.mesh.position.y = O.baseY + Math.sin(_ * 0.48 + O.phase) * 0.65, O.mesh.rotation.y += D * 0.04;
      Jt.rotation.z = _ * 0.65, he.rotation.z = _ * 0.08, At.rotation.z = -_ * 0.18, ls.position.y = 7.4 + Math.sin(_ * 0.72) * 0.52, ls.rotation.y = -0.85 + Math.sin(_ * 0.24) * 0.3, ii.visible && (jr.rotation.z = _ * 0.45, Hs.rotation.y = -_ * 0.38, Ws.rotation.x = _ * 0.28), hs.forEach((O, Wt) => {
        O.collected || (O.group.position.y = O.baseY + Math.sin(_ * 2 + Wt.length) * 0.22, O.group.rotation.y = _ * 0.9, O.ringA.rotation.x = _ * 1.4, O.ringB.rotation.z = -_ * 1.1);
      });
      for (const O of No) {
        if (O.isGuide) {
          Ci = Math.min(1, Ci + D * 0.08);
          const de = 12.2 - Ci * 10.6, Le = Math.sin(_ * 1.15) * 1.15 * (1 - Ci * 0.5), fn = 1.9 + Math.sin(_ * 2.6) * 0.45 + Ci * 1.1;
          O.pos.lerp(Ci >= 1 ? new b(Math.cos(_ * 0.85) * 3.8, 3.2 + Math.sin(_ * 1.6) * 0.6, -2.5 + Math.sin(_ * 0.85) * 3.8) : new b(Le, fn, de), Math.min(1, D * 3)), O.group.position.copy(O.pos), O.group.rotation.y = Math.atan2(G.x - O.pos.x, G.z - O.pos.z) + Math.PI;
        } else {
          const de = _ * O.speed + O.phase, Le = O.pos.x - G.x, fn = O.pos.z - G.z, pn = Math.hypot(Le, fn);
          if (pn < 4.2 && pn > 0.05) {
            const Wn = (1 - pn / 4.2) * 14 * D;
            O.scatterVel.x += Le / pn * Wn, O.scatterVel.z += fn / pn * Wn, O.scatterVel.y += 4.2 * D;
          }
          O.scatterVel.multiplyScalar(Math.pow(0.25, D)), O.pos.x += (O.origin.x + Math.cos(de) * O.radius - O.pos.x) * Math.min(1, D * 1.6) + O.scatterVel.x * D, O.pos.y += (O.origin.y + Math.sin(de * 1.8) * 0.7 - O.pos.y) * Math.min(1, D * 1.6) + O.scatterVel.y * D, O.pos.z += (O.origin.z + Math.sin(de * 0.7) * O.radius - O.pos.z) * Math.min(1, D * 1.6) + O.scatterVel.z * D, O.group.position.copy(O.pos), O.group.rotation.y = -de;
        }
        const Wt = Math.sin(_ * 15 + O.phase) * 0.9;
        O.leftWing.rotation.y = Wt, O.rightWing.rotation.y = -Wt;
      }
      const _t = ir.attributes.position, Ut = Math.max(0, Math.min(1, (it - 1.2) / 3.5));
      for (let O = 0; O < ps; O++) {
        const Wt = O * 3;
        if (O < 28 && Ut > 0.01) {
          const de = _ * 0.55 + O * 2.39, Le = 2 + O % 5 * 0.65;
          _t.setXYZ(O, _t.getX(O) + (G.x + Math.cos(de) * Le - _t.getX(O)) * D * 1.5 * Ut, _t.getY(O) + (G.y + 1.1 + Math.sin(_ * 1.4 + O) * 0.85 - _t.getY(O)) * D * 1.5 * Ut, _t.getZ(O) + (G.z + Math.sin(de) * Le - _t.getZ(O)) * D * 1.5 * Ut);
        } else
          _t.setXYZ(O, _t.getX(O) + (Ei[Wt] + Math.sin(_ * 0.25 + O) * 1.6 - _t.getX(O)) * D * 0.6, _t.getY(O) + (Ei[Wt + 1] + Math.sin(_ * 0.4 + O * 1.7) * 0.7 - _t.getY(O)) * D * 0.6, _t.getZ(O) + (Ei[Wt + 2] + Math.cos(_ * 0.22 + O * 0.9) * 1.6 - _t.getZ(O)) * D * 0.6);
      }
      _t.needsUpdate = !0, Gs.rotation.y = _ * 0.025, la.set(-Math.sin(Z), 0, -Math.cos(Z)).normalize();
      for (const O of qr) {
        Pi.set(O.slab.cx - G.x, 0, O.slab.cz - G.z).normalize();
        const Wt = la.dot(Pi) < 0.35 || Math.hypot(O.slab.cx - G.x, O.slab.cz - G.z) < 10;
        O.visibleAlpha += ((Wt ? 1 : 0) - O.visibleAlpha) * Math.min(1, D * 4.5), O.slab.active = O.visibleAlpha > 0.3;
        const de = O.mesh.material;
        de.opacity = O.visibleAlpha, de.transparent = O.visibleAlpha < 0.99, O.mesh.visible = O.visibleAlpha > 0.03;
      }
      Ri.cooldown = Math.max(0, Ri.cooldown - D), Pi.set(Vn.position.x - G.x, 0, Vn.position.z - G.z);
      const Ot = Pi.length();
      if (Ot > 1 && (Pi.divideScalar(Ot), la.dot(Pi) < -0.35 && Ri.cooldown <= 0 && Ot < 42 && (si = (si + 1) % Rn.length, Vn.position.copy(Rn[si]), cs.x = Rn[si].x, cs.y = Rn[si].y + 1.5, cs.z = Rn[si].z, Ri.spotIdx = si, Ri.cooldown = 8)), zo && Ti < 1) {
        Ti = Math.min(1, Ti + D * 0.42);
        const O = 1 - Math.pow(1 - Ti, 3);
        Si.position.x = -1.4 - O * 3.1, wi.position.x = 1.4 + O * 3.1, Ti >= 1 && (Si.visible = !1, wi.visible = !1);
      }
      for (const O of Oo) {
        if (O.settled) {
          O.mesh.scale.setScalar(0.7 + Math.sin(_ * 2.5 + O.targetPos.x) * 0.25);
          continue;
        }
        if (O.progress += D * 0.24, O.progress < 0) continue;
        const Wt = Math.min(1, O.progress), de = 1 - Math.pow(1 - Wt, 2.2);
        O.mesh.position.lerpVectors(O.startPos, O.targetPos, de), O.mesh.position.x += Math.sin(Wt * Math.PI * 3) * (1 - Wt) * 2.8, Wt >= 1 && (O.settled = !0);
      }
    },
    setFragmentCollected: Vc,
    setFragmentRatio: oa,
    triggerRipple: Hc,
    setWakeProgress: Wc,
    setEndingProgress: Xc,
    unlockUnknownDoor: qc,
    launchWishStar: Gc,
    dispose: () => {
      d.forEach((_) => _.dispose()), p.forEach((_) => _.dispose()), u.forEach((_) => _.dispose());
    }
  };
}
class fg {
  opts;
  save;
  ui;
  audio;
  physics;
  renderer;
  scene;
  envRT = null;
  camera;
  composer = null;
  bloomPass = null;
  world;
  player;
  keys = /* @__PURE__ */ new Set();
  joyVec = { x: 0, y: 0 };
  touchSprint = !1;
  touchJump = !1;
  isDragging = !1;
  dragX = 0;
  dragY = 0;
  hasMoved = !1;
  pointerLocked = !1;
  presented = !1;
  wakingUp = !1;
  wakeStart = 0;
  secretEnding = !1;
  endingStart = 0;
  stillSeconds = 0;
  rippleTimer = 0;
  baseFov = 68;
  activeInteractable = null;
  rafId = 0;
  disposed = !1;
  startTime = performance.now();
  lastFrameTime = performance.now();
  fpsSamples = [];
  dprScale = 1;
  clockHintTimer = null;
  arrivalTimer = null;
  readyFired = !1;
  tmpPos = new b();
  lookFwd = new b();
  toItem = new b();
  boundKeyDown = (t) => this.onKeyDown(t);
  boundKeyUp = (t) => this.onKeyUp(t);
  boundResize = () => this.onResize();
  boundPointerLockChange = () => this.onPointerLockChange();
  boundMouseMove = (t) => this.onMouseMove(t);
  boundContextLost = (t) => {
    t.preventDefault(), !this.disposed && (this.opts.onFatalError?.("context-lost", "WebGL2 context lost"), this.dispose());
  };
  constructor(t) {
    this.opts = t, this.save = ag(), typeof t.initialMuted == "boolean" && (this.save.muted = t.initialMuted), this.physics = new Gm(), this.audio = new zm(this.save.muted), t.silentMount || (this.audio.init(), this.audio.playPortalWhoosh(!1)), this.player = {
      x: Zi.x,
      y: Zi.y,
      z: Zi.z,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0,
      pitch: 0.08,
      grounded: !0,
      coyoteTimer: 0.15,
      jumpBufferTimer: 0,
      bobPhase: 0,
      movingSpeed: 0,
      respawning: !1
    }, this.scene = new Sc(), this.scene.fog = new eo("#0A1826", 72e-4), this.camera = new an(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 480), this.camera.rotation.order = "YXZ", this.world = dg(t.config, this.save.quality, this.save.fragments, this.save.secretUnlocked, t.assetBase ?? "./"), this.scene.add(this.world.root), this.physics.islands = this.world.islands, this.physics.slabs = this.world.slabs, this.physics.colliders = this.world.colliders, this.ui = new cg(
      document.body,
      this.world.islands,
      this.save.quality,
      this.save.muted,
      this.save.fragments.length,
      t.assetBase ?? "./",
      {
        onWakeUp: () => this.wakeUp(),
        onToggleMute: () => this.toggleMute(),
        onSetQuality: (a) => this.setQuality(a),
        onResetProgress: () => this.resetProgress(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (a, o, l) => this.handleWishAction(a, o, l),
        onModalToggle: (a) => {
          a && document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.();
        },
        onRequestLook: () => this.requestPointerLook()
      }
    ), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), t.silentMount && this.ui.el.classList.add("is-silent-prep");
    try {
      this.renderer = new am({
        canvas: this.ui.canvas,
        antialias: this.save.quality !== "low",
        powerPreference: "high-performance"
      });
    } catch (a) {
      throw this.world.dispose(), this.audio.dispose(), this.ui.dispose(), a;
    }
    this.ui.canvas.addEventListener("webglcontextlost", this.boundContextLost, !1), this.renderer.toneMapping = 4, this.renderer.toneMappingExposure = 1.24;
    const e = this.renderer.getContext(), n = e.getExtension("WEBGL_debug_renderer_info"), i = n ? String(e.getParameter(n.UNMASKED_RENDERER_WEBGL) || "") : "", r = /swiftshader|llvmpipe|software/i.test(i);
    try {
      const a = new qa(this.renderer), o = Km();
      this.envRT = a.fromScene(o, 0.04), this.scene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.85, a.dispose();
    } catch {
    }
    this.save.quality === "high" && !r && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), r || this.setupPostProcessing(), this.onResize(), this.bindEvents(), this.camera.position.set(this.player.x, this.player.y + Nr, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch, this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), t.silentMount || this.presentWorld(), window.__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x,
        y: this.player.y,
        z: this.player.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        fragments: [...this.save.fragments],
        secretUnlocked: this.save.secretUnlocked,
        secretSeen: this.save.secretSeen,
        quality: this.save.quality,
        muted: this.save.muted,
        presented: this.presented,
        ending: this.secretEnding,
        interactable: this.activeInteractable?.id ?? null
      }),
      teleport: (a, o, l, c = 0, h = 0) => {
        this.player.x = a, this.player.y = o, this.player.z = l, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.yaw = c, this.player.pitch = h;
      },
      collectAll: () => rn.forEach((a) => this.collectFragment(a)),
      triggerSecretEnding: () => this.startSecretEnding()
    }, this.lastFrameTime = performance.now(), this.rafId = window.requestAnimationFrame((a) => this.loop(a));
  }
  presentWorld() {
    this.presented || this.disposed || (this.presented = !0, this.ui.el.classList.remove("is-silent-prep"), this.audio.init(), this.ui.revealScene(), this.ui.setArrivalHidden(!0), this.ui.playArrivalTitle("You've finally arrived.", !!this.opts.reducedMotion), this.arrivalTimer = window.setTimeout(() => {
      this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.world.islands[0] ?? null);
    }, this.opts.reducedMotion ? 600 : 3e3), this.clockHintTimer = window.setTimeout(() => {
      !this.hasMoved && !this.disposed && this.ui.showSpawnControlsHint(!0);
    }, this.opts.reducedMotion ? 1100 : 3600));
  }
  setMuted(t) {
    this.save.muted = !!t, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), di(this.save);
  }
  startSecretEnding() {
    this.disposed || this.secretEnding || this.wakingUp || (this.secretEnding = !0, this.endingStart = performance.now(), this.save.secretSeen = !0, di(this.save), window.__IRIS_MARK_AWAKENED__?.(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.showSpawnControlsHint(!1), this.audio.fadeToSilence(4.5), this.ui.playArrivalTitle("Everything lived behind this eye.", !!this.opts.reducedMotion));
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new Nm(this.renderer);
    t.addPass(new Bm(this.scene, this.camera));
    const e = new ns(new at(window.innerWidth, window.innerHeight), this.save.quality === "high" ? 0.34 : 0.22, 0.48, 0.85);
    t.addPass(e), this.composer = t, this.bloomPass = e;
  }
  getMaxDpr() {
    return this.save.quality === "low" ? 1 : this.save.quality === "medium" ? 1.35 : Math.min(window.devicePixelRatio || 1, 1.85);
  }
  onResize() {
    const t = window.innerWidth, e = Math.max(window.innerHeight, 1), n = t / e;
    this.baseFov = n < 1 ? Math.min(88, Math.max(72, Math.round(2 * Math.atan(Math.tan(44 * Math.PI / 180) / n) * 180 / Math.PI))) : 68, this.camera.aspect = n, this.camera.fov = this.baseFov, this.camera.updateProjectionMatrix();
    const i = Math.max(0.7, this.getMaxDpr() * this.dprScale);
    this.renderer.setPixelRatio(i), this.renderer.setSize(t, e, !1), this.composer?.setSize(t, e), this.bloomPass?.setSize(t, e), this.world.flowerMat.uniforms.uPixelRatio && (this.world.flowerMat.uniforms.uPixelRatio.value = Math.min(i, 2)), this.world.flowerMat.uniforms.uMaxPx && (this.world.flowerMat.uniforms.uMaxPx.value = t <= 640 ? 11 : 15), this.ui.updateResponsiveUI();
  }
  requestPointerLook() {
    if (!this.ui.isModalOpen()) {
      this.audio.init();
      try {
        this.ui.canvas.requestPointerLock?.();
      } catch {
      }
    }
  }
  bindEvents() {
    window.addEventListener("keydown", this.boundKeyDown), window.addEventListener("keyup", this.boundKeyUp), window.addEventListener("resize", this.boundResize), document.addEventListener("pointerlockchange", this.boundPointerLockChange), document.addEventListener("mousemove", this.boundMouseMove);
    const t = this.ui.canvas;
    t.addEventListener("mousedown", (c) => {
      this.ui.isModalOpen() || (this.audio.init(), this.isDragging = !0, this.dragX = c.clientX, this.dragY = c.clientY);
    }), window.addEventListener("mouseup", () => {
      this.isDragging = !1;
    }), t.addEventListener("dblclick", () => this.requestPointerLook());
    let e = null, n = 0, i = 0;
    t.addEventListener("touchstart", (c) => {
      if (this.ui.isModalOpen()) return;
      this.audio.init(), this.ui.enableTouchMode();
      const h = c.changedTouches[0];
      h && (e = h.identifier, n = h.clientX, i = h.clientY);
    }, { passive: !0 }), t.addEventListener("touchmove", (c) => {
      if (!(e === null || this.ui.isModalOpen()))
        for (let h = 0; h < c.changedTouches.length; h++) {
          const u = c.changedTouches[h];
          u.identifier === e && (this.player.yaw -= (u.clientX - n) * 45e-4, this.player.pitch = Math.max(-1.25, Math.min(1.25, this.player.pitch - (u.clientY - i) * 4e-3)), n = u.clientX, i = u.clientY, this.markMoved());
        }
    }, { passive: !0 });
    const r = () => {
      e = null;
    };
    t.addEventListener("touchend", r, { passive: !0 }), t.addEventListener("touchcancel", r, { passive: !0 });
    let a = null, o = { x: 0, y: 0 };
    this.ui.joystick.addEventListener("touchstart", (c) => {
      this.audio.init();
      const h = this.ui.joystick.getBoundingClientRect();
      o = { x: h.left + h.width / 2, y: h.top + h.height / 2 }, a = c.changedTouches[0]?.identifier ?? null;
    }, { passive: !0 }), this.ui.joystick.addEventListener("touchmove", (c) => {
      for (let h = 0; h < c.changedTouches.length; h++) {
        const u = c.changedTouches[h];
        if (u.identifier === a) {
          const d = Math.max(-40, Math.min(40, u.clientX - o.x)), p = Math.max(-40, Math.min(40, u.clientY - o.y));
          this.ui.joystickKnob.style.transform = `translate(${d}px, ${p}px)`, this.joyVec.x = d / 40, this.joyVec.y = -p / 40, this.markMoved();
        }
      }
    }, { passive: !0 });
    const l = () => {
      a = null, this.joyVec.x = 0, this.joyVec.y = 0, this.ui.joystickKnob.style.transform = "";
    };
    this.ui.joystick.addEventListener("touchend", l, { passive: !0 }), this.ui.joystick.addEventListener("touchcancel", l, { passive: !0 }), this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener("touchstart", () => {
      this.touchJump = !0;
    }, { passive: !0 }), this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener("touchend", () => {
      this.touchJump = !1;
    }, { passive: !0 }), this.ui.el.querySelector('[data-touch="sprint"]')?.addEventListener("touchstart", () => {
      this.touchSprint = !this.touchSprint;
    }, { passive: !0 }), this.ui.el.querySelector('[data-touch="interact"]')?.addEventListener("click", () => this.triggerInteract());
  }
  onPointerLockChange() {
    this.pointerLocked = document.pointerLockElement === this.ui.canvas, this.pointerLocked && this.ui.showSpawnControlsHint(!1);
  }
  onMouseMove(t) {
    if (!(this.ui.isModalOpen() || !this.presented || this.secretEnding)) {
      if (this.pointerLocked)
        this.player.yaw -= t.movementX * 22e-4, this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - t.movementY * 2e-3)), this.markMoved();
      else if (this.isDragging) {
        const e = t.clientX - this.dragX, n = t.clientY - this.dragY;
        this.dragX = t.clientX, this.dragY = t.clientY, this.player.yaw -= e * 42e-4, this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - n * 38e-4)), this.markMoved();
      }
    }
  }
  onKeyDown(t) {
    const e = t.code, n = t.target;
    if (e === "Escape") {
      this.ui.isModalOpen() ? this.ui.closeModal() : this.ui.closePopovers();
      return;
    }
    n && ["INPUT", "TEXTAREA"].includes(n.tagName) || !this.presented || this.secretEnding || (this.keys.add(e), ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e) && this.markMoved(), e === "KeyE" ? this.triggerInteract() : e === "KeyM" && this.ui.toggleMap());
  }
  onKeyUp(t) {
    this.keys.delete(t.code);
  }
  markMoved() {
    this.hasMoved || (this.hasMoved = !0, this.ui.dimControlsHint(), this.audio.init());
  }
  toggleMute() {
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), di(this.save), this.opts.onMuteChange?.(this.save.muted);
  }
  setQuality(t) {
    this.save.quality = t, this.dprScale = 1, this.ui.setQuality(t), this.setupPostProcessing(), this.onResize(), di(this.save), this.ui.showToast(`Graphics: ${t.toUpperCase()}`);
  }
  resetProgress() {
    this.save.fragments = [], this.save.secretUnlocked = !1, this.save.secretSeen = !1, this.save.wishesSent = 0, di(this.save), this.ui.setFragmentCount(0, []), this.ui.showToast("Fragment progress reset — re-enter to restore every orb.");
  }
  collectFragment(t) {
    this.save.fragments.includes(t) || (this.save.fragments.push(t), this.world.setFragmentCollected(t), this.world.triggerRipple(this.player.x, this.player.z, 1.4), this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.save.fragments.length >= rn.length ? (this.save.secretUnlocked = !0, this.world.unlockUnknownDoor(!0), this.ui.showToast("All 5 Iris Fragments gathered — enter The Unknown Gate.", 4500)) : this.ui.showToast(`Iris Fragment collected (${this.save.fragments.length} / ${rn.length})`), di(this.save));
  }
  handleWishAction(t, e, n) {
    const i = this.opts.config?.contact?.email ?? "dakshitunoffical@gmail.com", r = `Wish / Enquiry from ${e} (Beyond the Iris)`, a = `Hi Dakshit,

Name: ${e}
Message:
${n}

— Sent from Beyond the Iris (dakshit.xyz)`;
    t === "mailto" ? (window.location.href = `mailto:${i}?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(a)}`, this.ui.showToast("Email draft opened — wish released into the stars.")) : (navigator.clipboard?.writeText(`To: ${i}
Subject: ${r}

${a}`).catch(() => {
    }), this.ui.showToast(`Copied for ${i} — wish released into the stars.`)), this.save.wishesSent += 1, di(this.save), this.audio.playWishRise(), this.world.launchWishStar(1), this.world.triggerRipple(0, -56, 1.2), this.ui.closeModal();
  }
  triggerInteract() {
    if (this.ui.isModalOpen() || !this.activeInteractable) return;
    const t = this.activeInteractable;
    switch (this.audio.init(), t.type) {
      case "origin-tree":
        this.audio.playChime(), this.ui.showOriginModal(this.opts.config);
        break;
      case "project":
        this.audio.playChime([523.25, 659.25, 987.77]), this.ui.showProjectModal(t.payload.project);
        break;
      case "workshop":
        this.audio.playChime(), this.ui.showWorkshopModal(this.opts.config);
        break;
      case "wishing-well":
        this.audio.playChime([440, 554.37, 659.25]), this.world.triggerRipple(0, -56, 1), this.ui.showWishingWellModal(this.opts.config);
        break;
      case "fragment":
        this.collectFragment(String(t.payload?.fragmentId ?? t.id));
        break;
      case "unknown-door":
        this.audio.playChime([220, 261.63, 329.63]), this.ui.showUnknownDoorModal(this.save.fragments);
        break;
      case "sanctuary-core":
        this.audio.playFragmentUnlock(), this.startSecretEnding();
        break;
      case "clock":
        this.ui.showToast("Time flows backwards beside the Workshop — memories linger here.");
        break;
      case "mirror":
        this.ui.showToast("Another dusk watches back across the water.");
        break;
      case "astronaut":
        this.audio.playChime([392, 523.25]), this.ui.showToast('Static crackles: "Look below the clouds. Something sleeps."', 4600);
        break;
      case "shifting-door":
        this.ui.showToast("Whenever you turn your back, this door finds another edge.");
        break;
    }
  }
  loop(t) {
    if (this.disposed) return;
    const e = Math.min((t - this.lastFrameTime) / 1e3, 0.05);
    this.lastFrameTime = t;
    const n = (t - this.startTime) / 1e3;
    if (this.secretEnding) {
      const a = this.opts.reducedMotion ? 900 : 5400, o = Math.min(1, (t - this.endingStart) / a), l = 1 - Math.pow(1 - o, 2.4);
      if (this.world.setEndingProgress(l), this.camera.position.set(0, 12 + l * 34, -92 + l * 212), this.camera.lookAt(0, 12 + l * 10, -140), this.camera.fov = this.baseFov + l * 18, this.camera.updateProjectionMatrix(), this.tmpPos.copy(this.camera.position), this.world.update(n, e, this.tmpPos, 0, 0), o > 0.82 && this.ui.fadeToDark(), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), o >= 1) {
        const c = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: c });
        return;
      }
      this.rafId = window.requestAnimationFrame((c) => this.loop(c));
      return;
    }
    if (this.wakingUp) {
      const a = Math.min(1, (t - this.wakeStart) / (this.opts.reducedMotion ? 320 : 980));
      if (this.world.setWakeProgress(a), this.camera.fov = this.baseFov + a * 22, this.camera.updateProjectionMatrix(), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), a >= 1) {
        const o = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: o });
        return;
      }
      this.rafId = window.requestAnimationFrame((o) => this.loop(o));
      return;
    }
    if (this.fpsSamples.push(e), this.fpsSamples.length >= 60) {
      const a = this.fpsSamples.reduce((o, l) => o + l, 0) / this.fpsSamples.length;
      this.fpsSamples = [], a > 0.036 && this.dprScale > 0.72 && (this.dprScale = Math.max(0.72, this.dprScale - 0.14), this.onResize());
    }
    if (this.presented && !this.ui.isModalOpen()) {
      const a = (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) - (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) + this.joyVec.y, o = (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) - (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) + this.joyVec.x;
      this.physics.step(this.player, {
        forward: Math.max(-1, Math.min(1, a)),
        right: Math.max(-1, Math.min(1, o)),
        sprint: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchSprint,
        jumpPressed: this.keys.has("Space") || this.touchJump
      }, e, () => {
        this.ui.fadeToDark(), this.ui.showToast("You drifted into the clouds — waking back at The Origin."), window.setTimeout(() => {
          this.player.x = Zi.x, this.player.y = Zi.y, this.player.z = Zi.z, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1, this.ui.revealScene();
        }, 520);
      });
    }
    this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + e : 0, this.rippleTimer += e, this.rippleTimer > 1.8 && this.player.movingSpeed > 1 && (this.rippleTimer = 0, this.world.triggerRipple(this.player.x, this.player.z, 0.72));
    const i = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(n * 1.1) * 0.02;
    this.camera.position.set(this.player.x, this.player.y + Nr + i, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    const r = this.player.movingSpeed > 8.5 ? this.baseFov + 6 : this.baseFov;
    if (Math.abs(this.camera.fov - r) > 0.1 && (this.camera.fov += (r - this.camera.fov) * Math.min(1, e * 6), this.camera.updateProjectionMatrix()), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, this.stillSeconds), this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + Nr, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw)), this.audio.tickFootsteps(e, this.player.movingSpeed, this.player.grounded);
      let a = null, o = 1 / 0;
      for (const h of this.world.islands) {
        const u = Math.hypot(this.player.x - h.x, this.player.z - h.z);
        u <= h.radius + 2.5 && u < o && (o = u, a = h);
      }
      this.save.secretUnlocked && this.player.z < -111.5 && Math.abs(this.player.x) < 12 ? a = { id: "sanctuary", label: "Lucid Sanctuary", subtitle: "Heart of the Iris", x: 0, y: 9.8, z: -118, radius: 10, color: "#3DE0A8" } : a?.id === "workshop-spire" && (a = { ...a, label: "Chrono-Reverse Dial", subtitle: "Where Time Runs Backwards" }), a && this.ui.showZoneBanner(a), this.ui.updateMap(this.player.x, this.player.z, this.player.yaw), this.lookFwd.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw)).normalize();
      let l = null, c = 1 / 0;
      for (const h of this.world.interactables) {
        if (!h.active) continue;
        const u = Math.hypot(this.player.x - h.x, this.player.y + 1.2 - h.y, this.player.z - h.z);
        if (u > h.radius) continue;
        this.toItem.set(h.x - this.player.x, 0, h.z - this.player.z);
        const d = this.toItem.length(), p = d > 0.3 ? this.toItem.divideScalar(d).dot(this.lookFwd) : 1;
        if (p < 0.05 && u > 1.8) continue;
        const v = u * (1.25 - p * 0.45);
        v < c && (c = v, l = h);
      }
      this.activeInteractable = l, this.ui.setTargetInteractable(l);
    }
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((a) => this.loop(a));
  }
  wakeUp() {
    this.disposed || this.wakingUp || this.secretEnding || (this.wakingUp = !0, this.wakeStart = performance.now(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.fadeToDark());
  }
  dispose() {
    this.disposed || (this.disposed = !0, window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), this.arrivalTimer !== null && window.clearTimeout(this.arrivalTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), this.ui.canvas.removeEventListener("webglcontextlost", this.boundContextLost), this.envRT?.dispose(), this.world.dispose(), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function pg() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const t = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    return !!(t && typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext);
  } catch {
    return !1;
  }
}
function vg() {
  return pg();
}
function _g(s) {
  return new fg(s);
}
export {
  pg as isWebGL2Available,
  vg as isWebGLAvailable,
  _g as launchDreamWorld
};
