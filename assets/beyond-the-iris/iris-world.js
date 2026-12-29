/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Pe = "srgb", fs = "srgb-linear", lo = "linear", ye = "srgb";
const Vl = "300 es";
class ps {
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
    const s = this._listeners[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const s = n.slice(0);
      for (let r = 0, o = s.length; r < o; r++)
        s[r].call(this, t);
      t.target = null;
    }
  }
}
const Je = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], No = Math.PI / 180, xa = 180 / Math.PI;
function Hn() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Je[i & 255] + Je[i >> 8 & 255] + Je[i >> 16 & 255] + Je[i >> 24 & 255] + "-" + Je[t & 255] + Je[t >> 8 & 255] + "-" + Je[t >> 16 & 15 | 64] + Je[t >> 24 & 255] + "-" + Je[e & 63 | 128] + Je[e >> 8 & 255] + "-" + Je[e >> 16 & 255] + Je[e >> 24 & 255] + Je[n & 255] + Je[n >> 8 & 255] + Je[n >> 16 & 255] + Je[n >> 24 & 255]).toLowerCase();
}
function Ve(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function eu(i, t) {
  return (i % t + t) % t;
}
function Bo(i, t, e) {
  return (1 - e) * i + e * t;
}
function Rn(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Se(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
class rt {
  constructor(t = 0, e = 0) {
    rt.prototype.isVector2 = !0, this.x = t, this.y = e;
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
    const e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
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
    return Math.acos(Ve(n, -1, 1));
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
    const n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
    return this.x = r * n - o * s + t.x, this.y = r * s + o * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Kt {
  constructor(t, e, n, s, r, o, a, l, c) {
    Kt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, l, c);
  }
  set(t, e, n, s, r, o, a, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = a, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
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
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], v = n[8], g = s[0], p = s[3], m = s[6], w = s[1], M = s[4], x = s[7], U = s[2], C = s[5], D = s[8];
    return r[0] = o * g + a * w + l * U, r[3] = o * p + a * M + l * C, r[6] = o * m + a * x + l * D, r[1] = c * g + h * w + u * U, r[4] = c * p + h * M + u * C, r[7] = c * m + h * x + u * D, r[2] = d * g + f * w + v * U, r[5] = d * p + f * M + v * C, r[8] = d * m + f * x + v * D, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8];
    return e * o * h - e * a * c - n * r * h + n * a * l + s * r * c - s * o * l;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = h * o - a * c, d = a * l - h * r, f = c * r - o * l, v = e * u + n * d + s * f;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const g = 1 / v;
    return t[0] = u * g, t[1] = (s * c - h * n) * g, t[2] = (a * n - s * o) * g, t[3] = d * g, t[4] = (h * e - s * l) * g, t[5] = (s * r - a * e) * g, t[6] = f * g, t[7] = (n * l - c * e) * g, t[8] = (o * e - n * r) * g, this;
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
  setUvTransform(t, e, n, s, r, o, a) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * o + c * a) + o + t,
      -s * c,
      s * l,
      -s * (-c * o + l * a) + a + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(zo.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(zo.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(zo.makeTranslation(t, e)), this;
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
    for (let s = 0; s < 9; s++)
      if (e[s] !== n[s]) return !1;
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
const zo = /* @__PURE__ */ new Kt();
function ah(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function $s(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function nu() {
  const i = $s("canvas");
  return i.style.display = "block", i;
}
const Hl = {};
function Vs(i) {
  i in Hl || (Hl[i] = !0, console.warn(i));
}
function iu(i, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function su(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function ru(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const ue = {
  enabled: !0,
  workingColorSpace: fs,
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
  convert: function(i, t, e) {
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === ye && (i.r = Wn(i.r), i.g = Wn(i.g), i.b = Wn(i.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (i.applyMatrix3(this.spaces[t].toXYZ), i.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === ye && (i.r = cs(i.r), i.g = cs(i.g), i.b = cs(i.b))), i;
  },
  fromWorkingColorSpace: function(i, t) {
    return this.convert(i, this.workingColorSpace, t);
  },
  toWorkingColorSpace: function(i, t) {
    return this.convert(i, t, this.workingColorSpace);
  },
  getPrimaries: function(i) {
    return this.spaces[i].primaries;
  },
  getTransfer: function(i) {
    return i === "" ? lo : this.spaces[i].transfer;
  },
  getLuminanceCoefficients: function(i, t = this.workingColorSpace) {
    return i.fromArray(this.spaces[t].luminanceCoefficients);
  },
  define: function(i) {
    Object.assign(this.spaces, i);
  },
  // Internal APIs
  _getMatrix: function(i, t, e) {
    return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
  },
  _getDrawingBufferColorSpace: function(i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  },
  _getUnpackColorSpace: function(i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  }
};
function Wn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function cs(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const Wl = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Xl = [0.2126, 0.7152, 0.0722], ql = [0.3127, 0.329], Yl = /* @__PURE__ */ new Kt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), $l = /* @__PURE__ */ new Kt().set(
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
ue.define({
  [fs]: {
    primaries: Wl,
    whitePoint: ql,
    transfer: lo,
    toXYZ: Yl,
    fromXYZ: $l,
    luminanceCoefficients: Xl,
    workingColorSpaceConfig: { unpackColorSpace: Pe },
    outputColorSpaceConfig: { drawingBufferColorSpace: Pe }
  },
  [Pe]: {
    primaries: Wl,
    whitePoint: ql,
    transfer: ye,
    toXYZ: Yl,
    fromXYZ: $l,
    luminanceCoefficients: Xl,
    outputColorSpaceConfig: { drawingBufferColorSpace: Pe }
  }
});
let Oi;
class ou {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      Oi === void 0 && (Oi = $s("canvas")), Oi.width = t.width, Oi.height = t.height;
      const n = Oi.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Oi;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = $s("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let o = 0; o < r.length; o++)
        r[o] = Wn(r[o] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Wn(e[n] / 255) * 255) : e[n] = Wn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let au = 0;
class lh {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: au++ }), this.uuid = Hn(), this.data = t, this.dataReady = !0, this.version = 0;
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
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let o = 0, a = s.length; o < a; o++)
          s[o].isDataTexture ? r.push(Oo(s[o].image)) : r.push(Oo(s[o]));
      } else
        r = Oo(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function Oo(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? ou.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let lu = 0;
class Ye extends ps {
  constructor(t = Ye.DEFAULT_IMAGE, e = Ye.DEFAULT_MAPPING, n = 1001, s = 1001, r = 1006, o = 1008, a = 1023, l = 1009, c = Ye.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: lu++ }), this.uuid = Hn(), this.name = "", this.source = new lh(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new rt(0, 0), this.repeat = new rt(1, 1), this.center = new rt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Kt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
Ye.DEFAULT_IMAGE = null;
Ye.DEFAULT_MAPPING = 300;
Ye.DEFAULT_ANISOTROPY = 1;
class de {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    de.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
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
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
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
    const e = this.x, n = this.y, s = this.z, r = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r, this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r, this;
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
    let e, n, s, r;
    const l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], v = l[9], g = l[2], p = l[6], m = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - g) < 0.01 && Math.abs(v - p) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + g) < 0.1 && Math.abs(v + p) < 0.1 && Math.abs(c + f + m - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const M = (c + 1) / 2, x = (f + 1) / 2, U = (m + 1) / 2, C = (h + d) / 4, D = (u + g) / 4, L = (v + p) / 4;
      return M > x && M > U ? M < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(M), s = C / n, r = D / n) : x > U ? x < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(x), n = C / s, r = L / s) : U < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(U), n = D / r, s = L / r), this.set(n, s, r, e), this;
    }
    let w = Math.sqrt((p - v) * (p - v) + (u - g) * (u - g) + (d - h) * (d - h));
    return Math.abs(w) < 1e-3 && (w = 1), this.x = (p - v) / w, this.y = (u - g) / w, this.z = (d - h) / w, this.w = Math.acos((c + f + m - 1) / 2), this;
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
class cu extends ps {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new de(0, 0, t, e), this.scissorTest = !1, this.viewport = new de(0, 0, t, e);
    const s = { width: t, height: e, depth: 1 };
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
    const r = new Ye(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    r.flipY = !1, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = !0;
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
      for (let s = 0, r = this.textures.length; s < r; s++)
        this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, s = t.textures.length; n < s; n++)
      this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new lh(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class _n extends cu {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class ch extends Ye {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class hu extends Ye {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Ks {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, o, a) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], u = n[s + 3];
    const d = r[o + 0], f = r[o + 1], v = r[o + 2], g = r[o + 3];
    if (a === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (a === 1) {
      t[e + 0] = d, t[e + 1] = f, t[e + 2] = v, t[e + 3] = g;
      return;
    }
    if (u !== g || l !== d || c !== f || h !== v) {
      let p = 1 - a;
      const m = l * d + c * f + h * v + u * g, w = m >= 0 ? 1 : -1, M = 1 - m * m;
      if (M > Number.EPSILON) {
        const U = Math.sqrt(M), C = Math.atan2(U, m * w);
        p = Math.sin(p * C) / U, a = Math.sin(a * C) / U;
      }
      const x = a * w;
      if (l = l * p + d * x, c = c * p + f * x, h = h * p + v * x, u = u * p + g * x, p === 1 - a) {
        const U = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= U, c *= U, h *= U, u *= U;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, o) {
    const a = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], u = r[o], d = r[o + 1], f = r[o + 2], v = r[o + 3];
    return t[e] = a * v + h * u + l * f - c * d, t[e + 1] = l * v + h * d + c * u - a * f, t[e + 2] = c * v + h * f + a * d - l * u, t[e + 3] = h * v - a * u - l * d - c * f, t;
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
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, s = t._y, r = t._z, o = t._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(s / 2), u = a(r / 2), d = l(n / 2), f = l(s / 2), v = l(r / 2);
    switch (o) {
      case "XYZ":
        this._x = d * h * u + c * f * v, this._y = c * f * u - d * h * v, this._z = c * h * v + d * f * u, this._w = c * h * u - d * f * v;
        break;
      case "YXZ":
        this._x = d * h * u + c * f * v, this._y = c * f * u - d * h * v, this._z = c * h * v - d * f * u, this._w = c * h * u + d * f * v;
        break;
      case "ZXY":
        this._x = d * h * u - c * f * v, this._y = c * f * u + d * h * v, this._z = c * h * v + d * f * u, this._w = c * h * u - d * f * v;
        break;
      case "ZYX":
        this._x = d * h * u - c * f * v, this._y = c * f * u + d * h * v, this._z = c * h * v - d * f * u, this._w = c * h * u + d * f * v;
        break;
      case "YZX":
        this._x = d * h * u + c * f * v, this._y = c * f * u + d * h * v, this._z = c * h * v - d * f * u, this._w = c * h * u - d * f * v;
        break;
      case "XZY":
        this._x = d * h * u - c * f * v, this._y = c * f * u - d * h * v, this._z = c * h * v + d * f * u, this._w = c * h * u + d * f * v;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], s = e[4], r = e[8], o = e[1], a = e[5], l = e[9], c = e[2], h = e[6], u = e[10], d = n + a + u;
    if (d > 0) {
      const f = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / f, this._x = (h - l) * f, this._y = (r - c) * f, this._z = (o - s) * f;
    } else if (n > a && n > u) {
      const f = 2 * Math.sqrt(1 + n - a - u);
      this._w = (h - l) / f, this._x = 0.25 * f, this._y = (s + o) / f, this._z = (r + c) / f;
    } else if (a > u) {
      const f = 2 * Math.sqrt(1 + a - n - u);
      this._w = (r - c) / f, this._x = (s + o) / f, this._y = 0.25 * f, this._z = (l + h) / f;
    } else {
      const f = 2 * Math.sqrt(1 + u - n - a);
      this._w = (o - s) / f, this._x = (r + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Ve(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const s = Math.min(1, e / n);
    return this.slerp(t, s), this;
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
    const n = t._x, s = t._y, r = t._z, o = t._w, a = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + o * a + s * c - r * l, this._y = s * h + o * l + r * a - n * c, this._z = r * h + o * c + n * l - s * a, this._w = o * h - n * a - s * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, s = this._y, r = this._z, o = this._w;
    let a = o * t._w + n * t._x + s * t._y + r * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = o, this._x = n, this._y = s, this._z = r, this;
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const f = 1 - e;
      return this._w = f * o + e * this._w, this._x = f * n + e * this._x, this._y = f * s + e * this._y, this._z = f * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, a), u = Math.sin((1 - e) * h) / c, d = Math.sin(e * h) / c;
    return this._w = o * u + this._w * d, this._x = n * u + this._x * d, this._y = s * u + this._y * d, this._z = r * u + this._z * d, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      s * Math.sin(t),
      s * Math.cos(t),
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
class T {
  constructor(t = 0, e = 0, n = 0) {
    T.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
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
    return this.applyQuaternion(Zl.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Zl.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, s = this.z, r = t.x, o = t.y, a = t.z, l = t.w, c = 2 * (o * s - a * n), h = 2 * (a * e - r * s), u = 2 * (r * n - o * e);
    return this.x = e + l * c + o * u - a * h, this.y = n + l * h + a * c - r * u, this.z = s + l * u + r * h - o * c, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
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
    const n = t.x, s = t.y, r = t.z, o = e.x, a = e.y, l = e.z;
    return this.x = s * l - r * a, this.y = r * o - n * l, this.z = n * a - s * o, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return ko.copy(this).projectOnVector(t), this.sub(ko);
  }
  reflect(t) {
    return this.sub(ko.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Ve(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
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
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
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
const ko = /* @__PURE__ */ new T(), Zl = /* @__PURE__ */ new Ks();
class Ti {
  constructor(t = new T(1 / 0, 1 / 0, 1 / 0), e = new T(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(Mn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(Mn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Mn.copy(e).multiplyScalar(0.5);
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
        for (let o = 0, a = r.count; o < a; o++)
          t.isMesh === !0 ? t.getVertexPosition(o, Mn) : Mn.fromBufferAttribute(r, o), Mn.applyMatrix4(t.matrixWorld), this.expandByPoint(Mn);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), yr.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), yr.copy(n.boundingBox)), yr.applyMatrix4(t.matrixWorld), this.union(yr);
    }
    const s = t.children;
    for (let r = 0, o = s.length; r < o; r++)
      this.expandByObject(s[r], e);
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
    return this.clampPoint(t.center, Mn), Mn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Ps), Sr.subVectors(this.max, Ps), ki.subVectors(t.a, Ps), Gi.subVectors(t.b, Ps), Vi.subVectors(t.c, Ps), jn.subVectors(Gi, ki), Kn.subVectors(Vi, Gi), fi.subVectors(ki, Vi);
    let e = [
      0,
      -jn.z,
      jn.y,
      0,
      -Kn.z,
      Kn.y,
      0,
      -fi.z,
      fi.y,
      jn.z,
      0,
      -jn.x,
      Kn.z,
      0,
      -Kn.x,
      fi.z,
      0,
      -fi.x,
      -jn.y,
      jn.x,
      0,
      -Kn.y,
      Kn.x,
      0,
      -fi.y,
      fi.x,
      0
    ];
    return !Go(e, ki, Gi, Vi, Sr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Go(e, ki, Gi, Vi, Sr)) ? !1 : (wr.crossVectors(jn, Kn), e = [wr.x, wr.y, wr.z], Go(e, ki, Gi, Vi, Sr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Mn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Mn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Un[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Un[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Un[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Un[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Un[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Un[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Un[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Un[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Un), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Un = [
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T(),
  /* @__PURE__ */ new T()
], Mn = /* @__PURE__ */ new T(), yr = /* @__PURE__ */ new Ti(), ki = /* @__PURE__ */ new T(), Gi = /* @__PURE__ */ new T(), Vi = /* @__PURE__ */ new T(), jn = /* @__PURE__ */ new T(), Kn = /* @__PURE__ */ new T(), fi = /* @__PURE__ */ new T(), Ps = /* @__PURE__ */ new T(), Sr = /* @__PURE__ */ new T(), wr = /* @__PURE__ */ new T(), pi = /* @__PURE__ */ new T();
function Go(i, t, e, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    pi.fromArray(i, r);
    const a = s.x * Math.abs(pi.x) + s.y * Math.abs(pi.y) + s.z * Math.abs(pi.z), l = t.dot(pi), c = e.dot(pi), h = n.dot(pi);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a)
      return !1;
  }
  return !0;
}
const uu = /* @__PURE__ */ new Ti(), Ds = /* @__PURE__ */ new T(), Vo = /* @__PURE__ */ new T();
class Ai {
  constructor(t = new T(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : uu.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, o = t.length; r < o; r++)
      s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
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
    Ds.subVectors(t, this.center);
    const e = Ds.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ds, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Vo.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ds.copy(t.center).add(Vo)), this.expandByPoint(Ds.copy(t.center).sub(Vo))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Nn = /* @__PURE__ */ new T(), Ho = /* @__PURE__ */ new T(), Er = /* @__PURE__ */ new T(), Qn = /* @__PURE__ */ new T(), Wo = /* @__PURE__ */ new T(), br = /* @__PURE__ */ new T(), Xo = /* @__PURE__ */ new T();
class Aa {
  constructor(t = new T(), e = new T(0, 0, -1)) {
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
    return this.origin.copy(this.at(t, Nn)), this;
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
    const e = Nn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (Nn.copy(this.origin).addScaledVector(this.direction, e), Nn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    Ho.copy(t).add(e).multiplyScalar(0.5), Er.copy(e).sub(t).normalize(), Qn.copy(this.origin).sub(Ho);
    const r = t.distanceTo(e) * 0.5, o = -this.direction.dot(Er), a = Qn.dot(this.direction), l = -Qn.dot(Er), c = Qn.lengthSq(), h = Math.abs(1 - o * o);
    let u, d, f, v;
    if (h > 0)
      if (u = o * l - a, d = o * a - l, v = r * h, u >= 0)
        if (d >= -v)
          if (d <= v) {
            const g = 1 / h;
            u *= g, d *= g, f = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * l) + c;
          } else
            d = r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
        else
          d = -r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
      else
        d <= -v ? (u = Math.max(0, -(-o * r + a)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c) : d <= v ? (u = 0, d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(o * r + a)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c);
    else
      d = o > 0 ? -r : r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Ho).addScaledVector(Er, d), f;
  }
  intersectSphere(t, e) {
    Nn.subVectors(t.center, this.origin);
    const n = Nn.dot(this.direction), s = Nn.dot(Nn) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    const o = Math.sqrt(r - s), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e);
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
    let n, s, r, o, a, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (n = (t.min.x - d.x) * c, s = (t.max.x - d.x) * c) : (n = (t.max.x - d.x) * c, s = (t.min.x - d.x) * c), h >= 0 ? (r = (t.min.y - d.y) * h, o = (t.max.y - d.y) * h) : (r = (t.max.y - d.y) * h, o = (t.min.y - d.y) * h), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o), u >= 0 ? (a = (t.min.z - d.z) * u, l = (t.max.z - d.z) * u) : (a = (t.max.z - d.z) * u, l = (t.min.z - d.z) * u), n > l || a > s) || ((a > n || n !== n) && (n = a), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, Nn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    Wo.subVectors(e, t), br.subVectors(n, t), Xo.crossVectors(Wo, br);
    let o = this.direction.dot(Xo), a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    Qn.subVectors(this.origin, t);
    const l = a * this.direction.dot(br.crossVectors(Qn, br));
    if (l < 0)
      return null;
    const c = a * this.direction.dot(Wo.cross(Qn));
    if (c < 0 || l + c > o)
      return null;
    const h = -a * Qn.dot(Xo);
    return h < 0 ? null : this.at(h / o, r);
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
class me {
  constructor(t, e, n, s, r, o, a, l, c, h, u, d, f, v, g, p) {
    me.prototype.isMatrix4 = !0, this.elements = [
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
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, l, c, h, u, d, f, v, g, p);
  }
  set(t, e, n, s, r, o, a, l, c, h, u, d, f, v, g, p) {
    const m = this.elements;
    return m[0] = t, m[4] = e, m[8] = n, m[12] = s, m[1] = r, m[5] = o, m[9] = a, m[13] = l, m[2] = c, m[6] = h, m[10] = u, m[14] = d, m[3] = f, m[7] = v, m[11] = g, m[15] = p, this;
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
    return new me().fromArray(this.elements);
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
    const e = this.elements, n = t.elements, s = 1 / Hi.setFromMatrixColumn(t, 0).length(), r = 1 / Hi.setFromMatrixColumn(t, 1).length(), o = 1 / Hi.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = o * h, f = o * u, v = a * h, g = a * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + v * c, e[5] = d - g * c, e[9] = -a * l, e[2] = g - d * c, e[6] = v + f * c, e[10] = o * l;
    } else if (t.order === "YXZ") {
      const d = l * h, f = l * u, v = c * h, g = c * u;
      e[0] = d + g * a, e[4] = v * a - f, e[8] = o * c, e[1] = o * u, e[5] = o * h, e[9] = -a, e[2] = f * a - v, e[6] = g + d * a, e[10] = o * l;
    } else if (t.order === "ZXY") {
      const d = l * h, f = l * u, v = c * h, g = c * u;
      e[0] = d - g * a, e[4] = -o * u, e[8] = v + f * a, e[1] = f + v * a, e[5] = o * h, e[9] = g - d * a, e[2] = -o * c, e[6] = a, e[10] = o * l;
    } else if (t.order === "ZYX") {
      const d = o * h, f = o * u, v = a * h, g = a * u;
      e[0] = l * h, e[4] = v * c - f, e[8] = d * c + g, e[1] = l * u, e[5] = g * c + d, e[9] = f * c - v, e[2] = -c, e[6] = a * l, e[10] = o * l;
    } else if (t.order === "YZX") {
      const d = o * l, f = o * c, v = a * l, g = a * c;
      e[0] = l * h, e[4] = g - d * u, e[8] = v * u + f, e[1] = u, e[5] = o * h, e[9] = -a * h, e[2] = -c * h, e[6] = f * u + v, e[10] = d - g * u;
    } else if (t.order === "XZY") {
      const d = o * l, f = o * c, v = a * l, g = a * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + g, e[5] = o * h, e[9] = f * u - v, e[2] = v * u - f, e[6] = a * h, e[10] = g * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(du, t, fu);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return hn.subVectors(t, e), hn.lengthSq() === 0 && (hn.z = 1), hn.normalize(), ti.crossVectors(n, hn), ti.lengthSq() === 0 && (Math.abs(n.z) === 1 ? hn.x += 1e-4 : hn.z += 1e-4, hn.normalize(), ti.crossVectors(n, hn)), ti.normalize(), Tr.crossVectors(hn, ti), s[0] = ti.x, s[4] = Tr.x, s[8] = hn.x, s[1] = ti.y, s[5] = Tr.y, s[9] = hn.y, s[2] = ti.z, s[6] = Tr.z, s[10] = hn.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], v = n[2], g = n[6], p = n[10], m = n[14], w = n[3], M = n[7], x = n[11], U = n[15], C = s[0], D = s[4], L = s[8], b = s[12], S = s[1], F = s[5], W = s[9], H = s[13], Y = s[2], nt = s[6], $ = s[10], ct = s[14], Z = s[3], ft = s[7], xt = s[11], Rt = s[15];
    return r[0] = o * C + a * S + l * Y + c * Z, r[4] = o * D + a * F + l * nt + c * ft, r[8] = o * L + a * W + l * $ + c * xt, r[12] = o * b + a * H + l * ct + c * Rt, r[1] = h * C + u * S + d * Y + f * Z, r[5] = h * D + u * F + d * nt + f * ft, r[9] = h * L + u * W + d * $ + f * xt, r[13] = h * b + u * H + d * ct + f * Rt, r[2] = v * C + g * S + p * Y + m * Z, r[6] = v * D + g * F + p * nt + m * ft, r[10] = v * L + g * W + p * $ + m * xt, r[14] = v * b + g * H + p * ct + m * Rt, r[3] = w * C + M * S + x * Y + U * Z, r[7] = w * D + M * F + x * nt + U * ft, r[11] = w * L + M * W + x * $ + U * xt, r[15] = w * b + M * H + x * ct + U * Rt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], o = t[1], a = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], f = t[14], v = t[3], g = t[7], p = t[11], m = t[15];
    return v * (+r * l * u - s * c * u - r * a * d + n * c * d + s * a * f - n * l * f) + g * (+e * l * f - e * c * d + r * o * d - s * o * f + s * c * h - r * l * h) + p * (+e * c * u - e * a * f - r * o * u + n * o * f + r * a * h - n * c * h) + m * (-s * a * h - e * l * u + e * a * d + s * o * u - n * o * d + n * l * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], f = t[11], v = t[12], g = t[13], p = t[14], m = t[15], w = u * p * c - g * d * c + g * l * f - a * p * f - u * l * m + a * d * m, M = v * d * c - h * p * c - v * l * f + o * p * f + h * l * m - o * d * m, x = h * g * c - v * u * c + v * a * f - o * g * f - h * a * m + o * u * m, U = v * u * l - h * g * l - v * a * d + o * g * d + h * a * p - o * u * p, C = e * w + n * M + s * x + r * U;
    if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const D = 1 / C;
    return t[0] = w * D, t[1] = (g * d * r - u * p * r - g * s * f + n * p * f + u * s * m - n * d * m) * D, t[2] = (a * p * r - g * l * r + g * s * c - n * p * c - a * s * m + n * l * m) * D, t[3] = (u * l * r - a * d * r - u * s * c + n * d * c + a * s * f - n * l * f) * D, t[4] = M * D, t[5] = (h * p * r - v * d * r + v * s * f - e * p * f - h * s * m + e * d * m) * D, t[6] = (v * l * r - o * p * r - v * s * c + e * p * c + o * s * m - e * l * m) * D, t[7] = (o * d * r - h * l * r + h * s * c - e * d * c - o * s * f + e * l * f) * D, t[8] = x * D, t[9] = (v * u * r - h * g * r - v * n * f + e * g * f + h * n * m - e * u * m) * D, t[10] = (o * g * r - v * a * r + v * n * c - e * g * c - o * n * m + e * a * m) * D, t[11] = (h * a * r - o * u * r - h * n * c + e * u * c + o * n * f - e * a * f) * D, t[12] = U * D, t[13] = (h * g * s - v * u * s + v * n * d - e * g * d - h * n * p + e * u * p) * D, t[14] = (v * a * s - o * g * s - v * n * l + e * g * l + o * n * p - e * a * p) * D, t[15] = (o * u * s - h * a * s + h * n * l - e * u * l - o * n * d + e * a * d) * D, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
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
    const n = Math.cos(e), s = Math.sin(e), r = 1 - n, o = t.x, a = t.y, l = t.z, c = r * o, h = r * a;
    return this.set(
      c * o + n,
      c * a - s * l,
      c * l + s * a,
      0,
      c * a + s * l,
      h * a + n,
      h * l - s * o,
      0,
      c * l - s * a,
      h * l + s * o,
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
  makeShear(t, e, n, s, r, o) {
    return this.set(
      1,
      n,
      r,
      0,
      t,
      1,
      o,
      0,
      e,
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const s = this.elements, r = e._x, o = e._y, a = e._z, l = e._w, c = r + r, h = o + o, u = a + a, d = r * c, f = r * h, v = r * u, g = o * h, p = o * u, m = a * u, w = l * c, M = l * h, x = l * u, U = n.x, C = n.y, D = n.z;
    return s[0] = (1 - (g + m)) * U, s[1] = (f + x) * U, s[2] = (v - M) * U, s[3] = 0, s[4] = (f - x) * C, s[5] = (1 - (d + m)) * C, s[6] = (p + w) * C, s[7] = 0, s[8] = (v + M) * D, s[9] = (p - w) * D, s[10] = (1 - (d + g)) * D, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = Hi.set(s[0], s[1], s[2]).length();
    const o = Hi.set(s[4], s[5], s[6]).length(), a = Hi.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], yn.copy(this);
    const c = 1 / r, h = 1 / o, u = 1 / a;
    return yn.elements[0] *= c, yn.elements[1] *= c, yn.elements[2] *= c, yn.elements[4] *= h, yn.elements[5] *= h, yn.elements[6] *= h, yn.elements[8] *= u, yn.elements[9] *= u, yn.elements[10] *= u, e.setFromRotationMatrix(yn), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, s, r, o, a = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - s), u = (e + t) / (e - t), d = (n + s) / (n - s);
    let f, v;
    if (a === 2e3)
      f = -(o + r) / (o - r), v = -2 * o * r / (o - r);
    else if (a === 2001)
      f = -o / (o - r), v = -o * r / (o - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = v, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, o, a = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - s), u = 1 / (o - r), d = (e + t) * c, f = (n + s) * h;
    let v, g;
    if (a === 2e3)
      v = (o + r) * u, g = -2 * u;
    else if (a === 2001)
      v = r * u, g = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -f, l[2] = 0, l[6] = 0, l[10] = g, l[14] = -v, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++)
      if (e[s] !== n[s]) return !1;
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
const Hi = /* @__PURE__ */ new T(), yn = /* @__PURE__ */ new me(), du = /* @__PURE__ */ new T(0, 0, 0), fu = /* @__PURE__ */ new T(1, 1, 1), ti = /* @__PURE__ */ new T(), Tr = /* @__PURE__ */ new T(), hn = /* @__PURE__ */ new T(), Jl = /* @__PURE__ */ new me(), jl = /* @__PURE__ */ new Ks();
class Pn {
  constructor(t = 0, e = 0, n = 0, s = Pn.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = s;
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
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const s = t.elements, r = s[0], o = s[4], a = s[8], l = s[1], c = s[5], h = s[9], u = s[2], d = s[6], f = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Ve(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ve(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ve(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Ve(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Ve(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, f));
        break;
      case "XZY":
        this._z = Math.asin(-Ve(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Jl.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Jl, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return jl.setFromEuler(this), this.setFromQuaternion(jl, t);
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
Pn.DEFAULT_ORDER = "XYZ";
class hh {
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
let pu = 0;
const Kl = /* @__PURE__ */ new T(), Wi = /* @__PURE__ */ new Ks(), Bn = /* @__PURE__ */ new me(), Ar = /* @__PURE__ */ new T(), Ls = /* @__PURE__ */ new T(), mu = /* @__PURE__ */ new T(), gu = /* @__PURE__ */ new Ks(), Ql = /* @__PURE__ */ new T(1, 0, 0), tc = /* @__PURE__ */ new T(0, 1, 0), ec = /* @__PURE__ */ new T(0, 0, 1), nc = { type: "added" }, vu = { type: "removed" }, Xi = { type: "childadded", child: null }, qo = { type: "childremoved", child: null };
class Le extends ps {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: pu++ }), this.uuid = Hn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Le.DEFAULT_UP.clone();
    const t = new T(), e = new Pn(), n = new Ks(), s = new T(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(r), n._onChange(o), Object.defineProperties(this, {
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
        value: s
      },
      modelViewMatrix: {
        value: new me()
      },
      normalMatrix: {
        value: new Kt()
      }
    }), this.matrix = new me(), this.matrixWorld = new me(), this.matrixAutoUpdate = Le.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new hh(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return Wi.setFromAxisAngle(t, e), this.quaternion.multiply(Wi), this;
  }
  rotateOnWorldAxis(t, e) {
    return Wi.setFromAxisAngle(t, e), this.quaternion.premultiply(Wi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Ql, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(tc, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(ec, t);
  }
  translateOnAxis(t, e) {
    return Kl.copy(t).applyQuaternion(this.quaternion), this.position.add(Kl.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Ql, t);
  }
  translateY(t) {
    return this.translateOnAxis(tc, t);
  }
  translateZ(t) {
    return this.translateOnAxis(ec, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Bn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Ar.copy(t) : Ar.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), Ls.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Bn.lookAt(Ls, Ar, this.up) : Bn.lookAt(Ar, Ls, this.up), this.quaternion.setFromRotationMatrix(Bn), s && (Bn.extractRotation(s.matrixWorld), Wi.setFromRotationMatrix(Bn), this.quaternion.premultiply(Wi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(nc), Xi.child = t, this.dispatchEvent(Xi), Xi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(vu), qo.child = t, this.dispatchEvent(qo), qo.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Bn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Bn.multiply(t.parent.matrixWorld)), t.applyMatrix4(Bn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(nc), Xi.child = t, this.dispatchEvent(Xi), Xi.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0)
        return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, o = s.length; r < o; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ls, t, mu), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ls, gu, t), t;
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
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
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
    for (let n = 0, s = e.length; n < s; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const s = this.children;
      for (let r = 0, o = s.length; r < o; r++)
        s[r].updateWorldMatrix(!1, !0);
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
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function r(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l))
          for (let c = 0, h = l.length; c < h; c++) {
            const u = l[c];
            r(t.shapes, u);
          }
        else
          r(t.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          a.push(r(t.materials, this.material[l]));
        s.material = a;
      } else
        s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++)
        s.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        s.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const a = o(t.geometries), l = o(t.materials), c = o(t.textures), h = o(t.images), u = o(t.shapes), d = o(t.skeletons), f = o(t.animations), v = o(t.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), v.length > 0 && (n.nodes = v);
    }
    return n.object = s, n;
    function o(a) {
      const l = [];
      for (const c in a) {
        const h = a[c];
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
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
Le.DEFAULT_UP = /* @__PURE__ */ new T(0, 1, 0);
Le.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Sn = /* @__PURE__ */ new T(), zn = /* @__PURE__ */ new T(), Yo = /* @__PURE__ */ new T(), On = /* @__PURE__ */ new T(), qi = /* @__PURE__ */ new T(), Yi = /* @__PURE__ */ new T(), ic = /* @__PURE__ */ new T(), $o = /* @__PURE__ */ new T(), Zo = /* @__PURE__ */ new T(), Jo = /* @__PURE__ */ new T(), jo = /* @__PURE__ */ new de(), Ko = /* @__PURE__ */ new de(), Qo = /* @__PURE__ */ new de();
class vn {
  constructor(t = new T(), e = new T(), n = new T()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), Sn.subVectors(t, e), s.cross(Sn);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, s, r) {
    Sn.subVectors(s, e), zn.subVectors(n, e), Yo.subVectors(t, e);
    const o = Sn.dot(Sn), a = Sn.dot(zn), l = Sn.dot(Yo), c = zn.dot(zn), h = zn.dot(Yo), u = o * c - a * a;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const d = 1 / u, f = (c * l - a * h) * d, v = (o * h - a * l) * d;
    return r.set(1 - f - v, v, f);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, On) === null ? !1 : On.x >= 0 && On.y >= 0 && On.x + On.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, o, a, l) {
    return this.getBarycoord(t, e, n, s, On) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, On.x), l.addScaledVector(o, On.y), l.addScaledVector(a, On.z), l);
  }
  static getInterpolatedAttribute(t, e, n, s, r, o) {
    return jo.setScalar(0), Ko.setScalar(0), Qo.setScalar(0), jo.fromBufferAttribute(t, e), Ko.fromBufferAttribute(t, n), Qo.fromBufferAttribute(t, s), o.setScalar(0), o.addScaledVector(jo, r.x), o.addScaledVector(Ko, r.y), o.addScaledVector(Qo, r.z), o;
  }
  static isFrontFacing(t, e, n, s) {
    return Sn.subVectors(n, e), zn.subVectors(t, e), Sn.cross(zn).dot(s) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return Sn.subVectors(this.c, this.b), zn.subVectors(this.a, this.b), Sn.cross(zn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return vn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return vn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return vn.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return vn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return vn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let o, a;
    qi.subVectors(s, n), Yi.subVectors(r, n), $o.subVectors(t, n);
    const l = qi.dot($o), c = Yi.dot($o);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Zo.subVectors(t, s);
    const h = qi.dot(Zo), u = Yi.dot(Zo);
    if (h >= 0 && u <= h)
      return e.copy(s);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return o = l / (l - h), e.copy(n).addScaledVector(qi, o);
    Jo.subVectors(t, r);
    const f = qi.dot(Jo), v = Yi.dot(Jo);
    if (v >= 0 && f <= v)
      return e.copy(r);
    const g = f * c - l * v;
    if (g <= 0 && c >= 0 && v <= 0)
      return a = c / (c - v), e.copy(n).addScaledVector(Yi, a);
    const p = h * v - f * u;
    if (p <= 0 && u - h >= 0 && f - v >= 0)
      return ic.subVectors(r, s), a = (u - h) / (u - h + (f - v)), e.copy(s).addScaledVector(ic, a);
    const m = 1 / (p + g + d);
    return o = g * m, a = d * m, e.copy(n).addScaledVector(qi, o).addScaledVector(Yi, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const uh = {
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
}, ei = { h: 0, s: 0, l: 0 }, Cr = { h: 0, s: 0, l: 0 };
function ta(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class gt {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Pe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, ue.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, s = ue.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, ue.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, n, s = ue.workingColorSpace) {
    if (t = eu(t, 1), e = Ve(e, 0, 1), n = Ve(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = ta(o, r, t + 1 / 3), this.g = ta(o, r, t), this.b = ta(o, r, t - 1 / 3);
    }
    return ue.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = Pe) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const o = s[1], a = s[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              e
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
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
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], o = r.length;
      if (o === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e
        );
      if (o === 6)
        return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Pe) {
    const n = uh[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Wn(t.r), this.g = Wn(t.g), this.b = Wn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = cs(t.r), this.g = cs(t.g), this.b = cs(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Pe) {
    return ue.fromWorkingColorSpace(je.copy(this), t), Math.round(Ve(je.r * 255, 0, 255)) * 65536 + Math.round(Ve(je.g * 255, 0, 255)) * 256 + Math.round(Ve(je.b * 255, 0, 255));
  }
  getHexString(t = Pe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = ue.workingColorSpace) {
    ue.fromWorkingColorSpace(je.copy(this), e);
    const n = je.r, s = je.g, r = je.b, o = Math.max(n, s, r), a = Math.min(n, s, r);
    let l, c;
    const h = (a + o) / 2;
    if (a === o)
      l = 0, c = 0;
    else {
      const u = o - a;
      switch (c = h <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
        case n:
          l = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - s) / u + 4;
          break;
      }
      l /= 6;
    }
    return t.h = l, t.s = c, t.l = h, t;
  }
  getRGB(t, e = ue.workingColorSpace) {
    return ue.fromWorkingColorSpace(je.copy(this), e), t.r = je.r, t.g = je.g, t.b = je.b, t;
  }
  getStyle(t = Pe) {
    ue.fromWorkingColorSpace(je.copy(this), t);
    const e = je.r, n = je.g, s = je.b;
    return t !== Pe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(ei), this.setHSL(ei.h + t, ei.s + e, ei.l + n);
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
    this.getHSL(ei), t.getHSL(Cr);
    const n = Bo(ei.h, Cr.h, e), s = Bo(ei.s, Cr.s, e), r = Bo(ei.l, Cr.l, e);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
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
const je = /* @__PURE__ */ new gt();
gt.NAMES = uh;
let _u = 0;
class ri extends ps {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: _u++ }), this.uuid = Hn(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new gt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
        const s = this[e];
        if (s === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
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
    function s(r) {
      const o = [];
      for (const a in r) {
        const l = r[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (e) {
      const r = s(t.textures), o = s(t.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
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
      const s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r)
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
class ie extends ri {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new gt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Pn(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Ue = /* @__PURE__ */ new T(), Rr = /* @__PURE__ */ new rt();
class Re {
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
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        Rr.fromBufferAttribute(this, e), Rr.applyMatrix3(t), this.setXY(e, Rr.x, Rr.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Ue.fromBufferAttribute(this, e), Ue.applyMatrix3(t), this.setXYZ(e, Ue.x, Ue.y, Ue.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ue.fromBufferAttribute(this, e), Ue.applyMatrix4(t), this.setXYZ(e, Ue.x, Ue.y, Ue.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ue.fromBufferAttribute(this, e), Ue.applyNormalMatrix(t), this.setXYZ(e, Ue.x, Ue.y, Ue.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ue.fromBufferAttribute(this, e), Ue.transformDirection(t), this.setXYZ(e, Ue.x, Ue.y, Ue.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Rn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Se(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = Se(e, this.array), n = Se(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = Se(e, this.array), n = Se(n, this.array), s = Se(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = Se(e, this.array), n = Se(n, this.array), s = Se(s, this.array), r = Se(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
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
class dh extends Re {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class fh extends Re {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class ae extends Re {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let xu = 0;
const mn = /* @__PURE__ */ new me(), ea = /* @__PURE__ */ new Le(), $i = /* @__PURE__ */ new T(), un = /* @__PURE__ */ new Ti(), Fs = /* @__PURE__ */ new Ti(), Ge = /* @__PURE__ */ new T();
class be extends ps {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: xu++ }), this.uuid = Hn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (ah(t) ? fh : dh)(t, 1) : this.index = t, this;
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
      const r = new Kt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return mn.makeRotationFromQuaternion(t), this.applyMatrix4(mn), this;
  }
  rotateX(t) {
    return mn.makeRotationX(t), this.applyMatrix4(mn), this;
  }
  rotateY(t) {
    return mn.makeRotationY(t), this.applyMatrix4(mn), this;
  }
  rotateZ(t) {
    return mn.makeRotationZ(t), this.applyMatrix4(mn), this;
  }
  translate(t, e, n) {
    return mn.makeTranslation(t, e, n), this.applyMatrix4(mn), this;
  }
  scale(t, e, n) {
    return mn.makeScale(t, e, n), this.applyMatrix4(mn), this;
  }
  lookAt(t) {
    return ea.lookAt(t), ea.updateMatrix(), this.applyMatrix4(ea.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter($i).negate(), this.translate($i.x, $i.y, $i.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const o = t[s];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new ae(n, 3));
    } else {
      for (let n = 0, s = e.count; n < s; n++) {
        const r = t[n];
        e.setXYZ(n, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Ti());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new T(-1 / 0, -1 / 0, -1 / 0),
        new T(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          un.setFromBufferAttribute(r), this.morphTargetsRelative ? (Ge.addVectors(this.boundingBox.min, un.min), this.boundingBox.expandByPoint(Ge), Ge.addVectors(this.boundingBox.max, un.max), this.boundingBox.expandByPoint(Ge)) : (this.boundingBox.expandByPoint(un.min), this.boundingBox.expandByPoint(un.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ai());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new T(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (un.setFromBufferAttribute(t), e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r];
          Fs.setFromBufferAttribute(a), this.morphTargetsRelative ? (Ge.addVectors(un.min, Fs.min), un.expandByPoint(Ge), Ge.addVectors(un.max, Fs.max), un.expandByPoint(Ge)) : (un.expandByPoint(Fs.min), un.expandByPoint(Fs.max));
        }
      un.getCenter(n);
      let s = 0;
      for (let r = 0, o = t.count; r < o; r++)
        Ge.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(Ge));
      if (e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = a.count; c < h; c++)
            Ge.fromBufferAttribute(a, c), l && ($i.fromBufferAttribute(t, c), Ge.add($i)), s = Math.max(s, n.distanceToSquared(Ge));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Re(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let L = 0; L < n.count; L++)
      a[L] = new T(), l[L] = new T();
    const c = new T(), h = new T(), u = new T(), d = new rt(), f = new rt(), v = new rt(), g = new T(), p = new T();
    function m(L, b, S) {
      c.fromBufferAttribute(n, L), h.fromBufferAttribute(n, b), u.fromBufferAttribute(n, S), d.fromBufferAttribute(r, L), f.fromBufferAttribute(r, b), v.fromBufferAttribute(r, S), h.sub(c), u.sub(c), f.sub(d), v.sub(d);
      const F = 1 / (f.x * v.y - v.x * f.y);
      isFinite(F) && (g.copy(h).multiplyScalar(v.y).addScaledVector(u, -f.y).multiplyScalar(F), p.copy(u).multiplyScalar(f.x).addScaledVector(h, -v.x).multiplyScalar(F), a[L].add(g), a[b].add(g), a[S].add(g), l[L].add(p), l[b].add(p), l[S].add(p));
    }
    let w = this.groups;
    w.length === 0 && (w = [{
      start: 0,
      count: t.count
    }]);
    for (let L = 0, b = w.length; L < b; ++L) {
      const S = w[L], F = S.start, W = S.count;
      for (let H = F, Y = F + W; H < Y; H += 3)
        m(
          t.getX(H + 0),
          t.getX(H + 1),
          t.getX(H + 2)
        );
    }
    const M = new T(), x = new T(), U = new T(), C = new T();
    function D(L) {
      U.fromBufferAttribute(s, L), C.copy(U);
      const b = a[L];
      M.copy(b), M.sub(U.multiplyScalar(U.dot(b))).normalize(), x.crossVectors(C, b);
      const F = x.dot(l[L]) < 0 ? -1 : 1;
      o.setXYZW(L, M.x, M.y, M.z, F);
    }
    for (let L = 0, b = w.length; L < b; ++L) {
      const S = w[L], F = S.start, W = S.count;
      for (let H = F, Y = F + W; H < Y; H += 3)
        D(t.getX(H + 0)), D(t.getX(H + 1)), D(t.getX(H + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Re(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let d = 0, f = n.count; d < f; d++)
          n.setXYZ(d, 0, 0, 0);
      const s = new T(), r = new T(), o = new T(), a = new T(), l = new T(), c = new T(), h = new T(), u = new T();
      if (t)
        for (let d = 0, f = t.count; d < f; d += 3) {
          const v = t.getX(d + 0), g = t.getX(d + 1), p = t.getX(d + 2);
          s.fromBufferAttribute(e, v), r.fromBufferAttribute(e, g), o.fromBufferAttribute(e, p), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), a.fromBufferAttribute(n, v), l.fromBufferAttribute(n, g), c.fromBufferAttribute(n, p), a.add(h), l.add(h), c.add(h), n.setXYZ(v, a.x, a.y, a.z), n.setXYZ(g, l.x, l.y, l.z), n.setXYZ(p, c.x, c.y, c.z);
        }
      else
        for (let d = 0, f = e.count; d < f; d += 3)
          s.fromBufferAttribute(e, d + 0), r.fromBufferAttribute(e, d + 1), o.fromBufferAttribute(e, d + 2), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      Ge.fromBufferAttribute(t, e), Ge.normalize(), t.setXYZ(e, Ge.x, Ge.y, Ge.z);
  }
  toNonIndexed() {
    function t(a, l) {
      const c = a.array, h = a.itemSize, u = a.normalized, d = new c.constructor(l.length * h);
      let f = 0, v = 0;
      for (let g = 0, p = l.length; g < p; g++) {
        a.isInterleavedBufferAttribute ? f = l[g] * a.data.stride + a.offset : f = l[g] * h;
        for (let m = 0; m < h; m++)
          d[v++] = c[f++];
      }
      return new Re(d, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new be(), n = this.index.array, s = this.attributes;
    for (const a in s) {
      const l = s[a], c = t(l, n);
      e.setAttribute(a, c);
    }
    const r = this.morphAttributes;
    for (const a in r) {
      const l = [], c = r[a];
      for (let h = 0, u = c.length; h < u; h++) {
        const d = c[h], f = t(d, n);
        l.push(f);
      }
      e.morphAttributes[a] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const c = o[a];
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
    const s = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, d = c.length; u < d; u++) {
        const f = c[u];
        h.push(f.toJSON(t.data));
      }
      h.length > 0 && (s[l] = h, r = !0);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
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
    const s = t.attributes;
    for (const c in s) {
      const h = s[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [], u = r[c];
      for (let d = 0, f = u.length; d < f; d++)
        h.push(u[d].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const o = t.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      const u = o[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = t.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const sc = /* @__PURE__ */ new me(), mi = /* @__PURE__ */ new Aa(), Pr = /* @__PURE__ */ new Ai(), rc = /* @__PURE__ */ new T(), Dr = /* @__PURE__ */ new T(), Lr = /* @__PURE__ */ new T(), Fr = /* @__PURE__ */ new T(), na = /* @__PURE__ */ new T(), Ir = /* @__PURE__ */ new T(), oc = /* @__PURE__ */ new T(), Ur = /* @__PURE__ */ new T();
class z extends Le {
  constructor(t = new be(), e = new ie()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const a = this.morphTargetInfluences;
    if (r && a) {
      Ir.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = a[l], u = r[l];
        h !== 0 && (na.fromBufferAttribute(u, t), o ? Ir.addScaledVector(na, h) : Ir.addScaledVector(na.sub(e), h));
      }
      e.add(Ir);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Pr.copy(n.boundingSphere), Pr.applyMatrix4(r), mi.copy(t.ray).recast(t.near), !(Pr.containsPoint(mi.origin) === !1 && (mi.intersectSphere(Pr, rc) === null || mi.origin.distanceToSquared(rc) > (t.far - t.near) ** 2)) && (sc.copy(r).invert(), mi.copy(t.ray).applyMatrix4(sc), !(n.boundingBox !== null && mi.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, mi)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let v = 0, g = d.length; v < g; v++) {
          const p = d[v], m = o[p.materialIndex], w = Math.max(p.start, f.start), M = Math.min(a.count, Math.min(p.start + p.count, f.start + f.count));
          for (let x = w, U = M; x < U; x += 3) {
            const C = a.getX(x), D = a.getX(x + 1), L = a.getX(x + 2);
            s = Nr(this, m, t, n, c, h, u, C, D, L), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = p.materialIndex, e.push(s));
          }
        }
      else {
        const v = Math.max(0, f.start), g = Math.min(a.count, f.start + f.count);
        for (let p = v, m = g; p < m; p += 3) {
          const w = a.getX(p), M = a.getX(p + 1), x = a.getX(p + 2);
          s = Nr(this, o, t, n, c, h, u, w, M, x), s && (s.faceIndex = Math.floor(p / 3), e.push(s));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let v = 0, g = d.length; v < g; v++) {
          const p = d[v], m = o[p.materialIndex], w = Math.max(p.start, f.start), M = Math.min(l.count, Math.min(p.start + p.count, f.start + f.count));
          for (let x = w, U = M; x < U; x += 3) {
            const C = x, D = x + 1, L = x + 2;
            s = Nr(this, m, t, n, c, h, u, C, D, L), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = p.materialIndex, e.push(s));
          }
        }
      else {
        const v = Math.max(0, f.start), g = Math.min(l.count, f.start + f.count);
        for (let p = v, m = g; p < m; p += 3) {
          const w = p, M = p + 1, x = p + 2;
          s = Nr(this, o, t, n, c, h, u, w, M, x), s && (s.faceIndex = Math.floor(p / 3), e.push(s));
        }
      }
  }
}
function Mu(i, t, e, n, s, r, o, a) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(o, r, s, !0, a) : l = n.intersectTriangle(s, r, o, t.side === 0, a), l === null) return null;
  Ur.copy(a), Ur.applyMatrix4(i.matrixWorld);
  const c = e.ray.origin.distanceTo(Ur);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: Ur.clone(),
    object: i
  };
}
function Nr(i, t, e, n, s, r, o, a, l, c) {
  i.getVertexPosition(a, Dr), i.getVertexPosition(l, Lr), i.getVertexPosition(c, Fr);
  const h = Mu(i, t, e, n, Dr, Lr, Fr, oc);
  if (h) {
    const u = new T();
    vn.getBarycoord(oc, Dr, Lr, Fr, u), s && (h.uv = vn.getInterpolatedAttribute(s, a, l, c, u, new rt())), r && (h.uv1 = vn.getInterpolatedAttribute(r, a, l, c, u, new rt())), o && (h.normal = vn.getInterpolatedAttribute(o, a, l, c, u, new T()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = {
      a,
      b: l,
      c,
      normal: new T(),
      materialIndex: 0
    };
    vn.getNormal(Dr, Lr, Fr, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class qt extends be {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: o
    };
    const a = this;
    s = Math.floor(s), r = Math.floor(r), o = Math.floor(o);
    const l = [], c = [], h = [], u = [];
    let d = 0, f = 0;
    v("z", "y", "x", -1, -1, n, e, t, o, r, 0), v("z", "y", "x", 1, -1, n, e, -t, o, r, 1), v("x", "z", "y", 1, 1, t, n, e, s, o, 2), v("x", "z", "y", 1, -1, t, n, -e, s, o, 3), v("x", "y", "z", 1, -1, t, e, n, s, r, 4), v("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new ae(c, 3)), this.setAttribute("normal", new ae(h, 3)), this.setAttribute("uv", new ae(u, 2));
    function v(g, p, m, w, M, x, U, C, D, L, b) {
      const S = x / D, F = U / L, W = x / 2, H = U / 2, Y = C / 2, nt = D + 1, $ = L + 1;
      let ct = 0, Z = 0;
      const ft = new T();
      for (let xt = 0; xt < $; xt++) {
        const Rt = xt * F - H;
        for (let Jt = 0; Jt < nt; Jt++) {
          const oe = Jt * S - W;
          ft[g] = oe * w, ft[p] = Rt * M, ft[m] = Y, c.push(ft.x, ft.y, ft.z), ft[g] = 0, ft[p] = 0, ft[m] = C > 0 ? 1 : -1, h.push(ft.x, ft.y, ft.z), u.push(Jt / D), u.push(1 - xt / L), ct += 1;
        }
      }
      for (let xt = 0; xt < L; xt++)
        for (let Rt = 0; Rt < D; Rt++) {
          const Jt = d + Rt + nt * xt, oe = d + Rt + nt * (xt + 1), tt = d + (Rt + 1) + nt * (xt + 1), ht = d + (Rt + 1) + nt * xt;
          l.push(Jt, oe, ht), l.push(oe, tt, ht), Z += 6;
        }
      a.addGroup(f, Z, b), f += Z, d += ct;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new qt(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function hs(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const s = i[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function tn(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = hs(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function yu(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function ph(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : ue.workingColorSpace;
}
const no = { clone: hs, merge: tn };
var Su = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, wu = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Ce extends ri {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Su, this.fragmentShader = wu, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = hs(t.uniforms), this.uniformsGroups = yu(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const o = this.uniforms[s].value;
      o && o.isTexture ? e.uniforms[s] = {
        type: "t",
        value: o.toJSON(t).uuid
      } : o && o.isColor ? e.uniforms[s] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: o.toArray()
      } : e.uniforms[s] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class mh extends Le {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new me(), this.projectionMatrix = new me(), this.projectionMatrixInverse = new me(), this.coordinateSystem = 2e3;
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
const ni = /* @__PURE__ */ new T(), ac = /* @__PURE__ */ new rt(), lc = /* @__PURE__ */ new rt();
class fn extends mh {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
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
    this.fov = xa * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(No * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return xa * 2 * Math.atan(
      Math.tan(No * 0.5 * this.fov) / this.zoom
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
    ni.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(ni.x, ni.y).multiplyScalar(-t / ni.z), ni.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(ni.x, ni.y).multiplyScalar(-t / ni.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, ac, lc), e.subVectors(lc, ac);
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
  setViewOffset(t, e, n, s, r, o) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(No * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth, c = o.fullHeight;
      r += o.offsetX * s / l, e -= o.offsetY * n / c, s *= o.width / l, n *= o.height / c;
    }
    const a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const Zi = -90, Ji = 1;
class Eu extends Le {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new fn(Zi, Ji, t, e);
    s.layers = this.layers, this.add(s);
    const r = new fn(Zi, Ji, t, e);
    r.layers = this.layers, this.add(r);
    const o = new fn(Zi, Ji, t, e);
    o.layers = this.layers, this.add(o);
    const a = new fn(Zi, Ji, t, e);
    a.layers = this.layers, this.add(a);
    const l = new fn(Zi, Ji, t, e);
    l.layers = this.layers, this.add(l);
    const c = new fn(Zi, Ji, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, s, r, o, a, l] = e;
    for (const c of e) this.remove(c);
    if (t === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e)
      this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, o, a, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), v = t.xr.enabled;
    t.xr.enabled = !1;
    const g = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, o), t.setRenderTarget(n, 2, s), t.render(e, a), t.setRenderTarget(n, 3, s), t.render(e, l), t.setRenderTarget(n, 4, s), t.render(e, c), n.texture.generateMipmaps = g, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, d, f), t.xr.enabled = v, n.texture.needsPMREMUpdate = !0;
  }
}
class gh extends Ye {
  constructor(t, e, n, s, r, o, a, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, super(t, e, n, s, r, o, a, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class bu extends _n {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new gh(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, s = new qt(5, 5, 5), r = new Ce({
      name: "CubemapFromEquirect",
      uniforms: hs(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const o = new z(s, r), a = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new Eu(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let o = 0; o < 6; o++)
      t.setRenderTarget(this, o), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
const ia = /* @__PURE__ */ new T(), Tu = /* @__PURE__ */ new T(), Au = /* @__PURE__ */ new Kt();
class yi {
  constructor(t = new T(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const s = ia.subVectors(n, e).cross(Tu.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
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
    const n = t.delta(ia), s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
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
    const n = e || Au.getNormalMatrix(t), s = this.coplanarPoint(ia).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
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
const gi = /* @__PURE__ */ new Ai(), Br = /* @__PURE__ */ new T();
class Ca {
  constructor(t = new yi(), e = new yi(), n = new yi(), s = new yi(), r = new yi(), o = new yi()) {
    this.planes = [t, e, n, s, r, o];
  }
  set(t, e, n, s, r, o) {
    const a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = 2e3) {
    const n = this.planes, s = t.elements, r = s[0], o = s[1], a = s[2], l = s[3], c = s[4], h = s[5], u = s[6], d = s[7], f = s[8], v = s[9], g = s[10], p = s[11], m = s[12], w = s[13], M = s[14], x = s[15];
    if (n[0].setComponents(l - r, d - c, p - f, x - m).normalize(), n[1].setComponents(l + r, d + c, p + f, x + m).normalize(), n[2].setComponents(l + o, d + h, p + v, x + w).normalize(), n[3].setComponents(l - o, d - h, p - v, x - w).normalize(), n[4].setComponents(l - a, d - u, p - g, x - M).normalize(), e === 2e3)
      n[5].setComponents(l + a, d + u, p + g, x + M).normalize();
    else if (e === 2001)
      n[5].setComponents(a, u, g, M).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(gi);
  }
  intersectsSprite(t) {
    return gi.center.set(0, 0, 0), gi.radius = 0.7071067811865476, gi.applyMatrix4(t.matrixWorld), this.intersectsSphere(gi);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < s)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = e[n];
      if (Br.x = s.normal.x > 0 ? t.max.x : t.min.x, Br.y = s.normal.y > 0 ? t.max.y : t.min.y, Br.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Br) < 0)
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
function vh() {
  let i = null, t = !1, e = null, n = null;
  function s(r, o) {
    e(r, o), n = i.requestAnimationFrame(s);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = i.requestAnimationFrame(s), t = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      i = r;
    }
  };
}
function Cu(i) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(a, l) {
    const c = a.array, h = a.usage, u = c.byteLength, d = i.createBuffer();
    i.bindBuffer(l, d), i.bufferData(l, c, h), a.onUploadCallback();
    let f;
    if (c instanceof Float32Array)
      f = i.FLOAT;
    else if (c instanceof Uint16Array)
      a.isFloat16BufferAttribute ? f = i.HALF_FLOAT : f = i.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      f = i.SHORT;
    else if (c instanceof Uint32Array)
      f = i.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      f = i.INT;
    else if (c instanceof Int8Array)
      f = i.BYTE;
    else if (c instanceof Uint8Array)
      f = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      f = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: d,
      type: f,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: a.version,
      size: u
    };
  }
  function n(a, l, c) {
    const h = l.array, u = l.updateRanges;
    if (i.bindBuffer(c, a), u.length === 0)
      i.bufferSubData(c, 0, h);
    else {
      u.sort((f, v) => f.start - v.start);
      let d = 0;
      for (let f = 1; f < u.length; f++) {
        const v = u[d], g = u[f];
        g.start <= v.start + v.count + 1 ? v.count = Math.max(
          v.count,
          g.start + g.count - v.start
        ) : (++d, u[d] = g);
      }
      u.length = d + 1;
      for (let f = 0, v = u.length; f < v; f++) {
        const g = u[f];
        i.bufferSubData(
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
  function s(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = t.get(a);
    l && (i.deleteBuffer(l.buffer), t.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const h = t.get(a);
      (!h || h.version < a.version) && t.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const c = t.get(a);
    if (c === void 0)
      t.set(a, e(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, a, l), c.version = a.version;
    }
  }
  return {
    get: s,
    remove: r,
    update: o
  };
}
class Ne extends be {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, o = e / 2, a = Math.floor(n), l = Math.floor(s), c = a + 1, h = l + 1, u = t / a, d = e / l, f = [], v = [], g = [], p = [];
    for (let m = 0; m < h; m++) {
      const w = m * d - o;
      for (let M = 0; M < c; M++) {
        const x = M * u - r;
        v.push(x, -w, 0), g.push(0, 0, 1), p.push(M / a), p.push(1 - m / l);
      }
    }
    for (let m = 0; m < l; m++)
      for (let w = 0; w < a; w++) {
        const M = w + c * m, x = w + c * (m + 1), U = w + 1 + c * (m + 1), C = w + 1 + c * m;
        f.push(M, x, C), f.push(x, U, C);
      }
    this.setIndex(f), this.setAttribute("position", new ae(v, 3)), this.setAttribute("normal", new ae(g, 3)), this.setAttribute("uv", new ae(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ne(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var Ru = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Pu = `#ifdef USE_ALPHAHASH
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
#endif`, Du = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Lu = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Fu = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Iu = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Uu = `#ifdef USE_AOMAP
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
#endif`, Nu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Bu = `#ifdef USE_BATCHING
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
#endif`, zu = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Ou = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, ku = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Gu = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Vu = `#ifdef USE_IRIDESCENCE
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
#endif`, Hu = `#ifdef USE_BUMPMAP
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
#endif`, Wu = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Xu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, qu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Yu = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, $u = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Zu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Ju = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, ju = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Ku = `#define PI 3.141592653589793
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
} // validated`, Qu = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, td = `vec3 transformedNormal = objectNormal;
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
#endif`, ed = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, nd = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, id = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, sd = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, rd = "gl_FragColor = linearToOutputTexel( gl_FragColor );", od = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, ad = `#ifdef USE_ENVMAP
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
#endif`, ld = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, cd = `#ifdef USE_ENVMAP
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
#endif`, hd = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, ud = `#ifdef USE_ENVMAP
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
#endif`, dd = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, fd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, pd = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, md = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, gd = `#ifdef USE_GRADIENTMAP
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
}`, vd = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, _d = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, xd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Md = `uniform bool receiveShadow;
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
#endif`, yd = `#ifdef USE_ENVMAP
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
#endif`, Sd = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, wd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Ed = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, bd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Td = `PhysicalMaterial material;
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
#endif`, Ad = `struct PhysicalMaterial {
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
}`, Cd = `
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
#endif`, Rd = `#if defined( RE_IndirectDiffuse )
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
#endif`, Pd = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Dd = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Ld = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Fd = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Id = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Ud = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Nd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Bd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, zd = `#if defined( USE_POINTS_UV )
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
#endif`, Od = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, kd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Gd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Vd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Hd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Wd = `#ifdef USE_MORPHTARGETS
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
#endif`, Xd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, qd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, Yd = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, $d = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Zd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Jd = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, jd = `#ifdef USE_NORMALMAP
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
#endif`, Kd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Qd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, tf = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, ef = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, nf = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, sf = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, rf = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, of = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, af = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, lf = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, cf = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, hf = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, uf = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, df = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, ff = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, pf = `float getShadowMask() {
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
}`, mf = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, gf = `#ifdef USE_SKINNING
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
#endif`, vf = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, _f = `#ifdef USE_SKINNING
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
#endif`, xf = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Mf = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, yf = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Sf = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, wf = `#ifdef USE_TRANSMISSION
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
#endif`, Ef = `#ifdef USE_TRANSMISSION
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
#endif`, bf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Tf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Af = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Cf = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Rf = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Pf = `uniform sampler2D t2D;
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
}`, Df = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Lf = `#ifdef ENVMAP_TYPE_CUBE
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
}`, Ff = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, If = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Uf = `#include <common>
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
}`, Nf = `#if DEPTH_PACKING == 3200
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
}`, Bf = `#define DISTANCE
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
}`, zf = `#define DISTANCE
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
}`, Of = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, kf = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Gf = `uniform float scale;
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
}`, Vf = `uniform vec3 diffuse;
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
}`, Hf = `#include <common>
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
}`, Wf = `uniform vec3 diffuse;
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
}`, Xf = `#define LAMBERT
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
}`, qf = `#define LAMBERT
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
}`, Yf = `#define MATCAP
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
}`, $f = `#define MATCAP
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
}`, Zf = `#define NORMAL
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
}`, Jf = `#define NORMAL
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
}`, jf = `#define PHONG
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
}`, Kf = `#define PHONG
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
}`, Qf = `#define STANDARD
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
}`, tp = `#define STANDARD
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
}`, ep = `#define TOON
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
}`, np = `#define TOON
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
}`, ip = `uniform float size;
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
}`, sp = `uniform vec3 diffuse;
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
}`, rp = `#include <common>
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
}`, op = `uniform vec3 color;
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
}`, ap = `uniform float rotation;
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
}`, lp = `uniform vec3 diffuse;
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
}`, Qt = {
  alphahash_fragment: Ru,
  alphahash_pars_fragment: Pu,
  alphamap_fragment: Du,
  alphamap_pars_fragment: Lu,
  alphatest_fragment: Fu,
  alphatest_pars_fragment: Iu,
  aomap_fragment: Uu,
  aomap_pars_fragment: Nu,
  batching_pars_vertex: Bu,
  batching_vertex: zu,
  begin_vertex: Ou,
  beginnormal_vertex: ku,
  bsdfs: Gu,
  iridescence_fragment: Vu,
  bumpmap_pars_fragment: Hu,
  clipping_planes_fragment: Wu,
  clipping_planes_pars_fragment: Xu,
  clipping_planes_pars_vertex: qu,
  clipping_planes_vertex: Yu,
  color_fragment: $u,
  color_pars_fragment: Zu,
  color_pars_vertex: Ju,
  color_vertex: ju,
  common: Ku,
  cube_uv_reflection_fragment: Qu,
  defaultnormal_vertex: td,
  displacementmap_pars_vertex: ed,
  displacementmap_vertex: nd,
  emissivemap_fragment: id,
  emissivemap_pars_fragment: sd,
  colorspace_fragment: rd,
  colorspace_pars_fragment: od,
  envmap_fragment: ad,
  envmap_common_pars_fragment: ld,
  envmap_pars_fragment: cd,
  envmap_pars_vertex: hd,
  envmap_physical_pars_fragment: yd,
  envmap_vertex: ud,
  fog_vertex: dd,
  fog_pars_vertex: fd,
  fog_fragment: pd,
  fog_pars_fragment: md,
  gradientmap_pars_fragment: gd,
  lightmap_pars_fragment: vd,
  lights_lambert_fragment: _d,
  lights_lambert_pars_fragment: xd,
  lights_pars_begin: Md,
  lights_toon_fragment: Sd,
  lights_toon_pars_fragment: wd,
  lights_phong_fragment: Ed,
  lights_phong_pars_fragment: bd,
  lights_physical_fragment: Td,
  lights_physical_pars_fragment: Ad,
  lights_fragment_begin: Cd,
  lights_fragment_maps: Rd,
  lights_fragment_end: Pd,
  logdepthbuf_fragment: Dd,
  logdepthbuf_pars_fragment: Ld,
  logdepthbuf_pars_vertex: Fd,
  logdepthbuf_vertex: Id,
  map_fragment: Ud,
  map_pars_fragment: Nd,
  map_particle_fragment: Bd,
  map_particle_pars_fragment: zd,
  metalnessmap_fragment: Od,
  metalnessmap_pars_fragment: kd,
  morphinstance_vertex: Gd,
  morphcolor_vertex: Vd,
  morphnormal_vertex: Hd,
  morphtarget_pars_vertex: Wd,
  morphtarget_vertex: Xd,
  normal_fragment_begin: qd,
  normal_fragment_maps: Yd,
  normal_pars_fragment: $d,
  normal_pars_vertex: Zd,
  normal_vertex: Jd,
  normalmap_pars_fragment: jd,
  clearcoat_normal_fragment_begin: Kd,
  clearcoat_normal_fragment_maps: Qd,
  clearcoat_pars_fragment: tf,
  iridescence_pars_fragment: ef,
  opaque_fragment: nf,
  packing: sf,
  premultiplied_alpha_fragment: rf,
  project_vertex: of,
  dithering_fragment: af,
  dithering_pars_fragment: lf,
  roughnessmap_fragment: cf,
  roughnessmap_pars_fragment: hf,
  shadowmap_pars_fragment: uf,
  shadowmap_pars_vertex: df,
  shadowmap_vertex: ff,
  shadowmask_pars_fragment: pf,
  skinbase_vertex: mf,
  skinning_pars_vertex: gf,
  skinning_vertex: vf,
  skinnormal_vertex: _f,
  specularmap_fragment: xf,
  specularmap_pars_fragment: Mf,
  tonemapping_fragment: yf,
  tonemapping_pars_fragment: Sf,
  transmission_fragment: wf,
  transmission_pars_fragment: Ef,
  uv_pars_fragment: bf,
  uv_pars_vertex: Tf,
  uv_vertex: Af,
  worldpos_vertex: Cf,
  background_vert: Rf,
  background_frag: Pf,
  backgroundCube_vert: Df,
  backgroundCube_frag: Lf,
  cube_vert: Ff,
  cube_frag: If,
  depth_vert: Uf,
  depth_frag: Nf,
  distanceRGBA_vert: Bf,
  distanceRGBA_frag: zf,
  equirect_vert: Of,
  equirect_frag: kf,
  linedashed_vert: Gf,
  linedashed_frag: Vf,
  meshbasic_vert: Hf,
  meshbasic_frag: Wf,
  meshlambert_vert: Xf,
  meshlambert_frag: qf,
  meshmatcap_vert: Yf,
  meshmatcap_frag: $f,
  meshnormal_vert: Zf,
  meshnormal_frag: Jf,
  meshphong_vert: jf,
  meshphong_frag: Kf,
  meshphysical_vert: Qf,
  meshphysical_frag: tp,
  meshtoon_vert: ep,
  meshtoon_frag: np,
  points_vert: ip,
  points_frag: sp,
  shadow_vert: rp,
  shadow_frag: op,
  sprite_vert: ap,
  sprite_frag: lp
}, wt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new gt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Kt() },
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
    aoMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Kt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Kt() },
    normalScale: { value: /* @__PURE__ */ new rt(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Kt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new gt(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new gt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Kt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new gt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new rt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaTest: { value: 0 }
  }
}, Cn = {
  basic: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.specularmap,
      wt.envmap,
      wt.aomap,
      wt.lightmap,
      wt.fog
    ]),
    vertexShader: Qt.meshbasic_vert,
    fragmentShader: Qt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.specularmap,
      wt.envmap,
      wt.aomap,
      wt.lightmap,
      wt.emissivemap,
      wt.bumpmap,
      wt.normalmap,
      wt.displacementmap,
      wt.fog,
      wt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) }
      }
    ]),
    vertexShader: Qt.meshlambert_vert,
    fragmentShader: Qt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.specularmap,
      wt.envmap,
      wt.aomap,
      wt.lightmap,
      wt.emissivemap,
      wt.bumpmap,
      wt.normalmap,
      wt.displacementmap,
      wt.fog,
      wt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) },
        specular: { value: /* @__PURE__ */ new gt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Qt.meshphong_vert,
    fragmentShader: Qt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.envmap,
      wt.aomap,
      wt.lightmap,
      wt.emissivemap,
      wt.bumpmap,
      wt.normalmap,
      wt.displacementmap,
      wt.roughnessmap,
      wt.metalnessmap,
      wt.fog,
      wt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Qt.meshphysical_vert,
    fragmentShader: Qt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.aomap,
      wt.lightmap,
      wt.emissivemap,
      wt.bumpmap,
      wt.normalmap,
      wt.displacementmap,
      wt.gradientmap,
      wt.fog,
      wt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) }
      }
    ]),
    vertexShader: Qt.meshtoon_vert,
    fragmentShader: Qt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.bumpmap,
      wt.normalmap,
      wt.displacementmap,
      wt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Qt.meshmatcap_vert,
    fragmentShader: Qt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ tn([
      wt.points,
      wt.fog
    ]),
    vertexShader: Qt.points_vert,
    fragmentShader: Qt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Qt.linedashed_vert,
    fragmentShader: Qt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.displacementmap
    ]),
    vertexShader: Qt.depth_vert,
    fragmentShader: Qt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.bumpmap,
      wt.normalmap,
      wt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Qt.meshnormal_vert,
    fragmentShader: Qt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ tn([
      wt.sprite,
      wt.fog
    ]),
    vertexShader: Qt.sprite_vert,
    fragmentShader: Qt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Kt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Qt.background_vert,
    fragmentShader: Qt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Kt() }
    },
    vertexShader: Qt.backgroundCube_vert,
    fragmentShader: Qt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Qt.cube_vert,
    fragmentShader: Qt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Qt.equirect_vert,
    fragmentShader: Qt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ tn([
      wt.common,
      wt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new T() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Qt.distanceRGBA_vert,
    fragmentShader: Qt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ tn([
      wt.lights,
      wt.fog,
      {
        color: { value: /* @__PURE__ */ new gt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Qt.shadow_vert,
    fragmentShader: Qt.shadow_frag
  }
};
Cn.physical = {
  uniforms: /* @__PURE__ */ tn([
    Cn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Kt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Kt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new rt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Kt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Kt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Kt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new gt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Kt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Kt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Kt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new rt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Kt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new gt(0) },
      specularColor: { value: /* @__PURE__ */ new gt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Kt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Kt() },
      anisotropyVector: { value: /* @__PURE__ */ new rt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Kt() }
    }
  ]),
  vertexShader: Qt.meshphysical_vert,
  fragmentShader: Qt.meshphysical_frag
};
const zr = { r: 0, b: 0, g: 0 }, vi = /* @__PURE__ */ new Pn(), cp = /* @__PURE__ */ new me();
function hp(i, t, e, n, s, r, o) {
  const a = new gt(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, d = 0, f = null;
  function v(w) {
    let M = w.isScene === !0 ? w.background : null;
    return M && M.isTexture && (M = (w.backgroundBlurriness > 0 ? e : t).get(M)), M;
  }
  function g(w) {
    let M = !1;
    const x = v(w);
    x === null ? m(a, l) : x && x.isColor && (m(x, 1), M = !0);
    const U = i.xr.getEnvironmentBlendMode();
    U === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : U === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || M) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function p(w, M) {
    const x = v(M);
    x && (x.isCubeTexture || x.mapping === 306) ? (h === void 0 && (h = new z(
      new qt(1, 1, 1),
      new Ce({
        name: "BackgroundCubeMaterial",
        uniforms: hs(Cn.backgroundCube.uniforms),
        vertexShader: Cn.backgroundCube.vertexShader,
        fragmentShader: Cn.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(U, C, D) {
      this.matrixWorld.copyPosition(D.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), vi.copy(M.backgroundRotation), vi.x *= -1, vi.y *= -1, vi.z *= -1, x.isCubeTexture && x.isRenderTargetTexture === !1 && (vi.y *= -1, vi.z *= -1), h.material.uniforms.envMap.value = x, h.material.uniforms.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = M.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(vi)), h.material.toneMapped = ue.getTransfer(x.colorSpace) !== ye, (u !== x || d !== x.version || f !== i.toneMapping) && (h.material.needsUpdate = !0, u = x, d = x.version, f = i.toneMapping), h.layers.enableAll(), w.unshift(h, h.geometry, h.material, 0, 0, null)) : x && x.isTexture && (c === void 0 && (c = new z(
      new Ne(2, 2),
      new Ce({
        name: "BackgroundMaterial",
        uniforms: hs(Cn.background.uniforms),
        vertexShader: Cn.background.vertexShader,
        fragmentShader: Cn.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(c)), c.material.uniforms.t2D.value = x, c.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, c.material.toneMapped = ue.getTransfer(x.colorSpace) !== ye, x.matrixAutoUpdate === !0 && x.updateMatrix(), c.material.uniforms.uvTransform.value.copy(x.matrix), (u !== x || d !== x.version || f !== i.toneMapping) && (c.material.needsUpdate = !0, u = x, d = x.version, f = i.toneMapping), c.layers.enableAll(), w.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function m(w, M) {
    w.getRGB(zr, ph(i)), n.buffers.color.setClear(zr.r, zr.g, zr.b, M, o);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(w, M = 1) {
      a.set(w), l = M, m(a, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(w) {
      l = w, m(a, l);
    },
    render: g,
    addToRenderList: p
  };
}
function up(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = d(null);
  let r = s, o = !1;
  function a(S, F, W, H, Y) {
    let nt = !1;
    const $ = u(H, W, F);
    r !== $ && (r = $, c(r.object)), nt = f(S, H, W, Y), nt && v(S, H, W, Y), Y !== null && t.update(Y, i.ELEMENT_ARRAY_BUFFER), (nt || o) && (o = !1, x(S, F, W, H), Y !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(Y).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(S) {
    return i.bindVertexArray(S);
  }
  function h(S) {
    return i.deleteVertexArray(S);
  }
  function u(S, F, W) {
    const H = W.wireframe === !0;
    let Y = n[S.id];
    Y === void 0 && (Y = {}, n[S.id] = Y);
    let nt = Y[F.id];
    nt === void 0 && (nt = {}, Y[F.id] = nt);
    let $ = nt[H];
    return $ === void 0 && ($ = d(l()), nt[H] = $), $;
  }
  function d(S) {
    const F = [], W = [], H = [];
    for (let Y = 0; Y < e; Y++)
      F[Y] = 0, W[Y] = 0, H[Y] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: F,
      enabledAttributes: W,
      attributeDivisors: H,
      object: S,
      attributes: {},
      index: null
    };
  }
  function f(S, F, W, H) {
    const Y = r.attributes, nt = F.attributes;
    let $ = 0;
    const ct = W.getAttributes();
    for (const Z in ct)
      if (ct[Z].location >= 0) {
        const xt = Y[Z];
        let Rt = nt[Z];
        if (Rt === void 0 && (Z === "instanceMatrix" && S.instanceMatrix && (Rt = S.instanceMatrix), Z === "instanceColor" && S.instanceColor && (Rt = S.instanceColor)), xt === void 0 || xt.attribute !== Rt || Rt && xt.data !== Rt.data) return !0;
        $++;
      }
    return r.attributesNum !== $ || r.index !== H;
  }
  function v(S, F, W, H) {
    const Y = {}, nt = F.attributes;
    let $ = 0;
    const ct = W.getAttributes();
    for (const Z in ct)
      if (ct[Z].location >= 0) {
        let xt = nt[Z];
        xt === void 0 && (Z === "instanceMatrix" && S.instanceMatrix && (xt = S.instanceMatrix), Z === "instanceColor" && S.instanceColor && (xt = S.instanceColor));
        const Rt = {};
        Rt.attribute = xt, xt && xt.data && (Rt.data = xt.data), Y[Z] = Rt, $++;
      }
    r.attributes = Y, r.attributesNum = $, r.index = H;
  }
  function g() {
    const S = r.newAttributes;
    for (let F = 0, W = S.length; F < W; F++)
      S[F] = 0;
  }
  function p(S) {
    m(S, 0);
  }
  function m(S, F) {
    const W = r.newAttributes, H = r.enabledAttributes, Y = r.attributeDivisors;
    W[S] = 1, H[S] === 0 && (i.enableVertexAttribArray(S), H[S] = 1), Y[S] !== F && (i.vertexAttribDivisor(S, F), Y[S] = F);
  }
  function w() {
    const S = r.newAttributes, F = r.enabledAttributes;
    for (let W = 0, H = F.length; W < H; W++)
      F[W] !== S[W] && (i.disableVertexAttribArray(W), F[W] = 0);
  }
  function M(S, F, W, H, Y, nt, $) {
    $ === !0 ? i.vertexAttribIPointer(S, F, W, Y, nt) : i.vertexAttribPointer(S, F, W, H, Y, nt);
  }
  function x(S, F, W, H) {
    g();
    const Y = H.attributes, nt = W.getAttributes(), $ = F.defaultAttributeValues;
    for (const ct in nt) {
      const Z = nt[ct];
      if (Z.location >= 0) {
        let ft = Y[ct];
        if (ft === void 0 && (ct === "instanceMatrix" && S.instanceMatrix && (ft = S.instanceMatrix), ct === "instanceColor" && S.instanceColor && (ft = S.instanceColor)), ft !== void 0) {
          const xt = ft.normalized, Rt = ft.itemSize, Jt = t.get(ft);
          if (Jt === void 0) continue;
          const oe = Jt.buffer, tt = Jt.type, ht = Jt.bytesPerElement, It = tt === i.INT || tt === i.UNSIGNED_INT || ft.gpuType === 1013;
          if (ft.isInterleavedBufferAttribute) {
            const pt = ft.data, Ot = pt.stride, Yt = ft.offset;
            if (pt.isInstancedInterleavedBuffer) {
              for (let Ht = 0; Ht < Z.locationSize; Ht++)
                m(Z.location + Ht, pt.meshPerAttribute);
              S.isInstancedMesh !== !0 && H._maxInstanceCount === void 0 && (H._maxInstanceCount = pt.meshPerAttribute * pt.count);
            } else
              for (let Ht = 0; Ht < Z.locationSize; Ht++)
                p(Z.location + Ht);
            i.bindBuffer(i.ARRAY_BUFFER, oe);
            for (let Ht = 0; Ht < Z.locationSize; Ht++)
              M(
                Z.location + Ht,
                Rt / Z.locationSize,
                tt,
                xt,
                Ot * ht,
                (Yt + Rt / Z.locationSize * Ht) * ht,
                It
              );
          } else {
            if (ft.isInstancedBufferAttribute) {
              for (let pt = 0; pt < Z.locationSize; pt++)
                m(Z.location + pt, ft.meshPerAttribute);
              S.isInstancedMesh !== !0 && H._maxInstanceCount === void 0 && (H._maxInstanceCount = ft.meshPerAttribute * ft.count);
            } else
              for (let pt = 0; pt < Z.locationSize; pt++)
                p(Z.location + pt);
            i.bindBuffer(i.ARRAY_BUFFER, oe);
            for (let pt = 0; pt < Z.locationSize; pt++)
              M(
                Z.location + pt,
                Rt / Z.locationSize,
                tt,
                xt,
                Rt * ht,
                Rt / Z.locationSize * pt * ht,
                It
              );
          }
        } else if ($ !== void 0) {
          const xt = $[ct];
          if (xt !== void 0)
            switch (xt.length) {
              case 2:
                i.vertexAttrib2fv(Z.location, xt);
                break;
              case 3:
                i.vertexAttrib3fv(Z.location, xt);
                break;
              case 4:
                i.vertexAttrib4fv(Z.location, xt);
                break;
              default:
                i.vertexAttrib1fv(Z.location, xt);
            }
        }
      }
    }
    w();
  }
  function U() {
    L();
    for (const S in n) {
      const F = n[S];
      for (const W in F) {
        const H = F[W];
        for (const Y in H)
          h(H[Y].object), delete H[Y];
        delete F[W];
      }
      delete n[S];
    }
  }
  function C(S) {
    if (n[S.id] === void 0) return;
    const F = n[S.id];
    for (const W in F) {
      const H = F[W];
      for (const Y in H)
        h(H[Y].object), delete H[Y];
      delete F[W];
    }
    delete n[S.id];
  }
  function D(S) {
    for (const F in n) {
      const W = n[F];
      if (W[S.id] === void 0) continue;
      const H = W[S.id];
      for (const Y in H)
        h(H[Y].object), delete H[Y];
      delete W[S.id];
    }
  }
  function L() {
    b(), o = !0, r !== s && (r = s, c(r.object));
  }
  function b() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: a,
    reset: L,
    resetDefaultState: b,
    dispose: U,
    releaseStatesOfGeometry: C,
    releaseStatesOfProgram: D,
    initAttributes: g,
    enableAttribute: p,
    disableUnusedAttributes: w
  };
}
function dp(i, t, e) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, h) {
    i.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function o(c, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function a(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let f = 0;
    for (let v = 0; v < u; v++)
      f += h[v];
    e.update(f, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let v = 0; v < c.length; v++)
        o(c[v], h[v], d[v]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let v = 0;
      for (let g = 0; g < u; g++)
        v += h[g] * d[g];
      e.update(v, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function fp(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const D = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function o(D) {
    return !(D !== 1023 && n.convert(D) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(D) {
    const L = D === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(D !== 1009 && n.convert(D) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    D !== 1015 && !L);
  }
  function l(D) {
    if (D === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      D = "mediump";
    }
    return D === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const u = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_TEXTURE_SIZE), p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), m = i.getParameter(i.MAX_VERTEX_ATTRIBS), w = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), M = i.getParameter(i.MAX_VARYING_VECTORS), x = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), U = v > 0, C = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: d,
    maxTextures: f,
    maxVertexTextures: v,
    maxTextureSize: g,
    maxCubemapSize: p,
    maxAttributes: m,
    maxVertexUniforms: w,
    maxVaryings: M,
    maxFragmentUniforms: x,
    vertexTextures: U,
    maxSamples: C
  };
}
function pp(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const o = new yi(), a = new Kt(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, d) {
    const f = u.length !== 0 || d || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || s;
    return s = d, n = u.length, f;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, d) {
    e = h(u, d, 0);
  }, this.setState = function(u, d, f) {
    const v = u.clippingPlanes, g = u.clipIntersection, p = u.clipShadows, m = i.get(u);
    if (!s || v === null || v.length === 0 || r && !p)
      r ? h(null) : c();
    else {
      const w = r ? 0 : n, M = w * 4;
      let x = m.clippingState || null;
      l.value = x, x = h(v, d, M, f);
      for (let U = 0; U !== M; ++U)
        x[U] = e[U];
      m.clippingState = x, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += w;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, d, f, v) {
    const g = u !== null ? u.length : 0;
    let p = null;
    if (g !== 0) {
      if (p = l.value, v !== !0 || p === null) {
        const m = f + g * 4, w = d.matrixWorldInverse;
        a.getNormalMatrix(w), (p === null || p.length < m) && (p = new Float32Array(m));
        for (let M = 0, x = f; M !== g; ++M, x += 4)
          o.copy(u[M]).applyMatrix4(w, a), o.normal.toArray(p, x), p[x + 3] = o.constant;
      }
      l.value = p, l.needsUpdate = !0;
    }
    return t.numPlanes = g, t.numIntersection = 0, p;
  }
}
function mp(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, a) {
    return a === 303 ? o.mapping = 301 : a === 304 && (o.mapping = 302), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === 303 || a === 304)
        if (t.has(o)) {
          const l = t.get(o).texture;
          return e(l, o.mapping);
        } else {
          const l = o.image;
          if (l && l.height > 0) {
            const c = new bu(l.height);
            return c.fromEquirectangularTexture(i, o), t.set(o, c), o.addEventListener("dispose", s), e(c.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function s(o) {
    const a = o.target;
    a.removeEventListener("dispose", s);
    const l = t.get(a);
    l !== void 0 && (t.delete(a), l.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
class Ra extends mh {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - t, o = n + t, a = s + e, l = s - e;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, o = r + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, l, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
const os = 4, cc = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], wi = 20, sa = /* @__PURE__ */ new Ra(), hc = /* @__PURE__ */ new gt();
let ra = null, oa = 0, aa = 0, la = !1;
const Si = (1 + Math.sqrt(5)) / 2, ji = 1 / Si, uc = [
  /* @__PURE__ */ new T(-Si, ji, 0),
  /* @__PURE__ */ new T(Si, ji, 0),
  /* @__PURE__ */ new T(-ji, 0, Si),
  /* @__PURE__ */ new T(ji, 0, Si),
  /* @__PURE__ */ new T(0, Si, -ji),
  /* @__PURE__ */ new T(0, Si, ji),
  /* @__PURE__ */ new T(-1, 1, -1),
  /* @__PURE__ */ new T(1, 1, -1),
  /* @__PURE__ */ new T(-1, 1, 1),
  /* @__PURE__ */ new T(1, 1, 1)
];
class Ma {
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
  fromScene(t, e = 0, n = 0.1, s = 100) {
    ra = this._renderer.getRenderTarget(), oa = this._renderer.getActiveCubeFace(), aa = this._renderer.getActiveMipmapLevel(), la = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(t, n, s, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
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
    this._cubemapMaterial === null && (this._cubemapMaterial = pc(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = fc(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(ra, oa, aa), this._renderer.xr.enabled = la, t.scissorTest = !1, Or(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), ra = this._renderer.getRenderTarget(), oa = this._renderer.getActiveCubeFace(), aa = this._renderer.getActiveMipmapLevel(), la = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: fs,
      depthBuffer: !1
    }, s = dc(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = dc(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = gp(r)), this._blurMaterial = vp(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new z(this._lodPlanes[0], t);
    this._renderer.compile(e, sa);
  }
  _sceneToCubeUV(t, e, n, s) {
    const a = new fn(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, d = h.toneMapping;
    h.getClearColor(hc), h.toneMapping = 0, h.autoClear = !1;
    const f = new ie({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), v = new z(new qt(), f);
    let g = !1;
    const p = t.background;
    p ? p.isColor && (f.color.copy(p), t.background = null, g = !0) : (f.color.copy(hc), g = !0);
    for (let m = 0; m < 6; m++) {
      const w = m % 3;
      w === 0 ? (a.up.set(0, l[m], 0), a.lookAt(c[m], 0, 0)) : w === 1 ? (a.up.set(0, 0, l[m]), a.lookAt(0, c[m], 0)) : (a.up.set(0, l[m], 0), a.lookAt(0, 0, c[m]));
      const M = this._cubeSize;
      Or(s, w * M, m > 2 ? M : 0, M, M), h.setRenderTarget(s), g && h.render(v, a), h.render(t, a);
    }
    v.geometry.dispose(), v.material.dispose(), h.toneMapping = d, h.autoClear = u, t.background = p;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === 301 || t.mapping === 302;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = pc()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = fc());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, o = new z(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    const l = this._cubeSize;
    Or(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, sa);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = uc[(s - r - 1) % uc.length];
      this._blur(t, r - 1, r, o, a);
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
  _blur(t, e, n, s, r) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      o,
      e,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      o,
      t,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, s, r, o, a) {
    const l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new z(this._lodPlanes[s], c), d = c.uniforms, f = this._sizeLods[n] - 1, v = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * wi - 1), g = r / v, p = isFinite(r) ? 1 + Math.floor(h * g) : wi;
    p > wi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wi}`);
    const m = [];
    let w = 0;
    for (let D = 0; D < wi; ++D) {
      const L = D / g, b = Math.exp(-L * L / 2);
      m.push(b), D === 0 ? w += b : D < p && (w += 2 * b);
    }
    for (let D = 0; D < m.length; D++)
      m[D] = m[D] / w;
    d.envMap.value = t.texture, d.samples.value = p, d.weights.value = m, d.latitudinal.value = o === "latitudinal", a && (d.poleAxis.value = a);
    const { _lodMax: M } = this;
    d.dTheta.value = v, d.mipInt.value = M - n;
    const x = this._sizeLods[s], U = 3 * x * (s > M - os ? s - M + os : 0), C = 4 * (this._cubeSize - x);
    Or(e, U, C, 3 * x, 2 * x), l.setRenderTarget(e), l.render(u, sa);
  }
}
function gp(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - os + 1 + cc.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, s);
    e.push(a);
    let l = 1 / a;
    o > i - os ? l = cc[o - i + os - 1] : o === 0 && (l = 0), n.push(l);
    const c = 1 / (a - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, v = 6, g = 3, p = 2, m = 1, w = new Float32Array(g * v * f), M = new Float32Array(p * v * f), x = new Float32Array(m * v * f);
    for (let C = 0; C < f; C++) {
      const D = C % 3 * 2 / 3 - 1, L = C > 2 ? 0 : -1, b = [
        D,
        L,
        0,
        D + 2 / 3,
        L,
        0,
        D + 2 / 3,
        L + 1,
        0,
        D,
        L,
        0,
        D + 2 / 3,
        L + 1,
        0,
        D,
        L + 1,
        0
      ];
      w.set(b, g * v * C), M.set(d, p * v * C);
      const S = [C, C, C, C, C, C];
      x.set(S, m * v * C);
    }
    const U = new be();
    U.setAttribute("position", new Re(w, g)), U.setAttribute("uv", new Re(M, p)), U.setAttribute("faceIndex", new Re(x, m)), t.push(U), s > os && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function dc(i, t, e) {
  const n = new _n(i, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Or(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function vp(i, t, e) {
  const n = new Float32Array(wi), s = new T(0, 1, 0);
  return new Ce({
    name: "SphericalGaussianBlur",
    defines: {
      n: wi,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s }
    },
    vertexShader: Pa(),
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
function fc() {
  return new Ce({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Pa(),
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
function pc() {
  return new Ce({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Pa(),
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
function Pa() {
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
function _p(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(a);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== d)
          return e === null && (e = new Ma(i)), u = c ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = a.image;
          return c && f && f.height > 0 || h && f && s(f) ? (e === null && (e = new Ma(i)), u = c ? e.fromEquirectangular(a) : e.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), a.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++)
      a[h] !== void 0 && l++;
    return l === c;
  }
  function r(a) {
    const l = a.target;
    l.removeEventListener("dispose", r);
    const c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: o
  };
}
function xp(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return t[n] = s, s;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const s = e(n);
      return s === null && Vs("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function Mp(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function o(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const v in d.attributes)
      t.remove(d.attributes[v]);
    for (const v in d.morphAttributes) {
      const g = d.morphAttributes[v];
      for (let p = 0, m = g.length; p < m; p++)
        t.remove(g[p]);
    }
    d.removeEventListener("dispose", o), delete s[d.id];
    const f = r.get(d);
    f && (t.remove(f), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries--;
  }
  function a(u, d) {
    return s[d.id] === !0 || (d.addEventListener("dispose", o), s[d.id] = !0, e.memory.geometries++), d;
  }
  function l(u) {
    const d = u.attributes;
    for (const v in d)
      t.update(d[v], i.ARRAY_BUFFER);
    const f = u.morphAttributes;
    for (const v in f) {
      const g = f[v];
      for (let p = 0, m = g.length; p < m; p++)
        t.update(g[p], i.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const d = [], f = u.index, v = u.attributes.position;
    let g = 0;
    if (f !== null) {
      const w = f.array;
      g = f.version;
      for (let M = 0, x = w.length; M < x; M += 3) {
        const U = w[M + 0], C = w[M + 1], D = w[M + 2];
        d.push(U, C, C, D, D, U);
      }
    } else if (v !== void 0) {
      const w = v.array;
      g = v.version;
      for (let M = 0, x = w.length / 3 - 1; M < x; M += 3) {
        const U = M + 0, C = M + 1, D = M + 2;
        d.push(U, C, C, D, D, U);
      }
    } else
      return;
    const p = new (ah(d) ? fh : dh)(d, 1);
    p.version = g;
    const m = r.get(u);
    m && t.remove(m), r.set(u, p);
  }
  function h(u) {
    const d = r.get(u);
    if (d) {
      const f = u.index;
      f !== null && d.version < f.version && c(u);
    } else
      c(u);
    return r.get(u);
  }
  return {
    get: a,
    update: l,
    getWireframeAttribute: h
  };
}
function yp(i, t, e) {
  let n;
  function s(d) {
    n = d;
  }
  let r, o;
  function a(d) {
    r = d.type, o = d.bytesPerElement;
  }
  function l(d, f) {
    i.drawElements(n, f, r, d * o), e.update(f, n, 1);
  }
  function c(d, f, v) {
    v !== 0 && (i.drawElementsInstanced(n, f, r, d * o, v), e.update(f, n, v));
  }
  function h(d, f, v) {
    if (v === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, v);
    let p = 0;
    for (let m = 0; m < v; m++)
      p += f[m];
    e.update(p, n, 1);
  }
  function u(d, f, v, g) {
    if (v === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let m = 0; m < d.length; m++)
        c(d[m] / o, f[m], g[m]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, g, 0, v);
      let m = 0;
      for (let w = 0; w < v; w++)
        m += f[w] * g[w];
      e.update(m, n, 1);
    }
  }
  this.setMode = s, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Sp(i) {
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
  function n(r, o, a) {
    switch (e.calls++, o) {
      case i.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case i.LINES:
        e.lines += a * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += a * r;
        break;
      case i.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n
  };
}
function wp(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), s = new de();
  function r(o, a, l) {
    const c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(a);
    if (d === void 0 || d.count !== u) {
      let b = function() {
        D.dispose(), n.delete(a), a.removeEventListener("dispose", b);
      };
      d !== void 0 && d.texture.dispose();
      const f = a.morphAttributes.position !== void 0, v = a.morphAttributes.normal !== void 0, g = a.morphAttributes.color !== void 0, p = a.morphAttributes.position || [], m = a.morphAttributes.normal || [], w = a.morphAttributes.color || [];
      let M = 0;
      f === !0 && (M = 1), v === !0 && (M = 2), g === !0 && (M = 3);
      let x = a.attributes.position.count * M, U = 1;
      x > t.maxTextureSize && (U = Math.ceil(x / t.maxTextureSize), x = t.maxTextureSize);
      const C = new Float32Array(x * U * 4 * u), D = new ch(C, x, U, u);
      D.type = 1015, D.needsUpdate = !0;
      const L = M * 4;
      for (let S = 0; S < u; S++) {
        const F = p[S], W = m[S], H = w[S], Y = x * U * 4 * S;
        for (let nt = 0; nt < F.count; nt++) {
          const $ = nt * L;
          f === !0 && (s.fromBufferAttribute(F, nt), C[Y + $ + 0] = s.x, C[Y + $ + 1] = s.y, C[Y + $ + 2] = s.z, C[Y + $ + 3] = 0), v === !0 && (s.fromBufferAttribute(W, nt), C[Y + $ + 4] = s.x, C[Y + $ + 5] = s.y, C[Y + $ + 6] = s.z, C[Y + $ + 7] = 0), g === !0 && (s.fromBufferAttribute(H, nt), C[Y + $ + 8] = s.x, C[Y + $ + 9] = s.y, C[Y + $ + 10] = s.z, C[Y + $ + 11] = H.itemSize === 4 ? s.w : 1);
        }
      }
      d = {
        count: u,
        texture: D,
        size: new rt(x, U)
      }, n.set(a, d), a.addEventListener("dispose", b);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let f = 0;
      for (let g = 0; g < c.length; g++)
        f += c[g];
      const v = a.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", v), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size);
  }
  return {
    update: r
  };
}
function Ep(i, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (s.get(u) !== c && (t.update(u), s.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === !1 && l.addEventListener("dispose", a), s.get(l) !== c && (e.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
      const d = l.skeleton;
      s.get(d) !== c && (d.update(), s.set(d, c));
    }
    return u;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    const c = l.target;
    c.removeEventListener("dispose", a), e.remove(c.instanceMatrix), c.instanceColor !== null && e.remove(c.instanceColor);
  }
  return {
    update: r,
    dispose: o
  };
}
class _h extends Ye {
  constructor(t, e, n, s, r, o, a, l, c, h = 1026) {
    if (h !== 1026 && h !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === 1026 && (n = 1014), n === void 0 && h === 1027 && (n = 1020), super(null, s, r, o, a, l, h, n, c), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = a !== void 0 ? a : 1003, this.minFilter = l !== void 0 ? l : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const xh = /* @__PURE__ */ new Ye(), mc = /* @__PURE__ */ new _h(1, 1), Mh = /* @__PURE__ */ new ch(), yh = /* @__PURE__ */ new hu(), Sh = /* @__PURE__ */ new gh(), gc = [], vc = [], _c = new Float32Array(16), xc = new Float32Array(9), Mc = new Float32Array(4);
function ms(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = gc[s];
  if (r === void 0 && (r = new Float32Array(s), gc[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o)
      a += e, i[o].toArray(r, a);
  }
  return r;
}
function Oe(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function ke(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function co(i, t) {
  let e = vc[t];
  e === void 0 && (e = new Int32Array(t), vc[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function bp(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function Tp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Oe(e, t)) return;
    i.uniform2fv(this.addr, t), ke(e, t);
  }
}
function Ap(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Oe(e, t)) return;
    i.uniform3fv(this.addr, t), ke(e, t);
  }
}
function Cp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Oe(e, t)) return;
    i.uniform4fv(this.addr, t), ke(e, t);
  }
}
function Rp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Oe(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), ke(e, t);
  } else {
    if (Oe(e, n)) return;
    Mc.set(n), i.uniformMatrix2fv(this.addr, !1, Mc), ke(e, n);
  }
}
function Pp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Oe(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), ke(e, t);
  } else {
    if (Oe(e, n)) return;
    xc.set(n), i.uniformMatrix3fv(this.addr, !1, xc), ke(e, n);
  }
}
function Dp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Oe(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), ke(e, t);
  } else {
    if (Oe(e, n)) return;
    _c.set(n), i.uniformMatrix4fv(this.addr, !1, _c), ke(e, n);
  }
}
function Lp(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function Fp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Oe(e, t)) return;
    i.uniform2iv(this.addr, t), ke(e, t);
  }
}
function Ip(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Oe(e, t)) return;
    i.uniform3iv(this.addr, t), ke(e, t);
  }
}
function Up(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Oe(e, t)) return;
    i.uniform4iv(this.addr, t), ke(e, t);
  }
}
function Np(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function Bp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Oe(e, t)) return;
    i.uniform2uiv(this.addr, t), ke(e, t);
  }
}
function zp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Oe(e, t)) return;
    i.uniform3uiv(this.addr, t), ke(e, t);
  }
}
function Op(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Oe(e, t)) return;
    i.uniform4uiv(this.addr, t), ke(e, t);
  }
}
function kp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (mc.compareFunction = 515, r = mc) : r = xh, e.setTexture2D(t || r, s);
}
function Gp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || yh, s);
}
function Vp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || Sh, s);
}
function Hp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || Mh, s);
}
function Wp(i) {
  switch (i) {
    case 5126:
      return bp;
    // FLOAT
    case 35664:
      return Tp;
    // _VEC2
    case 35665:
      return Ap;
    // _VEC3
    case 35666:
      return Cp;
    // _VEC4
    case 35674:
      return Rp;
    // _MAT2
    case 35675:
      return Pp;
    // _MAT3
    case 35676:
      return Dp;
    // _MAT4
    case 5124:
    case 35670:
      return Lp;
    // INT, BOOL
    case 35667:
    case 35671:
      return Fp;
    // _VEC2
    case 35668:
    case 35672:
      return Ip;
    // _VEC3
    case 35669:
    case 35673:
      return Up;
    // _VEC4
    case 5125:
      return Np;
    // UINT
    case 36294:
      return Bp;
    // _VEC2
    case 36295:
      return zp;
    // _VEC3
    case 36296:
      return Op;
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
      return kp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Gp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Vp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Hp;
  }
}
function Xp(i, t) {
  i.uniform1fv(this.addr, t);
}
function qp(i, t) {
  const e = ms(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function Yp(i, t) {
  const e = ms(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function $p(i, t) {
  const e = ms(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function Zp(i, t) {
  const e = ms(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function Jp(i, t) {
  const e = ms(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function jp(i, t) {
  const e = ms(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function Kp(i, t) {
  i.uniform1iv(this.addr, t);
}
function Qp(i, t) {
  i.uniform2iv(this.addr, t);
}
function tm(i, t) {
  i.uniform3iv(this.addr, t);
}
function em(i, t) {
  i.uniform4iv(this.addr, t);
}
function nm(i, t) {
  i.uniform1uiv(this.addr, t);
}
function im(i, t) {
  i.uniform2uiv(this.addr, t);
}
function sm(i, t) {
  i.uniform3uiv(this.addr, t);
}
function rm(i, t) {
  i.uniform4uiv(this.addr, t);
}
function om(i, t, e) {
  const n = this.cache, s = t.length, r = co(e, s);
  Oe(n, r) || (i.uniform1iv(this.addr, r), ke(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2D(t[o] || xh, r[o]);
}
function am(i, t, e) {
  const n = this.cache, s = t.length, r = co(e, s);
  Oe(n, r) || (i.uniform1iv(this.addr, r), ke(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture3D(t[o] || yh, r[o]);
}
function lm(i, t, e) {
  const n = this.cache, s = t.length, r = co(e, s);
  Oe(n, r) || (i.uniform1iv(this.addr, r), ke(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTextureCube(t[o] || Sh, r[o]);
}
function cm(i, t, e) {
  const n = this.cache, s = t.length, r = co(e, s);
  Oe(n, r) || (i.uniform1iv(this.addr, r), ke(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2DArray(t[o] || Mh, r[o]);
}
function hm(i) {
  switch (i) {
    case 5126:
      return Xp;
    // FLOAT
    case 35664:
      return qp;
    // _VEC2
    case 35665:
      return Yp;
    // _VEC3
    case 35666:
      return $p;
    // _VEC4
    case 35674:
      return Zp;
    // _MAT2
    case 35675:
      return Jp;
    // _MAT3
    case 35676:
      return jp;
    // _MAT4
    case 5124:
    case 35670:
      return Kp;
    // INT, BOOL
    case 35667:
    case 35671:
      return Qp;
    // _VEC2
    case 35668:
    case 35672:
      return tm;
    // _VEC3
    case 35669:
    case 35673:
      return em;
    // _VEC4
    case 5125:
      return nm;
    // UINT
    case 36294:
      return im;
    // _VEC2
    case 36295:
      return sm;
    // _VEC3
    case 36296:
      return rm;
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
      return om;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return am;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return lm;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return cm;
  }
}
class um {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Wp(e.type);
  }
}
class dm {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = hm(e.type);
  }
}
class fm {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, o = s.length; r !== o; ++r) {
      const a = s[r];
      a.setValue(t, e[a.id], n);
    }
  }
}
const ca = /(\w+)(\])?(\[|\.)?/g;
function yc(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function pm(i, t, e) {
  const n = i.name, s = n.length;
  for (ca.lastIndex = 0; ; ) {
    const r = ca.exec(n), o = ca.lastIndex;
    let a = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === s) {
      yc(e, c === void 0 ? new um(a, i, t) : new dm(a, i, t));
      break;
    } else {
      let u = e.map[a];
      u === void 0 && (u = new fm(a), yc(e, u)), e = u;
    }
  }
}
class to {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), o = t.getUniformLocation(e, r.name);
      pm(r, o, this);
    }
  }
  setValue(t, e, n, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    const s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      const a = e[r], l = n[a.id];
      l.needsUpdate !== !1 && a.setValue(t, l.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const o = t[s];
      o.id in e && n.push(o);
    }
    return n;
  }
}
function Sc(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const mm = 37297;
let gm = 0;
function vm(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const wc = /* @__PURE__ */ new Kt();
function _m(i) {
  ue._getMatrix(wc, ue.workingColorSpace, i);
  const t = `mat3( ${wc.elements.map((e) => e.toFixed(4))} )`;
  switch (ue.getTransfer(i)) {
    case lo:
      return [t, "LinearTransferOETF"];
    case ye:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function Ec(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const o = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + vm(i.getShaderSource(t), o);
  } else
    return s;
}
function xm(i, t) {
  const e = _m(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Mm(i, t) {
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
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const kr = /* @__PURE__ */ new T();
function ym() {
  ue.getLuminanceCoefficients(kr);
  const i = kr.x.toFixed(4), t = kr.y.toFixed(4), e = kr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Sm(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Hs).join(`
`);
}
function wm(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Em(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s), o = r.name;
    let a = 1;
    r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), e[o] = {
      type: r.type,
      location: i.getAttribLocation(t, o),
      locationSize: a
    };
  }
  return e;
}
function Hs(i) {
  return i !== "";
}
function bc(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Tc(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const bm = /^[ \t]*#include +<([\w\d./]+)>/gm;
function ya(i) {
  return i.replace(bm, Am);
}
const Tm = /* @__PURE__ */ new Map();
function Am(i, t) {
  let e = Qt[t];
  if (e === void 0) {
    const n = Tm.get(t);
    if (n !== void 0)
      e = Qt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return ya(e);
}
const Cm = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Ac(i) {
  return i.replace(Cm, Rm);
}
function Rm(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Cc(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function Pm(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Dm(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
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
function Lm(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function Fm(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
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
function Im(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function Um(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let o = e.vertexShader, a = e.fragmentShader;
  const l = Pm(e), c = Dm(e), h = Lm(e), u = Fm(e), d = Im(e), f = Sm(e), v = wm(r), g = s.createProgram();
  let p, m, w = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (p = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v
  ].filter(Hs).join(`
`), p.length > 0 && (p += `
`), m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    v
  ].filter(Hs).join(`
`), m.length > 0 && (m += `
`)) : (p = [
    Cc(e),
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
  ].filter(Hs).join(`
`), m = [
    Cc(e),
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
    e.toneMapping !== 0 ? Qt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? Mm("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Qt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    xm("linearToOutputTexel", e.outputColorSpace),
    ym(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Hs).join(`
`)), o = ya(o), o = bc(o, e), o = Tc(o, e), a = ya(a), a = bc(a, e), a = Tc(a, e), o = Ac(o), a = Ac(a), e.isRawShaderMaterial !== !0 && (w = `#version 300 es
`, p = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + p, m = [
    "#define varying in",
    e.glslVersion === Vl ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === Vl ? "" : "#define gl_FragColor pc_fragColor",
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
` + m);
  const M = w + p + o, x = w + m + a, U = Sc(s, s.VERTEX_SHADER, M), C = Sc(s, s.FRAGMENT_SHADER, x);
  s.attachShader(g, U), s.attachShader(g, C), e.index0AttributeName !== void 0 ? s.bindAttribLocation(g, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(g, 0, "position"), s.linkProgram(g);
  function D(F) {
    if (i.debug.checkShaderErrors) {
      const W = s.getProgramInfoLog(g).trim(), H = s.getShaderInfoLog(U).trim(), Y = s.getShaderInfoLog(C).trim();
      let nt = !0, $ = !0;
      if (s.getProgramParameter(g, s.LINK_STATUS) === !1)
        if (nt = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, g, U, C);
        else {
          const ct = Ec(s, U, "vertex"), Z = Ec(s, C, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(g, s.VALIDATE_STATUS) + `

Material Name: ` + F.name + `
Material Type: ` + F.type + `

Program Info Log: ` + W + `
` + ct + `
` + Z
          );
        }
      else W !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", W) : (H === "" || Y === "") && ($ = !1);
      $ && (F.diagnostics = {
        runnable: nt,
        programLog: W,
        vertexShader: {
          log: H,
          prefix: p
        },
        fragmentShader: {
          log: Y,
          prefix: m
        }
      });
    }
    s.deleteShader(U), s.deleteShader(C), L = new to(s, g), b = Em(s, g);
  }
  let L;
  this.getUniforms = function() {
    return L === void 0 && D(this), L;
  };
  let b;
  this.getAttributes = function() {
    return b === void 0 && D(this), b;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = s.getProgramParameter(g, mm)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(g), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = gm++, this.cacheKey = t, this.usedTimes = 1, this.program = g, this.vertexShader = U, this.fragmentShader = C, this;
}
let Nm = 0;
class Bm {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(s) === !1 && (o.add(s), s.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this;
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
    return n === void 0 && (n = new zm(t), e.set(t, n)), n;
  }
}
class zm {
  constructor(t) {
    this.id = Nm++, this.code = t, this.usedTimes = 0;
  }
}
function Om(i, t, e, n, s, r, o) {
  const a = new hh(), l = new Bm(), c = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, d = s.vertexTextures;
  let f = s.precision;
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
  function g(b) {
    return c.add(b), b === 0 ? "uv" : `uv${b}`;
  }
  function p(b, S, F, W, H) {
    const Y = W.fog, nt = H.geometry, $ = b.isMeshStandardMaterial ? W.environment : null, ct = (b.isMeshStandardMaterial ? e : t).get(b.envMap || $), Z = ct && ct.mapping === 306 ? ct.image.height : null, ft = v[b.type];
    b.precision !== null && (f = s.getMaxPrecision(b.precision), f !== b.precision && console.warn("THREE.WebGLProgram.getParameters:", b.precision, "not supported, using", f, "instead."));
    const xt = nt.morphAttributes.position || nt.morphAttributes.normal || nt.morphAttributes.color, Rt = xt !== void 0 ? xt.length : 0;
    let Jt = 0;
    nt.morphAttributes.position !== void 0 && (Jt = 1), nt.morphAttributes.normal !== void 0 && (Jt = 2), nt.morphAttributes.color !== void 0 && (Jt = 3);
    let oe, tt, ht, It;
    if (ft) {
      const le = Cn[ft];
      oe = le.vertexShader, tt = le.fragmentShader;
    } else
      oe = b.vertexShader, tt = b.fragmentShader, l.update(b), ht = l.getVertexShaderID(b), It = l.getFragmentShaderID(b);
    const pt = i.getRenderTarget(), Ot = i.state.buffers.depth.getReversed(), Yt = H.isInstancedMesh === !0, Ht = H.isBatchedMesh === !0, ne = !!b.map, et = !!b.matcap, st = !!ct, P = !!b.aoMap, mt = !!b.lightMap, at = !!b.bumpMap, vt = !!b.normalMap, lt = !!b.displacementMap, Gt = !!b.emissiveMap, At = !!b.metalnessMap, A = !!b.roughnessMap, y = b.anisotropy > 0, V = b.clearcoat > 0, K = b.dispersion > 0, ot = b.iridescence > 0, Q = b.sheen > 0, Ft = b.transmission > 0, _t = y && !!b.anisotropyMap, Et = V && !!b.clearcoatMap, te = V && !!b.clearcoatNormalMap, ut = V && !!b.clearcoatRoughnessMap, Pt = ot && !!b.iridescenceMap, Vt = ot && !!b.iridescenceThicknessMap, kt = Q && !!b.sheenColorMap, Dt = Q && !!b.sheenRoughnessMap, se = !!b.specularMap, jt = !!b.specularColorMap, ge = !!b.specularIntensityMap, N = Ft && !!b.transmissionMap, Mt = Ft && !!b.thicknessMap, j = !!b.gradientMap, it = !!b.alphaMap, bt = b.alphaTest > 0, Tt = !!b.alphaHash, Zt = !!b.extensions;
    let we = 0;
    b.toneMapped && (pt === null || pt.isXRRenderTarget === !0) && (we = i.toneMapping);
    const Be = {
      shaderID: ft,
      shaderType: b.type,
      shaderName: b.name,
      vertexShader: oe,
      fragmentShader: tt,
      defines: b.defines,
      customVertexShaderID: ht,
      customFragmentShaderID: It,
      isRawShaderMaterial: b.isRawShaderMaterial === !0,
      glslVersion: b.glslVersion,
      precision: f,
      batching: Ht,
      batchingColor: Ht && H._colorsTexture !== null,
      instancing: Yt,
      instancingColor: Yt && H.instanceColor !== null,
      instancingMorph: Yt && H.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: pt === null ? i.outputColorSpace : pt.isXRRenderTarget === !0 ? pt.texture.colorSpace : fs,
      alphaToCoverage: !!b.alphaToCoverage,
      map: ne,
      matcap: et,
      envMap: st,
      envMapMode: st && ct.mapping,
      envMapCubeUVHeight: Z,
      aoMap: P,
      lightMap: mt,
      bumpMap: at,
      normalMap: vt,
      displacementMap: d && lt,
      emissiveMap: Gt,
      normalMapObjectSpace: vt && b.normalMapType === 1,
      normalMapTangentSpace: vt && b.normalMapType === 0,
      metalnessMap: At,
      roughnessMap: A,
      anisotropy: y,
      anisotropyMap: _t,
      clearcoat: V,
      clearcoatMap: Et,
      clearcoatNormalMap: te,
      clearcoatRoughnessMap: ut,
      dispersion: K,
      iridescence: ot,
      iridescenceMap: Pt,
      iridescenceThicknessMap: Vt,
      sheen: Q,
      sheenColorMap: kt,
      sheenRoughnessMap: Dt,
      specularMap: se,
      specularColorMap: jt,
      specularIntensityMap: ge,
      transmission: Ft,
      transmissionMap: N,
      thicknessMap: Mt,
      gradientMap: j,
      opaque: b.transparent === !1 && b.blending === 1 && b.alphaToCoverage === !1,
      alphaMap: it,
      alphaTest: bt,
      alphaHash: Tt,
      combine: b.combine,
      //
      mapUv: ne && g(b.map.channel),
      aoMapUv: P && g(b.aoMap.channel),
      lightMapUv: mt && g(b.lightMap.channel),
      bumpMapUv: at && g(b.bumpMap.channel),
      normalMapUv: vt && g(b.normalMap.channel),
      displacementMapUv: lt && g(b.displacementMap.channel),
      emissiveMapUv: Gt && g(b.emissiveMap.channel),
      metalnessMapUv: At && g(b.metalnessMap.channel),
      roughnessMapUv: A && g(b.roughnessMap.channel),
      anisotropyMapUv: _t && g(b.anisotropyMap.channel),
      clearcoatMapUv: Et && g(b.clearcoatMap.channel),
      clearcoatNormalMapUv: te && g(b.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: ut && g(b.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Pt && g(b.iridescenceMap.channel),
      iridescenceThicknessMapUv: Vt && g(b.iridescenceThicknessMap.channel),
      sheenColorMapUv: kt && g(b.sheenColorMap.channel),
      sheenRoughnessMapUv: Dt && g(b.sheenRoughnessMap.channel),
      specularMapUv: se && g(b.specularMap.channel),
      specularColorMapUv: jt && g(b.specularColorMap.channel),
      specularIntensityMapUv: ge && g(b.specularIntensityMap.channel),
      transmissionMapUv: N && g(b.transmissionMap.channel),
      thicknessMapUv: Mt && g(b.thicknessMap.channel),
      alphaMapUv: it && g(b.alphaMap.channel),
      //
      vertexTangents: !!nt.attributes.tangent && (vt || y),
      vertexColors: b.vertexColors,
      vertexAlphas: b.vertexColors === !0 && !!nt.attributes.color && nt.attributes.color.itemSize === 4,
      pointsUvs: H.isPoints === !0 && !!nt.attributes.uv && (ne || it),
      fog: !!Y,
      useFog: b.fog === !0,
      fogExp2: !!Y && Y.isFogExp2,
      flatShading: b.flatShading === !0,
      sizeAttenuation: b.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Ot,
      skinning: H.isSkinnedMesh === !0,
      morphTargets: nt.morphAttributes.position !== void 0,
      morphNormals: nt.morphAttributes.normal !== void 0,
      morphColors: nt.morphAttributes.color !== void 0,
      morphTargetsCount: Rt,
      morphTextureStride: Jt,
      numDirLights: S.directional.length,
      numPointLights: S.point.length,
      numSpotLights: S.spot.length,
      numSpotLightMaps: S.spotLightMap.length,
      numRectAreaLights: S.rectArea.length,
      numHemiLights: S.hemi.length,
      numDirLightShadows: S.directionalShadowMap.length,
      numPointLightShadows: S.pointShadowMap.length,
      numSpotLightShadows: S.spotShadowMap.length,
      numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
      numLightProbes: S.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: b.dithering,
      shadowMapEnabled: i.shadowMap.enabled && F.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: we,
      decodeVideoTexture: ne && b.map.isVideoTexture === !0 && ue.getTransfer(b.map.colorSpace) === ye,
      decodeVideoTextureEmissive: Gt && b.emissiveMap.isVideoTexture === !0 && ue.getTransfer(b.emissiveMap.colorSpace) === ye,
      premultipliedAlpha: b.premultipliedAlpha,
      doubleSided: b.side === 2,
      flipSided: b.side === 1,
      useDepthPacking: b.depthPacking >= 0,
      depthPacking: b.depthPacking || 0,
      index0AttributeName: b.index0AttributeName,
      extensionClipCullDistance: Zt && b.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Zt && b.extensions.multiDraw === !0 || Ht) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: b.customProgramCacheKey()
    };
    return Be.vertexUv1s = c.has(1), Be.vertexUv2s = c.has(2), Be.vertexUv3s = c.has(3), c.clear(), Be;
  }
  function m(b) {
    const S = [];
    if (b.shaderID ? S.push(b.shaderID) : (S.push(b.customVertexShaderID), S.push(b.customFragmentShaderID)), b.defines !== void 0)
      for (const F in b.defines)
        S.push(F), S.push(b.defines[F]);
    return b.isRawShaderMaterial === !1 && (w(S, b), M(S, b), S.push(i.outputColorSpace)), S.push(b.customProgramCacheKey), S.join();
  }
  function w(b, S) {
    b.push(S.precision), b.push(S.outputColorSpace), b.push(S.envMapMode), b.push(S.envMapCubeUVHeight), b.push(S.mapUv), b.push(S.alphaMapUv), b.push(S.lightMapUv), b.push(S.aoMapUv), b.push(S.bumpMapUv), b.push(S.normalMapUv), b.push(S.displacementMapUv), b.push(S.emissiveMapUv), b.push(S.metalnessMapUv), b.push(S.roughnessMapUv), b.push(S.anisotropyMapUv), b.push(S.clearcoatMapUv), b.push(S.clearcoatNormalMapUv), b.push(S.clearcoatRoughnessMapUv), b.push(S.iridescenceMapUv), b.push(S.iridescenceThicknessMapUv), b.push(S.sheenColorMapUv), b.push(S.sheenRoughnessMapUv), b.push(S.specularMapUv), b.push(S.specularColorMapUv), b.push(S.specularIntensityMapUv), b.push(S.transmissionMapUv), b.push(S.thicknessMapUv), b.push(S.combine), b.push(S.fogExp2), b.push(S.sizeAttenuation), b.push(S.morphTargetsCount), b.push(S.morphAttributeCount), b.push(S.numDirLights), b.push(S.numPointLights), b.push(S.numSpotLights), b.push(S.numSpotLightMaps), b.push(S.numHemiLights), b.push(S.numRectAreaLights), b.push(S.numDirLightShadows), b.push(S.numPointLightShadows), b.push(S.numSpotLightShadows), b.push(S.numSpotLightShadowsWithMaps), b.push(S.numLightProbes), b.push(S.shadowMapType), b.push(S.toneMapping), b.push(S.numClippingPlanes), b.push(S.numClipIntersection), b.push(S.depthPacking);
  }
  function M(b, S) {
    a.disableAll(), S.supportsVertexTextures && a.enable(0), S.instancing && a.enable(1), S.instancingColor && a.enable(2), S.instancingMorph && a.enable(3), S.matcap && a.enable(4), S.envMap && a.enable(5), S.normalMapObjectSpace && a.enable(6), S.normalMapTangentSpace && a.enable(7), S.clearcoat && a.enable(8), S.iridescence && a.enable(9), S.alphaTest && a.enable(10), S.vertexColors && a.enable(11), S.vertexAlphas && a.enable(12), S.vertexUv1s && a.enable(13), S.vertexUv2s && a.enable(14), S.vertexUv3s && a.enable(15), S.vertexTangents && a.enable(16), S.anisotropy && a.enable(17), S.alphaHash && a.enable(18), S.batching && a.enable(19), S.dispersion && a.enable(20), S.batchingColor && a.enable(21), b.push(a.mask), a.disableAll(), S.fog && a.enable(0), S.useFog && a.enable(1), S.flatShading && a.enable(2), S.logarithmicDepthBuffer && a.enable(3), S.reverseDepthBuffer && a.enable(4), S.skinning && a.enable(5), S.morphTargets && a.enable(6), S.morphNormals && a.enable(7), S.morphColors && a.enable(8), S.premultipliedAlpha && a.enable(9), S.shadowMapEnabled && a.enable(10), S.doubleSided && a.enable(11), S.flipSided && a.enable(12), S.useDepthPacking && a.enable(13), S.dithering && a.enable(14), S.transmission && a.enable(15), S.sheen && a.enable(16), S.opaque && a.enable(17), S.pointsUvs && a.enable(18), S.decodeVideoTexture && a.enable(19), S.decodeVideoTextureEmissive && a.enable(20), S.alphaToCoverage && a.enable(21), b.push(a.mask);
  }
  function x(b) {
    const S = v[b.type];
    let F;
    if (S) {
      const W = Cn[S];
      F = no.clone(W.uniforms);
    } else
      F = b.uniforms;
    return F;
  }
  function U(b, S) {
    let F;
    for (let W = 0, H = h.length; W < H; W++) {
      const Y = h[W];
      if (Y.cacheKey === S) {
        F = Y, ++F.usedTimes;
        break;
      }
    }
    return F === void 0 && (F = new Um(i, S, b, r), h.push(F)), F;
  }
  function C(b) {
    if (--b.usedTimes === 0) {
      const S = h.indexOf(b);
      h[S] = h[h.length - 1], h.pop(), b.destroy();
    }
  }
  function D(b) {
    l.remove(b);
  }
  function L() {
    l.dispose();
  }
  return {
    getParameters: p,
    getProgramCacheKey: m,
    getUniforms: x,
    acquireProgram: U,
    releaseProgram: C,
    releaseShaderCache: D,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: L
  };
}
function km() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return i.has(o);
  }
  function e(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function s(o, a, l) {
    i.get(o)[a] = l;
  }
  function r() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: s,
    dispose: r
  };
}
function Gm(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function Rc(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function Pc() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function o(u, d, f, v, g, p) {
    let m = i[t];
    return m === void 0 ? (m = {
      id: u.id,
      object: u,
      geometry: d,
      material: f,
      groupOrder: v,
      renderOrder: u.renderOrder,
      z: g,
      group: p
    }, i[t] = m) : (m.id = u.id, m.object = u, m.geometry = d, m.material = f, m.groupOrder = v, m.renderOrder = u.renderOrder, m.z = g, m.group = p), t++, m;
  }
  function a(u, d, f, v, g, p) {
    const m = o(u, d, f, v, g, p);
    f.transmission > 0 ? n.push(m) : f.transparent === !0 ? s.push(m) : e.push(m);
  }
  function l(u, d, f, v, g, p) {
    const m = o(u, d, f, v, g, p);
    f.transmission > 0 ? n.unshift(m) : f.transparent === !0 ? s.unshift(m) : e.unshift(m);
  }
  function c(u, d) {
    e.length > 1 && e.sort(u || Gm), n.length > 1 && n.sort(d || Rc), s.length > 1 && s.sort(d || Rc);
  }
  function h() {
    for (let u = t, d = i.length; u < d; u++) {
      const f = i[u];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: a,
    unshift: l,
    finish: h,
    sort: c
  };
}
function Vm() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let o;
    return r === void 0 ? (o = new Pc(), i.set(n, [o])) : s >= r.length ? (o = new Pc(), r.push(o)) : o = r[s], o;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Hm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new T(),
            color: new gt()
          };
          break;
        case "SpotLight":
          e = {
            position: new T(),
            direction: new T(),
            color: new gt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new T(),
            color: new gt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new T(),
            skyColor: new gt(),
            groundColor: new gt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new gt(),
            position: new T(),
            halfWidth: new T(),
            halfHeight: new T()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function Wm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new rt()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new rt()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new rt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let Xm = 0;
function qm(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Ym(i) {
  const t = new Hm(), e = Wm(), n = {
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
  for (let c = 0; c < 9; c++) n.probe.push(new T());
  const s = new T(), r = new me(), o = new me();
  function a(c) {
    let h = 0, u = 0, d = 0;
    for (let b = 0; b < 9; b++) n.probe[b].set(0, 0, 0);
    let f = 0, v = 0, g = 0, p = 0, m = 0, w = 0, M = 0, x = 0, U = 0, C = 0, D = 0;
    c.sort(qm);
    for (let b = 0, S = c.length; b < S; b++) {
      const F = c[b], W = F.color, H = F.intensity, Y = F.distance, nt = F.shadow && F.shadow.map ? F.shadow.map.texture : null;
      if (F.isAmbientLight)
        h += W.r * H, u += W.g * H, d += W.b * H;
      else if (F.isLightProbe) {
        for (let $ = 0; $ < 9; $++)
          n.probe[$].addScaledVector(F.sh.coefficients[$], H);
        D++;
      } else if (F.isDirectionalLight) {
        const $ = t.get(F);
        if ($.color.copy(F.color).multiplyScalar(F.intensity), F.castShadow) {
          const ct = F.shadow, Z = e.get(F);
          Z.shadowIntensity = ct.intensity, Z.shadowBias = ct.bias, Z.shadowNormalBias = ct.normalBias, Z.shadowRadius = ct.radius, Z.shadowMapSize = ct.mapSize, n.directionalShadow[f] = Z, n.directionalShadowMap[f] = nt, n.directionalShadowMatrix[f] = F.shadow.matrix, w++;
        }
        n.directional[f] = $, f++;
      } else if (F.isSpotLight) {
        const $ = t.get(F);
        $.position.setFromMatrixPosition(F.matrixWorld), $.color.copy(W).multiplyScalar(H), $.distance = Y, $.coneCos = Math.cos(F.angle), $.penumbraCos = Math.cos(F.angle * (1 - F.penumbra)), $.decay = F.decay, n.spot[g] = $;
        const ct = F.shadow;
        if (F.map && (n.spotLightMap[U] = F.map, U++, ct.updateMatrices(F), F.castShadow && C++), n.spotLightMatrix[g] = ct.matrix, F.castShadow) {
          const Z = e.get(F);
          Z.shadowIntensity = ct.intensity, Z.shadowBias = ct.bias, Z.shadowNormalBias = ct.normalBias, Z.shadowRadius = ct.radius, Z.shadowMapSize = ct.mapSize, n.spotShadow[g] = Z, n.spotShadowMap[g] = nt, x++;
        }
        g++;
      } else if (F.isRectAreaLight) {
        const $ = t.get(F);
        $.color.copy(W).multiplyScalar(H), $.halfWidth.set(F.width * 0.5, 0, 0), $.halfHeight.set(0, F.height * 0.5, 0), n.rectArea[p] = $, p++;
      } else if (F.isPointLight) {
        const $ = t.get(F);
        if ($.color.copy(F.color).multiplyScalar(F.intensity), $.distance = F.distance, $.decay = F.decay, F.castShadow) {
          const ct = F.shadow, Z = e.get(F);
          Z.shadowIntensity = ct.intensity, Z.shadowBias = ct.bias, Z.shadowNormalBias = ct.normalBias, Z.shadowRadius = ct.radius, Z.shadowMapSize = ct.mapSize, Z.shadowCameraNear = ct.camera.near, Z.shadowCameraFar = ct.camera.far, n.pointShadow[v] = Z, n.pointShadowMap[v] = nt, n.pointShadowMatrix[v] = F.shadow.matrix, M++;
        }
        n.point[v] = $, v++;
      } else if (F.isHemisphereLight) {
        const $ = t.get(F);
        $.skyColor.copy(F.color).multiplyScalar(H), $.groundColor.copy(F.groundColor).multiplyScalar(H), n.hemi[m] = $, m++;
      }
    }
    p > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = wt.LTC_FLOAT_1, n.rectAreaLTC2 = wt.LTC_FLOAT_2) : (n.rectAreaLTC1 = wt.LTC_HALF_1, n.rectAreaLTC2 = wt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const L = n.hash;
    (L.directionalLength !== f || L.pointLength !== v || L.spotLength !== g || L.rectAreaLength !== p || L.hemiLength !== m || L.numDirectionalShadows !== w || L.numPointShadows !== M || L.numSpotShadows !== x || L.numSpotMaps !== U || L.numLightProbes !== D) && (n.directional.length = f, n.spot.length = g, n.rectArea.length = p, n.point.length = v, n.hemi.length = m, n.directionalShadow.length = w, n.directionalShadowMap.length = w, n.pointShadow.length = M, n.pointShadowMap.length = M, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = w, n.pointShadowMatrix.length = M, n.spotLightMatrix.length = x + U - C, n.spotLightMap.length = U, n.numSpotLightShadowsWithMaps = C, n.numLightProbes = D, L.directionalLength = f, L.pointLength = v, L.spotLength = g, L.rectAreaLength = p, L.hemiLength = m, L.numDirectionalShadows = w, L.numPointShadows = M, L.numSpotShadows = x, L.numSpotMaps = U, L.numLightProbes = D, n.version = Xm++);
  }
  function l(c, h) {
    let u = 0, d = 0, f = 0, v = 0, g = 0;
    const p = h.matrixWorldInverse;
    for (let m = 0, w = c.length; m < w; m++) {
      const M = c[m];
      if (M.isDirectionalLight) {
        const x = n.directional[u];
        x.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), x.direction.sub(s), x.direction.transformDirection(p), u++;
      } else if (M.isSpotLight) {
        const x = n.spot[f];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(p), x.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), x.direction.sub(s), x.direction.transformDirection(p), f++;
      } else if (M.isRectAreaLight) {
        const x = n.rectArea[v];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(p), o.identity(), r.copy(M.matrixWorld), r.premultiply(p), o.extractRotation(r), x.halfWidth.set(M.width * 0.5, 0, 0), x.halfHeight.set(0, M.height * 0.5, 0), x.halfWidth.applyMatrix4(o), x.halfHeight.applyMatrix4(o), v++;
      } else if (M.isPointLight) {
        const x = n.point[d];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(p), d++;
      } else if (M.isHemisphereLight) {
        const x = n.hemi[g];
        x.direction.setFromMatrixPosition(M.matrixWorld), x.direction.transformDirection(p), g++;
      }
    }
  }
  return {
    setup: a,
    setupView: l,
    state: n
  };
}
function Dc(i) {
  const t = new Ym(i), e = [], n = [];
  function s(h) {
    c.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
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
    init: s,
    state: c,
    setupLights: a,
    setupLightsView: l,
    pushLight: r,
    pushShadow: o
  };
}
function $m(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const o = t.get(s);
    let a;
    return o === void 0 ? (a = new Dc(i), t.set(s, [a])) : r >= o.length ? (a = new Dc(i), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class Zm extends ri {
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
class Jm extends ri {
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
const jm = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Km = `uniform sampler2D shadow_pass;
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
function Qm(i, t, e) {
  let n = new Ca();
  const s = new rt(), r = new rt(), o = new de(), a = new Zm({ depthPacking: 3201 }), l = new Jm(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, d = new Ce({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new rt() },
      radius: { value: 4 }
    },
    vertexShader: jm,
    fragmentShader: Km
  }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const v = new be();
  v.setAttribute(
    "position",
    new Re(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const g = new z(v, d), p = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let m = this.type;
  this.render = function(C, D, L) {
    if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || C.length === 0) return;
    const b = i.getRenderTarget(), S = i.getActiveCubeFace(), F = i.getActiveMipmapLevel(), W = i.state;
    W.setBlending(0), W.buffers.color.setClear(1, 1, 1, 1), W.buffers.depth.setTest(!0), W.setScissorTest(!1);
    const H = m !== 3 && this.type === 3, Y = m === 3 && this.type !== 3;
    for (let nt = 0, $ = C.length; nt < $; nt++) {
      const ct = C[nt], Z = ct.shadow;
      if (Z === void 0) {
        console.warn("THREE.WebGLShadowMap:", ct, "has no shadow.");
        continue;
      }
      if (Z.autoUpdate === !1 && Z.needsUpdate === !1) continue;
      s.copy(Z.mapSize);
      const ft = Z.getFrameExtents();
      if (s.multiply(ft), r.copy(Z.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / ft.x), s.x = r.x * ft.x, Z.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / ft.y), s.y = r.y * ft.y, Z.mapSize.y = r.y)), Z.map === null || H === !0 || Y === !0) {
        const Rt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        Z.map !== null && Z.map.dispose(), Z.map = new _n(s.x, s.y, Rt), Z.map.texture.name = ct.name + ".shadowMap", Z.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(Z.map), i.clear();
      const xt = Z.getViewportCount();
      for (let Rt = 0; Rt < xt; Rt++) {
        const Jt = Z.getViewport(Rt);
        o.set(
          r.x * Jt.x,
          r.y * Jt.y,
          r.x * Jt.z,
          r.y * Jt.w
        ), W.viewport(o), Z.updateMatrices(ct, Rt), n = Z.getFrustum(), x(D, L, Z.camera, ct, this.type);
      }
      Z.isPointLightShadow !== !0 && this.type === 3 && w(Z, L), Z.needsUpdate = !1;
    }
    m = this.type, p.needsUpdate = !1, i.setRenderTarget(b, S, F);
  };
  function w(C, D) {
    const L = t.update(g);
    d.defines.VSM_SAMPLES !== C.blurSamples && (d.defines.VSM_SAMPLES = C.blurSamples, f.defines.VSM_SAMPLES = C.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), C.mapPass === null && (C.mapPass = new _n(s.x, s.y)), d.uniforms.shadow_pass.value = C.map.texture, d.uniforms.resolution.value = C.mapSize, d.uniforms.radius.value = C.radius, i.setRenderTarget(C.mapPass), i.clear(), i.renderBufferDirect(D, null, L, d, g, null), f.uniforms.shadow_pass.value = C.mapPass.texture, f.uniforms.resolution.value = C.mapSize, f.uniforms.radius.value = C.radius, i.setRenderTarget(C.map), i.clear(), i.renderBufferDirect(D, null, L, f, g, null);
  }
  function M(C, D, L, b) {
    let S = null;
    const F = L.isPointLight === !0 ? C.customDistanceMaterial : C.customDepthMaterial;
    if (F !== void 0)
      S = F;
    else if (S = L.isPointLight === !0 ? l : a, i.localClippingEnabled && D.clipShadows === !0 && Array.isArray(D.clippingPlanes) && D.clippingPlanes.length !== 0 || D.displacementMap && D.displacementScale !== 0 || D.alphaMap && D.alphaTest > 0 || D.map && D.alphaTest > 0) {
      const W = S.uuid, H = D.uuid;
      let Y = c[W];
      Y === void 0 && (Y = {}, c[W] = Y);
      let nt = Y[H];
      nt === void 0 && (nt = S.clone(), Y[H] = nt, D.addEventListener("dispose", U)), S = nt;
    }
    if (S.visible = D.visible, S.wireframe = D.wireframe, b === 3 ? S.side = D.shadowSide !== null ? D.shadowSide : D.side : S.side = D.shadowSide !== null ? D.shadowSide : u[D.side], S.alphaMap = D.alphaMap, S.alphaTest = D.alphaTest, S.map = D.map, S.clipShadows = D.clipShadows, S.clippingPlanes = D.clippingPlanes, S.clipIntersection = D.clipIntersection, S.displacementMap = D.displacementMap, S.displacementScale = D.displacementScale, S.displacementBias = D.displacementBias, S.wireframeLinewidth = D.wireframeLinewidth, S.linewidth = D.linewidth, L.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const W = i.properties.get(S);
      W.light = L;
    }
    return S;
  }
  function x(C, D, L, b, S) {
    if (C.visible === !1) return;
    if (C.layers.test(D.layers) && (C.isMesh || C.isLine || C.isPoints) && (C.castShadow || C.receiveShadow && S === 3) && (!C.frustumCulled || n.intersectsObject(C))) {
      C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, C.matrixWorld);
      const H = t.update(C), Y = C.material;
      if (Array.isArray(Y)) {
        const nt = H.groups;
        for (let $ = 0, ct = nt.length; $ < ct; $++) {
          const Z = nt[$], ft = Y[Z.materialIndex];
          if (ft && ft.visible) {
            const xt = M(C, ft, b, S);
            C.onBeforeShadow(i, C, D, L, H, xt, Z), i.renderBufferDirect(L, null, H, xt, C, Z), C.onAfterShadow(i, C, D, L, H, xt, Z);
          }
        }
      } else if (Y.visible) {
        const nt = M(C, Y, b, S);
        C.onBeforeShadow(i, C, D, L, H, nt, null), i.renderBufferDirect(L, null, H, nt, C, null), C.onAfterShadow(i, C, D, L, H, nt, null);
      }
    }
    const W = C.children;
    for (let H = 0, Y = W.length; H < Y; H++)
      x(W[H], D, L, b, S);
  }
  function U(C) {
    C.target.removeEventListener("dispose", U);
    for (const L in c) {
      const b = c[L], S = C.target.uuid;
      S in b && (b[S].dispose(), delete b[S]);
    }
  }
}
const t0 = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function e0(i, t) {
  function e() {
    let N = !1;
    const Mt = new de();
    let j = null;
    const it = new de(0, 0, 0, 0);
    return {
      setMask: function(bt) {
        j !== bt && !N && (i.colorMask(bt, bt, bt, bt), j = bt);
      },
      setLocked: function(bt) {
        N = bt;
      },
      setClear: function(bt, Tt, Zt, we, Be) {
        Be === !0 && (bt *= we, Tt *= we, Zt *= we), Mt.set(bt, Tt, Zt, we), it.equals(Mt) === !1 && (i.clearColor(bt, Tt, Zt, we), it.copy(Mt));
      },
      reset: function() {
        N = !1, j = null, it.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let N = !1, Mt = !1, j = null, it = null, bt = null;
    return {
      setReversed: function(Tt) {
        if (Mt !== Tt) {
          const Zt = t.get("EXT_clip_control");
          Mt ? Zt.clipControlEXT(Zt.LOWER_LEFT_EXT, Zt.ZERO_TO_ONE_EXT) : Zt.clipControlEXT(Zt.LOWER_LEFT_EXT, Zt.NEGATIVE_ONE_TO_ONE_EXT);
          const we = bt;
          bt = null, this.setClear(we);
        }
        Mt = Tt;
      },
      getReversed: function() {
        return Mt;
      },
      setTest: function(Tt) {
        Tt ? pt(i.DEPTH_TEST) : Ot(i.DEPTH_TEST);
      },
      setMask: function(Tt) {
        j !== Tt && !N && (i.depthMask(Tt), j = Tt);
      },
      setFunc: function(Tt) {
        if (Mt && (Tt = t0[Tt]), it !== Tt) {
          switch (Tt) {
            case 0:
              i.depthFunc(i.NEVER);
              break;
            case 1:
              i.depthFunc(i.ALWAYS);
              break;
            case 2:
              i.depthFunc(i.LESS);
              break;
            case 3:
              i.depthFunc(i.LEQUAL);
              break;
            case 4:
              i.depthFunc(i.EQUAL);
              break;
            case 5:
              i.depthFunc(i.GEQUAL);
              break;
            case 6:
              i.depthFunc(i.GREATER);
              break;
            case 7:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          it = Tt;
        }
      },
      setLocked: function(Tt) {
        N = Tt;
      },
      setClear: function(Tt) {
        bt !== Tt && (Mt && (Tt = 1 - Tt), i.clearDepth(Tt), bt = Tt);
      },
      reset: function() {
        N = !1, j = null, it = null, bt = null, Mt = !1;
      }
    };
  }
  function s() {
    let N = !1, Mt = null, j = null, it = null, bt = null, Tt = null, Zt = null, we = null, Be = null;
    return {
      setTest: function(le) {
        N || (le ? pt(i.STENCIL_TEST) : Ot(i.STENCIL_TEST));
      },
      setMask: function(le) {
        Mt !== le && !N && (i.stencilMask(le), Mt = le);
      },
      setFunc: function(le, nn, on) {
        (j !== le || it !== nn || bt !== on) && (i.stencilFunc(le, nn, on), j = le, it = nn, bt = on);
      },
      setOp: function(le, nn, on) {
        (Tt !== le || Zt !== nn || we !== on) && (i.stencilOp(le, nn, on), Tt = le, Zt = nn, we = on);
      },
      setLocked: function(le) {
        N = le;
      },
      setClear: function(le) {
        Be !== le && (i.clearStencil(le), Be = le);
      },
      reset: function() {
        N = !1, Mt = null, j = null, it = null, bt = null, Tt = null, Zt = null, we = null, Be = null;
      }
    };
  }
  const r = new e(), o = new n(), a = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], v = null, g = !1, p = null, m = null, w = null, M = null, x = null, U = null, C = null, D = new gt(0, 0, 0), L = 0, b = !1, S = null, F = null, W = null, H = null, Y = null;
  const nt = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let $ = !1, ct = 0;
  const Z = i.getParameter(i.VERSION);
  Z.indexOf("WebGL") !== -1 ? (ct = parseFloat(/^WebGL (\d)/.exec(Z)[1]), $ = ct >= 1) : Z.indexOf("OpenGL ES") !== -1 && (ct = parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]), $ = ct >= 2);
  let ft = null, xt = {};
  const Rt = i.getParameter(i.SCISSOR_BOX), Jt = i.getParameter(i.VIEWPORT), oe = new de().fromArray(Rt), tt = new de().fromArray(Jt);
  function ht(N, Mt, j, it) {
    const bt = new Uint8Array(4), Tt = i.createTexture();
    i.bindTexture(N, Tt), i.texParameteri(N, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(N, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Zt = 0; Zt < j; Zt++)
      N === i.TEXTURE_3D || N === i.TEXTURE_2D_ARRAY ? i.texImage3D(Mt, 0, i.RGBA, 1, 1, it, 0, i.RGBA, i.UNSIGNED_BYTE, bt) : i.texImage2D(Mt + Zt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, bt);
    return Tt;
  }
  const It = {};
  It[i.TEXTURE_2D] = ht(i.TEXTURE_2D, i.TEXTURE_2D, 1), It[i.TEXTURE_CUBE_MAP] = ht(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), It[i.TEXTURE_2D_ARRAY] = ht(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), It[i.TEXTURE_3D] = ht(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), pt(i.DEPTH_TEST), o.setFunc(3), at(!1), vt(1), pt(i.CULL_FACE), P(0);
  function pt(N) {
    h[N] !== !0 && (i.enable(N), h[N] = !0);
  }
  function Ot(N) {
    h[N] !== !1 && (i.disable(N), h[N] = !1);
  }
  function Yt(N, Mt) {
    return u[N] !== Mt ? (i.bindFramebuffer(N, Mt), u[N] = Mt, N === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = Mt), N === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = Mt), !0) : !1;
  }
  function Ht(N, Mt) {
    let j = f, it = !1;
    if (N) {
      j = d.get(Mt), j === void 0 && (j = [], d.set(Mt, j));
      const bt = N.textures;
      if (j.length !== bt.length || j[0] !== i.COLOR_ATTACHMENT0) {
        for (let Tt = 0, Zt = bt.length; Tt < Zt; Tt++)
          j[Tt] = i.COLOR_ATTACHMENT0 + Tt;
        j.length = bt.length, it = !0;
      }
    } else
      j[0] !== i.BACK && (j[0] = i.BACK, it = !0);
    it && i.drawBuffers(j);
  }
  function ne(N) {
    return v !== N ? (i.useProgram(N), v = N, !0) : !1;
  }
  const et = {
    100: i.FUNC_ADD,
    101: i.FUNC_SUBTRACT,
    102: i.FUNC_REVERSE_SUBTRACT
  };
  et[103] = i.MIN, et[104] = i.MAX;
  const st = {
    200: i.ZERO,
    201: i.ONE,
    202: i.SRC_COLOR,
    204: i.SRC_ALPHA,
    210: i.SRC_ALPHA_SATURATE,
    208: i.DST_COLOR,
    206: i.DST_ALPHA,
    203: i.ONE_MINUS_SRC_COLOR,
    205: i.ONE_MINUS_SRC_ALPHA,
    209: i.ONE_MINUS_DST_COLOR,
    207: i.ONE_MINUS_DST_ALPHA,
    211: i.CONSTANT_COLOR,
    212: i.ONE_MINUS_CONSTANT_COLOR,
    213: i.CONSTANT_ALPHA,
    214: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function P(N, Mt, j, it, bt, Tt, Zt, we, Be, le) {
    if (N === 0) {
      g === !0 && (Ot(i.BLEND), g = !1);
      return;
    }
    if (g === !1 && (pt(i.BLEND), g = !0), N !== 5) {
      if (N !== p || le !== b) {
        if ((m !== 100 || x !== 100) && (i.blendEquation(i.FUNC_ADD), m = 100, x = 100), le)
          switch (N) {
            case 1:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case 3:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case 4:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", N);
              break;
          }
        else
          switch (N) {
            case 1:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case 2:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case 3:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case 4:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", N);
              break;
          }
        w = null, M = null, U = null, C = null, D.set(0, 0, 0), L = 0, p = N, b = le;
      }
      return;
    }
    bt = bt || Mt, Tt = Tt || j, Zt = Zt || it, (Mt !== m || bt !== x) && (i.blendEquationSeparate(et[Mt], et[bt]), m = Mt, x = bt), (j !== w || it !== M || Tt !== U || Zt !== C) && (i.blendFuncSeparate(st[j], st[it], st[Tt], st[Zt]), w = j, M = it, U = Tt, C = Zt), (we.equals(D) === !1 || Be !== L) && (i.blendColor(we.r, we.g, we.b, Be), D.copy(we), L = Be), p = N, b = !1;
  }
  function mt(N, Mt) {
    N.side === 2 ? Ot(i.CULL_FACE) : pt(i.CULL_FACE);
    let j = N.side === 1;
    Mt && (j = !j), at(j), N.blending === 1 && N.transparent === !1 ? P(0) : P(N.blending, N.blendEquation, N.blendSrc, N.blendDst, N.blendEquationAlpha, N.blendSrcAlpha, N.blendDstAlpha, N.blendColor, N.blendAlpha, N.premultipliedAlpha), o.setFunc(N.depthFunc), o.setTest(N.depthTest), o.setMask(N.depthWrite), r.setMask(N.colorWrite);
    const it = N.stencilWrite;
    a.setTest(it), it && (a.setMask(N.stencilWriteMask), a.setFunc(N.stencilFunc, N.stencilRef, N.stencilFuncMask), a.setOp(N.stencilFail, N.stencilZFail, N.stencilZPass)), Gt(N.polygonOffset, N.polygonOffsetFactor, N.polygonOffsetUnits), N.alphaToCoverage === !0 ? pt(i.SAMPLE_ALPHA_TO_COVERAGE) : Ot(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function at(N) {
    S !== N && (N ? i.frontFace(i.CW) : i.frontFace(i.CCW), S = N);
  }
  function vt(N) {
    N !== 0 ? (pt(i.CULL_FACE), N !== F && (N === 1 ? i.cullFace(i.BACK) : N === 2 ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Ot(i.CULL_FACE), F = N;
  }
  function lt(N) {
    N !== W && ($ && i.lineWidth(N), W = N);
  }
  function Gt(N, Mt, j) {
    N ? (pt(i.POLYGON_OFFSET_FILL), (H !== Mt || Y !== j) && (i.polygonOffset(Mt, j), H = Mt, Y = j)) : Ot(i.POLYGON_OFFSET_FILL);
  }
  function At(N) {
    N ? pt(i.SCISSOR_TEST) : Ot(i.SCISSOR_TEST);
  }
  function A(N) {
    N === void 0 && (N = i.TEXTURE0 + nt - 1), ft !== N && (i.activeTexture(N), ft = N);
  }
  function y(N, Mt, j) {
    j === void 0 && (ft === null ? j = i.TEXTURE0 + nt - 1 : j = ft);
    let it = xt[j];
    it === void 0 && (it = { type: void 0, texture: void 0 }, xt[j] = it), (it.type !== N || it.texture !== Mt) && (ft !== j && (i.activeTexture(j), ft = j), i.bindTexture(N, Mt || It[N]), it.type = N, it.texture = Mt);
  }
  function V() {
    const N = xt[ft];
    N !== void 0 && N.type !== void 0 && (i.bindTexture(N.type, null), N.type = void 0, N.texture = void 0);
  }
  function K() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function ot() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Q() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Ft() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function _t() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Et() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function te() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function ut() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Pt() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Vt() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function kt(N) {
    oe.equals(N) === !1 && (i.scissor(N.x, N.y, N.z, N.w), oe.copy(N));
  }
  function Dt(N) {
    tt.equals(N) === !1 && (i.viewport(N.x, N.y, N.z, N.w), tt.copy(N));
  }
  function se(N, Mt) {
    let j = c.get(Mt);
    j === void 0 && (j = /* @__PURE__ */ new WeakMap(), c.set(Mt, j));
    let it = j.get(N);
    it === void 0 && (it = i.getUniformBlockIndex(Mt, N.name), j.set(N, it));
  }
  function jt(N, Mt) {
    const it = c.get(Mt).get(N);
    l.get(Mt) !== it && (i.uniformBlockBinding(Mt, it, N.__bindingPointIndex), l.set(Mt, it));
  }
  function ge() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, ft = null, xt = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], v = null, g = !1, p = null, m = null, w = null, M = null, x = null, U = null, C = null, D = new gt(0, 0, 0), L = 0, b = !1, S = null, F = null, W = null, H = null, Y = null, oe.set(0, 0, i.canvas.width, i.canvas.height), tt.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: r,
      depth: o,
      stencil: a
    },
    enable: pt,
    disable: Ot,
    bindFramebuffer: Yt,
    drawBuffers: Ht,
    useProgram: ne,
    setBlending: P,
    setMaterial: mt,
    setFlipSided: at,
    setCullFace: vt,
    setLineWidth: lt,
    setPolygonOffset: Gt,
    setScissorTest: At,
    activeTexture: A,
    bindTexture: y,
    unbindTexture: V,
    compressedTexImage2D: K,
    compressedTexImage3D: ot,
    texImage2D: Pt,
    texImage3D: Vt,
    updateUBOMapping: se,
    uniformBlockBinding: jt,
    texStorage2D: te,
    texStorage3D: ut,
    texSubImage2D: Q,
    texSubImage3D: Ft,
    compressedTexSubImage2D: _t,
    compressedTexSubImage3D: Et,
    scissor: kt,
    viewport: Dt,
    reset: ge
  };
}
function Lc(i, t, e, n) {
  const s = n0(n);
  switch (e) {
    // https://registry.khronos.org/OpenGL-Refpages/es3.0/html/glTexImage2D.xhtml
    case 1021:
      return i * t;
    case 1024:
      return i * t;
    case 1025:
      return i * t * 2;
    case 1028:
      return i * t / s.components * s.byteLength;
    case 1029:
      return i * t / s.components * s.byteLength;
    case 1030:
      return i * t * 2 / s.components * s.byteLength;
    case 1031:
      return i * t * 2 / s.components * s.byteLength;
    case 1022:
      return i * t * 3 / s.components * s.byteLength;
    case 1023:
      return i * t * 4 / s.components * s.byteLength;
    case 1033:
      return i * t * 4 / s.components * s.byteLength;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_s3tc_srgb/
    case 33776:
    case 33777:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 33778:
    case 33779:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_pvrtc/
    case 35841:
    case 35843:
      return Math.max(i, 16) * Math.max(t, 8) / 4;
    case 35840:
    case 35842:
      return Math.max(i, 8) * Math.max(t, 8) / 2;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_etc/
    case 36196:
    case 37492:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case 37496:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/WEBGL_compressed_texture_astc/
    case 37808:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case 37809:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case 37810:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case 37811:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case 37812:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case 37813:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case 37814:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case 37815:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case 37816:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case 37817:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case 37818:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case 37819:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case 37820:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case 37821:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_bptc/
    case 36492:
    case 36494:
    case 36495:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    // https://registry.khronos.org/webgl/extensions/EXT_texture_compression_rgtc/
    case 36283:
    case 36284:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case 36285:
    case 36286:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function n0(i) {
  switch (i) {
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
  throw new Error(`Unknown texture type ${i}.`);
}
function i0(i, t, e, n, s, r, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new rt(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function v(A, y) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, y)
    ) : $s("canvas");
  }
  function g(A, y, V) {
    let K = 1;
    const ot = At(A);
    if ((ot.width > V || ot.height > V) && (K = V / Math.max(ot.width, ot.height)), K < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const Q = Math.floor(K * ot.width), Ft = Math.floor(K * ot.height);
        u === void 0 && (u = v(Q, Ft));
        const _t = y ? v(Q, Ft) : u;
        return _t.width = Q, _t.height = Ft, _t.getContext("2d").drawImage(A, 0, 0, Q, Ft), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + ot.width + "x" + ot.height + ") to (" + Q + "x" + Ft + ")."), _t;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + ot.width + "x" + ot.height + ")."), A;
    return A;
  }
  function p(A) {
    return A.generateMipmaps;
  }
  function m(A) {
    i.generateMipmap(A);
  }
  function w(A) {
    return A.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? i.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function M(A, y, V, K, ot = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let Q = y;
    if (y === i.RED && (V === i.FLOAT && (Q = i.R32F), V === i.HALF_FLOAT && (Q = i.R16F), V === i.UNSIGNED_BYTE && (Q = i.R8)), y === i.RED_INTEGER && (V === i.UNSIGNED_BYTE && (Q = i.R8UI), V === i.UNSIGNED_SHORT && (Q = i.R16UI), V === i.UNSIGNED_INT && (Q = i.R32UI), V === i.BYTE && (Q = i.R8I), V === i.SHORT && (Q = i.R16I), V === i.INT && (Q = i.R32I)), y === i.RG && (V === i.FLOAT && (Q = i.RG32F), V === i.HALF_FLOAT && (Q = i.RG16F), V === i.UNSIGNED_BYTE && (Q = i.RG8)), y === i.RG_INTEGER && (V === i.UNSIGNED_BYTE && (Q = i.RG8UI), V === i.UNSIGNED_SHORT && (Q = i.RG16UI), V === i.UNSIGNED_INT && (Q = i.RG32UI), V === i.BYTE && (Q = i.RG8I), V === i.SHORT && (Q = i.RG16I), V === i.INT && (Q = i.RG32I)), y === i.RGB_INTEGER && (V === i.UNSIGNED_BYTE && (Q = i.RGB8UI), V === i.UNSIGNED_SHORT && (Q = i.RGB16UI), V === i.UNSIGNED_INT && (Q = i.RGB32UI), V === i.BYTE && (Q = i.RGB8I), V === i.SHORT && (Q = i.RGB16I), V === i.INT && (Q = i.RGB32I)), y === i.RGBA_INTEGER && (V === i.UNSIGNED_BYTE && (Q = i.RGBA8UI), V === i.UNSIGNED_SHORT && (Q = i.RGBA16UI), V === i.UNSIGNED_INT && (Q = i.RGBA32UI), V === i.BYTE && (Q = i.RGBA8I), V === i.SHORT && (Q = i.RGBA16I), V === i.INT && (Q = i.RGBA32I)), y === i.RGB && V === i.UNSIGNED_INT_5_9_9_9_REV && (Q = i.RGB9_E5), y === i.RGBA) {
      const Ft = ot ? lo : ue.getTransfer(K);
      V === i.FLOAT && (Q = i.RGBA32F), V === i.HALF_FLOAT && (Q = i.RGBA16F), V === i.UNSIGNED_BYTE && (Q = Ft === ye ? i.SRGB8_ALPHA8 : i.RGBA8), V === i.UNSIGNED_SHORT_4_4_4_4 && (Q = i.RGBA4), V === i.UNSIGNED_SHORT_5_5_5_1 && (Q = i.RGB5_A1);
    }
    return (Q === i.R16F || Q === i.R32F || Q === i.RG16F || Q === i.RG32F || Q === i.RGBA16F || Q === i.RGBA32F) && t.get("EXT_color_buffer_float"), Q;
  }
  function x(A, y) {
    let V;
    return A ? y === null || y === 1014 || y === 1020 ? V = i.DEPTH24_STENCIL8 : y === 1015 ? V = i.DEPTH32F_STENCIL8 : y === 1012 && (V = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : y === null || y === 1014 || y === 1020 ? V = i.DEPTH_COMPONENT24 : y === 1015 ? V = i.DEPTH_COMPONENT32F : y === 1012 && (V = i.DEPTH_COMPONENT16), V;
  }
  function U(A, y) {
    return p(A) === !0 || A.isFramebufferTexture && A.minFilter !== 1003 && A.minFilter !== 1006 ? Math.log2(Math.max(y.width, y.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? y.mipmaps.length : 1;
  }
  function C(A) {
    const y = A.target;
    y.removeEventListener("dispose", C), L(y), y.isVideoTexture && h.delete(y);
  }
  function D(A) {
    const y = A.target;
    y.removeEventListener("dispose", D), S(y);
  }
  function L(A) {
    const y = n.get(A);
    if (y.__webglInit === void 0) return;
    const V = A.source, K = d.get(V);
    if (K) {
      const ot = K[y.__cacheKey];
      ot.usedTimes--, ot.usedTimes === 0 && b(A), Object.keys(K).length === 0 && d.delete(V);
    }
    n.remove(A);
  }
  function b(A) {
    const y = n.get(A);
    i.deleteTexture(y.__webglTexture);
    const V = A.source, K = d.get(V);
    delete K[y.__cacheKey], o.memory.textures--;
  }
  function S(A) {
    const y = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(y.__webglFramebuffer[K]))
          for (let ot = 0; ot < y.__webglFramebuffer[K].length; ot++) i.deleteFramebuffer(y.__webglFramebuffer[K][ot]);
        else
          i.deleteFramebuffer(y.__webglFramebuffer[K]);
        y.__webglDepthbuffer && i.deleteRenderbuffer(y.__webglDepthbuffer[K]);
      }
    else {
      if (Array.isArray(y.__webglFramebuffer))
        for (let K = 0; K < y.__webglFramebuffer.length; K++) i.deleteFramebuffer(y.__webglFramebuffer[K]);
      else
        i.deleteFramebuffer(y.__webglFramebuffer);
      if (y.__webglDepthbuffer && i.deleteRenderbuffer(y.__webglDepthbuffer), y.__webglMultisampledFramebuffer && i.deleteFramebuffer(y.__webglMultisampledFramebuffer), y.__webglColorRenderbuffer)
        for (let K = 0; K < y.__webglColorRenderbuffer.length; K++)
          y.__webglColorRenderbuffer[K] && i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);
      y.__webglDepthRenderbuffer && i.deleteRenderbuffer(y.__webglDepthRenderbuffer);
    }
    const V = A.textures;
    for (let K = 0, ot = V.length; K < ot; K++) {
      const Q = n.get(V[K]);
      Q.__webglTexture && (i.deleteTexture(Q.__webglTexture), o.memory.textures--), n.remove(V[K]);
    }
    n.remove(A);
  }
  let F = 0;
  function W() {
    F = 0;
  }
  function H() {
    const A = F;
    return A >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + s.maxTextures), F += 1, A;
  }
  function Y(A) {
    const y = [];
    return y.push(A.wrapS), y.push(A.wrapT), y.push(A.wrapR || 0), y.push(A.magFilter), y.push(A.minFilter), y.push(A.anisotropy), y.push(A.internalFormat), y.push(A.format), y.push(A.type), y.push(A.generateMipmaps), y.push(A.premultiplyAlpha), y.push(A.flipY), y.push(A.unpackAlignment), y.push(A.colorSpace), y.join();
  }
  function nt(A, y) {
    const V = n.get(A);
    if (A.isVideoTexture && lt(A), A.isRenderTargetTexture === !1 && A.version > 0 && V.__version !== A.version) {
      const K = A.image;
      if (K === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (K.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        tt(V, A, y);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, V.__webglTexture, i.TEXTURE0 + y);
  }
  function $(A, y) {
    const V = n.get(A);
    if (A.version > 0 && V.__version !== A.version) {
      tt(V, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, V.__webglTexture, i.TEXTURE0 + y);
  }
  function ct(A, y) {
    const V = n.get(A);
    if (A.version > 0 && V.__version !== A.version) {
      tt(V, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, V.__webglTexture, i.TEXTURE0 + y);
  }
  function Z(A, y) {
    const V = n.get(A);
    if (A.version > 0 && V.__version !== A.version) {
      ht(V, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, V.__webglTexture, i.TEXTURE0 + y);
  }
  const ft = {
    1e3: i.REPEAT,
    1001: i.CLAMP_TO_EDGE,
    1002: i.MIRRORED_REPEAT
  }, xt = {
    1003: i.NEAREST,
    1004: i.NEAREST_MIPMAP_NEAREST,
    1005: i.NEAREST_MIPMAP_LINEAR,
    1006: i.LINEAR,
    1007: i.LINEAR_MIPMAP_NEAREST,
    1008: i.LINEAR_MIPMAP_LINEAR
  }, Rt = {
    512: i.NEVER,
    519: i.ALWAYS,
    513: i.LESS,
    515: i.LEQUAL,
    514: i.EQUAL,
    518: i.GEQUAL,
    516: i.GREATER,
    517: i.NOTEQUAL
  };
  function Jt(A, y) {
    if (y.type === 1015 && t.has("OES_texture_float_linear") === !1 && (y.magFilter === 1006 || y.magFilter === 1007 || y.magFilter === 1005 || y.magFilter === 1008 || y.minFilter === 1006 || y.minFilter === 1007 || y.minFilter === 1005 || y.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(A, i.TEXTURE_WRAP_S, ft[y.wrapS]), i.texParameteri(A, i.TEXTURE_WRAP_T, ft[y.wrapT]), (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) && i.texParameteri(A, i.TEXTURE_WRAP_R, ft[y.wrapR]), i.texParameteri(A, i.TEXTURE_MAG_FILTER, xt[y.magFilter]), i.texParameteri(A, i.TEXTURE_MIN_FILTER, xt[y.minFilter]), y.compareFunction && (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, Rt[y.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (y.magFilter === 1003 || y.minFilter !== 1005 && y.minFilter !== 1008 || y.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (y.anisotropy > 1 || n.get(y).__currentAnisotropy) {
        const V = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(A, V.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(y.anisotropy, s.getMaxAnisotropy())), n.get(y).__currentAnisotropy = y.anisotropy;
      }
    }
  }
  function oe(A, y) {
    let V = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, y.addEventListener("dispose", C));
    const K = y.source;
    let ot = d.get(K);
    ot === void 0 && (ot = {}, d.set(K, ot));
    const Q = Y(y);
    if (Q !== A.__cacheKey) {
      ot[Q] === void 0 && (ot[Q] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, V = !0), ot[Q].usedTimes++;
      const Ft = ot[A.__cacheKey];
      Ft !== void 0 && (ot[A.__cacheKey].usedTimes--, Ft.usedTimes === 0 && b(y)), A.__cacheKey = Q, A.__webglTexture = ot[Q].texture;
    }
    return V;
  }
  function tt(A, y, V) {
    let K = i.TEXTURE_2D;
    (y.isDataArrayTexture || y.isCompressedArrayTexture) && (K = i.TEXTURE_2D_ARRAY), y.isData3DTexture && (K = i.TEXTURE_3D);
    const ot = oe(A, y), Q = y.source;
    e.bindTexture(K, A.__webglTexture, i.TEXTURE0 + V);
    const Ft = n.get(Q);
    if (Q.version !== Ft.__version || ot === !0) {
      e.activeTexture(i.TEXTURE0 + V);
      const _t = ue.getPrimaries(ue.workingColorSpace), Et = y.colorSpace === "" ? null : ue.getPrimaries(y.colorSpace), te = y.colorSpace === "" || _t === Et ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, y.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, y.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, te);
      let ut = g(y.image, !1, s.maxTextureSize);
      ut = Gt(y, ut);
      const Pt = r.convert(y.format, y.colorSpace), Vt = r.convert(y.type);
      let kt = M(y.internalFormat, Pt, Vt, y.colorSpace, y.isVideoTexture);
      Jt(K, y);
      let Dt;
      const se = y.mipmaps, jt = y.isVideoTexture !== !0, ge = Ft.__version === void 0 || ot === !0, N = Q.dataReady, Mt = U(y, ut);
      if (y.isDepthTexture)
        kt = x(y.format === 1027, y.type), ge && (jt ? e.texStorage2D(i.TEXTURE_2D, 1, kt, ut.width, ut.height) : e.texImage2D(i.TEXTURE_2D, 0, kt, ut.width, ut.height, 0, Pt, Vt, null));
      else if (y.isDataTexture)
        if (se.length > 0) {
          jt && ge && e.texStorage2D(i.TEXTURE_2D, Mt, kt, se[0].width, se[0].height);
          for (let j = 0, it = se.length; j < it; j++)
            Dt = se[j], jt ? N && e.texSubImage2D(i.TEXTURE_2D, j, 0, 0, Dt.width, Dt.height, Pt, Vt, Dt.data) : e.texImage2D(i.TEXTURE_2D, j, kt, Dt.width, Dt.height, 0, Pt, Vt, Dt.data);
          y.generateMipmaps = !1;
        } else
          jt ? (ge && e.texStorage2D(i.TEXTURE_2D, Mt, kt, ut.width, ut.height), N && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ut.width, ut.height, Pt, Vt, ut.data)) : e.texImage2D(i.TEXTURE_2D, 0, kt, ut.width, ut.height, 0, Pt, Vt, ut.data);
      else if (y.isCompressedTexture)
        if (y.isCompressedArrayTexture) {
          jt && ge && e.texStorage3D(i.TEXTURE_2D_ARRAY, Mt, kt, se[0].width, se[0].height, ut.depth);
          for (let j = 0, it = se.length; j < it; j++)
            if (Dt = se[j], y.format !== 1023)
              if (Pt !== null)
                if (jt) {
                  if (N)
                    if (y.layerUpdates.size > 0) {
                      const bt = Lc(Dt.width, Dt.height, y.format, y.type);
                      for (const Tt of y.layerUpdates) {
                        const Zt = Dt.data.subarray(
                          Tt * bt / Dt.data.BYTES_PER_ELEMENT,
                          (Tt + 1) * bt / Dt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, j, 0, 0, Tt, Dt.width, Dt.height, 1, Pt, Zt);
                      }
                      y.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, j, 0, 0, 0, Dt.width, Dt.height, ut.depth, Pt, Dt.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, j, kt, Dt.width, Dt.height, ut.depth, 0, Dt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              jt ? N && e.texSubImage3D(i.TEXTURE_2D_ARRAY, j, 0, 0, 0, Dt.width, Dt.height, ut.depth, Pt, Vt, Dt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, j, kt, Dt.width, Dt.height, ut.depth, 0, Pt, Vt, Dt.data);
        } else {
          jt && ge && e.texStorage2D(i.TEXTURE_2D, Mt, kt, se[0].width, se[0].height);
          for (let j = 0, it = se.length; j < it; j++)
            Dt = se[j], y.format !== 1023 ? Pt !== null ? jt ? N && e.compressedTexSubImage2D(i.TEXTURE_2D, j, 0, 0, Dt.width, Dt.height, Pt, Dt.data) : e.compressedTexImage2D(i.TEXTURE_2D, j, kt, Dt.width, Dt.height, 0, Dt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : jt ? N && e.texSubImage2D(i.TEXTURE_2D, j, 0, 0, Dt.width, Dt.height, Pt, Vt, Dt.data) : e.texImage2D(i.TEXTURE_2D, j, kt, Dt.width, Dt.height, 0, Pt, Vt, Dt.data);
        }
      else if (y.isDataArrayTexture)
        if (jt) {
          if (ge && e.texStorage3D(i.TEXTURE_2D_ARRAY, Mt, kt, ut.width, ut.height, ut.depth), N)
            if (y.layerUpdates.size > 0) {
              const j = Lc(ut.width, ut.height, y.format, y.type);
              for (const it of y.layerUpdates) {
                const bt = ut.data.subarray(
                  it * j / ut.data.BYTES_PER_ELEMENT,
                  (it + 1) * j / ut.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, it, ut.width, ut.height, 1, Pt, Vt, bt);
              }
              y.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ut.width, ut.height, ut.depth, Pt, Vt, ut.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, kt, ut.width, ut.height, ut.depth, 0, Pt, Vt, ut.data);
      else if (y.isData3DTexture)
        jt ? (ge && e.texStorage3D(i.TEXTURE_3D, Mt, kt, ut.width, ut.height, ut.depth), N && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, ut.width, ut.height, ut.depth, Pt, Vt, ut.data)) : e.texImage3D(i.TEXTURE_3D, 0, kt, ut.width, ut.height, ut.depth, 0, Pt, Vt, ut.data);
      else if (y.isFramebufferTexture) {
        if (ge)
          if (jt)
            e.texStorage2D(i.TEXTURE_2D, Mt, kt, ut.width, ut.height);
          else {
            let j = ut.width, it = ut.height;
            for (let bt = 0; bt < Mt; bt++)
              e.texImage2D(i.TEXTURE_2D, bt, kt, j, it, 0, Pt, Vt, null), j >>= 1, it >>= 1;
          }
      } else if (se.length > 0) {
        if (jt && ge) {
          const j = At(se[0]);
          e.texStorage2D(i.TEXTURE_2D, Mt, kt, j.width, j.height);
        }
        for (let j = 0, it = se.length; j < it; j++)
          Dt = se[j], jt ? N && e.texSubImage2D(i.TEXTURE_2D, j, 0, 0, Pt, Vt, Dt) : e.texImage2D(i.TEXTURE_2D, j, kt, Pt, Vt, Dt);
        y.generateMipmaps = !1;
      } else if (jt) {
        if (ge) {
          const j = At(ut);
          e.texStorage2D(i.TEXTURE_2D, Mt, kt, j.width, j.height);
        }
        N && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, Pt, Vt, ut);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, kt, Pt, Vt, ut);
      p(y) && m(K), Ft.__version = Q.version, y.onUpdate && y.onUpdate(y);
    }
    A.__version = y.version;
  }
  function ht(A, y, V) {
    if (y.image.length !== 6) return;
    const K = oe(A, y), ot = y.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + V);
    const Q = n.get(ot);
    if (ot.version !== Q.__version || K === !0) {
      e.activeTexture(i.TEXTURE0 + V);
      const Ft = ue.getPrimaries(ue.workingColorSpace), _t = y.colorSpace === "" ? null : ue.getPrimaries(y.colorSpace), Et = y.colorSpace === "" || Ft === _t ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, y.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, y.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Et);
      const te = y.isCompressedTexture || y.image[0].isCompressedTexture, ut = y.image[0] && y.image[0].isDataTexture, Pt = [];
      for (let it = 0; it < 6; it++)
        !te && !ut ? Pt[it] = g(y.image[it], !0, s.maxCubemapSize) : Pt[it] = ut ? y.image[it].image : y.image[it], Pt[it] = Gt(y, Pt[it]);
      const Vt = Pt[0], kt = r.convert(y.format, y.colorSpace), Dt = r.convert(y.type), se = M(y.internalFormat, kt, Dt, y.colorSpace), jt = y.isVideoTexture !== !0, ge = Q.__version === void 0 || K === !0, N = ot.dataReady;
      let Mt = U(y, Vt);
      Jt(i.TEXTURE_CUBE_MAP, y);
      let j;
      if (te) {
        jt && ge && e.texStorage2D(i.TEXTURE_CUBE_MAP, Mt, se, Vt.width, Vt.height);
        for (let it = 0; it < 6; it++) {
          j = Pt[it].mipmaps;
          for (let bt = 0; bt < j.length; bt++) {
            const Tt = j[bt];
            y.format !== 1023 ? kt !== null ? jt ? N && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt, 0, 0, Tt.width, Tt.height, kt, Tt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt, se, Tt.width, Tt.height, 0, Tt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : jt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt, 0, 0, Tt.width, Tt.height, kt, Dt, Tt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt, se, Tt.width, Tt.height, 0, kt, Dt, Tt.data);
          }
        }
      } else {
        if (j = y.mipmaps, jt && ge) {
          j.length > 0 && Mt++;
          const it = At(Pt[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, Mt, se, it.width, it.height);
        }
        for (let it = 0; it < 6; it++)
          if (ut) {
            jt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, 0, 0, 0, Pt[it].width, Pt[it].height, kt, Dt, Pt[it].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, 0, se, Pt[it].width, Pt[it].height, 0, kt, Dt, Pt[it].data);
            for (let bt = 0; bt < j.length; bt++) {
              const Zt = j[bt].image[it].image;
              jt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt + 1, 0, 0, Zt.width, Zt.height, kt, Dt, Zt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt + 1, se, Zt.width, Zt.height, 0, kt, Dt, Zt.data);
            }
          } else {
            jt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, 0, 0, 0, kt, Dt, Pt[it]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, 0, se, kt, Dt, Pt[it]);
            for (let bt = 0; bt < j.length; bt++) {
              const Tt = j[bt];
              jt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt + 1, 0, 0, kt, Dt, Tt.image[it]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + it, bt + 1, se, kt, Dt, Tt.image[it]);
            }
          }
      }
      p(y) && m(i.TEXTURE_CUBE_MAP), Q.__version = ot.version, y.onUpdate && y.onUpdate(y);
    }
    A.__version = y.version;
  }
  function It(A, y, V, K, ot, Q) {
    const Ft = r.convert(V.format, V.colorSpace), _t = r.convert(V.type), Et = M(V.internalFormat, Ft, _t, V.colorSpace), te = n.get(y), ut = n.get(V);
    if (ut.__renderTarget = y, !te.__hasExternalTextures) {
      const Pt = Math.max(1, y.width >> Q), Vt = Math.max(1, y.height >> Q);
      ot === i.TEXTURE_3D || ot === i.TEXTURE_2D_ARRAY ? e.texImage3D(ot, Q, Et, Pt, Vt, y.depth, 0, Ft, _t, null) : e.texImage2D(ot, Q, Et, Pt, Vt, 0, Ft, _t, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, A), vt(y) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, K, ot, ut.__webglTexture, 0, at(y)) : (ot === i.TEXTURE_2D || ot >= i.TEXTURE_CUBE_MAP_POSITIVE_X && ot <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, K, ot, ut.__webglTexture, Q), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function pt(A, y, V) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, A), y.depthBuffer) {
      const K = y.depthTexture, ot = K && K.isDepthTexture ? K.type : null, Q = x(y.stencilBuffer, ot), Ft = y.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, _t = at(y);
      vt(y) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, _t, Q, y.width, y.height) : V ? i.renderbufferStorageMultisample(i.RENDERBUFFER, _t, Q, y.width, y.height) : i.renderbufferStorage(i.RENDERBUFFER, Q, y.width, y.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Ft, i.RENDERBUFFER, A);
    } else {
      const K = y.textures;
      for (let ot = 0; ot < K.length; ot++) {
        const Q = K[ot], Ft = r.convert(Q.format, Q.colorSpace), _t = r.convert(Q.type), Et = M(Q.internalFormat, Ft, _t, Q.colorSpace), te = at(y);
        V && vt(y) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, te, Et, y.width, y.height) : vt(y) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, te, Et, y.width, y.height) : i.renderbufferStorage(i.RENDERBUFFER, Et, y.width, y.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Ot(A, y) {
    if (y && y.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, A), !(y.depthTexture && y.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const K = n.get(y.depthTexture);
    K.__renderTarget = y, (!K.__webglTexture || y.depthTexture.image.width !== y.width || y.depthTexture.image.height !== y.height) && (y.depthTexture.image.width = y.width, y.depthTexture.image.height = y.height, y.depthTexture.needsUpdate = !0), nt(y.depthTexture, 0);
    const ot = K.__webglTexture, Q = at(y);
    if (y.depthTexture.format === 1026)
      vt(y) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, ot, 0, Q) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, ot, 0);
    else if (y.depthTexture.format === 1027)
      vt(y) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, ot, 0, Q) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, ot, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Yt(A) {
    const y = n.get(A), V = A.isWebGLCubeRenderTarget === !0;
    if (y.__boundDepthTexture !== A.depthTexture) {
      const K = A.depthTexture;
      if (y.__depthDisposeCallback && y.__depthDisposeCallback(), K) {
        const ot = () => {
          delete y.__boundDepthTexture, delete y.__depthDisposeCallback, K.removeEventListener("dispose", ot);
        };
        K.addEventListener("dispose", ot), y.__depthDisposeCallback = ot;
      }
      y.__boundDepthTexture = K;
    }
    if (A.depthTexture && !y.__autoAllocateDepthBuffer) {
      if (V) throw new Error("target.depthTexture not supported in Cube render targets");
      Ot(y.__webglFramebuffer, A);
    } else if (V) {
      y.__webglDepthbuffer = [];
      for (let K = 0; K < 6; K++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, y.__webglFramebuffer[K]), y.__webglDepthbuffer[K] === void 0)
          y.__webglDepthbuffer[K] = i.createRenderbuffer(), pt(y.__webglDepthbuffer[K], A, !1);
        else {
          const ot = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Q = y.__webglDepthbuffer[K];
          i.bindRenderbuffer(i.RENDERBUFFER, Q), i.framebufferRenderbuffer(i.FRAMEBUFFER, ot, i.RENDERBUFFER, Q);
        }
    } else if (e.bindFramebuffer(i.FRAMEBUFFER, y.__webglFramebuffer), y.__webglDepthbuffer === void 0)
      y.__webglDepthbuffer = i.createRenderbuffer(), pt(y.__webglDepthbuffer, A, !1);
    else {
      const K = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ot = y.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, ot), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, ot);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ht(A, y, V) {
    const K = n.get(A);
    y !== void 0 && It(K.__webglFramebuffer, A, A.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), V !== void 0 && Yt(A);
  }
  function ne(A) {
    const y = A.texture, V = n.get(A), K = n.get(y);
    A.addEventListener("dispose", D);
    const ot = A.textures, Q = A.isWebGLCubeRenderTarget === !0, Ft = ot.length > 1;
    if (Ft || (K.__webglTexture === void 0 && (K.__webglTexture = i.createTexture()), K.__version = y.version, o.memory.textures++), Q) {
      V.__webglFramebuffer = [];
      for (let _t = 0; _t < 6; _t++)
        if (y.mipmaps && y.mipmaps.length > 0) {
          V.__webglFramebuffer[_t] = [];
          for (let Et = 0; Et < y.mipmaps.length; Et++)
            V.__webglFramebuffer[_t][Et] = i.createFramebuffer();
        } else
          V.__webglFramebuffer[_t] = i.createFramebuffer();
    } else {
      if (y.mipmaps && y.mipmaps.length > 0) {
        V.__webglFramebuffer = [];
        for (let _t = 0; _t < y.mipmaps.length; _t++)
          V.__webglFramebuffer[_t] = i.createFramebuffer();
      } else
        V.__webglFramebuffer = i.createFramebuffer();
      if (Ft)
        for (let _t = 0, Et = ot.length; _t < Et; _t++) {
          const te = n.get(ot[_t]);
          te.__webglTexture === void 0 && (te.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (A.samples > 0 && vt(A) === !1) {
        V.__webglMultisampledFramebuffer = i.createFramebuffer(), V.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, V.__webglMultisampledFramebuffer);
        for (let _t = 0; _t < ot.length; _t++) {
          const Et = ot[_t];
          V.__webglColorRenderbuffer[_t] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, V.__webglColorRenderbuffer[_t]);
          const te = r.convert(Et.format, Et.colorSpace), ut = r.convert(Et.type), Pt = M(Et.internalFormat, te, ut, Et.colorSpace, A.isXRRenderTarget === !0), Vt = at(A);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Vt, Pt, A.width, A.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + _t, i.RENDERBUFFER, V.__webglColorRenderbuffer[_t]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), A.depthBuffer && (V.__webglDepthRenderbuffer = i.createRenderbuffer(), pt(V.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, K.__webglTexture), Jt(i.TEXTURE_CUBE_MAP, y);
      for (let _t = 0; _t < 6; _t++)
        if (y.mipmaps && y.mipmaps.length > 0)
          for (let Et = 0; Et < y.mipmaps.length; Et++)
            It(V.__webglFramebuffer[_t][Et], A, y, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + _t, Et);
        else
          It(V.__webglFramebuffer[_t], A, y, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + _t, 0);
      p(y) && m(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Ft) {
      for (let _t = 0, Et = ot.length; _t < Et; _t++) {
        const te = ot[_t], ut = n.get(te);
        e.bindTexture(i.TEXTURE_2D, ut.__webglTexture), Jt(i.TEXTURE_2D, te), It(V.__webglFramebuffer, A, te, i.COLOR_ATTACHMENT0 + _t, i.TEXTURE_2D, 0), p(te) && m(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let _t = i.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (_t = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(_t, K.__webglTexture), Jt(_t, y), y.mipmaps && y.mipmaps.length > 0)
        for (let Et = 0; Et < y.mipmaps.length; Et++)
          It(V.__webglFramebuffer[Et], A, y, i.COLOR_ATTACHMENT0, _t, Et);
      else
        It(V.__webglFramebuffer, A, y, i.COLOR_ATTACHMENT0, _t, 0);
      p(y) && m(_t), e.unbindTexture();
    }
    A.depthBuffer && Yt(A);
  }
  function et(A) {
    const y = A.textures;
    for (let V = 0, K = y.length; V < K; V++) {
      const ot = y[V];
      if (p(ot)) {
        const Q = w(A), Ft = n.get(ot).__webglTexture;
        e.bindTexture(Q, Ft), m(Q), e.unbindTexture();
      }
    }
  }
  const st = [], P = [];
  function mt(A) {
    if (A.samples > 0) {
      if (vt(A) === !1) {
        const y = A.textures, V = A.width, K = A.height;
        let ot = i.COLOR_BUFFER_BIT;
        const Q = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Ft = n.get(A), _t = y.length > 1;
        if (_t)
          for (let Et = 0; Et < y.length; Et++)
            e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Et, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Et, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, Ft.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ft.__webglFramebuffer);
        for (let Et = 0; Et < y.length; Et++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (ot |= i.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (ot |= i.STENCIL_BUFFER_BIT)), _t) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Ft.__webglColorRenderbuffer[Et]);
            const te = n.get(y[Et]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, te, 0);
          }
          i.blitFramebuffer(0, 0, V, K, 0, 0, V, K, ot, i.NEAREST), l === !0 && (st.length = 0, P.length = 0, st.push(i.COLOR_ATTACHMENT0 + Et), A.depthBuffer && A.resolveDepthBuffer === !1 && (st.push(Q), P.push(Q), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, P)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, st));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), _t)
          for (let Et = 0; Et < y.length; Et++) {
            e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Et, i.RENDERBUFFER, Ft.__webglColorRenderbuffer[Et]);
            const te = n.get(y[Et]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, Ft.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Et, i.TEXTURE_2D, te, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Ft.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const y = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [y]);
      }
    }
  }
  function at(A) {
    return Math.min(s.maxSamples, A.samples);
  }
  function vt(A) {
    const y = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && y.__useRenderToTexture !== !1;
  }
  function lt(A) {
    const y = o.render.frame;
    h.get(A) !== y && (h.set(A, y), A.update());
  }
  function Gt(A, y) {
    const V = A.colorSpace, K = A.format, ot = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || V !== fs && V !== "" && (ue.getTransfer(V) === ye ? (K !== 1023 || ot !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", V)), y;
  }
  function At(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = H, this.resetTextureUnits = W, this.setTexture2D = nt, this.setTexture2DArray = $, this.setTexture3D = ct, this.setTextureCube = Z, this.rebindTextures = Ht, this.setupRenderTarget = ne, this.updateRenderTargetMipmap = et, this.updateMultisampleRenderTarget = mt, this.setupDepthRenderbuffer = Yt, this.setupFrameBufferTexture = It, this.useMultisampledRTT = vt;
}
function s0(i, t) {
  function e(n, s = "") {
    let r;
    const o = ue.getTransfer(s);
    if (n === 1009) return i.UNSIGNED_BYTE;
    if (n === 1017) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === 1018) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === 35902) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === 1010) return i.BYTE;
    if (n === 1011) return i.SHORT;
    if (n === 1012) return i.UNSIGNED_SHORT;
    if (n === 1013) return i.INT;
    if (n === 1014) return i.UNSIGNED_INT;
    if (n === 1015) return i.FLOAT;
    if (n === 1016) return i.HALF_FLOAT;
    if (n === 1021) return i.ALPHA;
    if (n === 1022) return i.RGB;
    if (n === 1023) return i.RGBA;
    if (n === 1024) return i.LUMINANCE;
    if (n === 1025) return i.LUMINANCE_ALPHA;
    if (n === 1026) return i.DEPTH_COMPONENT;
    if (n === 1027) return i.DEPTH_STENCIL;
    if (n === 1028) return i.RED;
    if (n === 1029) return i.RED_INTEGER;
    if (n === 1030) return i.RG;
    if (n === 1031) return i.RG_INTEGER;
    if (n === 1033) return i.RGBA_INTEGER;
    if (n === 33776 || n === 33777 || n === 33778 || n === 33779)
      if (o === ye)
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
        if (n === 36196 || n === 37492) return o === ye ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return o === ye ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return o === ye ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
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
    return n === 1020 ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
class r0 extends fn {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class Ee extends Le {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const o0 = { type: "move" };
class ha {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Ee(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Ee(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new T(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new T()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Ee(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new T(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new T()), this._grip;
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
    let s = null, r = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        o = !0;
        for (const g of t.hand.values()) {
          const p = e.getJointPose(g, n), m = this._getHandJoint(c, g);
          p !== null && (m.matrix.fromArray(p.transform.matrix), m.matrix.decompose(m.position, m.rotation, m.scale), m.matrixWorldNeedsUpdate = !0, m.jointRadius = p.radius), m.visible = p !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, v = 5e-3;
        c.inputState.pinching && d > f + v ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && d <= f - v && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(o0)));
    }
    return a !== null && (a.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new Ee();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const a0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, l0 = `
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
class c0 {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const s = new Ye(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Ce({
        vertexShader: a0,
        fragmentShader: l0,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new z(new Ne(20, 20), n);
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
class h0 extends ps {
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, v = null;
    const g = new c0(), p = e.getContextAttributes();
    let m = null, w = null;
    const M = [], x = [], U = new rt();
    let C = null;
    const D = new fn();
    D.viewport = new de();
    const L = new fn();
    L.viewport = new de();
    const b = [D, L], S = new r0();
    let F = null, W = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(tt) {
      let ht = M[tt];
      return ht === void 0 && (ht = new ha(), M[tt] = ht), ht.getTargetRaySpace();
    }, this.getControllerGrip = function(tt) {
      let ht = M[tt];
      return ht === void 0 && (ht = new ha(), M[tt] = ht), ht.getGripSpace();
    }, this.getHand = function(tt) {
      let ht = M[tt];
      return ht === void 0 && (ht = new ha(), M[tt] = ht), ht.getHandSpace();
    };
    function H(tt) {
      const ht = x.indexOf(tt.inputSource);
      if (ht === -1)
        return;
      const It = M[ht];
      It !== void 0 && (It.update(tt.inputSource, tt.frame, c || o), It.dispatchEvent({ type: tt.type, data: tt.inputSource }));
    }
    function Y() {
      s.removeEventListener("select", H), s.removeEventListener("selectstart", H), s.removeEventListener("selectend", H), s.removeEventListener("squeeze", H), s.removeEventListener("squeezestart", H), s.removeEventListener("squeezeend", H), s.removeEventListener("end", Y), s.removeEventListener("inputsourceschange", nt);
      for (let tt = 0; tt < M.length; tt++) {
        const ht = x[tt];
        ht !== null && (x[tt] = null, M[tt].disconnect(ht));
      }
      F = null, W = null, g.reset(), t.setRenderTarget(m), f = null, d = null, u = null, s = null, w = null, oe.stop(), n.isPresenting = !1, t.setPixelRatio(C), t.setSize(U.width, U.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(tt) {
      r = tt, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(tt) {
      a = tt, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(tt) {
      c = tt;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return v;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(tt) {
      if (s = tt, s !== null) {
        if (m = t.getRenderTarget(), s.addEventListener("select", H), s.addEventListener("selectstart", H), s.addEventListener("selectend", H), s.addEventListener("squeeze", H), s.addEventListener("squeezestart", H), s.addEventListener("squeezeend", H), s.addEventListener("end", Y), s.addEventListener("inputsourceschange", nt), p.xrCompatible !== !0 && await e.makeXRCompatible(), C = t.getPixelRatio(), t.getSize(U), s.renderState.layers === void 0) {
          const ht = {
            antialias: p.antialias,
            alpha: !0,
            depth: p.depth,
            stencil: p.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(s, e, ht), s.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), w = new _n(
            f.framebufferWidth,
            f.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: t.outputColorSpace,
              stencilBuffer: p.stencil
            }
          );
        } else {
          let ht = null, It = null, pt = null;
          p.depth && (pt = p.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, ht = p.stencil ? 1027 : 1026, It = p.stencil ? 1020 : 1014);
          const Ot = {
            colorFormat: e.RGBA8,
            depthFormat: pt,
            scaleFactor: r
          };
          u = new XRWebGLBinding(s, e), d = u.createProjectionLayer(Ot), s.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), w = new _n(
            d.textureWidth,
            d.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new _h(d.textureWidth, d.textureHeight, It, void 0, void 0, void 0, void 0, void 0, void 0, ht),
              stencilBuffer: p.stencil,
              colorSpace: t.outputColorSpace,
              samples: p.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1
            }
          );
        }
        w.isXRRenderTarget = !0, this.setFoveation(l), c = null, o = await s.requestReferenceSpace(a), oe.setContext(s), oe.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function nt(tt) {
      for (let ht = 0; ht < tt.removed.length; ht++) {
        const It = tt.removed[ht], pt = x.indexOf(It);
        pt >= 0 && (x[pt] = null, M[pt].disconnect(It));
      }
      for (let ht = 0; ht < tt.added.length; ht++) {
        const It = tt.added[ht];
        let pt = x.indexOf(It);
        if (pt === -1) {
          for (let Yt = 0; Yt < M.length; Yt++)
            if (Yt >= x.length) {
              x.push(It), pt = Yt;
              break;
            } else if (x[Yt] === null) {
              x[Yt] = It, pt = Yt;
              break;
            }
          if (pt === -1) break;
        }
        const Ot = M[pt];
        Ot && Ot.connect(It);
      }
    }
    const $ = new T(), ct = new T();
    function Z(tt, ht, It) {
      $.setFromMatrixPosition(ht.matrixWorld), ct.setFromMatrixPosition(It.matrixWorld);
      const pt = $.distanceTo(ct), Ot = ht.projectionMatrix.elements, Yt = It.projectionMatrix.elements, Ht = Ot[14] / (Ot[10] - 1), ne = Ot[14] / (Ot[10] + 1), et = (Ot[9] + 1) / Ot[5], st = (Ot[9] - 1) / Ot[5], P = (Ot[8] - 1) / Ot[0], mt = (Yt[8] + 1) / Yt[0], at = Ht * P, vt = Ht * mt, lt = pt / (-P + mt), Gt = lt * -P;
      if (ht.matrixWorld.decompose(tt.position, tt.quaternion, tt.scale), tt.translateX(Gt), tt.translateZ(lt), tt.matrixWorld.compose(tt.position, tt.quaternion, tt.scale), tt.matrixWorldInverse.copy(tt.matrixWorld).invert(), Ot[10] === -1)
        tt.projectionMatrix.copy(ht.projectionMatrix), tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);
      else {
        const At = Ht + lt, A = ne + lt, y = at - Gt, V = vt + (pt - Gt), K = et * ne / A * At, ot = st * ne / A * At;
        tt.projectionMatrix.makePerspective(y, V, K, ot, At, A), tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert();
      }
    }
    function ft(tt, ht) {
      ht === null ? tt.matrixWorld.copy(tt.matrix) : tt.matrixWorld.multiplyMatrices(ht.matrixWorld, tt.matrix), tt.matrixWorldInverse.copy(tt.matrixWorld).invert();
    }
    this.updateCamera = function(tt) {
      if (s === null) return;
      let ht = tt.near, It = tt.far;
      g.texture !== null && (g.depthNear > 0 && (ht = g.depthNear), g.depthFar > 0 && (It = g.depthFar)), S.near = L.near = D.near = ht, S.far = L.far = D.far = It, (F !== S.near || W !== S.far) && (s.updateRenderState({
        depthNear: S.near,
        depthFar: S.far
      }), F = S.near, W = S.far), D.layers.mask = tt.layers.mask | 2, L.layers.mask = tt.layers.mask | 4, S.layers.mask = D.layers.mask | L.layers.mask;
      const pt = tt.parent, Ot = S.cameras;
      ft(S, pt);
      for (let Yt = 0; Yt < Ot.length; Yt++)
        ft(Ot[Yt], pt);
      Ot.length === 2 ? Z(S, D, L) : S.projectionMatrix.copy(D.projectionMatrix), xt(tt, S, pt);
    };
    function xt(tt, ht, It) {
      It === null ? tt.matrix.copy(ht.matrixWorld) : (tt.matrix.copy(It.matrixWorld), tt.matrix.invert(), tt.matrix.multiply(ht.matrixWorld)), tt.matrix.decompose(tt.position, tt.quaternion, tt.scale), tt.updateMatrixWorld(!0), tt.projectionMatrix.copy(ht.projectionMatrix), tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse), tt.isPerspectiveCamera && (tt.fov = xa * 2 * Math.atan(1 / tt.projectionMatrix.elements[5]), tt.zoom = 1);
    }
    this.getCamera = function() {
      return S;
    }, this.getFoveation = function() {
      if (!(d === null && f === null))
        return l;
    }, this.setFoveation = function(tt) {
      l = tt, d !== null && (d.fixedFoveation = tt), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = tt);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(S);
    };
    let Rt = null;
    function Jt(tt, ht) {
      if (h = ht.getViewerPose(c || o), v = ht, h !== null) {
        const It = h.views;
        f !== null && (t.setRenderTargetFramebuffer(w, f.framebuffer), t.setRenderTarget(w));
        let pt = !1;
        It.length !== S.cameras.length && (S.cameras.length = 0, pt = !0);
        for (let Yt = 0; Yt < It.length; Yt++) {
          const Ht = It[Yt];
          let ne = null;
          if (f !== null)
            ne = f.getViewport(Ht);
          else {
            const st = u.getViewSubImage(d, Ht);
            ne = st.viewport, Yt === 0 && (t.setRenderTargetTextures(
              w,
              st.colorTexture,
              d.ignoreDepthValues ? void 0 : st.depthStencilTexture
            ), t.setRenderTarget(w));
          }
          let et = b[Yt];
          et === void 0 && (et = new fn(), et.layers.enable(Yt), et.viewport = new de(), b[Yt] = et), et.matrix.fromArray(Ht.transform.matrix), et.matrix.decompose(et.position, et.quaternion, et.scale), et.projectionMatrix.fromArray(Ht.projectionMatrix), et.projectionMatrixInverse.copy(et.projectionMatrix).invert(), et.viewport.set(ne.x, ne.y, ne.width, ne.height), Yt === 0 && (S.matrix.copy(et.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)), pt === !0 && S.cameras.push(et);
        }
        const Ot = s.enabledFeatures;
        if (Ot && Ot.includes("depth-sensing")) {
          const Yt = u.getDepthInformation(It[0]);
          Yt && Yt.isValid && Yt.texture && g.init(t, Yt, s.renderState);
        }
      }
      for (let It = 0; It < M.length; It++) {
        const pt = x[It], Ot = M[It];
        pt !== null && Ot !== void 0 && Ot.update(pt, ht, c || o);
      }
      Rt && Rt(tt, ht), ht.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ht }), v = null;
    }
    const oe = new vh();
    oe.setAnimationLoop(Jt), this.setAnimationLoop = function(tt) {
      Rt = tt;
    }, this.dispose = function() {
    };
  }
}
const _i = /* @__PURE__ */ new Pn(), u0 = /* @__PURE__ */ new me();
function d0(i, t) {
  function e(p, m) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), m.value.copy(p.matrix);
  }
  function n(p, m) {
    m.color.getRGB(p.fogColor.value, ph(i)), m.isFog ? (p.fogNear.value = m.near, p.fogFar.value = m.far) : m.isFogExp2 && (p.fogDensity.value = m.density);
  }
  function s(p, m, w, M, x) {
    m.isMeshBasicMaterial || m.isMeshLambertMaterial ? r(p, m) : m.isMeshToonMaterial ? (r(p, m), u(p, m)) : m.isMeshPhongMaterial ? (r(p, m), h(p, m)) : m.isMeshStandardMaterial ? (r(p, m), d(p, m), m.isMeshPhysicalMaterial && f(p, m, x)) : m.isMeshMatcapMaterial ? (r(p, m), v(p, m)) : m.isMeshDepthMaterial ? r(p, m) : m.isMeshDistanceMaterial ? (r(p, m), g(p, m)) : m.isMeshNormalMaterial ? r(p, m) : m.isLineBasicMaterial ? (o(p, m), m.isLineDashedMaterial && a(p, m)) : m.isPointsMaterial ? l(p, m, w, M) : m.isSpriteMaterial ? c(p, m) : m.isShadowMaterial ? (p.color.value.copy(m.color), p.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = !1);
  }
  function r(p, m) {
    p.opacity.value = m.opacity, m.color && p.diffuse.value.copy(m.color), m.emissive && p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (p.map.value = m.map, e(m.map, p.mapTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, e(m.alphaMap, p.alphaMapTransform)), m.bumpMap && (p.bumpMap.value = m.bumpMap, e(m.bumpMap, p.bumpMapTransform), p.bumpScale.value = m.bumpScale, m.side === 1 && (p.bumpScale.value *= -1)), m.normalMap && (p.normalMap.value = m.normalMap, e(m.normalMap, p.normalMapTransform), p.normalScale.value.copy(m.normalScale), m.side === 1 && p.normalScale.value.negate()), m.displacementMap && (p.displacementMap.value = m.displacementMap, e(m.displacementMap, p.displacementMapTransform), p.displacementScale.value = m.displacementScale, p.displacementBias.value = m.displacementBias), m.emissiveMap && (p.emissiveMap.value = m.emissiveMap, e(m.emissiveMap, p.emissiveMapTransform)), m.specularMap && (p.specularMap.value = m.specularMap, e(m.specularMap, p.specularMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
    const w = t.get(m), M = w.envMap, x = w.envMapRotation;
    M && (p.envMap.value = M, _i.copy(x), _i.x *= -1, _i.y *= -1, _i.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (_i.y *= -1, _i.z *= -1), p.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(_i)), p.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, p.reflectivity.value = m.reflectivity, p.ior.value = m.ior, p.refractionRatio.value = m.refractionRatio), m.lightMap && (p.lightMap.value = m.lightMap, p.lightMapIntensity.value = m.lightMapIntensity, e(m.lightMap, p.lightMapTransform)), m.aoMap && (p.aoMap.value = m.aoMap, p.aoMapIntensity.value = m.aoMapIntensity, e(m.aoMap, p.aoMapTransform));
  }
  function o(p, m) {
    p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, m.map && (p.map.value = m.map, e(m.map, p.mapTransform));
  }
  function a(p, m) {
    p.dashSize.value = m.dashSize, p.totalSize.value = m.dashSize + m.gapSize, p.scale.value = m.scale;
  }
  function l(p, m, w, M) {
    p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, p.size.value = m.size * w, p.scale.value = M * 0.5, m.map && (p.map.value = m.map, e(m.map, p.uvTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, e(m.alphaMap, p.alphaMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
  }
  function c(p, m) {
    p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, p.rotation.value = m.rotation, m.map && (p.map.value = m.map, e(m.map, p.mapTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, e(m.alphaMap, p.alphaMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
  }
  function h(p, m) {
    p.specular.value.copy(m.specular), p.shininess.value = Math.max(m.shininess, 1e-4);
  }
  function u(p, m) {
    m.gradientMap && (p.gradientMap.value = m.gradientMap);
  }
  function d(p, m) {
    p.metalness.value = m.metalness, m.metalnessMap && (p.metalnessMap.value = m.metalnessMap, e(m.metalnessMap, p.metalnessMapTransform)), p.roughness.value = m.roughness, m.roughnessMap && (p.roughnessMap.value = m.roughnessMap, e(m.roughnessMap, p.roughnessMapTransform)), m.envMap && (p.envMapIntensity.value = m.envMapIntensity);
  }
  function f(p, m, w) {
    p.ior.value = m.ior, m.sheen > 0 && (p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), p.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (p.sheenColorMap.value = m.sheenColorMap, e(m.sheenColorMap, p.sheenColorMapTransform)), m.sheenRoughnessMap && (p.sheenRoughnessMap.value = m.sheenRoughnessMap, e(m.sheenRoughnessMap, p.sheenRoughnessMapTransform))), m.clearcoat > 0 && (p.clearcoat.value = m.clearcoat, p.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (p.clearcoatMap.value = m.clearcoatMap, e(m.clearcoatMap, p.clearcoatMapTransform)), m.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, e(m.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (p.clearcoatNormalMap.value = m.clearcoatNormalMap, e(m.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === 1 && p.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (p.dispersion.value = m.dispersion), m.iridescence > 0 && (p.iridescence.value = m.iridescence, p.iridescenceIOR.value = m.iridescenceIOR, p.iridescenceThicknessMinimum.value = m.iridescenceThicknessRange[0], p.iridescenceThicknessMaximum.value = m.iridescenceThicknessRange[1], m.iridescenceMap && (p.iridescenceMap.value = m.iridescenceMap, e(m.iridescenceMap, p.iridescenceMapTransform)), m.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = m.iridescenceThicknessMap, e(m.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), m.transmission > 0 && (p.transmission.value = m.transmission, p.transmissionSamplerMap.value = w.texture, p.transmissionSamplerSize.value.set(w.width, w.height), m.transmissionMap && (p.transmissionMap.value = m.transmissionMap, e(m.transmissionMap, p.transmissionMapTransform)), p.thickness.value = m.thickness, m.thicknessMap && (p.thicknessMap.value = m.thicknessMap, e(m.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = m.attenuationDistance, p.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (p.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (p.anisotropyMap.value = m.anisotropyMap, e(m.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = m.specularIntensity, p.specularColor.value.copy(m.specularColor), m.specularColorMap && (p.specularColorMap.value = m.specularColorMap, e(m.specularColorMap, p.specularColorMapTransform)), m.specularIntensityMap && (p.specularIntensityMap.value = m.specularIntensityMap, e(m.specularIntensityMap, p.specularIntensityMapTransform));
  }
  function v(p, m) {
    m.matcap && (p.matcap.value = m.matcap);
  }
  function g(p, m) {
    const w = t.get(m).light;
    p.referencePosition.value.setFromMatrixPosition(w.matrixWorld), p.nearDistance.value = w.shadow.camera.near, p.farDistance.value = w.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function f0(i, t, e, n) {
  let s = {}, r = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(w, M) {
    const x = M.program;
    n.uniformBlockBinding(w, x);
  }
  function c(w, M) {
    let x = s[w.id];
    x === void 0 && (v(w), x = h(w), s[w.id] = x, w.addEventListener("dispose", p));
    const U = M.program;
    n.updateUBOMapping(w, U);
    const C = t.render.frame;
    r[w.id] !== C && (d(w), r[w.id] = C);
  }
  function h(w) {
    const M = u();
    w.__bindingPointIndex = M;
    const x = i.createBuffer(), U = w.__size, C = w.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, x), i.bufferData(i.UNIFORM_BUFFER, U, C), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, M, x), x;
  }
  function u() {
    for (let w = 0; w < a; w++)
      if (o.indexOf(w) === -1)
        return o.push(w), w;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(w) {
    const M = s[w.id], x = w.uniforms, U = w.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, M);
    for (let C = 0, D = x.length; C < D; C++) {
      const L = Array.isArray(x[C]) ? x[C] : [x[C]];
      for (let b = 0, S = L.length; b < S; b++) {
        const F = L[b];
        if (f(F, C, b, U) === !0) {
          const W = F.__offset, H = Array.isArray(F.value) ? F.value : [F.value];
          let Y = 0;
          for (let nt = 0; nt < H.length; nt++) {
            const $ = H[nt], ct = g($);
            typeof $ == "number" || typeof $ == "boolean" ? (F.__data[0] = $, i.bufferSubData(i.UNIFORM_BUFFER, W + Y, F.__data)) : $.isMatrix3 ? (F.__data[0] = $.elements[0], F.__data[1] = $.elements[1], F.__data[2] = $.elements[2], F.__data[3] = 0, F.__data[4] = $.elements[3], F.__data[5] = $.elements[4], F.__data[6] = $.elements[5], F.__data[7] = 0, F.__data[8] = $.elements[6], F.__data[9] = $.elements[7], F.__data[10] = $.elements[8], F.__data[11] = 0) : ($.toArray(F.__data, Y), Y += ct.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, W, F.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function f(w, M, x, U) {
    const C = w.value, D = M + "_" + x;
    if (U[D] === void 0)
      return typeof C == "number" || typeof C == "boolean" ? U[D] = C : U[D] = C.clone(), !0;
    {
      const L = U[D];
      if (typeof C == "number" || typeof C == "boolean") {
        if (L !== C)
          return U[D] = C, !0;
      } else if (L.equals(C) === !1)
        return L.copy(C), !0;
    }
    return !1;
  }
  function v(w) {
    const M = w.uniforms;
    let x = 0;
    const U = 16;
    for (let D = 0, L = M.length; D < L; D++) {
      const b = Array.isArray(M[D]) ? M[D] : [M[D]];
      for (let S = 0, F = b.length; S < F; S++) {
        const W = b[S], H = Array.isArray(W.value) ? W.value : [W.value];
        for (let Y = 0, nt = H.length; Y < nt; Y++) {
          const $ = H[Y], ct = g($), Z = x % U, ft = Z % ct.boundary, xt = Z + ft;
          x += ft, xt !== 0 && U - xt < ct.storage && (x += U - xt), W.__data = new Float32Array(ct.storage / Float32Array.BYTES_PER_ELEMENT), W.__offset = x, x += ct.storage;
        }
      }
    }
    const C = x % U;
    return C > 0 && (x += U - C), w.__size = x, w.__cache = {}, this;
  }
  function g(w) {
    const M = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof w == "number" || typeof w == "boolean" ? (M.boundary = 4, M.storage = 4) : w.isVector2 ? (M.boundary = 8, M.storage = 8) : w.isVector3 || w.isColor ? (M.boundary = 16, M.storage = 12) : w.isVector4 ? (M.boundary = 16, M.storage = 16) : w.isMatrix3 ? (M.boundary = 48, M.storage = 48) : w.isMatrix4 ? (M.boundary = 64, M.storage = 64) : w.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", w), M;
  }
  function p(w) {
    const M = w.target;
    M.removeEventListener("dispose", p);
    const x = o.indexOf(M.__bindingPointIndex);
    o.splice(x, 1), i.deleteBuffer(s[M.id]), delete s[M.id], delete r[M.id];
  }
  function m() {
    for (const w in s)
      i.deleteBuffer(s[w]);
    o = [], s = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: m
  };
}
class p0 {
  constructor(t = {}) {
    const {
      canvas: e = nu(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: d = !1
    } = t;
    this.isWebGLRenderer = !0;
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else
      f = o;
    const v = new Uint32Array(4), g = new Int32Array(4);
    let p = null, m = null;
    const w = [], M = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Pe, this.toneMapping = 0, this.toneMappingExposure = 1;
    const x = this;
    let U = !1, C = 0, D = 0, L = null, b = -1, S = null;
    const F = new de(), W = new de();
    let H = null;
    const Y = new gt(0);
    let nt = 0, $ = e.width, ct = e.height, Z = 1, ft = null, xt = null;
    const Rt = new de(0, 0, $, ct), Jt = new de(0, 0, $, ct);
    let oe = !1;
    const tt = new Ca();
    let ht = !1, It = !1;
    const pt = new me(), Ot = new me(), Yt = new T(), Ht = new de(), ne = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let et = !1;
    function st() {
      return L === null ? Z : 1;
    }
    let P = n;
    function mt(E, B) {
      return e.getContext(E, B);
    }
    try {
      const E = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", it, !1), e.addEventListener("webglcontextrestored", bt, !1), e.addEventListener("webglcontextcreationerror", Tt, !1), P === null) {
        const B = "webgl2";
        if (P = mt(B, E), P === null)
          throw mt(B) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (E) {
      throw console.error("THREE.WebGLRenderer: " + E.message), E;
    }
    let at, vt, lt, Gt, At, A, y, V, K, ot, Q, Ft, _t, Et, te, ut, Pt, Vt, kt, Dt, se, jt, ge, N;
    function Mt() {
      at = new xp(P), at.init(), jt = new s0(P, at), vt = new fp(P, at, t, jt), lt = new e0(P, at), vt.reverseDepthBuffer && d && lt.buffers.depth.setReversed(!0), Gt = new Sp(P), At = new km(), A = new i0(P, at, lt, At, vt, jt, Gt), y = new mp(x), V = new _p(x), K = new Cu(P), ge = new up(P, K), ot = new Mp(P, K, Gt, ge), Q = new Ep(P, ot, K, Gt), kt = new wp(P, vt, A), ut = new pp(At), Ft = new Om(x, y, V, at, vt, ge, ut), _t = new d0(x, At), Et = new Vm(), te = new $m(at), Vt = new hp(x, y, V, lt, Q, f, l), Pt = new Qm(x, Q, vt), N = new f0(P, Gt, vt, lt), Dt = new dp(P, at, Gt), se = new yp(P, at, Gt), Gt.programs = Ft.programs, x.capabilities = vt, x.extensions = at, x.properties = At, x.renderLists = Et, x.shadowMap = Pt, x.state = lt, x.info = Gt;
    }
    Mt();
    const j = new h0(x, P);
    this.xr = j, this.getContext = function() {
      return P;
    }, this.getContextAttributes = function() {
      return P.getContextAttributes();
    }, this.forceContextLoss = function() {
      const E = at.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      const E = at.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return Z;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (Z = E, this.setSize($, ct, !1));
    }, this.getSize = function(E) {
      return E.set($, ct);
    }, this.setSize = function(E, B, X = !0) {
      if (j.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      $ = E, ct = B, e.width = Math.floor(E * Z), e.height = Math.floor(B * Z), X === !0 && (e.style.width = E + "px", e.style.height = B + "px"), this.setViewport(0, 0, E, B);
    }, this.getDrawingBufferSize = function(E) {
      return E.set($ * Z, ct * Z).floor();
    }, this.setDrawingBufferSize = function(E, B, X) {
      $ = E, ct = B, Z = X, e.width = Math.floor(E * X), e.height = Math.floor(B * X), this.setViewport(0, 0, E, B);
    }, this.getCurrentViewport = function(E) {
      return E.copy(F);
    }, this.getViewport = function(E) {
      return E.copy(Rt);
    }, this.setViewport = function(E, B, X, q) {
      E.isVector4 ? Rt.set(E.x, E.y, E.z, E.w) : Rt.set(E, B, X, q), lt.viewport(F.copy(Rt).multiplyScalar(Z).round());
    }, this.getScissor = function(E) {
      return E.copy(Jt);
    }, this.setScissor = function(E, B, X, q) {
      E.isVector4 ? Jt.set(E.x, E.y, E.z, E.w) : Jt.set(E, B, X, q), lt.scissor(W.copy(Jt).multiplyScalar(Z).round());
    }, this.getScissorTest = function() {
      return oe;
    }, this.setScissorTest = function(E) {
      lt.setScissorTest(oe = E);
    }, this.setOpaqueSort = function(E) {
      ft = E;
    }, this.setTransparentSort = function(E) {
      xt = E;
    }, this.getClearColor = function(E) {
      return E.copy(Vt.getClearColor());
    }, this.setClearColor = function() {
      Vt.setClearColor.apply(Vt, arguments);
    }, this.getClearAlpha = function() {
      return Vt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Vt.setClearAlpha.apply(Vt, arguments);
    }, this.clear = function(E = !0, B = !0, X = !0) {
      let q = 0;
      if (E) {
        let O = !1;
        if (L !== null) {
          const dt = L.texture.format;
          O = dt === 1033 || dt === 1031 || dt === 1029;
        }
        if (O) {
          const dt = L.texture.type, yt = dt === 1009 || dt === 1014 || dt === 1012 || dt === 1020 || dt === 1017 || dt === 1018, Nt = Vt.getClearColor(), Ut = Vt.getClearAlpha(), $t = Nt.r, Wt = Nt.g, Lt = Nt.b;
          yt ? (v[0] = $t, v[1] = Wt, v[2] = Lt, v[3] = Ut, P.clearBufferuiv(P.COLOR, 0, v)) : (g[0] = $t, g[1] = Wt, g[2] = Lt, g[3] = Ut, P.clearBufferiv(P.COLOR, 0, g));
        } else
          q |= P.COLOR_BUFFER_BIT;
      }
      B && (q |= P.DEPTH_BUFFER_BIT), X && (q |= P.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), P.clear(q);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", it, !1), e.removeEventListener("webglcontextrestored", bt, !1), e.removeEventListener("webglcontextcreationerror", Tt, !1), Et.dispose(), te.dispose(), At.dispose(), y.dispose(), V.dispose(), Q.dispose(), ge.dispose(), N.dispose(), Ft.dispose(), j.dispose(), j.removeEventListener("sessionstart", an), j.removeEventListener("sessionend", oi), Ke.stop();
    };
    function it(E) {
      E.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), U = !0;
    }
    function bt() {
      console.log("THREE.WebGLRenderer: Context Restored."), U = !1;
      const E = Gt.autoReset, B = Pt.enabled, X = Pt.autoUpdate, q = Pt.needsUpdate, O = Pt.type;
      Mt(), Gt.autoReset = E, Pt.enabled = B, Pt.autoUpdate = X, Pt.needsUpdate = q, Pt.type = O;
    }
    function Tt(E) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function Zt(E) {
      const B = E.target;
      B.removeEventListener("dispose", Zt), we(B);
    }
    function we(E) {
      Be(E), At.remove(E);
    }
    function Be(E) {
      const B = At.get(E).programs;
      B !== void 0 && (B.forEach(function(X) {
        Ft.releaseProgram(X);
      }), E.isShaderMaterial && Ft.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, B, X, q, O, dt) {
      B === null && (B = ne);
      const yt = O.isMesh && O.matrixWorld.determinant() < 0, Nt = nr(E, B, X, q, O);
      lt.setMaterial(q, yt);
      let Ut = X.index, $t = 1;
      if (q.wireframe === !0) {
        if (Ut = ot.getWireframeAttribute(X), Ut === void 0) return;
        $t = 2;
      }
      const Wt = X.drawRange, Lt = X.attributes.position;
      let re = Wt.start * $t, _e = (Wt.start + Wt.count) * $t;
      dt !== null && (re = Math.max(re, dt.start * $t), _e = Math.min(_e, (dt.start + dt.count) * $t)), Ut !== null ? (re = Math.max(re, 0), _e = Math.min(_e, Ut.count)) : Lt != null && (re = Math.max(re, 0), _e = Math.min(_e, Lt.count));
      const xe = _e - re;
      if (xe < 0 || xe === 1 / 0) return;
      ge.setup(O, q, Nt, X, Ut);
      let We, ce = Dt;
      if (Ut !== null && (We = K.get(Ut), ce = se, ce.setIndex(We)), O.isMesh)
        q.wireframe === !0 ? (lt.setLineWidth(q.wireframeLinewidth * st()), ce.setMode(P.LINES)) : ce.setMode(P.TRIANGLES);
      else if (O.isLine) {
        let zt = q.linewidth;
        zt === void 0 && (zt = 1), lt.setLineWidth(zt * st()), O.isLineSegments ? ce.setMode(P.LINES) : O.isLineLoop ? ce.setMode(P.LINE_LOOP) : ce.setMode(P.LINE_STRIP);
      } else O.isPoints ? ce.setMode(P.POINTS) : O.isSprite && ce.setMode(P.TRIANGLES);
      if (O.isBatchedMesh)
        if (O._multiDrawInstances !== null)
          ce.renderMultiDrawInstances(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount, O._multiDrawInstances);
        else if (at.get("WEBGL_multi_draw"))
          ce.renderMultiDraw(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount);
        else {
          const zt = O._multiDrawStarts, pn = O._multiDrawCounts, he = O._multiDrawCount, Ae = Ut ? K.get(Ut).bytesPerElement : 1, qn = At.get(q).currentProgram.getUniforms();
          for (let $e = 0; $e < he; $e++)
            qn.setValue(P, "_gl_DrawID", $e), ce.render(zt[$e] / Ae, pn[$e]);
        }
      else if (O.isInstancedMesh)
        ce.renderInstances(re, xe, O.count);
      else if (X.isInstancedBufferGeometry) {
        const zt = X._maxInstanceCount !== void 0 ? X._maxInstanceCount : 1 / 0, pn = Math.min(X.instanceCount, zt);
        ce.renderInstances(re, xe, pn);
      } else
        ce.render(re, xe);
    };
    function le(E, B, X) {
      E.transparent === !0 && E.side === 2 && E.forceSinglePass === !1 ? (E.side = 1, E.needsUpdate = !0, ai(E, B, X), E.side = 0, E.needsUpdate = !0, ai(E, B, X), E.side = 2) : ai(E, B, X);
    }
    this.compile = function(E, B, X = null) {
      X === null && (X = E), m = te.get(X), m.init(B), M.push(m), X.traverseVisible(function(O) {
        O.isLight && O.layers.test(B.layers) && (m.pushLight(O), O.castShadow && m.pushShadow(O));
      }), E !== X && E.traverseVisible(function(O) {
        O.isLight && O.layers.test(B.layers) && (m.pushLight(O), O.castShadow && m.pushShadow(O));
      }), m.setupLights();
      const q = /* @__PURE__ */ new Set();
      return E.traverse(function(O) {
        if (!(O.isMesh || O.isPoints || O.isLine || O.isSprite))
          return;
        const dt = O.material;
        if (dt)
          if (Array.isArray(dt))
            for (let yt = 0; yt < dt.length; yt++) {
              const Nt = dt[yt];
              le(Nt, X, O), q.add(Nt);
            }
          else
            le(dt, X, O), q.add(dt);
      }), M.pop(), m = null, q;
    }, this.compileAsync = function(E, B, X = null) {
      const q = this.compile(E, B, X);
      return new Promise((O) => {
        function dt() {
          if (q.forEach(function(yt) {
            At.get(yt).currentProgram.isReady() && q.delete(yt);
          }), q.size === 0) {
            O(E);
            return;
          }
          setTimeout(dt, 10);
        }
        at.get("KHR_parallel_shader_compile") !== null ? dt() : setTimeout(dt, 10);
      });
    };
    let nn = null;
    function on(E) {
      nn && nn(E);
    }
    function an() {
      Ke.stop();
    }
    function oi() {
      Ke.start();
    }
    const Ke = new vh();
    Ke.setAnimationLoop(on), typeof self < "u" && Ke.setContext(self), this.setAnimationLoop = function(E) {
      nn = E, j.setAnimationLoop(E), E === null ? Ke.stop() : Ke.start();
    }, j.addEventListener("sessionstart", an), j.addEventListener("sessionend", oi), this.render = function(E, B) {
      if (B !== void 0 && B.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (U === !0) return;
      if (E.matrixWorldAutoUpdate === !0 && E.updateMatrixWorld(), B.parent === null && B.matrixWorldAutoUpdate === !0 && B.updateMatrixWorld(), j.enabled === !0 && j.isPresenting === !0 && (j.cameraAutoUpdate === !0 && j.updateCamera(B), B = j.getCamera()), E.isScene === !0 && E.onBeforeRender(x, E, B, L), m = te.get(E, M.length), m.init(B), M.push(m), Ot.multiplyMatrices(B.projectionMatrix, B.matrixWorldInverse), tt.setFromProjectionMatrix(Ot), It = this.localClippingEnabled, ht = ut.init(this.clippingPlanes, It), p = Et.get(E, w.length), p.init(), w.push(p), j.enabled === !0 && j.isPresenting === !0) {
        const dt = x.xr.getDepthSensingMesh();
        dt !== null && Ci(dt, B, -1 / 0, x.sortObjects);
      }
      Ci(E, B, 0, x.sortObjects), p.finish(), x.sortObjects === !0 && p.sort(ft, xt), et = j.enabled === !1 || j.isPresenting === !1 || j.hasDepthSensing() === !1, et && Vt.addToRenderList(p, E), this.info.render.frame++, ht === !0 && ut.beginShadows();
      const X = m.state.shadowsArray;
      Pt.render(X, E, B), ht === !0 && ut.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const q = p.opaque, O = p.transmissive;
      if (m.setupLights(), B.isArrayCamera) {
        const dt = B.cameras;
        if (O.length > 0)
          for (let yt = 0, Nt = dt.length; yt < Nt; yt++) {
            const Ut = dt[yt];
            vs(q, O, E, Ut);
          }
        et && Vt.render(E);
        for (let yt = 0, Nt = dt.length; yt < Nt; yt++) {
          const Ut = dt[yt];
          tr(p, E, Ut, Ut.viewport);
        }
      } else
        O.length > 0 && vs(q, O, E, B), et && Vt.render(E), tr(p, E, B);
      L !== null && (A.updateMultisampleRenderTarget(L), A.updateRenderTargetMipmap(L)), E.isScene === !0 && E.onAfterRender(x, E, B), ge.resetDefaultState(), b = -1, S = null, M.pop(), M.length > 0 ? (m = M[M.length - 1], ht === !0 && ut.setGlobalState(x.clippingPlanes, m.state.camera)) : m = null, w.pop(), w.length > 0 ? p = w[w.length - 1] : p = null;
    };
    function Ci(E, B, X, q) {
      if (E.visible === !1) return;
      if (E.layers.test(B.layers)) {
        if (E.isGroup)
          X = E.renderOrder;
        else if (E.isLOD)
          E.autoUpdate === !0 && E.update(B);
        else if (E.isLight)
          m.pushLight(E), E.castShadow && m.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || tt.intersectsSprite(E)) {
            q && Ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ot);
            const yt = Q.update(E), Nt = E.material;
            Nt.visible && p.push(E, yt, Nt, X, Ht.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || tt.intersectsObject(E))) {
          const yt = Q.update(E), Nt = E.material;
          if (q && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), Ht.copy(E.boundingSphere.center)) : (yt.boundingSphere === null && yt.computeBoundingSphere(), Ht.copy(yt.boundingSphere.center)), Ht.applyMatrix4(E.matrixWorld).applyMatrix4(Ot)), Array.isArray(Nt)) {
            const Ut = yt.groups;
            for (let $t = 0, Wt = Ut.length; $t < Wt; $t++) {
              const Lt = Ut[$t], re = Nt[Lt.materialIndex];
              re && re.visible && p.push(E, yt, re, X, Ht.z, Lt);
            }
          } else Nt.visible && p.push(E, yt, Nt, X, Ht.z, null);
        }
      }
      const dt = E.children;
      for (let yt = 0, Nt = dt.length; yt < Nt; yt++)
        Ci(dt[yt], B, X, q);
    }
    function tr(E, B, X, q) {
      const O = E.opaque, dt = E.transmissive, yt = E.transparent;
      m.setupLightsView(X), ht === !0 && ut.setGlobalState(x.clippingPlanes, X), q && lt.viewport(F.copy(q)), O.length > 0 && Xn(O, B, X), dt.length > 0 && Xn(dt, B, X), yt.length > 0 && Xn(yt, B, X), lt.buffers.depth.setTest(!0), lt.buffers.depth.setMask(!0), lt.buffers.color.setMask(!0), lt.setPolygonOffset(!1);
    }
    function vs(E, B, X, q) {
      if ((X.isScene === !0 ? X.overrideMaterial : null) !== null)
        return;
      m.state.transmissionRenderTarget[q.id] === void 0 && (m.state.transmissionRenderTarget[q.id] = new _n(1, 1, {
        generateMipmaps: !0,
        type: at.has("EXT_color_buffer_half_float") || at.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: ue.workingColorSpace
      }));
      const dt = m.state.transmissionRenderTarget[q.id], yt = q.viewport || F;
      dt.setSize(yt.z, yt.w);
      const Nt = x.getRenderTarget();
      x.setRenderTarget(dt), x.getClearColor(Y), nt = x.getClearAlpha(), nt < 1 && x.setClearColor(16777215, 0.5), x.clear(), et && Vt.render(X);
      const Ut = x.toneMapping;
      x.toneMapping = 0;
      const $t = q.viewport;
      if (q.viewport !== void 0 && (q.viewport = void 0), m.setupLightsView(q), ht === !0 && ut.setGlobalState(x.clippingPlanes, q), Xn(E, X, q), A.updateMultisampleRenderTarget(dt), A.updateRenderTargetMipmap(dt), at.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Wt = !1;
        for (let Lt = 0, re = B.length; Lt < re; Lt++) {
          const _e = B[Lt], xe = _e.object, We = _e.geometry, ce = _e.material, zt = _e.group;
          if (ce.side === 2 && xe.layers.test(q.layers)) {
            const pn = ce.side;
            ce.side = 1, ce.needsUpdate = !0, _s(xe, X, q, We, ce, zt), ce.side = pn, ce.needsUpdate = !0, Wt = !0;
          }
        }
        Wt === !0 && (A.updateMultisampleRenderTarget(dt), A.updateRenderTargetMipmap(dt));
      }
      x.setRenderTarget(Nt), x.setClearColor(Y, nt), $t !== void 0 && (q.viewport = $t), x.toneMapping = Ut;
    }
    function Xn(E, B, X) {
      const q = B.isScene === !0 ? B.overrideMaterial : null;
      for (let O = 0, dt = E.length; O < dt; O++) {
        const yt = E[O], Nt = yt.object, Ut = yt.geometry, $t = q === null ? yt.material : q, Wt = yt.group;
        Nt.layers.test(X.layers) && _s(Nt, B, X, Ut, $t, Wt);
      }
    }
    function _s(E, B, X, q, O, dt) {
      E.onBeforeRender(x, B, X, q, O, dt), E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix), O.onBeforeRender(x, B, X, q, E, dt), O.transparent === !0 && O.side === 2 && O.forceSinglePass === !1 ? (O.side = 1, O.needsUpdate = !0, x.renderBufferDirect(X, B, q, O, E, dt), O.side = 0, O.needsUpdate = !0, x.renderBufferDirect(X, B, q, O, E, dt), O.side = 2) : x.renderBufferDirect(X, B, q, O, E, dt), E.onAfterRender(x, B, X, q, O, dt);
    }
    function ai(E, B, X) {
      B.isScene !== !0 && (B = ne);
      const q = At.get(E), O = m.state.lights, dt = m.state.shadowsArray, yt = O.state.version, Nt = Ft.getParameters(E, O.state, dt, B, X), Ut = Ft.getProgramCacheKey(Nt);
      let $t = q.programs;
      q.environment = E.isMeshStandardMaterial ? B.environment : null, q.fog = B.fog, q.envMap = (E.isMeshStandardMaterial ? V : y).get(E.envMap || q.environment), q.envMapRotation = q.environment !== null && E.envMap === null ? B.environmentRotation : E.envMapRotation, $t === void 0 && (E.addEventListener("dispose", Zt), $t = /* @__PURE__ */ new Map(), q.programs = $t);
      let Wt = $t.get(Ut);
      if (Wt !== void 0) {
        if (q.currentProgram === Wt && q.lightsStateVersion === yt)
          return li(E, Nt), Wt;
      } else
        Nt.uniforms = Ft.getUniforms(E), E.onBeforeCompile(Nt, x), Wt = Ft.acquireProgram(Nt, Ut), $t.set(Ut, Wt), q.uniforms = Nt.uniforms;
      const Lt = q.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === !0) && (Lt.clippingPlanes = ut.uniform), li(E, Nt), q.needsLights = xs(E), q.lightsStateVersion = yt, q.needsLights && (Lt.ambientLightColor.value = O.state.ambient, Lt.lightProbe.value = O.state.probe, Lt.directionalLights.value = O.state.directional, Lt.directionalLightShadows.value = O.state.directionalShadow, Lt.spotLights.value = O.state.spot, Lt.spotLightShadows.value = O.state.spotShadow, Lt.rectAreaLights.value = O.state.rectArea, Lt.ltc_1.value = O.state.rectAreaLTC1, Lt.ltc_2.value = O.state.rectAreaLTC2, Lt.pointLights.value = O.state.point, Lt.pointLightShadows.value = O.state.pointShadow, Lt.hemisphereLights.value = O.state.hemi, Lt.directionalShadowMap.value = O.state.directionalShadowMap, Lt.directionalShadowMatrix.value = O.state.directionalShadowMatrix, Lt.spotShadowMap.value = O.state.spotShadowMap, Lt.spotLightMatrix.value = O.state.spotLightMatrix, Lt.spotLightMap.value = O.state.spotLightMap, Lt.pointShadowMap.value = O.state.pointShadowMap, Lt.pointShadowMatrix.value = O.state.pointShadowMatrix), q.currentProgram = Wt, q.uniformsList = null, Wt;
    }
    function er(E) {
      if (E.uniformsList === null) {
        const B = E.currentProgram.getUniforms();
        E.uniformsList = to.seqWithValue(B.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function li(E, B) {
      const X = At.get(E);
      X.outputColorSpace = B.outputColorSpace, X.batching = B.batching, X.batchingColor = B.batchingColor, X.instancing = B.instancing, X.instancingColor = B.instancingColor, X.instancingMorph = B.instancingMorph, X.skinning = B.skinning, X.morphTargets = B.morphTargets, X.morphNormals = B.morphNormals, X.morphColors = B.morphColors, X.morphTargetsCount = B.morphTargetsCount, X.numClippingPlanes = B.numClippingPlanes, X.numIntersection = B.numClipIntersection, X.vertexAlphas = B.vertexAlphas, X.vertexTangents = B.vertexTangents, X.toneMapping = B.toneMapping;
    }
    function nr(E, B, X, q, O) {
      B.isScene !== !0 && (B = ne), A.resetTextureUnits();
      const dt = B.fog, yt = q.isMeshStandardMaterial ? B.environment : null, Nt = L === null ? x.outputColorSpace : L.isXRRenderTarget === !0 ? L.texture.colorSpace : fs, Ut = (q.isMeshStandardMaterial ? V : y).get(q.envMap || yt), $t = q.vertexColors === !0 && !!X.attributes.color && X.attributes.color.itemSize === 4, Wt = !!X.attributes.tangent && (!!q.normalMap || q.anisotropy > 0), Lt = !!X.morphAttributes.position, re = !!X.morphAttributes.normal, _e = !!X.morphAttributes.color;
      let xe = 0;
      q.toneMapped && (L === null || L.isXRRenderTarget === !0) && (xe = x.toneMapping);
      const We = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, ce = We !== void 0 ? We.length : 0, zt = At.get(q), pn = m.state.lights;
      if (ht === !0 && (It === !0 || E !== S)) {
        const Xe = E === S && q.id === b;
        ut.setState(q, E, Xe);
      }
      let he = !1;
      q.version === zt.__version ? (zt.needsLights && zt.lightsStateVersion !== pn.state.version || zt.outputColorSpace !== Nt || O.isBatchedMesh && zt.batching === !1 || !O.isBatchedMesh && zt.batching === !0 || O.isBatchedMesh && zt.batchingColor === !0 && O.colorTexture === null || O.isBatchedMesh && zt.batchingColor === !1 && O.colorTexture !== null || O.isInstancedMesh && zt.instancing === !1 || !O.isInstancedMesh && zt.instancing === !0 || O.isSkinnedMesh && zt.skinning === !1 || !O.isSkinnedMesh && zt.skinning === !0 || O.isInstancedMesh && zt.instancingColor === !0 && O.instanceColor === null || O.isInstancedMesh && zt.instancingColor === !1 && O.instanceColor !== null || O.isInstancedMesh && zt.instancingMorph === !0 && O.morphTexture === null || O.isInstancedMesh && zt.instancingMorph === !1 && O.morphTexture !== null || zt.envMap !== Ut || q.fog === !0 && zt.fog !== dt || zt.numClippingPlanes !== void 0 && (zt.numClippingPlanes !== ut.numPlanes || zt.numIntersection !== ut.numIntersection) || zt.vertexAlphas !== $t || zt.vertexTangents !== Wt || zt.morphTargets !== Lt || zt.morphNormals !== re || zt.morphColors !== _e || zt.toneMapping !== xe || zt.morphTargetsCount !== ce) && (he = !0) : (he = !0, zt.__version = q.version);
      let Ae = zt.currentProgram;
      he === !0 && (Ae = ai(q, B, O));
      let qn = !1, $e = !1, ci = !1;
      const ve = Ae.getUniforms(), sn = zt.uniforms;
      if (lt.useProgram(Ae.program) && (qn = !0, $e = !0, ci = !0), q.id !== b && (b = q.id, $e = !0), qn || S !== E) {
        lt.buffers.depth.getReversed() ? (pt.copy(E.projectionMatrix), su(pt), ru(pt), ve.setValue(P, "projectionMatrix", pt)) : ve.setValue(P, "projectionMatrix", E.projectionMatrix), ve.setValue(P, "viewMatrix", E.matrixWorldInverse);
        const ln = ve.map.cameraPosition;
        ln !== void 0 && ln.setValue(P, Yt.setFromMatrixPosition(E.matrixWorld)), vt.logarithmicDepthBuffer && ve.setValue(
          P,
          "logDepthBufFC",
          2 / (Math.log(E.far + 1) / Math.LN2)
        ), (q.isMeshPhongMaterial || q.isMeshToonMaterial || q.isMeshLambertMaterial || q.isMeshBasicMaterial || q.isMeshStandardMaterial || q.isShaderMaterial) && ve.setValue(P, "isOrthographic", E.isOrthographicCamera === !0), S !== E && (S = E, $e = !0, ci = !0);
      }
      if (O.isSkinnedMesh) {
        ve.setOptional(P, O, "bindMatrix"), ve.setOptional(P, O, "bindMatrixInverse");
        const Xe = O.skeleton;
        Xe && (Xe.boneTexture === null && Xe.computeBoneTexture(), ve.setValue(P, "boneTexture", Xe.boneTexture, A));
      }
      O.isBatchedMesh && (ve.setOptional(P, O, "batchingTexture"), ve.setValue(P, "batchingTexture", O._matricesTexture, A), ve.setOptional(P, O, "batchingIdTexture"), ve.setValue(P, "batchingIdTexture", O._indirectTexture, A), ve.setOptional(P, O, "batchingColorTexture"), O._colorsTexture !== null && ve.setValue(P, "batchingColorTexture", O._colorsTexture, A));
      const Ln = X.morphAttributes;
      if ((Ln.position !== void 0 || Ln.normal !== void 0 || Ln.color !== void 0) && kt.update(O, X, Ae), ($e || zt.receiveShadow !== O.receiveShadow) && (zt.receiveShadow = O.receiveShadow, ve.setValue(P, "receiveShadow", O.receiveShadow)), q.isMeshGouraudMaterial && q.envMap !== null && (sn.envMap.value = Ut, sn.flipEnvMap.value = Ut.isCubeTexture && Ut.isRenderTargetTexture === !1 ? -1 : 1), q.isMeshStandardMaterial && q.envMap === null && B.environment !== null && (sn.envMapIntensity.value = B.environmentIntensity), $e && (ve.setValue(P, "toneMappingExposure", x.toneMappingExposure), zt.needsLights && ir(sn, ci), dt && q.fog === !0 && _t.refreshFogUniforms(sn, dt), _t.refreshMaterialUniforms(sn, q, Z, ct, m.state.transmissionRenderTarget[E.id]), to.upload(P, er(zt), sn, A)), q.isShaderMaterial && q.uniformsNeedUpdate === !0 && (to.upload(P, er(zt), sn, A), q.uniformsNeedUpdate = !1), q.isSpriteMaterial && ve.setValue(P, "center", O.center), ve.setValue(P, "modelViewMatrix", O.modelViewMatrix), ve.setValue(P, "normalMatrix", O.normalMatrix), ve.setValue(P, "modelMatrix", O.matrixWorld), q.isShaderMaterial || q.isRawShaderMaterial) {
        const Xe = q.uniformsGroups;
        for (let ln = 0, cn = Xe.length; ln < cn; ln++) {
          const Ms = Xe[ln];
          N.update(Ms, Ae), N.bind(Ms, Ae);
        }
      }
      return Ae;
    }
    function ir(E, B) {
      E.ambientLightColor.needsUpdate = B, E.lightProbe.needsUpdate = B, E.directionalLights.needsUpdate = B, E.directionalLightShadows.needsUpdate = B, E.pointLights.needsUpdate = B, E.pointLightShadows.needsUpdate = B, E.spotLights.needsUpdate = B, E.spotLightShadows.needsUpdate = B, E.rectAreaLights.needsUpdate = B, E.hemisphereLights.needsUpdate = B;
    }
    function xs(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return C;
    }, this.getActiveMipmapLevel = function() {
      return D;
    }, this.getRenderTarget = function() {
      return L;
    }, this.setRenderTargetTextures = function(E, B, X) {
      At.get(E.texture).__webglTexture = B, At.get(E.depthTexture).__webglTexture = X;
      const q = At.get(E);
      q.__hasExternalTextures = !0, q.__autoAllocateDepthBuffer = X === void 0, q.__autoAllocateDepthBuffer || at.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), q.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(E, B) {
      const X = At.get(E);
      X.__webglFramebuffer = B, X.__useDefaultFramebuffer = B === void 0;
    }, this.setRenderTarget = function(E, B = 0, X = 0) {
      L = E, C = B, D = X;
      let q = !0, O = null, dt = !1, yt = !1;
      if (E) {
        const Ut = At.get(E);
        if (Ut.__useDefaultFramebuffer !== void 0)
          lt.bindFramebuffer(P.FRAMEBUFFER, null), q = !1;
        else if (Ut.__webglFramebuffer === void 0)
          A.setupRenderTarget(E);
        else if (Ut.__hasExternalTextures)
          A.rebindTextures(E, At.get(E.texture).__webglTexture, At.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          const Lt = E.depthTexture;
          if (Ut.__boundDepthTexture !== Lt) {
            if (Lt !== null && At.has(Lt) && (E.width !== Lt.image.width || E.height !== Lt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(E);
          }
        }
        const $t = E.texture;
        ($t.isData3DTexture || $t.isDataArrayTexture || $t.isCompressedArrayTexture) && (yt = !0);
        const Wt = At.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(Wt[B]) ? O = Wt[B][X] : O = Wt[B], dt = !0) : E.samples > 0 && A.useMultisampledRTT(E) === !1 ? O = At.get(E).__webglMultisampledFramebuffer : Array.isArray(Wt) ? O = Wt[X] : O = Wt, F.copy(E.viewport), W.copy(E.scissor), H = E.scissorTest;
      } else
        F.copy(Rt).multiplyScalar(Z).floor(), W.copy(Jt).multiplyScalar(Z).floor(), H = oe;
      if (lt.bindFramebuffer(P.FRAMEBUFFER, O) && q && lt.drawBuffers(E, O), lt.viewport(F), lt.scissor(W), lt.setScissorTest(H), dt) {
        const Ut = At.get(E.texture);
        P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_CUBE_MAP_POSITIVE_X + B, Ut.__webglTexture, X);
      } else if (yt) {
        const Ut = At.get(E.texture), $t = B || 0;
        P.framebufferTextureLayer(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, Ut.__webglTexture, X || 0, $t);
      }
      b = -1;
    }, this.readRenderTargetPixels = function(E, B, X, q, O, dt, yt) {
      if (!(E && E.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Nt = At.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && yt !== void 0 && (Nt = Nt[yt]), Nt) {
        lt.bindFramebuffer(P.FRAMEBUFFER, Nt);
        try {
          const Ut = E.texture, $t = Ut.format, Wt = Ut.type;
          if (!vt.textureFormatReadable($t)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!vt.textureTypeReadable(Wt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          B >= 0 && B <= E.width - q && X >= 0 && X <= E.height - O && P.readPixels(B, X, q, O, jt.convert($t), jt.convert(Wt), dt);
        } finally {
          const Ut = L !== null ? At.get(L).__webglFramebuffer : null;
          lt.bindFramebuffer(P.FRAMEBUFFER, Ut);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, B, X, q, O, dt, yt) {
      if (!(E && E.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Nt = At.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && yt !== void 0 && (Nt = Nt[yt]), Nt) {
        const Ut = E.texture, $t = Ut.format, Wt = Ut.type;
        if (!vt.textureFormatReadable($t))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!vt.textureTypeReadable(Wt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (B >= 0 && B <= E.width - q && X >= 0 && X <= E.height - O) {
          lt.bindFramebuffer(P.FRAMEBUFFER, Nt);
          const Lt = P.createBuffer();
          P.bindBuffer(P.PIXEL_PACK_BUFFER, Lt), P.bufferData(P.PIXEL_PACK_BUFFER, dt.byteLength, P.STREAM_READ), P.readPixels(B, X, q, O, jt.convert($t), jt.convert(Wt), 0);
          const re = L !== null ? At.get(L).__webglFramebuffer : null;
          lt.bindFramebuffer(P.FRAMEBUFFER, re);
          const _e = P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return P.flush(), await iu(P, _e, 4), P.bindBuffer(P.PIXEL_PACK_BUFFER, Lt), P.getBufferSubData(P.PIXEL_PACK_BUFFER, 0, dt), P.deleteBuffer(Lt), P.deleteSync(_e), dt;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(E, B = null, X = 0) {
      E.isTexture !== !0 && (Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."), B = arguments[0] || null, E = arguments[1]);
      const q = Math.pow(2, -X), O = Math.floor(E.image.width * q), dt = Math.floor(E.image.height * q), yt = B !== null ? B.x : 0, Nt = B !== null ? B.y : 0;
      A.setTexture2D(E, 0), P.copyTexSubImage2D(P.TEXTURE_2D, X, 0, 0, yt, Nt, O, dt), lt.unbindTexture();
    }, this.copyTextureToTexture = function(E, B, X = null, q = null, O = 0) {
      E.isTexture !== !0 && (Vs("WebGLRenderer: copyTextureToTexture function signature has changed."), q = arguments[0] || null, E = arguments[1], B = arguments[2], O = arguments[3] || 0, X = null);
      let dt, yt, Nt, Ut, $t, Wt, Lt, re, _e;
      const xe = E.isCompressedTexture ? E.mipmaps[O] : E.image;
      X !== null ? (dt = X.max.x - X.min.x, yt = X.max.y - X.min.y, Nt = X.isBox3 ? X.max.z - X.min.z : 1, Ut = X.min.x, $t = X.min.y, Wt = X.isBox3 ? X.min.z : 0) : (dt = xe.width, yt = xe.height, Nt = xe.depth || 1, Ut = 0, $t = 0, Wt = 0), q !== null ? (Lt = q.x, re = q.y, _e = q.z) : (Lt = 0, re = 0, _e = 0);
      const We = jt.convert(B.format), ce = jt.convert(B.type);
      let zt;
      B.isData3DTexture ? (A.setTexture3D(B, 0), zt = P.TEXTURE_3D) : B.isDataArrayTexture || B.isCompressedArrayTexture ? (A.setTexture2DArray(B, 0), zt = P.TEXTURE_2D_ARRAY) : (A.setTexture2D(B, 0), zt = P.TEXTURE_2D), P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL, B.flipY), P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL, B.premultiplyAlpha), P.pixelStorei(P.UNPACK_ALIGNMENT, B.unpackAlignment);
      const pn = P.getParameter(P.UNPACK_ROW_LENGTH), he = P.getParameter(P.UNPACK_IMAGE_HEIGHT), Ae = P.getParameter(P.UNPACK_SKIP_PIXELS), qn = P.getParameter(P.UNPACK_SKIP_ROWS), $e = P.getParameter(P.UNPACK_SKIP_IMAGES);
      P.pixelStorei(P.UNPACK_ROW_LENGTH, xe.width), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, xe.height), P.pixelStorei(P.UNPACK_SKIP_PIXELS, Ut), P.pixelStorei(P.UNPACK_SKIP_ROWS, $t), P.pixelStorei(P.UNPACK_SKIP_IMAGES, Wt);
      const ci = E.isDataArrayTexture || E.isData3DTexture, ve = B.isDataArrayTexture || B.isData3DTexture;
      if (E.isRenderTargetTexture || E.isDepthTexture) {
        const sn = At.get(E), Ln = At.get(B), Xe = At.get(sn.__renderTarget), ln = At.get(Ln.__renderTarget);
        lt.bindFramebuffer(P.READ_FRAMEBUFFER, Xe.__webglFramebuffer), lt.bindFramebuffer(P.DRAW_FRAMEBUFFER, ln.__webglFramebuffer);
        for (let cn = 0; cn < Nt; cn++)
          ci && P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, At.get(E).__webglTexture, O, Wt + cn), E.isDepthTexture ? (ve && P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, At.get(B).__webglTexture, O, _e + cn), P.blitFramebuffer(Ut, $t, dt, yt, Lt, re, dt, yt, P.DEPTH_BUFFER_BIT, P.NEAREST)) : ve ? P.copyTexSubImage3D(zt, O, Lt, re, _e + cn, Ut, $t, dt, yt) : P.copyTexSubImage2D(zt, O, Lt, re, _e + cn, Ut, $t, dt, yt);
        lt.bindFramebuffer(P.READ_FRAMEBUFFER, null), lt.bindFramebuffer(P.DRAW_FRAMEBUFFER, null);
      } else
        ve ? E.isDataTexture || E.isData3DTexture ? P.texSubImage3D(zt, O, Lt, re, _e, dt, yt, Nt, We, ce, xe.data) : B.isCompressedArrayTexture ? P.compressedTexSubImage3D(zt, O, Lt, re, _e, dt, yt, Nt, We, xe.data) : P.texSubImage3D(zt, O, Lt, re, _e, dt, yt, Nt, We, ce, xe) : E.isDataTexture ? P.texSubImage2D(P.TEXTURE_2D, O, Lt, re, dt, yt, We, ce, xe.data) : E.isCompressedTexture ? P.compressedTexSubImage2D(P.TEXTURE_2D, O, Lt, re, xe.width, xe.height, We, xe.data) : P.texSubImage2D(P.TEXTURE_2D, O, Lt, re, dt, yt, We, ce, xe);
      P.pixelStorei(P.UNPACK_ROW_LENGTH, pn), P.pixelStorei(P.UNPACK_IMAGE_HEIGHT, he), P.pixelStorei(P.UNPACK_SKIP_PIXELS, Ae), P.pixelStorei(P.UNPACK_SKIP_ROWS, qn), P.pixelStorei(P.UNPACK_SKIP_IMAGES, $e), O === 0 && B.generateMipmaps && P.generateMipmap(zt), lt.unbindTexture();
    }, this.copyTextureToTexture3D = function(E, B, X = null, q = null, O = 0) {
      return E.isTexture !== !0 && (Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."), X = arguments[0] || null, q = arguments[1] || null, E = arguments[2], B = arguments[3], O = arguments[4] || 0), Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(E, B, X, q, O);
    }, this.initRenderTarget = function(E) {
      At.get(E).__webglFramebuffer === void 0 && A.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? A.setTextureCube(E, 0) : E.isData3DTexture ? A.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? A.setTexture2DArray(E, 0) : A.setTexture2D(E, 0), lt.unbindTexture();
    }, this.resetState = function() {
      C = 0, D = 0, L = null, lt.reset(), ge.reset();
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
    e.drawingBufferColorspace = ue._getDrawingBufferColorSpace(t), e.unpackColorSpace = ue._getUnpackColorSpace();
  }
}
class Da {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new gt(t), this.density = e;
  }
  clone() {
    return new Da(this.color, this.density);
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
class wh extends Le {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Pn(), this.environmentIntensity = 1, this.environmentRotation = new Pn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class m0 {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = Hn();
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
    for (let s = 0, r = this.stride; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Hn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Hn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const Qe = /* @__PURE__ */ new T();
class io {
  constructor(t, e, n, s = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = s;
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
      Qe.fromBufferAttribute(this, e), Qe.applyMatrix4(t), this.setXYZ(e, Qe.x, Qe.y, Qe.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Qe.fromBufferAttribute(this, e), Qe.applyNormalMatrix(t), this.setXYZ(e, Qe.x, Qe.y, Qe.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Qe.fromBufferAttribute(this, e), Qe.transformDirection(t), this.setXYZ(e, Qe.x, Qe.y, Qe.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = Rn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Se(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = Se(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Rn(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Se(e, this.array), n = Se(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Se(e, this.array), n = Se(n, this.array), s = Se(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = Se(e, this.array), n = Se(n, this.array), s = Se(s, this.array), r = Se(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
      }
      return new Re(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new io(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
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
class ii extends ri {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new gt(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Ki;
const Is = /* @__PURE__ */ new T(), Qi = /* @__PURE__ */ new T(), ts = /* @__PURE__ */ new T(), es = /* @__PURE__ */ new rt(), Us = /* @__PURE__ */ new rt(), Eh = /* @__PURE__ */ new me(), Gr = /* @__PURE__ */ new T(), Ns = /* @__PURE__ */ new T(), Vr = /* @__PURE__ */ new T(), Fc = /* @__PURE__ */ new rt(), ua = /* @__PURE__ */ new rt(), Ic = /* @__PURE__ */ new rt();
class xi extends Le {
  constructor(t = new ii()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Ki === void 0) {
      Ki = new be();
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
      ]), n = new m0(e, 5);
      Ki.setIndex([0, 1, 2, 0, 2, 3]), Ki.setAttribute("position", new io(n, 3, 0, !1)), Ki.setAttribute("uv", new io(n, 2, 3, !1));
    }
    this.geometry = Ki, this.material = t, this.center = new rt(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Qi.setFromMatrixScale(this.matrixWorld), Eh.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), ts.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Qi.multiplyScalar(-ts.z);
    const n = this.material.rotation;
    let s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    const o = this.center;
    Hr(Gr.set(-0.5, -0.5, 0), ts, o, Qi, s, r), Hr(Ns.set(0.5, -0.5, 0), ts, o, Qi, s, r), Hr(Vr.set(0.5, 0.5, 0), ts, o, Qi, s, r), Fc.set(0, 0), ua.set(1, 0), Ic.set(1, 1);
    let a = t.ray.intersectTriangle(Gr, Ns, Vr, !1, Is);
    if (a === null && (Hr(Ns.set(-0.5, 0.5, 0), ts, o, Qi, s, r), ua.set(0, 1), a = t.ray.intersectTriangle(Gr, Vr, Ns, !1, Is), a === null))
      return;
    const l = t.ray.origin.distanceTo(Is);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: Is.clone(),
      uv: vn.getInterpolation(Is, Gr, Ns, Vr, Fc, ua, Ic, new rt()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Hr(i, t, e, n, s, r) {
  es.subVectors(i, e).addScalar(0.5).multiply(n), s !== void 0 ? (Us.x = r * es.x - s * es.y, Us.y = s * es.x + r * es.y) : Us.copy(es), i.copy(t), i.x += Us.x, i.y += Us.y, i.applyMatrix4(Eh);
}
class g0 extends Ye {
  constructor(t = null, e = 1, n = 1, s, r, o, a, l, c = 1003, h = 1003, u, d) {
    super(null, o, a, l, c, h, s, r, u, d), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Sa extends Re {
  constructor(t, e, n, s = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}
const ns = /* @__PURE__ */ new me(), Uc = /* @__PURE__ */ new me(), Wr = [], Nc = /* @__PURE__ */ new Ti(), v0 = /* @__PURE__ */ new me(), Bs = /* @__PURE__ */ new z(), zs = /* @__PURE__ */ new Ai();
class wa extends z {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Sa(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++)
      this.setMatrixAt(s, v0);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Ti()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, ns), Nc.copy(t.boundingBox).applyMatrix4(ns), this.boundingBox.union(Nc);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ai()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, ns), zs.copy(t.boundingSphere).applyMatrix4(ns), this.boundingSphere.union(zs);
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
    const n = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, o = t * r + 1;
    for (let a = 0; a < n.length; a++)
      n[a] = s[o + a];
  }
  raycast(t, e) {
    const n = this.matrixWorld, s = this.count;
    if (Bs.geometry = this.geometry, Bs.material = this.material, Bs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), zs.copy(this.boundingSphere), zs.applyMatrix4(n), t.ray.intersectsSphere(zs) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, ns), Uc.multiplyMatrices(n, ns), Bs.matrixWorld = Uc, Bs.raycast(t, Wr);
        for (let o = 0, a = Wr.length; o < a; o++) {
          const l = Wr[o];
          l.instanceId = r, l.object = this, e.push(l);
        }
        Wr.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Sa(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new g0(new Float32Array(s * this.count), s, this.count, 1028, 1015));
    const r = this.morphTexture.source.data.data;
    let o = 0;
    for (let c = 0; c < n.length; c++)
      o += n[c];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = s * t;
    r[l] = a, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class bh extends ri {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new gt(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const so = /* @__PURE__ */ new T(), ro = /* @__PURE__ */ new T(), Bc = /* @__PURE__ */ new me(), Os = /* @__PURE__ */ new Aa(), Xr = /* @__PURE__ */ new Ai(), da = /* @__PURE__ */ new T(), zc = /* @__PURE__ */ new T();
class _0 extends Le {
  constructor(t = new be(), e = new bh()) {
    super(), this.isLine = !0, this.type = "Line", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [0];
      for (let s = 1, r = e.count; s < r; s++)
        so.fromBufferAttribute(e, s - 1), ro.fromBufferAttribute(e, s), n[s] = n[s - 1], n[s] += so.distanceTo(ro);
      t.setAttribute("lineDistance", new ae(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Xr.copy(n.boundingSphere), Xr.applyMatrix4(s), Xr.radius += r, t.ray.intersectsSphere(Xr) === !1) return;
    Bc.copy(s).invert(), Os.copy(t.ray).applyMatrix4(Bc);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
    if (h !== null) {
      const f = Math.max(0, o.start), v = Math.min(h.count, o.start + o.count);
      for (let g = f, p = v - 1; g < p; g += c) {
        const m = h.getX(g), w = h.getX(g + 1), M = qr(this, t, Os, l, m, w);
        M && e.push(M);
      }
      if (this.isLineLoop) {
        const g = h.getX(v - 1), p = h.getX(f), m = qr(this, t, Os, l, g, p);
        m && e.push(m);
      }
    } else {
      const f = Math.max(0, o.start), v = Math.min(d.count, o.start + o.count);
      for (let g = f, p = v - 1; g < p; g += c) {
        const m = qr(this, t, Os, l, g, g + 1);
        m && e.push(m);
      }
      if (this.isLineLoop) {
        const g = qr(this, t, Os, l, v - 1, f);
        g && e.push(g);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
}
function qr(i, t, e, n, s, r) {
  const o = i.geometry.attributes.position;
  if (so.fromBufferAttribute(o, s), ro.fromBufferAttribute(o, r), e.distanceSqToSegment(so, ro, da, zc) > n) return;
  da.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(da);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: zc.clone().applyMatrix4(i.matrixWorld),
      index: s,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i
    };
}
const Oc = /* @__PURE__ */ new T(), kc = /* @__PURE__ */ new T();
class x0 extends _0 {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let s = 0, r = e.count; s < r; s += 2)
        Oc.fromBufferAttribute(e, s), kc.fromBufferAttribute(e, s + 1), n[s] = s === 0 ? 0 : n[s - 1], n[s + 1] = n[s] + Oc.distanceTo(kc);
      t.setAttribute("lineDistance", new ae(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class rs extends ri {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new gt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const Gc = /* @__PURE__ */ new me(), Ea = /* @__PURE__ */ new Aa(), Yr = /* @__PURE__ */ new Ai(), $r = /* @__PURE__ */ new T();
class is extends Le {
  constructor(t = new be(), e = new rs()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Yr.copy(n.boundingSphere), Yr.applyMatrix4(s), Yr.radius += r, t.ray.intersectsSphere(Yr) === !1) return;
    Gc.copy(s).invert(), Ea.copy(t.ray).applyMatrix4(Gc);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = n.index, u = n.attributes.position;
    if (c !== null) {
      const d = Math.max(0, o.start), f = Math.min(c.count, o.start + o.count);
      for (let v = d, g = f; v < g; v++) {
        const p = c.getX(v);
        $r.fromBufferAttribute(u, p), Vc($r, p, l, s, t, e, this);
      }
    } else {
      const d = Math.max(0, o.start), f = Math.min(u.count, o.start + o.count);
      for (let v = d, g = f; v < g; v++)
        $r.fromBufferAttribute(u, v), Vc($r, v, l, s, t, e, this);
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
}
function Vc(i, t, e, n, s, r, o) {
  const a = Ea.distanceSqToPoint(i);
  if (a < e) {
    const l = new T();
    Ea.closestPointToPoint(i, l), l.applyMatrix4(n);
    const c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
    r.push({
      distance: c,
      distanceToRay: Math.sqrt(a),
      point: l,
      index: t,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: o
    });
  }
}
class He extends Ye {
  constructor(t, e, n, s, r, o, a, l, c) {
    super(t, e, n, s, r, o, a, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Dn {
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
    let n, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let o = 1; o <= t; o++)
      n = this.getPoint(o / t), r += n.distanceTo(s), e.push(r), s = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let s = 0;
    const r = n.length;
    let o;
    e ? o = e : o = t * n[r - 1];
    let a = 0, l = r - 1, c;
    for (; a <= l; )
      if (s = Math.floor(a + (l - a) / 2), c = n[s] - o, c < 0)
        a = s + 1;
      else if (c > 0)
        l = s - 1;
      else {
        l = s;
        break;
      }
    if (s = l, n[s] === o)
      return s / (r - 1);
    const h = n[s], d = n[s + 1] - h, f = (o - h) / d;
    return (s + f) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const o = this.getPoint(s), a = this.getPoint(r), l = e || (o.isVector2 ? new rt() : new T());
    return l.copy(a).sub(o).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new T(), s = [], r = [], o = [], a = new T(), l = new me();
    for (let f = 0; f <= t; f++) {
      const v = f / t;
      s[f] = this.getTangentAt(v, new T());
    }
    r[0] = new T(), o[0] = new T();
    let c = Number.MAX_VALUE;
    const h = Math.abs(s[0].x), u = Math.abs(s[0].y), d = Math.abs(s[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), a.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0], a), o[0].crossVectors(s[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), o[f] = o[f - 1].clone(), a.crossVectors(s[f - 1], s[f]), a.length() > Number.EPSILON) {
        a.normalize();
        const v = Math.acos(Ve(s[f - 1].dot(s[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(a, v));
      }
      o[f].crossVectors(s[f], r[f]);
    }
    if (e === !0) {
      let f = Math.acos(Ve(r[0].dot(r[t]), -1, 1));
      f /= t, s[0].dot(a.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let v = 1; v <= t; v++)
        r[v].applyMatrix4(l.makeRotationAxis(s[v], f * v)), o[v].crossVectors(s[v], r[v]);
    }
    return {
      tangents: s,
      normals: r,
      binormals: o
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
class La extends Dn {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, o = Math.PI * 2, a = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  getPoint(t, e = new rt()) {
    const n = e, s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (o ? r = 0 : r = s), this.aClockwise === !0 && !o && (r === s ? r = -s : r = r - s);
    const a = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY;
      l = d * h - f * u + this.aX, c = d * u + f * h + this.aY;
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
class M0 extends La {
  constructor(t, e, n, s, r, o) {
    super(t, e, n, n, s, r, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Fa() {
  let i = 0, t = 0, e = 0, n = 0;
  function s(r, o, a, l) {
    i = r, t = a, e = -3 * r + 3 * o - 2 * a - l, n = 2 * r - 2 * o + a + l;
  }
  return {
    initCatmullRom: function(r, o, a, l, c) {
      s(o, a, c * (a - r), c * (l - o));
    },
    initNonuniformCatmullRom: function(r, o, a, l, c, h, u) {
      let d = (o - r) / c - (a - r) / (c + h) + (a - o) / h, f = (a - o) / h - (l - o) / (h + u) + (l - a) / u;
      d *= h, f *= h, s(o, a, d, f);
    },
    calc: function(r) {
      const o = r * r, a = o * r;
      return i + t * r + e * o + n * a;
    }
  };
}
const Zr = /* @__PURE__ */ new T(), fa = /* @__PURE__ */ new Fa(), pa = /* @__PURE__ */ new Fa(), ma = /* @__PURE__ */ new Fa();
class wn extends Dn {
  constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new T()) {
    const n = e, s = this.points, r = s.length, o = (r - (this.closed ? 0 : 1)) * t;
    let a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : l === 0 && a === r - 1 && (a = r - 2, l = 1);
    let c, h;
    this.closed || a > 0 ? c = s[(a - 1) % r] : (Zr.subVectors(s[0], s[1]).add(s[0]), c = Zr);
    const u = s[a % r], d = s[(a + 1) % r];
    if (this.closed || a + 2 < r ? h = s[(a + 2) % r] : (Zr.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Zr), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let v = Math.pow(c.distanceToSquared(u), f), g = Math.pow(u.distanceToSquared(d), f), p = Math.pow(d.distanceToSquared(h), f);
      g < 1e-4 && (g = 1), v < 1e-4 && (v = g), p < 1e-4 && (p = g), fa.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, v, g, p), pa.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, v, g, p), ma.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, v, g, p);
    } else this.curveType === "catmullrom" && (fa.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), pa.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), ma.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(
      fa.calc(l),
      pa.calc(l),
      ma.calc(l)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new T().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function Hc(i, t, e, n, s) {
  const r = (n - t) * 0.5, o = (s - e) * 0.5, a = i * i, l = i * a;
  return (2 * e - 2 * n + r + o) * l + (-3 * e + 3 * n - 2 * r - o) * a + r * i + e;
}
function y0(i, t) {
  const e = 1 - i;
  return e * e * t;
}
function S0(i, t) {
  return 2 * (1 - i) * i * t;
}
function w0(i, t) {
  return i * i * t;
}
function Ws(i, t, e, n) {
  return y0(i, t) + S0(i, e) + w0(i, n);
}
function E0(i, t) {
  const e = 1 - i;
  return e * e * e * t;
}
function b0(i, t) {
  const e = 1 - i;
  return 3 * e * e * i * t;
}
function T0(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function A0(i, t) {
  return i * i * i * t;
}
function Xs(i, t, e, n, s) {
  return E0(i, t) + b0(i, e) + T0(i, n) + A0(i, s);
}
class Th extends Dn {
  constructor(t = new rt(), e = new rt(), n = new rt(), s = new rt()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new rt()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Xs(t, s.x, r.x, o.x, a.x),
      Xs(t, s.y, r.y, o.y, a.y)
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
class C0 extends Dn {
  constructor(t = new T(), e = new T(), n = new T(), s = new T()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new T()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Xs(t, s.x, r.x, o.x, a.x),
      Xs(t, s.y, r.y, o.y, a.y),
      Xs(t, s.z, r.z, o.z, a.z)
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
class Ah extends Dn {
  constructor(t = new rt(), e = new rt()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new rt()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new rt()) {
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
class Ch extends Dn {
  constructor(t = new T(), e = new T()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new T()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new T()) {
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
class Rh extends Dn {
  constructor(t = new rt(), e = new rt(), n = new rt()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new rt()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(
      Ws(t, s.x, r.x, o.x),
      Ws(t, s.y, r.y, o.y)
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
class Ph extends Dn {
  constructor(t = new T(), e = new T(), n = new T()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new T()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(
      Ws(t, s.x, r.x, o.x),
      Ws(t, s.y, r.y, o.y),
      Ws(t, s.z, r.z, o.z)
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
class Dh extends Dn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new rt()) {
    const n = e, s = this.points, r = (s.length - 1) * t, o = Math.floor(r), a = r - o, l = s[o === 0 ? o : o - 1], c = s[o], h = s[o > s.length - 2 ? s.length - 1 : o + 1], u = s[o > s.length - 3 ? s.length - 1 : o + 2];
    return n.set(
      Hc(a, l.x, c.x, h.x, u.x),
      Hc(a, l.y, c.y, h.y, u.y)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new rt().fromArray(s));
    }
    return this;
  }
}
var oo = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: M0,
  CatmullRomCurve3: wn,
  CubicBezierCurve: Th,
  CubicBezierCurve3: C0,
  EllipseCurve: La,
  LineCurve: Ah,
  LineCurve3: Ch,
  QuadraticBezierCurve: Rh,
  QuadraticBezierCurve3: Ph,
  SplineCurve: Dh
});
class R0 extends Dn {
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
      this.curves.push(new oo[n](e, t));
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
    const n = t * this.getLength(), s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        const o = s[r] - n, a = this.curves[r], l = a.getLength(), c = l === 0 ? 0 : 1 - o / l;
        return a.getPointAt(c, e);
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
    for (let n = 0, s = this.curves.length; n < s; n++)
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
    for (let s = 0, r = this.curves; s < r.length; s++) {
      const o = r[s], a = o.isEllipseCurve ? t * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? t * o.points.length : t, l = o.getPoints(a);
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
      const s = t.curves[e];
      this.curves.push(s.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(new oo[s.type]().fromJSON(s));
    }
    return this;
  }
}
class ao extends R0 {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new rt(), t && this.setFromPoints(t);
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
    const n = new Ah(this.currentPoint.clone(), new rt(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    const r = new Rh(
      this.currentPoint.clone(),
      new rt(t, e),
      new rt(n, s)
    );
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, o) {
    const a = new Th(
      this.currentPoint.clone(),
      new rt(t, e),
      new rt(n, s),
      new rt(r, o)
    );
    return this.curves.push(a), this.currentPoint.set(r, o), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new Dh(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, o) {
    const a = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(
      t + a,
      e + l,
      n,
      s,
      r,
      o
    ), this;
  }
  absarc(t, e, n, s, r, o) {
    return this.absellipse(t, e, n, n, s, r, o), this;
  }
  ellipse(t, e, n, s, r, o, a, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, n, s, r, o, a, l), this;
  }
  absellipse(t, e, n, s, r, o, a, l) {
    const c = new La(t, e, n, s, r, o, a, l);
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
class Ia extends be {
  constructor(t = [new rt(0, -0.5), new rt(0.5, 0), new rt(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: s
    }, e = Math.floor(e), s = Ve(s, 0, Math.PI * 2);
    const r = [], o = [], a = [], l = [], c = [], h = 1 / e, u = new T(), d = new rt(), f = new T(), v = new T(), g = new T();
    let p = 0, m = 0;
    for (let w = 0; w <= t.length - 1; w++)
      switch (w) {
        case 0:
          p = t[w + 1].x - t[w].x, m = t[w + 1].y - t[w].y, f.x = m * 1, f.y = -p, f.z = m * 0, g.copy(f), f.normalize(), l.push(f.x, f.y, f.z);
          break;
        case t.length - 1:
          l.push(g.x, g.y, g.z);
          break;
        default:
          p = t[w + 1].x - t[w].x, m = t[w + 1].y - t[w].y, f.x = m * 1, f.y = -p, f.z = m * 0, v.copy(f), f.x += g.x, f.y += g.y, f.z += g.z, f.normalize(), l.push(f.x, f.y, f.z), g.copy(v);
      }
    for (let w = 0; w <= e; w++) {
      const M = n + w * h * s, x = Math.sin(M), U = Math.cos(M);
      for (let C = 0; C <= t.length - 1; C++) {
        u.x = t[C].x * x, u.y = t[C].y, u.z = t[C].x * U, o.push(u.x, u.y, u.z), d.x = w / e, d.y = C / (t.length - 1), a.push(d.x, d.y);
        const D = l[3 * C + 0] * x, L = l[3 * C + 1], b = l[3 * C + 0] * U;
        c.push(D, L, b);
      }
    }
    for (let w = 0; w < e; w++)
      for (let M = 0; M < t.length - 1; M++) {
        const x = M + w * t.length, U = x, C = x + t.length, D = x + t.length + 1, L = x + 1;
        r.push(U, C, L), r.push(D, L, C);
      }
    this.setIndex(r), this.setAttribute("position", new ae(o, 3)), this.setAttribute("uv", new ae(a, 2)), this.setAttribute("normal", new ae(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ia(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class as extends Ia {
  constructor(t = 1, e = 1, n = 4, s = 8) {
    const r = new ao();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), s), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: s
    };
  }
  static fromJSON(t) {
    return new as(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class gn extends be {
  constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: s
    }, e = Math.max(3, e);
    const r = [], o = [], a = [], l = [], c = new T(), h = new rt();
    o.push(0, 0, 0), a.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, d = 3; u <= e; u++, d += 3) {
      const f = n + u / e * s;
      c.x = t * Math.cos(f), c.y = t * Math.sin(f), o.push(c.x, c.y, c.z), a.push(0, 0, 1), h.x = (o[d] / t + 1) / 2, h.y = (o[d + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new ae(o, 3)), this.setAttribute("normal", new ae(a, 3)), this.setAttribute("uv", new ae(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new gn(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class pe extends be {
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, o = !1, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: s,
      heightSegments: r,
      openEnded: o,
      thetaStart: a,
      thetaLength: l
    };
    const c = this;
    s = Math.floor(s), r = Math.floor(r);
    const h = [], u = [], d = [], f = [];
    let v = 0;
    const g = [], p = n / 2;
    let m = 0;
    w(), o === !1 && (t > 0 && M(!0), e > 0 && M(!1)), this.setIndex(h), this.setAttribute("position", new ae(u, 3)), this.setAttribute("normal", new ae(d, 3)), this.setAttribute("uv", new ae(f, 2));
    function w() {
      const x = new T(), U = new T();
      let C = 0;
      const D = (e - t) / n;
      for (let L = 0; L <= r; L++) {
        const b = [], S = L / r, F = S * (e - t) + t;
        for (let W = 0; W <= s; W++) {
          const H = W / s, Y = H * l + a, nt = Math.sin(Y), $ = Math.cos(Y);
          U.x = F * nt, U.y = -S * n + p, U.z = F * $, u.push(U.x, U.y, U.z), x.set(nt, D, $).normalize(), d.push(x.x, x.y, x.z), f.push(H, 1 - S), b.push(v++);
        }
        g.push(b);
      }
      for (let L = 0; L < s; L++)
        for (let b = 0; b < r; b++) {
          const S = g[b][L], F = g[b + 1][L], W = g[b + 1][L + 1], H = g[b][L + 1];
          (t > 0 || b !== 0) && (h.push(S, F, H), C += 3), (e > 0 || b !== r - 1) && (h.push(F, W, H), C += 3);
        }
      c.addGroup(m, C, 0), m += C;
    }
    function M(x) {
      const U = v, C = new rt(), D = new T();
      let L = 0;
      const b = x === !0 ? t : e, S = x === !0 ? 1 : -1;
      for (let W = 1; W <= s; W++)
        u.push(0, p * S, 0), d.push(0, S, 0), f.push(0.5, 0.5), v++;
      const F = v;
      for (let W = 0; W <= s; W++) {
        const Y = W / s * l + a, nt = Math.cos(Y), $ = Math.sin(Y);
        D.x = b * $, D.y = p * S, D.z = b * nt, u.push(D.x, D.y, D.z), d.push(0, S, 0), C.x = nt * 0.5 + 0.5, C.y = $ * 0.5 * S + 0.5, f.push(C.x, C.y), v++;
      }
      for (let W = 0; W < s; W++) {
        const H = U + W, Y = F + W;
        x === !0 ? h.push(Y, Y + 1, H) : h.push(Y + 1, Y, H), L += 3;
      }
      c.addGroup(m, L, x === !0 ? 1 : 2), m += L;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new pe(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Vn extends pe {
  constructor(t = 1, e = 1, n = 32, s = 1, r = !1, o = 0, a = Math.PI * 2) {
    super(0, t, e, n, s, r, o, a), this.type = "ConeGeometry", this.parameters = {
      radius: t,
      height: e,
      radialSegments: n,
      heightSegments: s,
      openEnded: r,
      thetaStart: o,
      thetaLength: a
    };
  }
  static fromJSON(t) {
    return new Vn(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class ho extends be {
  constructor(t = [], e = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: s
    };
    const r = [], o = [];
    a(s), c(n), h(), this.setAttribute("position", new ae(r, 3)), this.setAttribute("normal", new ae(r.slice(), 3)), this.setAttribute("uv", new ae(o, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function a(w) {
      const M = new T(), x = new T(), U = new T();
      for (let C = 0; C < e.length; C += 3)
        f(e[C + 0], M), f(e[C + 1], x), f(e[C + 2], U), l(M, x, U, w);
    }
    function l(w, M, x, U) {
      const C = U + 1, D = [];
      for (let L = 0; L <= C; L++) {
        D[L] = [];
        const b = w.clone().lerp(x, L / C), S = M.clone().lerp(x, L / C), F = C - L;
        for (let W = 0; W <= F; W++)
          W === 0 && L === C ? D[L][W] = b : D[L][W] = b.clone().lerp(S, W / F);
      }
      for (let L = 0; L < C; L++)
        for (let b = 0; b < 2 * (C - L) - 1; b++) {
          const S = Math.floor(b / 2);
          b % 2 === 0 ? (d(D[L][S + 1]), d(D[L + 1][S]), d(D[L][S])) : (d(D[L][S + 1]), d(D[L + 1][S + 1]), d(D[L + 1][S]));
        }
    }
    function c(w) {
      const M = new T();
      for (let x = 0; x < r.length; x += 3)
        M.x = r[x + 0], M.y = r[x + 1], M.z = r[x + 2], M.normalize().multiplyScalar(w), r[x + 0] = M.x, r[x + 1] = M.y, r[x + 2] = M.z;
    }
    function h() {
      const w = new T();
      for (let M = 0; M < r.length; M += 3) {
        w.x = r[M + 0], w.y = r[M + 1], w.z = r[M + 2];
        const x = p(w) / 2 / Math.PI + 0.5, U = m(w) / Math.PI + 0.5;
        o.push(x, 1 - U);
      }
      v(), u();
    }
    function u() {
      for (let w = 0; w < o.length; w += 6) {
        const M = o[w + 0], x = o[w + 2], U = o[w + 4], C = Math.max(M, x, U), D = Math.min(M, x, U);
        C > 0.9 && D < 0.1 && (M < 0.2 && (o[w + 0] += 1), x < 0.2 && (o[w + 2] += 1), U < 0.2 && (o[w + 4] += 1));
      }
    }
    function d(w) {
      r.push(w.x, w.y, w.z);
    }
    function f(w, M) {
      const x = w * 3;
      M.x = t[x + 0], M.y = t[x + 1], M.z = t[x + 2];
    }
    function v() {
      const w = new T(), M = new T(), x = new T(), U = new T(), C = new rt(), D = new rt(), L = new rt();
      for (let b = 0, S = 0; b < r.length; b += 9, S += 6) {
        w.set(r[b + 0], r[b + 1], r[b + 2]), M.set(r[b + 3], r[b + 4], r[b + 5]), x.set(r[b + 6], r[b + 7], r[b + 8]), C.set(o[S + 0], o[S + 1]), D.set(o[S + 2], o[S + 3]), L.set(o[S + 4], o[S + 5]), U.copy(w).add(M).add(x).divideScalar(3);
        const F = p(U);
        g(C, S + 0, w, F), g(D, S + 2, M, F), g(L, S + 4, x, F);
      }
    }
    function g(w, M, x, U) {
      U < 0 && w.x === 1 && (o[M] = w.x - 1), x.x === 0 && x.z === 0 && (o[M] = U / 2 / Math.PI + 0.5);
    }
    function p(w) {
      return Math.atan2(w.z, -w.x);
    }
    function m(w) {
      return Math.atan2(-w.y, Math.sqrt(w.x * w.x + w.z * w.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ho(t.vertices, t.indices, t.radius, t.details);
  }
}
class Ua extends ho {
  constructor(t = 1, e = 0) {
    const n = (1 + Math.sqrt(5)) / 2, s = 1 / n, r = [
      // (±1, ±1, ±1)
      -1,
      -1,
      -1,
      -1,
      -1,
      1,
      -1,
      1,
      -1,
      -1,
      1,
      1,
      1,
      -1,
      -1,
      1,
      -1,
      1,
      1,
      1,
      -1,
      1,
      1,
      1,
      // (0, ±1/φ, ±φ)
      0,
      -s,
      -n,
      0,
      -s,
      n,
      0,
      s,
      -n,
      0,
      s,
      n,
      // (±1/φ, ±φ, 0)
      -s,
      -n,
      0,
      -s,
      n,
      0,
      s,
      -n,
      0,
      s,
      n,
      0,
      // (±φ, 0, ±1/φ)
      -n,
      0,
      -s,
      n,
      0,
      -s,
      -n,
      0,
      s,
      n,
      0,
      s
    ], o = [
      3,
      11,
      7,
      3,
      7,
      15,
      3,
      15,
      13,
      7,
      19,
      17,
      7,
      17,
      6,
      7,
      6,
      15,
      17,
      4,
      8,
      17,
      8,
      10,
      17,
      10,
      6,
      8,
      0,
      16,
      8,
      16,
      2,
      8,
      2,
      10,
      0,
      12,
      1,
      0,
      1,
      18,
      0,
      18,
      16,
      6,
      10,
      2,
      6,
      2,
      13,
      6,
      13,
      15,
      2,
      16,
      18,
      2,
      18,
      3,
      2,
      3,
      13,
      18,
      1,
      9,
      18,
      9,
      11,
      18,
      11,
      3,
      4,
      14,
      12,
      4,
      12,
      0,
      4,
      0,
      8,
      11,
      9,
      5,
      11,
      5,
      19,
      11,
      19,
      7,
      19,
      5,
      14,
      19,
      14,
      4,
      19,
      4,
      17,
      1,
      12,
      14,
      1,
      14,
      5,
      1,
      5,
      9
    ];
    super(r, o, t, e), this.type = "DodecahedronGeometry", this.parameters = {
      radius: t,
      detail: e
    };
  }
  static fromJSON(t) {
    return new Ua(t.radius, t.detail);
  }
}
class Lh extends ao {
  constructor(t) {
    super(t), this.uuid = Hn(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    const e = [];
    for (let n = 0, s = this.holes.length; n < s; n++)
      e[n] = this.holes[n].getPoints(t);
    return e;
  }
  // get points of shape and holes (keypoints based on segments parameter)
  extractPoints(t) {
    return {
      shape: this.getPoints(t),
      holes: this.getPointsHoles(t)
    };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const s = t.holes[e];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, n = this.holes.length; e < n; e++) {
      const s = this.holes[e];
      t.holes.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const s = t.holes[e];
      this.holes.push(new ao().fromJSON(s));
    }
    return this;
  }
}
const P0 = {
  triangulate: function(i, t, e = 2) {
    const n = t && t.length, s = n ? t[0] * e : i.length;
    let r = Fh(i, 0, s, e, !0);
    const o = [];
    if (!r || r.next === r.prev) return o;
    let a, l, c, h, u, d, f;
    if (n && (r = U0(i, t, r, e)), i.length > 80 * e) {
      a = c = i[0], l = h = i[1];
      for (let v = e; v < s; v += e)
        u = i[v], d = i[v + 1], u < a && (a = u), d < l && (l = d), u > c && (c = u), d > h && (h = d);
      f = Math.max(c - a, h - l), f = f !== 0 ? 32767 / f : 0;
    }
    return Zs(r, o, e, a, l, f, 0), o;
  }
};
function Fh(i, t, e, n, s) {
  let r, o;
  if (s === q0(i, t, e, n) > 0)
    for (r = t; r < e; r += n) o = Wc(r, i[r], i[r + 1], o);
  else
    for (r = e - n; r >= t; r -= n) o = Wc(r, i[r], i[r + 1], o);
  return o && uo(o, o.next) && (js(o), o = o.next), o;
}
function bi(i, t) {
  if (!i) return i;
  t || (t = i);
  let e = i, n;
  do
    if (n = !1, !e.steiner && (uo(e, e.next) || De(e.prev, e, e.next) === 0)) {
      if (js(e), e = t = e.prev, e === e.next) break;
      n = !0;
    } else
      e = e.next;
  while (n || e !== t);
  return t;
}
function Zs(i, t, e, n, s, r, o) {
  if (!i) return;
  !o && r && k0(i, n, s, r);
  let a = i, l, c;
  for (; i.prev !== i.next; ) {
    if (l = i.prev, c = i.next, r ? L0(i, n, s, r) : D0(i)) {
      t.push(l.i / e | 0), t.push(i.i / e | 0), t.push(c.i / e | 0), js(i), i = c.next, a = c.next;
      continue;
    }
    if (i = c, i === a) {
      o ? o === 1 ? (i = F0(bi(i), t, e), Zs(i, t, e, n, s, r, 2)) : o === 2 && I0(i, t, e, n, s, r) : Zs(bi(i), t, e, n, s, r, 1);
      break;
    }
  }
}
function D0(i) {
  const t = i.prev, e = i, n = i.next;
  if (De(t, e, n) >= 0) return !1;
  const s = t.x, r = e.x, o = n.x, a = t.y, l = e.y, c = n.y, h = s < r ? s < o ? s : o : r < o ? r : o, u = a < l ? a < c ? a : c : l < c ? l : c, d = s > r ? s > o ? s : o : r > o ? r : o, f = a > l ? a > c ? a : c : l > c ? l : c;
  let v = n.next;
  for (; v !== t; ) {
    if (v.x >= h && v.x <= d && v.y >= u && v.y <= f && ls(s, a, r, l, o, c, v.x, v.y) && De(v.prev, v, v.next) >= 0) return !1;
    v = v.next;
  }
  return !0;
}
function L0(i, t, e, n) {
  const s = i.prev, r = i, o = i.next;
  if (De(s, r, o) >= 0) return !1;
  const a = s.x, l = r.x, c = o.x, h = s.y, u = r.y, d = o.y, f = a < l ? a < c ? a : c : l < c ? l : c, v = h < u ? h < d ? h : d : u < d ? u : d, g = a > l ? a > c ? a : c : l > c ? l : c, p = h > u ? h > d ? h : d : u > d ? u : d, m = ba(f, v, t, e, n), w = ba(g, p, t, e, n);
  let M = i.prevZ, x = i.nextZ;
  for (; M && M.z >= m && x && x.z <= w; ) {
    if (M.x >= f && M.x <= g && M.y >= v && M.y <= p && M !== s && M !== o && ls(a, h, l, u, c, d, M.x, M.y) && De(M.prev, M, M.next) >= 0 || (M = M.prevZ, x.x >= f && x.x <= g && x.y >= v && x.y <= p && x !== s && x !== o && ls(a, h, l, u, c, d, x.x, x.y) && De(x.prev, x, x.next) >= 0)) return !1;
    x = x.nextZ;
  }
  for (; M && M.z >= m; ) {
    if (M.x >= f && M.x <= g && M.y >= v && M.y <= p && M !== s && M !== o && ls(a, h, l, u, c, d, M.x, M.y) && De(M.prev, M, M.next) >= 0) return !1;
    M = M.prevZ;
  }
  for (; x && x.z <= w; ) {
    if (x.x >= f && x.x <= g && x.y >= v && x.y <= p && x !== s && x !== o && ls(a, h, l, u, c, d, x.x, x.y) && De(x.prev, x, x.next) >= 0) return !1;
    x = x.nextZ;
  }
  return !0;
}
function F0(i, t, e) {
  let n = i;
  do {
    const s = n.prev, r = n.next.next;
    !uo(s, r) && Ih(s, n, n.next, r) && Js(s, r) && Js(r, s) && (t.push(s.i / e | 0), t.push(n.i / e | 0), t.push(r.i / e | 0), js(n), js(n.next), n = i = r), n = n.next;
  } while (n !== i);
  return bi(n);
}
function I0(i, t, e, n, s, r) {
  let o = i;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && H0(o, a)) {
        let l = Uh(o, a);
        o = bi(o, o.next), l = bi(l, l.next), Zs(o, t, e, n, s, r, 0), Zs(l, t, e, n, s, r, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== i);
}
function U0(i, t, e, n) {
  const s = [];
  let r, o, a, l, c;
  for (r = 0, o = t.length; r < o; r++)
    a = t[r] * n, l = r < o - 1 ? t[r + 1] * n : i.length, c = Fh(i, a, l, n, !1), c === c.next && (c.steiner = !0), s.push(V0(c));
  for (s.sort(N0), r = 0; r < s.length; r++)
    e = B0(s[r], e);
  return e;
}
function N0(i, t) {
  return i.x - t.x;
}
function B0(i, t) {
  const e = z0(i, t);
  if (!e)
    return t;
  const n = Uh(e, i);
  return bi(n, n.next), bi(e, e.next);
}
function z0(i, t) {
  let e = t, n = -1 / 0, s;
  const r = i.x, o = i.y;
  do {
    if (o <= e.y && o >= e.next.y && e.next.y !== e.y) {
      const d = e.x + (o - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (d <= r && d > n && (n = d, s = e.x < e.next.x ? e : e.next, d === r))
        return s;
    }
    e = e.next;
  } while (e !== t);
  if (!s) return null;
  const a = s, l = s.x, c = s.y;
  let h = 1 / 0, u;
  e = s;
  do
    r >= e.x && e.x >= l && r !== e.x && ls(o < c ? r : n, o, l, c, o < c ? n : r, o, e.x, e.y) && (u = Math.abs(o - e.y) / (r - e.x), Js(e, i) && (u < h || u === h && (e.x > s.x || e.x === s.x && O0(s, e))) && (s = e, h = u)), e = e.next;
  while (e !== a);
  return s;
}
function O0(i, t) {
  return De(i.prev, i, t.prev) < 0 && De(t.next, i, i.next) < 0;
}
function k0(i, t, e, n) {
  let s = i;
  do
    s.z === 0 && (s.z = ba(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i);
  s.prevZ.nextZ = null, s.prevZ = null, G0(s);
}
function G0(i) {
  let t, e, n, s, r, o, a, l, c = 1;
  do {
    for (e = i, i = null, r = null, o = 0; e; ) {
      for (o++, n = e, a = 0, t = 0; t < c && (a++, n = n.nextZ, !!n); t++)
        ;
      for (l = c; a > 0 || l > 0 && n; )
        a !== 0 && (l === 0 || !n || e.z <= n.z) ? (s = e, e = e.nextZ, a--) : (s = n, n = n.nextZ, l--), r ? r.nextZ = s : i = s, s.prevZ = r, r = s;
      e = n;
    }
    r.nextZ = null, c *= 2;
  } while (o > 1);
  return i;
}
function ba(i, t, e, n, s) {
  return i = (i - e) * s | 0, t = (t - n) * s | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, i | t << 1;
}
function V0(i) {
  let t = i, e = i;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== i);
  return e;
}
function ls(i, t, e, n, s, r, o, a) {
  return (s - o) * (t - a) >= (i - o) * (r - a) && (i - o) * (n - a) >= (e - o) * (t - a) && (e - o) * (r - a) >= (s - o) * (n - a);
}
function H0(i, t) {
  return i.next.i !== t.i && i.prev.i !== t.i && !W0(i, t) && // dones't intersect other edges
  (Js(i, t) && Js(t, i) && X0(i, t) && // locally visible
  (De(i.prev, i, t.prev) || De(i, t.prev, t)) || // does not create opposite-facing sectors
  uo(i, t) && De(i.prev, i, i.next) > 0 && De(t.prev, t, t.next) > 0);
}
function De(i, t, e) {
  return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y);
}
function uo(i, t) {
  return i.x === t.x && i.y === t.y;
}
function Ih(i, t, e, n) {
  const s = jr(De(i, t, e)), r = jr(De(i, t, n)), o = jr(De(e, n, i)), a = jr(De(e, n, t));
  return !!(s !== r && o !== a || s === 0 && Jr(i, e, t) || r === 0 && Jr(i, n, t) || o === 0 && Jr(e, i, n) || a === 0 && Jr(e, t, n));
}
function Jr(i, t, e) {
  return t.x <= Math.max(i.x, e.x) && t.x >= Math.min(i.x, e.x) && t.y <= Math.max(i.y, e.y) && t.y >= Math.min(i.y, e.y);
}
function jr(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}
function W0(i, t) {
  let e = i;
  do {
    if (e.i !== i.i && e.next.i !== i.i && e.i !== t.i && e.next.i !== t.i && Ih(e, e.next, i, t)) return !0;
    e = e.next;
  } while (e !== i);
  return !1;
}
function Js(i, t) {
  return De(i.prev, i, i.next) < 0 ? De(i, t, i.next) >= 0 && De(i, i.prev, t) >= 0 : De(i, t, i.prev) < 0 || De(i, i.next, t) < 0;
}
function X0(i, t) {
  let e = i, n = !1;
  const s = (i.x + t.x) / 2, r = (i.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== i);
  return n;
}
function Uh(i, t) {
  const e = new Ta(i.i, i.x, i.y), n = new Ta(t.i, t.x, t.y), s = i.next, r = t.prev;
  return i.next = t, t.prev = i, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function Wc(i, t, e, n) {
  const s = new Ta(i, t, e);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function js(i) {
  i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ);
}
function Ta(i, t, e) {
  this.i = i, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
}
function q0(i, t, e, n) {
  let s = 0;
  for (let r = t, o = e - n; r < e; r += n)
    s += (i[o] - i[r]) * (i[r + 1] + i[o + 1]), o = r;
  return s;
}
class qs {
  // calculate area of the contour polygon
  static area(t) {
    const e = t.length;
    let n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++)
      n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return qs.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const n = [], s = [], r = [];
    Xc(t), qc(n, t);
    let o = t.length;
    e.forEach(Xc);
    for (let l = 0; l < e.length; l++)
      s.push(o), o += e[l].length, qc(n, e[l]);
    const a = P0.triangulate(n, s);
    for (let l = 0; l < a.length; l += 3)
      r.push(a.slice(l, l + 3));
    return r;
  }
}
function Xc(i) {
  const t = i.length;
  t > 2 && i[t - 1].equals(i[0]) && i.pop();
}
function qc(i, t) {
  for (let e = 0; e < t.length; e++)
    i.push(t[e].x), i.push(t[e].y);
}
class Na extends be {
  constructor(t = new Lh([new rt(0.5, 0.5), new rt(-0.5, 0.5), new rt(-0.5, -0.5), new rt(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = {
      shapes: t,
      options: e
    }, t = Array.isArray(t) ? t : [t];
    const n = this, s = [], r = [];
    for (let a = 0, l = t.length; a < l; a++) {
      const c = t[a];
      o(c);
    }
    this.setAttribute("position", new ae(s, 3)), this.setAttribute("uv", new ae(r, 2)), this.computeVertexNormals();
    function o(a) {
      const l = [], c = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, u = e.depth !== void 0 ? e.depth : 1;
      let d = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, f = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, v = e.bevelSize !== void 0 ? e.bevelSize : f - 0.1, g = e.bevelOffset !== void 0 ? e.bevelOffset : 0, p = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const m = e.extrudePath, w = e.UVGenerator !== void 0 ? e.UVGenerator : Y0;
      let M, x = !1, U, C, D, L;
      m && (M = m.getSpacedPoints(h), x = !0, d = !1, U = m.computeFrenetFrames(h, !1), C = new T(), D = new T(), L = new T()), d || (p = 0, f = 0, v = 0, g = 0);
      const b = a.extractPoints(c);
      let S = b.shape;
      const F = b.holes;
      if (!qs.isClockWise(S)) {
        S = S.reverse();
        for (let et = 0, st = F.length; et < st; et++) {
          const P = F[et];
          qs.isClockWise(P) && (F[et] = P.reverse());
        }
      }
      const H = qs.triangulateShape(S, F), Y = S;
      for (let et = 0, st = F.length; et < st; et++) {
        const P = F[et];
        S = S.concat(P);
      }
      function nt(et, st, P) {
        return st || console.error("THREE.ExtrudeGeometry: vec does not exist"), et.clone().addScaledVector(st, P);
      }
      const $ = S.length, ct = H.length;
      function Z(et, st, P) {
        let mt, at, vt;
        const lt = et.x - st.x, Gt = et.y - st.y, At = P.x - et.x, A = P.y - et.y, y = lt * lt + Gt * Gt, V = lt * A - Gt * At;
        if (Math.abs(V) > Number.EPSILON) {
          const K = Math.sqrt(y), ot = Math.sqrt(At * At + A * A), Q = st.x - Gt / K, Ft = st.y + lt / K, _t = P.x - A / ot, Et = P.y + At / ot, te = ((_t - Q) * A - (Et - Ft) * At) / (lt * A - Gt * At);
          mt = Q + lt * te - et.x, at = Ft + Gt * te - et.y;
          const ut = mt * mt + at * at;
          if (ut <= 2)
            return new rt(mt, at);
          vt = Math.sqrt(ut / 2);
        } else {
          let K = !1;
          lt > Number.EPSILON ? At > Number.EPSILON && (K = !0) : lt < -Number.EPSILON ? At < -Number.EPSILON && (K = !0) : Math.sign(Gt) === Math.sign(A) && (K = !0), K ? (mt = -Gt, at = lt, vt = Math.sqrt(y)) : (mt = lt, at = Gt, vt = Math.sqrt(y / 2));
        }
        return new rt(mt / vt, at / vt);
      }
      const ft = [];
      for (let et = 0, st = Y.length, P = st - 1, mt = et + 1; et < st; et++, P++, mt++)
        P === st && (P = 0), mt === st && (mt = 0), ft[et] = Z(Y[et], Y[P], Y[mt]);
      const xt = [];
      let Rt, Jt = ft.concat();
      for (let et = 0, st = F.length; et < st; et++) {
        const P = F[et];
        Rt = [];
        for (let mt = 0, at = P.length, vt = at - 1, lt = mt + 1; mt < at; mt++, vt++, lt++)
          vt === at && (vt = 0), lt === at && (lt = 0), Rt[mt] = Z(P[mt], P[vt], P[lt]);
        xt.push(Rt), Jt = Jt.concat(Rt);
      }
      for (let et = 0; et < p; et++) {
        const st = et / p, P = f * Math.cos(st * Math.PI / 2), mt = v * Math.sin(st * Math.PI / 2) + g;
        for (let at = 0, vt = Y.length; at < vt; at++) {
          const lt = nt(Y[at], ft[at], mt);
          pt(lt.x, lt.y, -P);
        }
        for (let at = 0, vt = F.length; at < vt; at++) {
          const lt = F[at];
          Rt = xt[at];
          for (let Gt = 0, At = lt.length; Gt < At; Gt++) {
            const A = nt(lt[Gt], Rt[Gt], mt);
            pt(A.x, A.y, -P);
          }
        }
      }
      const oe = v + g;
      for (let et = 0; et < $; et++) {
        const st = d ? nt(S[et], Jt[et], oe) : S[et];
        x ? (D.copy(U.normals[0]).multiplyScalar(st.x), C.copy(U.binormals[0]).multiplyScalar(st.y), L.copy(M[0]).add(D).add(C), pt(L.x, L.y, L.z)) : pt(st.x, st.y, 0);
      }
      for (let et = 1; et <= h; et++)
        for (let st = 0; st < $; st++) {
          const P = d ? nt(S[st], Jt[st], oe) : S[st];
          x ? (D.copy(U.normals[et]).multiplyScalar(P.x), C.copy(U.binormals[et]).multiplyScalar(P.y), L.copy(M[et]).add(D).add(C), pt(L.x, L.y, L.z)) : pt(P.x, P.y, u / h * et);
        }
      for (let et = p - 1; et >= 0; et--) {
        const st = et / p, P = f * Math.cos(st * Math.PI / 2), mt = v * Math.sin(st * Math.PI / 2) + g;
        for (let at = 0, vt = Y.length; at < vt; at++) {
          const lt = nt(Y[at], ft[at], mt);
          pt(lt.x, lt.y, u + P);
        }
        for (let at = 0, vt = F.length; at < vt; at++) {
          const lt = F[at];
          Rt = xt[at];
          for (let Gt = 0, At = lt.length; Gt < At; Gt++) {
            const A = nt(lt[Gt], Rt[Gt], mt);
            x ? pt(A.x, A.y + M[h - 1].y, M[h - 1].x + P) : pt(A.x, A.y, u + P);
          }
        }
      }
      tt(), ht();
      function tt() {
        const et = s.length / 3;
        if (d) {
          let st = 0, P = $ * st;
          for (let mt = 0; mt < ct; mt++) {
            const at = H[mt];
            Ot(at[2] + P, at[1] + P, at[0] + P);
          }
          st = h + p * 2, P = $ * st;
          for (let mt = 0; mt < ct; mt++) {
            const at = H[mt];
            Ot(at[0] + P, at[1] + P, at[2] + P);
          }
        } else {
          for (let st = 0; st < ct; st++) {
            const P = H[st];
            Ot(P[2], P[1], P[0]);
          }
          for (let st = 0; st < ct; st++) {
            const P = H[st];
            Ot(P[0] + $ * h, P[1] + $ * h, P[2] + $ * h);
          }
        }
        n.addGroup(et, s.length / 3 - et, 0);
      }
      function ht() {
        const et = s.length / 3;
        let st = 0;
        It(Y, st), st += Y.length;
        for (let P = 0, mt = F.length; P < mt; P++) {
          const at = F[P];
          It(at, st), st += at.length;
        }
        n.addGroup(et, s.length / 3 - et, 1);
      }
      function It(et, st) {
        let P = et.length;
        for (; --P >= 0; ) {
          const mt = P;
          let at = P - 1;
          at < 0 && (at = et.length - 1);
          for (let vt = 0, lt = h + p * 2; vt < lt; vt++) {
            const Gt = $ * vt, At = $ * (vt + 1), A = st + mt + Gt, y = st + at + Gt, V = st + at + At, K = st + mt + At;
            Yt(A, y, V, K);
          }
        }
      }
      function pt(et, st, P) {
        l.push(et), l.push(st), l.push(P);
      }
      function Ot(et, st, P) {
        Ht(et), Ht(st), Ht(P);
        const mt = s.length / 3, at = w.generateTopUV(n, s, mt - 3, mt - 2, mt - 1);
        ne(at[0]), ne(at[1]), ne(at[2]);
      }
      function Yt(et, st, P, mt) {
        Ht(et), Ht(st), Ht(mt), Ht(st), Ht(P), Ht(mt);
        const at = s.length / 3, vt = w.generateSideWallUV(n, s, at - 6, at - 3, at - 2, at - 1);
        ne(vt[0]), ne(vt[1]), ne(vt[3]), ne(vt[1]), ne(vt[2]), ne(vt[3]);
      }
      function Ht(et) {
        s.push(l[et * 3 + 0]), s.push(l[et * 3 + 1]), s.push(l[et * 3 + 2]);
      }
      function ne(et) {
        r.push(et.x), r.push(et.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return $0(e, n, t);
  }
  static fromJSON(t, e) {
    const n = [];
    for (let r = 0, o = t.shapes.length; r < o; r++) {
      const a = e[t.shapes[r]];
      n.push(a);
    }
    const s = t.options.extrudePath;
    return s !== void 0 && (t.options.extrudePath = new oo[s.type]().fromJSON(s)), new Na(n, t.options);
  }
}
const Y0 = {
  generateTopUV: function(i, t, e, n, s) {
    const r = t[e * 3], o = t[e * 3 + 1], a = t[n * 3], l = t[n * 3 + 1], c = t[s * 3], h = t[s * 3 + 1];
    return [
      new rt(r, o),
      new rt(a, l),
      new rt(c, h)
    ];
  },
  generateSideWallUV: function(i, t, e, n, s, r) {
    const o = t[e * 3], a = t[e * 3 + 1], l = t[e * 3 + 2], c = t[n * 3], h = t[n * 3 + 1], u = t[n * 3 + 2], d = t[s * 3], f = t[s * 3 + 1], v = t[s * 3 + 2], g = t[r * 3], p = t[r * 3 + 1], m = t[r * 3 + 2];
    return Math.abs(a - h) < Math.abs(o - c) ? [
      new rt(o, 1 - l),
      new rt(c, 1 - u),
      new rt(d, 1 - v),
      new rt(g, 1 - m)
    ] : [
      new rt(a, 1 - l),
      new rt(h, 1 - u),
      new rt(f, 1 - v),
      new rt(p, 1 - m)
    ];
  }
};
function $0(i, t, e) {
  if (e.shapes = [], Array.isArray(i))
    for (let n = 0, s = i.length; n < s; n++) {
      const r = i[n];
      e.shapes.push(r.uuid);
    }
  else
    e.shapes.push(i.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
class Gn extends ho {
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
    ], s = [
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
    super(n, s, t, e), this.type = "OctahedronGeometry", this.parameters = {
      radius: t,
      detail: e
    };
  }
  static fromJSON(t) {
    return new Gn(t.radius, t.detail);
  }
}
class ze extends be {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: s,
      phiLength: r,
      thetaStart: o,
      thetaLength: a
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const l = Math.min(o + a, Math.PI);
    let c = 0;
    const h = [], u = new T(), d = new T(), f = [], v = [], g = [], p = [];
    for (let m = 0; m <= n; m++) {
      const w = [], M = m / n;
      let x = 0;
      m === 0 && o === 0 ? x = 0.5 / e : m === n && l === Math.PI && (x = -0.5 / e);
      for (let U = 0; U <= e; U++) {
        const C = U / e;
        u.x = -t * Math.cos(s + C * r) * Math.sin(o + M * a), u.y = t * Math.cos(o + M * a), u.z = t * Math.sin(s + C * r) * Math.sin(o + M * a), v.push(u.x, u.y, u.z), d.copy(u).normalize(), g.push(d.x, d.y, d.z), p.push(C + x, 1 - M), w.push(c++);
      }
      h.push(w);
    }
    for (let m = 0; m < n; m++)
      for (let w = 0; w < e; w++) {
        const M = h[m][w + 1], x = h[m][w], U = h[m + 1][w], C = h[m + 1][w + 1];
        (m !== 0 || o > 0) && f.push(M, x, C), (m !== n - 1 || l < Math.PI) && f.push(x, U, C);
      }
    this.setIndex(f), this.setAttribute("position", new ae(v, 3)), this.setAttribute("normal", new ae(g, 3)), this.setAttribute("uv", new ae(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ze(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class Ie extends be {
  constructor(t = 1, e = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: s,
      arc: r
    }, n = Math.floor(n), s = Math.floor(s);
    const o = [], a = [], l = [], c = [], h = new T(), u = new T(), d = new T();
    for (let f = 0; f <= n; f++)
      for (let v = 0; v <= s; v++) {
        const g = v / s * r, p = f / n * Math.PI * 2;
        u.x = (t + e * Math.cos(p)) * Math.cos(g), u.y = (t + e * Math.cos(p)) * Math.sin(g), u.z = e * Math.sin(p), a.push(u.x, u.y, u.z), h.x = t * Math.cos(g), h.y = t * Math.sin(g), d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(v / s), c.push(f / n);
      }
    for (let f = 1; f <= n; f++)
      for (let v = 1; v <= s; v++) {
        const g = (s + 1) * f + v - 1, p = (s + 1) * (f - 1) + v - 1, m = (s + 1) * (f - 1) + v, w = (s + 1) * f + v;
        o.push(g, p, w), o.push(p, m, w);
      }
    this.setIndex(o), this.setAttribute("position", new ae(a, 3)), this.setAttribute("normal", new ae(l, 3)), this.setAttribute("uv", new ae(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ie(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class us extends be {
  constructor(t = new Ph(new T(-1, -1, 0), new T(-1, 1, 0), new T(1, 1, 0)), e = 64, n = 1, s = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: s,
      closed: r
    };
    const o = t.computeFrenetFrames(e, r);
    this.tangents = o.tangents, this.normals = o.normals, this.binormals = o.binormals;
    const a = new T(), l = new T(), c = new rt();
    let h = new T();
    const u = [], d = [], f = [], v = [];
    g(), this.setIndex(v), this.setAttribute("position", new ae(u, 3)), this.setAttribute("normal", new ae(d, 3)), this.setAttribute("uv", new ae(f, 2));
    function g() {
      for (let M = 0; M < e; M++)
        p(M);
      p(r === !1 ? e : 0), w(), m();
    }
    function p(M) {
      h = t.getPointAt(M / e, h);
      const x = o.normals[M], U = o.binormals[M];
      for (let C = 0; C <= s; C++) {
        const D = C / s * Math.PI * 2, L = Math.sin(D), b = -Math.cos(D);
        l.x = b * x.x + L * U.x, l.y = b * x.y + L * U.y, l.z = b * x.z + L * U.z, l.normalize(), d.push(l.x, l.y, l.z), a.x = h.x + n * l.x, a.y = h.y + n * l.y, a.z = h.z + n * l.z, u.push(a.x, a.y, a.z);
      }
    }
    function m() {
      for (let M = 1; M <= e; M++)
        for (let x = 1; x <= s; x++) {
          const U = (s + 1) * (M - 1) + (x - 1), C = (s + 1) * M + (x - 1), D = (s + 1) * M + x, L = (s + 1) * (M - 1) + x;
          v.push(U, C, L), v.push(C, D, L);
        }
    }
    function w() {
      for (let M = 0; M <= e; M++)
        for (let x = 0; x <= s; x++)
          c.x = M / e, c.y = x / s, f.push(c.x, c.y);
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
    return new us(
      new oo[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class Me extends ri {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new gt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new gt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new rt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Pn(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class ks extends Me {
  static get type() {
    return "MeshPhysicalMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new rt(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return Ve(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new gt(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new gt(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new gt(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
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
const Yc = {
  enabled: !1,
  files: {},
  add: function(i, t) {
    this.enabled !== !1 && (this.files[i] = t);
  },
  get: function(i) {
    if (this.enabled !== !1)
      return this.files[i];
  },
  remove: function(i) {
    delete this.files[i];
  },
  clear: function() {
    this.files = {};
  }
};
class Z0 {
  constructor(t, e, n) {
    const s = this;
    let r = !1, o = 0, a = 0, l;
    const c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
      a++, r === !1 && s.onStart !== void 0 && s.onStart(h, o, a), r = !0;
    }, this.itemEnd = function(h) {
      o++, s.onProgress !== void 0 && s.onProgress(h, o, a), o === a && (r = !1, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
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
        const f = c[u], v = c[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h))
          return v;
      }
      return null;
    };
  }
}
const J0 = /* @__PURE__ */ new Z0();
class Ba {
  constructor(t) {
    this.manager = t !== void 0 ? t : J0, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    const n = this;
    return new Promise(function(s, r) {
      n.load(t, s, e, r);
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
Ba.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class j0 extends Ba {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, o = Yc.get(t);
    if (o !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(o), r.manager.itemEnd(t);
      }, 0), o;
    const a = $s("img");
    function l() {
      h(), Yc.add(t, this), e && e(this), r.manager.itemEnd(t);
    }
    function c(u) {
      h(), s && s(u), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function h() {
      a.removeEventListener("load", l, !1), a.removeEventListener("error", c, !1);
    }
    return a.addEventListener("load", l, !1), a.addEventListener("error", c, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (a.crossOrigin = this.crossOrigin), r.manager.itemStart(t), a.src = t, a;
  }
}
class K0 extends Ba {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    const r = new Ye(), o = new j0(this.manager);
    return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(t, function(a) {
      r.image = a, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, s), r;
  }
}
class za extends Le {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new gt(t), this.intensity = e;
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
class Q0 extends za {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Le.DEFAULT_UP), this.updateMatrix(), this.groundColor = new gt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const ga = /* @__PURE__ */ new me(), $c = /* @__PURE__ */ new T(), Zc = /* @__PURE__ */ new T();
class Nh {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new rt(512, 512), this.map = null, this.mapPass = null, this.matrix = new me(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Ca(), this._frameExtents = new rt(1, 1), this._viewportCount = 1, this._viewports = [
      new de(0, 0, 1, 1)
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
    $c.setFromMatrixPosition(t.matrixWorld), e.position.copy($c), Zc.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(Zc), e.updateMatrixWorld(), ga.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(ga), n.set(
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
    ), n.multiply(ga);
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
const Jc = /* @__PURE__ */ new me(), Gs = /* @__PURE__ */ new T(), va = /* @__PURE__ */ new T();
class tg extends Nh {
  constructor() {
    super(new fn(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new rt(4, 2), this._viewportCount = 6, this._viewports = [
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
      new de(2, 1, 1, 1),
      // negative X
      new de(0, 1, 1, 1),
      // positive Z
      new de(3, 1, 1, 1),
      // negative Z
      new de(1, 1, 1, 1),
      // positive Y
      new de(3, 0, 1, 1),
      // negative Y
      new de(1, 0, 1, 1)
    ], this._cubeDirections = [
      new T(1, 0, 0),
      new T(-1, 0, 0),
      new T(0, 0, 1),
      new T(0, 0, -1),
      new T(0, 1, 0),
      new T(0, -1, 0)
    ], this._cubeUps = [
      new T(0, 1, 0),
      new T(0, 1, 0),
      new T(0, 1, 0),
      new T(0, 1, 0),
      new T(0, 0, 1),
      new T(0, 0, -1)
    ];
  }
  updateMatrices(t, e = 0) {
    const n = this.camera, s = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Gs.setFromMatrixPosition(t.matrixWorld), n.position.copy(Gs), va.copy(n.position), va.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(va), n.updateMatrixWorld(), s.makeTranslation(-Gs.x, -Gs.y, -Gs.z), Jc.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Jc);
  }
}
class dn extends za {
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new tg();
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
class eg extends Nh {
  constructor() {
    super(new Ra(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class jc extends za {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Le.DEFAULT_UP), this.updateMatrix(), this.target = new Le(), this.shadow = new eg();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class ng {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = Kc(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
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
      const e = Kc();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function Kc() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const Bh = {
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
class Qs {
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
const ig = new Ra(-1, 1, 1, -1, 0, 1);
class sg extends be {
  constructor() {
    super(), this.setAttribute("position", new ae([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new ae([0, 2, 0, 0, 2, 0], 2));
  }
}
const rg = new sg();
class zh {
  constructor(t) {
    this._mesh = new z(rg, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, ig);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class og extends Qs {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Ce ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = no.clone(t.uniforms), this.material = new Ce({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new zh(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class Qc extends Qs {
  constructor(t, e) {
    super(), this.scene = t, this.camera = e, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
  }
  render(t, e, n) {
    const s = t.getContext(), r = t.state;
    r.buffers.color.setMask(!1), r.buffers.depth.setMask(!1), r.buffers.color.setLocked(!0), r.buffers.depth.setLocked(!0);
    let o, a;
    this.inverse ? (o = 0, a = 1) : (o = 1, a = 0), r.buffers.stencil.setTest(!0), r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE), r.buffers.stencil.setFunc(s.ALWAYS, o, 4294967295), r.buffers.stencil.setClear(a), r.buffers.stencil.setLocked(!0), t.setRenderTarget(n), this.clear && t.clear(), t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), t.render(this.scene, this.camera), r.buffers.color.setLocked(!1), r.buffers.depth.setLocked(!1), r.buffers.color.setMask(!0), r.buffers.depth.setMask(!0), r.buffers.stencil.setLocked(!1), r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP), r.buffers.stencil.setLocked(!0);
  }
}
class ag extends Qs {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class lg {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new rt());
      this._width = n.width, this._height = n.height, e = new _n(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new og(Bh), this.copyPass.material.blending = 0, this.clock = new ng();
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
    for (let s = 0, r = this.passes.length; s < r; s++) {
      const o = this.passes[s];
      if (o.enabled !== !1) {
        if (o.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s), o.render(this.renderer, this.writeBuffer, this.readBuffer, t, n), o.needsSwap) {
          if (n) {
            const a = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(a.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), l.setFunc(a.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        Qc !== void 0 && (o instanceof Qc ? n = !0 : o instanceof ag && (n = !1));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      const e = this.renderer.getSize(new rt());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = e.width, this._height = e.height, t = this.renderTarget1.clone(), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
  }
  setSize(t, e) {
    this._width = t, this._height = e;
    const n = this._width * this._pixelRatio, s = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s);
    for (let r = 0; r < this.passes.length; r++)
      this.passes[r].setSize(n, s);
  }
  setPixelRatio(t) {
    this._pixelRatio = t, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
}
class cg extends Qs {
  constructor(t, e, n = null, s = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new gt();
  }
  render(t, e, n) {
    const s = t.autoClear;
    t.autoClear = !1;
    let r, o;
    this.overrideMaterial !== null && (o = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = o), t.autoClear = s;
  }
}
const hg = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new gt(0) },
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
class ds extends Qs {
  constructor(t, e, n, s) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = s, this.resolution = t !== void 0 ? new rt(t.x, t.y) : new rt(256, 256), this.clearColor = new gt(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new _n(r, o, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const d = new _n(r, o, { type: 1016 });
      d.texture.name = "UnrealBloomPass.h" + u, d.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(d);
      const f = new _n(r, o, { type: 1016 });
      f.texture.name = "UnrealBloomPass.v" + u, f.texture.generateMipmaps = !1, this.renderTargetsVertical.push(f), r = Math.round(r / 2), o = Math.round(o / 2);
    }
    const a = hg;
    this.highPassUniforms = no.clone(a.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Ce({
      uniforms: this.highPassUniforms,
      vertexShader: a.vertexShader,
      fragmentShader: a.fragmentShader
    }), this.separableBlurMaterials = [];
    const l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    for (let u = 0; u < this.nMips; u++)
      this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new rt(1 / r, 1 / o), r = Math.round(r / 2), o = Math.round(o / 2);
    this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    const c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new T(1, 1, 1), new T(1, 1, 1), new T(1, 1, 1), new T(1, 1, 1), new T(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
    const h = Bh;
    this.copyUniforms = no.clone(h.uniforms), this.blendMaterial = new Ce({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new gt(), this.oldClearAlpha = 1, this.basic = new ie(), this.fsQuad = new zh(null);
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
    let n = Math.round(t / 2), s = Math.round(e / 2);
    this.renderTargetBright.setSize(n, s);
    for (let r = 0; r < this.nMips; r++)
      this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new rt(1 / n, 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(t, e, n, s, r) {
    t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
    const o = t.autoClear;
    t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
    let a = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++)
      this.fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = a.texture, this.separableBlurMaterials[l].uniforms.direction.value = ds.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = ds.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), t.clear(), this.fsQuad.render(t), a = this.renderTargetsVertical[l];
    this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = o;
  }
  getSeperableBlurMaterial(t) {
    const e = [];
    for (let n = 0; n < t; n++)
      e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new Ce({
      defines: {
        KERNEL_RADIUS: t
      },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new rt(0.5, 0.5) },
        // inverse texture size
        direction: { value: new rt(0.5, 0.5) },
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
    return new Ce({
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
ds.BlurDirectionX = new rt(1, 0);
ds.BlurDirectionY = new rt(0, 1);
class ug {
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
    const n = t.sampleRate * e, s = t.createBuffer(1, n, t.sampleRate), r = s.getChannelData(0);
    let o = 0, a = 0, l = 0, c = 0, h = 0, u = 0, d = 0;
    for (let f = 0; f < n; f++) {
      const v = Math.random() * 2 - 1;
      o = 0.99886 * o + v * 0.0555179, a = 0.99332 * a + v * 0.0750759, l = 0.969 * l + v * 0.153852, c = 0.8665 * c + v * 0.3104856, h = 0.55 * h + v * 0.5329522, u = -0.7616 * u - v * 0.016898, r[f] = (o + a + l + c + h + u + d + v * 0.5362) * 0.04, d = v * 0.115926;
    }
    return s;
  }
  buildDreamPad(t, e) {
    const n = [110, 164.81, 220, 277.18, 329.63, 415.3], s = t.createBiquadFilter();
    s.type = "lowpass", s.frequency.value = 540, s.Q.value = 1.4;
    const r = t.createOscillator();
    r.type = "sine", r.frequency.value = 0.07;
    const o = t.createGain();
    o.gain.value = 260, r.connect(o).connect(s.frequency), r.start(), this.oscillators.push(r);
    const a = t.createGain();
    a.gain.value = 0.14, s.connect(a).connect(e), n.forEach((l, c) => {
      const h = t.createOscillator();
      h.type = c % 2 === 0 ? "sine" : "triangle", h.frequency.value = l, h.detune.value = (c - 2.5) * 4.5;
      const u = t.createGain();
      u.gain.value = c < 2 ? 0.24 : 0.095, h.connect(u).connect(s), h.start(), this.oscillators.push(h), this.ambientNodes.push(u);
    }), this.ambientNodes.push(s, a, o);
  }
  buildWindLayer(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 5), n.loop = !0;
    const s = t.createBiquadFilter();
    s.type = "bandpass", s.frequency.value = 340, s.Q.value = 1.8;
    const r = t.createOscillator();
    r.frequency.value = 0.11;
    const o = t.createGain();
    o.gain.value = 170, r.connect(o).connect(s.frequency), r.start(), this.oscillators.push(r);
    const a = t.createGain();
    a.gain.value = 0.2, n.connect(s).connect(a).connect(e), n.start(), this.sources.push(n), this.ambientNodes.push(s, a, o);
  }
  buildWaterfallSpatial(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 4), n.loop = !0;
    const s = t.createBiquadFilter();
    s.type = "lowpass", s.frequency.value = 1250;
    const r = t.createGain();
    r.gain.value = 0.42;
    try {
      const o = t.createPanner();
      o.panningModel = "HRTF", o.distanceModel = "inverse", o.refDistance = 9, o.maxDistance = 68, o.rolloffFactor = 1.25, o.positionX.value = -24, o.positionY.value = 1.5, o.positionZ.value = -50, n.connect(s).connect(r).connect(o).connect(e), this.waterfallPanner = o;
    } catch {
      n.connect(s).connect(r).connect(e);
    }
    n.start(), this.sources.push(n), this.waterfallGain = r, this.ambientNodes.push(s, r);
  }
  scheduleWhispers() {
    const t = () => {
      this.whisperTimer = window.setTimeout(() => {
        if (!this.ctx || !this.masterGain || this.muted) {
          t();
          return;
        }
        try {
          const e = this.ctx, n = e.currentTime, s = e.createBufferSource();
          s.buffer = this.createPinkNoiseBuffer(e, 1.8);
          const r = e.createBiquadFilter();
          r.type = "bandpass", r.frequency.setValueAtTime(520 + Math.random() * 480, n), r.frequency.exponentialRampToValueAtTime(1180 + Math.random() * 620, n + 0.9), r.Q.value = 6.5;
          const o = e.createGain();
          o.gain.setValueAtTime(1e-4, n), o.gain.linearRampToValueAtTime(0.06, n + 0.5), o.gain.exponentialRampToValueAtTime(1e-4, n + 1.65);
          const a = e.createStereoPanner?.();
          a ? (a.pan.value = Math.random() * 1.6 - 0.8, s.connect(r).connect(o).connect(a).connect(this.masterGain)) : s.connect(r).connect(o).connect(this.masterGain), s.start(n), s.stop(n + 1.75);
        } catch {
        }
        t();
      }, 9e3 + Math.random() * 12e3);
    };
    t();
  }
  updateListener(t, e, n, s, r) {
    if (!this.ctx || !this.initialized) return;
    const o = this.ctx.listener;
    try {
      if (o.positionX && (o.positionX.value = t, o.positionY.value = e, o.positionZ.value = n, o.forwardX.value = s, o.forwardY.value = 0, o.forwardZ.value = r, o.upX.value = 0, o.upY.value = 1, o.upZ.value = 0), this.waterfallPanner && this.waterfallGain) {
        const a = Math.hypot(t + 24, n + 50), l = Math.max(0.06, Math.min(0.65, 1 - a / 64));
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
    const s = e > 8 ? 0.34 : 0.48;
    this.stepAccum += t, this.stepAccum >= s && (this.stepAccum = 0, this.playFootstep());
  }
  playFootstep() {
    if (!(!this.ctx || !this.masterGain || this.muted))
      try {
        const t = this.ctx, e = t.currentTime, n = t.createOscillator();
        n.type = "sine", n.frequency.setValueAtTime(105 + Math.random() * 28, e), n.frequency.exponentialRampToValueAtTime(42, e + 0.08);
        const s = t.createGain();
        s.gain.setValueAtTime(0.045, e), s.gain.exponentialRampToValueAtTime(1e-4, e + 0.09), n.connect(s).connect(this.masterGain), n.start(e), n.stop(e + 0.1);
      } catch {
      }
  }
  playPortalWhoosh(t = !1) {
    if (this.init(), !(!this.ctx || !this.masterGain || this.muted))
      try {
        const e = this.ctx, n = e.currentTime, s = t ? 1.8 : 3.2, r = e.createOscillator();
        r.type = "sine", t ? (r.frequency.setValueAtTime(48, n), r.frequency.exponentialRampToValueAtTime(220, n + s)) : (r.frequency.setValueAtTime(150, n), r.frequency.exponentialRampToValueAtTime(36, n + s * 0.78), r.frequency.exponentialRampToValueAtTime(88, n + s));
        const o = e.createGain();
        o.gain.setValueAtTime(1e-3, n), o.gain.linearRampToValueAtTime(0.32, n + s * 0.3), o.gain.exponentialRampToValueAtTime(1e-4, n + s), r.connect(o).connect(this.masterGain), r.start(n), r.stop(n + s + 0.05);
        const a = e.createBufferSource();
        a.buffer = this.createPinkNoiseBuffer(e, s);
        const l = e.createBiquadFilter();
        l.type = "bandpass", l.Q.value = 3, l.frequency.setValueAtTime(t ? 1800 : 180, n), l.frequency.exponentialRampToValueAtTime(t ? 240 : 2100, n + s * 0.85);
        const c = e.createGain();
        c.gain.setValueAtTime(1e-3, n), c.gain.linearRampToValueAtTime(0.38, n + s * 0.45), c.gain.exponentialRampToValueAtTime(1e-4, n + s), a.connect(l).connect(c).connect(this.masterGain), a.start(n), a.stop(n + s + 0.05);
      } catch {
      }
  }
  playChime(t = [523.25, 659.25, 783.99, 1046.5]) {
    if (!(!this.ctx || !this.masterGain || this.muted))
      try {
        const e = this.ctx, n = e.currentTime;
        t.forEach((s, r) => {
          const o = n + r * 0.085, a = e.createOscillator();
          a.type = "triangle", a.frequency.setValueAtTime(s, o);
          const l = e.createGain();
          l.gain.setValueAtTime(1e-4, o), l.gain.linearRampToValueAtTime(0.09, o + 0.02), l.gain.exponentialRampToValueAtTime(1e-4, o + 0.9), a.connect(l).connect(this.masterGain), a.start(o), a.stop(o + 0.95);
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
const eo = 1.72, dg = 0.48, ss = { x: 0, y: 0.4, z: 16.5 };
class fg {
  islands = [];
  slabs = [];
  colliders = [];
  getIslandSurfaceY(t, e, n) {
    const s = e - t.x, r = n - t.z, o = Math.hypot(s, r);
    if (o > t.radius + 0.35) return null;
    const a = Math.min(1, o / t.radius), l = Math.cos(a * Math.PI * 0.5) * 0.35, c = t.heightOffset ? t.heightOffset(s, r, a) : 0;
    return t.y + l + c;
  }
  getSlabSurfaceY(t, e, n) {
    if (!t.active) return null;
    const s = e - t.cx, r = n - t.cz, o = Math.cos(-t.yaw), a = Math.sin(-t.yaw), l = s * o - r * a, c = s * a + r * o;
    if (Math.abs(l) > t.halfW + 0.32 || Math.abs(c) > t.halfL + 0.32) return null;
    const h = Math.max(0, Math.min(1, (t.halfL - c) / (t.halfL * 2)));
    return t.yStart + (t.yEnd - t.yStart) * h;
  }
  getGroundHeightAt(t, e, n) {
    let s = null;
    const r = 1.65;
    for (const o of this.islands) {
      const a = this.getIslandSurfaceY(o, t, e);
      a !== null && a <= n + r && (s === null || a > s) && (s = a);
    }
    for (const o of this.slabs) {
      const a = this.getSlabSurfaceY(o, t, e);
      a !== null && a <= n + r && (s === null || a > s) && (s = a);
    }
    return s;
  }
  step(t, e, n, s) {
    const r = Math.min(n, 0.05), l = e.sprint ? 10.6 : 6.2, c = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -c, d = -h, f = h, v = -c;
    let g = u * e.forward + f * e.right, p = d * e.forward + v * e.right;
    const m = Math.hypot(g, p);
    m > 1 && (g /= m, p /= m);
    const w = t.grounded ? 13.5 : 5.2, M = t.grounded ? 10.2 : 1.6;
    m > 0.01 ? (t.vx += (g * l - t.vx) * Math.min(1, w * r), t.vz += (p * l - t.vz) * Math.min(1, w * r)) : (t.vx -= t.vx * Math.min(1, M * r), t.vz -= t.vz * Math.min(1, M * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const x = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - x * r);
    let U = t.x + t.vx * r, C = t.z + t.vz * r, D = t.y + t.vy * r;
    for (const b of this.colliders) {
      if (D + eo < b.minY || D > b.maxY) continue;
      const S = U - b.x, F = C - b.z, W = Math.hypot(S, F), H = b.radius + dg;
      if (W < H)
        if (W > 1e-4) {
          const Y = S / W, nt = F / W;
          U = b.x + Y * H, C = b.z + nt * H;
        } else
          U = b.x + H;
    }
    const L = this.getGroundHeightAt(U, C, t.y);
    L !== null && D <= L + 0.08 && t.vy <= 0.1 ? (D = L, t.vy = 0, t.grounded = !0) : L !== null && t.grounded && D - L < 0.65 && t.vy <= 0 ? (D = L, t.vy = 0) : t.grounded = !1, t.x = U, t.y = D, t.z = C, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, s());
  }
}
function Ei(i, t, e, n) {
  const s = (i % e + e) % e, r = (t % e + e) % e, o = Math.sin(s * 127.1 + r * 311.7 + n * 74.7) * 43758.5453123;
  return o - Math.floor(o);
}
function Oa(i, t, e, n) {
  const s = i * e, r = t * e, o = Math.floor(s), a = Math.floor(r), l = s - o, c = r - a, h = l * l * (3 - 2 * l), u = c * c * (3 - 2 * c), d = Ei(o, a, e, n), f = Ei(o + 1, a, e, n), v = Ei(o, a + 1, e, n), g = Ei(o + 1, a + 1, e, n);
  return (d * (1 - h) + f * h) * (1 - u) + (v * (1 - h) + g * h) * u;
}
function rn(i, t, e, n, s) {
  let r = 0, o = 0.5, a = 0, l = e;
  for (let c = 0; c < n; c++)
    r += o * Oa(i, t, l, s + c * 19.3), a += o, o *= 0.5, l *= 2;
  return r / Math.max(a, 1e-4);
}
function gs(i, t, e, n) {
  const s = document.createElement("canvas");
  s.width = t, s.height = e;
  const r = s.getContext("2d"), o = r.createImageData(t, e), a = o.data, l = (h, u) => i[(u + e) % e * t + (h + t) % t];
  for (let h = 0; h < e; h++)
    for (let u = 0; u < t; u++) {
      const d = (l(u + 1, h) - l(u - 1, h)) * n, f = (l(u, h + 1) - l(u, h - 1)) * n, v = 1 / Math.hypot(d, f, 1), g = (h * t + u) * 4;
      a[g] = Math.round((-d * v * 0.5 + 0.5) * 255), a[g + 1] = Math.round((-f * v * 0.5 + 0.5) * 255), a[g + 2] = Math.round((v * 0.5 + 0.5) * 255), a[g + 3] = 255;
    }
  r.putImageData(o, 0, 0);
  const c = new He(s);
  return c.wrapS = c.wrapT = 1e3, c.anisotropy = 4, c.needsUpdate = !0, c;
}
function pg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = f + (rn(f, v, 4, 3, 1.3) - 0.5) * 0.12, p = v + (rn(f, v, 6, 3, 7.1) - 0.5) * 0.09, m = rn(g * 0.5, p * 2.2, 6, 4, 2.7), w = Math.abs(Oa(g, p * 3, 8, 11.2) - 0.5) * 2, M = Math.max(0, Math.min(1, m * 0.72 + Math.pow(w, 0.75) * 0.32 - 0.08));
      a[u * 256 + d] = M;
      const x = Math.max(0, rn(f, v, 5, 3, 33.4) - 0.56) * 2.2, U = (u * 256 + d) * 4;
      n.data[U] = Math.round(44 + M * 46 - x * 12), n.data[U + 1] = Math.round(46 + M * 48 + x * 42), n.data[U + 2] = Math.round(40 + M * 36 + x * 20), n.data[U + 3] = 255;
      const C = Math.round(218 + (1 - M) * 34);
      o.data[U] = o.data[U + 1] = o.data[U + 2] = C, o.data[U + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new He(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new He(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = gs(a, 256, 256, 1.8);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function mg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = rn(f, v, 4, 4, 14.5), p = rn(f, v, 16, 2, 41.2), m = Math.max(0, rn(f, v, 6, 3, 21.8) - 0.62) * 1.9, w = Math.max(0, Math.min(1, g * 0.72 + p * 0.28));
      a[u * 256 + d] = w;
      const M = (u * 256 + d) * 4;
      n.data[M] = Math.round(52 + w * 46 - m * 10), n.data[M + 1] = Math.round(60 + w * 50 + m * 28), n.data[M + 2] = Math.round(70 + w * 56 + m * 16), n.data[M + 3] = 255;
      const x = Math.round(212 + (1 - w) * 38);
      o.data[M] = o.data[M + 1] = o.data[M + 2] = x, o.data[M + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new He(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(1, 1), l.anisotropy = 4;
  const c = new He(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(1, 1);
  const h = gs(a, 256, 256, 0.9);
  return h.repeat.set(1, 1), { map: l, normalMap: h, roughnessMap: c };
}
function gg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = rn(f, v, 3, 4, 52.1), p = Oa(f, v, 32, 9.4) * 0.08, m = Math.min(1, Math.hypot(f - 0.5, v - 0.5) * 2), w = Math.max(0, (m - 0.58) * 1.4) * rn(f, v, 6, 2, 18.7), M = Math.max(0, Math.min(1, g * 0.85 + p));
      a[u * 256 + d] = M;
      const x = (u * 256 + d) * 4;
      n.data[x] = Math.round(58 + M * 42 - w * 22), n.data[x + 1] = Math.round(70 + M * 46 + w * 18), n.data[x + 2] = Math.round(82 + M * 48 - w * 14), n.data[x + 3] = 255;
      const U = Math.round(220 + (1 - M) * 30);
      o.data[x] = o.data[x + 1] = o.data[x + 2] = U, o.data[x + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new He(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.anisotropy = 4;
  const c = new He(s);
  c.wrapS = c.wrapT = 1e3;
  const h = gs(a, 256, 256, 0.55);
  return { map: l, normalMap: h, roughnessMap: c };
}
function vg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = rn(f, v, 5, 4, 3.3), p = 1 - Math.abs(rn(f, v, 9, 3, 27.6) * 2 - 1), m = Math.max(0, Math.min(1, g * 0.68 + p * 0.32));
      a[u * 256 + d] = m;
      const w = (u * 256 + d) * 4;
      n.data[w] = Math.round(34 + m * 36), n.data[w + 1] = Math.round(44 + m * 42), n.data[w + 2] = Math.round(54 + m * 46), n.data[w + 3] = 255;
      const M = Math.round(168 + (1 - m) * 74);
      o.data[w] = o.data[w + 1] = o.data[w + 2] = M, o.data[w + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new He(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new He(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = gs(a, 256, 256, 1.3);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function _g() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, v = u / 256, g = rn(f, v, 3, 4, 88.2), p = rn(f, v, 8, 3, 19.9), m = Math.max(0, Math.min(1, g * 0.65 + p * 0.35));
      a[u * 256 + d] = m;
      const w = (u * 256 + d) * 4;
      n.data[w] = Math.round(12 + m * 24), n.data[w + 1] = Math.round(30 + m * 48), n.data[w + 2] = Math.round(24 + m * 34), n.data[w + 3] = 255;
      const M = Math.round(236 + (1 - m) * 18);
      o.data[w] = o.data[w + 1] = o.data[w + 2] = M, o.data[w + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new He(t);
  l.colorSpace = Pe, l.wrapS = l.wrapT = 1e3, l.repeat.set(3, 3), l.anisotropy = 4;
  const c = new He(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(3, 3);
  const h = gs(a, 256, 256, 0.45);
  return h.repeat.set(3, 3), { map: l, normalMap: h, roughnessMap: c };
}
function xg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256), l = Array.from({ length: 14 }, (d, f) => ({
    x: Ei(f, 1, 99, 3.1),
    y: Ei(f, 2, 99, 7.3),
    r: 0.04 + Ei(f, 3, 99, 11.7) * 0.09
  }));
  for (let d = 0; d < 256; d++)
    for (let f = 0; f < 256; f++) {
      const v = f / 256, g = d / 256;
      let p = rn(v, g, 5, 3, 62.4) * 0.6 + 0.25;
      for (const M of l) {
        const x = Math.min(Math.abs(v - M.x), 1 - Math.abs(v - M.x)), U = Math.min(Math.abs(g - M.y), 1 - Math.abs(g - M.y)), C = Math.hypot(x, U) / M.r;
        C < 1.25 && (p += C < 0.8 ? -0.18 * (1 - C * C) : Math.exp(-Math.pow((C - 0.96) * 6.5, 2)) * 0.14);
      }
      p = Math.max(0, Math.min(1, p)), a[d * 256 + f] = p;
      const m = (d * 256 + f) * 4;
      n.data[m] = Math.round(52 + p * 54), n.data[m + 1] = Math.round(62 + p * 56), n.data[m + 2] = Math.round(74 + p * 58), n.data[m + 3] = 255;
      const w = Math.round(230 + (1 - p) * 24);
      o.data[m] = o.data[m + 1] = o.data[m + 2] = w, o.data[m + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const c = new He(t);
  c.colorSpace = Pe, c.wrapS = c.wrapT = 1e3, c.anisotropy = 4;
  const h = new He(s);
  h.wrapS = h.wrapT = 1e3;
  const u = gs(a, 256, 256, 0.9);
  return { map: c, normalMap: u, roughnessMap: h };
}
function Mg() {
  const i = document.createElement("canvas");
  i.width = i.height = 256;
  const t = i.getContext("2d");
  t.clearRect(0, 0, 256, 256), t.strokeStyle = "rgba(26, 52, 42, 0.72)", t.lineWidth = 2.4;
  for (let s = 0; s < 7; s++) {
    const r = s / 7 * Math.PI * 2;
    t.beginPath(), t.moveTo(128, 128), t.quadraticCurveTo(128 + Math.cos(r + 0.25) * 45, 128 + Math.sin(r + 0.25) * 45, 128 + Math.cos(r) * 90, 128 + Math.sin(r) * 90), t.stroke();
  }
  const e = 48;
  for (let s = 0; s < e; s++) {
    const r = s / e * Math.PI * 2 + (Math.random() - 0.5) * 0.4, o = 14 + Math.random() * 82, a = 128 + Math.cos(r) * o, l = 128 + Math.sin(r) * o, c = 18 + Math.random() * 20, h = 8 + Math.random() * 9;
    t.save(), t.translate(a, l), t.rotate(r + (Math.random() - 0.5) * 0.5), t.fillStyle = s % 5 === 0 ? "#4AA68B" : s % 3 === 0 ? "#277059" : s % 2 === 0 ? "#184F3E" : "#10362B", t.beginPath(), t.moveTo(-c * 0.45, 0), t.quadraticCurveTo(0, -h, c, 0), t.quadraticCurveTo(0, h, -c * 0.45, 0), t.fill(), t.restore();
  }
  const n = new He(i);
  return n.colorSpace = Pe, n.needsUpdate = !0, n;
}
function yg() {
  const i = document.createElement("canvas");
  i.width = 128, i.height = 128;
  const t = i.getContext("2d");
  t.clearRect(0, 0, 128, 128);
  const e = t.createLinearGradient(8, 64, 120, 20);
  e.addColorStop(0, "rgba(255, 230, 163, 0.94)"), e.addColorStop(0.45, "rgba(120, 220, 232, 0.85)"), e.addColorStop(1, "rgba(61, 224, 168, 0.68)"), t.fillStyle = e, t.beginPath(), t.moveTo(8, 66), t.bezierCurveTo(20, 12, 108, 4, 118, 40), t.bezierCurveTo(124, 62, 74, 70, 54, 72), t.bezierCurveTo(96, 86, 84, 122, 42, 108), t.bezierCurveTo(18, 98, 12, 82, 8, 66), t.fill(), t.strokeStyle = "rgba(10, 28, 34, 0.55)", t.lineWidth = 2, t.stroke(), t.strokeStyle = "rgba(228, 245, 255, 0.65)", t.lineWidth = 1.4, t.beginPath(), t.moveTo(10, 66), t.quadraticCurveTo(64, 34, 108, 40), t.moveTo(12, 68), t.quadraticCurveTo(56, 56, 94, 58), t.moveTo(14, 70), t.quadraticCurveTo(46, 88, 66, 102), t.stroke();
  const n = new He(i);
  return n.colorSpace = Pe, n.needsUpdate = !0, n;
}
function Sg(i) {
  const t = document.createElement("canvas");
  t.width = 640, t.height = 400;
  const e = t.getContext("2d");
  e.fillStyle = "#070E18", e.fillRect(0, 0, 640, 400), e.fillStyle = "#0D1726", e.fillRect(0, 0, 640, 38);
  const n = ["DreamWorld.ts", "irisShader.glsl", "PortalRig.tsx"];
  e.fillStyle = "#3DE0A8", e.font = '600 15px "JetBrains Mono", monospace', e.fillText(`●  ${n[i % 3]}`, 20, 24);
  const s = [
    [
      ["const ", "#8885C9", "world = ", "#E4F5FF", "new ", "#8885C9", "DreamWorld({", "#FFE6A3"],
      ["  palette: ", "#78DCE8", "'midnight-emerald',", "#3DE0A8"],
      ["  nebula: ", "#78DCE8", "true, ", "#3DE0A8", "dither: ", "#78DCE8", "true,", "#3DE0A8"],
      ["  flowers: ", "#78DCE8", "3800, ", "#FFE6A3", "reactive: ", "#78DCE8", "true", "#3DE0A8"],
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
      ["  float nearFade = ", "#E4F5FF", "smoothstep(1.2, 3.2, dist);", "#3DE0A8"],
      ["  wp.y += ", "#E4F5FF", "uAscend * (18.0 + aSeed * 32.0);", "#FFE6A3"],
      ["  gl_FragColor = ", "#E4F5FF", "vec4(col, alpha * nearFade);", "#78DCE8"],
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
  e.font = '500 18px "JetBrains Mono", monospace', s[i % 3].forEach((o, a) => {
    const l = 84 + a * 30;
    e.fillStyle = "rgba(228,245,255,0.22)", e.fillText(String(a + 1).padStart(2, " "), 8, l);
    let c = 46;
    for (let h = 0; h < o.length; h += 2)
      e.fillStyle = o[h + 1] || "#E4F5FF", e.fillText(o[h], c, l), c += e.measureText(o[h]).width;
  }), e.strokeStyle = "rgba(61, 224, 168, 0.45)", e.lineWidth = 3, e.strokeRect(2, 2, 636, 396);
  const r = new He(t);
  return r.colorSpace = Pe, r.needsUpdate = !0, r;
}
function wg() {
  const i = new wh();
  i.background = new gt("#0C1E2E"), i.add(new z(new ze(20, 16, 12), new ie({ color: "#143044", side: 1 })));
  const t = new z(new Ne(18, 18), new ie({ color: "#9BD6EE", side: 2 }));
  t.position.set(0, 11, -8), t.rotation.x = Math.PI * 0.4, i.add(t);
  const e = new z(new Ne(24, 24), new ie({ color: "#1D6450", side: 2 }));
  e.position.set(0, -10, 0), e.rotation.x = -Math.PI * 0.5, i.add(e);
  const n = new z(new ze(3.2, 10, 10), new ie({ color: "#FFE6A3" }));
  n.position.set(10, 5, 8), i.add(n);
  const s = new z(new ze(2.6, 10, 10), new ie({ color: "#78DCE8" }));
  return s.position.set(-10, 4, -6), i.add(s), i;
}
function Eg(i) {
  return new Ce({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: i.clone().normalize() },
      uDeepSpace: { value: new gt("#040912") },
      uMidnight: { value: new gt("#0D2038") },
      uEmerald: { value: new gt("#195443") },
      uMoonlight: { value: new gt("#E4F5FF") },
      uCyan: { value: new gt("#78DCE8") },
      uJade: { value: new gt("#3DE0A8") },
      uGold: { value: new gt("#FFE6A3") },
      uSapphire: { value: new gt("#2E5EAA") },
      uAmber: { value: new gt("#D98F4E") },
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
      uniform float uTime, uFragmentRatio, uDesaturate;
      uniform vec3 uMoonDir, uDeepSpace, uMidnight, uEmerald, uMoonlight, uCyan, uJade, uGold, uSapphire, uAmber;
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
        col = mix(col, uDeepSpace * 0.85, smoothstep(0.68, 1.0, h));

        // Emerald-teal twilight horizon haze bridging Hero green eye
        float horizon = exp(-pow((dir.y - 0.04) * 5.2, 2.0));
        col += mix(uEmerald, uMidnight * 1.4, 0.35) * horizon * 0.62;

        // Subtle overhead Milky Way Nebula ribbon bridging warp-transition.mp4 palette!
        float bandCoord = dir.x * 0.68 - dir.y * 0.55 + dir.z * 0.38;
        float bandMask = exp(-bandCoord * bandCoord * 7.5) * smoothstep(-0.05, 0.3, dir.y);
        vec2 uvSky = vec2(dir.x + dir.z * 0.6, dir.y * 1.4);
        float n1 = fbm(uvSky * 2.6 + vec2(uTime * 0.004, -uTime * 0.003));
        float n2 = fbm(uvSky * 4.8 - vec2(uTime * 0.005, uTime * 0.006));
        float nDust = smoothstep(0.38, 0.86, n1);
        vec3 nebCol = mix(uSapphire, uJade, n2);
        nebCol = mix(nebCol, uAmber, smoothstep(0.6, 0.92, n1 * n2 * 1.65) * 0.55);
        col += nebCol * nDust * bandMask * (0.48 + uFragmentRatio * 0.16);

        // Soft upper veil shimmer
        float veil = smoothstep(0.45, 0.88, fbm(dir.xz / (abs(dir.y) + 0.45) * 1.5)) * smoothstep(0.04, 0.45, dir.y);
        col += mix(uJade * 0.35, uCyan * 0.5, n2) * veil * 0.16;

        // Moonlight & subtle warm corona
        float md = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonlight * pow(md, 14.0) * (0.24 + uFragmentRatio * 0.14);
        col += uCyan * pow(md, 5.2) * 0.1;
        col += uGold * pow(md, 22.0) * (0.05 + uFragmentRatio * 0.1);

        // Triangular screen-space dithering eliminates 8-bit concentric banding!
        float dither = (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 19.3) - 1.0) * 0.014;
        col += dither;

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum * 0.85), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  });
}
function bg() {
  return new Ce({
    transparent: !0,
    depthWrite: !1,
    fog: !1,
    uniforms: {
      uLightDir: { value: new T(0.68, 0.32, 0.65).normalize() },
      uLitColor: { value: new gt("#E4F5FF") },
      uAtmoColor: { value: new gt("#78DCE8") },
      uGoldTint: { value: new gt("#FFE6A3") },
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
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec3 n = normalize(vNormal); vec3 v = normalize(vViewPos); vec3 l = normalize(uLightDir);
        float crescent = smoothstep(-0.14, 0.44, dot(n, l));
        float swirl = noise(vec2(vUv.x * 12.0, vUv.y * 28.0)) * 0.14;
        float bands = sin((vUv.y + swirl * 0.3) * 44.0) * 0.1 + cos(vUv.y * 21.0 + swirl * 2.0) * 0.06 + 0.9;
        float rim = pow(1.0 - max(dot(n, v), 0.0), 3.6);
        vec3 lit = mix(uLitColor, uGoldTint, uFragmentRatio * 0.35 + swirl * 0.4) * bands;
        vec3 col = mix(vec3(0.02, 0.04, 0.09), lit, crescent) + uAtmoColor * rim * (0.28 + crescent * 0.65);
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.008;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(crescent * 0.96 + rim * 0.72 + 0.16, 0.0, 0.98));
      }
    `
    )
  });
}
function Tg() {
  return new Ce({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 }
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
      uniform float uTime; varying vec2 vUv;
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
        float swirl = a + r * 3.2 - uTime * 0.45;
        float n1 = noise(vec2(cos(swirl) * 2.6 + r * 2.0, sin(swirl) * 2.6 - uTime * 0.25));
        float n2 = noise(vec2(a * 5.0 - uTime * 0.3, r * 6.5));
        float filaments = smoothstep(0.25, 0.85, n1 * 0.6 + n2 * 0.4);
        vec3 deep = vec3(0.03, 0.08, 0.14);
        vec3 emerald = vec3(0.14, 0.68, 0.52);
        vec3 cyan = vec3(0.45, 0.85, 0.92);
        vec3 gold = vec3(1.0, 0.88, 0.62);
        vec3 col = mix(deep, emerald, filaments * smoothstep(0.98, 0.2, r));
        col = mix(col, cyan, smoothstep(0.55, 0.95, n2) * (1.0 - r) * 0.72);
        col += gold * exp(-r * r * 10.0) * (0.45 + 0.2 * sin(uTime * 1.4));
        // Subtle parallax star specks inside portal depth
        float st = smoothstep(0.986, 1.0, hash(floor(p * 26.0 + vec2(uTime * 0.05, 0.0))));
        col += vec3(0.9, 0.96, 1.0) * st * (1.0 - r * 0.7) * 0.65;
        gl_FragColor = vec4(col, smoothstep(1.0, 0.88, r));
      }
    `
    )
  });
}
function Ag() {
  return new Ce({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new gt("#B5EFE8") },
      uOpacity: { value: 0.052 }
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
function Cg() {
  return new Ce({
    transparent: !0,
    depthWrite: !1,
    side: 2,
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
        float n1 = noise(vec2(a * 5.2, r * 4.5 - uTime * 0.22));
        float n2 = noise(vec2(a * 11.0 + 3.1, r * 8.5 + uTime * 0.16));
        float fibers = 0.35 + 0.65 * (n1 * 0.62 + n2 * 0.38);
        float pupil = smoothstep(0.32, 0.14, r);
        float irisRing = smoothstep(0.18, 0.36, r) * smoothstep(0.96, 0.52, r);
        float goldRim = exp(-pow((r - 0.34) * 11.0, 2.0)) * 0.48;
        vec3 irisCol = mix(vec3(0.05, 0.26, 0.22), vec3(0.16, 0.68, 0.54), fibers);
        irisCol = mix(irisCol, vec3(0.36, 0.76, 0.84), smoothstep(0.58, 0.9, n1) * 0.45);
        vec3 col = mix(irisCol * irisRing * 0.95, vec3(0.015, 0.03, 0.045), pupil);
        col += vec3(0.95, 0.82, 0.52) * goldRim;
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.01;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        float alpha = clamp((irisRing * 0.92 + pupil * 0.96 + goldRim * 0.4) * smoothstep(1.0, 0.78, r), 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function Rg() {
  return new Ce({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new gt("#78DCE8") },
      uMoon: { value: new gt("#E4F5FF") }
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
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        // Organic irregular caustic water ripples (ZERO concentric cyan bullseye target!)
        float n1 = noise(p * 4.5 + vec2(uTime * 0.28, -uTime * 0.19));
        float n2 = noise(p * 7.8 - vec2(uTime * 0.22, uTime * 0.31));
        float caust = smoothstep(0.56, 0.92, n1 * 0.55 + n2 * 0.45);
        float edge = smoothstep(1.0, 0.18, r);
        float shimmer = 0.5 + 0.5 * sin(r * 10.0 - uTime * 2.2 + n1 * 3.8);
        vec3 col = mix(vec3(0.03, 0.13, 0.2), uCyan * 0.72, caust * 0.6 + shimmer * 0.14 * edge);
        col = mix(col, uMoon * 0.76, smoothstep(0.32, 0.0, r) * (0.28 + caust * 0.2));
        gl_FragColor = vec4(col, edge * 0.72);
      }
    `
    )
  });
}
function Pg(i) {
  const t = [
    new de(0, 0, -100, 0),
    new de(0, 0, -100, 0),
    new de(0, 0, -100, 0),
    new de(0, 0, -100, 0)
  ];
  return new Ce({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: i.clone().normalize() },
      uDeep: { value: new gt("#040A14") },
      uShallow: { value: new gt("#0D2733") },
      uCyan: { value: new gt("#78DCE8") },
      uMoon: { value: new gt("#E4F5FF") },
      uGold: { value: new gt("#FFE6A3") },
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
        col += uCyan * (caustic * 0.14 + abs(rippleSum) * 0.4);
        col += uMoon * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 10.0) * 0.18;
        col += mix(uMoon, uGold, 0.28) * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 56.0) * 1.1;
        float fog = smoothstep(85.0, 290.0, length(vWorldPos.xz - cameraPosition.xz));
        col = mix(col, vec3(0.05, 0.11, 0.17), fog);
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.008;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 0.94);
      }
    `
    ),
    transparent: !0
  });
}
function Dg() {
  return new Ce({
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new T(0, 0, 0) },
      uBaseColor: { value: new gt("#091B15") },
      uMidColor: { value: new gt("#195240") },
      uTipColor: { value: new gt("#42947E") },
      uMoonTip: { value: new gt("#B5EAD4") },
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
        float bend = pow(uv.y, 1.5);
        pos.x += (sin(uTime * 1.35 + instWorld.x * 0.36 + instWorld.z * 0.32 + aSeed * 6.28) * 0.15 + cos(uTime * 0.58 + instWorld.z * 0.18) * 0.07) * bend;
        pos.z += cos(uTime * 1.15 + instWorld.x * 0.34) * 0.09 * bend;
        // Soft natural droop outward so blades never look like vertical shark fins!
        pos.x += (aSeed - 0.5) * 0.24 * uv.y * uv.y;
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
        vec3 tip = mix(uTipColor, uMoonTip, step(0.58, vSeed) * 0.62);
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
function Lg() {
  return new Ce({
    transparent: !0,
    depthWrite: !1,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new T(0, 0, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uMaxPx: { value: window.innerWidth <= 640 ? 8 : 11.5 },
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
      varying vec3 vColor; varying float vGlow; varying float vNearFade;
      void main() {
        vColor = aColor;
        vec3 wp = position;
        float d = length(wp.xz - uPlayerPos.xz);
        float stepGlow = smoothstep(4.8, 0.9, d) * step(abs(wp.y - uPlayerPos.y), 2.8);
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aSeed * 23.0);
        vGlow = 0.48 + twinkle * 0.42 + stepGlow * 0.9 + uAscend * 0.85;
        wp.y += sin(uTime * 1.2 + aSeed * 15.0) * 0.025 + uAscend * uAscend * (14.0 + aSeed * 38.0);
        wp = mix(wp, vec3(0.0, 12.0, -45.0), uCollapse * uCollapse);
        vec4 mv = modelViewMatrix * vec4(wp, 1.0);
        float dist = max(1.2, -mv.z);
        vNearFade = smoothstep(1.6, 3.6, dist);
        gl_PointSize = clamp((aSize * (1.0 + stepGlow * 0.35) * 90.0 * uPixelRatio) / dist, 1.6, uMaxPx);
        gl_Position = projectionMatrix * mv;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uDesaturate; varying vec3 vColor; varying float vGlow; varying float vNearFade;
      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float core = exp(-r * r * 52.0);
        float halo = exp(-r * r * 12.0) * 0.36;
        vec3 col = mix(vColor, vec3(1.0), core * 0.52) * vGlow;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(core + halo, 0.0, 1.0) * 0.86 * vNearFade);
      }
    `
    )
  });
}
function Fg() {
  return new Ce({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new gt("#78DCE8") },
      uMoon: { value: new gt("#E4F5FF") },
      uDeep: { value: new gt("#0E2F42") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime; varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z += sin(vUv.y * 8.0 + uTime * 2.8) * 0.08 * (1.0 - vUv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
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
        vec2 s1 = vec2(vUv.x * 7.5, vUv.y * 2.2 + uTime * 1.45);
        vec2 s2 = vec2(vUv.x * 16.0 + 2.1, vUv.y * 4.4 + uTime * 2.35);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.84, 1.0, vUv.y);
        float foamBot = smoothstep(0.24, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
        vec3 col = mix(uDeep, uCyan * 0.9, smoothstep(0.18, 0.82, streak));
        col = mix(col, uMoon * 0.94, clamp(foamTop * 0.8 + foamBot * 0.65 + pow(streak, 2.6) * 0.28, 0.0, 0.92));
        float alpha = (0.36 + streak * 0.34) * smoothstep(1.0, 0.72, vUv.y) * smoothstep(0.0, 0.14, vUv.y) * edgeFade;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function Kr(i = "#E4F5FF", t = "rgba(120,220,232,0)") {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const n = e.getContext("2d"), s = n.createRadialGradient(64, 64, 2, 64, 64, 64);
  s.addColorStop(0, i), s.addColorStop(0.26, i + "AA"), s.addColorStop(0.58, t), s.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = s, n.fillRect(0, 0, 128, 128);
  const r = new He(e);
  return r.needsUpdate = !0, r;
}
const Oh = "pixelhaus_beyond_the_iris_v1", en = ["frag-origin", "frag-archive", "frag-waterfall", "frag-workshop", "frag-astronaut"], Ys = {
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
function Ig() {
  if (typeof window > "u") return "medium";
  const i = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return i || t <= 4 || e <= 4 ? "medium" : "high";
}
function Ug() {
  const i = {
    fragments: [],
    secretUnlocked: !1,
    secretSeen: !1,
    quality: Ig(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(Oh);
    if (!t) return i;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((r) => en.includes(r)))) : [], s = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : i.quality;
    return {
      fragments: n,
      secretUnlocked: !!(e.secretUnlocked || n.length >= en.length),
      secretSeen: !!e.secretSeen,
      quality: s,
      muted: !!e.muted,
      wishesSent: typeof e.wishesSent == "number" && e.wishesSent >= 0 ? e.wishesSent : 0,
      lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  } catch {
    return i;
  }
}
function Mi(i) {
  try {
    i.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(Oh, JSON.stringify(i));
  } catch {
  }
}
function Te(i) {
  return String(i).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const th = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>', eh = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>', Ng = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>', Bg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>', nh = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
function ih(i) {
  const n = 2 * Math.PI * 8.5, s = n / 5, r = 2.6;
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: 5 }, (a, l) => {
    const c = l < i, h = -l * s;
    return `<circle cx="12" cy="12" r="${8.5}" fill="none" stroke="${c ? "#78DCE8" : "rgba(228,245,255,0.22)"}" stroke-width="${c ? "2.2" : "1.4"}" stroke-dasharray="${(s - r).toFixed(2)} ${n.toFixed(2)}" stroke-dashoffset="${h.toFixed(2)}" stroke-linecap="round"/>`;
  }).join("")}<circle cx="12" cy="12" r="2.2" fill="${i >= 5 ? "#FFE6A3" : "#E4F5FF"}"/></svg>`;
}
class zg {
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
  constructor(t, e, n, s, r, o, a) {
    this.callbacks = a, this.assetBase = o, this.currentQuality = n, this.currentMuted = s, this.isTouch = (window.matchMedia?.("(pointer: coarse)").matches ?? !1) || window.innerWidth <= 768;
    const l = document.createElement("div");
    l.className = "bti-root", l.setAttribute("role", "region"), l.setAttribute("aria-label", "Beyond the Iris — 3D Dream World");
    const c = e.filter((d) => ["origin", "archive", "workshop", "wishing-well", "unknown", "hidden-grotto"].includes(d.id));
    l.innerHTML = `
      <canvas class="bti-canvas"></canvas>
      <div class="bti-grain" aria-hidden="true"></div>
      <div class="bti-vignette" aria-hidden="true"></div>
      <div class="bti-top-scrim" aria-hidden="true"></div>

      <div class="bti-arrival" aria-hidden="true" hidden>
        <div class="bti-arrival__text"></div>
        <canvas class="bti-arrival__canvas"></canvas>
      </div>

      <div class="bti-hud-top">
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" title="${s ? "Unmute Audio" : "Mute Audio"}" aria-label="${s ? "Unmute audio" : "Mute audio"}">${s ? eh : th}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" title="Iris Fragments" aria-label="Iris fragments collected (${r} of ${en.length})">
            ${ih(r)}
            <span class="bti-frag-count">${r}/${en.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map (M)" aria-label="Toggle celestial constellation map">${Ng}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" title="Atmosphere Settings" aria-label="Open dream world settings">${Bg}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${nh}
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
          <button type="button" class="bti-settings__toggle" data-act="mute-mirror">${s ? "Muted" : "Enabled"}</button>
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
            ${d.id !== "hidden-grotto" ? `<text x="${d.x}" y="${d.z + 11.5}" fill="rgba(228,245,255,0.78)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${Te(d.label.replace("The ", ""))}</text>` : ""}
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
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${nh}</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `, t.appendChild(l), this.el = l, this.canvas = l.querySelector(".bti-canvas"), this.curtain = l.querySelector(".bti-curtain"), this.hudTop = l.querySelector(".bti-hud-top"), this.reticle = l.querySelector(".bti-reticle"), this.promptBtn = l.querySelector(".bti-prompt"), this.promptText = l.querySelector(".bti-prompt__text"), this.controlsHint = l.querySelector(".bti-controls-hint"), this.lookHint = document.createElement("button"), this.lookHint.hidden = !0, this.zoneLabel = l.querySelector(".bti-zone-label"), this.zoneTitle = l.querySelector(".bti-zone-label__title"), this.zoneSub = l.querySelector(".bti-zone-label__sub"), this.toastEl = l.querySelector(".bti-toast"), this.muteBtn = l.querySelector('[data-act="mute"]'), this.fragBtn = l.querySelector('[data-act="fragments"]'), this.settingsEl = l.querySelector(".bti-settings"), this.mapEl = l.querySelector(".bti-map"), this.mapPlayer = l.querySelector(".bti-map-player"), this.mapCone = l.querySelector(".bti-map-cone"), this.mapFragsGroup = l.querySelector(".bti-map-frags"), this.touchLayer = l.querySelector(".bti-touch"), this.joystick = l.querySelector(".bti-joystick"), this.joystickKnob = l.querySelector(".bti-joystick__knob"), this.modalWrap = l.querySelector(".bti-modal-wrap"), this.modalBody = l.querySelector(".bti-modal__body"), this.arrivalLayer = l.querySelector(".bti-arrival"), this.arrivalText = l.querySelector(".bti-arrival__text"), this.arrivalCanvas = l.querySelector(".bti-arrival__canvas"), l.querySelector('[data-act="wake"]').addEventListener("click", () => this.callbacks.onWakeUp()), this.muteBtn.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="mute-mirror"]')?.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="map"]').addEventListener("click", () => this.toggleMap()), l.querySelector('[data-act="settings"]').addEventListener("click", () => this.toggleSettings()), l.querySelectorAll("[data-q]").forEach((d) => {
      d.addEventListener("click", () => {
        const f = d.getAttribute("data-q");
        this.callbacks.onSetQuality(f);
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
      const f = Array.from(this.modalWrap.querySelectorAll('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])')).filter((p) => !p.hasAttribute("disabled") && p.offsetParent !== null);
      if (!f.length) return;
      const v = f[0], g = f[f.length - 1];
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
      const s = this.arrivalCanvas.width = window.innerWidth, r = this.arrivalCanvas.height = window.innerHeight, o = this.arrivalCanvas.getContext("2d");
      if (!o) return;
      const a = Array.from({ length: 90 }, () => ({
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
        l = h, o.clearRect(0, 0, s, r);
        let d = 0;
        for (const f of a) {
          if (f.age += u, f.age >= f.life) continue;
          d++, f.x += f.vx * u, f.y += f.vy * u, f.vy -= 12 * u;
          const v = 1 - f.age / f.life;
          o.globalAlpha = v * 0.9, o.fillStyle = f.c, o.beginPath(), o.arc(f.x, f.y, f.r, 0, Math.PI * 2), o.fill();
        }
        o.globalAlpha = 1, d > 0 ? this.arrivalRaf = window.requestAnimationFrame(c) : this.arrivalLayer.hidden = !0;
      };
      this.arrivalRaf = window.requestAnimationFrame(c);
    }, 1850);
  }
  showSpawnControlsHint(t) {
    this.controlsHint.classList.toggle("is-visible", t && !this.isTouch);
  }
  setMuted(t) {
    this.currentMuted = t, this.muteBtn.innerHTML = t ? eh : th, this.muteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio");
    const e = this.el.querySelector('[data-act="mute-mirror"]');
    e && (e.textContent = t ? "Muted" : "Enabled");
  }
  setQuality(t) {
    this.currentQuality = t, this.el.querySelectorAll("[data-q]").forEach((e) => {
      e.classList.toggle("is-on", e.getAttribute("data-q") === t);
    });
  }
  setFragmentCount(t, e) {
    this.fragBtn.innerHTML = `${ih(t)}<span class="bti-frag-count">${t}/${en.length}</span>`, this.fragBtn.setAttribute("aria-label", `Iris fragments collected (${t} of ${en.length})`), this.fragBtn.onclick = () => this.showFragmentLog(e);
    const n = [
      { id: "frag-origin", x: -3.4, z: -3.8 },
      { id: "frag-archive", x: -55.5, z: -34 },
      { id: "frag-waterfall", x: -24, z: -57.5 },
      { id: "frag-workshop", x: 59.8, z: -24.2 },
      { id: "frag-astronaut", x: 48.3, z: -1.4 }
    ];
    this.mapFragsGroup.innerHTML = n.filter((s) => !e.includes(s.id)).map((s) => `<circle cx="${s.x}" cy="${s.z}" r="2.0" fill="#FFE6A3" opacity="0.92"/>`).join("");
  }
  setTargetInteractable(t) {
    const e = !!(t && !this.modalOpen);
    this.reticle.classList.toggle("is-active", e), this.promptBtn.hidden = !e, this.promptBtn.classList.toggle("is-visible", e);
    const n = this.el.querySelector('[data-touch="interact"]');
    n && (n.classList.toggle("is-idle", !e), n.disabled = !e), e && t && (this.promptText.textContent = t.prompt);
  }
  showZoneBanner(t) {
    !t || t.id === this.lastZoneId || (this.lastZoneId = t.id, t.id === "sanctuary" && (this.toastEl.classList.remove("is-visible"), this.toastTimer !== null && window.clearTimeout(this.toastTimer)), this.zoneTitle.textContent = t.label, this.zoneSub.textContent = t.subtitle, this.zoneLabel.classList.add("is-visible"), this.zoneLabel.classList.remove("is-settled"), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.zoneTimer = window.setTimeout(() => {
      this.zoneLabel.classList.add("is-settled");
    }, 3400));
  }
  updateMap(t, e, n) {
    this.mapPlayer.setAttribute("cx", t.toFixed(1)), this.mapPlayer.setAttribute("cy", e.toFixed(1));
    const s = 0.52, r = 14, o = t + -Math.sin(n + s) * r, a = e + -Math.cos(n + s) * r, l = t + -Math.sin(n - s) * r, c = e + -Math.cos(n - s) * r;
    Number.isFinite(o + c) && this.mapCone.setAttribute("d", `M ${t.toFixed(1)} ${e.toFixed(1)} L ${o.toFixed(1)} ${a.toFixed(1)} L ${l.toFixed(1)} ${c.toFixed(1)} Z`);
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
    const e = en.map((n) => {
      const s = Ys[n], r = t.includes(n);
      return `<div class="bti-list-item ${r ? "is-found" : ""}"><strong>${Te(s.name)} ${r ? "— Collected" : ""}</strong><span>${r ? "Resonating inside the Unknown Gate." : Te(s.clue)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Ring · ${t.length} of ${en.length}</div>
      <h2>Fragments of the Iris</h2>
      <p>Gather all five segments to awaken the seal behind <strong>The Unknown</strong>.</p>
      <div class="bti-list">${e}</div>
    `);
  }
  showOriginModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari", n = t?.brand?.name ?? "PixelhausGoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${Te(e)} — ${Te(n)}</h2>
      <p>Every path inside this dream world originates from <strong>${Te(n)}</strong>. I design and build custom websites, interactive leaderboards, and creator platforms where visual atmosphere meets crisp engineering.</p>
      <div class="bti-list">
        <div class="bti-list-item"><strong>Tagline</strong><span>${Te(t?.brand?.tagline ?? "Pixels That Hit Different.")}</span></div>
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
      <div class="bti-modal__eyebrow">Island 02 · The Archive · ${Te(t.category)}</div>
      <h2>${Te(t.title)}</h2>
      ${e ? `<img class="bti-modal__shot" src="${Te(n)}" alt="${Te(t.title)} preview">` : ""}
      <p>${Te(t.description)}</p>
      <ul class="bti-tags">${(t.tags || []).map((s) => `<li>${Te(s)}</li>`).join("")}</ul>
      <div class="bti-note"><strong>${Te(t.badge ?? "Concept Project")}:</strong> Interactive demonstration showcase from dakshit.xyz.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${Te(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website</a>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Return to Archive</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showWorkshopModal(t) {
    const e = (t?.services ?? []).map((s) => `<div class="bti-list-item"><strong>${Te(s.num)} · ${Te(s.title)}</strong><span>${Te(s.short)}</span></div>`).join(""), n = (t?.techStack ?? []).map((s) => `<li>${Te(s.name)}</li>`).join("");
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
    const e = t?.contact?.email ?? "dakshitunoffical@gmail.com", n = t?.contact?.instagram ?? "https://www.instagram.com/pixelhausgoat/", s = t?.contact?.instagramHandle ?? "@pixelhausgoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 04 · The Wishing Well</div>
      <h2>Send a Message to the Sky</h2>
      <p>Leave a thought or project brief. Opening your email draft or copying it releases a glowing star upward into the sky.</p>
      <div class="bti-note"><strong>Direct Delivery:</strong> No fake backend stores wishes. Your brief opens directly in your email client (<strong>${Te(e)}</strong>) or copies cleanly to your clipboard.</div>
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
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${Te(n)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${Te(s)}</a> on Instagram.</p>
    `);
    const r = () => {
      const o = this.modalBody.querySelector("#bti-wish-name").value.trim() || "Dreamer", a = this.modalBody.querySelector("#bti-wish-msg").value.trim();
      return { name: o, msg: a };
    };
    this.modalBody.querySelector("#bti-wish-mail")?.addEventListener("click", () => {
      const { name: o, msg: a } = r();
      if (a.length < 4) {
        this.showToast("Write a brief line before releasing your wish.");
        return;
      }
      this.callbacks.onWishAction("mailto", o, a);
    }), this.modalBody.querySelector("#bti-wish-copy")?.addEventListener("click", () => {
      const { name: o, msg: a } = r();
      if (a.length < 4) {
        this.showToast("Write a brief line before copying.");
        return;
      }
      this.callbacks.onWishAction("copy", o, a);
    });
  }
  showUnknownDoorModal(t) {
    const e = en.filter((n) => !t.includes(n));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Unknown</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${t.length} of ${en.length} segments burn dimly. Gather the remaining fragments to open the gate.</p>
      <div class="bti-list">
        ${e.map((n) => `<div class="bti-list-item"><strong>${Te(Ys[n].name)}</strong><span>${Te(Ys[n].clue)}</span></div>`).join("")}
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
      <div class="bti-note"><strong>— ${Te(e)} (PixelhausGoat)</strong><br/>Pixels That Hit Different.</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay in the Sanctuary</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  dispose() {
    window.cancelAnimationFrame(this.arrivalRaf), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.el.remove();
  }
}
function kn(i, t, e) {
  const n = document.createElement("canvas");
  n.width = i, n.height = t;
  const s = n.getContext("2d");
  e(s, i, t);
  const r = new He(n);
  return r.colorSpace = Pe, r.needsUpdate = !0, r;
}
function si(i, t, e, n, s = 10) {
  const r = new us(i, t, 1, s, !1), o = r.attributes.position, a = new T(), l = new T();
  for (let c = 0; c <= t; c++) {
    const h = c / t, u = e + (n - e) * Math.pow(h, 0.85) + (h < 0.14 ? (1 - h / 0.14) * e * 0.35 : 0);
    i.getPointAt(h, l);
    for (let d = 0; d <= s; d++) {
      const f = c * (s + 1) + d;
      a.fromBufferAttribute(o, f).sub(l).normalize().multiplyScalar(u).add(l), o.setXYZ(f, a.x, a.y, a.z);
    }
  }
  return r.computeVertexNormals(), r;
}
function sh(i, t) {
  const e = new pe(i, i * 0.85, 1.5, 48, 3);
  e.translate(0, -0.75, 0);
  const n = e.attributes.position;
  for (let s = 0; s < n.count; s++) {
    const r = n.getX(s), o = n.getY(s), a = n.getZ(s), l = Math.atan2(a, r), c = Math.hypot(r, a), h = Math.sin(l * 5 + t) * 0.068 + Math.cos(l * 9 - t * 1.4) * 0.036 + Math.sin(l * 13 + t * 0.7) * 0.016;
    if (c > 0.2 && (n.setX(s, r * (1 + h)), n.setZ(s, a * (1 + h))), o > -0.1) {
      const u = Math.min(1, c / i);
      n.setY(s, Math.cos(u * Math.PI * 0.5) * 0.35 + Math.sin(r * 0.2 + a * 0.16 + t) * 0.05 * u);
    }
  }
  return e.computeVertexNormals(), e;
}
function rh(i, t, e) {
  const n = new Vn(i * 0.88, t, 32, 8);
  n.rotateX(Math.PI), n.translate(0, -1.4 - t * 0.5, 0);
  const s = n.attributes.position;
  for (let r = 0; r < s.count; r++) {
    const o = s.getX(r), a = s.getY(r), l = s.getZ(r), c = Math.max(0, Math.min(1, (-a - 1.4) / t)), h = Math.atan2(l, o), u = (Math.sin(h * 4 + a * 0.3 + e) * 0.2 + Math.cos(h * 7 - a * 0.26 + e * 2.1) * 0.1 + Math.sin(h * 11 + e) * 0.04) * (1 - c * 0.58);
    s.setX(r, o * (1 + u)), s.setZ(r, l * (1 + u)), s.setY(r, a + Math.sin(c * Math.PI * 4 + e) * 0.42 * (1 - c));
  }
  return n.computeVertexNormals(), n;
}
function oh(i, t, e) {
  const s = new pe(i, i * 1.02, t, 128, 1, !0), r = s.attributes.position;
  for (let o = 0; o < r.count; o++) {
    const a = r.getY(o);
    if (a > 0) {
      const l = r.getX(o), c = r.getZ(o), h = Math.atan2(c, l), u = Math.sin(h * 5 + e) * 14 + Math.cos(h * 11 - e * 1.4) * 9 + Math.sin(h * 23 + e * 0.8) * 5.2 + Math.cos(h * 37 + e) * 2.6;
      r.setY(o, a + u);
    }
  }
  return s.computeVertexNormals(), s;
}
function _a(i, t, e = 3) {
  const n = e >= 3 ? 24 : 16, s = e >= 3 ? 18 : 12, r = new ze(i, n, s), o = r.attributes.position;
  for (let a = 0; a < o.count; a++) {
    const l = o.getX(a), c = o.getY(a), h = o.getZ(a), u = 1 + Math.sin(l * 1.4 + t) * 0.14 + Math.cos(c * 1.8 - t) * 0.1 + Math.sin(h * 1.5 + t * 2) * 0.12;
    o.setXYZ(a, l * u, c * u * 0.8, h * u);
  }
  return r.computeVertexNormals(), r;
}
function Qr(i, t, e, n = 0.06) {
  const s = new Lh(), r = i * 0.8, o = Math.PI * 2 / t;
  for (let c = 0; c < t; c++) {
    const h = c * o, u = h + o * 0.18, d = h + o * 0.34, f = h + o * 0.66, v = h + o * 0.82, g = Math.cos(h) * r, p = Math.sin(h) * r;
    c === 0 ? s.moveTo(g, p) : s.lineTo(g, p), s.lineTo(Math.cos(u) * r, Math.sin(u) * r), s.lineTo(Math.cos(d) * i, Math.sin(d) * i), s.lineTo(Math.cos(f) * i, Math.sin(f) * i), s.lineTo(Math.cos(v) * r, Math.sin(v) * r);
  }
  s.closePath();
  const a = new ao();
  a.absarc(0, 0, e, 0, Math.PI * 2, !0), s.holes.push(a);
  const l = new Na(s, { depth: n, bevelEnabled: !0, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2 });
  return l.center(), l;
}
function Og(i, t) {
  const e = new Ee(), n = t(new Me({ color: "#4E6275", emissive: "#0E2428", emissiveIntensity: 0.35, roughness: 0.26, metalness: 0.86 })), s = t(new Me({ color: "#DCE9F2", emissive: "#162832", emissiveIntensity: 0.22, roughness: 0.16, metalness: 0.96 })), r = t(new Me({ color: "#1B2229", roughness: 0.86, metalness: 0.08 })), o = t(new Me({ color: "#5A3A28", roughness: 0.8 })), a = i(new Ie(0.42, 0.038, 12, 36)), l = i(new Ie(0.382, 0.016, 10, 36)), c = i(new pe(0.04, 0.04, 0.1, 10));
  c.rotateX(Math.PI / 2), [-0.58, 0.58].forEach((U) => {
    const C = new Ee();
    C.position.set(U, 0.42, 0), C.add(new z(a, r)), C.add(new z(l, s)), C.add(new z(c, s));
    for (let D = 0; D < 8; D++) {
      const L = new z(i(new pe(8e-3, 8e-3, 0.76, 5)), s);
      L.rotation.z = D / 8 * Math.PI, C.add(L);
    }
    e.add(C);
  });
  const h = (U, C, D = 0.025, L = n) => {
    e.add(new z(i(new us(new Ch(U, C), 2, D, 8, !1)), L));
  }, u = new T(-0.58, 0.42, 0), d = new T(0.58, 0.42, 0), f = new T(-0.1, 0.34, 0), v = new T(-0.26, 0.94, 0), g = new T(0.38, 0.96, 0), p = new T(0.43, 0.82, 0);
  h(u, f, 0.02), h(u, v, 0.018), h(f, v, 0.026), h(f, p, 0.028), h(v, g, 0.024), h(p, g, 0.028), h(p, d, 0.02, s);
  const m = new T(0.41, 1.12, 0);
  h(g, m, 0.02, s);
  const w = new wn([
    new T(0.35, 1.11, -0.26),
    new T(0.42, 1.13, -0.14),
    m,
    new T(0.42, 1.13, 0.14),
    new T(0.35, 1.11, 0.26)
  ]);
  e.add(new z(i(new us(w, 14, 0.018, 8, !1)), s)), h(v, new T(-0.29, 1.06, 0), 0.018, s);
  const M = new z(i(new qt(0.24, 0.048, 0.13)), o);
  M.position.set(-0.31, 1.07, 0), e.add(M);
  const x = new z(i(new ze(0.056, 12, 10)), t(new ie({ color: "#FFE6A3" })));
  return x.position.set(0.48, 0.99, 0), e.add(x), e;
}
function kh(i, t, e, n, s, r, o) {
  const a = new wa(r, o, s), l = new Le(), c = new gt(), h = ["#194E3E", "#266D57", "#388570", "#63A896"];
  for (let u = 0; u < s; u++) {
    const d = Math.random() * Math.PI * 2, f = Math.pow(Math.random(), 0.65) * e, v = t + Math.cos(f / Math.max(0.1, e) * Math.PI * 0.5) * n + (Math.random() - 0.5) * 1.8;
    l.position.set(Math.cos(d) * f, v, Math.sin(d) * f), l.rotation.set((Math.random() - 0.5) * 1.15, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.75);
    const g = 0.85 + Math.random() * 0.95;
    l.scale.set(g * 1.15, g, g), l.updateMatrix(), a.setMatrixAt(u, l.matrix), c.set(h[u % h.length]), a.setColorAt(u, c);
  }
  return a.instanceMatrix.needsUpdate = !0, a.instanceColor && (a.instanceColor.needsUpdate = !0), i.add(a), a;
}
function kg(i, t, e, n, s, r, o) {
  const a = new Ee(), l = new wn([
    new T(0, -0.35, 0),
    new T(Math.sin(t) * 0.44, i * 0.34, Math.cos(t) * 0.3),
    new T(-Math.cos(t) * 0.46, i * 0.68, Math.sin(t * 2) * 0.34),
    new T(Math.sin(t * 1.4) * 0.22, i * 0.9, -Math.cos(t) * 0.16)
  ]);
  a.add(new z(r(si(l, 16, 0.46, 0.15, 10)), e));
  for (let c = 0; c < 5; c++) {
    const h = c / 5 * Math.PI * 2 + t, u = new wn([
      new T(Math.cos(h) * 0.08, 1, Math.sin(h) * 0.08),
      new T(Math.cos(h) * 0.62, 0.28, Math.sin(h) * 0.62),
      new T(Math.cos(h) * 1.38, -0.18, Math.sin(h) * 1.38)
    ]);
    a.add(new z(r(si(u, 8, 0.22, 0.04, 7)), e));
  }
  for (let c = 0; c < 4; c++) {
    const h = c / 4 * Math.PI * 2 + t * 1.3, u = new T(Math.cos(h) * (1.85 + c % 2 * 0.6), i * (0.82 + c % 2 * 0.08), Math.sin(h) * (1.85 + c % 2 * 0.5)), d = new wn([
      new T(Math.sin(t) * 0.1, i * 0.62, Math.cos(t) * 0.08),
      u.clone().multiplyScalar(0.55).setY(i * 0.77),
      u
    ]);
    a.add(new z(r(si(d, 8, 0.16, 0.03, 7)), e));
  }
  return kh(a, i * 0.85, 3.2, 1.8, o === "low" ? 18 : 30, n, s), a;
}
function Gg(i, t, e, n, s = "./") {
  const r = new Ee(), o = [], a = [], l = [], c = [], h = [], u = [], d = [], f = [], v = (_) => (u.push(_), _), g = (_) => (d.push(_), _), p = (_) => (f.push(_), _), m = pg(), w = vg(), M = mg(), x = gg(), U = _g(), C = xg();
  [m, w, M, x, U, C].forEach((_) => {
    v(_.map), v(_.normalMap), v(_.roughnessMap);
  });
  const D = v(Mg()), L = v(yg()), b = v(Kr("#E4F5FF", "rgba(120,220,232,0)")), S = v(Kr("#FFE6A3", "rgba(255,230,163,0)")), F = v(Kr("#78DCE8", "rgba(120,220,232,0)")), W = v(Kr("#3DE0A8", "rgba(61,224,168,0)")), H = v(
    kn(128, 128, (_, R, I) => {
      const G = _.createRadialGradient(R / 2, I / 2, 4, R / 2, I / 2, R / 2);
      G.addColorStop(0, "rgba(2, 5, 8, 0.72)"), G.addColorStop(0.55, "rgba(2, 5, 8, 0.34)"), G.addColorStop(1, "rgba(2, 5, 8, 0)"), _.fillStyle = G, _.fillRect(0, 0, R, I);
    })
  ), Y = new T(0.32, 0.34, -0.88).normalize(), nt = p(Eg(Y)), $ = p(bg()), ct = p(Pg(Y)), Z = p(Dg()), ft = p(Lg()), xt = p(Fg()), Rt = p(Rg()), Jt = p(Ag()), oe = p(Cg()), tt = p(Tg()), ht = p(new Me({
    color: "#D2DCE4",
    map: w.map,
    normalMap: w.normalMap,
    normalScale: new rt(0.75, 0.75),
    roughnessMap: w.roughnessMap,
    roughness: 0.78,
    metalness: 0.04,
    flatShading: !1
  })), It = p(new Me({
    color: "#95B5A9",
    map: U.map,
    normalMap: U.normalMap,
    normalScale: new rt(0.28, 0.28),
    roughnessMap: U.roughnessMap,
    roughness: 0.98,
    metalness: 0
  })), pt = p(new Me({
    color: "#CBD4DF",
    map: C.map,
    normalMap: C.normalMap,
    normalScale: new rt(0.55, 0.55),
    roughnessMap: C.roughnessMap,
    roughness: 0.95,
    metalness: 0
  })), Ot = p(new Me({
    color: "#B5B0A4",
    emissive: "#10241E",
    emissiveIntensity: 0.22,
    map: m.map,
    normalMap: m.normalMap,
    normalScale: new rt(0.85, 0.85),
    roughnessMap: m.roughnessMap,
    roughness: 0.94,
    metalness: 0.02
  })), Yt = g(new Ne(3.4, 3)), Ht = p(new Me({
    map: D,
    alphaTest: 0.28,
    side: 2,
    emissive: "#143D30",
    emissiveIntensity: 0.42,
    roughness: 0.88,
    metalness: 0
  })), ne = p(new Me({
    color: "#CBD6DF",
    map: x.map,
    normalMap: x.normalMap,
    normalScale: new rt(0.24, 0.24),
    roughnessMap: x.roughnessMap,
    roughness: 0.92,
    metalness: 0.04
  })), et = p(new Me({
    color: "#CCD6DF",
    map: M.map,
    normalMap: M.normalMap,
    normalScale: new rt(0.42, 0.42),
    roughnessMap: M.roughnessMap,
    roughness: 0.88,
    metalness: 0.05
  })), st = p(new Me({ color: "#293542", roughness: 0.32, metalness: 0.86 })), P = p(new Me({ color: "#3E3228", roughness: 0.9, metalness: 0.04 })), mt = p(new Me({
    color: "#EBD395",
    emissive: "#62502A",
    emissiveIntensity: 0.28,
    roughness: 0.26,
    metalness: 0.92
  })), at = p(new Me({ color: "#78DCE8", emissive: "#78DCE8", emissiveIntensity: 1.05, roughness: 0.22 })), vt = (_, R, I, G, J = G, Ct = 0.65) => {
    const St = new z(
      g(new Ne(G * 2, J * 2)),
      p(new ie({ map: H, transparent: !0, opacity: Ct, depthWrite: !1 }))
    );
    St.rotation.x = -Math.PI / 2, St.position.set(_, R + 0.04, I), r.add(St);
  };
  r.add(new Q0("#8DC7E2", "#1B4638", 1.18));
  const lt = new jc("#D2EEFF", 1.95);
  lt.position.set(42, 68, -110), t === "high" && (lt.castShadow = !0, lt.shadow.mapSize.set(2048, 2048), lt.shadow.camera.near = 20, lt.shadow.camera.far = 260, lt.shadow.camera.left = -80, lt.shadow.camera.right = 80, lt.shadow.camera.top = 80, lt.shadow.camera.bottom = -80, lt.shadow.bias = -5e-4, lt.shadow.normalBias = 0.04), r.add(lt);
  const Gt = new jc("#84C2D4", 0.56);
  Gt.position.set(-28, 32, 80), r.add(Gt), r.add(new z(g(new ze(360, 48, 32)), nt));
  const At = new z(g(new ze(36, 48, 36)), $);
  At.position.copy(Y.clone().multiplyScalar(252)).add(new T(-4, 28, 0)), At.renderOrder = -2, r.add(At);
  const A = new xi(
    p(new ii({ map: b, color: "#78DCE8", transparent: !0, opacity: 0.16, depthWrite: !1, fog: !1, blending: 2 }))
  );
  A.position.copy(At.position), A.scale.set(164, 164, 1), r.add(A);
  const y = t === "low" ? 1100 : t === "medium" ? 1850 : 2800, V = new Float32Array(y * 3), K = new Float32Array(y * 3), ot = new Float32Array(y * 3), Q = [new gt("#E4F5FF"), new gt("#FFE6A3"), new gt("#78DCE8"), new gt("#3DE0A8")];
  for (let _ = 0; _ < y; _++) {
    const R = Math.random() * Math.PI * 2, I = Math.acos(Math.random() * 0.88 + 0.08), G = 235 + Math.random() * 92, J = G * Math.sin(I) * Math.cos(R), Ct = G * Math.cos(I) + 12, St = G * Math.sin(I) * Math.sin(R);
    V[_ * 3] = K[_ * 3] = J, V[_ * 3 + 1] = K[_ * 3 + 1] = Ct, V[_ * 3 + 2] = K[_ * 3 + 2] = St;
    const Bt = Q[_ % Q.length];
    ot[_ * 3] = Bt.r, ot[_ * 3 + 1] = Bt.g, ot[_ * 3 + 2] = Bt.b;
  }
  const Ft = g(new be());
  Ft.setAttribute("position", new Re(V, 3)), Ft.setAttribute("color", new Re(ot, 3));
  const _t = new is(
    Ft,
    p(new rs({ size: 1.4, map: b, vertexColors: !0, transparent: !0, opacity: 0.92, depthWrite: !1, fog: !1, blending: 2 }))
  );
  r.add(_t);
  const Et = new Ee();
  Et.position.set(18, 88, -68), Et.rotation.x = 0.72;
  const te = [
    new T(-18, -6, 0),
    new T(-18, 6, 0),
    new T(-18, 6, 0),
    new T(-11, 6, 0),
    new T(-11, 6, 0),
    new T(-11, 1, 0),
    new T(-11, 1, 0),
    new T(-18, 1, 0),
    new T(-4, -6, 0),
    new T(-4, 6, 0),
    new T(3, -6, 0),
    new T(3, 6, 0),
    new T(-4, 0, 0),
    new T(3, 0, 0),
    new T(10, 0, 0),
    new T(16, 6, 0),
    new T(16, 6, 0),
    new T(22, 0, 0),
    new T(22, 0, 0),
    new T(16, -6, 0),
    new T(16, -6, 0),
    new T(10, 0, 0),
    new T(16, 2, 0),
    new T(16, -2, 0)
  ], ut = p(new bh({ color: "#78DCE8", transparent: !0, opacity: 0.25, fog: !1 }));
  Et.add(new x0(g(new be().setFromPoints(te)), ut)), Et.add(new is(g(new be().setFromPoints(te)), p(new rs({ size: 1.9, map: F, color: "#E4F5FF", transparent: !0, opacity: 0.85, depthWrite: !1, fog: !1, blending: 2 })))), r.add(Et);
  const Pt = [];
  for (let _ = 0; _ < 3; _++) {
    const R = new z(
      g(new pe(0.02, 0.2, 16, 6)),
      p(new ie({ color: _ === 1 ? "#FFE6A3" : "#E4F5FF", transparent: !0, opacity: 0, depthWrite: !1, fog: !1, blending: 2 }))
    );
    R.rotation.z = Math.PI * 0.36, r.add(R), Pt.push({ mesh: R, vel: new T(-44, -14, -10), timer: -1, delay: 4.5 + _ * 6.5 });
  }
  const Vt = new T(0, 32, -212), kt = new Ee();
  kt.position.copy(Vt);
  const Dt = p(new ie({ color: "#C2E4F0", transparent: !0, opacity: 0, fog: !0, depthWrite: !1 }));
  kt.add(new z(g(new ze(32, 48, 32)), Dt));
  const se = v(
    kn(512, 512, (_, R, I) => {
      const G = R / 2, J = I / 2, Ct = _.createRadialGradient(G, J, 18, G, J, 248);
      Ct.addColorStop(0, "rgba(3,6,9,0.96)"), Ct.addColorStop(0.24, "rgba(5,20,16,0.9)"), Ct.addColorStop(0.42, "rgba(42,188,142,0.72)"), Ct.addColorStop(0.68, "rgba(18,75,58,0.42)"), Ct.addColorStop(0.9, "rgba(8,25,38,0.1)"), Ct.addColorStop(1, "rgba(3,6,9,0)"), _.fillStyle = Ct, _.fillRect(0, 0, R, I);
    })
  ), jt = p(new ie({ map: se, transparent: !0, opacity: 0, fog: !0, depthWrite: !1 })), ge = new z(g(new gn(21, 96)), jt);
  ge.position.z = 31.2, kt.add(ge), kt.visible = !1, r.add(kt);
  const N = new z(g(new Ne(760, 760, 72, 72)), ct);
  N.rotation.x = -Math.PI / 2, N.position.y = -24, r.add(N);
  const Mt = new z(g(oh(265, 58, 2.3)), p(new ie({ color: "#091826", side: 1, transparent: !0, opacity: 0.85 })));
  Mt.position.y = -6;
  const j = new z(g(oh(225, 38, 7.1)), p(new ie({ color: "#0D262D", side: 1, transparent: !0, opacity: 0.65 })));
  j.position.y = -12, r.add(Mt, j), [
    { x: -112, y: 18, z: -148, s: 1.45 },
    { x: 118, y: 22, z: -158, s: 1.25 }
  ].forEach((_, R) => {
    const I = new Ee();
    I.position.set(_.x, _.y, _.z), I.add(new z(g(sh(14 * _.s, R + 12)), It)), I.add(new z(g(rh(14 * _.s, 28 * _.s, R + 19)), ht));
    const G = new z(g(new Ne(3.6 * _.s, 42)), xt);
    G.position.set(0, -21, 11.5 * _.s), G.lookAt(0, -21, 0), I.add(G), r.add(I);
  });
  const it = v(
    kn(256, 256, (_, R, I) => {
      const G = _.createRadialGradient(R / 2, I / 2, 16, R / 2, I / 2, R / 2);
      G.addColorStop(0, "rgba(136,184,204,0.28)"), G.addColorStop(0.5, "rgba(24,54,68,0.18)"), G.addColorStop(1, "rgba(4,9,18,0)"), _.fillStyle = G, _.fillRect(0, 0, R, I);
    })
  ), bt = [], Tt = t === "low" ? 28 : t === "medium" ? 50 : 72;
  for (let _ = 0; _ < Tt; _++) {
    const R = new xi(p(new ii({ map: it, color: _ % 3 === 0 ? "#78DCE8" : "#A9CADB", transparent: !0, opacity: 0.22 + Math.random() * 0.14, depthWrite: !1 }))), I = (Math.random() - 0.5) * 260, G = 36 + Math.random() * 44;
    R.position.set(I, -11.5 - Math.random() * 10, -30 + (Math.random() - 0.5) * 260), R.scale.set(G * 1.45, G * 0.48, 1), r.add(R), bt.push({ sprite: R, baseX: I, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }
  const Zt = new Ee();
  Zt.position.set(-72, -16.5, -88), Zt.rotation.set(-0.22, 0.55, 0.08);
  const we = p(new Me({ color: "#1F3142", roughness: 0.94, metalness: 0.02 })), Be = new z(g(new ze(11, 24, 18)), we);
  Be.scale.set(1, 0.65, 1.35);
  const le = new z(g(new Vn(2.6, 8, 8)), we);
  le.position.set(0, 6.2, 1.5), le.rotation.x = 0.2;
  const nn = new z(g(new qt(11, 2.2, 2.8)), we);
  nn.position.set(0, 4.8, -3.5);
  const on = new z(g(new ze(17, 18, 14)), we);
  on.scale.set(1.5, 0.45, 0.95), on.position.set(0, -3.5, -18), Zt.add(Be, le, nn, on), r.add(Zt);
  const an = (_, R, I, G = It) => {
    o.push(_);
    const J = new Ee();
    J.position.set(_.x, _.y, _.z);
    const Ct = new z(g(sh(_.radius, I)), G);
    Ct.receiveShadow = t === "high", J.add(Ct), J.add(new z(g(rh(_.radius, R, I)), ht));
    const St = Math.max(4, Math.min(8, Math.floor(_.radius * 0.4)));
    for (let Xt = 0; Xt < St; Xt++) {
      const k = Xt / St * Math.PI * 2 + I * 1.3, ee = _.radius * (0.62 + Math.random() * 0.24), fe = 2.6 + Math.random() * 4.8, Fe = new wn([
        new T(Math.cos(k) * ee, -1.1, Math.sin(k) * ee),
        new T(Math.cos(k) * (ee * 0.92), -1.1 - fe * 0.5, Math.sin(k) * (ee * 0.92)),
        new T(Math.cos(k + 0.08) * (ee * 0.85), -1.1 - fe, Math.sin(k + 0.08) * (ee * 0.85))
      ]);
      J.add(new z(g(si(Fe, 6, 0.09, 0.025, 5)), Ot));
    }
    r.add(J);
    const Bt = new T(_.x, 0, _.z);
    return Bt.lengthSq() > 0.1 && Bt.normalize(), a.push({ group: J, base: new T(_.x, _.y, _.z), dir: Bt }), J;
  }, oi = (_, R, I, G, J, Ct, St, Bt = 3.2, Xt = !0, k = "#2A3B48") => {
    const ee = J - R, fe = St - G, Fe = Math.hypot(ee, fe), Tn = (R + J) * 0.5, xn = (G + St) * 0.5, di = (I + Ct) * 0.5, zi = Math.atan2(-ee, -fe), qe = { id: _, cx: Tn, cz: xn, halfW: Bt * 0.5, halfL: Fe * 0.5, yaw: zi, yStart: I, yEnd: Ct, active: Xt };
    l.push(qe);
    const Rs = p(new Me({ color: k, map: x.map, emissive: "#14333C", emissiveIntensity: 0.24, roughness: 0.8, metalness: 0.12, transparent: !Xt, opacity: Xt ? 1 : 0 })), An = new z(g(new qt(Bt, 0.42, Fe + 0.35)), Rs);
    An.position.set(Tn, di - 0.21, xn), An.rotation.order = "YXZ", An.rotation.y = zi, An.rotation.x = Math.atan2(Ct - I, Fe);
    const Gl = new z(g(new qt(Bt + 0.05, 0.04, Fe * 0.86)), p(new ie({ color: "#78DCE8", transparent: !0, opacity: Xt ? 0.38 : 0.06 })));
    return Gl.position.y = 0.22, An.add(Gl), r.add(An), { mesh: An, slab: qe };
  }, Ke = (_, R, I, G, J, Ct, St, Bt, Xt = 3.2) => {
    for (let k = 0; k < Bt; k++) {
      const ee = k / Bt, fe = (k + 0.86) / Bt;
      oi(`${_}-${k}`, R + (J - R) * ee, I + (Ct - I) * ee, G + (St - G) * ee, R + (J - R) * fe, I + (Ct - I) * fe, G + (St - G) * fe, Xt);
    }
  }, Ci = (_, R, I, G = !1) => {
    const J = G ? "#FFE6A3" : "#A9F0E2", Ct = new z(g(new pe(0.032, 0.052, 0.78, 8)), st);
    Ct.position.set(_, R + 0.39, I);
    const St = new z(g(new Vn(0.18, 0.14, 6)), st);
    St.position.set(_, R + 0.98, I);
    const Bt = new z(g(new ze(0.088, 12, 10)), p(new ie({ color: J })));
    Bt.position.set(_, R + 0.82, I);
    const Xt = new xi(p(new ii({ map: G ? S : W, transparent: !0, opacity: 0.56, depthWrite: !1, blending: 2 })));
    Xt.position.set(_, R + 0.82, I), Xt.scale.set(0.8, 0.8, 1);
    const k = new z(g(new gn(1.4, 24)), p(new ie({ map: G ? S : W, transparent: !0, opacity: 0.24, depthWrite: !1, blending: 2 })));
    k.rotation.x = -Math.PI / 2, k.position.set(_, R + 0.05, I), vt(_, R, I, 0.38, 0.38, 0.58), r.add(Ct, St, Bt, Xt, k);
  }, tr = (_, R, I = 1) => {
    const G = new Ee(), J = _ === "frag-workshop" ? new Ua(0.4 * I, 0) : new Gn(0.42 * I, 0), Ct = new z(
      g(J),
      p(new ks({ color: "#E4F5FF", emissive: R, emissiveIntensity: 0.48, roughness: 0.08, metalness: 0.25, clearcoat: 1, transparent: !0, opacity: 0.9 }))
    );
    Ct.scale.set(0.66, 1.48, 0.66), _ === "frag-waterfall" && [-1, 1].forEach((fe) => {
      const Fe = new z(
        g(new Gn(0.24 * I, 0)),
        p(new ks({ color: "#CFEFF5", emissive: R, emissiveIntensity: 0.42, roughness: 0.1, clearcoat: 1, transparent: !0, opacity: 0.84 }))
      );
      Fe.scale.set(0.62, 1.5, 0.62), Fe.position.set(fe * 0.26 * I, -0.14 * I, 0.06), Fe.rotation.z = fe * -0.4, G.add(Fe);
    });
    const St = new z(g(new Gn(0.18 * I, 0)), p(new ie({ color: R }))), Bt = _ === "frag-waterfall" ? at : mt, Xt = new z(g(new Ie(0.76 * I, 0.022 * I, 10, 48)), Bt), k = new z(g(new Ie(0.95 * I, 0.015 * I, 10, 48)), _ === "frag-workshop" ? mt : at);
    k.rotation.x = _ === "frag-astronaut" ? Math.PI * 0.25 : Math.PI * 0.44, _ === "frag-workshop" && Xt.add(new z(g(Qr(0.76 * I, 14, 0.62 * I, 0.03)), mt));
    const ee = new xi(p(new ii({ map: _ === "frag-workshop" ? S : _ === "frag-origin" ? W : F, transparent: !0, opacity: 0.42, depthWrite: !1, blending: 2 })));
    return ee.scale.set(2.2 * I, 2.2 * I, 1), G.add(Ct, St, Xt, k, ee), { group: G, ringA: Xt, ringB: k };
  };
  an({ id: "origin", label: "The Origin", subtitle: "Identity & Ancient Tree", x: 0, y: 0, z: 0, radius: 22, color: "#3DE0A8" }, 18, 1.1);
  const vs = [];
  for (let _ = 0; _ < 8; _++) {
    const R = 15 - _ * 1.92, I = Math.sin(_ * 0.58) * 0.48;
    vs.push({ x: I, z: R });
    const G = new z(g(new pe(0.82 + _ % 2 * 0.14, 0.96 + _ % 2 * 0.14, 0.14, 14)), ne);
    G.scale.set(1.06 + _ % 3 * 0.06, 1, 0.86 + (_ + 1) % 3 * 0.07), G.rotation.y = _ * 1.1 % Math.PI, G.position.set(I, 0.34, R), G.receiveShadow = t === "high", r.add(G), vt(I, 0.27, R, 1.05, 0.92, 0.48), (_ === 1 || _ === 4 || _ === 6) && Ci(I + (_ === 4 ? -2.45 : 2.45), 0.28, R, _ === 4);
  }
  [
    { x: -6.2, z: 12, h: 7.4, s: 1.2 },
    { x: 6.2, z: 11.2, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 }
  ].forEach((_) => {
    const R = kg(_.h, _.s, Ot, Yt, Ht, g, t);
    R.position.set(_.x, 0.24, _.z), vt(_.x, 0.28, _.z, 2.2, 2.2, 0.56), r.add(R);
  });
  const Xn = Og(g, p);
  Xn.position.set(-3.15, 0.3, 11.4), Xn.rotation.set(0.14, 0.54, -0.04), r.add(Xn), vt(-3.15, 0.28, 11.4, 1.15, 0.55, 0.72);
  const _s = new dn("#FFE6A3", 2.4, 9, 1.5);
  _s.position.set(-2.3, 1.65, 12.1), r.add(_s);
  const ai = new dn("#78DCE8", 1.2, 7, 1.5);
  ai.position.set(-4.2, 1.4, 10.4), r.add(ai);
  const er = v(
    kn(512, 200, (_, R, I) => {
      _.clearRect(0, 0, R, I);
      const G = _.createLinearGradient(0, 0, 0, I);
      G.addColorStop(0, "rgba(10, 22, 28, 0.92)"), G.addColorStop(1, "rgba(5, 14, 18, 0.96)"), _.fillStyle = G, _.beginPath(), _.roundRect(10, 10, R - 20, I - 20, 10), _.fill(), _.strokeStyle = "rgba(120, 220, 232, 0.42)", _.lineWidth = 2, _.strokeRect(10, 10, R - 20, I - 20), _.strokeStyle = "rgba(255, 230, 163, 0.24)", _.lineWidth = 1, _.strokeRect(18, 18, R - 36, I - 36), _.fillStyle = "#E4F5FF", _.font = '500 22px "Space Grotesk", sans-serif', _.textAlign = "center", _.fillText("WELCOME TO THE WORLD", R / 2, 86), _.fillStyle = "#FFE6A3", _.font = '500 23px "Space Grotesk", sans-serif', _.fillText("BEHIND MY EYES", R / 2, 128);
    })
  ), li = new Ee();
  li.position.set(2.85, 0.3, 10.9), li.rotation.y = -0.34;
  const nr = new z(g(new qt(2.3, 0.9, 0.08)), st);
  nr.position.y = 1.48;
  const ir = new z(g(new Ne(2.22, 0.84)), p(new ie({ map: er, transparent: !0 })));
  ir.position.set(0, 1.48, 0.05);
  const xs = new z(g(new pe(0.036, 0.045, 1.45, 8)), st);
  xs.position.set(-0.92, 0.72, 0);
  const E = xs.clone();
  E.position.x = 0.92, li.add(nr, ir, xs, E), vt(2.85, 0.28, 10.9, 1.25, 0.55, 0.55), r.add(li);
  const B = new Ee();
  B.position.set(0, 0.22, -2.5);
  const X = new wn([
    new T(0, -0.55, 0),
    new T(0.38, 2.8, 0.24),
    new T(-0.28, 6.6, -0.18),
    new T(0.16, 9.4, 0.08)
  ]), q = new z(g(si(X, 24, 1.85, 0.72, 16)), Ot);
  q.castShadow = t === "high", B.add(q), vt(0, 0.14, -2.5, 5.2, 5.2, 0.68), c.push({ x: 0, z: -2.5, radius: 1.85, minY: 0, maxY: 13 });
  for (let _ = 0; _ < 7; _++) {
    const R = _ / 7 * Math.PI * 2, I = new wn([
      new T(Math.cos(R) * 0.55, 1.85, Math.sin(R) * 0.55),
      new T(Math.cos(R) * 2.8, 0.52, Math.sin(R) * 2.8),
      new T(Math.cos(R) * 5.2, -0.32, Math.sin(R) * 5.2)
    ]);
    B.add(new z(g(si(I, 12, 0.56, 0.09, 9)), Ot));
    const G = new wn([
      new T(Math.cos(R) * 0.22, 6.8, Math.sin(R) * 0.22),
      new T(Math.cos(R) * 2.6, 8.9 + _ % 2 * 0.8, Math.sin(R) * 2.6),
      new T(Math.cos(R) * 4.8, 10.6 + _ % 3 * 0.5, Math.sin(R) * 4.8)
    ]);
    B.add(new z(g(si(G, 12, 0.44, 0.08, 8)), Ot));
  }
  kh(B, 9.2, 8.8, 4.4, t === "low" ? 75 : t === "medium" ? 120 : 175, Yt, Ht);
  for (let _ = 0; _ < 3; _++) {
    const R = new z(g(new Ne(5.5 + _ * 2, 24)), Jt);
    R.position.set(-4 + _ * 4.2, 8.5, -1.5 + _ * 1.4), R.rotation.set(0.18, 0.35 - _ * 0.25, -0.34), B.add(R);
  }
  const O = t === "low" ? 120 : t === "medium" ? 240 : 380, dt = new Float32Array(O * 3), yt = new Float32Array(O * 3), Nt = [new gt("#FFE6A3"), new gt("#3DE0A8"), new gt("#E4F5FF")];
  for (let _ = 0; _ < O; _++) {
    const R = Math.random() * Math.PI * 2, I = 1.6 + Math.random() * 8.4;
    dt[_ * 3] = Math.cos(R) * I, dt[_ * 3 + 1] = 4.6 + Math.random() * 8.6, dt[_ * 3 + 2] = Math.sin(R) * I;
    const G = Nt[_ % 3];
    yt[_ * 3] = G.r, yt[_ * 3 + 1] = G.g, yt[_ * 3 + 2] = G.b;
  }
  const Ut = g(new be());
  Ut.setAttribute("position", new Re(dt, 3)), Ut.setAttribute("color", new Re(yt, 3));
  const $t = new is(Ut, p(new rs({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.85, depthWrite: !1, blending: 2 })));
  B.add($t);
  const Wt = new dn("#3DE0A8", 2.9, 30, 1.4);
  Wt.position.set(0, 6.2, 2.2), B.add(Wt), r.add(B), h.push({ id: "origin-tree", label: "The Ancient Tree", prompt: "Commune with The Origin", x: 0, y: 1.8, z: 1.5, radius: 6.2, type: "origin-tree", active: !0 });
  const Lt = new Ee();
  Lt.position.set(-11.4, 2.6, -2), Lt.rotation.y = 0.85, Lt.add(new z(g(new Ie(2.15, 0.16, 14, 56)), st)), Lt.add(new z(g(new Ie(2.02, 0.045, 10, 56)), mt)), Lt.add(new z(g(new gn(1.98, 56)), tt)), vt(-10.4, 0.28, -1.6, 2, 1, 0.52), r.add(Lt), h.push({ id: "alt-mirror", label: "The Memory Window", prompt: "Peer into the other dusk", x: -10.4, y: 1.8, z: -1.6, radius: 4.6, type: "mirror", active: !0 }), an({ id: "archive", label: "The Archive", subtitle: "Projects & Portals", x: -42, y: 3.5, z: -24, radius: 16.5, color: "#78DCE8" }, 15, 2.4), Ke("br-origin-archive", -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);
  const re = i?.projects ?? [], _e = new K0(), xe = [];
  re.forEach((_, R) => {
    const I = Math.max(re.length - 1, 1), G = Math.PI * 0.14 + R / I * Math.PI * 0.72, J = -42 - Math.cos(G) * 10.6, Ct = -24 - Math.sin(G) * 9.8;
    xe.push({ x: J, z: Ct });
    const St = 6.08 + R % 2 * 0.22, Bt = new Ee();
    Bt.position.set(J, St, Ct), Bt.lookAt(-38, St, -18);
    const Xt = _.accent || "#78DCE8";
    Bt.add(new z(g(new qt(5.12, 3.2, 0.16)), st)), Bt.add(new z(g(new qt(5, 3.08, 0.18)), p(new ie({ color: Xt, transparent: !0, opacity: 0.45 }))));
    const k = p(new ie({ color: "#101829" })), ee = _.desktopWebp || _.desktopFallback;
    ee && _e.load(ee.startsWith("http") ? ee : `${s}${ee}`, (qe) => {
      qe.colorSpace = Pe, qe.anisotropy = 4, k.map = qe, k.color.set("#FFFFFF"), k.needsUpdate = !0, u.push(qe);
    }, void 0, () => {
    });
    const fe = new z(g(new Ne(4.86, 2.94)), k);
    fe.position.z = 0.1, Bt.add(fe);
    const Fe = v(kn(512, 80, (qe, Rs, An) => {
      qe.fillStyle = "rgba(8,18,26,0.94)", qe.fillRect(0, 0, Rs, An), qe.strokeStyle = Xt, qe.lineWidth = 3, qe.strokeRect(2, 2, Rs - 4, An - 4), qe.fillStyle = "#E4F5FF", qe.font = '600 28px "Space Grotesk", sans-serif', qe.textAlign = "center", qe.fillText(_.title, Rs / 2, 50);
    }));
    Fe.anisotropy = 8;
    const Tn = new z(g(new Ne(3.2, 0.52)), p(new ie({ map: Fe })));
    Tn.position.set(0, -1.86, 0.14), Bt.add(Tn);
    const xn = new z(g(new pe(0.26, 0.58, 1.5, 14)), et);
    xn.position.set(0, -2.4, -0.2), Bt.add(xn);
    const di = new z(g(new qt(2.1, 0.14, 0.18)), st);
    di.position.set(0, -1.66, -0.14), Bt.add(di), r.add(Bt), vt(J, 3.85, Ct, 2.2, 1.2, 0.6);
    const zi = new z(g(new gn(3.2, 24)), p(new ie({ map: b, color: Xt, transparent: !0, opacity: 0.2, depthWrite: !1, blending: 2 })));
    zi.rotation.x = -Math.PI / 2, zi.position.set(J, 3.9, Ct), r.add(zi), h.push({ id: `proj-${_.id}`, label: _.title, prompt: `Inspect ${_.title}`, x: J, y: 4.5, z: Ct, radius: 4.8, type: "project", payload: { project: _ }, active: !0 });
  }), an({ id: "archive-spire", label: "Archive Spire", subtitle: "High Pedestal", x: -55.5, y: 7.4, z: -34, radius: 3.4, color: "#FFE6A3" }, 9, 4.1), Ke("br-archive-spire", -49.5, 3.8, -29.5, -53.8, 7.5, -32.8, 3, 2.4), an({ id: "workshop", label: "The Workshop", subtitle: "Creative Laboratory", x: 40, y: 2.5, z: -22, radius: 16, color: "#3DE0A8" }, 15, 3.7), Ke("br-origin-workshop", 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6), [-4.5, 0, 4.5].forEach((_, R) => {
    const I = v(Sg(R)), G = new z(g(new qt(3.85, 2.4, 0.1)), st);
    G.position.set(40 + _, 5.2 + (R === 1 ? 0.25 : 0), -25.6 + Math.abs(_) * 0.25), G.rotation.y = -_ * 0.09;
    const J = new z(g(new Ne(3.68, 2.24)), p(new ie({ map: I })));
    J.position.z = 0.06, G.add(J), r.add(G);
  });
  const We = new z(g(new qt(6.6, 0.16, 2.5)), p(new ks({ color: "#1B3440", roughness: 0.16, metalness: 0.58, transparent: !0, opacity: 0.88 })));
  We.position.set(40, 3.7, -21.8), r.add(We), [-2.35, 2.35].forEach((_) => {
    const R = new z(g(new qt(0.18, 1.15, 1.55)), st);
    R.position.set(40 + _, 3.1, -21.8), r.add(R);
    const I = new z(g(new qt(0.32, 0.1, 1.9)), et);
    I.position.set(40 + _, 2.56, -21.8), r.add(I);
  });
  const ce = new z(g(new qt(4.6, 0.1, 0.12)), mt);
  ce.position.set(40, 2.95, -21.8), r.add(ce), vt(40, 2.84, -21.8, 3.3, 1.4, 0.62), [-4.5, 0, 4.5].forEach((_) => {
    const R = new z(g(new pe(0.03, 0.08, 1.85, 8)), p(new ie({ color: "#3DE0A8", transparent: !0, opacity: 0.24, depthWrite: !1 })));
    R.position.set(40 + _, 4.55, -25.4 + Math.abs(_) * 0.25), r.add(R);
  });
  const zt = v(kn(512, 192, (_, R, I) => {
    _.fillStyle = "#0D1724", _.fillRect(0, 0, R, I);
    for (let G = 0; G < 5; G++) for (let J = 0; J < 14; J++)
      _.fillStyle = (G + J) % 7 === 0 ? "#3DE0A8" : (G + J) % 5 === 0 ? "#FFE6A3" : "#263848", _.fillRect(20 + J * 34, 22 + G * 30, 26, 22);
  })), pn = new z(g(new qt(4.6, 0.12, 1.75)), p(new Me({ map: zt, emissive: "#183C42", emissiveMap: zt, emissiveIntensity: 0.55, roughness: 0.42 })));
  pn.position.set(40, 3.85, -21.8), r.add(pn);
  const he = (i?.techStack ?? [
    { id: "react", name: "React", role: "UI" },
    { id: "ts", name: "TS", role: "Types" },
    { id: "css", name: "CSS3", role: "Motion" },
    { id: "js", name: "JS", role: "Core" },
    { id: "vite", name: "Vite", role: "Build" },
    { id: "git", name: "Git", role: "Ship" }
  ]).slice(0, 6);
  he.forEach((_, R) => {
    const I = (R - (he.length - 1) * 0.5) * 2.15, G = v(kn(220, 72, (Xt, k, ee) => {
      Xt.fillStyle = "rgba(8, 20, 30, 0.9)", Xt.beginPath(), Xt.roundRect(4, 4, k - 8, ee - 8, 12), Xt.fill(), Xt.strokeStyle = R % 2 ? "rgba(255,230,163,0.58)" : "rgba(61,224,168,0.58)", Xt.lineWidth = 2.5, Xt.stroke(), Xt.fillStyle = "#E4F5FF", Xt.font = '600 24px "Space Grotesk", sans-serif', Xt.textAlign = "center", Xt.fillText(_.name, k / 2, 44);
    })), J = 7.2, Ct = -25.7, St = new z(g(new Ne(1.78, 0.58)), p(new ie({ map: G, transparent: !0, side: 2 })));
    St.position.set(40 + I, J, Ct), r.add(St);
    const Bt = new z(
      g(new pe(0.012, 0.042, J - 6.45, 6)),
      p(new ie({ color: R % 2 ? "#FFE6A3" : "#3DE0A8", transparent: !0, opacity: 0.22, depthWrite: !1 }))
    );
    Bt.position.set(40 + I, 6.45 + (J - 6.45) * 0.5, Ct), r.add(Bt);
  }), h.push({ id: "workshop-console", label: "The Workshop", prompt: "Explore Skills & Services", x: 40, y: 3.4, z: -21.8, radius: 5.5, type: "workshop", active: !0 });
  const Ae = new Ee();
  Ae.position.set(56.5, 7.55, -26.5), Ae.rotation.y = -0.9;
  const qn = v(kn(512, 512, (_, R, I) => {
    const G = R / 2, J = I / 2, Ct = _.createRadialGradient(G, J, 40, G, J, 244);
    Ct.addColorStop(0, "#0C1826"), Ct.addColorStop(1, "#060D16"), _.fillStyle = Ct, _.beginPath(), _.arc(G, J, 242, 0, Math.PI * 2), _.fill(), _.strokeStyle = "rgba(235,211,149,0.52)", _.lineWidth = 3, _.beginPath(), _.arc(G, J, 212, 0, Math.PI * 2), _.stroke(), _.beginPath(), _.arc(G, J, 148, 0, Math.PI * 2), _.stroke();
    for (let St = 0; St < 60; St++) {
      const Bt = St / 60 * Math.PI * 2, Xt = St % 5 === 0 ? 196 : 204;
      _.strokeStyle = St % 5 === 0 ? "#FFE6A3" : "rgba(228,245,255,0.45)", _.lineWidth = St % 5 === 0 ? 3.5 : 1.5, _.beginPath(), _.moveTo(G + Math.cos(Bt) * Xt, J + Math.sin(Bt) * Xt), _.lineTo(G + Math.cos(Bt) * 212, J + Math.sin(Bt) * 212), _.stroke();
    }
    _.fillStyle = "#E4F5FF", _.font = "700 30px Georgia, serif", _.textAlign = "center", _.textBaseline = "middle", ["XII", "XI", "X", "IX", "VIII", "VII", "VI", "V", "IV", "III", "II", "I"].forEach((St, Bt) => {
      const Xt = Bt / 12 * Math.PI * 2 - Math.PI / 2;
      _.fillText(St, G + Math.cos(Xt) * 173, J + Math.sin(Xt) * 173);
    });
  }));
  Ae.add(new z(g(new gn(2.38, 48)), p(new ie({ map: qn, side: 2 })))), Ae.add(new z(g(new Ie(2.44, 0.14, 14, 56)), mt)), Ae.add(new z(g(new Ie(2.6, 0.06, 10, 56)), st));
  const $e = new z(g(new Ie(2.92, 0.032, 8, 56)), at);
  Ae.add($e);
  const ci = p(new Me({ color: "#C48A5A", emissive: "#3D2714", emissiveIntensity: 0.22, roughness: 0.28, metalness: 0.9 })), ve = new z(g(Qr(0.72, 16, 0.34, 0.06)), mt);
  ve.position.set(-0.56, -0.34, 0.05);
  const sn = new z(g(Qr(0.5, 12, 0.22, 0.06)), ci);
  sn.position.set(0.52, 0.42, 0.05);
  const Ln = new z(g(Qr(0.36, 10, 0.14, 0.06)), mt);
  Ln.position.set(0.68, -0.44, 0.05), Ae.add(ve, sn, Ln);
  const Xe = new z(g(new qt(0.085, 1.56, 0.05)), p(new ie({ color: "#FFE6A3" })));
  Xe.geometry.translate(0, 0.68, 0), Xe.position.z = 0.12;
  const ln = new z(g(new qt(0.115, 1.04, 0.05)), at);
  ln.geometry.translate(0, 0.44, 0), ln.position.z = 0.16;
  const cn = new z(g(new qt(0.032, 1.82, 0.03)), p(new ie({ color: "#FFBE6B" })));
  cn.geometry.translate(0, 0.72, 0), cn.position.z = 0.19, Ae.add(Xe, ln, cn), Ae.add(new z(g(new pe(0.11, 0.11, 0.24, 14)).rotateX(Math.PI / 2), mt));
  const Ms = new z(g(new gn(2.38, 48)), p(new ks({ color: "#D2EEFF", roughness: 0.08, metalness: 0.1, transparent: !0, opacity: 0.1, clearcoat: 1 })));
  Ms.position.z = 0.22, Ae.add(Ms);
  const ka = new dn("#FFE6A3", 2.1, 15, 1.5);
  ka.position.set(0, 0, 2.2), Ae.add(ka), r.add(Ae), h.push({ id: "backwards-clock", label: "Chrono-Reverse Dial", prompt: "Observe the backwards clock", x: 56.5, y: 5, z: -26.5, radius: 7.4, type: "clock", active: !0 }), an({ id: "workshop-spire", label: "Clock Spire", subtitle: "Floating Shard", x: 56.5, y: 4, z: -26.5, radius: 3.8, color: "#FFE6A3" }, 8, 5.2), oi("br-workshop-spire", 49.4, 2.86, -24.1, 52.85, 4.46, -25.45, 2.8, !0);
  const fo = new z(g(new qt(3.2, 0.45, 1.2)), et);
  fo.position.set(53.05, 4.35, -25.5), fo.rotation.y = -0.35, r.add(fo), an({ id: "wishing-well", label: "The Wishing Well", subtitle: "Send a Message to the Sky", x: 0, y: 1.5, z: -56, radius: 14, color: "#FFE6A3" }, 14, 6.3), Ke("br-origin-well", 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);
  const Yn = new Ee();
  Yn.position.set(0, 1.85, -56);
  const Ga = new z(g(new pe(2.55, 2.75, 1.55, 24)), et);
  Ga.position.y = 0.78;
  const Gh = g(new qt(0.68, 0.38, 0.42)), po = new wa(Gh, et, 48), sr = new Le();
  let Vh = 0;
  for (let _ = 0; _ < 2; _++)
    for (let I = 0; I < 24; I++) {
      const G = I / 24 * Math.PI * 2 + _ * (Math.PI / 24);
      sr.position.set(Math.cos(G) * 2.74, 0.3 + _ * 0.44, Math.sin(G) * 2.74), sr.rotation.set(0, -G + Math.PI / 2, 0), sr.updateMatrix(), po.setMatrixAt(Vh++, sr.matrix);
    }
  po.instanceMatrix.needsUpdate = !0;
  const mo = new z(g(new Ie(2.68, 0.28, 12, 36)), ne);
  mo.rotation.x = Math.PI / 2, mo.position.y = 1.58;
  const go = new z(g(new gn(2.5, 32)), Rt);
  go.rotation.x = -Math.PI / 2, go.position.y = 1.48;
  const vo = new z(g(new pe(0.08, 0.08, 5.2, 8)), P);
  vo.rotation.z = Math.PI / 2, vo.position.y = 4.55;
  const Va = new z(g(new pe(0.025, 0.025, 2, 6)), mt);
  Va.position.y = 3.55;
  const Ha = new z(g(new pe(0.32, 0.24, 0.48, 10)), P);
  Ha.position.y = 2.4;
  const Wa = new z(g(new pe(0.015, 0.015, 0.65, 6)), st);
  Wa.position.set(0, 4.18, 0.9);
  const Xa = new z(g(new Gn(0.18, 0)), p(new ie({ color: "#FFE6A3" })));
  Xa.position.set(0, 3.82, 0.9);
  const qa = new z(g(new Vn(0.24, 0.16, 6)), st);
  qa.position.set(0, 3.98, 0.9), Yn.add(Ga, po, mo, go, vo, Va, Ha, Wa, Xa, qa), [-2.5, 2.5].forEach((_) => {
    const R = new z(g(new qt(0.36, 3.7, 0.36)), P);
    R.position.set(_, 3.25, 0), Yn.add(R);
    const I = new z(g(new qt(0.18, 1.1, 0.18)), P);
    I.position.set(_ * 0.85, 4.25, 0), I.rotation.z = _ > 0 ? 0.68 : -0.68, Yn.add(I);
  });
  const Ya = new z(g(new Vn(4.05, 1.85, 6)), P);
  Ya.position.y = 5.45;
  const rr = new z(g(new Ie(3.88, 0.07, 6, 6)), mt);
  rr.rotation.x = Math.PI / 2, rr.rotation.z = Math.PI / 6, rr.position.y = 4.58, Yn.add(Ya, rr);
  const $a = new dn("#78DCE8", 2.8, 18, 1.4);
  $a.position.y = 2.4, Yn.add($a);
  const Za = new dn("#FFE6A3", 3.4, 22, 1.3);
  Za.position.set(0, 3.7, 1.2), Yn.add(Za), vt(0, 1.84, -56, 4.2, 4.2, 0.68), r.add(Yn);
  const Hh = v(kn(128, 128, (_, R, I) => {
    const G = _.createLinearGradient(0, I, 0, 0);
    G.addColorStop(0, "#FFAE42"), G.addColorStop(0.35, "#FFE08A"), G.addColorStop(1, "#FFF4CE"), _.fillStyle = G, _.fillRect(0, 0, R, I), _.strokeStyle = "rgba(130, 72, 24, 0.28)", _.lineWidth = 3;
    for (let J = 22; J < I; J += 22)
      _.beginPath(), _.moveTo(0, J), _.lineTo(R, J), _.stroke();
  })), Ja = [];
  for (let _ = 0; _ < 22; _++) {
    const R = new z(g(new pe(0.17, 0.12, 0.3, 12)), p(new ie({ map: Hh, transparent: !0, opacity: 0.9 }))), I = _ / 22 * Math.PI * 2, G = 5.6 + _ % 4 * 3.2, J = Math.cos(I) * G, Ct = -56 + Math.sin(I) * G;
    R.position.set(J, 3.8 + _ % 6 * 2.4, Ct), r.add(R), Ja.push({ mesh: R, baseX: J, baseZ: Ct, offset: _ * 1.15, speed: 0.42 + Math.random() * 0.45 });
  }
  c.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 }), h.push({ id: "wishing-well", label: "The Wishing Well", prompt: "Leave a wish (Email / Brief)", x: 0, y: 2.8, z: -56, radius: 5.5, type: "wishing-well", active: !0 }), an({ id: "waterfall-ledge", label: "Misty Waterfall", subtitle: "Something Hides Behind It", x: -24, y: 2, z: -48, radius: 9.2, color: "#78DCE8" }, 12, 7.8), Ke("br-origin-wf", -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3);
  const _o = new z(g(new Ie(5.1, 1.35, 18, 36, Math.PI)), ht);
  _o.position.set(-24, 2.1, -52.2), _o.scale.set(1.12, 1.08, 1.65), r.add(_o), [-30.2, -17.8].forEach((_, R) => {
    const I = new z(g(_a(2.6, 5.2 + R * 2.1, 3)), ht);
    I.scale.set(1.15, 1.35, 1.4), I.position.set(_, 3.6, -52.2), r.add(I);
  }), [-27.2, -24, -20.8].forEach((_, R) => {
    const I = new z(g(_a(2.1 + (R === 1 ? 0.5 : 0), 8.2 + R * 2.3, 3)), ht);
    I.scale.set(1.25, 0.58, 1.05), I.position.set(_, 7.6 + (R === 1 ? 0.35 : 0), -52.4), r.add(I);
  });
  const ja = t === "low" ? 60 : 120, or = new Float32Array(ja * 3);
  for (let _ = 0; _ < ja; _++)
    or[_ * 3] = -24 + (Math.random() - 0.5) * 9, or[_ * 3 + 1] = 2.2 + Math.random() * 5.2, or[_ * 3 + 2] = -49.5 + (Math.random() - 0.5) * 1.6;
  const Ka = g(new be());
  Ka.setAttribute("position", new Re(or, 3)), r.add(new is(Ka, p(new rs({ size: 0.28, map: F, color: "#E4F5FF", transparent: !0, opacity: 0.55, depthWrite: !1, blending: 2 }))));
  const Qa = new z(g(new Ne(9.6, 16.5, 8, 16)), xt);
  Qa.position.set(-24, -0.8, -50.1);
  const xo = new z(g(new Ne(7.2, 8.2, 6, 12)), xt);
  xo.position.set(-24, 3.6, -49.7), xo.rotation.y = 0.04;
  for (let _ = 0; _ < 4; _++) {
    const R = new xi(p(new ii({ map: F, transparent: !0, opacity: 0.36, depthWrite: !1, blending: 2 })));
    R.position.set(-26.8 + _ * 1.85, 2.6 + _ % 2 * 0.45, -49.4), R.scale.set(5.4, 3.4, 1), r.add(R);
  }
  const Mo = new z(g(new gn(5.6, 40)), Rt);
  Mo.rotation.x = -Math.PI / 2, Mo.position.set(-24, 2.38, -46.8), r.add(Qa, xo, Mo), an({ id: "hidden-grotto", label: "Hidden Grotto", subtitle: "Behind the Waterfall", x: -24, y: 2.1, z: -57.5, radius: 5.8, color: "#FFE6A3" }, 10, 8.5, ht), oi("wf-pass", -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, !0, "#253642");
  const tl = new dn("#3DE0A8", 5.2, 24, 1.25);
  tl.position.set(-24, 4.9, -56.2), r.add(tl);
  const el = new dn("#78DCE8", 2.6, 16, 1.3);
  el.position.set(-27.2, 4.2, -57.2), r.add(el);
  const nl = new dn("#3DE0A8", 2.4, 16, 1.3);
  nl.position.set(-20.8, 4.2, -57.2), r.add(nl);
  const yo = new z(
    g(new ze(6.6, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56)),
    p(new Me({ color: "#335B6A", emissive: "#143C4A", emissiveIntensity: 0.78, map: w.map, normalMap: w.normalMap, roughness: 0.62, side: 1 }))
  );
  yo.position.set(-24, 2, -57.5), yo.rotation.y = Math.PI * 0.5;
  for (let _ = 0; _ < 7; _++) {
    const R = _ / 7 * Math.PI * 2, I = 3.1, G = 2 + Math.sqrt(Math.max(0.5, 6.6 * 6.6 - I * I)), J = 0.95 + _ % 3 * 0.35, Ct = new z(g(new Vn(0.28 + _ % 2 * 0.12, J, 8)), ht);
    Ct.rotation.x = Math.PI, Ct.position.set(-24 + Math.cos(R) * I, G - J * 0.42, -57.5 + Math.sin(R) * I), r.add(Ct);
  }
  r.add(yo);
  const il = new z(g(new pe(0.85, 1.15, 0.55, 16)), et);
  il.position.set(-24, 2.58, -57.5), r.add(il), [
    { x: -26.4, z: -56.4, h: 0.65, r: 0.28, c: "#3DE0A8", tilt: 0.14 },
    { x: -26, z: -56.7, h: 0.38, r: 0.16, c: "#78DCE8", tilt: -0.18 },
    { x: -21.6, z: -56.6, h: 0.58, r: 0.24, c: "#78DCE8", tilt: -0.12 },
    { x: -22.1, z: -56.9, h: 0.34, r: 0.14, c: "#3DE0A8", tilt: 0.22 }
  ].forEach((_) => {
    const R = new wn([
      new T(0, 0, 0),
      new T(Math.sin(_.tilt) * _.h * 0.4, _.h * 0.5, 0),
      new T(Math.sin(_.tilt) * _.h * 0.85, _.h, 0)
    ]), I = new Ee();
    I.position.set(_.x, 2.32, _.z), I.add(new z(g(si(R, 6, _.r * 0.22, _.r * 0.12, 7)), p(new Me({ color: "#B4CFD8", roughness: 0.7 }))));
    const G = new z(g(new Vn(_.r, _.r * 0.58, 12, 1, !0)), p(new Me({ color: _.c, emissive: _.c, emissiveIntensity: 0.55, roughness: 0.4, side: 2 })));
    G.position.set(Math.sin(_.tilt) * _.h * 0.85, _.h + _.r * 0.18, 0), G.rotation.z = -_.tilt * 0.6;
    const J = new z(g(new gn(_.r * 0.94, 12)), p(new ie({ color: "#E4F5FF", transparent: !0, opacity: 0.5 })));
    J.rotation.x = Math.PI / 2, J.position.set(G.position.x, _.h + 0.04, 0), I.add(G, J), r.add(I), vt(_.x, 2.28, _.z, _.r * 1.4, _.r * 1.4, 0.5);
  }), an({ id: "unknown", label: "The Unknown", subtitle: "Sanctuary Behind the Mist", x: 0, y: 9.5, z: -108, radius: 17, color: "#78DCE8" }, 20, 9.2), Ke("br-well-unknown", 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);
  const So = [];
  for (let _ = 0; _ < 6; _++) {
    const R = _ / 6, I = (_ + 0.85) / 6;
    So.push({ ...oi(`quantum-${_}`, -46 + 12 * R, 4 + 5.7 * R, -38 - 58 * R, -46 + 12 * I, 4 + 5.7 * I, -38 - 58 * I, 3, !1, "#2E4354"), visibleAlpha: 0 });
  }
  const $n = new Ee();
  $n.position.set(0, 9.8, -108.5);
  const sl = new z(g(new qt(11.8, 0.32, 5.2)), et);
  sl.position.set(0, 0.16, 1.1);
  const rl = new z(g(new qt(10.6, 0.32, 4)), ne);
  rl.position.set(0, 0.48, 0.6);
  const wo = new z(g(new qt(1.65, 8.6, 1.65)), et);
  wo.position.set(-3.55, 4.5, 0);
  const ol = wo.clone();
  ol.position.x = 3.55;
  const Eo = new z(g(new qt(0.42, 8, 1.95)), st);
  Eo.position.set(-3.55, 4.5, 0.08);
  const al = Eo.clone();
  al.position.x = 3.55;
  const ll = new z(g(new qt(10.2, 1.65, 2)), et);
  ll.position.set(0, 8.65, 0);
  const cl = new z(g(new qt(11, 0.32, 2.55)), st);
  cl.position.set(0, 9.55, 0.05);
  const hl = new z(g(new qt(9.8, 0.12, 2.1)), mt);
  hl.position.set(0, 7.82, 0.05);
  const bo = new z(g(new qt(0.1, 7.6, 0.1)), at);
  bo.position.set(-2.74, 4.2, 0.88);
  const ul = bo.clone();
  ul.position.x = 2.74;
  const ar = new z(g(new qt(0.24, 7.4, 0.55)), mt);
  ar.position.set(0, 4.1, 0.12), $n.add(sl, rl, wo, ol, Eo, al, ll, cl, hl, bo, ul, ar), [-5.6, 5.6].forEach((_) => Ci(_, 9.8, -105.8, !0));
  const dl = p(new Me({ color: "#1B2C3E", emissive: "#0E2034", emissiveIntensity: 0.35, roughness: 0.5, metalness: 0.54 })), Ri = new z(g(new qt(2.78, 7.6, 0.52)), dl);
  Ri.position.set(-1.39, 4.1, 0);
  const Pi = new z(g(new qt(2.78, 7.6, 0.52)), dl);
  Pi.position.set(1.39, 4.1, 0), $n.add(Ri, Pi);
  const To = [];
  for (let _ = 0; _ < 5; _++) {
    const R = (_ - 2) * 1.48, I = new z(g(new Ie(0.36, 0.05, 8, 24)), mt);
    I.position.set(R, 8.65, 1.02), $n.add(I);
    const G = e.length > _, J = new z(
      g(new Gn(0.28, 1)),
      p(new Me({
        color: G ? "#3DE0A8" : "#0A1014",
        emissive: G ? "#3DE0A8" : "#000000",
        emissiveIntensity: G ? 2 : 0,
        roughness: G ? 0.16 : 0.9,
        metalness: G ? 0.2 : 0.04
      }))
    );
    J.position.set(R, 8.65, 1.06), $n.add(J), To.push(J);
  }
  const ys = new dn("#78DCE8", n ? 4.2 : 2.6, 32, 1.3);
  ys.position.set(0, 4.8, 4.2), $n.add(ys);
  for (let _ = 0; _ < 4; _++) {
    const R = new xi(p(new ii({ map: it, color: "#78DCE8", transparent: !0, opacity: 0.34, depthWrite: !1 })));
    R.position.set((_ - 1.5) * 4.2, 1.3, 2.5 + _ % 2 * 1.2), R.scale.set(10, 4, 1), $n.add(R);
  }
  r.add($n);
  const fl = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  n ? ar.visible = !1 : c.push(fl), h.push({ id: "unknown-door", label: "The Locked Iris Gate", prompt: "Inspect the 5-Socket Seal", x: 0, y: 11.2, z: -106.5, radius: 5.5, type: "unknown-door", active: !n });
  const En = new Ee();
  En.position.set(0, 9.8, -118);
  const pl = new z(g(new pe(5.2, 5.6, 0.45, 40)), et);
  pl.position.y = 0.22;
  const ml = new z(g(new pe(3.8, 4.2, 0.45, 40)), ne);
  ml.position.y = 0.65;
  const Di = 4.55;
  [-2.62, 2.62].forEach((_) => {
    const R = new z(g(new qt(0.28, 3.8, 0.38)), st);
    R.position.set(_, 2.75, 0);
    const I = new z(g(new qt(0.1, 3.4, 0.42)), mt);
    I.position.set(_, 2.75, 0);
    const G = new z(g(new pe(0.32, 0.44, 0.36, 10)), mt);
    G.position.set(_, 1, 0);
    const J = new z(g(new pe(0.24, 0.24, 0.32, 12)).rotateZ(Math.PI / 2), mt);
    J.position.set(_ * 0.94, Di, 0), En.add(R, I, G, J);
  });
  const gl = new z(g(new gn(2.15, 64)), oe);
  gl.position.y = Di;
  const Ao = new z(g(new Ie(2.18, 0.075, 12, 64)), mt);
  Ao.position.y = Di;
  const lr = new z(g(new Ie(2.44, 0.048, 12, 64)), at);
  lr.position.y = Di, lr.rotation.x = Math.PI * 0.42;
  const cr = new z(g(new Ie(2.7, 0.036, 10, 64)), mt);
  cr.position.y = Di, cr.rotation.y = Math.PI * 0.35;
  const vl = new dn("#3DE0A8", 2.8, 24, 1.4);
  vl.position.y = Di;
  const _l = new dn("#3DE0A8", 2.8, 14, 1.3);
  _l.position.set(0, 2.1, 0.4), En.add(_l);
  for (let _ = 0; _ < 4; _++) {
    const R = _ * (Math.PI * 0.5) + Math.PI * 0.25, I = Math.cos(R) * 5.9, G = Math.sin(R) * 5.9, J = 2.6 + _ % 2 * 0.8, Ct = new z(g(new qt(0.55, J, 0.55)), et);
    Ct.position.set(I, J * 0.5, G);
    const St = new z(g(new qt(0.72, 0.14, 0.72)), mt);
    St.position.set(I, J + 0.07, G);
    const Bt = new z(g(new pe(0.035, 0.06, 0.36, 8)), mt);
    Bt.position.set(I, J + 0.3, G);
    const Xt = new z(g(new Gn(0.18, 0)), p(new Me({ color: _ % 2 ? "#FFE6A3" : "#3DE0A8", emissive: _ % 2 ? "#FFE6A3" : "#3DE0A8", emissiveIntensity: 0.95, roughness: 0.12 })));
    Xt.scale.set(0.75, 1.35, 0.75), Xt.position.set(I, J + 0.56, G);
    const k = new z(g(new qt(0.08, 0.03, 1.15)), at);
    k.position.set(Math.cos(R) * 4.32, 0.46, Math.sin(R) * 4.32), k.rotation.y = -R + Math.PI / 2, En.add(Ct, St, Bt, Xt, k);
  }
  En.add(pl, ml, gl, Ao, lr, cr, vl), En.visible = n, r.add(En), h.push({ id: "sanctuary-core", label: "Heart of the Iris", prompt: "Awaken the Universe (Secret Ending)", x: 0, y: 11.4, z: -115.5, radius: 5.5, type: "sanctuary-core", active: n }), an({ id: "astronaut-ledge", label: "Outer Drift Ledge", subtitle: "Quiet Orbit", x: 46, y: 4.5, z: -2, radius: 5.4, color: "#78DCE8" }, 10, 10.4, pt), Ke("br-workshop-astro", 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);
  const Fn = new Ee();
  Fn.position.set(46.2, 7.6, -2);
  const Ss = p(new Me({ color: "#DAE4EE", roughness: 0.62, metalness: 0.14 })), hr = p(new Me({ color: "#394654", roughness: 0.55, metalness: 0.45 })), Wh = new z(g(new pe(0.46, 0.42, 1.05, 16)), Ss), xl = new z(g(new qt(0.56, 0.42, 0.16)), st);
  xl.position.set(0, 0.16, 0.42), ["#3DE0A8", "#FFE6A3", "#78DCE8"].forEach((_, R) => {
    const I = new z(g(new qt(0.08, 0.08, 0.04)), p(new ie({ color: _ })));
    I.position.set((R - 1) * 0.14, 0.22, 0.52), Fn.add(I);
  });
  const Ml = new z(g(new ze(0.48, 24, 20)), Ss);
  Ml.position.y = 0.96;
  const Co = new z(g(new Ie(0.43, 0.06, 10, 24)), mt);
  Co.rotation.x = Math.PI / 2, Co.position.y = 0.56;
  const Ro = new z(g(new ze(0.39, 24, 18)), p(new ks({ color: "#0A2230", roughness: 0.04, metalness: 0.96, clearcoat: 1, envMapIntensity: 2.2 })));
  Ro.position.set(0, 0.98, 0.24), Ro.scale.set(0.95, 0.78, 0.76);
  const yl = new z(g(new qt(0.76, 0.96, 0.46)), Ss);
  yl.position.set(0, 0.1, -0.52);
  const Sl = new z(g(new qt(0.62, 0.36, 0.5)), st);
  Sl.position.set(0, 0.28, -0.54);
  const wl = new z(g(new pe(0.015, 0.015, 0.92, 6)), st);
  wl.position.set(-0.28, 0.98, -0.52);
  const El = new z(g(new ze(0.07, 8, 8)), p(new ie({ color: "#FFE6A3" })));
  El.position.set(-0.28, 1.44, -0.52), [-1, 1].forEach((_) => {
    const R = new z(g(new ze(0.19, 14, 12)), hr);
    R.position.set(_ * 0.52, 0.38, 0);
    const I = new z(g(new as(0.115, 0.44, 6, 10)), Ss);
    I.position.set(_ * 0.65, 0.14, 0.14), I.rotation.set(0.3, 0, _ * -0.34);
    const G = new z(g(new Ie(0.11, 0.025, 8, 14)), mt);
    G.position.set(_ * 0.74, -0.06, 0.22), G.rotation.x = Math.PI / 2;
    const J = new z(g(new ze(0.12, 12, 10)), hr);
    J.position.set(_ * 0.75, -0.08, 0.23), Fn.add(G);
    const Ct = new z(g(new as(0.145, 0.5, 6, 10)), Ss);
    Ct.position.set(_ * 0.23, -0.82, 0.08 * _), Ct.rotation.x = _ * 0.16;
    const St = new z(g(new Ie(0.15, 0.03, 8, 18)), hr);
    St.position.set(_ * 0.23, -0.82, 0.08 * _), St.rotation.x = Math.PI / 2;
    const Bt = new z(g(new as(0.13, 0.18, 6, 10)).rotateX(Math.PI / 2), hr);
    Bt.position.set(_ * 0.23, -1.22, 0.14 + 0.08 * _), Fn.add(R, I, J, Ct, St, Bt);
  });
  const bl = new z(g(new pe(0.08, 0.14, 0.48, 8)), st);
  bl.position.set(44.1, 4.98, -1.35), r.add(bl);
  const Xh = new z(g(new us(new wn([
    new T(-0.3, -0.1, -0.35),
    new T(-1.05, -1.55, 0.18),
    new T(-1.65, -2.18, 0.48),
    new T(-2.1, -2.38, 0.65)
  ]), 18, 0.022, 6, !1)), mt), Po = new xi(p(new ii({ map: S, transparent: !0, opacity: 0.72, depthWrite: !1, blending: 2 })));
  Po.position.set(-0.28, 1.44, -0.52), Po.scale.set(0.65, 0.65, 1);
  const Tl = new dn("#78DCE8", 2.8, 14, 1.4);
  Tl.position.set(0.8, 1.4, 2.2), Fn.rotation.z = 0.08, Fn.add(Wh, xl, Ml, Co, Ro, yl, Sl, wl, El, Po, Xh, Tl), r.add(Fn), vt(46.2, 4.82, -2, 1.25, 1.25, 0.45), h.push({ id: "floating-astronaut", label: "The Drifting Astronaut", prompt: "Listen to the radio signal", x: 46.2, y: 6.2, z: -2, radius: 6.2, type: "astronaut", active: !0 });
  const In = [new T(14.2, 0.35, 6.2), new T(-15.5, 0.35, 7.4), new T(31, 2.8, -14.5)], Zn = new Ee();
  Zn.position.copy(In[0]), Zn.rotation.y = -0.85;
  const Al = new z(g(new qt(2.35, 3.8, 0.24)), mt);
  Al.position.y = 1.9;
  const Cl = new z(g(new qt(1.75, 3.3, 0.28)), st);
  Cl.position.y = 1.85, Zn.add(Al, Cl), r.add(Zn);
  const ws = { id: "shifting-door", label: "The Restless Door", prompt: "Step closer to the shifting door", x: In[0].x, y: In[0].y + 1.5, z: In[0].z, radius: 4, type: "shifting-door", active: !0 };
  h.push(ws);
  const qh = [
    { id: "frag-origin", x: -3.4, y: 1.9, z: -3.8, hex: "#3DE0A8" },
    { id: "frag-archive", x: -55.5, y: 9.2, z: -34, hex: "#78DCE8" },
    { id: "frag-waterfall", x: -24, y: 4.15, z: -57.5, hex: "#5AE8F5" },
    { id: "frag-workshop", x: 60.4, y: 5.8, z: -24.2, hex: "#FFE6A3" },
    { id: "frag-astronaut", x: 48.3, y: 6, z: -1.4, hex: "#3DE0A8" }
  ], Es = /* @__PURE__ */ new Map();
  qh.forEach((_) => {
    const R = e.includes(_.id), I = tr(_.id, _.hex, 0.88);
    I.group.position.set(_.x, _.y, _.z), I.group.visible = !R, r.add(I.group), Es.set(_.id, { id: _.id, group: I.group, ringA: I.ringA, ringB: I.ringB, baseY: _.y, collected: R }), h.push({ id: _.id, label: Ys[_.id]?.name ?? "Iris Fragment", prompt: `Collect ${Ys[_.id]?.name ?? "Iris Fragment"}`, x: _.x, y: _.y, z: _.z, radius: 3.5, type: "fragment", payload: { fragmentId: _.id }, active: !R });
  });
  const Rl = [];
  for (let _ = 0; _ < 24; _++) {
    const R = _ / 24 * Math.PI * 2 + _ * 0.45, I = 56 + Math.random() * 82;
    let G = Math.cos(R) * I, J = -36 + Math.sin(R) * I;
    Math.abs(G + 24) < 15 && J > -64 && J < -28 && (G += 22);
    const Ct = -6 + Math.random() * 28, St = new z(g(_a(0.9 + Math.random() * 1.7, _ * 1.7, 3)), ht);
    St.position.set(G, Ct, J), St.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), r.add(St), Rl.push({ mesh: St, baseY: Ct, phase: Math.random() * 6.28 });
  }
  const bs = t === "low" ? 2400 : t === "medium" ? 4800 : 8400, ur = g(new Ne(0.11, 0.54, 1, 3));
  ur.translate(0, 0.27, 0);
  const dr = ur.attributes.position;
  for (let _ = 0; _ < dr.count; _++) dr.setX(_, dr.getX(_) * (1 - dr.getY(_) / 0.54 * 0.85));
  const Pl = new Float32Array(bs);
  for (let _ = 0; _ < bs; _++) Pl[_] = Math.random();
  ur.setAttribute("aSeed", new Sa(Pl, 1));
  const fr = new wa(ur, Z, bs), Ts = new Le(), pr = new gt();
  let Do = 0;
  const mr = o.filter((_) => ["origin", "archive", "workshop", "wishing-well", "unknown"].includes(_.id)), Yh = Math.floor(bs / mr.length), $h = (_, R) => {
    for (const I of vs) if (Math.hypot(_ - I.x, R - I.z) < 1.25) return !0;
    for (const I of xe) if (Math.hypot(_ - I.x, R - I.z) < 4.5) return !0;
    return Math.hypot(_ - 40, R + 21.8) < 3.8 || Math.hypot(_ - 0, R + 56) < 3.6 || Math.hypot(_ - 0, R + 118) < 6.4 || Math.abs(_) < 5.2 && R < -105.5 && R > -110.8 || Math.hypot(_ - 0, R - 18.8) < 3.2 || Math.hypot(_ - 56.5, R + 26.5) < 2.8;
  };
  mr.forEach((_) => {
    for (let R = 0; R < Yh && Do < bs; R++) {
      const I = Math.random() * Math.PI * 2, G = Math.sqrt(Math.random()) * (_.radius - 1.3), J = _.x + Math.cos(I) * G, Ct = _.z + Math.sin(I) * G;
      if ($h(J, Ct)) continue;
      Ts.position.set(J, _.y + Math.cos(G / _.radius * Math.PI * 0.5) * 0.35, Ct), Ts.rotation.set(0, Math.random() * Math.PI, 0);
      const St = 0.65 + Math.random() * 0.72;
      Ts.scale.set(St, St, St), Ts.updateMatrix(), fr.setMatrixAt(Do++, Ts.matrix);
    }
  }), fr.count = Do, fr.instanceMatrix.needsUpdate = !0, r.add(fr);
  const Jn = t === "low" ? 1100 : t === "medium" ? 2400 : 3800, gr = new Float32Array(Jn * 3), vr = new Float32Array(Jn * 3), Dl = new Float32Array(Jn), Ll = new Float32Array(Jn), Fl = ["#FFE6A3", "#3DE0A8", "#78DCE8", "#E4F5FF"];
  let Ze = 0;
  const Il = (_, R, I, G, J) => {
    gr[Ze * 3] = _, gr[Ze * 3 + 1] = R, gr[Ze * 3 + 2] = I, pr.set(G), vr[Ze * 3] = pr.r, vr[Ze * 3 + 1] = pr.g, vr[Ze * 3 + 2] = pr.b, Dl[Ze] = Math.random(), Ll[Ze] = J, Ze++;
  }, Ul = Math.floor(Jn * 0.48);
  for (let _ = 0; _ < Ul && Ze < Jn; _++) {
    const R = 18 - Math.random() * 24, G = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.pow(Math.random(), 0.75) * 10.5), J = Math.min(1, Math.hypot(G, R) / 22);
    Il(G, Math.cos(J * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.16, R, Fl[_ % 4], 0.34 + Math.random() * 0.4);
  }
  mr.forEach((_) => {
    const R = Math.floor((Jn - Ul) / mr.length);
    for (let I = 0; I < R && Ze < Jn; I++) {
      const G = Math.random() * Math.PI * 2, J = 1.6 + Math.sqrt(Math.random()) * (_.radius - 2.2);
      Il(_.x + Math.cos(G) * J, _.y + Math.cos(J / _.radius * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.16, _.z + Math.sin(G) * J, Fl[(I + Ze) % 4], 0.34 + Math.random() * 0.38);
    }
  });
  const As = g(new be());
  As.setAttribute("position", new Re(gr.subarray(0, Ze * 3), 3)), As.setAttribute("aColor", new Re(vr.subarray(0, Ze * 3), 3)), As.setAttribute("aSeed", new Re(Dl.subarray(0, Ze), 1)), As.setAttribute("aSize", new Re(Ll.subarray(0, Ze), 1)), r.add(new is(As, ft));
  const Lo = g(new Ne(0.28, 0.28));
  Lo.translate(0.14, 0, 0);
  const Nl = [], Bl = t === "low" ? 12 : 20;
  for (let _ = 0; _ < Bl; _++) {
    const R = _ === 0, I = new Ee(), G = new z(g(new as(0.015, 0.12, 4, 6)).rotateX(Math.PI / 2), st), J = p(new ie({ map: L, color: R ? "#FFE6A3" : _ % 2 ? "#78DCE8" : "#3DE0A8", side: 2, transparent: !0, opacity: R ? 0.94 : 0.78, depthWrite: !1 })), Ct = new z(Lo, J), St = new z(Lo, J);
    St.scale.x = -1, I.add(G, St, Ct);
    const Bt = R ? new T(0.35, 2, 12.2) : _ > Bl * 0.65 ? new T((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new T((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    I.position.copy(Bt), r.add(I), Nl.push({ group: I, leftWing: St, rightWing: Ct, origin: Bt, pos: Bt.clone(), scatterVel: new T(), phase: Math.random() * 6.28, speed: 0.36 + Math.random() * 0.45, radius: 1.8 + Math.random() * 3.8, isGuide: R });
  }
  const Cs = t === "low" ? 75 : t === "medium" ? 140 : 210, _r = new Float32Array(Cs * 3), Li = new Float32Array(Cs * 3), xr = new Float32Array(Cs * 3);
  for (let _ = 0; _ < Cs; _++) {
    const R = (Math.random() - 0.5) * 110, I = 0.9 + Math.random() * 14, G = -34 + (Math.random() - 0.5) * 120;
    _r[_ * 3] = Li[_ * 3] = R, _r[_ * 3 + 1] = Li[_ * 3 + 1] = I, _r[_ * 3 + 2] = Li[_ * 3 + 2] = G;
    const J = _ % 2 === 0 ? new gt("#FFE6A3") : new gt("#3DE0A8");
    xr[_ * 3] = J.r, xr[_ * 3 + 1] = J.g, xr[_ * 3 + 2] = J.b;
  }
  const Mr = g(new be());
  Mr.setAttribute("position", new Re(_r, 3)), Mr.setAttribute("color", new Re(xr, 3)), r.add(new is(Mr, p(new rs({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.78, depthWrite: !1, blending: 2 }))));
  const zl = [], Zh = (_ = 1) => {
    for (let R = 0; R < Math.min(3, Math.max(1, _)); R++) {
      const I = new z(g(new Gn(0.36, 1)), p(new ie({ color: R % 2 ? "#FFE6A3" : "#E4F5FF" }))), G = new T(0, 3.6, -56), J = new T((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      I.position.copy(G), r.add(I), zl.push({ mesh: I, startPos: G, targetPos: J, progress: -R * 0.12, settled: !1 });
    }
  };
  let Fi = n ? 1 : 0, Ol = !1, hi = 0, Fo = 0, kl = 0, ui = e.length / 5, Ii = 0, Ui = 0, bn = 0;
  const Io = (_) => {
    ui = Math.max(0, Math.min(1, _)), nt.uniforms.uFragmentRatio.value = ui, $.uniforms.uFragmentRatio.value = ui, A.material.opacity = 0.14 + ui * 0.16;
  };
  Io(ui);
  const Jh = (_) => {
    const R = Es.get(_);
    R && (R.collected = !0, R.group.visible = !1);
    const I = h.find((J) => J.id === _);
    I && (I.active = !1);
    const G = Array.from(Es.values()).filter((J) => J.collected).length;
    Io(G / 5), Ii = 1, To.forEach((J, Ct) => {
      const St = Ct < G, Bt = J.material;
      Bt.emissiveIntensity = St ? 2 : 0, Bt.emissive.set(St ? "#3DE0A8" : "#000000"), Bt.color.set(St ? "#3DE0A8" : "#0A1014"), Bt.roughness = St ? 0.16 : 0.9;
    });
  }, jh = (_, R, I = 1) => {
    ct.uniforms.uRipples.value[Fo].set(_, R, kl, I), Fo = (Fo + 1) % 4;
  }, Kh = (_) => {
    const R = Math.max(0, Math.min(1, _));
    [nt, $, ct, Z, xt, ft, oe, tt].forEach((J) => {
      J.uniforms.uDesaturate && (J.uniforms.uDesaturate.value = R);
    }), ft.uniforms.uCollapse.value = R;
    const I = Ft.attributes.position, G = R * R;
    for (let J = 0; J < y; J++)
      I.setXYZ(J, K[J * 3] * (1 - G), K[J * 3 + 1] + (14 - K[J * 3 + 1]) * G, K[J * 3 + 2] + (-45 - K[J * 3 + 2]) * G);
    I.needsUpdate = !0;
  }, Qh = (_) => {
    bn = Math.max(0, Math.min(1, _)), ft.uniforms.uAscend.value = bn, kt.visible = bn > 0.01, a.forEach((R, I) => {
      if (I === 0) return;
      const G = bn * 18;
      R.group.position.set(R.base.x + R.dir.x * G, R.base.y + Math.sin(bn * Math.PI * 0.5 + I) * bn * 12, R.base.z + R.dir.z * G);
    }), Dt.opacity = bn * 0.92, jt.opacity = bn * 0.96, kt.scale.setScalar(1 + bn * 1.45);
  }, tu = (_ = !0) => {
    Ol = !0, En.visible = !0, ar.visible = !1;
    const R = c.indexOf(fl);
    R >= 0 && c.splice(R, 1);
    const I = h.find((J) => J.id === "unknown-door");
    I && (I.active = !1);
    const G = h.find((J) => J.id === "sanctuary-core");
    G && (G.active = !0), _ || (Fi = 1, Ri.visible = !1, Pi.visible = !1), ys.intensity = 4.2, ys.color.set("#3DE0A8");
  }, Ni = { group: Zn, interactable: ws, spotIdx: 0, cooldown: 0 }, Uo = new T(), Bi = new T();
  return {
    root: r,
    islands: o,
    slabs: l,
    colliders: c,
    interactables: h,
    grassMat: Z,
    skyMat: nt,
    oceanMat: ct,
    waterfallMat: xt,
    flowerMat: ft,
    fragments: Es,
    doorSockets: To,
    doorLeft: Ri,
    doorRight: Pi,
    sanctuaryGroup: En,
    quantumSteps: So,
    shiftingDoor: Ni,
    unknownGateLight: ys,
    giantEyeWorldPos: Vt,
    update: (_, R, I, G, J = 0) => {
      kl = _, [nt, ct, xt, Z, ft, Jt, oe, Rt, tt].forEach((k) => {
        k.uniforms.uTime && (k.uniforms.uTime.value = _);
      }), Z.uniforms.uPlayerPos.value.copy(I), ft.uniforms.uPlayerPos.value.copy(I), Ii > 0 ? (Ii = Math.max(0, Ii - R * 0.55), Wt.intensity = 2.9 + Ii * 3.8, lt.intensity = 1.95 + Ii * 0.85) : ui >= 1 ? (Wt.color.set("#A8FFE0"), Wt.intensity = 4.2 + Math.sin(_ * 1.1) * 0.45, lt.intensity = 2.3) : (Wt.color.set("#3DE0A8"), Wt.intensity = 2.9 + Math.sin(_ * 0.8) * 0.25, lt.intensity = 1.95 + ui * 0.35), _t.rotation.y = _ * 5e-3, ut.opacity = 0.2 + Math.sin(_ * 0.7) * 0.1, bn > 0.01 && kt.lookAt(I.x, Math.max(8, I.y), I.z);
      for (const k of bt) k.sprite.position.x = k.baseX + Math.sin(_ * 0.036 * k.speed + k.phase) * 14;
      for (const k of Ja) {
        const ee = (_ * k.speed + k.offset) % 18;
        k.mesh.position.set(k.baseX + Math.sin(_ * 0.65 + k.offset) * 0.7, 3 + ee, k.baseZ + Math.cos(_ * 0.55 + k.offset) * 0.7);
      }
      for (const k of Pt)
        k.delay -= R, k.delay <= 0 && k.timer < 0 && (k.timer = 1.5, k.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35)), k.timer >= 0 && (k.timer -= R, k.mesh.position.addScaledVector(k.vel, R), k.mesh.material.opacity = Math.sin(k.timer / 1.5 * Math.PI) * 0.85, k.timer < 0 && (k.mesh.material.opacity = 0, k.delay = 7 + Math.random() * 11));
      for (const k of Rl)
        k.mesh.position.y = k.baseY + Math.sin(_ * 0.48 + k.phase) * 0.65, k.mesh.rotation.y += R * 0.04;
      Xe.rotation.z = _ * 0.58, ln.rotation.z = _ * 0.075, cn.rotation.z = _ * 1.45, $e.rotation.z = -_ * 0.18, ve.rotation.z = _ * 0.55, sn.rotation.z = -_ * 0.85, Ln.rotation.z = _ * 1.1, Fn.position.y = 7.45 + Math.sin(_ * 0.72) * 0.45, Fn.rotation.y = -0.85 + Math.sin(_ * 0.24) * 0.26, En.visible && (Ao.rotation.z = _ * 0.42, lr.rotation.y = -_ * 0.35, cr.rotation.x = _ * 0.26);
      let Ct = 0;
      Es.forEach((k) => {
        k.collected || (k.group.position.y = k.baseY + Math.sin(_ * 2 + Ct++) * 0.2, k.group.rotation.y = _ * 0.88, k.ringA.rotation.x = _ * 1.35, k.ringB.rotation.z = -_ * 1.05);
      });
      for (const k of Nl) {
        if (k.isGuide) {
          Ui = Math.min(1, Ui + R * 0.08);
          const fe = 12.2 - Ui * 10.6, Fe = Math.sin(_ * 1.15) * 1.15 * (1 - Ui * 0.5), Tn = 1.9 + Math.sin(_ * 2.6) * 0.45 + Ui * 1.1;
          k.pos.lerp(Ui >= 1 ? new T(Math.cos(_ * 0.85) * 3.8, 3.2 + Math.sin(_ * 1.6) * 0.6, -2.5 + Math.sin(_ * 0.85) * 3.8) : new T(Fe, Tn, fe), Math.min(1, R * 3)), k.group.position.copy(k.pos), k.group.rotation.y = Math.atan2(I.x - k.pos.x, I.z - k.pos.z) + Math.PI;
        } else {
          const fe = _ * k.speed + k.phase, Fe = k.pos.x - I.x, Tn = k.pos.z - I.z, xn = Math.hypot(Fe, Tn);
          if (xn < 4.2 && xn > 0.05) {
            const di = (1 - xn / 4.2) * 14 * R;
            k.scatterVel.x += Fe / xn * di, k.scatterVel.z += Tn / xn * di, k.scatterVel.y += 4.2 * R;
          }
          k.scatterVel.multiplyScalar(Math.pow(0.25, R)), k.pos.x += (k.origin.x + Math.cos(fe) * k.radius - k.pos.x) * Math.min(1, R * 1.6) + k.scatterVel.x * R, k.pos.y += (k.origin.y + Math.sin(fe * 1.8) * 0.7 - k.pos.y) * Math.min(1, R * 1.6) + k.scatterVel.y * R, k.pos.z += (k.origin.z + Math.sin(fe * 0.7) * k.radius - k.pos.z) * Math.min(1, R * 1.6) + k.scatterVel.z * R, k.group.position.copy(k.pos), k.group.rotation.y = -fe;
        }
        const ee = Math.sin(_ * 15 + k.phase) * 0.9;
        k.leftWing.rotation.y = ee, k.rightWing.rotation.y = -ee;
      }
      const St = Mr.attributes.position, Bt = Math.max(0, Math.min(1, (J - 1.2) / 3.5));
      for (let k = 0; k < Cs; k++) {
        const ee = k * 3;
        if (k < 24 && Bt > 0.01) {
          const fe = _ * 0.55 + k * 2.39, Fe = 2 + k % 5 * 0.65;
          St.setXYZ(k, St.getX(k) + (I.x + Math.cos(fe) * Fe - St.getX(k)) * R * 1.5 * Bt, St.getY(k) + (I.y + 1.1 + Math.sin(_ * 1.4 + k) * 0.85 - St.getY(k)) * R * 1.5 * Bt, St.getZ(k) + (I.z + Math.sin(fe) * Fe - St.getZ(k)) * R * 1.5 * Bt);
        } else
          St.setXYZ(k, St.getX(k) + (Li[ee] + Math.sin(_ * 0.25 + k) * 1.6 - St.getX(k)) * R * 0.6, St.getY(k) + (Li[ee + 1] + Math.sin(_ * 0.4 + k * 1.7) * 0.7 - St.getY(k)) * R * 0.6, St.getZ(k) + (Li[ee + 2] + Math.cos(_ * 0.22 + k * 0.9) * 1.6 - St.getZ(k)) * R * 0.6);
      }
      St.needsUpdate = !0, $t.rotation.y = _ * 0.025, Uo.set(-Math.sin(G), 0, -Math.cos(G)).normalize();
      for (const k of So) {
        Bi.set(k.slab.cx - I.x, 0, k.slab.cz - I.z).normalize();
        const ee = Uo.dot(Bi) < 0.35 || Math.hypot(k.slab.cx - I.x, k.slab.cz - I.z) < 10;
        k.visibleAlpha += ((ee ? 1 : 0) - k.visibleAlpha) * Math.min(1, R * 4.5), k.slab.active = k.visibleAlpha > 0.3;
        const fe = k.mesh.material;
        fe.opacity = k.visibleAlpha, fe.transparent = k.visibleAlpha < 0.99, k.mesh.visible = k.visibleAlpha > 0.03;
      }
      Ni.cooldown = Math.max(0, Ni.cooldown - R), Bi.set(Zn.position.x - I.x, 0, Zn.position.z - I.z);
      const Xt = Bi.length();
      if (Xt > 1 && (Bi.divideScalar(Xt), Uo.dot(Bi) < -0.35 && Ni.cooldown <= 0 && Xt < 42 && (hi = (hi + 1) % In.length, Zn.position.copy(In[hi]), ws.x = In[hi].x, ws.y = In[hi].y + 1.5, ws.z = In[hi].z, Ni.spotIdx = hi, Ni.cooldown = 8)), Ol && Fi < 1) {
        Fi = Math.min(1, Fi + R * 0.42);
        const k = 1 - Math.pow(1 - Fi, 3);
        Ri.position.x = -1.39 - k * 3.1, Pi.position.x = 1.39 + k * 3.1, Fi >= 1 && (Ri.visible = !1, Pi.visible = !1);
      }
      for (const k of zl) {
        if (k.settled) {
          k.mesh.scale.setScalar(0.7 + Math.sin(_ * 2.5 + k.targetPos.x) * 0.25);
          continue;
        }
        if (k.progress += R * 0.24, k.progress < 0) continue;
        const ee = Math.min(1, k.progress), fe = 1 - Math.pow(1 - ee, 2.2);
        k.mesh.position.lerpVectors(k.startPos, k.targetPos, fe), k.mesh.position.x += Math.sin(ee * Math.PI * 3) * (1 - ee) * 2.8, ee >= 1 && (k.settled = !0);
      }
    },
    setFragmentCollected: Jh,
    setFragmentRatio: Io,
    triggerRipple: jh,
    setWakeProgress: Kh,
    setEndingProgress: Qh,
    unlockUnknownDoor: tu,
    launchWishStar: Zh,
    dispose: () => {
      d.forEach((_) => _.dispose()), f.forEach((_) => _.dispose()), u.forEach((_) => _.dispose());
    }
  };
}
class Vg {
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
  tmpPos = new T();
  lookFwd = new T();
  toItem = new T();
  boundKeyDown = (t) => this.onKeyDown(t);
  boundKeyUp = (t) => this.onKeyUp(t);
  boundResize = () => this.onResize();
  boundPointerLockChange = () => this.onPointerLockChange();
  boundMouseMove = (t) => this.onMouseMove(t);
  boundMouseUp = () => {
    this.isDragging = !1;
  };
  boundContextLost = (t) => {
    t.preventDefault(), !this.disposed && (this.opts.onFatalError?.("context-lost", "WebGL2 context lost"), this.dispose());
  };
  constructor(t) {
    this.opts = t, this.save = Ug(), typeof t.initialMuted == "boolean" && (this.save.muted = t.initialMuted), this.physics = new fg(), this.audio = new ug(this.save.muted), t.silentMount || (this.audio.init(), this.audio.playPortalWhoosh(!1)), this.player = {
      x: ss.x,
      y: ss.y,
      z: ss.z,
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
    }, this.scene = new wh(), this.scene.fog = new Da("#0A1826", 72e-4), this.camera = new fn(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 480), this.camera.rotation.order = "YXZ", this.world = Gg(t.config, this.save.quality, this.save.fragments, this.save.secretUnlocked, t.assetBase ?? "./"), this.scene.add(this.world.root), this.physics.islands = this.world.islands, this.physics.slabs = this.world.slabs, this.physics.colliders = this.world.colliders, this.ui = new zg(
      document.body,
      this.world.islands,
      this.save.quality,
      this.save.muted,
      this.save.fragments.length,
      t.assetBase ?? "./",
      {
        onWakeUp: () => this.wakeUp(),
        onToggleMute: () => this.toggleMute(),
        onSetQuality: (o) => this.setQuality(o),
        onResetProgress: () => this.resetProgress(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (o, a, l) => this.handleWishAction(o, a, l),
        onModalToggle: (o) => {
          o && document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.();
        },
        onRequestLook: () => this.requestPointerLook()
      }
    ), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), t.silentMount && this.ui.el.classList.add("is-silent-prep");
    try {
      this.renderer = new p0({
        canvas: this.ui.canvas,
        antialias: this.save.quality !== "low",
        powerPreference: "high-performance"
      });
    } catch (o) {
      throw this.world.dispose(), this.audio.dispose(), this.ui.dispose(), o;
    }
    this.ui.canvas.addEventListener("webglcontextlost", this.boundContextLost, !1), this.renderer.toneMapping = 4, this.renderer.toneMappingExposure = 1.24;
    const e = this.renderer.getContext(), n = e.getExtension("WEBGL_debug_renderer_info"), s = n ? String(e.getParameter(n.UNMASKED_RENDERER_WEBGL) || "") : "", r = /swiftshader|llvmpipe|software/i.test(s);
    try {
      const o = new Ma(this.renderer), a = wg();
      this.envRT = o.fromScene(a, 0.04), this.scene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.85, o.dispose();
    } catch {
    }
    this.save.quality === "high" && !r && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), r || this.setupPostProcessing(), this.onResize(), this.bindEvents(), this.camera.position.set(this.player.x, this.player.y + eo, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch, this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), t.silentMount || this.presentWorld(), window.__IRIS_WORLD__ = {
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
      teleport: (o, a, l, c = 0, h = 0) => {
        this.player.x = o, this.player.y = a, this.player.z = l, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.yaw = c, this.player.pitch = h;
      },
      collectAll: () => en.forEach((o) => this.collectFragment(o)),
      triggerSecretEnding: () => this.startSecretEnding()
    }, this.lastFrameTime = performance.now(), this.rafId = window.requestAnimationFrame((o) => this.loop(o));
  }
  presentWorld() {
    this.presented || this.disposed || (this.presented = !0, this.ui.el.classList.remove("is-silent-prep"), this.audio.init(), this.ui.revealScene(), this.ui.setArrivalHidden(!0), this.ui.playArrivalTitle("You've finally arrived.", !!this.opts.reducedMotion), this.arrivalTimer = window.setTimeout(() => {
      this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.world.islands[0] ?? null);
    }, this.opts.reducedMotion ? 600 : 3e3), this.clockHintTimer = window.setTimeout(() => {
      !this.hasMoved && !this.disposed && this.ui.showSpawnControlsHint(!0);
    }, this.opts.reducedMotion ? 1100 : 3600));
  }
  setMuted(t) {
    this.save.muted = !!t, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Mi(this.save);
  }
  startSecretEnding() {
    this.disposed || this.secretEnding || this.wakingUp || (this.secretEnding = !0, this.endingStart = performance.now(), this.save.secretSeen = !0, Mi(this.save), window.__IRIS_MARK_AWAKENED__?.(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.showSpawnControlsHint(!1), this.audio.fadeToSilence(4.5), this.ui.playArrivalTitle("Everything lived behind this eye.", !!this.opts.reducedMotion));
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new _n(window.innerWidth, window.innerHeight, {
      type: 1016
    }), e = new lg(this.renderer, t);
    e.addPass(new cg(this.scene, this.camera));
    const n = new ds(
      new rt(window.innerWidth, window.innerHeight),
      this.save.quality === "high" ? 0.28 : 0.18,
      0.42,
      1.05
    );
    e.addPass(n), this.composer = e, this.bloomPass = n;
  }
  getMaxDpr() {
    return this.save.quality === "low" ? 1 : this.save.quality === "medium" ? 1.35 : Math.min(window.devicePixelRatio || 1, 1.85);
  }
  onResize() {
    const t = window.innerWidth, e = Math.max(window.innerHeight, 1), n = t / e;
    this.baseFov = n < 1 ? Math.min(88, Math.max(72, Math.round(2 * Math.atan(Math.tan(44 * Math.PI / 180) / n) * 180 / Math.PI))) : 68, this.camera.aspect = n, this.camera.fov = this.baseFov, this.camera.updateProjectionMatrix();
    const s = Math.max(0.7, this.getMaxDpr() * this.dprScale);
    this.renderer.setPixelRatio(s), this.renderer.setSize(t, e, !1), this.composer?.setSize(t, e), this.bloomPass?.setSize(t, e), this.world.flowerMat.uniforms.uPixelRatio && (this.world.flowerMat.uniforms.uPixelRatio.value = Math.min(s, 2)), this.world.flowerMat.uniforms.uMaxPx && (this.world.flowerMat.uniforms.uMaxPx.value = t <= 640 ? 8 : 11.5), this.ui.updateResponsiveUI();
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
    }), window.addEventListener("mouseup", this.boundMouseUp), t.addEventListener("dblclick", () => this.requestPointerLook());
    let e = null, n = 0, s = 0;
    t.addEventListener("touchstart", (c) => {
      if (this.ui.isModalOpen()) return;
      this.audio.init(), this.ui.enableTouchMode();
      const h = c.changedTouches[0];
      h && (e = h.identifier, n = h.clientX, s = h.clientY);
    }, { passive: !0 }), t.addEventListener("touchmove", (c) => {
      if (!(e === null || this.ui.isModalOpen()))
        for (let h = 0; h < c.changedTouches.length; h++) {
          const u = c.changedTouches[h];
          u.identifier === e && (this.player.yaw -= (u.clientX - n) * 45e-4, this.player.pitch = Math.max(-1.25, Math.min(1.25, this.player.pitch - (u.clientY - s) * 4e-3)), n = u.clientX, s = u.clientY, this.markMoved());
        }
    }, { passive: !0 });
    const r = () => {
      e = null;
    };
    t.addEventListener("touchend", r, { passive: !0 }), t.addEventListener("touchcancel", r, { passive: !0 });
    let o = null, a = { x: 0, y: 0 };
    this.ui.joystick.addEventListener("touchstart", (c) => {
      this.audio.init();
      const h = this.ui.joystick.getBoundingClientRect();
      a = { x: h.left + h.width / 2, y: h.top + h.height / 2 }, o = c.changedTouches[0]?.identifier ?? null;
    }, { passive: !0 }), this.ui.joystick.addEventListener("touchmove", (c) => {
      for (let h = 0; h < c.changedTouches.length; h++) {
        const u = c.changedTouches[h];
        if (u.identifier === o) {
          const d = Math.max(-40, Math.min(40, u.clientX - a.x)), f = Math.max(-40, Math.min(40, u.clientY - a.y));
          this.ui.joystickKnob.style.transform = `translate(${d}px, ${f}px)`, this.joyVec.x = d / 40, this.joyVec.y = -f / 40, this.markMoved();
        }
      }
    }, { passive: !0 });
    const l = () => {
      o = null, this.joyVec.x = 0, this.joyVec.y = 0, this.ui.joystickKnob.style.transform = "";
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
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Mi(this.save), this.opts.onMuteChange?.(this.save.muted);
  }
  setQuality(t) {
    this.save.quality = t, this.dprScale = 1, this.ui.setQuality(t), this.setupPostProcessing(), this.onResize(), Mi(this.save), this.ui.showToast(`Graphics: ${t.toUpperCase()}`);
  }
  resetProgress() {
    this.save.fragments = [], this.save.secretUnlocked = !1, this.save.secretSeen = !1, this.save.wishesSent = 0, Mi(this.save), this.ui.setFragmentCount(0, []), this.ui.showToast("Fragment progress reset — re-enter to restore every orb.");
  }
  collectFragment(t) {
    this.save.fragments.includes(t) || (this.save.fragments.push(t), this.world.setFragmentCollected(t), this.world.triggerRipple(this.player.x, this.player.z, 1.4), this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.save.fragments.length >= en.length ? (this.save.secretUnlocked = !0, this.world.unlockUnknownDoor(!0), this.ui.showToast("All 5 Iris Fragments gathered — enter The Unknown Gate.", 4500)) : this.ui.showToast(`Iris Fragment collected (${this.save.fragments.length} / ${en.length})`), Mi(this.save));
  }
  handleWishAction(t, e, n) {
    const s = this.opts.config?.contact?.email ?? "dakshitunoffical@gmail.com", r = `Wish / Enquiry from ${e} (Beyond the Iris)`, o = `Hi Dakshit,

Name: ${e}
Message:
${n}

— Sent from Beyond the Iris (dakshit.xyz)`;
    t === "mailto" ? (window.location.href = `mailto:${s}?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(o)}`, this.ui.showToast("Email draft opened — wish released into the stars.")) : (navigator.clipboard?.writeText(`To: ${s}
Subject: ${r}

${o}`).catch(() => {
    }), this.ui.showToast(`Copied for ${s} — wish released into the stars.`)), this.save.wishesSent += 1, Mi(this.save), this.audio.playWishRise(), this.world.launchWishStar(1), this.world.triggerRipple(0, -56, 1.2), this.ui.closeModal();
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
      const o = this.opts.reducedMotion ? 900 : 5400, a = Math.min(1, (t - this.endingStart) / o), l = 1 - Math.pow(1 - a, 2.4);
      if (this.world.setEndingProgress(l), this.camera.position.set(0, 12 + l * 34, -92 + l * 212), this.camera.lookAt(0, 12 + l * 10, -140), this.camera.fov = this.baseFov + l * 18, this.camera.updateProjectionMatrix(), this.tmpPos.copy(this.camera.position), this.world.update(n, e, this.tmpPos, 0, 0), a > 0.82 && this.ui.fadeToDark(), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), a >= 1) {
        const c = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: c });
        return;
      }
      this.rafId = window.requestAnimationFrame((c) => this.loop(c));
      return;
    }
    if (this.wakingUp) {
      const o = Math.min(1, (t - this.wakeStart) / (this.opts.reducedMotion ? 320 : 980));
      if (this.world.setWakeProgress(o), this.camera.fov = this.baseFov + o * 22, this.camera.updateProjectionMatrix(), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), o >= 1) {
        const a = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: a });
        return;
      }
      this.rafId = window.requestAnimationFrame((a) => this.loop(a));
      return;
    }
    if (this.fpsSamples.push(e), this.fpsSamples.length >= 60) {
      const o = this.fpsSamples.reduce((a, l) => a + l, 0) / this.fpsSamples.length;
      this.fpsSamples = [], o > 0.036 && this.dprScale > 0.72 && (this.dprScale = Math.max(0.72, this.dprScale - 0.14), this.onResize());
    }
    if (this.presented && !this.ui.isModalOpen()) {
      const o = (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) - (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) + this.joyVec.y, a = (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) - (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) + this.joyVec.x;
      this.physics.step(this.player, {
        forward: Math.max(-1, Math.min(1, o)),
        right: Math.max(-1, Math.min(1, a)),
        sprint: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchSprint,
        jumpPressed: this.keys.has("Space") || this.touchJump
      }, e, () => {
        this.ui.fadeToDark(), this.ui.showToast("You drifted into the clouds — waking back at The Origin."), window.setTimeout(() => {
          this.player.x = ss.x, this.player.y = ss.y, this.player.z = ss.z, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1, this.ui.revealScene();
        }, 520);
      });
    }
    this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + e : 0, this.rippleTimer += e, this.rippleTimer > 1.8 && this.player.movingSpeed > 1 && (this.rippleTimer = 0, this.world.triggerRipple(this.player.x, this.player.z, 0.72));
    const s = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(n * 1.1) * 0.02;
    this.camera.position.set(this.player.x, this.player.y + eo + s, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    const r = this.player.movingSpeed > 8.5 ? this.baseFov + 6 : this.baseFov;
    if (Math.abs(this.camera.fov - r) > 0.1 && (this.camera.fov += (r - this.camera.fov) * Math.min(1, e * 6), this.camera.updateProjectionMatrix()), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, this.stillSeconds), this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + eo, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw)), this.audio.tickFootsteps(e, this.player.movingSpeed, this.player.grounded);
      let o = null, a = 1 / 0;
      for (const h of this.world.islands) {
        const u = Math.hypot(this.player.x - h.x, this.player.z - h.z);
        u <= h.radius + 2.5 && u < a && (a = u, o = h);
      }
      this.save.secretUnlocked && this.player.z < -108.5 && Math.abs(this.player.x) < 12 ? o = { id: "sanctuary", label: "Lucid Sanctuary", subtitle: "Heart of the Iris", x: 0, y: 9.8, z: -118, radius: 10, color: "#3DE0A8" } : Math.hypot(this.player.x - 56.5, this.player.z + 26.5) < 9.5 && (o = { id: "workshop-spire", label: "Chrono-Reverse Dial", subtitle: "Where Time Runs Backwards", x: 56.5, y: 4, z: -26.5, radius: 4, color: "#FFE6A3" }), o && this.ui.showZoneBanner(o), this.ui.updateMap(this.player.x, this.player.z, this.player.yaw), this.lookFwd.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw)).normalize();
      let l = null, c = 1 / 0;
      for (const h of this.world.interactables) {
        if (!h.active) continue;
        const u = Math.hypot(this.player.x - h.x, this.player.y + 1.2 - h.y, this.player.z - h.z);
        if (u > h.radius) continue;
        this.toItem.set(h.x - this.player.x, 0, h.z - this.player.z);
        const d = this.toItem.length(), f = d > 0.3 ? this.toItem.divideScalar(d).dot(this.lookFwd) : 1;
        if (f < 0.05 && u > 1.8) continue;
        const v = u * (1.25 - f * 0.45);
        v < c && (c = v, l = h);
      }
      if (l?.id === "unknown-door") {
        const h = Math.max(0, en.length - this.save.fragments.length);
        l = { ...l, prompt: `Collect ${h} more Iris fragment${h === 1 ? "" : "s"} (${this.save.fragments.length}/${en.length})` };
      }
      this.activeInteractable = l, this.ui.setTargetInteractable(l);
    }
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((o) => this.loop(o));
  }
  wakeUp() {
    this.disposed || this.wakingUp || this.secretEnding || (this.wakingUp = !0, this.wakeStart = performance.now(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.fadeToDark());
  }
  dispose() {
    this.disposed || (this.disposed = !0, window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), this.arrivalTimer !== null && window.clearTimeout(this.arrivalTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), window.removeEventListener("mouseup", this.boundMouseUp), this.ui.canvas.removeEventListener("webglcontextlost", this.boundContextLost), this.envRT?.dispose(), this.world.dispose(), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function Hg() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const t = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    return !!(t && typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext);
  } catch {
    return !1;
  }
}
function Yg() {
  return Hg();
}
function $g(i) {
  return new Vg(i);
}
export {
  Hg as isWebGL2Available,
  Yg as isWebGLAvailable,
  $g as launchDreamWorld
};
