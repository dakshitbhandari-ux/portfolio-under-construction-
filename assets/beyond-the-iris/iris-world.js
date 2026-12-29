/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Ge = "srgb", os = "srgb-linear", $r = "linear", ge = "srgb";
const Fo = "300 es";
class ls {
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
      for (let r = 0, a = s.length; r < a; r++)
        s[r].call(this, t);
      t.target = null;
    }
  }
}
const qe = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], oa = Math.PI / 180, Wa = 180 / Math.PI;
function Gn() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (qe[i & 255] + qe[i >> 8 & 255] + qe[i >> 16 & 255] + qe[i >> 24 & 255] + "-" + qe[t & 255] + qe[t >> 8 & 255] + "-" + qe[t >> 16 & 15 | 64] + qe[t >> 24 & 255] + "-" + qe[e & 63 | 128] + qe[e >> 8 & 255] + "-" + qe[e >> 16 & 255] + qe[e >> 24 & 255] + qe[n & 255] + qe[n >> 8 & 255] + qe[n >> 16 & 255] + qe[n >> 24 & 255]).toLowerCase();
}
function Ve(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function Hc(i, t) {
  return (i % t + t) % t;
}
function la(i, t, e) {
  return (1 - e) * i + e * t;
}
function Tn(i, t) {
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
function ve(i, t) {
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
    const n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * s + t.x, this.y = r * s + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Ht {
  constructor(t, e, n, s, r, a, o, l, c) {
    Ht.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, a, o, l, c);
  }
  set(t, e, n, s, r, a, o, l, c) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = o, h[3] = e, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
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
    const n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], m = n[8], v = s[0], g = s[3], p = s[6], S = s[1], M = s[4], _ = s[7], F = s[2], C = s[5], R = s[8];
    return r[0] = a * v + o * S + l * F, r[3] = a * g + o * M + l * C, r[6] = a * p + o * _ + l * R, r[1] = c * v + h * S + u * F, r[4] = c * g + h * M + u * C, r[7] = c * p + h * _ + u * R, r[2] = d * v + f * S + m * F, r[5] = d * g + f * M + m * C, r[8] = d * p + f * _ + m * R, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8];
    return e * a * h - e * o * c - n * r * h + n * o * l + s * r * c - s * a * l;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, d = o * l - h * r, f = c * r - a * l, m = e * u + n * d + s * f;
    if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / m;
    return t[0] = u * v, t[1] = (s * c - h * n) * v, t[2] = (o * n - s * a) * v, t[3] = d * v, t[4] = (h * e - s * l) * v, t[5] = (s * r - o * e) * v, t[6] = f * v, t[7] = (n * l - c * e) * v, t[8] = (a * e - n * r) * v, this;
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
  setUvTransform(t, e, n, s, r, a, o) {
    const l = Math.cos(r), c = Math.sin(r);
    return this.set(
      n * l,
      n * c,
      -n * (l * a + c * o) + a + t,
      -s * c,
      s * l,
      -s * (-c * a + l * o) + o + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(ca.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(ca.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(ca.makeTranslation(t, e)), this;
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
const ca = /* @__PURE__ */ new Ht();
function tc(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function zs(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Wc() {
  const i = zs("canvas");
  return i.style.display = "block", i;
}
const Io = {};
function Ps(i) {
  i in Io || (Io[i] = !0, console.warn(i));
}
function Xc(i, t, e) {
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
function qc(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function Yc(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const ie = {
  enabled: !0,
  workingColorSpace: os,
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
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === ge && (i.r = Vn(i.r), i.g = Vn(i.g), i.b = Vn(i.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (i.applyMatrix3(this.spaces[t].toXYZ), i.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === ge && (i.r = is(i.r), i.g = is(i.g), i.b = is(i.b))), i;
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
    return i === "" ? $r : this.spaces[i].transfer;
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
function Vn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function is(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const Uo = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], No = [0.2126, 0.7152, 0.0722], Bo = [0.3127, 0.329], Oo = /* @__PURE__ */ new Ht().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), zo = /* @__PURE__ */ new Ht().set(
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
ie.define({
  [os]: {
    primaries: Uo,
    whitePoint: Bo,
    transfer: $r,
    toXYZ: Oo,
    fromXYZ: zo,
    luminanceCoefficients: No,
    workingColorSpaceConfig: { unpackColorSpace: Ge },
    outputColorSpaceConfig: { drawingBufferColorSpace: Ge }
  },
  [Ge]: {
    primaries: Uo,
    whitePoint: Bo,
    transfer: ge,
    toXYZ: Oo,
    fromXYZ: zo,
    luminanceCoefficients: No,
    outputColorSpaceConfig: { drawingBufferColorSpace: Ge }
  }
});
let Ni;
class $c {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      Ni === void 0 && (Ni = zs("canvas")), Ni.width = t.width, Ni.height = t.height;
      const n = Ni.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = Ni;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = zs("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let a = 0; a < r.length; a++)
        r[a] = Vn(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Vn(e[n] / 255) * 255) : e[n] = Vn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Zc = 0;
class ec {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Zc++ }), this.uuid = Gn(), this.data = t, this.dataReady = !0, this.version = 0;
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
        for (let a = 0, o = s.length; a < o; a++)
          s[a].isDataTexture ? r.push(ha(s[a].image)) : r.push(ha(s[a]));
      } else
        r = ha(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function ha(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? $c.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Kc = 0;
class He extends ls {
  constructor(t = He.DEFAULT_IMAGE, e = He.DEFAULT_MAPPING, n = 1001, s = 1001, r = 1006, a = 1008, o = 1023, l = 1009, c = He.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Kc++ }), this.uuid = Gn(), this.name = "", this.source = new ec(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new at(0, 0), this.repeat = new at(1, 1), this.center = new at(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Ht(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
He.DEFAULT_IMAGE = null;
He.DEFAULT_MAPPING = 300;
He.DEFAULT_ANISOTROPY = 1;
class se {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    se.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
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
    const e = this.x, n = this.y, s = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r, this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r, this;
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
    const l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], m = l[9], v = l[2], g = l[6], p = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - v) < 0.01 && Math.abs(m - g) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + v) < 0.1 && Math.abs(m + g) < 0.1 && Math.abs(c + f + p - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const M = (c + 1) / 2, _ = (f + 1) / 2, F = (p + 1) / 2, C = (h + d) / 4, R = (u + v) / 4, P = (m + g) / 4;
      return M > _ && M > F ? M < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(M), s = C / n, r = R / n) : _ > F ? _ < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(_), n = C / s, r = P / s) : F < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(F), n = R / r, s = P / r), this.set(n, s, r, e), this;
    }
    let S = Math.sqrt((g - m) * (g - m) + (u - v) * (u - v) + (d - h) * (d - h));
    return Math.abs(S) < 1e-3 && (S = 1), this.x = (g - m) / S, this.y = (u - v) / S, this.z = (d - h) / S, this.w = Math.acos((c + f + p - 1) / 2), this;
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
class Jc extends ls {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new se(0, 0, t, e), this.scissorTest = !1, this.viewport = new se(0, 0, t, e);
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
    const r = new He(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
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
    return this.texture.source = new ec(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Mn extends Jc {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class nc extends He {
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
class jc extends He {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Hs {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, a, o) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], u = n[s + 3];
    const d = r[a + 0], f = r[a + 1], m = r[a + 2], v = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = d, t[e + 1] = f, t[e + 2] = m, t[e + 3] = v;
      return;
    }
    if (u !== v || l !== d || c !== f || h !== m) {
      let g = 1 - o;
      const p = l * d + c * f + h * m + u * v, S = p >= 0 ? 1 : -1, M = 1 - p * p;
      if (M > Number.EPSILON) {
        const F = Math.sqrt(M), C = Math.atan2(F, p * S);
        g = Math.sin(g * C) / F, o = Math.sin(o * C) / F;
      }
      const _ = o * S;
      if (l = l * g + d * _, c = c * g + f * _, h = h * g + m * _, u = u * g + v * _, g === 1 - o) {
        const F = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= F, c *= F, h *= F, u *= F;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, a) {
    const o = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], u = r[a], d = r[a + 1], f = r[a + 2], m = r[a + 3];
    return t[e] = o * m + h * u + l * f - c * d, t[e + 1] = l * m + h * d + c * u - o * f, t[e + 2] = c * m + h * f + o * d - l * u, t[e + 3] = h * m - o * u - l * d - c * f, t;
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
    const n = t._x, s = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(s / 2), u = o(r / 2), d = l(n / 2), f = l(s / 2), m = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u - d * f * m;
        break;
      case "YXZ":
        this._x = d * h * u + c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u + d * f * m;
        break;
      case "ZXY":
        this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u - d * f * m;
        break;
      case "ZYX":
        this._x = d * h * u - c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u + d * f * m;
        break;
      case "YZX":
        this._x = d * h * u + c * f * m, this._y = c * f * u + d * h * m, this._z = c * h * m - d * f * u, this._w = c * h * u - d * f * m;
        break;
      case "XZY":
        this._x = d * h * u - c * f * m, this._y = c * f * u - d * h * m, this._z = c * h * m + d * f * u, this._w = c * h * u + d * f * m;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], s = e[4], r = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], u = e[10], d = n + o + u;
    if (d > 0) {
      const f = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / f, this._x = (h - l) * f, this._y = (r - c) * f, this._z = (a - s) * f;
    } else if (n > o && n > u) {
      const f = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / f, this._x = 0.25 * f, this._y = (s + a) / f, this._z = (r + c) / f;
    } else if (o > u) {
      const f = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / f, this._x = (s + a) / f, this._y = 0.25 * f, this._z = (l + h) / f;
    } else {
      const f = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - s) / f, this._x = (r + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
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
    const n = t._x, s = t._y, r = t._z, a = t._w, o = e._x, l = e._y, c = e._z, h = e._w;
    return this._x = n * h + a * o + s * c - r * l, this._y = s * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - s * o, this._w = a * h - n * o - s * l - r * c, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, s = this._y, r = this._z, a = this._w;
    let o = a * t._w + n * t._x + s * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1)
      return this._w = a, this._x = n, this._y = s, this._z = r, this;
    const l = 1 - o * o;
    if (l <= Number.EPSILON) {
      const f = 1 - e;
      return this._w = f * a + e * this._w, this._x = f * n + e * this._x, this._y = f * s + e * this._y, this._z = f * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - e) * h) / c, d = Math.sin(e * h) / c;
    return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = s * u + this._y * d, this._z = r * u + this._z * d, this._onChangeCallback(), this;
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
    return this.applyQuaternion(ko.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(ko.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, s = this.z, r = t.x, a = t.y, o = t.z, l = t.w, c = 2 * (a * s - o * n), h = 2 * (o * e - r * s), u = 2 * (r * n - a * e);
    return this.x = e + l * c + a * u - o * h, this.y = n + l * h + o * c - r * u, this.z = s + l * u + r * h - a * c, this;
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
    const n = t.x, s = t.y, r = t.z, a = e.x, o = e.y, l = e.z;
    return this.x = s * l - r * o, this.y = r * a - n * l, this.z = n * o - s * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return ua.copy(this).projectOnVector(t), this.sub(ua);
  }
  reflect(t) {
    return this.sub(ua.copy(t).multiplyScalar(2 * this.dot(t)));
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
const ua = /* @__PURE__ */ new b(), ko = /* @__PURE__ */ new Hs();
class xi {
  constructor(t = new b(1 / 0, 1 / 0, 1 / 0), e = new b(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(gn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(gn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = gn.copy(e).multiplyScalar(0.5);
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
          t.isMesh === !0 ? t.getVertexPosition(a, gn) : gn.fromBufferAttribute(r, a), gn.applyMatrix4(t.matrixWorld), this.expandByPoint(gn);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), ur.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), ur.copy(n.boundingBox)), ur.applyMatrix4(t.matrixWorld), this.union(ur);
    }
    const s = t.children;
    for (let r = 0, a = s.length; r < a; r++)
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
    return this.clampPoint(t.center, gn), gn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(vs), dr.subVectors(this.max, vs), Bi.subVectors(t.a, vs), Oi.subVectors(t.b, vs), zi.subVectors(t.c, vs), $n.subVectors(Oi, Bi), Zn.subVectors(zi, Oi), li.subVectors(Bi, zi);
    let e = [
      0,
      -$n.z,
      $n.y,
      0,
      -Zn.z,
      Zn.y,
      0,
      -li.z,
      li.y,
      $n.z,
      0,
      -$n.x,
      Zn.z,
      0,
      -Zn.x,
      li.z,
      0,
      -li.x,
      -$n.y,
      $n.x,
      0,
      -Zn.y,
      Zn.x,
      0,
      -li.y,
      li.x,
      0
    ];
    return !da(e, Bi, Oi, zi, dr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !da(e, Bi, Oi, zi, dr)) ? !1 : (fr.crossVectors($n, Zn), e = [fr.x, fr.y, fr.z], da(e, Bi, Oi, zi, dr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, gn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(gn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Fn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Fn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Fn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Fn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Fn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Fn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Fn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Fn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Fn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Fn = [
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b()
], gn = /* @__PURE__ */ new b(), ur = /* @__PURE__ */ new xi(), Bi = /* @__PURE__ */ new b(), Oi = /* @__PURE__ */ new b(), zi = /* @__PURE__ */ new b(), $n = /* @__PURE__ */ new b(), Zn = /* @__PURE__ */ new b(), li = /* @__PURE__ */ new b(), vs = /* @__PURE__ */ new b(), dr = /* @__PURE__ */ new b(), fr = /* @__PURE__ */ new b(), ci = /* @__PURE__ */ new b();
function da(i, t, e, n, s) {
  for (let r = 0, a = i.length - 3; r <= a; r += 3) {
    ci.fromArray(i, r);
    const o = s.x * Math.abs(ci.x) + s.y * Math.abs(ci.y) + s.z * Math.abs(ci.z), l = t.dot(ci), c = e.dot(ci), h = n.dot(ci);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o)
      return !1;
  }
  return !0;
}
const Qc = /* @__PURE__ */ new xi(), _s = /* @__PURE__ */ new b(), fa = /* @__PURE__ */ new b();
class Mi {
  constructor(t = new b(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Qc.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, a = t.length; r < a; r++)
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
    _s.subVectors(t, this.center);
    const e = _s.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(_s, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (fa.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(_s.copy(t.center).add(fa)), this.expandByPoint(_s.copy(t.center).sub(fa))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const In = /* @__PURE__ */ new b(), pa = /* @__PURE__ */ new b(), pr = /* @__PURE__ */ new b(), Kn = /* @__PURE__ */ new b(), ma = /* @__PURE__ */ new b(), mr = /* @__PURE__ */ new b(), ga = /* @__PURE__ */ new b();
class Qa {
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
    return this.origin.copy(this.at(t, In)), this;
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
    const e = In.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (In.copy(this.origin).addScaledVector(this.direction, e), In.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    pa.copy(t).add(e).multiplyScalar(0.5), pr.copy(e).sub(t).normalize(), Kn.copy(this.origin).sub(pa);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(pr), o = Kn.dot(this.direction), l = -Kn.dot(pr), c = Kn.lengthSq(), h = Math.abs(1 - a * a);
    let u, d, f, m;
    if (h > 0)
      if (u = a * l - o, d = a * o - l, m = r * h, u >= 0)
        if (d >= -m)
          if (d <= m) {
            const v = 1 / h;
            u *= v, d *= v, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * l) + c;
          } else
            d = r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
        else
          d = -r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
      else
        d <= -m ? (u = Math.max(0, -(-a * r + o)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c) : d <= m ? (u = 0, d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c);
    else
      d = a > 0 ? -r : r, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(pa).addScaledVector(pr, d), f;
  }
  intersectSphere(t, e) {
    In.subVectors(t.center, this.origin);
    const n = In.dot(this.direction), s = In.dot(In) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    const a = Math.sqrt(r - s), o = n - a, l = n + a;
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
    let n, s, r, a, o, l;
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (n = (t.min.x - d.x) * c, s = (t.max.x - d.x) * c) : (n = (t.max.x - d.x) * c, s = (t.min.x - d.x) * c), h >= 0 ? (r = (t.min.y - d.y) * h, a = (t.max.y - d.y) * h) : (r = (t.max.y - d.y) * h, a = (t.min.y - d.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a), u >= 0 ? (o = (t.min.z - d.z) * u, l = (t.max.z - d.z) * u) : (o = (t.max.z - d.z) * u, l = (t.min.z - d.z) * u), n > l || o > s) || ((o > n || n !== n) && (n = o), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, In) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    ma.subVectors(e, t), mr.subVectors(n, t), ga.crossVectors(ma, mr);
    let a = this.direction.dot(ga), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    Kn.subVectors(this.origin, t);
    const l = o * this.direction.dot(mr.crossVectors(Kn, mr));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(ma.cross(Kn));
    if (c < 0 || l + c > a)
      return null;
    const h = -o * Kn.dot(ga);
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
class ce {
  constructor(t, e, n, s, r, a, o, l, c, h, u, d, f, m, v, g) {
    ce.prototype.isMatrix4 = !0, this.elements = [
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
    ], t !== void 0 && this.set(t, e, n, s, r, a, o, l, c, h, u, d, f, m, v, g);
  }
  set(t, e, n, s, r, a, o, l, c, h, u, d, f, m, v, g) {
    const p = this.elements;
    return p[0] = t, p[4] = e, p[8] = n, p[12] = s, p[1] = r, p[5] = a, p[9] = o, p[13] = l, p[2] = c, p[6] = h, p[10] = u, p[14] = d, p[3] = f, p[7] = m, p[11] = v, p[15] = g, this;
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
    return new ce().fromArray(this.elements);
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
    const e = this.elements, n = t.elements, s = 1 / ki.setFromMatrixColumn(t, 0).length(), r = 1 / ki.setFromMatrixColumn(t, 1).length(), a = 1 / ki.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = a * h, f = a * u, m = o * h, v = o * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + m * c, e[5] = d - v * c, e[9] = -o * l, e[2] = v - d * c, e[6] = m + f * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const d = l * h, f = l * u, m = c * h, v = c * u;
      e[0] = d + v * o, e[4] = m * o - f, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = f * o - m, e[6] = v + d * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const d = l * h, f = l * u, m = c * h, v = c * u;
      e[0] = d - v * o, e[4] = -a * u, e[8] = m + f * o, e[1] = f + m * o, e[5] = a * h, e[9] = v - d * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const d = a * h, f = a * u, m = o * h, v = o * u;
      e[0] = l * h, e[4] = m * c - f, e[8] = d * c + v, e[1] = l * u, e[5] = v * c + d, e[9] = f * c - m, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const d = a * l, f = a * c, m = o * l, v = o * c;
      e[0] = l * h, e[4] = v - d * u, e[8] = m * u + f, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = f * u + m, e[10] = d - v * u;
    } else if (t.order === "XZY") {
      const d = a * l, f = a * c, m = o * l, v = o * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + v, e[5] = a * h, e[9] = f * u - m, e[2] = m * u - f, e[6] = o * h, e[10] = v * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(th, t, eh);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return nn.subVectors(t, e), nn.lengthSq() === 0 && (nn.z = 1), nn.normalize(), Jn.crossVectors(n, nn), Jn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? nn.x += 1e-4 : nn.z += 1e-4, nn.normalize(), Jn.crossVectors(n, nn)), Jn.normalize(), gr.crossVectors(nn, Jn), s[0] = Jn.x, s[4] = gr.x, s[8] = nn.x, s[1] = Jn.y, s[5] = gr.y, s[9] = nn.y, s[2] = Jn.z, s[6] = gr.z, s[10] = nn.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], m = n[2], v = n[6], g = n[10], p = n[14], S = n[3], M = n[7], _ = n[11], F = n[15], C = s[0], R = s[4], P = s[8], T = s[12], w = s[1], D = s[5], G = s[9], k = s[13], Y = s[2], et = s[6], $ = s[10], st = s[14], q = s[3], ct = s[7], wt = s[11], Mt = s[15];
    return r[0] = a * C + o * w + l * Y + c * q, r[4] = a * R + o * D + l * et + c * ct, r[8] = a * P + o * G + l * $ + c * wt, r[12] = a * T + o * k + l * st + c * Mt, r[1] = h * C + u * w + d * Y + f * q, r[5] = h * R + u * D + d * et + f * ct, r[9] = h * P + u * G + d * $ + f * wt, r[13] = h * T + u * k + d * st + f * Mt, r[2] = m * C + v * w + g * Y + p * q, r[6] = m * R + v * D + g * et + p * ct, r[10] = m * P + v * G + g * $ + p * wt, r[14] = m * T + v * k + g * st + p * Mt, r[3] = S * C + M * w + _ * Y + F * q, r[7] = S * R + M * D + _ * et + F * ct, r[11] = S * P + M * G + _ * $ + F * wt, r[15] = S * T + M * k + _ * st + F * Mt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], f = t[14], m = t[3], v = t[7], g = t[11], p = t[15];
    return m * (+r * l * u - s * c * u - r * o * d + n * c * d + s * o * f - n * l * f) + v * (+e * l * f - e * c * d + r * a * d - s * a * f + s * c * h - r * l * h) + g * (+e * c * u - e * o * f - r * a * u + n * a * f + r * o * h - n * c * h) + p * (-s * o * h - e * l * u + e * o * d + s * a * u - n * a * d + n * l * h);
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
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], f = t[11], m = t[12], v = t[13], g = t[14], p = t[15], S = u * g * c - v * d * c + v * l * f - o * g * f - u * l * p + o * d * p, M = m * d * c - h * g * c - m * l * f + a * g * f + h * l * p - a * d * p, _ = h * v * c - m * u * c + m * o * f - a * v * f - h * o * p + a * u * p, F = m * u * l - h * v * l - m * o * d + a * v * d + h * o * g - a * u * g, C = e * S + n * M + s * _ + r * F;
    if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / C;
    return t[0] = S * R, t[1] = (v * d * r - u * g * r - v * s * f + n * g * f + u * s * p - n * d * p) * R, t[2] = (o * g * r - v * l * r + v * s * c - n * g * c - o * s * p + n * l * p) * R, t[3] = (u * l * r - o * d * r - u * s * c + n * d * c + o * s * f - n * l * f) * R, t[4] = M * R, t[5] = (h * g * r - m * d * r + m * s * f - e * g * f - h * s * p + e * d * p) * R, t[6] = (m * l * r - a * g * r - m * s * c + e * g * c + a * s * p - e * l * p) * R, t[7] = (a * d * r - h * l * r + h * s * c - e * d * c - a * s * f + e * l * f) * R, t[8] = _ * R, t[9] = (m * u * r - h * v * r - m * n * f + e * v * f + h * n * p - e * u * p) * R, t[10] = (a * v * r - m * o * r + m * n * c - e * v * c - a * n * p + e * o * p) * R, t[11] = (h * o * r - a * u * r - h * n * c + e * u * c + a * n * f - e * o * f) * R, t[12] = F * R, t[13] = (h * v * s - m * u * s + m * n * d - e * v * d - h * n * g + e * u * g) * R, t[14] = (m * o * s - a * v * s - m * n * l + e * v * l + a * n * g - e * o * g) * R, t[15] = (a * u * s - h * o * s + h * n * l - e * u * l - a * n * d + e * o * d) * R, this;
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
    const n = Math.cos(e), s = Math.sin(e), r = 1 - n, a = t.x, o = t.y, l = t.z, c = r * a, h = r * o;
    return this.set(
      c * a + n,
      c * o - s * l,
      c * l + s * o,
      0,
      c * o + s * l,
      h * o + n,
      h * l - s * a,
      0,
      c * l - s * o,
      h * l + s * a,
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
  makeShear(t, e, n, s, r, a) {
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
    const s = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, u = o + o, d = r * c, f = r * h, m = r * u, v = a * h, g = a * u, p = o * u, S = l * c, M = l * h, _ = l * u, F = n.x, C = n.y, R = n.z;
    return s[0] = (1 - (v + p)) * F, s[1] = (f + _) * F, s[2] = (m - M) * F, s[3] = 0, s[4] = (f - _) * C, s[5] = (1 - (d + p)) * C, s[6] = (g + S) * C, s[7] = 0, s[8] = (m + M) * R, s[9] = (g - S) * R, s[10] = (1 - (d + v)) * R, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = ki.set(s[0], s[1], s[2]).length();
    const a = ki.set(s[4], s[5], s[6]).length(), o = ki.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], vn.copy(this);
    const c = 1 / r, h = 1 / a, u = 1 / o;
    return vn.elements[0] *= c, vn.elements[1] *= c, vn.elements[2] *= c, vn.elements[4] *= h, vn.elements[5] *= h, vn.elements[6] *= h, vn.elements[8] *= u, vn.elements[9] *= u, vn.elements[10] *= u, e.setFromRotationMatrix(vn), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, s, r, a, o = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - s), u = (e + t) / (e - t), d = (n + s) / (n - s);
    let f, m;
    if (o === 2e3)
      f = -(a + r) / (a - r), m = -2 * a * r / (a - r);
    else if (o === 2001)
      f = -a / (a - r), m = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = m, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, a, o = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - s), u = 1 / (a - r), d = (e + t) * c, f = (n + s) * h;
    let m, v;
    if (o === 2e3)
      m = (a + r) * u, v = -2 * u;
    else if (o === 2001)
      m = r * u, v = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -f, l[2] = 0, l[6] = 0, l[10] = v, l[14] = -m, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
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
const ki = /* @__PURE__ */ new b(), vn = /* @__PURE__ */ new ce(), th = /* @__PURE__ */ new b(0, 0, 0), eh = /* @__PURE__ */ new b(1, 1, 1), Jn = /* @__PURE__ */ new b(), gr = /* @__PURE__ */ new b(), nn = /* @__PURE__ */ new b(), Go = /* @__PURE__ */ new ce(), Vo = /* @__PURE__ */ new Hs();
class An {
  constructor(t = 0, e = 0, n = 0, s = An.DEFAULT_ORDER) {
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
    const s = t.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], h = s[9], u = s[2], d = s[6], f = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Ve(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Ve(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Ve(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Ve(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Ve(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Ve(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Go.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Go, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Vo.setFromEuler(this), this.setFromQuaternion(Vo, t);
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
An.DEFAULT_ORDER = "XYZ";
class ic {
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
let nh = 0;
const Ho = /* @__PURE__ */ new b(), Gi = /* @__PURE__ */ new Hs(), Un = /* @__PURE__ */ new ce(), vr = /* @__PURE__ */ new b(), xs = /* @__PURE__ */ new b(), ih = /* @__PURE__ */ new b(), sh = /* @__PURE__ */ new Hs(), Wo = /* @__PURE__ */ new b(1, 0, 0), Xo = /* @__PURE__ */ new b(0, 1, 0), qo = /* @__PURE__ */ new b(0, 0, 1), Yo = { type: "added" }, rh = { type: "removed" }, Vi = { type: "childadded", child: null }, va = { type: "childremoved", child: null };
class Pe extends ls {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: nh++ }), this.uuid = Gn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Pe.DEFAULT_UP.clone();
    const t = new b(), e = new An(), n = new Hs(), s = new b(1, 1, 1);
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
        value: s
      },
      modelViewMatrix: {
        value: new ce()
      },
      normalMatrix: {
        value: new Ht()
      }
    }), this.matrix = new ce(), this.matrixWorld = new ce(), this.matrixAutoUpdate = Pe.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new ic(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return Gi.setFromAxisAngle(t, e), this.quaternion.multiply(Gi), this;
  }
  rotateOnWorldAxis(t, e) {
    return Gi.setFromAxisAngle(t, e), this.quaternion.premultiply(Gi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Wo, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Xo, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(qo, t);
  }
  translateOnAxis(t, e) {
    return Ho.copy(t).applyQuaternion(this.quaternion), this.position.add(Ho.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Wo, t);
  }
  translateY(t) {
    return this.translateOnAxis(Xo, t);
  }
  translateZ(t) {
    return this.translateOnAxis(qo, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Un.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? vr.copy(t) : vr.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), xs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Un.lookAt(xs, vr, this.up) : Un.lookAt(vr, xs, this.up), this.quaternion.setFromRotationMatrix(Un), s && (Un.extractRotation(s.matrixWorld), Gi.setFromRotationMatrix(Un), this.quaternion.premultiply(Gi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Yo), Vi.child = t, this.dispatchEvent(Vi), Vi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(rh), va.child = t, this.dispatchEvent(va), va.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Un.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Un.multiply(t.parent.matrixWorld)), t.applyMatrix4(Un), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Yo), Vi.child = t, this.dispatchEvent(Vi), Vi.child = null, this;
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
      const a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0)
        return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, a = s.length; r < a; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(xs, t, ih), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(xs, sh, t), t;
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
      for (let r = 0, a = s.length; r < a; r++)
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
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((o) => ({
      boxInitialized: o.boxInitialized,
      boxMin: o.box.min.toArray(),
      boxMax: o.box.max.toArray(),
      sphereInitialized: o.sphereInitialized,
      sphereRadius: o.sphere.radius,
      sphereCenter: o.sphere.center.toArray()
    })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(t)), l.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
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
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          o.push(r(t.materials, this.material[l]));
        s.material = o;
      } else
        s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++)
        s.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const l = this.animations[o];
        s.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), d = a(t.skeletons), f = a(t.animations), m = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), m.length > 0 && (n.nodes = m);
    }
    return n.object = s, n;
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
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
Pe.DEFAULT_UP = /* @__PURE__ */ new b(0, 1, 0);
Pe.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const _n = /* @__PURE__ */ new b(), Nn = /* @__PURE__ */ new b(), _a = /* @__PURE__ */ new b(), Bn = /* @__PURE__ */ new b(), Hi = /* @__PURE__ */ new b(), Wi = /* @__PURE__ */ new b(), $o = /* @__PURE__ */ new b(), xa = /* @__PURE__ */ new b(), Ma = /* @__PURE__ */ new b(), ya = /* @__PURE__ */ new b(), Sa = /* @__PURE__ */ new se(), wa = /* @__PURE__ */ new se(), Ea = /* @__PURE__ */ new se();
class dn {
  constructor(t = new b(), e = new b(), n = new b()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), _n.subVectors(t, e), s.cross(_n);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, s, r) {
    _n.subVectors(s, e), Nn.subVectors(n, e), _a.subVectors(t, e);
    const a = _n.dot(_n), o = _n.dot(Nn), l = _n.dot(_a), c = Nn.dot(Nn), h = Nn.dot(_a), u = a * c - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const d = 1 / u, f = (c * l - o * h) * d, m = (a * h - o * l) * d;
    return r.set(1 - f - m, m, f);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, Bn) === null ? !1 : Bn.x >= 0 && Bn.y >= 0 && Bn.x + Bn.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, a, o, l) {
    return this.getBarycoord(t, e, n, s, Bn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Bn.x), l.addScaledVector(a, Bn.y), l.addScaledVector(o, Bn.z), l);
  }
  static getInterpolatedAttribute(t, e, n, s, r, a) {
    return Sa.setScalar(0), wa.setScalar(0), Ea.setScalar(0), Sa.fromBufferAttribute(t, e), wa.fromBufferAttribute(t, n), Ea.fromBufferAttribute(t, s), a.setScalar(0), a.addScaledVector(Sa, r.x), a.addScaledVector(wa, r.y), a.addScaledVector(Ea, r.z), a;
  }
  static isFrontFacing(t, e, n, s) {
    return _n.subVectors(n, e), Nn.subVectors(t, e), _n.cross(Nn).dot(s) < 0;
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
    return _n.subVectors(this.c, this.b), Nn.subVectors(this.a, this.b), _n.cross(Nn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return dn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return dn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return dn.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return dn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return dn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let a, o;
    Hi.subVectors(s, n), Wi.subVectors(r, n), xa.subVectors(t, n);
    const l = Hi.dot(xa), c = Wi.dot(xa);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Ma.subVectors(t, s);
    const h = Hi.dot(Ma), u = Wi.dot(Ma);
    if (h >= 0 && u <= h)
      return e.copy(s);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return a = l / (l - h), e.copy(n).addScaledVector(Hi, a);
    ya.subVectors(t, r);
    const f = Hi.dot(ya), m = Wi.dot(ya);
    if (m >= 0 && f <= m)
      return e.copy(r);
    const v = f * c - l * m;
    if (v <= 0 && c >= 0 && m <= 0)
      return o = c / (c - m), e.copy(n).addScaledVector(Wi, o);
    const g = h * m - f * u;
    if (g <= 0 && u - h >= 0 && f - m >= 0)
      return $o.subVectors(r, s), o = (u - h) / (u - h + (f - m)), e.copy(s).addScaledVector($o, o);
    const p = 1 / (g + v + d);
    return a = v * p, o = d * p, e.copy(n).addScaledVector(Hi, a).addScaledVector(Wi, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const sc = {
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
}, jn = { h: 0, s: 0, l: 0 }, _r = { h: 0, s: 0, l: 0 };
function Ta(i, t, e) {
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
  setHex(t, e = Ge) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, ie.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, s = ie.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, ie.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, n, s = ie.workingColorSpace) {
    if (t = Hc(t, 1), e = Ve(e, 0, 1), n = Ve(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Ta(a, r, t + 1 / 3), this.g = Ta(a, r, t), this.b = Ta(a, r, t - 1 / 3);
    }
    return ie.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = Ge) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const a = s[1], o = s[2];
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
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], a = r.length;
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
  setColorName(t, e = Ge) {
    const n = sc[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Vn(t.r), this.g = Vn(t.g), this.b = Vn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = is(t.r), this.g = is(t.g), this.b = is(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Ge) {
    return ie.fromWorkingColorSpace(Ye.copy(this), t), Math.round(Ve(Ye.r * 255, 0, 255)) * 65536 + Math.round(Ve(Ye.g * 255, 0, 255)) * 256 + Math.round(Ve(Ye.b * 255, 0, 255));
  }
  getHexString(t = Ge) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = ie.workingColorSpace) {
    ie.fromWorkingColorSpace(Ye.copy(this), e);
    const n = Ye.r, s = Ye.g, r = Ye.b, a = Math.max(n, s, r), o = Math.min(n, s, r);
    let l, c;
    const h = (o + a) / 2;
    if (o === a)
      l = 0, c = 0;
    else {
      const u = a - o;
      switch (c = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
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
  getRGB(t, e = ie.workingColorSpace) {
    return ie.fromWorkingColorSpace(Ye.copy(this), e), t.r = Ye.r, t.g = Ye.g, t.b = Ye.b, t;
  }
  getStyle(t = Ge) {
    ie.fromWorkingColorSpace(Ye.copy(this), t);
    const e = Ye.r, n = Ye.g, s = Ye.b;
    return t !== Ge ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(jn), this.setHSL(jn.h + t, jn.s + e, jn.l + n);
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
    this.getHSL(jn), t.getHSL(_r);
    const n = la(jn.h, _r.h, e), s = la(jn.s, _r.s, e), r = la(jn.l, _r.l, e);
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
const Ye = /* @__PURE__ */ new gt();
gt.NAMES = sc;
let ah = 0;
class ni extends ls {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: ah++ }), this.uuid = Gn(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new gt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
      const a = [];
      for (const o in r) {
        const l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (e) {
      const r = s(t.textures), a = s(t.images);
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
class Te extends ni {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new gt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new An(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const De = /* @__PURE__ */ new b(), xr = /* @__PURE__ */ new at();
class Ce {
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
        xr.fromBufferAttribute(this, e), xr.applyMatrix3(t), this.setXY(e, xr.x, xr.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        De.fromBufferAttribute(this, e), De.applyMatrix3(t), this.setXYZ(e, De.x, De.y, De.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      De.fromBufferAttribute(this, e), De.applyMatrix4(t), this.setXYZ(e, De.x, De.y, De.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      De.fromBufferAttribute(this, e), De.applyNormalMatrix(t), this.setXYZ(e, De.x, De.y, De.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      De.fromBufferAttribute(this, e), De.transformDirection(t), this.setXYZ(e, De.x, De.y, De.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Tn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = ve(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = ve(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = ve(e, this.array), n = ve(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), s = ve(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), s = ve(s, this.array), r = ve(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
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
class rc extends Ce {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class ac extends Ce {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class Qt extends Ce {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let oh = 0;
const hn = /* @__PURE__ */ new ce(), ba = /* @__PURE__ */ new Pe(), Xi = /* @__PURE__ */ new b(), sn = /* @__PURE__ */ new xi(), Ms = /* @__PURE__ */ new xi(), Be = /* @__PURE__ */ new b();
class Me extends ls {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: oh++ }), this.uuid = Gn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (tc(t) ? ac : rc)(t, 1) : this.index = t, this;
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
      const r = new Ht().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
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
    return ba.lookAt(t), ba.updateMatrix(), this.applyMatrix4(ba.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Xi).negate(), this.translate(Xi.x, Xi.y, Xi.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const a = t[s];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new Qt(n, 3));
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
    this.boundingBox === null && (this.boundingBox = new xi());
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
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          sn.setFromBufferAttribute(r), this.morphTargetsRelative ? (Be.addVectors(this.boundingBox.min, sn.min), this.boundingBox.expandByPoint(Be), Be.addVectors(this.boundingBox.max, sn.max), this.boundingBox.expandByPoint(Be)) : (this.boundingBox.expandByPoint(sn.min), this.boundingBox.expandByPoint(sn.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Mi());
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
          Ms.setFromBufferAttribute(o), this.morphTargetsRelative ? (Be.addVectors(sn.min, Ms.min), sn.expandByPoint(Be), Be.addVectors(sn.max, Ms.max), sn.expandByPoint(Be)) : (sn.expandByPoint(Ms.min), sn.expandByPoint(Ms.max));
        }
      sn.getCenter(n);
      let s = 0;
      for (let r = 0, a = t.count; r < a; r++)
        Be.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(Be));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++)
            Be.fromBufferAttribute(o, c), l && (Xi.fromBufferAttribute(t, c), Be.add(Xi)), s = Math.max(s, n.distanceToSquared(Be));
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
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Ce(new Float32Array(4 * n.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let P = 0; P < n.count; P++)
      o[P] = new b(), l[P] = new b();
    const c = new b(), h = new b(), u = new b(), d = new at(), f = new at(), m = new at(), v = new b(), g = new b();
    function p(P, T, w) {
      c.fromBufferAttribute(n, P), h.fromBufferAttribute(n, T), u.fromBufferAttribute(n, w), d.fromBufferAttribute(r, P), f.fromBufferAttribute(r, T), m.fromBufferAttribute(r, w), h.sub(c), u.sub(c), f.sub(d), m.sub(d);
      const D = 1 / (f.x * m.y - m.x * f.y);
      isFinite(D) && (v.copy(h).multiplyScalar(m.y).addScaledVector(u, -f.y).multiplyScalar(D), g.copy(u).multiplyScalar(f.x).addScaledVector(h, -m.x).multiplyScalar(D), o[P].add(v), o[T].add(v), o[w].add(v), l[P].add(g), l[T].add(g), l[w].add(g));
    }
    let S = this.groups;
    S.length === 0 && (S = [{
      start: 0,
      count: t.count
    }]);
    for (let P = 0, T = S.length; P < T; ++P) {
      const w = S[P], D = w.start, G = w.count;
      for (let k = D, Y = D + G; k < Y; k += 3)
        p(
          t.getX(k + 0),
          t.getX(k + 1),
          t.getX(k + 2)
        );
    }
    const M = new b(), _ = new b(), F = new b(), C = new b();
    function R(P) {
      F.fromBufferAttribute(s, P), C.copy(F);
      const T = o[P];
      M.copy(T), M.sub(F.multiplyScalar(F.dot(T))).normalize(), _.crossVectors(C, T);
      const D = _.dot(l[P]) < 0 ? -1 : 1;
      a.setXYZW(P, M.x, M.y, M.z, D);
    }
    for (let P = 0, T = S.length; P < T; ++P) {
      const w = S[P], D = w.start, G = w.count;
      for (let k = D, Y = D + G; k < Y; k += 3)
        R(t.getX(k + 0)), R(t.getX(k + 1)), R(t.getX(k + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Ce(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let d = 0, f = n.count; d < f; d++)
          n.setXYZ(d, 0, 0, 0);
      const s = new b(), r = new b(), a = new b(), o = new b(), l = new b(), c = new b(), h = new b(), u = new b();
      if (t)
        for (let d = 0, f = t.count; d < f; d += 3) {
          const m = t.getX(d + 0), v = t.getX(d + 1), g = t.getX(d + 2);
          s.fromBufferAttribute(e, m), r.fromBufferAttribute(e, v), a.fromBufferAttribute(e, g), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), o.fromBufferAttribute(n, m), l.fromBufferAttribute(n, v), c.fromBufferAttribute(n, g), o.add(h), l.add(h), c.add(h), n.setXYZ(m, o.x, o.y, o.z), n.setXYZ(v, l.x, l.y, l.z), n.setXYZ(g, c.x, c.y, c.z);
        }
      else
        for (let d = 0, f = e.count; d < f; d += 3)
          s.fromBufferAttribute(e, d + 0), r.fromBufferAttribute(e, d + 1), a.fromBufferAttribute(e, d + 2), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), n.setXYZ(d + 0, h.x, h.y, h.z), n.setXYZ(d + 1, h.x, h.y, h.z), n.setXYZ(d + 2, h.x, h.y, h.z);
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
      let f = 0, m = 0;
      for (let v = 0, g = l.length; v < g; v++) {
        o.isInterleavedBufferAttribute ? f = l[v] * o.data.stride + o.offset : f = l[v] * h;
        for (let p = 0; p < h; p++)
          d[m++] = c[f++];
      }
      return new Ce(d, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Me(), n = this.index.array, s = this.attributes;
    for (const o in s) {
      const l = s[o], c = t(l, n);
      e.setAttribute(o, c);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const l = [], c = r[o];
      for (let h = 0, u = c.length; h < u; h++) {
        const d = c[h], f = t(d, n);
        l.push(f);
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
const Zo = /* @__PURE__ */ new ce(), hi = /* @__PURE__ */ new Qa(), Mr = /* @__PURE__ */ new Mi(), Ko = /* @__PURE__ */ new b(), yr = /* @__PURE__ */ new b(), Sr = /* @__PURE__ */ new b(), wr = /* @__PURE__ */ new b(), Aa = /* @__PURE__ */ new b(), Er = /* @__PURE__ */ new b(), Jo = /* @__PURE__ */ new b(), Tr = /* @__PURE__ */ new b();
class it extends Pe {
  constructor(t = new Me(), e = new Te()) {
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
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const o = this.morphTargetInfluences;
    if (r && o) {
      Er.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], u = r[l];
        h !== 0 && (Aa.fromBufferAttribute(u, t), a ? Er.addScaledVector(Aa, h) : Er.addScaledVector(Aa.sub(e), h));
      }
      e.add(Er);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Mr.copy(n.boundingSphere), Mr.applyMatrix4(r), hi.copy(t.ray).recast(t.near), !(Mr.containsPoint(hi.origin) === !1 && (hi.intersectSphere(Mr, Ko) === null || hi.origin.distanceToSquared(Ko) > (t.far - t.near) ** 2)) && (Zo.copy(r).invert(), hi.copy(t.ray).applyMatrix4(Zo), !(n.boundingBox !== null && hi.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, hi)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let m = 0, v = d.length; m < v; m++) {
          const g = d[m], p = a[g.materialIndex], S = Math.max(g.start, f.start), M = Math.min(o.count, Math.min(g.start + g.count, f.start + f.count));
          for (let _ = S, F = M; _ < F; _ += 3) {
            const C = o.getX(_), R = o.getX(_ + 1), P = o.getX(_ + 2);
            s = br(this, p, t, n, c, h, u, C, R, P), s && (s.faceIndex = Math.floor(_ / 3), s.face.materialIndex = g.materialIndex, e.push(s));
          }
        }
      else {
        const m = Math.max(0, f.start), v = Math.min(o.count, f.start + f.count);
        for (let g = m, p = v; g < p; g += 3) {
          const S = o.getX(g), M = o.getX(g + 1), _ = o.getX(g + 2);
          s = br(this, a, t, n, c, h, u, S, M, _), s && (s.faceIndex = Math.floor(g / 3), e.push(s));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let m = 0, v = d.length; m < v; m++) {
          const g = d[m], p = a[g.materialIndex], S = Math.max(g.start, f.start), M = Math.min(l.count, Math.min(g.start + g.count, f.start + f.count));
          for (let _ = S, F = M; _ < F; _ += 3) {
            const C = _, R = _ + 1, P = _ + 2;
            s = br(this, p, t, n, c, h, u, C, R, P), s && (s.faceIndex = Math.floor(_ / 3), s.face.materialIndex = g.materialIndex, e.push(s));
          }
        }
      else {
        const m = Math.max(0, f.start), v = Math.min(l.count, f.start + f.count);
        for (let g = m, p = v; g < p; g += 3) {
          const S = g, M = g + 1, _ = g + 2;
          s = br(this, a, t, n, c, h, u, S, M, _), s && (s.faceIndex = Math.floor(g / 3), e.push(s));
        }
      }
  }
}
function lh(i, t, e, n, s, r, a, o) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(a, r, s, !0, o) : l = n.intersectTriangle(s, r, a, t.side === 0, o), l === null) return null;
  Tr.copy(o), Tr.applyMatrix4(i.matrixWorld);
  const c = e.ray.origin.distanceTo(Tr);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: Tr.clone(),
    object: i
  };
}
function br(i, t, e, n, s, r, a, o, l, c) {
  i.getVertexPosition(o, yr), i.getVertexPosition(l, Sr), i.getVertexPosition(c, wr);
  const h = lh(i, t, e, n, yr, Sr, wr, Jo);
  if (h) {
    const u = new b();
    dn.getBarycoord(Jo, yr, Sr, wr, u), s && (h.uv = dn.getInterpolatedAttribute(s, o, l, c, u, new at())), r && (h.uv1 = dn.getInterpolatedAttribute(r, o, l, c, u, new at())), a && (h.normal = dn.getInterpolatedAttribute(a, o, l, c, u, new b()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = {
      a: o,
      b: l,
      c,
      normal: new b(),
      materialIndex: 0
    };
    dn.getNormal(yr, Sr, wr, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class de extends Me {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: a
    };
    const o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    const l = [], c = [], h = [], u = [];
    let d = 0, f = 0;
    m("z", "y", "x", -1, -1, n, e, t, a, r, 0), m("z", "y", "x", 1, -1, n, e, -t, a, r, 1), m("x", "z", "y", 1, 1, t, n, e, s, a, 2), m("x", "z", "y", 1, -1, t, n, -e, s, a, 3), m("x", "y", "z", 1, -1, t, e, n, s, r, 4), m("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new Qt(c, 3)), this.setAttribute("normal", new Qt(h, 3)), this.setAttribute("uv", new Qt(u, 2));
    function m(v, g, p, S, M, _, F, C, R, P, T) {
      const w = _ / R, D = F / P, G = _ / 2, k = F / 2, Y = C / 2, et = R + 1, $ = P + 1;
      let st = 0, q = 0;
      const ct = new b();
      for (let wt = 0; wt < $; wt++) {
        const Mt = wt * D - k;
        for (let Wt = 0; Wt < et; Wt++) {
          const he = Wt * w - G;
          ct[v] = he * S, ct[g] = Mt * M, ct[p] = Y, c.push(ct.x, ct.y, ct.z), ct[v] = 0, ct[g] = 0, ct[p] = C > 0 ? 1 : -1, h.push(ct.x, ct.y, ct.z), u.push(Wt / R), u.push(1 - wt / P), st += 1;
        }
      }
      for (let wt = 0; wt < P; wt++)
        for (let Mt = 0; Mt < R; Mt++) {
          const Wt = d + Mt + et * wt, he = d + Mt + et * (wt + 1), K = d + (Mt + 1) + et * (wt + 1), ot = d + (Mt + 1) + et * wt;
          l.push(Wt, he, ot), l.push(he, K, ot), q += 6;
        }
      o.addGroup(f, q, T), f += q, d += st;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new de(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function rs(i) {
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
function Je(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = rs(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function ch(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function oc(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : ie.workingColorSpace;
}
const Wr = { clone: rs, merge: Je };
var hh = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, uh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Le extends ni {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = hh, this.fragmentShader = uh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = rs(t.uniforms), this.uniformsGroups = ch(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const a = this.uniforms[s].value;
      a && a.isTexture ? e.uniforms[s] = {
        type: "t",
        value: a.toJSON(t).uuid
      } : a && a.isColor ? e.uniforms[s] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: a.toArray()
      } : e.uniforms[s] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class lc extends Pe {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new ce(), this.projectionMatrix = new ce(), this.projectionMatrixInverse = new ce(), this.coordinateSystem = 2e3;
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
const Qn = /* @__PURE__ */ new b(), jo = /* @__PURE__ */ new at(), Qo = /* @__PURE__ */ new at();
class on extends lc {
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
    this.fov = Wa * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(oa * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Wa * 2 * Math.atan(
      Math.tan(oa * 0.5 * this.fov) / this.zoom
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
    Qn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Qn.x, Qn.y).multiplyScalar(-t / Qn.z), Qn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(Qn.x, Qn.y).multiplyScalar(-t / Qn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, jo, Qo), e.subVectors(Qo, jo);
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
  setViewOffset(t, e, n, s, r, a) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(oa * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * s / l, e -= a.offsetY * n / c, s *= a.width / l, n *= a.height / c;
    }
    const o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const qi = -90, Yi = 1;
class dh extends Pe {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new on(qi, Yi, t, e);
    s.layers = this.layers, this.add(s);
    const r = new on(qi, Yi, t, e);
    r.layers = this.layers, this.add(r);
    const a = new on(qi, Yi, t, e);
    a.layers = this.layers, this.add(a);
    const o = new on(qi, Yi, t, e);
    o.layers = this.layers, this.add(o);
    const l = new on(qi, Yi, t, e);
    l.layers = this.layers, this.add(l);
    const c = new on(qi, Yi, t, e);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, s, r, a, o, l] = e;
    for (const c of e) this.remove(c);
    if (t === 2e3)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (t === 2001)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const c of e)
      this.add(c), c.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), m = t.xr.enabled;
    t.xr.enabled = !1;
    const v = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, a), t.setRenderTarget(n, 2, s), t.render(e, o), t.setRenderTarget(n, 3, s), t.render(e, l), t.setRenderTarget(n, 4, s), t.render(e, c), n.texture.generateMipmaps = v, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, d, f), t.xr.enabled = m, n.texture.needsPMREMUpdate = !0;
  }
}
class cc extends He {
  constructor(t, e, n, s, r, a, o, l, c, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : 301, super(t, e, n, s, r, a, o, l, c, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class fh extends Mn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new cc(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, s = new de(5, 5, 5), r = new Le({
      name: "CubemapFromEquirect",
      uniforms: rs(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new it(s, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new dh(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
const Ca = /* @__PURE__ */ new b(), ph = /* @__PURE__ */ new b(), mh = /* @__PURE__ */ new Ht();
class mi {
  constructor(t = new b(1, 0, 0), e = 0) {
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
    const s = Ca.subVectors(n, e).cross(ph.subVectors(t, e)).normalize();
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
    const n = t.delta(Ca), s = this.normal.dot(n);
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
    const n = e || mh.getNormalMatrix(t), s = this.coplanarPoint(Ca).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
const ui = /* @__PURE__ */ new Mi(), Ar = /* @__PURE__ */ new b();
class to {
  constructor(t = new mi(), e = new mi(), n = new mi(), s = new mi(), r = new mi(), a = new mi()) {
    this.planes = [t, e, n, s, r, a];
  }
  set(t, e, n, s, r, a) {
    const o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = 2e3) {
    const n = this.planes, s = t.elements, r = s[0], a = s[1], o = s[2], l = s[3], c = s[4], h = s[5], u = s[6], d = s[7], f = s[8], m = s[9], v = s[10], g = s[11], p = s[12], S = s[13], M = s[14], _ = s[15];
    if (n[0].setComponents(l - r, d - c, g - f, _ - p).normalize(), n[1].setComponents(l + r, d + c, g + f, _ + p).normalize(), n[2].setComponents(l + a, d + h, g + m, _ + S).normalize(), n[3].setComponents(l - a, d - h, g - m, _ - S).normalize(), n[4].setComponents(l - o, d - u, g - v, _ - M).normalize(), e === 2e3)
      n[5].setComponents(l + o, d + u, g + v, _ + M).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, v, M).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(ui);
  }
  intersectsSprite(t) {
    return ui.center.set(0, 0, 0), ui.radius = 0.7071067811865476, ui.applyMatrix4(t.matrixWorld), this.intersectsSphere(ui);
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
      if (Ar.x = s.normal.x > 0 ? t.max.x : t.min.x, Ar.y = s.normal.y > 0 ? t.max.y : t.min.y, Ar.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Ar) < 0)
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
function hc() {
  let i = null, t = !1, e = null, n = null;
  function s(r, a) {
    e(r, a), n = i.requestAnimationFrame(s);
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
function gh(i) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, u = c.byteLength, d = i.createBuffer();
    i.bindBuffer(l, d), i.bufferData(l, c, h), o.onUploadCallback();
    let f;
    if (c instanceof Float32Array)
      f = i.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? f = i.HALF_FLOAT : f = i.UNSIGNED_SHORT;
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
      version: o.version,
      size: u
    };
  }
  function n(o, l, c) {
    const h = l.array, u = l.updateRanges;
    if (i.bindBuffer(c, o), u.length === 0)
      i.bufferSubData(c, 0, h);
    else {
      u.sort((f, m) => f.start - m.start);
      let d = 0;
      for (let f = 1; f < u.length; f++) {
        const m = u[d], v = u[f];
        v.start <= m.start + m.count + 1 ? m.count = Math.max(
          m.count,
          v.start + v.count - m.start
        ) : (++d, u[d] = v);
      }
      u.length = d + 1;
      for (let f = 0, m = u.length; f < m; f++) {
        const v = u[f];
        i.bufferSubData(
          c,
          v.start * h.BYTES_PER_ELEMENT,
          h,
          v.start,
          v.count
        );
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    const l = t.get(o);
    l && (i.deleteBuffer(l.buffer), t.delete(o));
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
    get: s,
    remove: r,
    update: a
  };
}
class un extends Me {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(s), c = o + 1, h = l + 1, u = t / o, d = e / l, f = [], m = [], v = [], g = [];
    for (let p = 0; p < h; p++) {
      const S = p * d - a;
      for (let M = 0; M < c; M++) {
        const _ = M * u - r;
        m.push(_, -S, 0), v.push(0, 0, 1), g.push(M / o), g.push(1 - p / l);
      }
    }
    for (let p = 0; p < l; p++)
      for (let S = 0; S < o; S++) {
        const M = S + c * p, _ = S + c * (p + 1), F = S + 1 + c * (p + 1), C = S + 1 + c * p;
        f.push(M, _, C), f.push(_, F, C);
      }
    this.setIndex(f), this.setAttribute("position", new Qt(m, 3)), this.setAttribute("normal", new Qt(v, 3)), this.setAttribute("uv", new Qt(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new un(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var vh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, _h = `#ifdef USE_ALPHAHASH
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
#endif`, xh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Mh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, yh = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Sh = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, wh = `#ifdef USE_AOMAP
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
#endif`, Eh = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Th = `#ifdef USE_BATCHING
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
#endif`, bh = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Ah = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Ch = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Rh = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Ph = `#ifdef USE_IRIDESCENCE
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
#endif`, Dh = `#ifdef USE_BUMPMAP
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
#endif`, Lh = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Fh = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Ih = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Uh = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Nh = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Bh = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Oh = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, zh = `#if defined( USE_COLOR_ALPHA )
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
#endif`, kh = `#define PI 3.141592653589793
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
} // validated`, Gh = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Vh = `vec3 transformedNormal = objectNormal;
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
#endif`, Hh = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Wh = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Xh = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, qh = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Yh = "gl_FragColor = linearToOutputTexel( gl_FragColor );", $h = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Zh = `#ifdef USE_ENVMAP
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
#endif`, Kh = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Jh = `#ifdef USE_ENVMAP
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
#endif`, jh = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Qh = `#ifdef USE_ENVMAP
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
#endif`, tu = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, eu = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, nu = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, iu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, su = `#ifdef USE_GRADIENTMAP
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
}`, ru = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, au = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, ou = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, lu = `uniform bool receiveShadow;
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
#endif`, cu = `#ifdef USE_ENVMAP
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
#endif`, hu = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, uu = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, du = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, fu = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, pu = `PhysicalMaterial material;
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
#endif`, mu = `struct PhysicalMaterial {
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
}`, gu = `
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
#endif`, vu = `#if defined( RE_IndirectDiffuse )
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
#endif`, _u = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, xu = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Mu = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, yu = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Su = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, wu = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Eu = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Tu = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, bu = `#if defined( USE_POINTS_UV )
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
#endif`, Au = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Cu = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Ru = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Pu = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Du = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Lu = `#ifdef USE_MORPHTARGETS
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
#endif`, Fu = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Iu = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, Uu = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, Nu = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Bu = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Ou = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, zu = `#ifdef USE_NORMALMAP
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
#endif`, ku = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Gu = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Vu = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Hu = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Wu = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Xu = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, qu = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Yu = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, $u = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Zu = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Ku = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Ju = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, ju = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Qu = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, td = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, ed = `float getShadowMask() {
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
}`, nd = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, id = `#ifdef USE_SKINNING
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
#endif`, sd = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, rd = `#ifdef USE_SKINNING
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
#endif`, ad = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, od = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, ld = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, cd = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, hd = `#ifdef USE_TRANSMISSION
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
#endif`, ud = `#ifdef USE_TRANSMISSION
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
#endif`, dd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, fd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, pd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, md = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const gd = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, vd = `uniform sampler2D t2D;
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
}`, _d = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, xd = `#ifdef ENVMAP_TYPE_CUBE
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
}`, Md = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, yd = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Sd = `#include <common>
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
}`, wd = `#if DEPTH_PACKING == 3200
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
}`, Ed = `#define DISTANCE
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
}`, Td = `#define DISTANCE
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
}`, bd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Ad = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Cd = `uniform float scale;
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
}`, Rd = `uniform vec3 diffuse;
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
}`, Pd = `#include <common>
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
}`, Dd = `uniform vec3 diffuse;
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
}`, Ld = `#define LAMBERT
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
}`, Fd = `#define LAMBERT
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
}`, Id = `#define MATCAP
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
}`, Ud = `#define MATCAP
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
}`, Nd = `#define NORMAL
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
}`, Bd = `#define NORMAL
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
}`, Od = `#define PHONG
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
}`, zd = `#define PHONG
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
}`, kd = `#define STANDARD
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
}`, Gd = `#define STANDARD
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
}`, Vd = `#define TOON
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
}`, Hd = `#define TOON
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
}`, Wd = `uniform float size;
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
}`, Xd = `uniform vec3 diffuse;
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
}`, qd = `#include <common>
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
}`, Yd = `uniform vec3 color;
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
}`, $d = `uniform float rotation;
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
}`, Zd = `uniform vec3 diffuse;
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
}`, qt = {
  alphahash_fragment: vh,
  alphahash_pars_fragment: _h,
  alphamap_fragment: xh,
  alphamap_pars_fragment: Mh,
  alphatest_fragment: yh,
  alphatest_pars_fragment: Sh,
  aomap_fragment: wh,
  aomap_pars_fragment: Eh,
  batching_pars_vertex: Th,
  batching_vertex: bh,
  begin_vertex: Ah,
  beginnormal_vertex: Ch,
  bsdfs: Rh,
  iridescence_fragment: Ph,
  bumpmap_pars_fragment: Dh,
  clipping_planes_fragment: Lh,
  clipping_planes_pars_fragment: Fh,
  clipping_planes_pars_vertex: Ih,
  clipping_planes_vertex: Uh,
  color_fragment: Nh,
  color_pars_fragment: Bh,
  color_pars_vertex: Oh,
  color_vertex: zh,
  common: kh,
  cube_uv_reflection_fragment: Gh,
  defaultnormal_vertex: Vh,
  displacementmap_pars_vertex: Hh,
  displacementmap_vertex: Wh,
  emissivemap_fragment: Xh,
  emissivemap_pars_fragment: qh,
  colorspace_fragment: Yh,
  colorspace_pars_fragment: $h,
  envmap_fragment: Zh,
  envmap_common_pars_fragment: Kh,
  envmap_pars_fragment: Jh,
  envmap_pars_vertex: jh,
  envmap_physical_pars_fragment: cu,
  envmap_vertex: Qh,
  fog_vertex: tu,
  fog_pars_vertex: eu,
  fog_fragment: nu,
  fog_pars_fragment: iu,
  gradientmap_pars_fragment: su,
  lightmap_pars_fragment: ru,
  lights_lambert_fragment: au,
  lights_lambert_pars_fragment: ou,
  lights_pars_begin: lu,
  lights_toon_fragment: hu,
  lights_toon_pars_fragment: uu,
  lights_phong_fragment: du,
  lights_phong_pars_fragment: fu,
  lights_physical_fragment: pu,
  lights_physical_pars_fragment: mu,
  lights_fragment_begin: gu,
  lights_fragment_maps: vu,
  lights_fragment_end: _u,
  logdepthbuf_fragment: xu,
  logdepthbuf_pars_fragment: Mu,
  logdepthbuf_pars_vertex: yu,
  logdepthbuf_vertex: Su,
  map_fragment: wu,
  map_pars_fragment: Eu,
  map_particle_fragment: Tu,
  map_particle_pars_fragment: bu,
  metalnessmap_fragment: Au,
  metalnessmap_pars_fragment: Cu,
  morphinstance_vertex: Ru,
  morphcolor_vertex: Pu,
  morphnormal_vertex: Du,
  morphtarget_pars_vertex: Lu,
  morphtarget_vertex: Fu,
  normal_fragment_begin: Iu,
  normal_fragment_maps: Uu,
  normal_pars_fragment: Nu,
  normal_pars_vertex: Bu,
  normal_vertex: Ou,
  normalmap_pars_fragment: zu,
  clearcoat_normal_fragment_begin: ku,
  clearcoat_normal_fragment_maps: Gu,
  clearcoat_pars_fragment: Vu,
  iridescence_pars_fragment: Hu,
  opaque_fragment: Wu,
  packing: Xu,
  premultiplied_alpha_fragment: qu,
  project_vertex: Yu,
  dithering_fragment: $u,
  dithering_pars_fragment: Zu,
  roughnessmap_fragment: Ku,
  roughnessmap_pars_fragment: Ju,
  shadowmap_pars_fragment: ju,
  shadowmap_pars_vertex: Qu,
  shadowmap_vertex: td,
  shadowmask_pars_fragment: ed,
  skinbase_vertex: nd,
  skinning_pars_vertex: id,
  skinning_vertex: sd,
  skinnormal_vertex: rd,
  specularmap_fragment: ad,
  specularmap_pars_fragment: od,
  tonemapping_fragment: ld,
  tonemapping_pars_fragment: cd,
  transmission_fragment: hd,
  transmission_pars_fragment: ud,
  uv_pars_fragment: dd,
  uv_pars_vertex: fd,
  uv_vertex: pd,
  worldpos_vertex: md,
  background_vert: gd,
  background_frag: vd,
  backgroundCube_vert: _d,
  backgroundCube_frag: xd,
  cube_vert: Md,
  cube_frag: yd,
  depth_vert: Sd,
  depth_frag: wd,
  distanceRGBA_vert: Ed,
  distanceRGBA_frag: Td,
  equirect_vert: bd,
  equirect_frag: Ad,
  linedashed_vert: Cd,
  linedashed_frag: Rd,
  meshbasic_vert: Pd,
  meshbasic_frag: Dd,
  meshlambert_vert: Ld,
  meshlambert_frag: Fd,
  meshmatcap_vert: Id,
  meshmatcap_frag: Ud,
  meshnormal_vert: Nd,
  meshnormal_frag: Bd,
  meshphong_vert: Od,
  meshphong_frag: zd,
  meshphysical_vert: kd,
  meshphysical_frag: Gd,
  meshtoon_vert: Vd,
  meshtoon_frag: Hd,
  points_vert: Wd,
  points_frag: Xd,
  shadow_vert: qd,
  shadow_frag: Yd,
  sprite_vert: $d,
  sprite_frag: Zd
}, dt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new gt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Ht() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Ht() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Ht() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Ht() },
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
    aoMapTransform: { value: /* @__PURE__ */ new Ht() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Ht() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Ht() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Ht() },
    normalScale: { value: /* @__PURE__ */ new at(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Ht() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Ht() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Ht() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Ht() }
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
    alphaMapTransform: { value: /* @__PURE__ */ new Ht() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Ht() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new gt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new at(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Ht() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Ht() },
    alphaTest: { value: 0 }
  }
}, En = {
  basic: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.specularmap,
      dt.envmap,
      dt.aomap,
      dt.lightmap,
      dt.fog
    ]),
    vertexShader: qt.meshbasic_vert,
    fragmentShader: qt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.specularmap,
      dt.envmap,
      dt.aomap,
      dt.lightmap,
      dt.emissivemap,
      dt.bumpmap,
      dt.normalmap,
      dt.displacementmap,
      dt.fog,
      dt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) }
      }
    ]),
    vertexShader: qt.meshlambert_vert,
    fragmentShader: qt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.specularmap,
      dt.envmap,
      dt.aomap,
      dt.lightmap,
      dt.emissivemap,
      dt.bumpmap,
      dt.normalmap,
      dt.displacementmap,
      dt.fog,
      dt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) },
        specular: { value: /* @__PURE__ */ new gt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: qt.meshphong_vert,
    fragmentShader: qt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.envmap,
      dt.aomap,
      dt.lightmap,
      dt.emissivemap,
      dt.bumpmap,
      dt.normalmap,
      dt.displacementmap,
      dt.roughnessmap,
      dt.metalnessmap,
      dt.fog,
      dt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: qt.meshphysical_vert,
    fragmentShader: qt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.aomap,
      dt.lightmap,
      dt.emissivemap,
      dt.bumpmap,
      dt.normalmap,
      dt.displacementmap,
      dt.gradientmap,
      dt.fog,
      dt.lights,
      {
        emissive: { value: /* @__PURE__ */ new gt(0) }
      }
    ]),
    vertexShader: qt.meshtoon_vert,
    fragmentShader: qt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.bumpmap,
      dt.normalmap,
      dt.displacementmap,
      dt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: qt.meshmatcap_vert,
    fragmentShader: qt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Je([
      dt.points,
      dt.fog
    ]),
    vertexShader: qt.points_vert,
    fragmentShader: qt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: qt.linedashed_vert,
    fragmentShader: qt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.displacementmap
    ]),
    vertexShader: qt.depth_vert,
    fragmentShader: qt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.bumpmap,
      dt.normalmap,
      dt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: qt.meshnormal_vert,
    fragmentShader: qt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Je([
      dt.sprite,
      dt.fog
    ]),
    vertexShader: qt.sprite_vert,
    fragmentShader: qt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Ht() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: qt.background_vert,
    fragmentShader: qt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Ht() }
    },
    vertexShader: qt.backgroundCube_vert,
    fragmentShader: qt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: qt.cube_vert,
    fragmentShader: qt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: qt.equirect_vert,
    fragmentShader: qt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Je([
      dt.common,
      dt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new b() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: qt.distanceRGBA_vert,
    fragmentShader: qt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Je([
      dt.lights,
      dt.fog,
      {
        color: { value: /* @__PURE__ */ new gt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: qt.shadow_vert,
    fragmentShader: qt.shadow_frag
  }
};
En.physical = {
  uniforms: /* @__PURE__ */ Je([
    En.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Ht() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Ht() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new at(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Ht() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Ht() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Ht() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new gt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Ht() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Ht() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Ht() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new at() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Ht() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new gt(0) },
      specularColor: { value: /* @__PURE__ */ new gt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Ht() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Ht() },
      anisotropyVector: { value: /* @__PURE__ */ new at() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Ht() }
    }
  ]),
  vertexShader: qt.meshphysical_vert,
  fragmentShader: qt.meshphysical_frag
};
const Cr = { r: 0, b: 0, g: 0 }, di = /* @__PURE__ */ new An(), Kd = /* @__PURE__ */ new ce();
function Jd(i, t, e, n, s, r, a) {
  const o = new gt(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, d = 0, f = null;
  function m(S) {
    let M = S.isScene === !0 ? S.background : null;
    return M && M.isTexture && (M = (S.backgroundBlurriness > 0 ? e : t).get(M)), M;
  }
  function v(S) {
    let M = !1;
    const _ = m(S);
    _ === null ? p(o, l) : _ && _.isColor && (p(_, 1), M = !0);
    const F = i.xr.getEnvironmentBlendMode();
    F === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : F === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i.autoClear || M) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function g(S, M) {
    const _ = m(M);
    _ && (_.isCubeTexture || _.mapping === 306) ? (h === void 0 && (h = new it(
      new de(1, 1, 1),
      new Le({
        name: "BackgroundCubeMaterial",
        uniforms: rs(En.backgroundCube.uniforms),
        vertexShader: En.backgroundCube.vertexShader,
        fragmentShader: En.backgroundCube.fragmentShader,
        side: 1,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(F, C, R) {
      this.matrixWorld.copyPosition(R.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), di.copy(M.backgroundRotation), di.x *= -1, di.y *= -1, di.z *= -1, _.isCubeTexture && _.isRenderTargetTexture === !1 && (di.y *= -1, di.z *= -1), h.material.uniforms.envMap.value = _, h.material.uniforms.flipEnvMap.value = _.isCubeTexture && _.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = M.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kd.makeRotationFromEuler(di)), h.material.toneMapped = ie.getTransfer(_.colorSpace) !== ge, (u !== _ || d !== _.version || f !== i.toneMapping) && (h.material.needsUpdate = !0, u = _, d = _.version, f = i.toneMapping), h.layers.enableAll(), S.unshift(h, h.geometry, h.material, 0, 0, null)) : _ && _.isTexture && (c === void 0 && (c = new it(
      new un(2, 2),
      new Le({
        name: "BackgroundMaterial",
        uniforms: rs(En.background.uniforms),
        vertexShader: En.background.vertexShader,
        fragmentShader: En.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(c)), c.material.uniforms.t2D.value = _, c.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, c.material.toneMapped = ie.getTransfer(_.colorSpace) !== ge, _.matrixAutoUpdate === !0 && _.updateMatrix(), c.material.uniforms.uvTransform.value.copy(_.matrix), (u !== _ || d !== _.version || f !== i.toneMapping) && (c.material.needsUpdate = !0, u = _, d = _.version, f = i.toneMapping), c.layers.enableAll(), S.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function p(S, M) {
    S.getRGB(Cr, oc(i)), n.buffers.color.setClear(Cr.r, Cr.g, Cr.b, M, a);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(S, M = 1) {
      o.set(S), l = M, p(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(S) {
      l = S, p(o, l);
    },
    render: v,
    addToRenderList: g
  };
}
function jd(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = d(null);
  let r = s, a = !1;
  function o(w, D, G, k, Y) {
    let et = !1;
    const $ = u(k, G, D);
    r !== $ && (r = $, c(r.object)), et = f(w, k, G, Y), et && m(w, k, G, Y), Y !== null && t.update(Y, i.ELEMENT_ARRAY_BUFFER), (et || a) && (a = !1, _(w, D, G, k), Y !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(Y).buffer));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(w) {
    return i.bindVertexArray(w);
  }
  function h(w) {
    return i.deleteVertexArray(w);
  }
  function u(w, D, G) {
    const k = G.wireframe === !0;
    let Y = n[w.id];
    Y === void 0 && (Y = {}, n[w.id] = Y);
    let et = Y[D.id];
    et === void 0 && (et = {}, Y[D.id] = et);
    let $ = et[k];
    return $ === void 0 && ($ = d(l()), et[k] = $), $;
  }
  function d(w) {
    const D = [], G = [], k = [];
    for (let Y = 0; Y < e; Y++)
      D[Y] = 0, G[Y] = 0, k[Y] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: D,
      enabledAttributes: G,
      attributeDivisors: k,
      object: w,
      attributes: {},
      index: null
    };
  }
  function f(w, D, G, k) {
    const Y = r.attributes, et = D.attributes;
    let $ = 0;
    const st = G.getAttributes();
    for (const q in st)
      if (st[q].location >= 0) {
        const wt = Y[q];
        let Mt = et[q];
        if (Mt === void 0 && (q === "instanceMatrix" && w.instanceMatrix && (Mt = w.instanceMatrix), q === "instanceColor" && w.instanceColor && (Mt = w.instanceColor)), wt === void 0 || wt.attribute !== Mt || Mt && wt.data !== Mt.data) return !0;
        $++;
      }
    return r.attributesNum !== $ || r.index !== k;
  }
  function m(w, D, G, k) {
    const Y = {}, et = D.attributes;
    let $ = 0;
    const st = G.getAttributes();
    for (const q in st)
      if (st[q].location >= 0) {
        let wt = et[q];
        wt === void 0 && (q === "instanceMatrix" && w.instanceMatrix && (wt = w.instanceMatrix), q === "instanceColor" && w.instanceColor && (wt = w.instanceColor));
        const Mt = {};
        Mt.attribute = wt, wt && wt.data && (Mt.data = wt.data), Y[q] = Mt, $++;
      }
    r.attributes = Y, r.attributesNum = $, r.index = k;
  }
  function v() {
    const w = r.newAttributes;
    for (let D = 0, G = w.length; D < G; D++)
      w[D] = 0;
  }
  function g(w) {
    p(w, 0);
  }
  function p(w, D) {
    const G = r.newAttributes, k = r.enabledAttributes, Y = r.attributeDivisors;
    G[w] = 1, k[w] === 0 && (i.enableVertexAttribArray(w), k[w] = 1), Y[w] !== D && (i.vertexAttribDivisor(w, D), Y[w] = D);
  }
  function S() {
    const w = r.newAttributes, D = r.enabledAttributes;
    for (let G = 0, k = D.length; G < k; G++)
      D[G] !== w[G] && (i.disableVertexAttribArray(G), D[G] = 0);
  }
  function M(w, D, G, k, Y, et, $) {
    $ === !0 ? i.vertexAttribIPointer(w, D, G, Y, et) : i.vertexAttribPointer(w, D, G, k, Y, et);
  }
  function _(w, D, G, k) {
    v();
    const Y = k.attributes, et = G.getAttributes(), $ = D.defaultAttributeValues;
    for (const st in et) {
      const q = et[st];
      if (q.location >= 0) {
        let ct = Y[st];
        if (ct === void 0 && (st === "instanceMatrix" && w.instanceMatrix && (ct = w.instanceMatrix), st === "instanceColor" && w.instanceColor && (ct = w.instanceColor)), ct !== void 0) {
          const wt = ct.normalized, Mt = ct.itemSize, Wt = t.get(ct);
          if (Wt === void 0) continue;
          const he = Wt.buffer, K = Wt.type, ot = Wt.bytesPerElement, Tt = K === i.INT || K === i.UNSIGNED_INT || ct.gpuType === 1013;
          if (ct.isInterleavedBufferAttribute) {
            const ht = ct.data, Dt = ht.stride, zt = ct.offset;
            if (ht.isInstancedInterleavedBuffer) {
              for (let Xt = 0; Xt < q.locationSize; Xt++)
                p(q.location + Xt, ht.meshPerAttribute);
              w.isInstancedMesh !== !0 && k._maxInstanceCount === void 0 && (k._maxInstanceCount = ht.meshPerAttribute * ht.count);
            } else
              for (let Xt = 0; Xt < q.locationSize; Xt++)
                g(q.location + Xt);
            i.bindBuffer(i.ARRAY_BUFFER, he);
            for (let Xt = 0; Xt < q.locationSize; Xt++)
              M(
                q.location + Xt,
                Mt / q.locationSize,
                K,
                wt,
                Dt * ot,
                (zt + Mt / q.locationSize * Xt) * ot,
                Tt
              );
          } else {
            if (ct.isInstancedBufferAttribute) {
              for (let ht = 0; ht < q.locationSize; ht++)
                p(q.location + ht, ct.meshPerAttribute);
              w.isInstancedMesh !== !0 && k._maxInstanceCount === void 0 && (k._maxInstanceCount = ct.meshPerAttribute * ct.count);
            } else
              for (let ht = 0; ht < q.locationSize; ht++)
                g(q.location + ht);
            i.bindBuffer(i.ARRAY_BUFFER, he);
            for (let ht = 0; ht < q.locationSize; ht++)
              M(
                q.location + ht,
                Mt / q.locationSize,
                K,
                wt,
                Mt * ot,
                Mt / q.locationSize * ht * ot,
                Tt
              );
          }
        } else if ($ !== void 0) {
          const wt = $[st];
          if (wt !== void 0)
            switch (wt.length) {
              case 2:
                i.vertexAttrib2fv(q.location, wt);
                break;
              case 3:
                i.vertexAttrib3fv(q.location, wt);
                break;
              case 4:
                i.vertexAttrib4fv(q.location, wt);
                break;
              default:
                i.vertexAttrib1fv(q.location, wt);
            }
        }
      }
    }
    S();
  }
  function F() {
    P();
    for (const w in n) {
      const D = n[w];
      for (const G in D) {
        const k = D[G];
        for (const Y in k)
          h(k[Y].object), delete k[Y];
        delete D[G];
      }
      delete n[w];
    }
  }
  function C(w) {
    if (n[w.id] === void 0) return;
    const D = n[w.id];
    for (const G in D) {
      const k = D[G];
      for (const Y in k)
        h(k[Y].object), delete k[Y];
      delete D[G];
    }
    delete n[w.id];
  }
  function R(w) {
    for (const D in n) {
      const G = n[D];
      if (G[w.id] === void 0) continue;
      const k = G[w.id];
      for (const Y in k)
        h(k[Y].object), delete k[Y];
      delete G[w.id];
    }
  }
  function P() {
    T(), a = !0, r !== s && (r = s, c(r.object));
  }
  function T() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: o,
    reset: P,
    resetDefaultState: T,
    dispose: F,
    releaseStatesOfGeometry: C,
    releaseStatesOfProgram: R,
    initAttributes: v,
    enableAttribute: g,
    disableUnusedAttributes: S
  };
}
function Qd(i, t, e) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, h) {
    i.drawArrays(n, c, h), e.update(h, n, 1);
  }
  function a(c, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function o(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let f = 0;
    for (let m = 0; m < u; m++)
      f += h[m];
    e.update(f, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let m = 0; m < c.length; m++)
        a(c[m], h[m], d[m]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let m = 0;
      for (let v = 0; v < u; v++)
        m += h[v] * d[v];
      e.update(m, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function tf(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const R = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function a(R) {
    return !(R !== 1023 && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    const P = R === 1016 && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(R !== 1009 && n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    R !== 1015 && !P);
  }
  function l(R) {
    if (R === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      R = "mediump";
    }
    return R === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  const u = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), m = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_TEXTURE_SIZE), g = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), p = i.getParameter(i.MAX_VERTEX_ATTRIBS), S = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), M = i.getParameter(i.MAX_VARYING_VECTORS), _ = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), F = m > 0, C = i.getParameter(i.MAX_SAMPLES);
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
    maxTextures: f,
    maxVertexTextures: m,
    maxTextureSize: v,
    maxCubemapSize: g,
    maxAttributes: p,
    maxVertexUniforms: S,
    maxVaryings: M,
    maxFragmentUniforms: _,
    vertexTextures: F,
    maxSamples: C
  };
}
function ef(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const a = new mi(), o = new Ht(), l = { value: null, needsUpdate: !1 };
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
    const m = u.clippingPlanes, v = u.clipIntersection, g = u.clipShadows, p = i.get(u);
    if (!s || m === null || m.length === 0 || r && !g)
      r ? h(null) : c();
    else {
      const S = r ? 0 : n, M = S * 4;
      let _ = p.clippingState || null;
      l.value = _, _ = h(m, d, M, f);
      for (let F = 0; F !== M; ++F)
        _[F] = e[F];
      p.clippingState = _, this.numIntersection = v ? this.numPlanes : 0, this.numPlanes += S;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, d, f, m) {
    const v = u !== null ? u.length : 0;
    let g = null;
    if (v !== 0) {
      if (g = l.value, m !== !0 || g === null) {
        const p = f + v * 4, S = d.matrixWorldInverse;
        o.getNormalMatrix(S), (g === null || g.length < p) && (g = new Float32Array(p));
        for (let M = 0, _ = f; M !== v; ++M, _ += 4)
          a.copy(u[M]).applyMatrix4(S, o), a.normal.toArray(g, _), g[_ + 3] = a.constant;
      }
      l.value = g, l.needsUpdate = !0;
    }
    return t.numPlanes = v, t.numIntersection = 0, g;
  }
}
function nf(i) {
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
            const c = new fh(l.height);
            return c.fromEquirectangularTexture(i, a), t.set(a, c), a.addEventListener("dispose", s), e(c.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function s(a) {
    const o = a.target;
    o.removeEventListener("dispose", s);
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
class eo extends lc {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - t, a = n + t, o = s + e, l = s - e;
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
const es = 4, tl = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], vi = 20, Ra = /* @__PURE__ */ new eo(), el = /* @__PURE__ */ new gt();
let Pa = null, Da = 0, La = 0, Fa = !1;
const gi = (1 + Math.sqrt(5)) / 2, $i = 1 / gi, nl = [
  /* @__PURE__ */ new b(-gi, $i, 0),
  /* @__PURE__ */ new b(gi, $i, 0),
  /* @__PURE__ */ new b(-$i, 0, gi),
  /* @__PURE__ */ new b($i, 0, gi),
  /* @__PURE__ */ new b(0, gi, -$i),
  /* @__PURE__ */ new b(0, gi, $i),
  /* @__PURE__ */ new b(-1, 1, -1),
  /* @__PURE__ */ new b(1, 1, -1),
  /* @__PURE__ */ new b(-1, 1, 1),
  /* @__PURE__ */ new b(1, 1, 1)
];
class il {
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
    Pa = this._renderer.getRenderTarget(), Da = this._renderer.getActiveCubeFace(), La = this._renderer.getActiveMipmapLevel(), Fa = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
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
    this._cubemapMaterial === null && (this._cubemapMaterial = al(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = rl(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Pa, Da, La), this._renderer.xr.enabled = Fa, t.scissorTest = !1, Rr(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Pa = this._renderer.getRenderTarget(), Da = this._renderer.getActiveCubeFace(), La = this._renderer.getActiveMipmapLevel(), Fa = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: os,
      depthBuffer: !1
    }, s = sl(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = sl(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = sf(r)), this._blurMaterial = rf(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new it(this._lodPlanes[0], t);
    this._renderer.compile(e, Ra);
  }
  _sceneToCubeUV(t, e, n, s) {
    const o = new on(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, d = h.toneMapping;
    h.getClearColor(el), h.toneMapping = 0, h.autoClear = !1;
    const f = new Te({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), m = new it(new de(), f);
    let v = !1;
    const g = t.background;
    g ? g.isColor && (f.color.copy(g), t.background = null, v = !0) : (f.color.copy(el), v = !0);
    for (let p = 0; p < 6; p++) {
      const S = p % 3;
      S === 0 ? (o.up.set(0, l[p], 0), o.lookAt(c[p], 0, 0)) : S === 1 ? (o.up.set(0, 0, l[p]), o.lookAt(0, c[p], 0)) : (o.up.set(0, l[p], 0), o.lookAt(0, 0, c[p]));
      const M = this._cubeSize;
      Rr(s, S * M, p > 2 ? M : 0, M, M), h.setRenderTarget(s), v && h.render(m, o), h.render(t, o);
    }
    m.geometry.dispose(), m.material.dispose(), h.toneMapping = d, h.autoClear = u, t.background = g;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === 301 || t.mapping === 302;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = al()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = rl());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, a = new it(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    Rr(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, Ra);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = nl[(s - r - 1) % nl.length];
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
  _blur(t, e, n, s, r) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      a,
      e,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      a,
      t,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, s, r, a, o) {
    const l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new it(this._lodPlanes[s], c), d = c.uniforms, f = this._sizeLods[n] - 1, m = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * vi - 1), v = r / m, g = isFinite(r) ? 1 + Math.floor(h * v) : vi;
    g > vi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vi}`);
    const p = [];
    let S = 0;
    for (let R = 0; R < vi; ++R) {
      const P = R / v, T = Math.exp(-P * P / 2);
      p.push(T), R === 0 ? S += T : R < g && (S += 2 * T);
    }
    for (let R = 0; R < p.length; R++)
      p[R] = p[R] / S;
    d.envMap.value = t.texture, d.samples.value = g, d.weights.value = p, d.latitudinal.value = a === "latitudinal", o && (d.poleAxis.value = o);
    const { _lodMax: M } = this;
    d.dTheta.value = m, d.mipInt.value = M - n;
    const _ = this._sizeLods[s], F = 3 * _ * (s > M - es ? s - M + es : 0), C = 4 * (this._cubeSize - _);
    Rr(e, F, C, 3 * _, 2 * _), l.setRenderTarget(e), l.render(u, Ra);
  }
}
function sf(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - es + 1 + tl.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, s);
    e.push(o);
    let l = 1 / o;
    a > i - es ? l = tl[a - i + es - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, m = 6, v = 3, g = 2, p = 1, S = new Float32Array(v * m * f), M = new Float32Array(g * m * f), _ = new Float32Array(p * m * f);
    for (let C = 0; C < f; C++) {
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
      S.set(T, v * m * C), M.set(d, g * m * C);
      const w = [C, C, C, C, C, C];
      _.set(w, p * m * C);
    }
    const F = new Me();
    F.setAttribute("position", new Ce(S, v)), F.setAttribute("uv", new Ce(M, g)), F.setAttribute("faceIndex", new Ce(_, p)), t.push(F), s > es && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function sl(i, t, e) {
  const n = new Mn(i, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Rr(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function rf(i, t, e) {
  const n = new Float32Array(vi), s = new b(0, 1, 0);
  return new Le({
    name: "SphericalGaussianBlur",
    defines: {
      n: vi,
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
    vertexShader: no(),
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
function rl() {
  return new Le({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: no(),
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
function al() {
  return new Le({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: no(),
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
function no() {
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
function af(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(o);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== d)
          return e === null && (e = new il(i)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = o.image;
          return c && f && f.height > 0 || h && f && s(f) ? (e === null && (e = new il(i)), u = c ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return o;
  }
  function s(o) {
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
function of(i) {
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
      return s === null && Ps("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function lf(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const m in d.attributes)
      t.remove(d.attributes[m]);
    for (const m in d.morphAttributes) {
      const v = d.morphAttributes[m];
      for (let g = 0, p = v.length; g < p; g++)
        t.remove(v[g]);
    }
    d.removeEventListener("dispose", a), delete s[d.id];
    const f = r.get(d);
    f && (t.remove(f), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, d) {
    return s[d.id] === !0 || (d.addEventListener("dispose", a), s[d.id] = !0, e.memory.geometries++), d;
  }
  function l(u) {
    const d = u.attributes;
    for (const m in d)
      t.update(d[m], i.ARRAY_BUFFER);
    const f = u.morphAttributes;
    for (const m in f) {
      const v = f[m];
      for (let g = 0, p = v.length; g < p; g++)
        t.update(v[g], i.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const d = [], f = u.index, m = u.attributes.position;
    let v = 0;
    if (f !== null) {
      const S = f.array;
      v = f.version;
      for (let M = 0, _ = S.length; M < _; M += 3) {
        const F = S[M + 0], C = S[M + 1], R = S[M + 2];
        d.push(F, C, C, R, R, F);
      }
    } else if (m !== void 0) {
      const S = m.array;
      v = m.version;
      for (let M = 0, _ = S.length / 3 - 1; M < _; M += 3) {
        const F = M + 0, C = M + 1, R = M + 2;
        d.push(F, C, C, R, R, F);
      }
    } else
      return;
    const g = new (tc(d) ? ac : rc)(d, 1);
    g.version = v;
    const p = r.get(u);
    p && t.remove(p), r.set(u, g);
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
    get: o,
    update: l,
    getWireframeAttribute: h
  };
}
function cf(i, t, e) {
  let n;
  function s(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    r = d.type, a = d.bytesPerElement;
  }
  function l(d, f) {
    i.drawElements(n, f, r, d * a), e.update(f, n, 1);
  }
  function c(d, f, m) {
    m !== 0 && (i.drawElementsInstanced(n, f, r, d * a, m), e.update(f, n, m));
  }
  function h(d, f, m) {
    if (m === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, m);
    let g = 0;
    for (let p = 0; p < m; p++)
      g += f[p];
    e.update(g, n, 1);
  }
  function u(d, f, m, v) {
    if (m === 0) return;
    const g = t.get("WEBGL_multi_draw");
    if (g === null)
      for (let p = 0; p < d.length; p++)
        c(d[p] / a, f[p], v[p]);
    else {
      g.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, v, 0, m);
      let p = 0;
      for (let S = 0; S < m; S++)
        p += f[S] * v[S];
      e.update(p, n, 1);
    }
  }
  this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function hf(i) {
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
      case i.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case i.LINES:
        e.lines += o * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += o * r;
        break;
      case i.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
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
function uf(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), s = new se();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(o);
    if (d === void 0 || d.count !== u) {
      let T = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", T);
      };
      d !== void 0 && d.texture.dispose();
      const f = o.morphAttributes.position !== void 0, m = o.morphAttributes.normal !== void 0, v = o.morphAttributes.color !== void 0, g = o.morphAttributes.position || [], p = o.morphAttributes.normal || [], S = o.morphAttributes.color || [];
      let M = 0;
      f === !0 && (M = 1), m === !0 && (M = 2), v === !0 && (M = 3);
      let _ = o.attributes.position.count * M, F = 1;
      _ > t.maxTextureSize && (F = Math.ceil(_ / t.maxTextureSize), _ = t.maxTextureSize);
      const C = new Float32Array(_ * F * 4 * u), R = new nc(C, _, F, u);
      R.type = 1015, R.needsUpdate = !0;
      const P = M * 4;
      for (let w = 0; w < u; w++) {
        const D = g[w], G = p[w], k = S[w], Y = _ * F * 4 * w;
        for (let et = 0; et < D.count; et++) {
          const $ = et * P;
          f === !0 && (s.fromBufferAttribute(D, et), C[Y + $ + 0] = s.x, C[Y + $ + 1] = s.y, C[Y + $ + 2] = s.z, C[Y + $ + 3] = 0), m === !0 && (s.fromBufferAttribute(G, et), C[Y + $ + 4] = s.x, C[Y + $ + 5] = s.y, C[Y + $ + 6] = s.z, C[Y + $ + 7] = 0), v === !0 && (s.fromBufferAttribute(k, et), C[Y + $ + 8] = s.x, C[Y + $ + 9] = s.y, C[Y + $ + 10] = s.z, C[Y + $ + 11] = k.itemSize === 4 ? s.w : 1);
        }
      }
      d = {
        count: u,
        texture: R,
        size: new at(_, F)
      }, n.set(o, d), o.addEventListener("dispose", T);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", a.morphTexture, e);
    else {
      let f = 0;
      for (let v = 0; v < c.length; v++)
        f += c[v];
      const m = o.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", m), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size);
  }
  return {
    update: r
  };
}
function df(i, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (s.get(u) !== c && (t.update(u), s.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), s.get(l) !== c && (e.update(l.instanceMatrix, i.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER), s.set(l, c))), l.isSkinnedMesh) {
      const d = l.skeleton;
      s.get(d) !== c && (d.update(), s.set(d, c));
    }
    return u;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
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
class uc extends He {
  constructor(t, e, n, s, r, a, o, l, c, h = 1026) {
    if (h !== 1026 && h !== 1027)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === 1026 && (n = 1014), n === void 0 && h === 1027 && (n = 1020), super(null, s, r, a, o, l, h, n, c), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : 1003, this.minFilter = l !== void 0 ? l : 1003, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const dc = /* @__PURE__ */ new He(), ol = /* @__PURE__ */ new uc(1, 1), fc = /* @__PURE__ */ new nc(), pc = /* @__PURE__ */ new jc(), mc = /* @__PURE__ */ new cc(), ll = [], cl = [], hl = new Float32Array(16), ul = new Float32Array(9), dl = new Float32Array(4);
function cs(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = ll[s];
  if (r === void 0 && (r = new Float32Array(s), ll[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, i[a].toArray(r, o);
  }
  return r;
}
function Fe(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function Ie(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function Zr(i, t) {
  let e = cl[t];
  e === void 0 && (e = new Int32Array(t), cl[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function ff(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function pf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Fe(e, t)) return;
    i.uniform2fv(this.addr, t), Ie(e, t);
  }
}
function mf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Fe(e, t)) return;
    i.uniform3fv(this.addr, t), Ie(e, t);
  }
}
function gf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Fe(e, t)) return;
    i.uniform4fv(this.addr, t), Ie(e, t);
  }
}
function vf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Fe(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), Ie(e, t);
  } else {
    if (Fe(e, n)) return;
    dl.set(n), i.uniformMatrix2fv(this.addr, !1, dl), Ie(e, n);
  }
}
function _f(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Fe(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), Ie(e, t);
  } else {
    if (Fe(e, n)) return;
    ul.set(n), i.uniformMatrix3fv(this.addr, !1, ul), Ie(e, n);
  }
}
function xf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Fe(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), Ie(e, t);
  } else {
    if (Fe(e, n)) return;
    hl.set(n), i.uniformMatrix4fv(this.addr, !1, hl), Ie(e, n);
  }
}
function Mf(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function yf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Fe(e, t)) return;
    i.uniform2iv(this.addr, t), Ie(e, t);
  }
}
function Sf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Fe(e, t)) return;
    i.uniform3iv(this.addr, t), Ie(e, t);
  }
}
function wf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Fe(e, t)) return;
    i.uniform4iv(this.addr, t), Ie(e, t);
  }
}
function Ef(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function Tf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Fe(e, t)) return;
    i.uniform2uiv(this.addr, t), Ie(e, t);
  }
}
function bf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Fe(e, t)) return;
    i.uniform3uiv(this.addr, t), Ie(e, t);
  }
}
function Af(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Fe(e, t)) return;
    i.uniform4uiv(this.addr, t), Ie(e, t);
  }
}
function Cf(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (ol.compareFunction = 515, r = ol) : r = dc, e.setTexture2D(t || r, s);
}
function Rf(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || pc, s);
}
function Pf(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || mc, s);
}
function Df(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || fc, s);
}
function Lf(i) {
  switch (i) {
    case 5126:
      return ff;
    // FLOAT
    case 35664:
      return pf;
    // _VEC2
    case 35665:
      return mf;
    // _VEC3
    case 35666:
      return gf;
    // _VEC4
    case 35674:
      return vf;
    // _MAT2
    case 35675:
      return _f;
    // _MAT3
    case 35676:
      return xf;
    // _MAT4
    case 5124:
    case 35670:
      return Mf;
    // INT, BOOL
    case 35667:
    case 35671:
      return yf;
    // _VEC2
    case 35668:
    case 35672:
      return Sf;
    // _VEC3
    case 35669:
    case 35673:
      return wf;
    // _VEC4
    case 5125:
      return Ef;
    // UINT
    case 36294:
      return Tf;
    // _VEC2
    case 36295:
      return bf;
    // _VEC3
    case 36296:
      return Af;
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
      return Cf;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Rf;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Pf;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Df;
  }
}
function Ff(i, t) {
  i.uniform1fv(this.addr, t);
}
function If(i, t) {
  const e = cs(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function Uf(i, t) {
  const e = cs(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function Nf(i, t) {
  const e = cs(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function Bf(i, t) {
  const e = cs(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function Of(i, t) {
  const e = cs(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function zf(i, t) {
  const e = cs(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function kf(i, t) {
  i.uniform1iv(this.addr, t);
}
function Gf(i, t) {
  i.uniform2iv(this.addr, t);
}
function Vf(i, t) {
  i.uniform3iv(this.addr, t);
}
function Hf(i, t) {
  i.uniform4iv(this.addr, t);
}
function Wf(i, t) {
  i.uniform1uiv(this.addr, t);
}
function Xf(i, t) {
  i.uniform2uiv(this.addr, t);
}
function qf(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Yf(i, t) {
  i.uniform4uiv(this.addr, t);
}
function $f(i, t, e) {
  const n = this.cache, s = t.length, r = Zr(e, s);
  Fe(n, r) || (i.uniform1iv(this.addr, r), Ie(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture2D(t[a] || dc, r[a]);
}
function Zf(i, t, e) {
  const n = this.cache, s = t.length, r = Zr(e, s);
  Fe(n, r) || (i.uniform1iv(this.addr, r), Ie(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture3D(t[a] || pc, r[a]);
}
function Kf(i, t, e) {
  const n = this.cache, s = t.length, r = Zr(e, s);
  Fe(n, r) || (i.uniform1iv(this.addr, r), Ie(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTextureCube(t[a] || mc, r[a]);
}
function Jf(i, t, e) {
  const n = this.cache, s = t.length, r = Zr(e, s);
  Fe(n, r) || (i.uniform1iv(this.addr, r), Ie(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture2DArray(t[a] || fc, r[a]);
}
function jf(i) {
  switch (i) {
    case 5126:
      return Ff;
    // FLOAT
    case 35664:
      return If;
    // _VEC2
    case 35665:
      return Uf;
    // _VEC3
    case 35666:
      return Nf;
    // _VEC4
    case 35674:
      return Bf;
    // _MAT2
    case 35675:
      return Of;
    // _MAT3
    case 35676:
      return zf;
    // _MAT4
    case 5124:
    case 35670:
      return kf;
    // INT, BOOL
    case 35667:
    case 35671:
      return Gf;
    // _VEC2
    case 35668:
    case 35672:
      return Vf;
    // _VEC3
    case 35669:
    case 35673:
      return Hf;
    // _VEC4
    case 5125:
      return Wf;
    // UINT
    case 36294:
      return Xf;
    // _VEC2
    case 36295:
      return qf;
    // _VEC3
    case 36296:
      return Yf;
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
      return $f;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Zf;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Kf;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Jf;
  }
}
class Qf {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Lf(e.type);
  }
}
class tp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = jf(e.type);
  }
}
class ep {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      const o = s[r];
      o.setValue(t, e[o.id], n);
    }
  }
}
const Ia = /(\w+)(\])?(\[|\.)?/g;
function fl(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function np(i, t, e) {
  const n = i.name, s = n.length;
  for (Ia.lastIndex = 0; ; ) {
    const r = Ia.exec(n), a = Ia.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
      fl(e, c === void 0 ? new Qf(o, i, t) : new tp(o, i, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new ep(o), fl(e, u)), e = u;
    }
  }
}
class Vr {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), a = t.getUniformLocation(e, r.name);
      np(r, a, this);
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
    for (let r = 0, a = e.length; r !== a; ++r) {
      const o = e[r], l = n[o.id];
      l.needsUpdate !== !1 && o.setValue(t, l.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const a = t[s];
      a.id in e && n.push(a);
    }
    return n;
  }
}
function pl(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const ip = 37297;
let sp = 0;
function rp(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const ml = /* @__PURE__ */ new Ht();
function ap(i) {
  ie._getMatrix(ml, ie.workingColorSpace, i);
  const t = `mat3( ${ml.elements.map((e) => e.toFixed(4))} )`;
  switch (ie.getTransfer(i)) {
    case $r:
      return [t, "LinearTransferOETF"];
    case ge:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function gl(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + rp(i.getShaderSource(t), a);
  } else
    return s;
}
function op(i, t) {
  const e = ap(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function lp(i, t) {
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
const Pr = /* @__PURE__ */ new b();
function cp() {
  ie.getLuminanceCoefficients(Pr);
  const i = Pr.x.toFixed(4), t = Pr.y.toFixed(4), e = Pr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function hp(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Ds).join(`
`);
}
function up(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function dp(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s), a = r.name;
    let o = 1;
    r.type === i.FLOAT_MAT2 && (o = 2), r.type === i.FLOAT_MAT3 && (o = 3), r.type === i.FLOAT_MAT4 && (o = 4), e[a] = {
      type: r.type,
      location: i.getAttribLocation(t, a),
      locationSize: o
    };
  }
  return e;
}
function Ds(i) {
  return i !== "";
}
function vl(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function _l(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const fp = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Xa(i) {
  return i.replace(fp, mp);
}
const pp = /* @__PURE__ */ new Map();
function mp(i, t) {
  let e = qt[t];
  if (e === void 0) {
    const n = pp.get(t);
    if (n !== void 0)
      e = qt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return Xa(e);
}
const gp = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function xl(i) {
  return i.replace(gp, vp);
}
function vp(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Ml(i) {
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
function _p(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function xp(i) {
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
function Mp(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function yp(i) {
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
function Sp(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function wp(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = _p(e), c = xp(e), h = Mp(e), u = yp(e), d = Sp(e), f = hp(e), m = up(r), v = s.createProgram();
  let g, p, S = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (g = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    m
  ].filter(Ds).join(`
`), g.length > 0 && (g += `
`), p = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    m
  ].filter(Ds).join(`
`), p.length > 0 && (p += `
`)) : (g = [
    Ml(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    m,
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
  ].filter(Ds).join(`
`), p = [
    Ml(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    m,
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
    e.toneMapping !== 0 ? qt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? lp("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    qt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    op("linearToOutputTexel", e.outputColorSpace),
    cp(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Ds).join(`
`)), a = Xa(a), a = vl(a, e), a = _l(a, e), o = Xa(o), o = vl(o, e), o = _l(o, e), a = xl(a), o = xl(o), e.isRawShaderMaterial !== !0 && (S = `#version 300 es
`, g = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + g, p = [
    "#define varying in",
    e.glslVersion === Fo ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === Fo ? "" : "#define gl_FragColor pc_fragColor",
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
` + p);
  const M = S + g + a, _ = S + p + o, F = pl(s, s.VERTEX_SHADER, M), C = pl(s, s.FRAGMENT_SHADER, _);
  s.attachShader(v, F), s.attachShader(v, C), e.index0AttributeName !== void 0 ? s.bindAttribLocation(v, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(v, 0, "position"), s.linkProgram(v);
  function R(D) {
    if (i.debug.checkShaderErrors) {
      const G = s.getProgramInfoLog(v).trim(), k = s.getShaderInfoLog(F).trim(), Y = s.getShaderInfoLog(C).trim();
      let et = !0, $ = !0;
      if (s.getProgramParameter(v, s.LINK_STATUS) === !1)
        if (et = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, v, F, C);
        else {
          const st = gl(s, F, "vertex"), q = gl(s, C, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(v, s.VALIDATE_STATUS) + `

Material Name: ` + D.name + `
Material Type: ` + D.type + `

Program Info Log: ` + G + `
` + st + `
` + q
          );
        }
      else G !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", G) : (k === "" || Y === "") && ($ = !1);
      $ && (D.diagnostics = {
        runnable: et,
        programLog: G,
        vertexShader: {
          log: k,
          prefix: g
        },
        fragmentShader: {
          log: Y,
          prefix: p
        }
      });
    }
    s.deleteShader(F), s.deleteShader(C), P = new Vr(s, v), T = dp(s, v);
  }
  let P;
  this.getUniforms = function() {
    return P === void 0 && R(this), P;
  };
  let T;
  this.getAttributes = function() {
    return T === void 0 && R(this), T;
  };
  let w = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return w === !1 && (w = s.getProgramParameter(v, ip)), w;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(v), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = sp++, this.cacheKey = t, this.usedTimes = 1, this.program = v, this.vertexShader = F, this.fragmentShader = C, this;
}
let Ep = 0;
class Tp {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
    return a.has(s) === !1 && (a.add(s), s.usedTimes++), a.has(r) === !1 && (a.add(r), r.usedTimes++), this;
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
    return n === void 0 && (n = new bp(t), e.set(t, n)), n;
  }
}
class bp {
  constructor(t) {
    this.id = Ep++, this.code = t, this.usedTimes = 0;
  }
}
function Ap(i, t, e, n, s, r, a) {
  const o = new ic(), l = new Tp(), c = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, d = s.vertexTextures;
  let f = s.precision;
  const m = {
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
  function v(T) {
    return c.add(T), T === 0 ? "uv" : `uv${T}`;
  }
  function g(T, w, D, G, k) {
    const Y = G.fog, et = k.geometry, $ = T.isMeshStandardMaterial ? G.environment : null, st = (T.isMeshStandardMaterial ? e : t).get(T.envMap || $), q = st && st.mapping === 306 ? st.image.height : null, ct = m[T.type];
    T.precision !== null && (f = s.getMaxPrecision(T.precision), f !== T.precision && console.warn("THREE.WebGLProgram.getParameters:", T.precision, "not supported, using", f, "instead."));
    const wt = et.morphAttributes.position || et.morphAttributes.normal || et.morphAttributes.color, Mt = wt !== void 0 ? wt.length : 0;
    let Wt = 0;
    et.morphAttributes.position !== void 0 && (Wt = 1), et.morphAttributes.normal !== void 0 && (Wt = 2), et.morphAttributes.color !== void 0 && (Wt = 3);
    let he, K, ot, Tt;
    if (ct) {
      const re = En[ct];
      he = re.vertexShader, K = re.fragmentShader;
    } else
      he = T.vertexShader, K = T.fragmentShader, l.update(T), ot = l.getVertexShaderID(T), Tt = l.getFragmentShaderID(T);
    const ht = i.getRenderTarget(), Dt = i.state.buffers.depth.getReversed(), zt = k.isInstancedMesh === !0, Xt = k.isBatchedMesh === !0, fe = !!T.map, Jt = !!T.matcap, _e = !!st, B = !!T.aoMap, $e = !!T.lightMap, Yt = !!T.bumpMap, Zt = !!T.normalMap, Ft = !!T.displacementMap, pe = !!T.emissiveMap, Lt = !!T.metalnessMap, A = !!T.roughnessMap, y = T.anisotropy > 0, z = T.clearcoat > 0, Q = T.dispersion > 0, nt = T.iridescence > 0, J = T.sheen > 0, Pt = T.transmission > 0, ft = y && !!T.anisotropyMap, _t = z && !!T.clearcoatMap, $t = z && !!T.clearcoatNormalMap, rt = z && !!T.clearcoatRoughnessMap, yt = nt && !!T.iridescenceMap, Ut = nt && !!T.iridescenceThicknessMap, Nt = J && !!T.sheenColorMap, St = J && !!T.sheenRoughnessMap, kt = !!T.specularMap, Gt = !!T.specularColorMap, jt = !!T.specularIntensityMap, I = Pt && !!T.transmissionMap, ut = Pt && !!T.thicknessMap, X = !!T.gradientMap, j = !!T.alphaMap, vt = T.alphaTest > 0, pt = !!T.alphaHash, Vt = !!T.extensions;
    let ye = 0;
    T.toneMapped && (ht === null || ht.isXRRenderTarget === !0) && (ye = i.toneMapping);
    const xe = {
      shaderID: ct,
      shaderType: T.type,
      shaderName: T.name,
      vertexShader: he,
      fragmentShader: K,
      defines: T.defines,
      customVertexShaderID: ot,
      customFragmentShaderID: Tt,
      isRawShaderMaterial: T.isRawShaderMaterial === !0,
      glslVersion: T.glslVersion,
      precision: f,
      batching: Xt,
      batchingColor: Xt && k._colorsTexture !== null,
      instancing: zt,
      instancingColor: zt && k.instanceColor !== null,
      instancingMorph: zt && k.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: ht === null ? i.outputColorSpace : ht.isXRRenderTarget === !0 ? ht.texture.colorSpace : os,
      alphaToCoverage: !!T.alphaToCoverage,
      map: fe,
      matcap: Jt,
      envMap: _e,
      envMapMode: _e && st.mapping,
      envMapCubeUVHeight: q,
      aoMap: B,
      lightMap: $e,
      bumpMap: Yt,
      normalMap: Zt,
      displacementMap: d && Ft,
      emissiveMap: pe,
      normalMapObjectSpace: Zt && T.normalMapType === 1,
      normalMapTangentSpace: Zt && T.normalMapType === 0,
      metalnessMap: Lt,
      roughnessMap: A,
      anisotropy: y,
      anisotropyMap: ft,
      clearcoat: z,
      clearcoatMap: _t,
      clearcoatNormalMap: $t,
      clearcoatRoughnessMap: rt,
      dispersion: Q,
      iridescence: nt,
      iridescenceMap: yt,
      iridescenceThicknessMap: Ut,
      sheen: J,
      sheenColorMap: Nt,
      sheenRoughnessMap: St,
      specularMap: kt,
      specularColorMap: Gt,
      specularIntensityMap: jt,
      transmission: Pt,
      transmissionMap: I,
      thicknessMap: ut,
      gradientMap: X,
      opaque: T.transparent === !1 && T.blending === 1 && T.alphaToCoverage === !1,
      alphaMap: j,
      alphaTest: vt,
      alphaHash: pt,
      combine: T.combine,
      //
      mapUv: fe && v(T.map.channel),
      aoMapUv: B && v(T.aoMap.channel),
      lightMapUv: $e && v(T.lightMap.channel),
      bumpMapUv: Yt && v(T.bumpMap.channel),
      normalMapUv: Zt && v(T.normalMap.channel),
      displacementMapUv: Ft && v(T.displacementMap.channel),
      emissiveMapUv: pe && v(T.emissiveMap.channel),
      metalnessMapUv: Lt && v(T.metalnessMap.channel),
      roughnessMapUv: A && v(T.roughnessMap.channel),
      anisotropyMapUv: ft && v(T.anisotropyMap.channel),
      clearcoatMapUv: _t && v(T.clearcoatMap.channel),
      clearcoatNormalMapUv: $t && v(T.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: rt && v(T.clearcoatRoughnessMap.channel),
      iridescenceMapUv: yt && v(T.iridescenceMap.channel),
      iridescenceThicknessMapUv: Ut && v(T.iridescenceThicknessMap.channel),
      sheenColorMapUv: Nt && v(T.sheenColorMap.channel),
      sheenRoughnessMapUv: St && v(T.sheenRoughnessMap.channel),
      specularMapUv: kt && v(T.specularMap.channel),
      specularColorMapUv: Gt && v(T.specularColorMap.channel),
      specularIntensityMapUv: jt && v(T.specularIntensityMap.channel),
      transmissionMapUv: I && v(T.transmissionMap.channel),
      thicknessMapUv: ut && v(T.thicknessMap.channel),
      alphaMapUv: j && v(T.alphaMap.channel),
      //
      vertexTangents: !!et.attributes.tangent && (Zt || y),
      vertexColors: T.vertexColors,
      vertexAlphas: T.vertexColors === !0 && !!et.attributes.color && et.attributes.color.itemSize === 4,
      pointsUvs: k.isPoints === !0 && !!et.attributes.uv && (fe || j),
      fog: !!Y,
      useFog: T.fog === !0,
      fogExp2: !!Y && Y.isFogExp2,
      flatShading: T.flatShading === !0,
      sizeAttenuation: T.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Dt,
      skinning: k.isSkinnedMesh === !0,
      morphTargets: et.morphAttributes.position !== void 0,
      morphNormals: et.morphAttributes.normal !== void 0,
      morphColors: et.morphAttributes.color !== void 0,
      morphTargetsCount: Mt,
      morphTextureStride: Wt,
      numDirLights: w.directional.length,
      numPointLights: w.point.length,
      numSpotLights: w.spot.length,
      numSpotLightMaps: w.spotLightMap.length,
      numRectAreaLights: w.rectArea.length,
      numHemiLights: w.hemi.length,
      numDirLightShadows: w.directionalShadowMap.length,
      numPointLightShadows: w.pointShadowMap.length,
      numSpotLightShadows: w.spotShadowMap.length,
      numSpotLightShadowsWithMaps: w.numSpotLightShadowsWithMaps,
      numLightProbes: w.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: T.dithering,
      shadowMapEnabled: i.shadowMap.enabled && D.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: ye,
      decodeVideoTexture: fe && T.map.isVideoTexture === !0 && ie.getTransfer(T.map.colorSpace) === ge,
      decodeVideoTextureEmissive: pe && T.emissiveMap.isVideoTexture === !0 && ie.getTransfer(T.emissiveMap.colorSpace) === ge,
      premultipliedAlpha: T.premultipliedAlpha,
      doubleSided: T.side === 2,
      flipSided: T.side === 1,
      useDepthPacking: T.depthPacking >= 0,
      depthPacking: T.depthPacking || 0,
      index0AttributeName: T.index0AttributeName,
      extensionClipCullDistance: Vt && T.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Vt && T.extensions.multiDraw === !0 || Xt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: T.customProgramCacheKey()
    };
    return xe.vertexUv1s = c.has(1), xe.vertexUv2s = c.has(2), xe.vertexUv3s = c.has(3), c.clear(), xe;
  }
  function p(T) {
    const w = [];
    if (T.shaderID ? w.push(T.shaderID) : (w.push(T.customVertexShaderID), w.push(T.customFragmentShaderID)), T.defines !== void 0)
      for (const D in T.defines)
        w.push(D), w.push(T.defines[D]);
    return T.isRawShaderMaterial === !1 && (S(w, T), M(w, T), w.push(i.outputColorSpace)), w.push(T.customProgramCacheKey), w.join();
  }
  function S(T, w) {
    T.push(w.precision), T.push(w.outputColorSpace), T.push(w.envMapMode), T.push(w.envMapCubeUVHeight), T.push(w.mapUv), T.push(w.alphaMapUv), T.push(w.lightMapUv), T.push(w.aoMapUv), T.push(w.bumpMapUv), T.push(w.normalMapUv), T.push(w.displacementMapUv), T.push(w.emissiveMapUv), T.push(w.metalnessMapUv), T.push(w.roughnessMapUv), T.push(w.anisotropyMapUv), T.push(w.clearcoatMapUv), T.push(w.clearcoatNormalMapUv), T.push(w.clearcoatRoughnessMapUv), T.push(w.iridescenceMapUv), T.push(w.iridescenceThicknessMapUv), T.push(w.sheenColorMapUv), T.push(w.sheenRoughnessMapUv), T.push(w.specularMapUv), T.push(w.specularColorMapUv), T.push(w.specularIntensityMapUv), T.push(w.transmissionMapUv), T.push(w.thicknessMapUv), T.push(w.combine), T.push(w.fogExp2), T.push(w.sizeAttenuation), T.push(w.morphTargetsCount), T.push(w.morphAttributeCount), T.push(w.numDirLights), T.push(w.numPointLights), T.push(w.numSpotLights), T.push(w.numSpotLightMaps), T.push(w.numHemiLights), T.push(w.numRectAreaLights), T.push(w.numDirLightShadows), T.push(w.numPointLightShadows), T.push(w.numSpotLightShadows), T.push(w.numSpotLightShadowsWithMaps), T.push(w.numLightProbes), T.push(w.shadowMapType), T.push(w.toneMapping), T.push(w.numClippingPlanes), T.push(w.numClipIntersection), T.push(w.depthPacking);
  }
  function M(T, w) {
    o.disableAll(), w.supportsVertexTextures && o.enable(0), w.instancing && o.enable(1), w.instancingColor && o.enable(2), w.instancingMorph && o.enable(3), w.matcap && o.enable(4), w.envMap && o.enable(5), w.normalMapObjectSpace && o.enable(6), w.normalMapTangentSpace && o.enable(7), w.clearcoat && o.enable(8), w.iridescence && o.enable(9), w.alphaTest && o.enable(10), w.vertexColors && o.enable(11), w.vertexAlphas && o.enable(12), w.vertexUv1s && o.enable(13), w.vertexUv2s && o.enable(14), w.vertexUv3s && o.enable(15), w.vertexTangents && o.enable(16), w.anisotropy && o.enable(17), w.alphaHash && o.enable(18), w.batching && o.enable(19), w.dispersion && o.enable(20), w.batchingColor && o.enable(21), T.push(o.mask), o.disableAll(), w.fog && o.enable(0), w.useFog && o.enable(1), w.flatShading && o.enable(2), w.logarithmicDepthBuffer && o.enable(3), w.reverseDepthBuffer && o.enable(4), w.skinning && o.enable(5), w.morphTargets && o.enable(6), w.morphNormals && o.enable(7), w.morphColors && o.enable(8), w.premultipliedAlpha && o.enable(9), w.shadowMapEnabled && o.enable(10), w.doubleSided && o.enable(11), w.flipSided && o.enable(12), w.useDepthPacking && o.enable(13), w.dithering && o.enable(14), w.transmission && o.enable(15), w.sheen && o.enable(16), w.opaque && o.enable(17), w.pointsUvs && o.enable(18), w.decodeVideoTexture && o.enable(19), w.decodeVideoTextureEmissive && o.enable(20), w.alphaToCoverage && o.enable(21), T.push(o.mask);
  }
  function _(T) {
    const w = m[T.type];
    let D;
    if (w) {
      const G = En[w];
      D = Wr.clone(G.uniforms);
    } else
      D = T.uniforms;
    return D;
  }
  function F(T, w) {
    let D;
    for (let G = 0, k = h.length; G < k; G++) {
      const Y = h[G];
      if (Y.cacheKey === w) {
        D = Y, ++D.usedTimes;
        break;
      }
    }
    return D === void 0 && (D = new wp(i, w, T, r), h.push(D)), D;
  }
  function C(T) {
    if (--T.usedTimes === 0) {
      const w = h.indexOf(T);
      h[w] = h[h.length - 1], h.pop(), T.destroy();
    }
  }
  function R(T) {
    l.remove(T);
  }
  function P() {
    l.dispose();
  }
  return {
    getParameters: g,
    getProgramCacheKey: p,
    getUniforms: _,
    acquireProgram: F,
    releaseProgram: C,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: P
  };
}
function Cp() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return i.has(a);
  }
  function e(a) {
    let o = i.get(a);
    return o === void 0 && (o = {}, i.set(a, o)), o;
  }
  function n(a) {
    i.delete(a);
  }
  function s(a, o, l) {
    i.get(a)[o] = l;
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
function Rp(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function yl(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function Sl() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function a(u, d, f, m, v, g) {
    let p = i[t];
    return p === void 0 ? (p = {
      id: u.id,
      object: u,
      geometry: d,
      material: f,
      groupOrder: m,
      renderOrder: u.renderOrder,
      z: v,
      group: g
    }, i[t] = p) : (p.id = u.id, p.object = u, p.geometry = d, p.material = f, p.groupOrder = m, p.renderOrder = u.renderOrder, p.z = v, p.group = g), t++, p;
  }
  function o(u, d, f, m, v, g) {
    const p = a(u, d, f, m, v, g);
    f.transmission > 0 ? n.push(p) : f.transparent === !0 ? s.push(p) : e.push(p);
  }
  function l(u, d, f, m, v, g) {
    const p = a(u, d, f, m, v, g);
    f.transmission > 0 ? n.unshift(p) : f.transparent === !0 ? s.unshift(p) : e.unshift(p);
  }
  function c(u, d) {
    e.length > 1 && e.sort(u || Rp), n.length > 1 && n.sort(d || yl), s.length > 1 && s.sort(d || yl);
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
    push: o,
    unshift: l,
    finish: h,
    sort: c
  };
}
function Pp() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let a;
    return r === void 0 ? (a = new Sl(), i.set(n, [a])) : s >= r.length ? (a = new Sl(), r.push(a)) : a = r[s], a;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Dp() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new b(),
            color: new gt()
          };
          break;
        case "SpotLight":
          e = {
            position: new b(),
            direction: new b(),
            color: new gt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new b(),
            color: new gt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new b(),
            skyColor: new gt(),
            groundColor: new gt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new gt(),
            position: new b(),
            halfWidth: new b(),
            halfHeight: new b()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function Lp() {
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
      return i[t.id] = e, e;
    }
  };
}
let Fp = 0;
function Ip(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Up(i) {
  const t = new Dp(), e = Lp(), n = {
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
  const s = new b(), r = new ce(), a = new ce();
  function o(c) {
    let h = 0, u = 0, d = 0;
    for (let T = 0; T < 9; T++) n.probe[T].set(0, 0, 0);
    let f = 0, m = 0, v = 0, g = 0, p = 0, S = 0, M = 0, _ = 0, F = 0, C = 0, R = 0;
    c.sort(Ip);
    for (let T = 0, w = c.length; T < w; T++) {
      const D = c[T], G = D.color, k = D.intensity, Y = D.distance, et = D.shadow && D.shadow.map ? D.shadow.map.texture : null;
      if (D.isAmbientLight)
        h += G.r * k, u += G.g * k, d += G.b * k;
      else if (D.isLightProbe) {
        for (let $ = 0; $ < 9; $++)
          n.probe[$].addScaledVector(D.sh.coefficients[$], k);
        R++;
      } else if (D.isDirectionalLight) {
        const $ = t.get(D);
        if ($.color.copy(D.color).multiplyScalar(D.intensity), D.castShadow) {
          const st = D.shadow, q = e.get(D);
          q.shadowIntensity = st.intensity, q.shadowBias = st.bias, q.shadowNormalBias = st.normalBias, q.shadowRadius = st.radius, q.shadowMapSize = st.mapSize, n.directionalShadow[f] = q, n.directionalShadowMap[f] = et, n.directionalShadowMatrix[f] = D.shadow.matrix, S++;
        }
        n.directional[f] = $, f++;
      } else if (D.isSpotLight) {
        const $ = t.get(D);
        $.position.setFromMatrixPosition(D.matrixWorld), $.color.copy(G).multiplyScalar(k), $.distance = Y, $.coneCos = Math.cos(D.angle), $.penumbraCos = Math.cos(D.angle * (1 - D.penumbra)), $.decay = D.decay, n.spot[v] = $;
        const st = D.shadow;
        if (D.map && (n.spotLightMap[F] = D.map, F++, st.updateMatrices(D), D.castShadow && C++), n.spotLightMatrix[v] = st.matrix, D.castShadow) {
          const q = e.get(D);
          q.shadowIntensity = st.intensity, q.shadowBias = st.bias, q.shadowNormalBias = st.normalBias, q.shadowRadius = st.radius, q.shadowMapSize = st.mapSize, n.spotShadow[v] = q, n.spotShadowMap[v] = et, _++;
        }
        v++;
      } else if (D.isRectAreaLight) {
        const $ = t.get(D);
        $.color.copy(G).multiplyScalar(k), $.halfWidth.set(D.width * 0.5, 0, 0), $.halfHeight.set(0, D.height * 0.5, 0), n.rectArea[g] = $, g++;
      } else if (D.isPointLight) {
        const $ = t.get(D);
        if ($.color.copy(D.color).multiplyScalar(D.intensity), $.distance = D.distance, $.decay = D.decay, D.castShadow) {
          const st = D.shadow, q = e.get(D);
          q.shadowIntensity = st.intensity, q.shadowBias = st.bias, q.shadowNormalBias = st.normalBias, q.shadowRadius = st.radius, q.shadowMapSize = st.mapSize, q.shadowCameraNear = st.camera.near, q.shadowCameraFar = st.camera.far, n.pointShadow[m] = q, n.pointShadowMap[m] = et, n.pointShadowMatrix[m] = D.shadow.matrix, M++;
        }
        n.point[m] = $, m++;
      } else if (D.isHemisphereLight) {
        const $ = t.get(D);
        $.skyColor.copy(D.color).multiplyScalar(k), $.groundColor.copy(D.groundColor).multiplyScalar(k), n.hemi[p] = $, p++;
      }
    }
    g > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = dt.LTC_FLOAT_1, n.rectAreaLTC2 = dt.LTC_FLOAT_2) : (n.rectAreaLTC1 = dt.LTC_HALF_1, n.rectAreaLTC2 = dt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const P = n.hash;
    (P.directionalLength !== f || P.pointLength !== m || P.spotLength !== v || P.rectAreaLength !== g || P.hemiLength !== p || P.numDirectionalShadows !== S || P.numPointShadows !== M || P.numSpotShadows !== _ || P.numSpotMaps !== F || P.numLightProbes !== R) && (n.directional.length = f, n.spot.length = v, n.rectArea.length = g, n.point.length = m, n.hemi.length = p, n.directionalShadow.length = S, n.directionalShadowMap.length = S, n.pointShadow.length = M, n.pointShadowMap.length = M, n.spotShadow.length = _, n.spotShadowMap.length = _, n.directionalShadowMatrix.length = S, n.pointShadowMatrix.length = M, n.spotLightMatrix.length = _ + F - C, n.spotLightMap.length = F, n.numSpotLightShadowsWithMaps = C, n.numLightProbes = R, P.directionalLength = f, P.pointLength = m, P.spotLength = v, P.rectAreaLength = g, P.hemiLength = p, P.numDirectionalShadows = S, P.numPointShadows = M, P.numSpotShadows = _, P.numSpotMaps = F, P.numLightProbes = R, n.version = Fp++);
  }
  function l(c, h) {
    let u = 0, d = 0, f = 0, m = 0, v = 0;
    const g = h.matrixWorldInverse;
    for (let p = 0, S = c.length; p < S; p++) {
      const M = c[p];
      if (M.isDirectionalLight) {
        const _ = n.directional[u];
        _.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), _.direction.sub(s), _.direction.transformDirection(g), u++;
      } else if (M.isSpotLight) {
        const _ = n.spot[f];
        _.position.setFromMatrixPosition(M.matrixWorld), _.position.applyMatrix4(g), _.direction.setFromMatrixPosition(M.matrixWorld), s.setFromMatrixPosition(M.target.matrixWorld), _.direction.sub(s), _.direction.transformDirection(g), f++;
      } else if (M.isRectAreaLight) {
        const _ = n.rectArea[m];
        _.position.setFromMatrixPosition(M.matrixWorld), _.position.applyMatrix4(g), a.identity(), r.copy(M.matrixWorld), r.premultiply(g), a.extractRotation(r), _.halfWidth.set(M.width * 0.5, 0, 0), _.halfHeight.set(0, M.height * 0.5, 0), _.halfWidth.applyMatrix4(a), _.halfHeight.applyMatrix4(a), m++;
      } else if (M.isPointLight) {
        const _ = n.point[d];
        _.position.setFromMatrixPosition(M.matrixWorld), _.position.applyMatrix4(g), d++;
      } else if (M.isHemisphereLight) {
        const _ = n.hemi[v];
        _.direction.setFromMatrixPosition(M.matrixWorld), _.direction.transformDirection(g), v++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function wl(i) {
  const t = new Up(i), e = [], n = [];
  function s(h) {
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
    init: s,
    state: c,
    setupLights: o,
    setupLightsView: l,
    pushLight: r,
    pushShadow: a
  };
}
function Np(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const a = t.get(s);
    let o;
    return a === void 0 ? (o = new wl(i), t.set(s, [o])) : r >= a.length ? (o = new wl(i), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class Bp extends ni {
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
class Op extends ni {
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
const zp = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, kp = `uniform sampler2D shadow_pass;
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
function Gp(i, t, e) {
  let n = new to();
  const s = new at(), r = new at(), a = new se(), o = new Bp({ depthPacking: 3201 }), l = new Op(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, d = new Le({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new at() },
      radius: { value: 4 }
    },
    vertexShader: zp,
    fragmentShader: kp
  }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const m = new Me();
  m.setAttribute(
    "position",
    new Ce(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const v = new it(m, d), g = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let p = this.type;
  this.render = function(C, R, P) {
    if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || C.length === 0) return;
    const T = i.getRenderTarget(), w = i.getActiveCubeFace(), D = i.getActiveMipmapLevel(), G = i.state;
    G.setBlending(0), G.buffers.color.setClear(1, 1, 1, 1), G.buffers.depth.setTest(!0), G.setScissorTest(!1);
    const k = p !== 3 && this.type === 3, Y = p === 3 && this.type !== 3;
    for (let et = 0, $ = C.length; et < $; et++) {
      const st = C[et], q = st.shadow;
      if (q === void 0) {
        console.warn("THREE.WebGLShadowMap:", st, "has no shadow.");
        continue;
      }
      if (q.autoUpdate === !1 && q.needsUpdate === !1) continue;
      s.copy(q.mapSize);
      const ct = q.getFrameExtents();
      if (s.multiply(ct), r.copy(q.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / ct.x), s.x = r.x * ct.x, q.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / ct.y), s.y = r.y * ct.y, q.mapSize.y = r.y)), q.map === null || k === !0 || Y === !0) {
        const Mt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        q.map !== null && q.map.dispose(), q.map = new Mn(s.x, s.y, Mt), q.map.texture.name = st.name + ".shadowMap", q.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(q.map), i.clear();
      const wt = q.getViewportCount();
      for (let Mt = 0; Mt < wt; Mt++) {
        const Wt = q.getViewport(Mt);
        a.set(
          r.x * Wt.x,
          r.y * Wt.y,
          r.x * Wt.z,
          r.y * Wt.w
        ), G.viewport(a), q.updateMatrices(st, Mt), n = q.getFrustum(), _(R, P, q.camera, st, this.type);
      }
      q.isPointLightShadow !== !0 && this.type === 3 && S(q, P), q.needsUpdate = !1;
    }
    p = this.type, g.needsUpdate = !1, i.setRenderTarget(T, w, D);
  };
  function S(C, R) {
    const P = t.update(v);
    d.defines.VSM_SAMPLES !== C.blurSamples && (d.defines.VSM_SAMPLES = C.blurSamples, f.defines.VSM_SAMPLES = C.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), C.mapPass === null && (C.mapPass = new Mn(s.x, s.y)), d.uniforms.shadow_pass.value = C.map.texture, d.uniforms.resolution.value = C.mapSize, d.uniforms.radius.value = C.radius, i.setRenderTarget(C.mapPass), i.clear(), i.renderBufferDirect(R, null, P, d, v, null), f.uniforms.shadow_pass.value = C.mapPass.texture, f.uniforms.resolution.value = C.mapSize, f.uniforms.radius.value = C.radius, i.setRenderTarget(C.map), i.clear(), i.renderBufferDirect(R, null, P, f, v, null);
  }
  function M(C, R, P, T) {
    let w = null;
    const D = P.isPointLight === !0 ? C.customDistanceMaterial : C.customDepthMaterial;
    if (D !== void 0)
      w = D;
    else if (w = P.isPointLight === !0 ? l : o, i.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const G = w.uuid, k = R.uuid;
      let Y = c[G];
      Y === void 0 && (Y = {}, c[G] = Y);
      let et = Y[k];
      et === void 0 && (et = w.clone(), Y[k] = et, R.addEventListener("dispose", F)), w = et;
    }
    if (w.visible = R.visible, w.wireframe = R.wireframe, T === 3 ? w.side = R.shadowSide !== null ? R.shadowSide : R.side : w.side = R.shadowSide !== null ? R.shadowSide : u[R.side], w.alphaMap = R.alphaMap, w.alphaTest = R.alphaTest, w.map = R.map, w.clipShadows = R.clipShadows, w.clippingPlanes = R.clippingPlanes, w.clipIntersection = R.clipIntersection, w.displacementMap = R.displacementMap, w.displacementScale = R.displacementScale, w.displacementBias = R.displacementBias, w.wireframeLinewidth = R.wireframeLinewidth, w.linewidth = R.linewidth, P.isPointLight === !0 && w.isMeshDistanceMaterial === !0) {
      const G = i.properties.get(w);
      G.light = P;
    }
    return w;
  }
  function _(C, R, P, T, w) {
    if (C.visible === !1) return;
    if (C.layers.test(R.layers) && (C.isMesh || C.isLine || C.isPoints) && (C.castShadow || C.receiveShadow && w === 3) && (!C.frustumCulled || n.intersectsObject(C))) {
      C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, C.matrixWorld);
      const k = t.update(C), Y = C.material;
      if (Array.isArray(Y)) {
        const et = k.groups;
        for (let $ = 0, st = et.length; $ < st; $++) {
          const q = et[$], ct = Y[q.materialIndex];
          if (ct && ct.visible) {
            const wt = M(C, ct, T, w);
            C.onBeforeShadow(i, C, R, P, k, wt, q), i.renderBufferDirect(P, null, k, wt, C, q), C.onAfterShadow(i, C, R, P, k, wt, q);
          }
        }
      } else if (Y.visible) {
        const et = M(C, Y, T, w);
        C.onBeforeShadow(i, C, R, P, k, et, null), i.renderBufferDirect(P, null, k, et, C, null), C.onAfterShadow(i, C, R, P, k, et, null);
      }
    }
    const G = C.children;
    for (let k = 0, Y = G.length; k < Y; k++)
      _(G[k], R, P, T, w);
  }
  function F(C) {
    C.target.removeEventListener("dispose", F);
    for (const P in c) {
      const T = c[P], w = C.target.uuid;
      w in T && (T[w].dispose(), delete T[w]);
    }
  }
}
const Vp = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Hp(i, t) {
  function e() {
    let I = !1;
    const ut = new se();
    let X = null;
    const j = new se(0, 0, 0, 0);
    return {
      setMask: function(vt) {
        X !== vt && !I && (i.colorMask(vt, vt, vt, vt), X = vt);
      },
      setLocked: function(vt) {
        I = vt;
      },
      setClear: function(vt, pt, Vt, ye, xe) {
        xe === !0 && (vt *= ye, pt *= ye, Vt *= ye), ut.set(vt, pt, Vt, ye), j.equals(ut) === !1 && (i.clearColor(vt, pt, Vt, ye), j.copy(ut));
      },
      reset: function() {
        I = !1, X = null, j.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let I = !1, ut = !1, X = null, j = null, vt = null;
    return {
      setReversed: function(pt) {
        if (ut !== pt) {
          const Vt = t.get("EXT_clip_control");
          ut ? Vt.clipControlEXT(Vt.LOWER_LEFT_EXT, Vt.ZERO_TO_ONE_EXT) : Vt.clipControlEXT(Vt.LOWER_LEFT_EXT, Vt.NEGATIVE_ONE_TO_ONE_EXT);
          const ye = vt;
          vt = null, this.setClear(ye);
        }
        ut = pt;
      },
      getReversed: function() {
        return ut;
      },
      setTest: function(pt) {
        pt ? ht(i.DEPTH_TEST) : Dt(i.DEPTH_TEST);
      },
      setMask: function(pt) {
        X !== pt && !I && (i.depthMask(pt), X = pt);
      },
      setFunc: function(pt) {
        if (ut && (pt = Vp[pt]), j !== pt) {
          switch (pt) {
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
          j = pt;
        }
      },
      setLocked: function(pt) {
        I = pt;
      },
      setClear: function(pt) {
        vt !== pt && (ut && (pt = 1 - pt), i.clearDepth(pt), vt = pt);
      },
      reset: function() {
        I = !1, X = null, j = null, vt = null, ut = !1;
      }
    };
  }
  function s() {
    let I = !1, ut = null, X = null, j = null, vt = null, pt = null, Vt = null, ye = null, xe = null;
    return {
      setTest: function(re) {
        I || (re ? ht(i.STENCIL_TEST) : Dt(i.STENCIL_TEST));
      },
      setMask: function(re) {
        ut !== re && !I && (i.stencilMask(re), ut = re);
      },
      setFunc: function(re, je, ln) {
        (X !== re || j !== je || vt !== ln) && (i.stencilFunc(re, je, ln), X = re, j = je, vt = ln);
      },
      setOp: function(re, je, ln) {
        (pt !== re || Vt !== je || ye !== ln) && (i.stencilOp(re, je, ln), pt = re, Vt = je, ye = ln);
      },
      setLocked: function(re) {
        I = re;
      },
      setClear: function(re) {
        xe !== re && (i.clearStencil(re), xe = re);
      },
      reset: function() {
        I = !1, ut = null, X = null, j = null, vt = null, pt = null, Vt = null, ye = null, xe = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], m = null, v = !1, g = null, p = null, S = null, M = null, _ = null, F = null, C = null, R = new gt(0, 0, 0), P = 0, T = !1, w = null, D = null, G = null, k = null, Y = null;
  const et = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let $ = !1, st = 0;
  const q = i.getParameter(i.VERSION);
  q.indexOf("WebGL") !== -1 ? (st = parseFloat(/^WebGL (\d)/.exec(q)[1]), $ = st >= 1) : q.indexOf("OpenGL ES") !== -1 && (st = parseFloat(/^OpenGL ES (\d)/.exec(q)[1]), $ = st >= 2);
  let ct = null, wt = {};
  const Mt = i.getParameter(i.SCISSOR_BOX), Wt = i.getParameter(i.VIEWPORT), he = new se().fromArray(Mt), K = new se().fromArray(Wt);
  function ot(I, ut, X, j) {
    const vt = new Uint8Array(4), pt = i.createTexture();
    i.bindTexture(I, pt), i.texParameteri(I, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(I, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Vt = 0; Vt < X; Vt++)
      I === i.TEXTURE_3D || I === i.TEXTURE_2D_ARRAY ? i.texImage3D(ut, 0, i.RGBA, 1, 1, j, 0, i.RGBA, i.UNSIGNED_BYTE, vt) : i.texImage2D(ut + Vt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, vt);
    return pt;
  }
  const Tt = {};
  Tt[i.TEXTURE_2D] = ot(i.TEXTURE_2D, i.TEXTURE_2D, 1), Tt[i.TEXTURE_CUBE_MAP] = ot(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Tt[i.TEXTURE_2D_ARRAY] = ot(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Tt[i.TEXTURE_3D] = ot(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ht(i.DEPTH_TEST), a.setFunc(3), Yt(!1), Zt(1), ht(i.CULL_FACE), B(0);
  function ht(I) {
    h[I] !== !0 && (i.enable(I), h[I] = !0);
  }
  function Dt(I) {
    h[I] !== !1 && (i.disable(I), h[I] = !1);
  }
  function zt(I, ut) {
    return u[I] !== ut ? (i.bindFramebuffer(I, ut), u[I] = ut, I === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = ut), I === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = ut), !0) : !1;
  }
  function Xt(I, ut) {
    let X = f, j = !1;
    if (I) {
      X = d.get(ut), X === void 0 && (X = [], d.set(ut, X));
      const vt = I.textures;
      if (X.length !== vt.length || X[0] !== i.COLOR_ATTACHMENT0) {
        for (let pt = 0, Vt = vt.length; pt < Vt; pt++)
          X[pt] = i.COLOR_ATTACHMENT0 + pt;
        X.length = vt.length, j = !0;
      }
    } else
      X[0] !== i.BACK && (X[0] = i.BACK, j = !0);
    j && i.drawBuffers(X);
  }
  function fe(I) {
    return m !== I ? (i.useProgram(I), m = I, !0) : !1;
  }
  const Jt = {
    100: i.FUNC_ADD,
    101: i.FUNC_SUBTRACT,
    102: i.FUNC_REVERSE_SUBTRACT
  };
  Jt[103] = i.MIN, Jt[104] = i.MAX;
  const _e = {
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
  function B(I, ut, X, j, vt, pt, Vt, ye, xe, re) {
    if (I === 0) {
      v === !0 && (Dt(i.BLEND), v = !1);
      return;
    }
    if (v === !1 && (ht(i.BLEND), v = !0), I !== 5) {
      if (I !== g || re !== T) {
        if ((p !== 100 || _ !== 100) && (i.blendEquation(i.FUNC_ADD), p = 100, _ = 100), re)
          switch (I) {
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
              console.error("THREE.WebGLState: Invalid blending: ", I);
              break;
          }
        else
          switch (I) {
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
              console.error("THREE.WebGLState: Invalid blending: ", I);
              break;
          }
        S = null, M = null, F = null, C = null, R.set(0, 0, 0), P = 0, g = I, T = re;
      }
      return;
    }
    vt = vt || ut, pt = pt || X, Vt = Vt || j, (ut !== p || vt !== _) && (i.blendEquationSeparate(Jt[ut], Jt[vt]), p = ut, _ = vt), (X !== S || j !== M || pt !== F || Vt !== C) && (i.blendFuncSeparate(_e[X], _e[j], _e[pt], _e[Vt]), S = X, M = j, F = pt, C = Vt), (ye.equals(R) === !1 || xe !== P) && (i.blendColor(ye.r, ye.g, ye.b, xe), R.copy(ye), P = xe), g = I, T = !1;
  }
  function $e(I, ut) {
    I.side === 2 ? Dt(i.CULL_FACE) : ht(i.CULL_FACE);
    let X = I.side === 1;
    ut && (X = !X), Yt(X), I.blending === 1 && I.transparent === !1 ? B(0) : B(I.blending, I.blendEquation, I.blendSrc, I.blendDst, I.blendEquationAlpha, I.blendSrcAlpha, I.blendDstAlpha, I.blendColor, I.blendAlpha, I.premultipliedAlpha), a.setFunc(I.depthFunc), a.setTest(I.depthTest), a.setMask(I.depthWrite), r.setMask(I.colorWrite);
    const j = I.stencilWrite;
    o.setTest(j), j && (o.setMask(I.stencilWriteMask), o.setFunc(I.stencilFunc, I.stencilRef, I.stencilFuncMask), o.setOp(I.stencilFail, I.stencilZFail, I.stencilZPass)), pe(I.polygonOffset, I.polygonOffsetFactor, I.polygonOffsetUnits), I.alphaToCoverage === !0 ? ht(i.SAMPLE_ALPHA_TO_COVERAGE) : Dt(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function Yt(I) {
    w !== I && (I ? i.frontFace(i.CW) : i.frontFace(i.CCW), w = I);
  }
  function Zt(I) {
    I !== 0 ? (ht(i.CULL_FACE), I !== D && (I === 1 ? i.cullFace(i.BACK) : I === 2 ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Dt(i.CULL_FACE), D = I;
  }
  function Ft(I) {
    I !== G && ($ && i.lineWidth(I), G = I);
  }
  function pe(I, ut, X) {
    I ? (ht(i.POLYGON_OFFSET_FILL), (k !== ut || Y !== X) && (i.polygonOffset(ut, X), k = ut, Y = X)) : Dt(i.POLYGON_OFFSET_FILL);
  }
  function Lt(I) {
    I ? ht(i.SCISSOR_TEST) : Dt(i.SCISSOR_TEST);
  }
  function A(I) {
    I === void 0 && (I = i.TEXTURE0 + et - 1), ct !== I && (i.activeTexture(I), ct = I);
  }
  function y(I, ut, X) {
    X === void 0 && (ct === null ? X = i.TEXTURE0 + et - 1 : X = ct);
    let j = wt[X];
    j === void 0 && (j = { type: void 0, texture: void 0 }, wt[X] = j), (j.type !== I || j.texture !== ut) && (ct !== X && (i.activeTexture(X), ct = X), i.bindTexture(I, ut || Tt[I]), j.type = I, j.texture = ut);
  }
  function z() {
    const I = wt[ct];
    I !== void 0 && I.type !== void 0 && (i.bindTexture(I.type, null), I.type = void 0, I.texture = void 0);
  }
  function Q() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function nt() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function J() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Pt() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function ft() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function _t() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function $t() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function rt() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function yt() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Ut() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (I) {
      console.error("THREE.WebGLState:", I);
    }
  }
  function Nt(I) {
    he.equals(I) === !1 && (i.scissor(I.x, I.y, I.z, I.w), he.copy(I));
  }
  function St(I) {
    K.equals(I) === !1 && (i.viewport(I.x, I.y, I.z, I.w), K.copy(I));
  }
  function kt(I, ut) {
    let X = c.get(ut);
    X === void 0 && (X = /* @__PURE__ */ new WeakMap(), c.set(ut, X));
    let j = X.get(I);
    j === void 0 && (j = i.getUniformBlockIndex(ut, I.name), X.set(I, j));
  }
  function Gt(I, ut) {
    const j = c.get(ut).get(I);
    l.get(ut) !== j && (i.uniformBlockBinding(ut, j, I.__bindingPointIndex), l.set(ut, j));
  }
  function jt() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), a.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, ct = null, wt = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], m = null, v = !1, g = null, p = null, S = null, M = null, _ = null, F = null, C = null, R = new gt(0, 0, 0), P = 0, T = !1, w = null, D = null, G = null, k = null, Y = null, he.set(0, 0, i.canvas.width, i.canvas.height), K.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: ht,
    disable: Dt,
    bindFramebuffer: zt,
    drawBuffers: Xt,
    useProgram: fe,
    setBlending: B,
    setMaterial: $e,
    setFlipSided: Yt,
    setCullFace: Zt,
    setLineWidth: Ft,
    setPolygonOffset: pe,
    setScissorTest: Lt,
    activeTexture: A,
    bindTexture: y,
    unbindTexture: z,
    compressedTexImage2D: Q,
    compressedTexImage3D: nt,
    texImage2D: yt,
    texImage3D: Ut,
    updateUBOMapping: kt,
    uniformBlockBinding: Gt,
    texStorage2D: $t,
    texStorage3D: rt,
    texSubImage2D: J,
    texSubImage3D: Pt,
    compressedTexSubImage2D: ft,
    compressedTexSubImage3D: _t,
    scissor: Nt,
    viewport: St,
    reset: jt
  };
}
function El(i, t, e, n) {
  const s = Wp(n);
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
function Wp(i) {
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
function Xp(i, t, e, n, s, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new at(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function m(A, y) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, y)
    ) : zs("canvas");
  }
  function v(A, y, z) {
    let Q = 1;
    const nt = Lt(A);
    if ((nt.width > z || nt.height > z) && (Q = z / Math.max(nt.width, nt.height)), Q < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const J = Math.floor(Q * nt.width), Pt = Math.floor(Q * nt.height);
        u === void 0 && (u = m(J, Pt));
        const ft = y ? m(J, Pt) : u;
        return ft.width = J, ft.height = Pt, ft.getContext("2d").drawImage(A, 0, 0, J, Pt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + nt.width + "x" + nt.height + ") to (" + J + "x" + Pt + ")."), ft;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + nt.width + "x" + nt.height + ")."), A;
    return A;
  }
  function g(A) {
    return A.generateMipmaps;
  }
  function p(A) {
    i.generateMipmap(A);
  }
  function S(A) {
    return A.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? i.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function M(A, y, z, Q, nt = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let J = y;
    if (y === i.RED && (z === i.FLOAT && (J = i.R32F), z === i.HALF_FLOAT && (J = i.R16F), z === i.UNSIGNED_BYTE && (J = i.R8)), y === i.RED_INTEGER && (z === i.UNSIGNED_BYTE && (J = i.R8UI), z === i.UNSIGNED_SHORT && (J = i.R16UI), z === i.UNSIGNED_INT && (J = i.R32UI), z === i.BYTE && (J = i.R8I), z === i.SHORT && (J = i.R16I), z === i.INT && (J = i.R32I)), y === i.RG && (z === i.FLOAT && (J = i.RG32F), z === i.HALF_FLOAT && (J = i.RG16F), z === i.UNSIGNED_BYTE && (J = i.RG8)), y === i.RG_INTEGER && (z === i.UNSIGNED_BYTE && (J = i.RG8UI), z === i.UNSIGNED_SHORT && (J = i.RG16UI), z === i.UNSIGNED_INT && (J = i.RG32UI), z === i.BYTE && (J = i.RG8I), z === i.SHORT && (J = i.RG16I), z === i.INT && (J = i.RG32I)), y === i.RGB_INTEGER && (z === i.UNSIGNED_BYTE && (J = i.RGB8UI), z === i.UNSIGNED_SHORT && (J = i.RGB16UI), z === i.UNSIGNED_INT && (J = i.RGB32UI), z === i.BYTE && (J = i.RGB8I), z === i.SHORT && (J = i.RGB16I), z === i.INT && (J = i.RGB32I)), y === i.RGBA_INTEGER && (z === i.UNSIGNED_BYTE && (J = i.RGBA8UI), z === i.UNSIGNED_SHORT && (J = i.RGBA16UI), z === i.UNSIGNED_INT && (J = i.RGBA32UI), z === i.BYTE && (J = i.RGBA8I), z === i.SHORT && (J = i.RGBA16I), z === i.INT && (J = i.RGBA32I)), y === i.RGB && z === i.UNSIGNED_INT_5_9_9_9_REV && (J = i.RGB9_E5), y === i.RGBA) {
      const Pt = nt ? $r : ie.getTransfer(Q);
      z === i.FLOAT && (J = i.RGBA32F), z === i.HALF_FLOAT && (J = i.RGBA16F), z === i.UNSIGNED_BYTE && (J = Pt === ge ? i.SRGB8_ALPHA8 : i.RGBA8), z === i.UNSIGNED_SHORT_4_4_4_4 && (J = i.RGBA4), z === i.UNSIGNED_SHORT_5_5_5_1 && (J = i.RGB5_A1);
    }
    return (J === i.R16F || J === i.R32F || J === i.RG16F || J === i.RG32F || J === i.RGBA16F || J === i.RGBA32F) && t.get("EXT_color_buffer_float"), J;
  }
  function _(A, y) {
    let z;
    return A ? y === null || y === 1014 || y === 1020 ? z = i.DEPTH24_STENCIL8 : y === 1015 ? z = i.DEPTH32F_STENCIL8 : y === 1012 && (z = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : y === null || y === 1014 || y === 1020 ? z = i.DEPTH_COMPONENT24 : y === 1015 ? z = i.DEPTH_COMPONENT32F : y === 1012 && (z = i.DEPTH_COMPONENT16), z;
  }
  function F(A, y) {
    return g(A) === !0 || A.isFramebufferTexture && A.minFilter !== 1003 && A.minFilter !== 1006 ? Math.log2(Math.max(y.width, y.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? y.mipmaps.length : 1;
  }
  function C(A) {
    const y = A.target;
    y.removeEventListener("dispose", C), P(y), y.isVideoTexture && h.delete(y);
  }
  function R(A) {
    const y = A.target;
    y.removeEventListener("dispose", R), w(y);
  }
  function P(A) {
    const y = n.get(A);
    if (y.__webglInit === void 0) return;
    const z = A.source, Q = d.get(z);
    if (Q) {
      const nt = Q[y.__cacheKey];
      nt.usedTimes--, nt.usedTimes === 0 && T(A), Object.keys(Q).length === 0 && d.delete(z);
    }
    n.remove(A);
  }
  function T(A) {
    const y = n.get(A);
    i.deleteTexture(y.__webglTexture);
    const z = A.source, Q = d.get(z);
    delete Q[y.__cacheKey], a.memory.textures--;
  }
  function w(A) {
    const y = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let Q = 0; Q < 6; Q++) {
        if (Array.isArray(y.__webglFramebuffer[Q]))
          for (let nt = 0; nt < y.__webglFramebuffer[Q].length; nt++) i.deleteFramebuffer(y.__webglFramebuffer[Q][nt]);
        else
          i.deleteFramebuffer(y.__webglFramebuffer[Q]);
        y.__webglDepthbuffer && i.deleteRenderbuffer(y.__webglDepthbuffer[Q]);
      }
    else {
      if (Array.isArray(y.__webglFramebuffer))
        for (let Q = 0; Q < y.__webglFramebuffer.length; Q++) i.deleteFramebuffer(y.__webglFramebuffer[Q]);
      else
        i.deleteFramebuffer(y.__webglFramebuffer);
      if (y.__webglDepthbuffer && i.deleteRenderbuffer(y.__webglDepthbuffer), y.__webglMultisampledFramebuffer && i.deleteFramebuffer(y.__webglMultisampledFramebuffer), y.__webglColorRenderbuffer)
        for (let Q = 0; Q < y.__webglColorRenderbuffer.length; Q++)
          y.__webglColorRenderbuffer[Q] && i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);
      y.__webglDepthRenderbuffer && i.deleteRenderbuffer(y.__webglDepthRenderbuffer);
    }
    const z = A.textures;
    for (let Q = 0, nt = z.length; Q < nt; Q++) {
      const J = n.get(z[Q]);
      J.__webglTexture && (i.deleteTexture(J.__webglTexture), a.memory.textures--), n.remove(z[Q]);
    }
    n.remove(A);
  }
  let D = 0;
  function G() {
    D = 0;
  }
  function k() {
    const A = D;
    return A >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + s.maxTextures), D += 1, A;
  }
  function Y(A) {
    const y = [];
    return y.push(A.wrapS), y.push(A.wrapT), y.push(A.wrapR || 0), y.push(A.magFilter), y.push(A.minFilter), y.push(A.anisotropy), y.push(A.internalFormat), y.push(A.format), y.push(A.type), y.push(A.generateMipmaps), y.push(A.premultiplyAlpha), y.push(A.flipY), y.push(A.unpackAlignment), y.push(A.colorSpace), y.join();
  }
  function et(A, y) {
    const z = n.get(A);
    if (A.isVideoTexture && Ft(A), A.isRenderTargetTexture === !1 && A.version > 0 && z.__version !== A.version) {
      const Q = A.image;
      if (Q === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (Q.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        K(z, A, y);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, z.__webglTexture, i.TEXTURE0 + y);
  }
  function $(A, y) {
    const z = n.get(A);
    if (A.version > 0 && z.__version !== A.version) {
      K(z, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, z.__webglTexture, i.TEXTURE0 + y);
  }
  function st(A, y) {
    const z = n.get(A);
    if (A.version > 0 && z.__version !== A.version) {
      K(z, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, z.__webglTexture, i.TEXTURE0 + y);
  }
  function q(A, y) {
    const z = n.get(A);
    if (A.version > 0 && z.__version !== A.version) {
      ot(z, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, z.__webglTexture, i.TEXTURE0 + y);
  }
  const ct = {
    1e3: i.REPEAT,
    1001: i.CLAMP_TO_EDGE,
    1002: i.MIRRORED_REPEAT
  }, wt = {
    1003: i.NEAREST,
    1004: i.NEAREST_MIPMAP_NEAREST,
    1005: i.NEAREST_MIPMAP_LINEAR,
    1006: i.LINEAR,
    1007: i.LINEAR_MIPMAP_NEAREST,
    1008: i.LINEAR_MIPMAP_LINEAR
  }, Mt = {
    512: i.NEVER,
    519: i.ALWAYS,
    513: i.LESS,
    515: i.LEQUAL,
    514: i.EQUAL,
    518: i.GEQUAL,
    516: i.GREATER,
    517: i.NOTEQUAL
  };
  function Wt(A, y) {
    if (y.type === 1015 && t.has("OES_texture_float_linear") === !1 && (y.magFilter === 1006 || y.magFilter === 1007 || y.magFilter === 1005 || y.magFilter === 1008 || y.minFilter === 1006 || y.minFilter === 1007 || y.minFilter === 1005 || y.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(A, i.TEXTURE_WRAP_S, ct[y.wrapS]), i.texParameteri(A, i.TEXTURE_WRAP_T, ct[y.wrapT]), (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) && i.texParameteri(A, i.TEXTURE_WRAP_R, ct[y.wrapR]), i.texParameteri(A, i.TEXTURE_MAG_FILTER, wt[y.magFilter]), i.texParameteri(A, i.TEXTURE_MIN_FILTER, wt[y.minFilter]), y.compareFunction && (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, Mt[y.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (y.magFilter === 1003 || y.minFilter !== 1005 && y.minFilter !== 1008 || y.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (y.anisotropy > 1 || n.get(y).__currentAnisotropy) {
        const z = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(A, z.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(y.anisotropy, s.getMaxAnisotropy())), n.get(y).__currentAnisotropy = y.anisotropy;
      }
    }
  }
  function he(A, y) {
    let z = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, y.addEventListener("dispose", C));
    const Q = y.source;
    let nt = d.get(Q);
    nt === void 0 && (nt = {}, d.set(Q, nt));
    const J = Y(y);
    if (J !== A.__cacheKey) {
      nt[J] === void 0 && (nt[J] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, z = !0), nt[J].usedTimes++;
      const Pt = nt[A.__cacheKey];
      Pt !== void 0 && (nt[A.__cacheKey].usedTimes--, Pt.usedTimes === 0 && T(y)), A.__cacheKey = J, A.__webglTexture = nt[J].texture;
    }
    return z;
  }
  function K(A, y, z) {
    let Q = i.TEXTURE_2D;
    (y.isDataArrayTexture || y.isCompressedArrayTexture) && (Q = i.TEXTURE_2D_ARRAY), y.isData3DTexture && (Q = i.TEXTURE_3D);
    const nt = he(A, y), J = y.source;
    e.bindTexture(Q, A.__webglTexture, i.TEXTURE0 + z);
    const Pt = n.get(J);
    if (J.version !== Pt.__version || nt === !0) {
      e.activeTexture(i.TEXTURE0 + z);
      const ft = ie.getPrimaries(ie.workingColorSpace), _t = y.colorSpace === "" ? null : ie.getPrimaries(y.colorSpace), $t = y.colorSpace === "" || ft === _t ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, y.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, y.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, $t);
      let rt = v(y.image, !1, s.maxTextureSize);
      rt = pe(y, rt);
      const yt = r.convert(y.format, y.colorSpace), Ut = r.convert(y.type);
      let Nt = M(y.internalFormat, yt, Ut, y.colorSpace, y.isVideoTexture);
      Wt(Q, y);
      let St;
      const kt = y.mipmaps, Gt = y.isVideoTexture !== !0, jt = Pt.__version === void 0 || nt === !0, I = J.dataReady, ut = F(y, rt);
      if (y.isDepthTexture)
        Nt = _(y.format === 1027, y.type), jt && (Gt ? e.texStorage2D(i.TEXTURE_2D, 1, Nt, rt.width, rt.height) : e.texImage2D(i.TEXTURE_2D, 0, Nt, rt.width, rt.height, 0, yt, Ut, null));
      else if (y.isDataTexture)
        if (kt.length > 0) {
          Gt && jt && e.texStorage2D(i.TEXTURE_2D, ut, Nt, kt[0].width, kt[0].height);
          for (let X = 0, j = kt.length; X < j; X++)
            St = kt[X], Gt ? I && e.texSubImage2D(i.TEXTURE_2D, X, 0, 0, St.width, St.height, yt, Ut, St.data) : e.texImage2D(i.TEXTURE_2D, X, Nt, St.width, St.height, 0, yt, Ut, St.data);
          y.generateMipmaps = !1;
        } else
          Gt ? (jt && e.texStorage2D(i.TEXTURE_2D, ut, Nt, rt.width, rt.height), I && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, rt.width, rt.height, yt, Ut, rt.data)) : e.texImage2D(i.TEXTURE_2D, 0, Nt, rt.width, rt.height, 0, yt, Ut, rt.data);
      else if (y.isCompressedTexture)
        if (y.isCompressedArrayTexture) {
          Gt && jt && e.texStorage3D(i.TEXTURE_2D_ARRAY, ut, Nt, kt[0].width, kt[0].height, rt.depth);
          for (let X = 0, j = kt.length; X < j; X++)
            if (St = kt[X], y.format !== 1023)
              if (yt !== null)
                if (Gt) {
                  if (I)
                    if (y.layerUpdates.size > 0) {
                      const vt = El(St.width, St.height, y.format, y.type);
                      for (const pt of y.layerUpdates) {
                        const Vt = St.data.subarray(
                          pt * vt / St.data.BYTES_PER_ELEMENT,
                          (pt + 1) * vt / St.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, X, 0, 0, pt, St.width, St.height, 1, yt, Vt);
                      }
                      y.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, X, 0, 0, 0, St.width, St.height, rt.depth, yt, St.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, X, Nt, St.width, St.height, rt.depth, 0, St.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Gt ? I && e.texSubImage3D(i.TEXTURE_2D_ARRAY, X, 0, 0, 0, St.width, St.height, rt.depth, yt, Ut, St.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, X, Nt, St.width, St.height, rt.depth, 0, yt, Ut, St.data);
        } else {
          Gt && jt && e.texStorage2D(i.TEXTURE_2D, ut, Nt, kt[0].width, kt[0].height);
          for (let X = 0, j = kt.length; X < j; X++)
            St = kt[X], y.format !== 1023 ? yt !== null ? Gt ? I && e.compressedTexSubImage2D(i.TEXTURE_2D, X, 0, 0, St.width, St.height, yt, St.data) : e.compressedTexImage2D(i.TEXTURE_2D, X, Nt, St.width, St.height, 0, St.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Gt ? I && e.texSubImage2D(i.TEXTURE_2D, X, 0, 0, St.width, St.height, yt, Ut, St.data) : e.texImage2D(i.TEXTURE_2D, X, Nt, St.width, St.height, 0, yt, Ut, St.data);
        }
      else if (y.isDataArrayTexture)
        if (Gt) {
          if (jt && e.texStorage3D(i.TEXTURE_2D_ARRAY, ut, Nt, rt.width, rt.height, rt.depth), I)
            if (y.layerUpdates.size > 0) {
              const X = El(rt.width, rt.height, y.format, y.type);
              for (const j of y.layerUpdates) {
                const vt = rt.data.subarray(
                  j * X / rt.data.BYTES_PER_ELEMENT,
                  (j + 1) * X / rt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, j, rt.width, rt.height, 1, yt, Ut, vt);
              }
              y.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, rt.width, rt.height, rt.depth, yt, Ut, rt.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, Nt, rt.width, rt.height, rt.depth, 0, yt, Ut, rt.data);
      else if (y.isData3DTexture)
        Gt ? (jt && e.texStorage3D(i.TEXTURE_3D, ut, Nt, rt.width, rt.height, rt.depth), I && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, rt.width, rt.height, rt.depth, yt, Ut, rt.data)) : e.texImage3D(i.TEXTURE_3D, 0, Nt, rt.width, rt.height, rt.depth, 0, yt, Ut, rt.data);
      else if (y.isFramebufferTexture) {
        if (jt)
          if (Gt)
            e.texStorage2D(i.TEXTURE_2D, ut, Nt, rt.width, rt.height);
          else {
            let X = rt.width, j = rt.height;
            for (let vt = 0; vt < ut; vt++)
              e.texImage2D(i.TEXTURE_2D, vt, Nt, X, j, 0, yt, Ut, null), X >>= 1, j >>= 1;
          }
      } else if (kt.length > 0) {
        if (Gt && jt) {
          const X = Lt(kt[0]);
          e.texStorage2D(i.TEXTURE_2D, ut, Nt, X.width, X.height);
        }
        for (let X = 0, j = kt.length; X < j; X++)
          St = kt[X], Gt ? I && e.texSubImage2D(i.TEXTURE_2D, X, 0, 0, yt, Ut, St) : e.texImage2D(i.TEXTURE_2D, X, Nt, yt, Ut, St);
        y.generateMipmaps = !1;
      } else if (Gt) {
        if (jt) {
          const X = Lt(rt);
          e.texStorage2D(i.TEXTURE_2D, ut, Nt, X.width, X.height);
        }
        I && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, yt, Ut, rt);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, Nt, yt, Ut, rt);
      g(y) && p(Q), Pt.__version = J.version, y.onUpdate && y.onUpdate(y);
    }
    A.__version = y.version;
  }
  function ot(A, y, z) {
    if (y.image.length !== 6) return;
    const Q = he(A, y), nt = y.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + z);
    const J = n.get(nt);
    if (nt.version !== J.__version || Q === !0) {
      e.activeTexture(i.TEXTURE0 + z);
      const Pt = ie.getPrimaries(ie.workingColorSpace), ft = y.colorSpace === "" ? null : ie.getPrimaries(y.colorSpace), _t = y.colorSpace === "" || Pt === ft ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, y.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, y.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, _t);
      const $t = y.isCompressedTexture || y.image[0].isCompressedTexture, rt = y.image[0] && y.image[0].isDataTexture, yt = [];
      for (let j = 0; j < 6; j++)
        !$t && !rt ? yt[j] = v(y.image[j], !0, s.maxCubemapSize) : yt[j] = rt ? y.image[j].image : y.image[j], yt[j] = pe(y, yt[j]);
      const Ut = yt[0], Nt = r.convert(y.format, y.colorSpace), St = r.convert(y.type), kt = M(y.internalFormat, Nt, St, y.colorSpace), Gt = y.isVideoTexture !== !0, jt = J.__version === void 0 || Q === !0, I = nt.dataReady;
      let ut = F(y, Ut);
      Wt(i.TEXTURE_CUBE_MAP, y);
      let X;
      if ($t) {
        Gt && jt && e.texStorage2D(i.TEXTURE_CUBE_MAP, ut, kt, Ut.width, Ut.height);
        for (let j = 0; j < 6; j++) {
          X = yt[j].mipmaps;
          for (let vt = 0; vt < X.length; vt++) {
            const pt = X[vt];
            y.format !== 1023 ? Nt !== null ? Gt ? I && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt, 0, 0, pt.width, pt.height, Nt, pt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt, kt, pt.width, pt.height, 0, pt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Gt ? I && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt, 0, 0, pt.width, pt.height, Nt, St, pt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt, kt, pt.width, pt.height, 0, Nt, St, pt.data);
          }
        }
      } else {
        if (X = y.mipmaps, Gt && jt) {
          X.length > 0 && ut++;
          const j = Lt(yt[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, ut, kt, j.width, j.height);
        }
        for (let j = 0; j < 6; j++)
          if (rt) {
            Gt ? I && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, 0, 0, yt[j].width, yt[j].height, Nt, St, yt[j].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, kt, yt[j].width, yt[j].height, 0, Nt, St, yt[j].data);
            for (let vt = 0; vt < X.length; vt++) {
              const Vt = X[vt].image[j].image;
              Gt ? I && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt + 1, 0, 0, Vt.width, Vt.height, Nt, St, Vt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt + 1, kt, Vt.width, Vt.height, 0, Nt, St, Vt.data);
            }
          } else {
            Gt ? I && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, 0, 0, Nt, St, yt[j]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, kt, Nt, St, yt[j]);
            for (let vt = 0; vt < X.length; vt++) {
              const pt = X[vt];
              Gt ? I && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt + 1, 0, 0, Nt, St, pt.image[j]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + j, vt + 1, kt, Nt, St, pt.image[j]);
            }
          }
      }
      g(y) && p(i.TEXTURE_CUBE_MAP), J.__version = nt.version, y.onUpdate && y.onUpdate(y);
    }
    A.__version = y.version;
  }
  function Tt(A, y, z, Q, nt, J) {
    const Pt = r.convert(z.format, z.colorSpace), ft = r.convert(z.type), _t = M(z.internalFormat, Pt, ft, z.colorSpace), $t = n.get(y), rt = n.get(z);
    if (rt.__renderTarget = y, !$t.__hasExternalTextures) {
      const yt = Math.max(1, y.width >> J), Ut = Math.max(1, y.height >> J);
      nt === i.TEXTURE_3D || nt === i.TEXTURE_2D_ARRAY ? e.texImage3D(nt, J, _t, yt, Ut, y.depth, 0, Pt, ft, null) : e.texImage2D(nt, J, _t, yt, Ut, 0, Pt, ft, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, A), Zt(y) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Q, nt, rt.__webglTexture, 0, Yt(y)) : (nt === i.TEXTURE_2D || nt >= i.TEXTURE_CUBE_MAP_POSITIVE_X && nt <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, Q, nt, rt.__webglTexture, J), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function ht(A, y, z) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, A), y.depthBuffer) {
      const Q = y.depthTexture, nt = Q && Q.isDepthTexture ? Q.type : null, J = _(y.stencilBuffer, nt), Pt = y.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ft = Yt(y);
      Zt(y) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ft, J, y.width, y.height) : z ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ft, J, y.width, y.height) : i.renderbufferStorage(i.RENDERBUFFER, J, y.width, y.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Pt, i.RENDERBUFFER, A);
    } else {
      const Q = y.textures;
      for (let nt = 0; nt < Q.length; nt++) {
        const J = Q[nt], Pt = r.convert(J.format, J.colorSpace), ft = r.convert(J.type), _t = M(J.internalFormat, Pt, ft, J.colorSpace), $t = Yt(y);
        z && Zt(y) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, $t, _t, y.width, y.height) : Zt(y) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, $t, _t, y.width, y.height) : i.renderbufferStorage(i.RENDERBUFFER, _t, y.width, y.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Dt(A, y) {
    if (y && y.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, A), !(y.depthTexture && y.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const Q = n.get(y.depthTexture);
    Q.__renderTarget = y, (!Q.__webglTexture || y.depthTexture.image.width !== y.width || y.depthTexture.image.height !== y.height) && (y.depthTexture.image.width = y.width, y.depthTexture.image.height = y.height, y.depthTexture.needsUpdate = !0), et(y.depthTexture, 0);
    const nt = Q.__webglTexture, J = Yt(y);
    if (y.depthTexture.format === 1026)
      Zt(y) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, nt, 0, J) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, nt, 0);
    else if (y.depthTexture.format === 1027)
      Zt(y) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, nt, 0, J) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, nt, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function zt(A) {
    const y = n.get(A), z = A.isWebGLCubeRenderTarget === !0;
    if (y.__boundDepthTexture !== A.depthTexture) {
      const Q = A.depthTexture;
      if (y.__depthDisposeCallback && y.__depthDisposeCallback(), Q) {
        const nt = () => {
          delete y.__boundDepthTexture, delete y.__depthDisposeCallback, Q.removeEventListener("dispose", nt);
        };
        Q.addEventListener("dispose", nt), y.__depthDisposeCallback = nt;
      }
      y.__boundDepthTexture = Q;
    }
    if (A.depthTexture && !y.__autoAllocateDepthBuffer) {
      if (z) throw new Error("target.depthTexture not supported in Cube render targets");
      Dt(y.__webglFramebuffer, A);
    } else if (z) {
      y.__webglDepthbuffer = [];
      for (let Q = 0; Q < 6; Q++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, y.__webglFramebuffer[Q]), y.__webglDepthbuffer[Q] === void 0)
          y.__webglDepthbuffer[Q] = i.createRenderbuffer(), ht(y.__webglDepthbuffer[Q], A, !1);
        else {
          const nt = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, J = y.__webglDepthbuffer[Q];
          i.bindRenderbuffer(i.RENDERBUFFER, J), i.framebufferRenderbuffer(i.FRAMEBUFFER, nt, i.RENDERBUFFER, J);
        }
    } else if (e.bindFramebuffer(i.FRAMEBUFFER, y.__webglFramebuffer), y.__webglDepthbuffer === void 0)
      y.__webglDepthbuffer = i.createRenderbuffer(), ht(y.__webglDepthbuffer, A, !1);
    else {
      const Q = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, nt = y.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, nt), i.framebufferRenderbuffer(i.FRAMEBUFFER, Q, i.RENDERBUFFER, nt);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Xt(A, y, z) {
    const Q = n.get(A);
    y !== void 0 && Tt(Q.__webglFramebuffer, A, A.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), z !== void 0 && zt(A);
  }
  function fe(A) {
    const y = A.texture, z = n.get(A), Q = n.get(y);
    A.addEventListener("dispose", R);
    const nt = A.textures, J = A.isWebGLCubeRenderTarget === !0, Pt = nt.length > 1;
    if (Pt || (Q.__webglTexture === void 0 && (Q.__webglTexture = i.createTexture()), Q.__version = y.version, a.memory.textures++), J) {
      z.__webglFramebuffer = [];
      for (let ft = 0; ft < 6; ft++)
        if (y.mipmaps && y.mipmaps.length > 0) {
          z.__webglFramebuffer[ft] = [];
          for (let _t = 0; _t < y.mipmaps.length; _t++)
            z.__webglFramebuffer[ft][_t] = i.createFramebuffer();
        } else
          z.__webglFramebuffer[ft] = i.createFramebuffer();
    } else {
      if (y.mipmaps && y.mipmaps.length > 0) {
        z.__webglFramebuffer = [];
        for (let ft = 0; ft < y.mipmaps.length; ft++)
          z.__webglFramebuffer[ft] = i.createFramebuffer();
      } else
        z.__webglFramebuffer = i.createFramebuffer();
      if (Pt)
        for (let ft = 0, _t = nt.length; ft < _t; ft++) {
          const $t = n.get(nt[ft]);
          $t.__webglTexture === void 0 && ($t.__webglTexture = i.createTexture(), a.memory.textures++);
        }
      if (A.samples > 0 && Zt(A) === !1) {
        z.__webglMultisampledFramebuffer = i.createFramebuffer(), z.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, z.__webglMultisampledFramebuffer);
        for (let ft = 0; ft < nt.length; ft++) {
          const _t = nt[ft];
          z.__webglColorRenderbuffer[ft] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, z.__webglColorRenderbuffer[ft]);
          const $t = r.convert(_t.format, _t.colorSpace), rt = r.convert(_t.type), yt = M(_t.internalFormat, $t, rt, _t.colorSpace, A.isXRRenderTarget === !0), Ut = Yt(A);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Ut, yt, A.width, A.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ft, i.RENDERBUFFER, z.__webglColorRenderbuffer[ft]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), A.depthBuffer && (z.__webglDepthRenderbuffer = i.createRenderbuffer(), ht(z.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (J) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, Q.__webglTexture), Wt(i.TEXTURE_CUBE_MAP, y);
      for (let ft = 0; ft < 6; ft++)
        if (y.mipmaps && y.mipmaps.length > 0)
          for (let _t = 0; _t < y.mipmaps.length; _t++)
            Tt(z.__webglFramebuffer[ft][_t], A, y, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, _t);
        else
          Tt(z.__webglFramebuffer[ft], A, y, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0);
      g(y) && p(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Pt) {
      for (let ft = 0, _t = nt.length; ft < _t; ft++) {
        const $t = nt[ft], rt = n.get($t);
        e.bindTexture(i.TEXTURE_2D, rt.__webglTexture), Wt(i.TEXTURE_2D, $t), Tt(z.__webglFramebuffer, A, $t, i.COLOR_ATTACHMENT0 + ft, i.TEXTURE_2D, 0), g($t) && p(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let ft = i.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (ft = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(ft, Q.__webglTexture), Wt(ft, y), y.mipmaps && y.mipmaps.length > 0)
        for (let _t = 0; _t < y.mipmaps.length; _t++)
          Tt(z.__webglFramebuffer[_t], A, y, i.COLOR_ATTACHMENT0, ft, _t);
      else
        Tt(z.__webglFramebuffer, A, y, i.COLOR_ATTACHMENT0, ft, 0);
      g(y) && p(ft), e.unbindTexture();
    }
    A.depthBuffer && zt(A);
  }
  function Jt(A) {
    const y = A.textures;
    for (let z = 0, Q = y.length; z < Q; z++) {
      const nt = y[z];
      if (g(nt)) {
        const J = S(A), Pt = n.get(nt).__webglTexture;
        e.bindTexture(J, Pt), p(J), e.unbindTexture();
      }
    }
  }
  const _e = [], B = [];
  function $e(A) {
    if (A.samples > 0) {
      if (Zt(A) === !1) {
        const y = A.textures, z = A.width, Q = A.height;
        let nt = i.COLOR_BUFFER_BIT;
        const J = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Pt = n.get(A), ft = y.length > 1;
        if (ft)
          for (let _t = 0; _t < y.length; _t++)
            e.bindFramebuffer(i.FRAMEBUFFER, Pt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + _t, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Pt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + _t, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, Pt.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Pt.__webglFramebuffer);
        for (let _t = 0; _t < y.length; _t++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (nt |= i.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (nt |= i.STENCIL_BUFFER_BIT)), ft) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Pt.__webglColorRenderbuffer[_t]);
            const $t = n.get(y[_t]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, $t, 0);
          }
          i.blitFramebuffer(0, 0, z, Q, 0, 0, z, Q, nt, i.NEAREST), l === !0 && (_e.length = 0, B.length = 0, _e.push(i.COLOR_ATTACHMENT0 + _t), A.depthBuffer && A.resolveDepthBuffer === !1 && (_e.push(J), B.push(J), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, B)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, _e));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), ft)
          for (let _t = 0; _t < y.length; _t++) {
            e.bindFramebuffer(i.FRAMEBUFFER, Pt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + _t, i.RENDERBUFFER, Pt.__webglColorRenderbuffer[_t]);
            const $t = n.get(y[_t]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, Pt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + _t, i.TEXTURE_2D, $t, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Pt.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const y = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [y]);
      }
    }
  }
  function Yt(A) {
    return Math.min(s.maxSamples, A.samples);
  }
  function Zt(A) {
    const y = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && y.__useRenderToTexture !== !1;
  }
  function Ft(A) {
    const y = a.render.frame;
    h.get(A) !== y && (h.set(A, y), A.update());
  }
  function pe(A, y) {
    const z = A.colorSpace, Q = A.format, nt = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || z !== os && z !== "" && (ie.getTransfer(z) === ge ? (Q !== 1023 || nt !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", z)), y;
  }
  function Lt(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = k, this.resetTextureUnits = G, this.setTexture2D = et, this.setTexture2DArray = $, this.setTexture3D = st, this.setTextureCube = q, this.rebindTextures = Xt, this.setupRenderTarget = fe, this.updateRenderTargetMipmap = Jt, this.updateMultisampleRenderTarget = $e, this.setupDepthRenderbuffer = zt, this.setupFrameBufferTexture = Tt, this.useMultisampledRTT = Zt;
}
function qp(i, t) {
  function e(n, s = "") {
    let r;
    const a = ie.getTransfer(s);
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
    return n === 1020 ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
class Yp extends on {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class me extends Pe {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const $p = { type: "move" };
class Ua {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new me(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new me(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new b(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new b()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new me(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new b(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new b()), this._grip;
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
    let s = null, r = null, a = null;
    const o = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        a = !0;
        for (const v of t.hand.values()) {
          const g = e.getJointPose(v, n), p = this._getHandJoint(c, v);
          g !== null && (p.matrix.fromArray(g.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = !0, p.jointRadius = g.radius), p.visible = g !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, m = 5e-3;
        c.inputState.pinching && d > f + m ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && d <= f - m && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      o !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = !1, s.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent($p)));
    }
    return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new me();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const Zp = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Kp = `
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
class Jp {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const s = new He(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Le({
        vertexShader: Zp,
        fragmentShader: Kp,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new it(new un(20, 20), n);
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
class jp extends ls {
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, m = null;
    const v = new Jp(), g = e.getContextAttributes();
    let p = null, S = null;
    const M = [], _ = [], F = new at();
    let C = null;
    const R = new on();
    R.viewport = new se();
    const P = new on();
    P.viewport = new se();
    const T = [R, P], w = new Yp();
    let D = null, G = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(K) {
      let ot = M[K];
      return ot === void 0 && (ot = new Ua(), M[K] = ot), ot.getTargetRaySpace();
    }, this.getControllerGrip = function(K) {
      let ot = M[K];
      return ot === void 0 && (ot = new Ua(), M[K] = ot), ot.getGripSpace();
    }, this.getHand = function(K) {
      let ot = M[K];
      return ot === void 0 && (ot = new Ua(), M[K] = ot), ot.getHandSpace();
    };
    function k(K) {
      const ot = _.indexOf(K.inputSource);
      if (ot === -1)
        return;
      const Tt = M[ot];
      Tt !== void 0 && (Tt.update(K.inputSource, K.frame, c || a), Tt.dispatchEvent({ type: K.type, data: K.inputSource }));
    }
    function Y() {
      s.removeEventListener("select", k), s.removeEventListener("selectstart", k), s.removeEventListener("selectend", k), s.removeEventListener("squeeze", k), s.removeEventListener("squeezestart", k), s.removeEventListener("squeezeend", k), s.removeEventListener("end", Y), s.removeEventListener("inputsourceschange", et);
      for (let K = 0; K < M.length; K++) {
        const ot = _[K];
        ot !== null && (_[K] = null, M[K].disconnect(ot));
      }
      D = null, G = null, v.reset(), t.setRenderTarget(p), f = null, d = null, u = null, s = null, S = null, he.stop(), n.isPresenting = !1, t.setPixelRatio(C), t.setSize(F.width, F.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(K) {
      r = K, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(K) {
      o = K, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(K) {
      c = K;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return m;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(K) {
      if (s = K, s !== null) {
        if (p = t.getRenderTarget(), s.addEventListener("select", k), s.addEventListener("selectstart", k), s.addEventListener("selectend", k), s.addEventListener("squeeze", k), s.addEventListener("squeezestart", k), s.addEventListener("squeezeend", k), s.addEventListener("end", Y), s.addEventListener("inputsourceschange", et), g.xrCompatible !== !0 && await e.makeXRCompatible(), C = t.getPixelRatio(), t.getSize(F), s.renderState.layers === void 0) {
          const ot = {
            antialias: g.antialias,
            alpha: !0,
            depth: g.depth,
            stencil: g.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(s, e, ot), s.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), S = new Mn(
            f.framebufferWidth,
            f.framebufferHeight,
            {
              format: 1023,
              type: 1009,
              colorSpace: t.outputColorSpace,
              stencilBuffer: g.stencil
            }
          );
        } else {
          let ot = null, Tt = null, ht = null;
          g.depth && (ht = g.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, ot = g.stencil ? 1027 : 1026, Tt = g.stencil ? 1020 : 1014);
          const Dt = {
            colorFormat: e.RGBA8,
            depthFormat: ht,
            scaleFactor: r
          };
          u = new XRWebGLBinding(s, e), d = u.createProjectionLayer(Dt), s.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), S = new Mn(
            d.textureWidth,
            d.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new uc(d.textureWidth, d.textureHeight, Tt, void 0, void 0, void 0, void 0, void 0, void 0, ot),
              stencilBuffer: g.stencil,
              colorSpace: t.outputColorSpace,
              samples: g.antialias ? 4 : 0,
              resolveDepthBuffer: d.ignoreDepthValues === !1
            }
          );
        }
        S.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await s.requestReferenceSpace(o), he.setContext(s), he.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return v.getDepthTexture();
    };
    function et(K) {
      for (let ot = 0; ot < K.removed.length; ot++) {
        const Tt = K.removed[ot], ht = _.indexOf(Tt);
        ht >= 0 && (_[ht] = null, M[ht].disconnect(Tt));
      }
      for (let ot = 0; ot < K.added.length; ot++) {
        const Tt = K.added[ot];
        let ht = _.indexOf(Tt);
        if (ht === -1) {
          for (let zt = 0; zt < M.length; zt++)
            if (zt >= _.length) {
              _.push(Tt), ht = zt;
              break;
            } else if (_[zt] === null) {
              _[zt] = Tt, ht = zt;
              break;
            }
          if (ht === -1) break;
        }
        const Dt = M[ht];
        Dt && Dt.connect(Tt);
      }
    }
    const $ = new b(), st = new b();
    function q(K, ot, Tt) {
      $.setFromMatrixPosition(ot.matrixWorld), st.setFromMatrixPosition(Tt.matrixWorld);
      const ht = $.distanceTo(st), Dt = ot.projectionMatrix.elements, zt = Tt.projectionMatrix.elements, Xt = Dt[14] / (Dt[10] - 1), fe = Dt[14] / (Dt[10] + 1), Jt = (Dt[9] + 1) / Dt[5], _e = (Dt[9] - 1) / Dt[5], B = (Dt[8] - 1) / Dt[0], $e = (zt[8] + 1) / zt[0], Yt = Xt * B, Zt = Xt * $e, Ft = ht / (-B + $e), pe = Ft * -B;
      if (ot.matrixWorld.decompose(K.position, K.quaternion, K.scale), K.translateX(pe), K.translateZ(Ft), K.matrixWorld.compose(K.position, K.quaternion, K.scale), K.matrixWorldInverse.copy(K.matrixWorld).invert(), Dt[10] === -1)
        K.projectionMatrix.copy(ot.projectionMatrix), K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);
      else {
        const Lt = Xt + Ft, A = fe + Ft, y = Yt - pe, z = Zt + (ht - pe), Q = Jt * fe / A * Lt, nt = _e * fe / A * Lt;
        K.projectionMatrix.makePerspective(y, z, Q, nt, Lt, A), K.projectionMatrixInverse.copy(K.projectionMatrix).invert();
      }
    }
    function ct(K, ot) {
      ot === null ? K.matrixWorld.copy(K.matrix) : K.matrixWorld.multiplyMatrices(ot.matrixWorld, K.matrix), K.matrixWorldInverse.copy(K.matrixWorld).invert();
    }
    this.updateCamera = function(K) {
      if (s === null) return;
      let ot = K.near, Tt = K.far;
      v.texture !== null && (v.depthNear > 0 && (ot = v.depthNear), v.depthFar > 0 && (Tt = v.depthFar)), w.near = P.near = R.near = ot, w.far = P.far = R.far = Tt, (D !== w.near || G !== w.far) && (s.updateRenderState({
        depthNear: w.near,
        depthFar: w.far
      }), D = w.near, G = w.far), R.layers.mask = K.layers.mask | 2, P.layers.mask = K.layers.mask | 4, w.layers.mask = R.layers.mask | P.layers.mask;
      const ht = K.parent, Dt = w.cameras;
      ct(w, ht);
      for (let zt = 0; zt < Dt.length; zt++)
        ct(Dt[zt], ht);
      Dt.length === 2 ? q(w, R, P) : w.projectionMatrix.copy(R.projectionMatrix), wt(K, w, ht);
    };
    function wt(K, ot, Tt) {
      Tt === null ? K.matrix.copy(ot.matrixWorld) : (K.matrix.copy(Tt.matrixWorld), K.matrix.invert(), K.matrix.multiply(ot.matrixWorld)), K.matrix.decompose(K.position, K.quaternion, K.scale), K.updateMatrixWorld(!0), K.projectionMatrix.copy(ot.projectionMatrix), K.projectionMatrixInverse.copy(ot.projectionMatrixInverse), K.isPerspectiveCamera && (K.fov = Wa * 2 * Math.atan(1 / K.projectionMatrix.elements[5]), K.zoom = 1);
    }
    this.getCamera = function() {
      return w;
    }, this.getFoveation = function() {
      if (!(d === null && f === null))
        return l;
    }, this.setFoveation = function(K) {
      l = K, d !== null && (d.fixedFoveation = K), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = K);
    }, this.hasDepthSensing = function() {
      return v.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return v.getMesh(w);
    };
    let Mt = null;
    function Wt(K, ot) {
      if (h = ot.getViewerPose(c || a), m = ot, h !== null) {
        const Tt = h.views;
        f !== null && (t.setRenderTargetFramebuffer(S, f.framebuffer), t.setRenderTarget(S));
        let ht = !1;
        Tt.length !== w.cameras.length && (w.cameras.length = 0, ht = !0);
        for (let zt = 0; zt < Tt.length; zt++) {
          const Xt = Tt[zt];
          let fe = null;
          if (f !== null)
            fe = f.getViewport(Xt);
          else {
            const _e = u.getViewSubImage(d, Xt);
            fe = _e.viewport, zt === 0 && (t.setRenderTargetTextures(
              S,
              _e.colorTexture,
              d.ignoreDepthValues ? void 0 : _e.depthStencilTexture
            ), t.setRenderTarget(S));
          }
          let Jt = T[zt];
          Jt === void 0 && (Jt = new on(), Jt.layers.enable(zt), Jt.viewport = new se(), T[zt] = Jt), Jt.matrix.fromArray(Xt.transform.matrix), Jt.matrix.decompose(Jt.position, Jt.quaternion, Jt.scale), Jt.projectionMatrix.fromArray(Xt.projectionMatrix), Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(), Jt.viewport.set(fe.x, fe.y, fe.width, fe.height), zt === 0 && (w.matrix.copy(Jt.matrix), w.matrix.decompose(w.position, w.quaternion, w.scale)), ht === !0 && w.cameras.push(Jt);
        }
        const Dt = s.enabledFeatures;
        if (Dt && Dt.includes("depth-sensing")) {
          const zt = u.getDepthInformation(Tt[0]);
          zt && zt.isValid && zt.texture && v.init(t, zt, s.renderState);
        }
      }
      for (let Tt = 0; Tt < M.length; Tt++) {
        const ht = _[Tt], Dt = M[Tt];
        ht !== null && Dt !== void 0 && Dt.update(ht, ot, c || a);
      }
      Mt && Mt(K, ot), ot.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ot }), m = null;
    }
    const he = new hc();
    he.setAnimationLoop(Wt), this.setAnimationLoop = function(K) {
      Mt = K;
    }, this.dispose = function() {
    };
  }
}
const fi = /* @__PURE__ */ new An(), Qp = /* @__PURE__ */ new ce();
function tm(i, t) {
  function e(g, p) {
    g.matrixAutoUpdate === !0 && g.updateMatrix(), p.value.copy(g.matrix);
  }
  function n(g, p) {
    p.color.getRGB(g.fogColor.value, oc(i)), p.isFog ? (g.fogNear.value = p.near, g.fogFar.value = p.far) : p.isFogExp2 && (g.fogDensity.value = p.density);
  }
  function s(g, p, S, M, _) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(g, p) : p.isMeshToonMaterial ? (r(g, p), u(g, p)) : p.isMeshPhongMaterial ? (r(g, p), h(g, p)) : p.isMeshStandardMaterial ? (r(g, p), d(g, p), p.isMeshPhysicalMaterial && f(g, p, _)) : p.isMeshMatcapMaterial ? (r(g, p), m(g, p)) : p.isMeshDepthMaterial ? r(g, p) : p.isMeshDistanceMaterial ? (r(g, p), v(g, p)) : p.isMeshNormalMaterial ? r(g, p) : p.isLineBasicMaterial ? (a(g, p), p.isLineDashedMaterial && o(g, p)) : p.isPointsMaterial ? l(g, p, S, M) : p.isSpriteMaterial ? c(g, p) : p.isShadowMaterial ? (g.color.value.copy(p.color), g.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = !1);
  }
  function r(g, p) {
    g.opacity.value = p.opacity, p.color && g.diffuse.value.copy(p.color), p.emissive && g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (g.map.value = p.map, e(p.map, g.mapTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, e(p.alphaMap, g.alphaMapTransform)), p.bumpMap && (g.bumpMap.value = p.bumpMap, e(p.bumpMap, g.bumpMapTransform), g.bumpScale.value = p.bumpScale, p.side === 1 && (g.bumpScale.value *= -1)), p.normalMap && (g.normalMap.value = p.normalMap, e(p.normalMap, g.normalMapTransform), g.normalScale.value.copy(p.normalScale), p.side === 1 && g.normalScale.value.negate()), p.displacementMap && (g.displacementMap.value = p.displacementMap, e(p.displacementMap, g.displacementMapTransform), g.displacementScale.value = p.displacementScale, g.displacementBias.value = p.displacementBias), p.emissiveMap && (g.emissiveMap.value = p.emissiveMap, e(p.emissiveMap, g.emissiveMapTransform)), p.specularMap && (g.specularMap.value = p.specularMap, e(p.specularMap, g.specularMapTransform)), p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest);
    const S = t.get(p), M = S.envMap, _ = S.envMapRotation;
    M && (g.envMap.value = M, fi.copy(_), fi.x *= -1, fi.y *= -1, fi.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (fi.y *= -1, fi.z *= -1), g.envMapRotation.value.setFromMatrix4(Qp.makeRotationFromEuler(fi)), g.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, g.reflectivity.value = p.reflectivity, g.ior.value = p.ior, g.refractionRatio.value = p.refractionRatio), p.lightMap && (g.lightMap.value = p.lightMap, g.lightMapIntensity.value = p.lightMapIntensity, e(p.lightMap, g.lightMapTransform)), p.aoMap && (g.aoMap.value = p.aoMap, g.aoMapIntensity.value = p.aoMapIntensity, e(p.aoMap, g.aoMapTransform));
  }
  function a(g, p) {
    g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, p.map && (g.map.value = p.map, e(p.map, g.mapTransform));
  }
  function o(g, p) {
    g.dashSize.value = p.dashSize, g.totalSize.value = p.dashSize + p.gapSize, g.scale.value = p.scale;
  }
  function l(g, p, S, M) {
    g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.size.value = p.size * S, g.scale.value = M * 0.5, p.map && (g.map.value = p.map, e(p.map, g.uvTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, e(p.alphaMap, g.alphaMapTransform)), p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest);
  }
  function c(g, p) {
    g.diffuse.value.copy(p.color), g.opacity.value = p.opacity, g.rotation.value = p.rotation, p.map && (g.map.value = p.map, e(p.map, g.mapTransform)), p.alphaMap && (g.alphaMap.value = p.alphaMap, e(p.alphaMap, g.alphaMapTransform)), p.alphaTest > 0 && (g.alphaTest.value = p.alphaTest);
  }
  function h(g, p) {
    g.specular.value.copy(p.specular), g.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function u(g, p) {
    p.gradientMap && (g.gradientMap.value = p.gradientMap);
  }
  function d(g, p) {
    g.metalness.value = p.metalness, p.metalnessMap && (g.metalnessMap.value = p.metalnessMap, e(p.metalnessMap, g.metalnessMapTransform)), g.roughness.value = p.roughness, p.roughnessMap && (g.roughnessMap.value = p.roughnessMap, e(p.roughnessMap, g.roughnessMapTransform)), p.envMap && (g.envMapIntensity.value = p.envMapIntensity);
  }
  function f(g, p, S) {
    g.ior.value = p.ior, p.sheen > 0 && (g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), g.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (g.sheenColorMap.value = p.sheenColorMap, e(p.sheenColorMap, g.sheenColorMapTransform)), p.sheenRoughnessMap && (g.sheenRoughnessMap.value = p.sheenRoughnessMap, e(p.sheenRoughnessMap, g.sheenRoughnessMapTransform))), p.clearcoat > 0 && (g.clearcoat.value = p.clearcoat, g.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (g.clearcoatMap.value = p.clearcoatMap, e(p.clearcoatMap, g.clearcoatMapTransform)), p.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, e(p.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (g.clearcoatNormalMap.value = p.clearcoatNormalMap, e(p.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === 1 && g.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (g.dispersion.value = p.dispersion), p.iridescence > 0 && (g.iridescence.value = p.iridescence, g.iridescenceIOR.value = p.iridescenceIOR, g.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1], p.iridescenceMap && (g.iridescenceMap.value = p.iridescenceMap, e(p.iridescenceMap, g.iridescenceMapTransform)), p.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = p.iridescenceThicknessMap, e(p.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), p.transmission > 0 && (g.transmission.value = p.transmission, g.transmissionSamplerMap.value = S.texture, g.transmissionSamplerSize.value.set(S.width, S.height), p.transmissionMap && (g.transmissionMap.value = p.transmissionMap, e(p.transmissionMap, g.transmissionMapTransform)), g.thickness.value = p.thickness, p.thicknessMap && (g.thicknessMap.value = p.thicknessMap, e(p.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = p.attenuationDistance, g.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (g.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (g.anisotropyMap.value = p.anisotropyMap, e(p.anisotropyMap, g.anisotropyMapTransform))), g.specularIntensity.value = p.specularIntensity, g.specularColor.value.copy(p.specularColor), p.specularColorMap && (g.specularColorMap.value = p.specularColorMap, e(p.specularColorMap, g.specularColorMapTransform)), p.specularIntensityMap && (g.specularIntensityMap.value = p.specularIntensityMap, e(p.specularIntensityMap, g.specularIntensityMapTransform));
  }
  function m(g, p) {
    p.matcap && (g.matcap.value = p.matcap);
  }
  function v(g, p) {
    const S = t.get(p).light;
    g.referencePosition.value.setFromMatrixPosition(S.matrixWorld), g.nearDistance.value = S.shadow.camera.near, g.farDistance.value = S.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function em(i, t, e, n) {
  let s = {}, r = {}, a = [];
  const o = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(S, M) {
    const _ = M.program;
    n.uniformBlockBinding(S, _);
  }
  function c(S, M) {
    let _ = s[S.id];
    _ === void 0 && (m(S), _ = h(S), s[S.id] = _, S.addEventListener("dispose", g));
    const F = M.program;
    n.updateUBOMapping(S, F);
    const C = t.render.frame;
    r[S.id] !== C && (d(S), r[S.id] = C);
  }
  function h(S) {
    const M = u();
    S.__bindingPointIndex = M;
    const _ = i.createBuffer(), F = S.__size, C = S.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, _), i.bufferData(i.UNIFORM_BUFFER, F, C), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, M, _), _;
  }
  function u() {
    for (let S = 0; S < o; S++)
      if (a.indexOf(S) === -1)
        return a.push(S), S;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(S) {
    const M = s[S.id], _ = S.uniforms, F = S.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, M);
    for (let C = 0, R = _.length; C < R; C++) {
      const P = Array.isArray(_[C]) ? _[C] : [_[C]];
      for (let T = 0, w = P.length; T < w; T++) {
        const D = P[T];
        if (f(D, C, T, F) === !0) {
          const G = D.__offset, k = Array.isArray(D.value) ? D.value : [D.value];
          let Y = 0;
          for (let et = 0; et < k.length; et++) {
            const $ = k[et], st = v($);
            typeof $ == "number" || typeof $ == "boolean" ? (D.__data[0] = $, i.bufferSubData(i.UNIFORM_BUFFER, G + Y, D.__data)) : $.isMatrix3 ? (D.__data[0] = $.elements[0], D.__data[1] = $.elements[1], D.__data[2] = $.elements[2], D.__data[3] = 0, D.__data[4] = $.elements[3], D.__data[5] = $.elements[4], D.__data[6] = $.elements[5], D.__data[7] = 0, D.__data[8] = $.elements[6], D.__data[9] = $.elements[7], D.__data[10] = $.elements[8], D.__data[11] = 0) : ($.toArray(D.__data, Y), Y += st.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, G, D.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function f(S, M, _, F) {
    const C = S.value, R = M + "_" + _;
    if (F[R] === void 0)
      return typeof C == "number" || typeof C == "boolean" ? F[R] = C : F[R] = C.clone(), !0;
    {
      const P = F[R];
      if (typeof C == "number" || typeof C == "boolean") {
        if (P !== C)
          return F[R] = C, !0;
      } else if (P.equals(C) === !1)
        return P.copy(C), !0;
    }
    return !1;
  }
  function m(S) {
    const M = S.uniforms;
    let _ = 0;
    const F = 16;
    for (let R = 0, P = M.length; R < P; R++) {
      const T = Array.isArray(M[R]) ? M[R] : [M[R]];
      for (let w = 0, D = T.length; w < D; w++) {
        const G = T[w], k = Array.isArray(G.value) ? G.value : [G.value];
        for (let Y = 0, et = k.length; Y < et; Y++) {
          const $ = k[Y], st = v($), q = _ % F, ct = q % st.boundary, wt = q + ct;
          _ += ct, wt !== 0 && F - wt < st.storage && (_ += F - wt), G.__data = new Float32Array(st.storage / Float32Array.BYTES_PER_ELEMENT), G.__offset = _, _ += st.storage;
        }
      }
    }
    const C = _ % F;
    return C > 0 && (_ += F - C), S.__size = _, S.__cache = {}, this;
  }
  function v(S) {
    const M = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof S == "number" || typeof S == "boolean" ? (M.boundary = 4, M.storage = 4) : S.isVector2 ? (M.boundary = 8, M.storage = 8) : S.isVector3 || S.isColor ? (M.boundary = 16, M.storage = 12) : S.isVector4 ? (M.boundary = 16, M.storage = 16) : S.isMatrix3 ? (M.boundary = 48, M.storage = 48) : S.isMatrix4 ? (M.boundary = 64, M.storage = 64) : S.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", S), M;
  }
  function g(S) {
    const M = S.target;
    M.removeEventListener("dispose", g);
    const _ = a.indexOf(M.__bindingPointIndex);
    a.splice(_, 1), i.deleteBuffer(s[M.id]), delete s[M.id], delete r[M.id];
  }
  function p() {
    for (const S in s)
      i.deleteBuffer(s[S]);
    a = [], s = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: p
  };
}
class nm {
  constructor(t = {}) {
    const {
      canvas: e = Wc(),
      context: n = null,
      depth: s = !0,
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
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else
      f = a;
    const m = new Uint32Array(4), v = new Int32Array(4);
    let g = null, p = null;
    const S = [], M = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Ge, this.toneMapping = 0, this.toneMappingExposure = 1;
    const _ = this;
    let F = !1, C = 0, R = 0, P = null, T = -1, w = null;
    const D = new se(), G = new se();
    let k = null;
    const Y = new gt(0);
    let et = 0, $ = e.width, st = e.height, q = 1, ct = null, wt = null;
    const Mt = new se(0, 0, $, st), Wt = new se(0, 0, $, st);
    let he = !1;
    const K = new to();
    let ot = !1, Tt = !1;
    const ht = new ce(), Dt = new ce(), zt = new b(), Xt = new se(), fe = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Jt = !1;
    function _e() {
      return P === null ? q : 1;
    }
    let B = n;
    function $e(E, U) {
      return e.getContext(E, U);
    }
    try {
      const E = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", j, !1), e.addEventListener("webglcontextrestored", vt, !1), e.addEventListener("webglcontextcreationerror", pt, !1), B === null) {
        const U = "webgl2";
        if (B = $e(U, E), B === null)
          throw $e(U) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (E) {
      throw console.error("THREE.WebGLRenderer: " + E.message), E;
    }
    let Yt, Zt, Ft, pe, Lt, A, y, z, Q, nt, J, Pt, ft, _t, $t, rt, yt, Ut, Nt, St, kt, Gt, jt, I;
    function ut() {
      Yt = new of(B), Yt.init(), Gt = new qp(B, Yt), Zt = new tf(B, Yt, t, Gt), Ft = new Hp(B, Yt), Zt.reverseDepthBuffer && d && Ft.buffers.depth.setReversed(!0), pe = new hf(B), Lt = new Cp(), A = new Xp(B, Yt, Ft, Lt, Zt, Gt, pe), y = new nf(_), z = new af(_), Q = new gh(B), jt = new jd(B, Q), nt = new lf(B, Q, pe, jt), J = new df(B, nt, Q, pe), Nt = new uf(B, Zt, A), rt = new ef(Lt), Pt = new Ap(_, y, z, Yt, Zt, jt, rt), ft = new tm(_, Lt), _t = new Pp(), $t = new Np(Yt), Ut = new Jd(_, y, z, Ft, J, f, l), yt = new Gp(_, J, Zt), I = new em(B, pe, Zt, Ft), St = new Qd(B, Yt, pe), kt = new cf(B, Yt, pe), pe.programs = Pt.programs, _.capabilities = Zt, _.extensions = Yt, _.properties = Lt, _.renderLists = _t, _.shadowMap = yt, _.state = Ft, _.info = pe;
    }
    ut();
    const X = new jp(_, B);
    this.xr = X, this.getContext = function() {
      return B;
    }, this.getContextAttributes = function() {
      return B.getContextAttributes();
    }, this.forceContextLoss = function() {
      const E = Yt.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      const E = Yt.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return q;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (q = E, this.setSize($, st, !1));
    }, this.getSize = function(E) {
      return E.set($, st);
    }, this.setSize = function(E, U, V = !0) {
      if (X.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      $ = E, st = U, e.width = Math.floor(E * q), e.height = Math.floor(U * q), V === !0 && (e.style.width = E + "px", e.style.height = U + "px"), this.setViewport(0, 0, E, U);
    }, this.getDrawingBufferSize = function(E) {
      return E.set($ * q, st * q).floor();
    }, this.setDrawingBufferSize = function(E, U, V) {
      $ = E, st = U, q = V, e.width = Math.floor(E * V), e.height = Math.floor(U * V), this.setViewport(0, 0, E, U);
    }, this.getCurrentViewport = function(E) {
      return E.copy(D);
    }, this.getViewport = function(E) {
      return E.copy(Mt);
    }, this.setViewport = function(E, U, V, H) {
      E.isVector4 ? Mt.set(E.x, E.y, E.z, E.w) : Mt.set(E, U, V, H), Ft.viewport(D.copy(Mt).multiplyScalar(q).round());
    }, this.getScissor = function(E) {
      return E.copy(Wt);
    }, this.setScissor = function(E, U, V, H) {
      E.isVector4 ? Wt.set(E.x, E.y, E.z, E.w) : Wt.set(E, U, V, H), Ft.scissor(G.copy(Wt).multiplyScalar(q).round());
    }, this.getScissorTest = function() {
      return he;
    }, this.setScissorTest = function(E) {
      Ft.setScissorTest(he = E);
    }, this.setOpaqueSort = function(E) {
      ct = E;
    }, this.setTransparentSort = function(E) {
      wt = E;
    }, this.getClearColor = function(E) {
      return E.copy(Ut.getClearColor());
    }, this.setClearColor = function() {
      Ut.setClearColor.apply(Ut, arguments);
    }, this.getClearAlpha = function() {
      return Ut.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ut.setClearAlpha.apply(Ut, arguments);
    }, this.clear = function(E = !0, U = !0, V = !0) {
      let H = 0;
      if (E) {
        let N = !1;
        if (P !== null) {
          const lt = P.texture.format;
          N = lt === 1033 || lt === 1031 || lt === 1029;
        }
        if (N) {
          const lt = P.texture.type, mt = lt === 1009 || lt === 1014 || lt === 1012 || lt === 1020 || lt === 1017 || lt === 1018, bt = Ut.getClearColor(), At = Ut.getClearAlpha(), Bt = bt.r, Ot = bt.g, Ct = bt.b;
          mt ? (m[0] = Bt, m[1] = Ot, m[2] = Ct, m[3] = At, B.clearBufferuiv(B.COLOR, 0, m)) : (v[0] = Bt, v[1] = Ot, v[2] = Ct, v[3] = At, B.clearBufferiv(B.COLOR, 0, v));
        } else
          H |= B.COLOR_BUFFER_BIT;
      }
      U && (H |= B.DEPTH_BUFFER_BIT), V && (H |= B.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), B.clear(H);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", j, !1), e.removeEventListener("webglcontextrestored", vt, !1), e.removeEventListener("webglcontextcreationerror", pt, !1), _t.dispose(), $t.dispose(), Lt.dispose(), y.dispose(), z.dispose(), J.dispose(), jt.dispose(), I.dispose(), Pt.dispose(), X.dispose(), X.removeEventListener("sessionstart", qs), X.removeEventListener("sessionend", Ys), Qe.stop();
    };
    function j(E) {
      E.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), F = !0;
    }
    function vt() {
      console.log("THREE.WebGLRenderer: Context Restored."), F = !1;
      const E = pe.autoReset, U = yt.enabled, V = yt.autoUpdate, H = yt.needsUpdate, N = yt.type;
      ut(), pe.autoReset = E, yt.enabled = U, yt.autoUpdate = V, yt.needsUpdate = H, yt.type = N;
    }
    function pt(E) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function Vt(E) {
      const U = E.target;
      U.removeEventListener("dispose", Vt), ye(U);
    }
    function ye(E) {
      xe(E), Lt.remove(E);
    }
    function xe(E) {
      const U = Lt.get(E).programs;
      U !== void 0 && (U.forEach(function(V) {
        Pt.releaseProgram(V);
      }), E.isShaderMaterial && Pt.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, U, V, H, N, lt) {
      U === null && (U = fe);
      const mt = N.isMesh && N.matrixWorld.determinant() < 0, bt = $s(E, U, V, H, N);
      Ft.setMaterial(H, mt);
      let At = V.index, Bt = 1;
      if (H.wireframe === !0) {
        if (At = nt.getWireframeAttribute(V), At === void 0) return;
        Bt = 2;
      }
      const Ot = V.drawRange, Ct = V.attributes.position;
      let Kt = Ot.start * Bt, ae = (Ot.start + Ot.count) * Bt;
      lt !== null && (Kt = Math.max(Kt, lt.start * Bt), ae = Math.min(ae, (lt.start + lt.count) * Bt)), At !== null ? (Kt = Math.max(Kt, 0), ae = Math.min(ae, At.count)) : Ct != null && (Kt = Math.max(Kt, 0), ae = Math.min(ae, Ct.count));
      const oe = ae - Kt;
      if (oe < 0 || oe === 1 / 0) return;
      jt.setup(N, H, bt, V, At);
      let Oe, te = St;
      if (At !== null && (Oe = Q.get(At), te = kt, te.setIndex(Oe)), N.isMesh)
        H.wireframe === !0 ? (Ft.setLineWidth(H.wireframeLinewidth * _e()), te.setMode(B.LINES)) : te.setMode(B.TRIANGLES);
      else if (N.isLine) {
        let Rt = H.linewidth;
        Rt === void 0 && (Rt = 1), Ft.setLineWidth(Rt * _e()), N.isLineSegments ? te.setMode(B.LINES) : N.isLineLoop ? te.setMode(B.LINE_LOOP) : te.setMode(B.LINE_STRIP);
      } else N.isPoints ? te.setMode(B.POINTS) : N.isSprite && te.setMode(B.TRIANGLES);
      if (N.isBatchedMesh)
        if (N._multiDrawInstances !== null)
          te.renderMultiDrawInstances(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount, N._multiDrawInstances);
        else if (Yt.get("WEBGL_multi_draw"))
          te.renderMultiDraw(N._multiDrawStarts, N._multiDrawCounts, N._multiDrawCount);
        else {
          const Rt = N._multiDrawStarts, cn = N._multiDrawCounts, ne = N._multiDrawCount, en = At ? Q.get(At).bytesPerElement : 1, yn = Lt.get(H).currentProgram.getUniforms();
          for (let ze = 0; ze < ne; ze++)
            yn.setValue(B, "_gl_DrawID", ze), te.render(Rt[ze] / en, cn[ze]);
        }
      else if (N.isInstancedMesh)
        te.renderInstances(Kt, oe, N.count);
      else if (V.isInstancedBufferGeometry) {
        const Rt = V._maxInstanceCount !== void 0 ? V._maxInstanceCount : 1 / 0, cn = Math.min(V.instanceCount, Rt);
        te.renderInstances(Kt, oe, cn);
      } else
        te.render(Kt, oe);
    };
    function re(E, U, V) {
      E.transparent === !0 && E.side === 2 && E.forceSinglePass === !1 ? (E.side = 1, E.needsUpdate = !0, Pn(E, U, V), E.side = 0, E.needsUpdate = !0, Pn(E, U, V), E.side = 2) : Pn(E, U, V);
    }
    this.compile = function(E, U, V = null) {
      V === null && (V = E), p = $t.get(V), p.init(U), M.push(p), V.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N));
      }), E !== V && E.traverseVisible(function(N) {
        N.isLight && N.layers.test(U.layers) && (p.pushLight(N), N.castShadow && p.pushShadow(N));
      }), p.setupLights();
      const H = /* @__PURE__ */ new Set();
      return E.traverse(function(N) {
        if (!(N.isMesh || N.isPoints || N.isLine || N.isSprite))
          return;
        const lt = N.material;
        if (lt)
          if (Array.isArray(lt))
            for (let mt = 0; mt < lt.length; mt++) {
              const bt = lt[mt];
              re(bt, V, N), H.add(bt);
            }
          else
            re(lt, V, N), H.add(lt);
      }), M.pop(), p = null, H;
    }, this.compileAsync = function(E, U, V = null) {
      const H = this.compile(E, U, V);
      return new Promise((N) => {
        function lt() {
          if (H.forEach(function(mt) {
            Lt.get(mt).currentProgram.isReady() && H.delete(mt);
          }), H.size === 0) {
            N(E);
            return;
          }
          setTimeout(lt, 10);
        }
        Yt.get("KHR_parallel_shader_compile") !== null ? lt() : setTimeout(lt, 10);
      });
    };
    let je = null;
    function ln(E) {
      je && je(E);
    }
    function qs() {
      Qe.stop();
    }
    function Ys() {
      Qe.start();
    }
    const Qe = new hc();
    Qe.setAnimationLoop(ln), typeof self < "u" && Qe.setContext(self), this.setAnimationLoop = function(E) {
      je = E, X.setAnimationLoop(E), E === null ? Qe.stop() : Qe.start();
    }, X.addEventListener("sessionstart", qs), X.addEventListener("sessionend", Ys), this.render = function(E, U) {
      if (U !== void 0 && U.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (F === !0) return;
      if (E.matrixWorldAutoUpdate === !0 && E.updateMatrixWorld(), U.parent === null && U.matrixWorldAutoUpdate === !0 && U.updateMatrixWorld(), X.enabled === !0 && X.isPresenting === !0 && (X.cameraAutoUpdate === !0 && X.updateCamera(U), U = X.getCamera()), E.isScene === !0 && E.onBeforeRender(_, E, U, P), p = $t.get(E, M.length), p.init(U), M.push(p), Dt.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse), K.setFromProjectionMatrix(Dt), Tt = this.localClippingEnabled, ot = rt.init(this.clippingPlanes, Tt), g = _t.get(E, S.length), g.init(), S.push(g), X.enabled === !0 && X.isPresenting === !0) {
        const lt = _.xr.getDepthSensingMesh();
        lt !== null && tn(lt, U, -1 / 0, _.sortObjects);
      }
      tn(E, U, 0, _.sortObjects), g.finish(), _.sortObjects === !0 && g.sort(ct, wt), Jt = X.enabled === !1 || X.isPresenting === !1 || X.hasDepthSensing() === !1, Jt && Ut.addToRenderList(g, E), this.info.render.frame++, ot === !0 && rt.beginShadows();
      const V = p.state.shadowsArray;
      yt.render(V, E, U), ot === !0 && rt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const H = g.opaque, N = g.transmissive;
      if (p.setupLights(), U.isArrayCamera) {
        const lt = U.cameras;
        if (N.length > 0)
          for (let mt = 0, bt = lt.length; mt < bt; mt++) {
            const At = lt[mt];
            hs(H, N, E, At);
          }
        Jt && Ut.render(E);
        for (let mt = 0, bt = lt.length; mt < bt; mt++) {
          const At = lt[mt];
          Rn(g, E, At, At.viewport);
        }
      } else
        N.length > 0 && hs(H, N, E, U), Jt && Ut.render(E), Rn(g, E, U);
      P !== null && (A.updateMultisampleRenderTarget(P), A.updateRenderTargetMipmap(P)), E.isScene === !0 && E.onAfterRender(_, E, U), jt.resetDefaultState(), T = -1, w = null, M.pop(), M.length > 0 ? (p = M[M.length - 1], ot === !0 && rt.setGlobalState(_.clippingPlanes, p.state.camera)) : p = null, S.pop(), S.length > 0 ? g = S[S.length - 1] : g = null;
    };
    function tn(E, U, V, H) {
      if (E.visible === !1) return;
      if (E.layers.test(U.layers)) {
        if (E.isGroup)
          V = E.renderOrder;
        else if (E.isLOD)
          E.autoUpdate === !0 && E.update(U);
        else if (E.isLight)
          p.pushLight(E), E.castShadow && p.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || K.intersectsSprite(E)) {
            H && Xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Dt);
            const mt = J.update(E), bt = E.material;
            bt.visible && g.push(E, mt, bt, V, Xt.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || K.intersectsObject(E))) {
          const mt = J.update(E), bt = E.material;
          if (H && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), Xt.copy(E.boundingSphere.center)) : (mt.boundingSphere === null && mt.computeBoundingSphere(), Xt.copy(mt.boundingSphere.center)), Xt.applyMatrix4(E.matrixWorld).applyMatrix4(Dt)), Array.isArray(bt)) {
            const At = mt.groups;
            for (let Bt = 0, Ot = At.length; Bt < Ot; Bt++) {
              const Ct = At[Bt], Kt = bt[Ct.materialIndex];
              Kt && Kt.visible && g.push(E, mt, Kt, V, Xt.z, Ct);
            }
          } else bt.visible && g.push(E, mt, bt, V, Xt.z, null);
        }
      }
      const lt = E.children;
      for (let mt = 0, bt = lt.length; mt < bt; mt++)
        tn(lt[mt], U, V, H);
    }
    function Rn(E, U, V, H) {
      const N = E.opaque, lt = E.transmissive, mt = E.transparent;
      p.setupLightsView(V), ot === !0 && rt.setGlobalState(_.clippingPlanes, V), H && Ft.viewport(D.copy(H)), N.length > 0 && Wn(N, U, V), lt.length > 0 && Wn(lt, U, V), mt.length > 0 && Wn(mt, U, V), Ft.buffers.depth.setTest(!0), Ft.buffers.depth.setMask(!0), Ft.buffers.color.setMask(!0), Ft.setPolygonOffset(!1);
    }
    function hs(E, U, V, H) {
      if ((V.isScene === !0 ? V.overrideMaterial : null) !== null)
        return;
      p.state.transmissionRenderTarget[H.id] === void 0 && (p.state.transmissionRenderTarget[H.id] = new Mn(1, 1, {
        generateMipmaps: !0,
        type: Yt.has("EXT_color_buffer_half_float") || Yt.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: ie.workingColorSpace
      }));
      const lt = p.state.transmissionRenderTarget[H.id], mt = H.viewport || D;
      lt.setSize(mt.z, mt.w);
      const bt = _.getRenderTarget();
      _.setRenderTarget(lt), _.getClearColor(Y), et = _.getClearAlpha(), et < 1 && _.setClearColor(16777215, 0.5), _.clear(), Jt && Ut.render(V);
      const At = _.toneMapping;
      _.toneMapping = 0;
      const Bt = H.viewport;
      if (H.viewport !== void 0 && (H.viewport = void 0), p.setupLightsView(H), ot === !0 && rt.setGlobalState(_.clippingPlanes, H), Wn(E, V, H), A.updateMultisampleRenderTarget(lt), A.updateRenderTargetMipmap(lt), Yt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Ot = !1;
        for (let Ct = 0, Kt = U.length; Ct < Kt; Ct++) {
          const ae = U[Ct], oe = ae.object, Oe = ae.geometry, te = ae.material, Rt = ae.group;
          if (te.side === 2 && oe.layers.test(H.layers)) {
            const cn = te.side;
            te.side = 1, te.needsUpdate = !0, ii(oe, V, H, Oe, te, Rt), te.side = cn, te.needsUpdate = !0, Ot = !0;
          }
        }
        Ot === !0 && (A.updateMultisampleRenderTarget(lt), A.updateRenderTargetMipmap(lt));
      }
      _.setRenderTarget(bt), _.setClearColor(Y, et), Bt !== void 0 && (H.viewport = Bt), _.toneMapping = At;
    }
    function Wn(E, U, V) {
      const H = U.isScene === !0 ? U.overrideMaterial : null;
      for (let N = 0, lt = E.length; N < lt; N++) {
        const mt = E[N], bt = mt.object, At = mt.geometry, Bt = H === null ? mt.material : H, Ot = mt.group;
        bt.layers.test(V.layers) && ii(bt, U, V, At, Bt, Ot);
      }
    }
    function ii(E, U, V, H, N, lt) {
      E.onBeforeRender(_, U, V, H, N, lt), E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix), N.onBeforeRender(_, U, V, H, E, lt), N.transparent === !0 && N.side === 2 && N.forceSinglePass === !1 ? (N.side = 1, N.needsUpdate = !0, _.renderBufferDirect(V, U, H, N, E, lt), N.side = 0, N.needsUpdate = !0, _.renderBufferDirect(V, U, H, N, E, lt), N.side = 2) : _.renderBufferDirect(V, U, H, N, E, lt), E.onAfterRender(_, U, V, H, N, lt);
    }
    function Pn(E, U, V) {
      U.isScene !== !0 && (U = fe);
      const H = Lt.get(E), N = p.state.lights, lt = p.state.shadowsArray, mt = N.state.version, bt = Pt.getParameters(E, N.state, lt, U, V), At = Pt.getProgramCacheKey(bt);
      let Bt = H.programs;
      H.environment = E.isMeshStandardMaterial ? U.environment : null, H.fog = U.fog, H.envMap = (E.isMeshStandardMaterial ? z : y).get(E.envMap || H.environment), H.envMapRotation = H.environment !== null && E.envMap === null ? U.environmentRotation : E.envMapRotation, Bt === void 0 && (E.addEventListener("dispose", Vt), Bt = /* @__PURE__ */ new Map(), H.programs = Bt);
      let Ot = Bt.get(At);
      if (Ot !== void 0) {
        if (H.currentProgram === Ot && H.lightsStateVersion === mt)
          return yi(E, bt), Ot;
      } else
        bt.uniforms = Pt.getUniforms(E), E.onBeforeCompile(bt, _), Ot = Pt.acquireProgram(bt, At), Bt.set(At, Ot), H.uniforms = bt.uniforms;
      const Ct = H.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === !0) && (Ct.clippingPlanes = rt.uniform), yi(E, bt), H.needsLights = si(E), H.lightsStateVersion = mt, H.needsLights && (Ct.ambientLightColor.value = N.state.ambient, Ct.lightProbe.value = N.state.probe, Ct.directionalLights.value = N.state.directional, Ct.directionalLightShadows.value = N.state.directionalShadow, Ct.spotLights.value = N.state.spot, Ct.spotLightShadows.value = N.state.spotShadow, Ct.rectAreaLights.value = N.state.rectArea, Ct.ltc_1.value = N.state.rectAreaLTC1, Ct.ltc_2.value = N.state.rectAreaLTC2, Ct.pointLights.value = N.state.point, Ct.pointLightShadows.value = N.state.pointShadow, Ct.hemisphereLights.value = N.state.hemi, Ct.directionalShadowMap.value = N.state.directionalShadowMap, Ct.directionalShadowMatrix.value = N.state.directionalShadowMatrix, Ct.spotShadowMap.value = N.state.spotShadowMap, Ct.spotLightMatrix.value = N.state.spotLightMatrix, Ct.spotLightMap.value = N.state.spotLightMap, Ct.pointShadowMap.value = N.state.pointShadowMap, Ct.pointShadowMatrix.value = N.state.pointShadowMatrix), H.currentProgram = Ot, H.uniformsList = null, Ot;
    }
    function us(E) {
      if (E.uniformsList === null) {
        const U = E.currentProgram.getUniforms();
        E.uniformsList = Vr.seqWithValue(U.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function yi(E, U) {
      const V = Lt.get(E);
      V.outputColorSpace = U.outputColorSpace, V.batching = U.batching, V.batchingColor = U.batchingColor, V.instancing = U.instancing, V.instancingColor = U.instancingColor, V.instancingMorph = U.instancingMorph, V.skinning = U.skinning, V.morphTargets = U.morphTargets, V.morphNormals = U.morphNormals, V.morphColors = U.morphColors, V.morphTargetsCount = U.morphTargetsCount, V.numClippingPlanes = U.numClippingPlanes, V.numIntersection = U.numClipIntersection, V.vertexAlphas = U.vertexAlphas, V.vertexTangents = U.vertexTangents, V.toneMapping = U.toneMapping;
    }
    function $s(E, U, V, H, N) {
      U.isScene !== !0 && (U = fe), A.resetTextureUnits();
      const lt = U.fog, mt = H.isMeshStandardMaterial ? U.environment : null, bt = P === null ? _.outputColorSpace : P.isXRRenderTarget === !0 ? P.texture.colorSpace : os, At = (H.isMeshStandardMaterial ? z : y).get(H.envMap || mt), Bt = H.vertexColors === !0 && !!V.attributes.color && V.attributes.color.itemSize === 4, Ot = !!V.attributes.tangent && (!!H.normalMap || H.anisotropy > 0), Ct = !!V.morphAttributes.position, Kt = !!V.morphAttributes.normal, ae = !!V.morphAttributes.color;
      let oe = 0;
      H.toneMapped && (P === null || P.isXRRenderTarget === !0) && (oe = _.toneMapping);
      const Oe = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color, te = Oe !== void 0 ? Oe.length : 0, Rt = Lt.get(H), cn = p.state.lights;
      if (ot === !0 && (Tt === !0 || E !== w)) {
        const We = E === w && H.id === T;
        rt.setState(H, E, We);
      }
      let ne = !1;
      H.version === Rt.__version ? (Rt.needsLights && Rt.lightsStateVersion !== cn.state.version || Rt.outputColorSpace !== bt || N.isBatchedMesh && Rt.batching === !1 || !N.isBatchedMesh && Rt.batching === !0 || N.isBatchedMesh && Rt.batchingColor === !0 && N.colorTexture === null || N.isBatchedMesh && Rt.batchingColor === !1 && N.colorTexture !== null || N.isInstancedMesh && Rt.instancing === !1 || !N.isInstancedMesh && Rt.instancing === !0 || N.isSkinnedMesh && Rt.skinning === !1 || !N.isSkinnedMesh && Rt.skinning === !0 || N.isInstancedMesh && Rt.instancingColor === !0 && N.instanceColor === null || N.isInstancedMesh && Rt.instancingColor === !1 && N.instanceColor !== null || N.isInstancedMesh && Rt.instancingMorph === !0 && N.morphTexture === null || N.isInstancedMesh && Rt.instancingMorph === !1 && N.morphTexture !== null || Rt.envMap !== At || H.fog === !0 && Rt.fog !== lt || Rt.numClippingPlanes !== void 0 && (Rt.numClippingPlanes !== rt.numPlanes || Rt.numIntersection !== rt.numIntersection) || Rt.vertexAlphas !== Bt || Rt.vertexTangents !== Ot || Rt.morphTargets !== Ct || Rt.morphNormals !== Kt || Rt.morphColors !== ae || Rt.toneMapping !== oe || Rt.morphTargetsCount !== te) && (ne = !0) : (ne = !0, Rt.__version = H.version);
      let en = Rt.currentProgram;
      ne === !0 && (en = Pn(H, U, N));
      let yn = !1, ze = !1, Xn = !1;
      const ue = en.getUniforms(), Ue = Rt.uniforms;
      if (Ft.useProgram(en.program) && (yn = !0, ze = !0, Xn = !0), H.id !== T && (T = H.id, ze = !0), yn || w !== E) {
        Ft.buffers.depth.getReversed() ? (ht.copy(E.projectionMatrix), qc(ht), Yc(ht), ue.setValue(B, "projectionMatrix", ht)) : ue.setValue(B, "projectionMatrix", E.projectionMatrix), ue.setValue(B, "viewMatrix", E.matrixWorldInverse);
        const pn = ue.map.cameraPosition;
        pn !== void 0 && pn.setValue(B, zt.setFromMatrixPosition(E.matrixWorld)), Zt.logarithmicDepthBuffer && ue.setValue(
          B,
          "logDepthBufFC",
          2 / (Math.log(E.far + 1) / Math.LN2)
        ), (H.isMeshPhongMaterial || H.isMeshToonMaterial || H.isMeshLambertMaterial || H.isMeshBasicMaterial || H.isMeshStandardMaterial || H.isShaderMaterial) && ue.setValue(B, "isOrthographic", E.isOrthographicCamera === !0), w !== E && (w = E, ze = !0, Xn = !0);
      }
      if (N.isSkinnedMesh) {
        ue.setOptional(B, N, "bindMatrix"), ue.setOptional(B, N, "bindMatrixInverse");
        const We = N.skeleton;
        We && (We.boneTexture === null && We.computeBoneTexture(), ue.setValue(B, "boneTexture", We.boneTexture, A));
      }
      N.isBatchedMesh && (ue.setOptional(B, N, "batchingTexture"), ue.setValue(B, "batchingTexture", N._matricesTexture, A), ue.setOptional(B, N, "batchingIdTexture"), ue.setValue(B, "batchingIdTexture", N._indirectTexture, A), ue.setOptional(B, N, "batchingColorTexture"), N._colorsTexture !== null && ue.setValue(B, "batchingColorTexture", N._colorsTexture, A));
      const Dn = V.morphAttributes;
      if ((Dn.position !== void 0 || Dn.normal !== void 0 || Dn.color !== void 0) && Nt.update(N, V, en), (ze || Rt.receiveShadow !== N.receiveShadow) && (Rt.receiveShadow = N.receiveShadow, ue.setValue(B, "receiveShadow", N.receiveShadow)), H.isMeshGouraudMaterial && H.envMap !== null && (Ue.envMap.value = At, Ue.flipEnvMap.value = At.isCubeTexture && At.isRenderTargetTexture === !1 ? -1 : 1), H.isMeshStandardMaterial && H.envMap === null && U.environment !== null && (Ue.envMapIntensity.value = U.environmentIntensity), ze && (ue.setValue(B, "toneMappingExposure", _.toneMappingExposure), Rt.needsLights && Si(Ue, Xn), lt && H.fog === !0 && ft.refreshFogUniforms(Ue, lt), ft.refreshMaterialUniforms(Ue, H, q, st, p.state.transmissionRenderTarget[E.id]), Vr.upload(B, us(Rt), Ue, A)), H.isShaderMaterial && H.uniformsNeedUpdate === !0 && (Vr.upload(B, us(Rt), Ue, A), H.uniformsNeedUpdate = !1), H.isSpriteMaterial && ue.setValue(B, "center", N.center), ue.setValue(B, "modelViewMatrix", N.modelViewMatrix), ue.setValue(B, "normalMatrix", N.normalMatrix), ue.setValue(B, "modelMatrix", N.matrixWorld), H.isShaderMaterial || H.isRawShaderMaterial) {
        const We = H.uniformsGroups;
        for (let pn = 0, mn = We.length; pn < mn; pn++) {
          const wi = We[pn];
          I.update(wi, en), I.bind(wi, en);
        }
      }
      return en;
    }
    function Si(E, U) {
      E.ambientLightColor.needsUpdate = U, E.lightProbe.needsUpdate = U, E.directionalLights.needsUpdate = U, E.directionalLightShadows.needsUpdate = U, E.pointLights.needsUpdate = U, E.pointLightShadows.needsUpdate = U, E.spotLights.needsUpdate = U, E.spotLightShadows.needsUpdate = U, E.rectAreaLights.needsUpdate = U, E.hemisphereLights.needsUpdate = U;
    }
    function si(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return C;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return P;
    }, this.setRenderTargetTextures = function(E, U, V) {
      Lt.get(E.texture).__webglTexture = U, Lt.get(E.depthTexture).__webglTexture = V;
      const H = Lt.get(E);
      H.__hasExternalTextures = !0, H.__autoAllocateDepthBuffer = V === void 0, H.__autoAllocateDepthBuffer || Yt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), H.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(E, U) {
      const V = Lt.get(E);
      V.__webglFramebuffer = U, V.__useDefaultFramebuffer = U === void 0;
    }, this.setRenderTarget = function(E, U = 0, V = 0) {
      P = E, C = U, R = V;
      let H = !0, N = null, lt = !1, mt = !1;
      if (E) {
        const At = Lt.get(E);
        if (At.__useDefaultFramebuffer !== void 0)
          Ft.bindFramebuffer(B.FRAMEBUFFER, null), H = !1;
        else if (At.__webglFramebuffer === void 0)
          A.setupRenderTarget(E);
        else if (At.__hasExternalTextures)
          A.rebindTextures(E, Lt.get(E.texture).__webglTexture, Lt.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          const Ct = E.depthTexture;
          if (At.__boundDepthTexture !== Ct) {
            if (Ct !== null && Lt.has(Ct) && (E.width !== Ct.image.width || E.height !== Ct.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(E);
          }
        }
        const Bt = E.texture;
        (Bt.isData3DTexture || Bt.isDataArrayTexture || Bt.isCompressedArrayTexture) && (mt = !0);
        const Ot = Lt.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(Ot[U]) ? N = Ot[U][V] : N = Ot[U], lt = !0) : E.samples > 0 && A.useMultisampledRTT(E) === !1 ? N = Lt.get(E).__webglMultisampledFramebuffer : Array.isArray(Ot) ? N = Ot[V] : N = Ot, D.copy(E.viewport), G.copy(E.scissor), k = E.scissorTest;
      } else
        D.copy(Mt).multiplyScalar(q).floor(), G.copy(Wt).multiplyScalar(q).floor(), k = he;
      if (Ft.bindFramebuffer(B.FRAMEBUFFER, N) && H && Ft.drawBuffers(E, N), Ft.viewport(D), Ft.scissor(G), Ft.setScissorTest(k), lt) {
        const At = Lt.get(E.texture);
        B.framebufferTexture2D(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, B.TEXTURE_CUBE_MAP_POSITIVE_X + U, At.__webglTexture, V);
      } else if (mt) {
        const At = Lt.get(E.texture), Bt = U || 0;
        B.framebufferTextureLayer(B.FRAMEBUFFER, B.COLOR_ATTACHMENT0, At.__webglTexture, V || 0, Bt);
      }
      T = -1;
    }, this.readRenderTargetPixels = function(E, U, V, H, N, lt, mt) {
      if (!(E && E.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let bt = Lt.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && mt !== void 0 && (bt = bt[mt]), bt) {
        Ft.bindFramebuffer(B.FRAMEBUFFER, bt);
        try {
          const At = E.texture, Bt = At.format, Ot = At.type;
          if (!Zt.textureFormatReadable(Bt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Zt.textureTypeReadable(Ot)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          U >= 0 && U <= E.width - H && V >= 0 && V <= E.height - N && B.readPixels(U, V, H, N, Gt.convert(Bt), Gt.convert(Ot), lt);
        } finally {
          const At = P !== null ? Lt.get(P).__webglFramebuffer : null;
          Ft.bindFramebuffer(B.FRAMEBUFFER, At);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, U, V, H, N, lt, mt) {
      if (!(E && E.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let bt = Lt.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && mt !== void 0 && (bt = bt[mt]), bt) {
        const At = E.texture, Bt = At.format, Ot = At.type;
        if (!Zt.textureFormatReadable(Bt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Zt.textureTypeReadable(Ot))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (U >= 0 && U <= E.width - H && V >= 0 && V <= E.height - N) {
          Ft.bindFramebuffer(B.FRAMEBUFFER, bt);
          const Ct = B.createBuffer();
          B.bindBuffer(B.PIXEL_PACK_BUFFER, Ct), B.bufferData(B.PIXEL_PACK_BUFFER, lt.byteLength, B.STREAM_READ), B.readPixels(U, V, H, N, Gt.convert(Bt), Gt.convert(Ot), 0);
          const Kt = P !== null ? Lt.get(P).__webglFramebuffer : null;
          Ft.bindFramebuffer(B.FRAMEBUFFER, Kt);
          const ae = B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return B.flush(), await Xc(B, ae, 4), B.bindBuffer(B.PIXEL_PACK_BUFFER, Ct), B.getBufferSubData(B.PIXEL_PACK_BUFFER, 0, lt), B.deleteBuffer(Ct), B.deleteSync(ae), lt;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(E, U = null, V = 0) {
      E.isTexture !== !0 && (Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."), U = arguments[0] || null, E = arguments[1]);
      const H = Math.pow(2, -V), N = Math.floor(E.image.width * H), lt = Math.floor(E.image.height * H), mt = U !== null ? U.x : 0, bt = U !== null ? U.y : 0;
      A.setTexture2D(E, 0), B.copyTexSubImage2D(B.TEXTURE_2D, V, 0, 0, mt, bt, N, lt), Ft.unbindTexture();
    }, this.copyTextureToTexture = function(E, U, V = null, H = null, N = 0) {
      E.isTexture !== !0 && (Ps("WebGLRenderer: copyTextureToTexture function signature has changed."), H = arguments[0] || null, E = arguments[1], U = arguments[2], N = arguments[3] || 0, V = null);
      let lt, mt, bt, At, Bt, Ot, Ct, Kt, ae;
      const oe = E.isCompressedTexture ? E.mipmaps[N] : E.image;
      V !== null ? (lt = V.max.x - V.min.x, mt = V.max.y - V.min.y, bt = V.isBox3 ? V.max.z - V.min.z : 1, At = V.min.x, Bt = V.min.y, Ot = V.isBox3 ? V.min.z : 0) : (lt = oe.width, mt = oe.height, bt = oe.depth || 1, At = 0, Bt = 0, Ot = 0), H !== null ? (Ct = H.x, Kt = H.y, ae = H.z) : (Ct = 0, Kt = 0, ae = 0);
      const Oe = Gt.convert(U.format), te = Gt.convert(U.type);
      let Rt;
      U.isData3DTexture ? (A.setTexture3D(U, 0), Rt = B.TEXTURE_3D) : U.isDataArrayTexture || U.isCompressedArrayTexture ? (A.setTexture2DArray(U, 0), Rt = B.TEXTURE_2D_ARRAY) : (A.setTexture2D(U, 0), Rt = B.TEXTURE_2D), B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL, U.flipY), B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha), B.pixelStorei(B.UNPACK_ALIGNMENT, U.unpackAlignment);
      const cn = B.getParameter(B.UNPACK_ROW_LENGTH), ne = B.getParameter(B.UNPACK_IMAGE_HEIGHT), en = B.getParameter(B.UNPACK_SKIP_PIXELS), yn = B.getParameter(B.UNPACK_SKIP_ROWS), ze = B.getParameter(B.UNPACK_SKIP_IMAGES);
      B.pixelStorei(B.UNPACK_ROW_LENGTH, oe.width), B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, oe.height), B.pixelStorei(B.UNPACK_SKIP_PIXELS, At), B.pixelStorei(B.UNPACK_SKIP_ROWS, Bt), B.pixelStorei(B.UNPACK_SKIP_IMAGES, Ot);
      const Xn = E.isDataArrayTexture || E.isData3DTexture, ue = U.isDataArrayTexture || U.isData3DTexture;
      if (E.isRenderTargetTexture || E.isDepthTexture) {
        const Ue = Lt.get(E), Dn = Lt.get(U), We = Lt.get(Ue.__renderTarget), pn = Lt.get(Dn.__renderTarget);
        Ft.bindFramebuffer(B.READ_FRAMEBUFFER, We.__webglFramebuffer), Ft.bindFramebuffer(B.DRAW_FRAMEBUFFER, pn.__webglFramebuffer);
        for (let mn = 0; mn < bt; mn++)
          Xn && B.framebufferTextureLayer(B.READ_FRAMEBUFFER, B.COLOR_ATTACHMENT0, Lt.get(E).__webglTexture, N, Ot + mn), E.isDepthTexture ? (ue && B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER, B.COLOR_ATTACHMENT0, Lt.get(U).__webglTexture, N, ae + mn), B.blitFramebuffer(At, Bt, lt, mt, Ct, Kt, lt, mt, B.DEPTH_BUFFER_BIT, B.NEAREST)) : ue ? B.copyTexSubImage3D(Rt, N, Ct, Kt, ae + mn, At, Bt, lt, mt) : B.copyTexSubImage2D(Rt, N, Ct, Kt, ae + mn, At, Bt, lt, mt);
        Ft.bindFramebuffer(B.READ_FRAMEBUFFER, null), Ft.bindFramebuffer(B.DRAW_FRAMEBUFFER, null);
      } else
        ue ? E.isDataTexture || E.isData3DTexture ? B.texSubImage3D(Rt, N, Ct, Kt, ae, lt, mt, bt, Oe, te, oe.data) : U.isCompressedArrayTexture ? B.compressedTexSubImage3D(Rt, N, Ct, Kt, ae, lt, mt, bt, Oe, oe.data) : B.texSubImage3D(Rt, N, Ct, Kt, ae, lt, mt, bt, Oe, te, oe) : E.isDataTexture ? B.texSubImage2D(B.TEXTURE_2D, N, Ct, Kt, lt, mt, Oe, te, oe.data) : E.isCompressedTexture ? B.compressedTexSubImage2D(B.TEXTURE_2D, N, Ct, Kt, oe.width, oe.height, Oe, oe.data) : B.texSubImage2D(B.TEXTURE_2D, N, Ct, Kt, lt, mt, Oe, te, oe);
      B.pixelStorei(B.UNPACK_ROW_LENGTH, cn), B.pixelStorei(B.UNPACK_IMAGE_HEIGHT, ne), B.pixelStorei(B.UNPACK_SKIP_PIXELS, en), B.pixelStorei(B.UNPACK_SKIP_ROWS, yn), B.pixelStorei(B.UNPACK_SKIP_IMAGES, ze), N === 0 && U.generateMipmaps && B.generateMipmap(Rt), Ft.unbindTexture();
    }, this.copyTextureToTexture3D = function(E, U, V = null, H = null, N = 0) {
      return E.isTexture !== !0 && (Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."), V = arguments[0] || null, H = arguments[1] || null, E = arguments[2], U = arguments[3], N = arguments[4] || 0), Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(E, U, V, H, N);
    }, this.initRenderTarget = function(E) {
      Lt.get(E).__webglFramebuffer === void 0 && A.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? A.setTextureCube(E, 0) : E.isData3DTexture ? A.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? A.setTexture2DArray(E, 0) : A.setTexture2D(E, 0), Ft.unbindTexture();
    }, this.resetState = function() {
      C = 0, R = 0, P = null, Ft.reset(), jt.reset();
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
    e.drawingBufferColorspace = ie._getDrawingBufferColorSpace(t), e.unpackColorSpace = ie._getUnpackColorSpace();
  }
}
class io {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new gt(t), this.density = e;
  }
  clone() {
    return new io(this.color, this.density);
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
class im extends Pe {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new An(), this.environmentIntensity = 1, this.environmentRotation = new An(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class sm {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = Gn();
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
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Gn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Gn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const Ke = /* @__PURE__ */ new b();
class Xr {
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
    return this.normalized && (n = Tn(n, this.array)), n;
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
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Tn(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ve(e, this.array), n = ve(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), s = ve(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = ve(e, this.array), n = ve(n, this.array), s = ve(s, this.array), r = ve(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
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
      return new Ce(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Xr(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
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
class zn extends ni {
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
let Zi;
const ys = /* @__PURE__ */ new b(), Ki = /* @__PURE__ */ new b(), Ji = /* @__PURE__ */ new b(), ji = /* @__PURE__ */ new at(), Ss = /* @__PURE__ */ new at(), gc = /* @__PURE__ */ new ce(), Dr = /* @__PURE__ */ new b(), ws = /* @__PURE__ */ new b(), Lr = /* @__PURE__ */ new b(), Tl = /* @__PURE__ */ new at(), Na = /* @__PURE__ */ new at(), bl = /* @__PURE__ */ new at();
class ti extends Pe {
  constructor(t = new zn()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Zi === void 0) {
      Zi = new Me();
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
      ]), n = new sm(e, 5);
      Zi.setIndex([0, 1, 2, 0, 2, 3]), Zi.setAttribute("position", new Xr(n, 3, 0, !1)), Zi.setAttribute("uv", new Xr(n, 2, 3, !1));
    }
    this.geometry = Zi, this.material = t, this.center = new at(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Ki.setFromMatrixScale(this.matrixWorld), gc.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Ji.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Ki.multiplyScalar(-Ji.z);
    const n = this.material.rotation;
    let s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    const a = this.center;
    Fr(Dr.set(-0.5, -0.5, 0), Ji, a, Ki, s, r), Fr(ws.set(0.5, -0.5, 0), Ji, a, Ki, s, r), Fr(Lr.set(0.5, 0.5, 0), Ji, a, Ki, s, r), Tl.set(0, 0), Na.set(1, 0), bl.set(1, 1);
    let o = t.ray.intersectTriangle(Dr, ws, Lr, !1, ys);
    if (o === null && (Fr(ws.set(-0.5, 0.5, 0), Ji, a, Ki, s, r), Na.set(0, 1), o = t.ray.intersectTriangle(Dr, Lr, ws, !1, ys), o === null))
      return;
    const l = t.ray.origin.distanceTo(ys);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: ys.clone(),
      uv: dn.getInterpolation(ys, Dr, ws, Lr, Tl, Na, bl, new at()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Fr(i, t, e, n, s, r) {
  ji.subVectors(i, e).addScalar(0.5).multiply(n), s !== void 0 ? (Ss.x = r * ji.x - s * ji.y, Ss.y = s * ji.x + r * ji.y) : Ss.copy(ji), i.copy(t), i.x += Ss.x, i.y += Ss.y, i.applyMatrix4(gc);
}
class rm extends He {
  constructor(t = null, e = 1, n = 1, s, r, a, o, l, c = 1003, h = 1003, u, d) {
    super(null, a, o, l, c, h, s, r, u, d), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class qa extends Ce {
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
const Qi = /* @__PURE__ */ new ce(), Al = /* @__PURE__ */ new ce(), Ir = [], Cl = /* @__PURE__ */ new xi(), am = /* @__PURE__ */ new ce(), Es = /* @__PURE__ */ new it(), Ts = /* @__PURE__ */ new Mi();
class Rl extends it {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new qa(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++)
      this.setMatrixAt(s, am);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new xi()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Qi), Cl.copy(t.boundingBox).applyMatrix4(Qi), this.boundingBox.union(Cl);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Mi()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Qi), Ts.copy(t.boundingSphere).applyMatrix4(Qi), this.boundingSphere.union(Ts);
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
    const n = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, a = t * r + 1;
    for (let o = 0; o < n.length; o++)
      n[o] = s[a + o];
  }
  raycast(t, e) {
    const n = this.matrixWorld, s = this.count;
    if (Es.geometry = this.geometry, Es.material = this.material, Es.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Ts.copy(this.boundingSphere), Ts.applyMatrix4(n), t.ray.intersectsSphere(Ts) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, Qi), Al.multiplyMatrices(n, Qi), Es.matrixWorld = Al, Es.raycast(t, Ir);
        for (let a = 0, o = Ir.length; a < o; a++) {
          const l = Ir[a];
          l.instanceId = r, l.object = this, e.push(l);
        }
        Ir.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new qa(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new rm(new Float32Array(s * this.count), s, this.count, 1028, 1015));
    const r = this.morphTexture.source.data.data;
    let a = 0;
    for (let c = 0; c < n.length; c++)
      a += n[c];
    const o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = s * t;
    r[l] = o, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class Ya extends ni {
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
const qr = /* @__PURE__ */ new b(), Yr = /* @__PURE__ */ new b(), Pl = /* @__PURE__ */ new ce(), bs = /* @__PURE__ */ new Qa(), Ur = /* @__PURE__ */ new Mi(), Ba = /* @__PURE__ */ new b(), Dl = /* @__PURE__ */ new b();
class om extends Pe {
  constructor(t = new Me(), e = new Ya()) {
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
        qr.fromBufferAttribute(e, s - 1), Yr.fromBufferAttribute(e, s), n[s] = n[s - 1], n[s] += qr.distanceTo(Yr);
      t.setAttribute("lineDistance", new Qt(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Ur.copy(n.boundingSphere), Ur.applyMatrix4(s), Ur.radius += r, t.ray.intersectsSphere(Ur) === !1) return;
    Pl.copy(s).invert(), bs.copy(t.ray).applyMatrix4(Pl);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
    if (h !== null) {
      const f = Math.max(0, a.start), m = Math.min(h.count, a.start + a.count);
      for (let v = f, g = m - 1; v < g; v += c) {
        const p = h.getX(v), S = h.getX(v + 1), M = Nr(this, t, bs, l, p, S);
        M && e.push(M);
      }
      if (this.isLineLoop) {
        const v = h.getX(m - 1), g = h.getX(f), p = Nr(this, t, bs, l, v, g);
        p && e.push(p);
      }
    } else {
      const f = Math.max(0, a.start), m = Math.min(d.count, a.start + a.count);
      for (let v = f, g = m - 1; v < g; v += c) {
        const p = Nr(this, t, bs, l, v, v + 1);
        p && e.push(p);
      }
      if (this.isLineLoop) {
        const v = Nr(this, t, bs, l, m - 1, f);
        v && e.push(v);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function Nr(i, t, e, n, s, r) {
  const a = i.geometry.attributes.position;
  if (qr.fromBufferAttribute(a, s), Yr.fromBufferAttribute(a, r), e.distanceSqToSegment(qr, Yr, Ba, Dl) > n) return;
  Ba.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(Ba);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Dl.clone().applyMatrix4(i.matrixWorld),
      index: s,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i
    };
}
const Ll = /* @__PURE__ */ new b(), Fl = /* @__PURE__ */ new b();
class Il extends om {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let s = 0, r = e.count; s < r; s += 2)
        Ll.fromBufferAttribute(e, s), Fl.fromBufferAttribute(e, s + 1), n[s] = s === 0 ? 0 : n[s - 1], n[s + 1] = n[s] + Ll.distanceTo(Fl);
      t.setAttribute("lineDistance", new Qt(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Ls extends ni {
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
const Ul = /* @__PURE__ */ new ce(), $a = /* @__PURE__ */ new Qa(), Br = /* @__PURE__ */ new Mi(), Or = /* @__PURE__ */ new b();
class As extends Pe {
  constructor(t = new Me(), e = new Ls()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Br.copy(n.boundingSphere), Br.applyMatrix4(s), Br.radius += r, t.ray.intersectsSphere(Br) === !1) return;
    Ul.copy(s).invert(), $a.copy(t.ray).applyMatrix4(Ul);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, u = n.attributes.position;
    if (c !== null) {
      const d = Math.max(0, a.start), f = Math.min(c.count, a.start + a.count);
      for (let m = d, v = f; m < v; m++) {
        const g = c.getX(m);
        Or.fromBufferAttribute(u, g), Nl(Or, g, l, s, t, e, this);
      }
    } else {
      const d = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
      for (let m = d, v = f; m < v; m++)
        Or.fromBufferAttribute(u, m), Nl(Or, m, l, s, t, e, this);
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
}
function Nl(i, t, e, n, s, r, a) {
  const o = $a.distanceSqToPoint(i);
  if (o < e) {
    const l = new b();
    $a.closestPointToPoint(i, l), l.applyMatrix4(n);
    const c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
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
class Hn extends He {
  constructor(t, e, n, s, r, a, o, l, c) {
    super(t, e, n, s, r, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Cn {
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
    for (let a = 1; a <= t; a++)
      n = this.getPoint(a / t), r += n.distanceTo(s), e.push(r), s = n;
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
    let a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; )
      if (s = Math.floor(o + (l - o) / 2), c = n[s] - a, c < 0)
        o = s + 1;
      else if (c > 0)
        l = s - 1;
      else {
        l = s;
        break;
      }
    if (s = l, n[s] === a)
      return s / (r - 1);
    const h = n[s], d = n[s + 1] - h, f = (a - h) / d;
    return (s + f) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const a = this.getPoint(s), o = this.getPoint(r), l = e || (a.isVector2 ? new at() : new b());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new b(), s = [], r = [], a = [], o = new b(), l = new ce();
    for (let f = 0; f <= t; f++) {
      const m = f / t;
      s[f] = this.getTangentAt(m, new b());
    }
    r[0] = new b(), a[0] = new b();
    let c = Number.MAX_VALUE;
    const h = Math.abs(s[0].x), u = Math.abs(s[0].y), d = Math.abs(s[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0], o), a[0].crossVectors(s[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(s[f - 1], s[f]), o.length() > Number.EPSILON) {
        o.normalize();
        const m = Math.acos(Ve(s[f - 1].dot(s[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(o, m));
      }
      a[f].crossVectors(s[f], r[f]);
    }
    if (e === !0) {
      let f = Math.acos(Ve(r[0].dot(r[t]), -1, 1));
      f /= t, s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let m = 1; m <= t; m++)
        r[m].applyMatrix4(l.makeRotationAxis(s[m], f * m)), a[m].crossVectors(s[m], r[m]);
    }
    return {
      tangents: s,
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
class so extends Cn {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new at()) {
    const n = e, s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === !0 && !a && (r === s ? r = -s : r = r - s);
    const o = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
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
class lm extends so {
  constructor(t, e, n, s, r, a) {
    super(t, e, n, n, s, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function ro() {
  let i = 0, t = 0, e = 0, n = 0;
  function s(r, a, o, l) {
    i = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return {
    initCatmullRom: function(r, a, o, l, c) {
      s(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
      let d = (a - r) / c - (o - r) / (c + h) + (o - a) / h, f = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
      d *= h, f *= h, s(a, o, d, f);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return i + t * r + e * a + n * o;
    }
  };
}
const zr = /* @__PURE__ */ new b(), Oa = /* @__PURE__ */ new ro(), za = /* @__PURE__ */ new ro(), ka = /* @__PURE__ */ new ro();
class bn extends Cn {
  constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new b()) {
    const n = e, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = s[(o - 1) % r] : (zr.subVectors(s[0], s[1]).add(s[0]), c = zr);
    const u = s[o % r], d = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = s[(o + 2) % r] : (zr.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = zr), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let m = Math.pow(c.distanceToSquared(u), f), v = Math.pow(u.distanceToSquared(d), f), g = Math.pow(d.distanceToSquared(h), f);
      v < 1e-4 && (v = 1), m < 1e-4 && (m = v), g < 1e-4 && (g = v), Oa.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, m, v, g), za.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, m, v, g), ka.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, m, v, g);
    } else this.curveType === "catmullrom" && (Oa.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), za.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), ka.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(
      Oa.calc(l),
      za.calc(l),
      ka.calc(l)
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
      this.points.push(new b().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function Bl(i, t, e, n, s) {
  const r = (n - t) * 0.5, a = (s - e) * 0.5, o = i * i, l = i * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * i + e;
}
function cm(i, t) {
  const e = 1 - i;
  return e * e * t;
}
function hm(i, t) {
  return 2 * (1 - i) * i * t;
}
function um(i, t) {
  return i * i * t;
}
function Fs(i, t, e, n) {
  return cm(i, t) + hm(i, e) + um(i, n);
}
function dm(i, t) {
  const e = 1 - i;
  return e * e * e * t;
}
function fm(i, t) {
  const e = 1 - i;
  return 3 * e * e * i * t;
}
function pm(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function mm(i, t) {
  return i * i * i * t;
}
function Is(i, t, e, n, s) {
  return dm(i, t) + fm(i, e) + pm(i, n) + mm(i, s);
}
class vc extends Cn {
  constructor(t = new at(), e = new at(), n = new at(), s = new at()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new at()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      Is(t, s.x, r.x, a.x, o.x),
      Is(t, s.y, r.y, a.y, o.y)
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
class gm extends Cn {
  constructor(t = new b(), e = new b(), n = new b(), s = new b()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new b()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      Is(t, s.x, r.x, a.x, o.x),
      Is(t, s.y, r.y, a.y, o.y),
      Is(t, s.z, r.z, a.z, o.z)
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
class _c extends Cn {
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
class xc extends Cn {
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
class Mc extends Cn {
  constructor(t = new at(), e = new at(), n = new at()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new at()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(
      Fs(t, s.x, r.x, a.x),
      Fs(t, s.y, r.y, a.y)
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
class yc extends Cn {
  constructor(t = new b(), e = new b(), n = new b()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new b()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(
      Fs(t, s.x, r.x, a.x),
      Fs(t, s.y, r.y, a.y),
      Fs(t, s.z, r.z, a.z)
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
class Sc extends Cn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new at()) {
    const n = e, s = this.points, r = (s.length - 1) * t, a = Math.floor(r), o = r - a, l = s[a === 0 ? a : a - 1], c = s[a], h = s[a > s.length - 2 ? s.length - 1 : a + 1], u = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return n.set(
      Bl(o, l.x, c.x, h.x, u.x),
      Bl(o, l.y, c.y, h.y, u.y)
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
      this.points.push(new at().fromArray(s));
    }
    return this;
  }
}
var Za = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: lm,
  CatmullRomCurve3: bn,
  CubicBezierCurve: vc,
  CubicBezierCurve3: gm,
  EllipseCurve: so,
  LineCurve: _c,
  LineCurve3: xc,
  QuadraticBezierCurve: Mc,
  QuadraticBezierCurve3: yc,
  SplineCurve: Sc
});
class vm extends Cn {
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
    const n = t * this.getLength(), s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        const a = s[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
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
      const a = r[s], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, l = a.getPoints(o);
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
      this.curves.push(new Za[s.type]().fromJSON(s));
    }
    return this;
  }
}
class Ka extends vm {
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
    const n = new _c(this.currentPoint.clone(), new at(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    const r = new Mc(
      this.currentPoint.clone(),
      new at(t, e),
      new at(n, s)
    );
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, a) {
    const o = new vc(
      this.currentPoint.clone(),
      new at(t, e),
      new at(n, s),
      new at(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new Sc(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, a) {
    const o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(
      t + o,
      e + l,
      n,
      s,
      r,
      a
    ), this;
  }
  absarc(t, e, n, s, r, a) {
    return this.absellipse(t, e, n, n, s, r, a), this;
  }
  ellipse(t, e, n, s, r, a, o, l) {
    const c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + c, e + h, n, s, r, a, o, l), this;
  }
  absellipse(t, e, n, s, r, a, o, l) {
    const c = new so(t, e, n, s, r, a, o, l);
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
class ao extends Me {
  constructor(t = [new at(0, -0.5), new at(0.5, 0), new at(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: s
    }, e = Math.floor(e), s = Ve(s, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new b(), d = new at(), f = new b(), m = new b(), v = new b();
    let g = 0, p = 0;
    for (let S = 0; S <= t.length - 1; S++)
      switch (S) {
        case 0:
          g = t[S + 1].x - t[S].x, p = t[S + 1].y - t[S].y, f.x = p * 1, f.y = -g, f.z = p * 0, v.copy(f), f.normalize(), l.push(f.x, f.y, f.z);
          break;
        case t.length - 1:
          l.push(v.x, v.y, v.z);
          break;
        default:
          g = t[S + 1].x - t[S].x, p = t[S + 1].y - t[S].y, f.x = p * 1, f.y = -g, f.z = p * 0, m.copy(f), f.x += v.x, f.y += v.y, f.z += v.z, f.normalize(), l.push(f.x, f.y, f.z), v.copy(m);
      }
    for (let S = 0; S <= e; S++) {
      const M = n + S * h * s, _ = Math.sin(M), F = Math.cos(M);
      for (let C = 0; C <= t.length - 1; C++) {
        u.x = t[C].x * _, u.y = t[C].y, u.z = t[C].x * F, a.push(u.x, u.y, u.z), d.x = S / e, d.y = C / (t.length - 1), o.push(d.x, d.y);
        const R = l[3 * C + 0] * _, P = l[3 * C + 1], T = l[3 * C + 0] * F;
        c.push(R, P, T);
      }
    }
    for (let S = 0; S < e; S++)
      for (let M = 0; M < t.length - 1; M++) {
        const _ = M + S * t.length, F = _, C = _ + t.length, R = _ + t.length + 1, P = _ + 1;
        r.push(F, C, P), r.push(R, P, C);
      }
    this.setIndex(r), this.setAttribute("position", new Qt(a, 3)), this.setAttribute("uv", new Qt(o, 2)), this.setAttribute("normal", new Qt(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ao(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class Us extends ao {
  constructor(t = 1, e = 1, n = 4, s = 8) {
    const r = new Ka();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), s), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: s
    };
  }
  static fromJSON(t) {
    return new Us(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class Ns extends Me {
  constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: s
    }, e = Math.max(3, e);
    const r = [], a = [], o = [], l = [], c = new b(), h = new at();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, d = 3; u <= e; u++, d += 3) {
      const f = n + u / e * s;
      c.x = t * Math.cos(f), c.y = t * Math.sin(f), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[d] / t + 1) / 2, h.y = (a[d + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new Qt(a, 3)), this.setAttribute("normal", new Qt(o, 3)), this.setAttribute("uv", new Qt(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ns(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class an extends Me {
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, a = !1, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: s,
      heightSegments: r,
      openEnded: a,
      thetaStart: o,
      thetaLength: l
    };
    const c = this;
    s = Math.floor(s), r = Math.floor(r);
    const h = [], u = [], d = [], f = [];
    let m = 0;
    const v = [], g = n / 2;
    let p = 0;
    S(), a === !1 && (t > 0 && M(!0), e > 0 && M(!1)), this.setIndex(h), this.setAttribute("position", new Qt(u, 3)), this.setAttribute("normal", new Qt(d, 3)), this.setAttribute("uv", new Qt(f, 2));
    function S() {
      const _ = new b(), F = new b();
      let C = 0;
      const R = (e - t) / n;
      for (let P = 0; P <= r; P++) {
        const T = [], w = P / r, D = w * (e - t) + t;
        for (let G = 0; G <= s; G++) {
          const k = G / s, Y = k * l + o, et = Math.sin(Y), $ = Math.cos(Y);
          F.x = D * et, F.y = -w * n + g, F.z = D * $, u.push(F.x, F.y, F.z), _.set(et, R, $).normalize(), d.push(_.x, _.y, _.z), f.push(k, 1 - w), T.push(m++);
        }
        v.push(T);
      }
      for (let P = 0; P < s; P++)
        for (let T = 0; T < r; T++) {
          const w = v[T][P], D = v[T + 1][P], G = v[T + 1][P + 1], k = v[T][P + 1];
          (t > 0 || T !== 0) && (h.push(w, D, k), C += 3), (e > 0 || T !== r - 1) && (h.push(D, G, k), C += 3);
        }
      c.addGroup(p, C, 0), p += C;
    }
    function M(_) {
      const F = m, C = new at(), R = new b();
      let P = 0;
      const T = _ === !0 ? t : e, w = _ === !0 ? 1 : -1;
      for (let G = 1; G <= s; G++)
        u.push(0, g * w, 0), d.push(0, w, 0), f.push(0.5, 0.5), m++;
      const D = m;
      for (let G = 0; G <= s; G++) {
        const Y = G / s * l + o, et = Math.cos(Y), $ = Math.sin(Y);
        R.x = T * $, R.y = g * w, R.z = T * et, u.push(R.x, R.y, R.z), d.push(0, w, 0), C.x = et * 0.5 + 0.5, C.y = $ * 0.5 * w + 0.5, f.push(C.x, C.y), m++;
      }
      for (let G = 0; G < s; G++) {
        const k = F + G, Y = D + G;
        _ === !0 ? h.push(Y, Y + 1, k) : h.push(Y + 1, Y, k), P += 3;
      }
      c.addGroup(p, P, _ === !0 ? 1 : 2), p += P;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new an(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class ss extends an {
  constructor(t = 1, e = 1, n = 32, s = 1, r = !1, a = 0, o = Math.PI * 2) {
    super(0, t, e, n, s, r, a, o), this.type = "ConeGeometry", this.parameters = {
      radius: t,
      height: e,
      radialSegments: n,
      heightSegments: s,
      openEnded: r,
      thetaStart: a,
      thetaLength: o
    };
  }
  static fromJSON(t) {
    return new ss(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Ws extends Me {
  constructor(t = [], e = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: s
    };
    const r = [], a = [];
    o(s), c(n), h(), this.setAttribute("position", new Qt(r, 3)), this.setAttribute("normal", new Qt(r.slice(), 3)), this.setAttribute("uv", new Qt(a, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(S) {
      const M = new b(), _ = new b(), F = new b();
      for (let C = 0; C < e.length; C += 3)
        f(e[C + 0], M), f(e[C + 1], _), f(e[C + 2], F), l(M, _, F, S);
    }
    function l(S, M, _, F) {
      const C = F + 1, R = [];
      for (let P = 0; P <= C; P++) {
        R[P] = [];
        const T = S.clone().lerp(_, P / C), w = M.clone().lerp(_, P / C), D = C - P;
        for (let G = 0; G <= D; G++)
          G === 0 && P === C ? R[P][G] = T : R[P][G] = T.clone().lerp(w, G / D);
      }
      for (let P = 0; P < C; P++)
        for (let T = 0; T < 2 * (C - P) - 1; T++) {
          const w = Math.floor(T / 2);
          T % 2 === 0 ? (d(R[P][w + 1]), d(R[P + 1][w]), d(R[P][w])) : (d(R[P][w + 1]), d(R[P + 1][w + 1]), d(R[P + 1][w]));
        }
    }
    function c(S) {
      const M = new b();
      for (let _ = 0; _ < r.length; _ += 3)
        M.x = r[_ + 0], M.y = r[_ + 1], M.z = r[_ + 2], M.normalize().multiplyScalar(S), r[_ + 0] = M.x, r[_ + 1] = M.y, r[_ + 2] = M.z;
    }
    function h() {
      const S = new b();
      for (let M = 0; M < r.length; M += 3) {
        S.x = r[M + 0], S.y = r[M + 1], S.z = r[M + 2];
        const _ = g(S) / 2 / Math.PI + 0.5, F = p(S) / Math.PI + 0.5;
        a.push(_, 1 - F);
      }
      m(), u();
    }
    function u() {
      for (let S = 0; S < a.length; S += 6) {
        const M = a[S + 0], _ = a[S + 2], F = a[S + 4], C = Math.max(M, _, F), R = Math.min(M, _, F);
        C > 0.9 && R < 0.1 && (M < 0.2 && (a[S + 0] += 1), _ < 0.2 && (a[S + 2] += 1), F < 0.2 && (a[S + 4] += 1));
      }
    }
    function d(S) {
      r.push(S.x, S.y, S.z);
    }
    function f(S, M) {
      const _ = S * 3;
      M.x = t[_ + 0], M.y = t[_ + 1], M.z = t[_ + 2];
    }
    function m() {
      const S = new b(), M = new b(), _ = new b(), F = new b(), C = new at(), R = new at(), P = new at();
      for (let T = 0, w = 0; T < r.length; T += 9, w += 6) {
        S.set(r[T + 0], r[T + 1], r[T + 2]), M.set(r[T + 3], r[T + 4], r[T + 5]), _.set(r[T + 6], r[T + 7], r[T + 8]), C.set(a[w + 0], a[w + 1]), R.set(a[w + 2], a[w + 3]), P.set(a[w + 4], a[w + 5]), F.copy(S).add(M).add(_).divideScalar(3);
        const D = g(F);
        v(C, w + 0, S, D), v(R, w + 2, M, D), v(P, w + 4, _, D);
      }
    }
    function v(S, M, _, F) {
      F < 0 && S.x === 1 && (a[M] = S.x - 1), _.x === 0 && _.z === 0 && (a[M] = F / 2 / Math.PI + 0.5);
    }
    function g(S) {
      return Math.atan2(S.z, -S.x);
    }
    function p(S) {
      return Math.atan2(-S.y, Math.sqrt(S.x * S.x + S.z * S.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ws(t.vertices, t.indices, t.radius, t.details);
  }
}
class oo extends Ws {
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
    ], a = [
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
    super(r, a, t, e), this.type = "DodecahedronGeometry", this.parameters = {
      radius: t,
      detail: e
    };
  }
  static fromJSON(t) {
    return new oo(t.radius, t.detail);
  }
}
class wc extends Ka {
  constructor(t) {
    super(t), this.uuid = Gn(), this.type = "Shape", this.holes = [];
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
      this.holes.push(new Ka().fromJSON(s));
    }
    return this;
  }
}
const _m = {
  triangulate: function(i, t, e = 2) {
    const n = t && t.length, s = n ? t[0] * e : i.length;
    let r = Ec(i, 0, s, e, !0);
    const a = [];
    if (!r || r.next === r.prev) return a;
    let o, l, c, h, u, d, f;
    if (n && (r = wm(i, t, r, e)), i.length > 80 * e) {
      o = c = i[0], l = h = i[1];
      for (let m = e; m < s; m += e)
        u = i[m], d = i[m + 1], u < o && (o = u), d < l && (l = d), u > c && (c = u), d > h && (h = d);
      f = Math.max(c - o, h - l), f = f !== 0 ? 32767 / f : 0;
    }
    return ks(r, a, e, o, l, f, 0), a;
  }
};
function Ec(i, t, e, n, s) {
  let r, a;
  if (s === Im(i, t, e, n) > 0)
    for (r = t; r < e; r += n) a = Ol(r, i[r], i[r + 1], a);
  else
    for (r = e - n; r >= t; r -= n) a = Ol(r, i[r], i[r + 1], a);
  return a && Kr(a, a.next) && (Vs(a), a = a.next), a;
}
function _i(i, t) {
  if (!i) return i;
  t || (t = i);
  let e = i, n;
  do
    if (n = !1, !e.steiner && (Kr(e, e.next) || Ae(e.prev, e, e.next) === 0)) {
      if (Vs(e), e = t = e.prev, e === e.next) break;
      n = !0;
    } else
      e = e.next;
  while (n || e !== t);
  return t;
}
function ks(i, t, e, n, s, r, a) {
  if (!i) return;
  !a && r && Cm(i, n, s, r);
  let o = i, l, c;
  for (; i.prev !== i.next; ) {
    if (l = i.prev, c = i.next, r ? Mm(i, n, s, r) : xm(i)) {
      t.push(l.i / e | 0), t.push(i.i / e | 0), t.push(c.i / e | 0), Vs(i), i = c.next, o = c.next;
      continue;
    }
    if (i = c, i === o) {
      a ? a === 1 ? (i = ym(_i(i), t, e), ks(i, t, e, n, s, r, 2)) : a === 2 && Sm(i, t, e, n, s, r) : ks(_i(i), t, e, n, s, r, 1);
      break;
    }
  }
}
function xm(i) {
  const t = i.prev, e = i, n = i.next;
  if (Ae(t, e, n) >= 0) return !1;
  const s = t.x, r = e.x, a = n.x, o = t.y, l = e.y, c = n.y, h = s < r ? s < a ? s : a : r < a ? r : a, u = o < l ? o < c ? o : c : l < c ? l : c, d = s > r ? s > a ? s : a : r > a ? r : a, f = o > l ? o > c ? o : c : l > c ? l : c;
  let m = n.next;
  for (; m !== t; ) {
    if (m.x >= h && m.x <= d && m.y >= u && m.y <= f && ns(s, o, r, l, a, c, m.x, m.y) && Ae(m.prev, m, m.next) >= 0) return !1;
    m = m.next;
  }
  return !0;
}
function Mm(i, t, e, n) {
  const s = i.prev, r = i, a = i.next;
  if (Ae(s, r, a) >= 0) return !1;
  const o = s.x, l = r.x, c = a.x, h = s.y, u = r.y, d = a.y, f = o < l ? o < c ? o : c : l < c ? l : c, m = h < u ? h < d ? h : d : u < d ? u : d, v = o > l ? o > c ? o : c : l > c ? l : c, g = h > u ? h > d ? h : d : u > d ? u : d, p = Ja(f, m, t, e, n), S = Ja(v, g, t, e, n);
  let M = i.prevZ, _ = i.nextZ;
  for (; M && M.z >= p && _ && _.z <= S; ) {
    if (M.x >= f && M.x <= v && M.y >= m && M.y <= g && M !== s && M !== a && ns(o, h, l, u, c, d, M.x, M.y) && Ae(M.prev, M, M.next) >= 0 || (M = M.prevZ, _.x >= f && _.x <= v && _.y >= m && _.y <= g && _ !== s && _ !== a && ns(o, h, l, u, c, d, _.x, _.y) && Ae(_.prev, _, _.next) >= 0)) return !1;
    _ = _.nextZ;
  }
  for (; M && M.z >= p; ) {
    if (M.x >= f && M.x <= v && M.y >= m && M.y <= g && M !== s && M !== a && ns(o, h, l, u, c, d, M.x, M.y) && Ae(M.prev, M, M.next) >= 0) return !1;
    M = M.prevZ;
  }
  for (; _ && _.z <= S; ) {
    if (_.x >= f && _.x <= v && _.y >= m && _.y <= g && _ !== s && _ !== a && ns(o, h, l, u, c, d, _.x, _.y) && Ae(_.prev, _, _.next) >= 0) return !1;
    _ = _.nextZ;
  }
  return !0;
}
function ym(i, t, e) {
  let n = i;
  do {
    const s = n.prev, r = n.next.next;
    !Kr(s, r) && Tc(s, n, n.next, r) && Gs(s, r) && Gs(r, s) && (t.push(s.i / e | 0), t.push(n.i / e | 0), t.push(r.i / e | 0), Vs(n), Vs(n.next), n = i = r), n = n.next;
  } while (n !== i);
  return _i(n);
}
function Sm(i, t, e, n, s, r) {
  let a = i;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && Dm(a, o)) {
        let l = bc(a, o);
        a = _i(a, a.next), l = _i(l, l.next), ks(a, t, e, n, s, r, 0), ks(l, t, e, n, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i);
}
function wm(i, t, e, n) {
  const s = [];
  let r, a, o, l, c;
  for (r = 0, a = t.length; r < a; r++)
    o = t[r] * n, l = r < a - 1 ? t[r + 1] * n : i.length, c = Ec(i, o, l, n, !1), c === c.next && (c.steiner = !0), s.push(Pm(c));
  for (s.sort(Em), r = 0; r < s.length; r++)
    e = Tm(s[r], e);
  return e;
}
function Em(i, t) {
  return i.x - t.x;
}
function Tm(i, t) {
  const e = bm(i, t);
  if (!e)
    return t;
  const n = bc(e, i);
  return _i(n, n.next), _i(e, e.next);
}
function bm(i, t) {
  let e = t, n = -1 / 0, s;
  const r = i.x, a = i.y;
  do {
    if (a <= e.y && a >= e.next.y && e.next.y !== e.y) {
      const d = e.x + (a - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (d <= r && d > n && (n = d, s = e.x < e.next.x ? e : e.next, d === r))
        return s;
    }
    e = e.next;
  } while (e !== t);
  if (!s) return null;
  const o = s, l = s.x, c = s.y;
  let h = 1 / 0, u;
  e = s;
  do
    r >= e.x && e.x >= l && r !== e.x && ns(a < c ? r : n, a, l, c, a < c ? n : r, a, e.x, e.y) && (u = Math.abs(a - e.y) / (r - e.x), Gs(e, i) && (u < h || u === h && (e.x > s.x || e.x === s.x && Am(s, e))) && (s = e, h = u)), e = e.next;
  while (e !== o);
  return s;
}
function Am(i, t) {
  return Ae(i.prev, i, t.prev) < 0 && Ae(t.next, i, i.next) < 0;
}
function Cm(i, t, e, n) {
  let s = i;
  do
    s.z === 0 && (s.z = Ja(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i);
  s.prevZ.nextZ = null, s.prevZ = null, Rm(s);
}
function Rm(i) {
  let t, e, n, s, r, a, o, l, c = 1;
  do {
    for (e = i, i = null, r = null, a = 0; e; ) {
      for (a++, n = e, o = 0, t = 0; t < c && (o++, n = n.nextZ, !!n); t++)
        ;
      for (l = c; o > 0 || l > 0 && n; )
        o !== 0 && (l === 0 || !n || e.z <= n.z) ? (s = e, e = e.nextZ, o--) : (s = n, n = n.nextZ, l--), r ? r.nextZ = s : i = s, s.prevZ = r, r = s;
      e = n;
    }
    r.nextZ = null, c *= 2;
  } while (a > 1);
  return i;
}
function Ja(i, t, e, n, s) {
  return i = (i - e) * s | 0, t = (t - n) * s | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, i | t << 1;
}
function Pm(i) {
  let t = i, e = i;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== i);
  return e;
}
function ns(i, t, e, n, s, r, a, o) {
  return (s - a) * (t - o) >= (i - a) * (r - o) && (i - a) * (n - o) >= (e - a) * (t - o) && (e - a) * (r - o) >= (s - a) * (n - o);
}
function Dm(i, t) {
  return i.next.i !== t.i && i.prev.i !== t.i && !Lm(i, t) && // dones't intersect other edges
  (Gs(i, t) && Gs(t, i) && Fm(i, t) && // locally visible
  (Ae(i.prev, i, t.prev) || Ae(i, t.prev, t)) || // does not create opposite-facing sectors
  Kr(i, t) && Ae(i.prev, i, i.next) > 0 && Ae(t.prev, t, t.next) > 0);
}
function Ae(i, t, e) {
  return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y);
}
function Kr(i, t) {
  return i.x === t.x && i.y === t.y;
}
function Tc(i, t, e, n) {
  const s = Gr(Ae(i, t, e)), r = Gr(Ae(i, t, n)), a = Gr(Ae(e, n, i)), o = Gr(Ae(e, n, t));
  return !!(s !== r && a !== o || s === 0 && kr(i, e, t) || r === 0 && kr(i, n, t) || a === 0 && kr(e, i, n) || o === 0 && kr(e, t, n));
}
function kr(i, t, e) {
  return t.x <= Math.max(i.x, e.x) && t.x >= Math.min(i.x, e.x) && t.y <= Math.max(i.y, e.y) && t.y >= Math.min(i.y, e.y);
}
function Gr(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}
function Lm(i, t) {
  let e = i;
  do {
    if (e.i !== i.i && e.next.i !== i.i && e.i !== t.i && e.next.i !== t.i && Tc(e, e.next, i, t)) return !0;
    e = e.next;
  } while (e !== i);
  return !1;
}
function Gs(i, t) {
  return Ae(i.prev, i, i.next) < 0 ? Ae(i, t, i.next) >= 0 && Ae(i, i.prev, t) >= 0 : Ae(i, t, i.prev) < 0 || Ae(i, i.next, t) < 0;
}
function Fm(i, t) {
  let e = i, n = !1;
  const s = (i.x + t.x) / 2, r = (i.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== i);
  return n;
}
function bc(i, t) {
  const e = new ja(i.i, i.x, i.y), n = new ja(t.i, t.x, t.y), s = i.next, r = t.prev;
  return i.next = t, t.prev = i, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function Ol(i, t, e, n) {
  const s = new ja(i, t, e);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function Vs(i) {
  i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ);
}
function ja(i, t, e) {
  this.i = i, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
}
function Im(i, t, e, n) {
  let s = 0;
  for (let r = t, a = e - n; r < e; r += n)
    s += (i[a] - i[r]) * (i[r + 1] + i[a + 1]), a = r;
  return s;
}
class Bs {
  // calculate area of the contour polygon
  static area(t) {
    const e = t.length;
    let n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++)
      n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return Bs.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const n = [], s = [], r = [];
    zl(t), kl(n, t);
    let a = t.length;
    e.forEach(zl);
    for (let l = 0; l < e.length; l++)
      s.push(a), a += e[l].length, kl(n, e[l]);
    const o = _m.triangulate(n, s);
    for (let l = 0; l < o.length; l += 3)
      r.push(o.slice(l, l + 3));
    return r;
  }
}
function zl(i) {
  const t = i.length;
  t > 2 && i[t - 1].equals(i[0]) && i.pop();
}
function kl(i, t) {
  for (let e = 0; e < t.length; e++)
    i.push(t[e].x), i.push(t[e].y);
}
class Jr extends Ws {
  constructor(t = 1, e = 0) {
    const n = (1 + Math.sqrt(5)) / 2, s = [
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
    super(s, r, t, e), this.type = "IcosahedronGeometry", this.parameters = {
      radius: t,
      detail: e
    };
  }
  static fromJSON(t) {
    return new Jr(t.radius, t.detail);
  }
}
class ei extends Ws {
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
    return new ei(t.radius, t.detail);
  }
}
class lo extends Me {
  constructor(t = new wc([new at(0, 0.5), new at(-0.5, -0.5), new at(0.5, -0.5)]), e = 12) {
    super(), this.type = "ShapeGeometry", this.parameters = {
      shapes: t,
      curveSegments: e
    };
    const n = [], s = [], r = [], a = [];
    let o = 0, l = 0;
    if (Array.isArray(t) === !1)
      c(t);
    else
      for (let h = 0; h < t.length; h++)
        c(t[h]), this.addGroup(o, l, h), o += l, l = 0;
    this.setIndex(n), this.setAttribute("position", new Qt(s, 3)), this.setAttribute("normal", new Qt(r, 3)), this.setAttribute("uv", new Qt(a, 2));
    function c(h) {
      const u = s.length / 3, d = h.extractPoints(e);
      let f = d.shape;
      const m = d.holes;
      Bs.isClockWise(f) === !1 && (f = f.reverse());
      for (let g = 0, p = m.length; g < p; g++) {
        const S = m[g];
        Bs.isClockWise(S) === !0 && (m[g] = S.reverse());
      }
      const v = Bs.triangulateShape(f, m);
      for (let g = 0, p = m.length; g < p; g++) {
        const S = m[g];
        f = f.concat(S);
      }
      for (let g = 0, p = f.length; g < p; g++) {
        const S = f[g];
        s.push(S.x, S.y, 0), r.push(0, 0, 1), a.push(S.x, S.y);
      }
      for (let g = 0, p = v.length; g < p; g++) {
        const S = v[g], M = S[0] + u, _ = S[1] + u, F = S[2] + u;
        n.push(M, _, F), l += 3;
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes;
    return Um(e, t);
  }
  static fromJSON(t, e) {
    const n = [];
    for (let s = 0, r = t.shapes.length; s < r; s++) {
      const a = e[t.shapes[s]];
      n.push(a);
    }
    return new lo(n, t.curveSegments);
  }
}
function Um(i, t) {
  if (t.shapes = [], Array.isArray(i))
    for (let e = 0, n = i.length; e < n; e++) {
      const s = i[e];
      t.shapes.push(s.uuid);
    }
  else
    t.shapes.push(i.uuid);
  return t;
}
class xn extends Me {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: s,
      phiLength: r,
      thetaStart: a,
      thetaLength: o
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const l = Math.min(a + o, Math.PI);
    let c = 0;
    const h = [], u = new b(), d = new b(), f = [], m = [], v = [], g = [];
    for (let p = 0; p <= n; p++) {
      const S = [], M = p / n;
      let _ = 0;
      p === 0 && a === 0 ? _ = 0.5 / e : p === n && l === Math.PI && (_ = -0.5 / e);
      for (let F = 0; F <= e; F++) {
        const C = F / e;
        u.x = -t * Math.cos(s + C * r) * Math.sin(a + M * o), u.y = t * Math.cos(a + M * o), u.z = t * Math.sin(s + C * r) * Math.sin(a + M * o), m.push(u.x, u.y, u.z), d.copy(u).normalize(), v.push(d.x, d.y, d.z), g.push(C + _, 1 - M), S.push(c++);
      }
      h.push(S);
    }
    for (let p = 0; p < n; p++)
      for (let S = 0; S < e; S++) {
        const M = h[p][S + 1], _ = h[p][S], F = h[p + 1][S], C = h[p + 1][S + 1];
        (p !== 0 || a > 0) && f.push(M, _, C), (p !== n - 1 || l < Math.PI) && f.push(_, F, C);
      }
    this.setIndex(f), this.setAttribute("position", new Qt(m, 3)), this.setAttribute("normal", new Qt(v, 3)), this.setAttribute("uv", new Qt(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new xn(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class kn extends Me {
  constructor(t = 1, e = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: s,
      arc: r
    }, n = Math.floor(n), s = Math.floor(s);
    const a = [], o = [], l = [], c = [], h = new b(), u = new b(), d = new b();
    for (let f = 0; f <= n; f++)
      for (let m = 0; m <= s; m++) {
        const v = m / s * r, g = f / n * Math.PI * 2;
        u.x = (t + e * Math.cos(g)) * Math.cos(v), u.y = (t + e * Math.cos(g)) * Math.sin(v), u.z = e * Math.sin(g), o.push(u.x, u.y, u.z), h.x = t * Math.cos(v), h.y = t * Math.sin(v), d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(m / s), c.push(f / n);
      }
    for (let f = 1; f <= n; f++)
      for (let m = 1; m <= s; m++) {
        const v = (s + 1) * f + m - 1, g = (s + 1) * (f - 1) + m - 1, p = (s + 1) * (f - 1) + m, S = (s + 1) * f + m;
        a.push(v, g, S), a.push(g, p, S);
      }
    this.setIndex(a), this.setAttribute("position", new Qt(o, 3)), this.setAttribute("normal", new Qt(l, 3)), this.setAttribute("uv", new Qt(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new kn(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class fn extends Me {
  constructor(t = new yc(new b(-1, -1, 0), new b(-1, 1, 0), new b(1, 1, 0)), e = 64, n = 1, s = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: s,
      closed: r
    };
    const a = t.computeFrenetFrames(e, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    const o = new b(), l = new b(), c = new at();
    let h = new b();
    const u = [], d = [], f = [], m = [];
    v(), this.setIndex(m), this.setAttribute("position", new Qt(u, 3)), this.setAttribute("normal", new Qt(d, 3)), this.setAttribute("uv", new Qt(f, 2));
    function v() {
      for (let M = 0; M < e; M++)
        g(M);
      g(r === !1 ? e : 0), S(), p();
    }
    function g(M) {
      h = t.getPointAt(M / e, h);
      const _ = a.normals[M], F = a.binormals[M];
      for (let C = 0; C <= s; C++) {
        const R = C / s * Math.PI * 2, P = Math.sin(R), T = -Math.cos(R);
        l.x = T * _.x + P * F.x, l.y = T * _.y + P * F.y, l.z = T * _.z + P * F.z, l.normalize(), d.push(l.x, l.y, l.z), o.x = h.x + n * l.x, o.y = h.y + n * l.y, o.z = h.z + n * l.z, u.push(o.x, o.y, o.z);
      }
    }
    function p() {
      for (let M = 1; M <= e; M++)
        for (let _ = 1; _ <= s; _++) {
          const F = (s + 1) * (M - 1) + (_ - 1), C = (s + 1) * M + (_ - 1), R = (s + 1) * M + _, P = (s + 1) * (M - 1) + _;
          m.push(F, C, P), m.push(C, R, P);
        }
    }
    function S() {
      for (let M = 0; M <= e; M++)
        for (let _ = 0; _ <= s; _++)
          c.x = M / e, c.y = _ / s, f.push(c.x, c.y);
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
    return new fn(
      new Za[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class le extends ni {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new gt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new gt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new at(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new An(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
const Gl = {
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
class Nm {
  constructor(t, e, n) {
    const s = this;
    let r = !1, a = 0, o = 0, l;
    const c = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
      o++, r === !1 && s.onStart !== void 0 && s.onStart(h, a, o), r = !0;
    }, this.itemEnd = function(h) {
      a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = !1, s.onLoad !== void 0 && s.onLoad());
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
        const f = c[u], m = c[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h))
          return m;
      }
      return null;
    };
  }
}
const Bm = /* @__PURE__ */ new Nm();
class co {
  constructor(t) {
    this.manager = t !== void 0 ? t : Bm, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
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
co.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class Om extends co {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, a = Gl.get(t);
    if (a !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(a), r.manager.itemEnd(t);
      }, 0), a;
    const o = zs("img");
    function l() {
      h(), Gl.add(t, this), e && e(this), r.manager.itemEnd(t);
    }
    function c(u) {
      h(), s && s(u), r.manager.itemError(t), r.manager.itemEnd(t);
    }
    function h() {
      o.removeEventListener("load", l, !1), o.removeEventListener("error", c, !1);
    }
    return o.addEventListener("load", l, !1), o.addEventListener("error", c, !1), t.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), r.manager.itemStart(t), o.src = t, o;
  }
}
class zm extends co {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    const r = new He(), a = new Om(this.manager);
    return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
      r.image = o, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, s), r;
  }
}
class ho extends Pe {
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
class km extends ho {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Pe.DEFAULT_UP), this.updateMatrix(), this.groundColor = new gt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Ga = /* @__PURE__ */ new ce(), Vl = /* @__PURE__ */ new b(), Hl = /* @__PURE__ */ new b();
class Ac {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new at(512, 512), this.map = null, this.mapPass = null, this.matrix = new ce(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new to(), this._frameExtents = new at(1, 1), this._viewportCount = 1, this._viewports = [
      new se(0, 0, 1, 1)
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
    Vl.setFromMatrixPosition(t.matrixWorld), e.position.copy(Vl), Hl.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(Hl), e.updateMatrixWorld(), Ga.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Ga), n.set(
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
    ), n.multiply(Ga);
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
const Wl = /* @__PURE__ */ new ce(), Cs = /* @__PURE__ */ new b(), Va = /* @__PURE__ */ new b();
class Gm extends Ac {
  constructor() {
    super(new on(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new at(4, 2), this._viewportCount = 6, this._viewports = [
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
      new se(2, 1, 1, 1),
      // negative X
      new se(0, 1, 1, 1),
      // positive Z
      new se(3, 1, 1, 1),
      // negative Z
      new se(1, 1, 1, 1),
      // positive Y
      new se(3, 0, 1, 1),
      // negative Y
      new se(1, 0, 1, 1)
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
    const n = this.camera, s = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Cs.setFromMatrixPosition(t.matrixWorld), n.position.copy(Cs), Va.copy(n.position), Va.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Va), n.updateMatrixWorld(), s.makeTranslation(-Cs.x, -Cs.y, -Cs.z), Wl.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Wl);
  }
}
class Rs extends ho {
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new Gm();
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
class Vm extends Ac {
  constructor() {
    super(new eo(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Xl extends ho {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Pe.DEFAULT_UP), this.updateMatrix(), this.target = new Pe(), this.shadow = new Vm();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Hm {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = ql(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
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
      const e = ql();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function ql() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const Cc = {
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
class Xs {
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
const Wm = new eo(-1, 1, 1, -1, 0, 1);
class Xm extends Me {
  constructor() {
    super(), this.setAttribute("position", new Qt([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new Qt([0, 2, 0, 0, 2, 0], 2));
  }
}
const qm = new Xm();
class Rc {
  constructor(t) {
    this._mesh = new it(qm, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, Wm);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class Ym extends Xs {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Le ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = Wr.clone(t.uniforms), this.material = new Le({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new Rc(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class Yl extends Xs {
  constructor(t, e) {
    super(), this.scene = t, this.camera = e, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
  }
  render(t, e, n) {
    const s = t.getContext(), r = t.state;
    r.buffers.color.setMask(!1), r.buffers.depth.setMask(!1), r.buffers.color.setLocked(!0), r.buffers.depth.setLocked(!0);
    let a, o;
    this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), r.buffers.stencil.setTest(!0), r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE), r.buffers.stencil.setFunc(s.ALWAYS, a, 4294967295), r.buffers.stencil.setClear(o), r.buffers.stencil.setLocked(!0), t.setRenderTarget(n), this.clear && t.clear(), t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), t.render(this.scene, this.camera), r.buffers.color.setLocked(!1), r.buffers.depth.setLocked(!1), r.buffers.color.setMask(!0), r.buffers.depth.setMask(!0), r.buffers.stencil.setLocked(!1), r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP), r.buffers.stencil.setLocked(!0);
  }
}
class $m extends Xs {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class Zm {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new at());
      this._width = n.width, this._height = n.height, e = new Mn(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Ym(Cc), this.copyPass.material.blending = 0, this.clock = new Hm();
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
      const a = this.passes[s];
      if (a.enabled !== !1) {
        if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s), a.render(this.renderer, this.writeBuffer, this.readBuffer, t, n), a.needsSwap) {
          if (n) {
            const o = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), l.setFunc(o.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        Yl !== void 0 && (a instanceof Yl ? n = !0 : a instanceof $m && (n = !1));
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
class Km extends Xs {
  constructor(t, e, n = null, s = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new gt();
  }
  render(t, e, n) {
    const s = t.autoClear;
    t.autoClear = !1;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), t.autoClear = s;
  }
}
const Jm = {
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
class as extends Xs {
  constructor(t, e, n, s) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = s, this.resolution = t !== void 0 ? new at(t.x, t.y) : new at(256, 256), this.clearColor = new gt(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new Mn(r, a, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const d = new Mn(r, a, { type: 1016 });
      d.texture.name = "UnrealBloomPass.h" + u, d.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(d);
      const f = new Mn(r, a, { type: 1016 });
      f.texture.name = "UnrealBloomPass.v" + u, f.texture.generateMipmaps = !1, this.renderTargetsVertical.push(f), r = Math.round(r / 2), a = Math.round(a / 2);
    }
    const o = Jm;
    this.highPassUniforms = Wr.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Le({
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
    const h = Cc;
    this.copyUniforms = Wr.clone(h.uniforms), this.blendMaterial = new Le({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new gt(), this.oldClearAlpha = 1, this.basic = new Te(), this.fsQuad = new Rc(null);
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
      this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new at(1 / n, 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(t, e, n, s, r) {
    t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
    const a = t.autoClear;
    t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
    let o = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++)
      this.fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture, this.separableBlurMaterials[l].uniforms.direction.value = as.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = as.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), t.clear(), this.fsQuad.render(t), o = this.renderTargetsVertical[l];
    this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = a;
  }
  getSeperableBlurMaterial(t) {
    const e = [];
    for (let n = 0; n < t; n++)
      e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new Le({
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
    return new Le({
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
as.BlurDirectionX = new at(1, 0);
as.BlurDirectionY = new at(0, 1);
class jm {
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
  isMuted() {
    return this.muted;
  }
  createPinkNoiseBuffer(t, e = 4) {
    const n = t.sampleRate * e, s = t.createBuffer(1, n, t.sampleRate), r = s.getChannelData(0);
    let a = 0, o = 0, l = 0, c = 0, h = 0, u = 0, d = 0;
    for (let f = 0; f < n; f++) {
      const m = Math.random() * 2 - 1;
      a = 0.99886 * a + m * 0.0555179, o = 0.99332 * o + m * 0.0750759, l = 0.969 * l + m * 0.153852, c = 0.8665 * c + m * 0.3104856, h = 0.55 * h + m * 0.5329522, u = -0.7616 * u - m * 0.016898, r[f] = (a + o + l + c + h + u + d + m * 0.5362) * 0.04, d = m * 0.115926;
    }
    return s;
  }
  buildDreamPad(t, e) {
    const n = [110, 164.81, 220, 277.18, 329.63, 415.3], s = t.createBiquadFilter();
    s.type = "lowpass", s.frequency.value = 540, s.Q.value = 1.4;
    const r = t.createOscillator();
    r.type = "sine", r.frequency.value = 0.07;
    const a = t.createGain();
    a.gain.value = 260, r.connect(a).connect(s.frequency), r.start(), this.oscillators.push(r);
    const o = t.createGain();
    o.gain.value = 0.14, s.connect(o).connect(e), n.forEach((l, c) => {
      const h = t.createOscillator();
      h.type = c % 2 === 0 ? "sine" : "triangle", h.frequency.value = l, h.detune.value = (c - 2.5) * 4.5;
      const u = t.createGain();
      u.gain.value = c < 2 ? 0.24 : 0.095, h.connect(u).connect(s), h.start(), this.oscillators.push(h), this.ambientNodes.push(u);
    }), this.ambientNodes.push(s, o, a);
  }
  buildWindLayer(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 5), n.loop = !0;
    const s = t.createBiquadFilter();
    s.type = "bandpass", s.frequency.value = 340, s.Q.value = 1.8;
    const r = t.createOscillator();
    r.frequency.value = 0.11;
    const a = t.createGain();
    a.gain.value = 170, r.connect(a).connect(s.frequency), r.start(), this.oscillators.push(r);
    const o = t.createGain();
    o.gain.value = 0.2, n.connect(s).connect(o).connect(e), n.start(), this.sources.push(n), this.ambientNodes.push(s, o, a);
  }
  buildWaterfallSpatial(t, e) {
    const n = t.createBufferSource();
    n.buffer = this.createPinkNoiseBuffer(t, 4), n.loop = !0;
    const s = t.createBiquadFilter();
    s.type = "lowpass", s.frequency.value = 1250;
    const r = t.createGain();
    r.gain.value = 0.42;
    try {
      const a = t.createPanner();
      a.panningModel = "HRTF", a.distanceModel = "inverse", a.refDistance = 9, a.maxDistance = 68, a.rolloffFactor = 1.25, a.positionX.value = -24, a.positionY.value = 1.5, a.positionZ.value = -50, n.connect(s).connect(r).connect(a).connect(e), this.waterfallPanner = a;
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
          const a = e.createGain();
          a.gain.setValueAtTime(1e-4, n), a.gain.linearRampToValueAtTime(0.06, n + 0.5), a.gain.exponentialRampToValueAtTime(1e-4, n + 1.65);
          const o = e.createStereoPanner?.();
          o ? (o.pan.value = Math.random() * 1.6 - 0.8, s.connect(r).connect(a).connect(o).connect(this.masterGain)) : s.connect(r).connect(a).connect(this.masterGain), s.start(n), s.stop(n + 1.75);
        } catch {
        }
        t();
      }, 9e3 + Math.random() * 12e3);
    };
    t();
  }
  updateListener(t, e, n, s, r) {
    if (!this.ctx || !this.initialized) return;
    const a = this.ctx.listener;
    try {
      if (a.positionX && (a.positionX.value = t, a.positionY.value = e, a.positionZ.value = n, a.forwardX.value = s, a.forwardY.value = 0, a.forwardZ.value = r, a.upX.value = 0, a.upY.value = 1, a.upZ.value = 0), this.waterfallPanner && this.waterfallGain) {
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
        const a = e.createGain();
        a.gain.setValueAtTime(1e-3, n), a.gain.linearRampToValueAtTime(0.32, n + s * 0.3), a.gain.exponentialRampToValueAtTime(1e-4, n + s), r.connect(a).connect(this.masterGain), r.start(n), r.stop(n + s + 0.05);
        const o = e.createBufferSource();
        o.buffer = this.createPinkNoiseBuffer(e, s);
        const l = e.createBiquadFilter();
        l.type = "bandpass", l.Q.value = 3, l.frequency.setValueAtTime(t ? 1800 : 180, n), l.frequency.exponentialRampToValueAtTime(t ? 240 : 2100, n + s * 0.85);
        const c = e.createGain();
        c.gain.setValueAtTime(1e-3, n), c.gain.linearRampToValueAtTime(0.38, n + s * 0.45), c.gain.exponentialRampToValueAtTime(1e-4, n + s), o.connect(l).connect(c).connect(this.masterGain), o.start(n), o.stop(n + s + 0.05);
      } catch {
      }
  }
  playChime(t = [523.25, 659.25, 783.99, 1046.5]) {
    if (!(!this.ctx || !this.masterGain || this.muted))
      try {
        const e = this.ctx, n = e.currentTime;
        t.forEach((s, r) => {
          const a = n + r * 0.085, o = e.createOscillator();
          o.type = "triangle", o.frequency.setValueAtTime(s, a);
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
const Hr = 1.72, Qm = 0.48, ts = { x: 0, y: 0.4, z: 16.5 };
class tg {
  islands = [];
  slabs = [];
  colliders = [];
  getIslandSurfaceY(t, e, n) {
    const s = e - t.x, r = n - t.z, a = Math.hypot(s, r);
    if (a > t.radius + 0.35) return null;
    const o = Math.min(1, a / t.radius), l = Math.cos(o * Math.PI * 0.5) * 0.35, c = t.heightOffset ? t.heightOffset(s, r, o) : 0;
    return t.y + l + c;
  }
  getSlabSurfaceY(t, e, n) {
    if (!t.active) return null;
    const s = e - t.cx, r = n - t.cz, a = Math.cos(-t.yaw), o = Math.sin(-t.yaw), l = s * a - r * o, c = s * o + r * a;
    if (Math.abs(l) > t.halfW + 0.32 || Math.abs(c) > t.halfL + 0.32) return null;
    const h = Math.max(0, Math.min(1, (t.halfL - c) / (t.halfL * 2)));
    return t.yStart + (t.yEnd - t.yStart) * h;
  }
  getGroundHeightAt(t, e, n) {
    let s = null;
    const r = 1.65;
    for (const a of this.islands) {
      const o = this.getIslandSurfaceY(a, t, e);
      o !== null && o <= n + r && (s === null || o > s) && (s = o);
    }
    for (const a of this.slabs) {
      const o = this.getSlabSurfaceY(a, t, e);
      o !== null && o <= n + r && (s === null || o > s) && (s = o);
    }
    return s;
  }
  step(t, e, n, s) {
    const r = Math.min(n, 0.05), l = e.sprint ? 10.6 : 6.2, c = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -c, d = -h, f = h, m = -c;
    let v = u * e.forward + f * e.right, g = d * e.forward + m * e.right;
    const p = Math.hypot(v, g);
    p > 1 && (v /= p, g /= p);
    const S = t.grounded ? 13.5 : 5.2, M = t.grounded ? 10.2 : 1.6;
    p > 0.01 ? (t.vx += (v * l - t.vx) * Math.min(1, S * r), t.vz += (g * l - t.vz) * Math.min(1, S * r)) : (t.vx -= t.vx * Math.min(1, M * r), t.vz -= t.vz * Math.min(1, M * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const _ = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - _ * r);
    let F = t.x + t.vx * r, C = t.z + t.vz * r, R = t.y + t.vy * r;
    for (const T of this.colliders) {
      if (R + Hr < T.minY || R > T.maxY) continue;
      const w = F - T.x, D = C - T.z, G = Math.hypot(w, D), k = T.radius + Qm;
      if (G < k)
        if (G > 1e-4) {
          const Y = w / G, et = D / G;
          F = T.x + Y * k, C = T.z + et * k;
        } else
          F = T.x + k;
    }
    const P = this.getGroundHeightAt(F, C, t.y);
    P !== null && R <= P + 0.08 && t.vy <= 0.1 ? (R = P, t.vy = 0, t.grounded = !0) : P !== null && t.grounded && R - P < 0.65 && t.vy <= 0 ? (R = P, t.vy = 0) : t.grounded = !1, t.x = F, t.y = R, t.z = C, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, s());
  }
}
const Pc = "pixelhaus_beyond_the_iris_v1", rn = ["frag-origin", "frag-archive", "frag-waterfall", "frag-workshop", "frag-astronaut"], Os = {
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
function eg() {
  if (typeof window > "u") return "medium";
  const i = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return i || t <= 4 || e <= 4 ? "medium" : "high";
}
function ng() {
  const i = {
    fragments: [],
    secretUnlocked: !1,
    secretSeen: !1,
    quality: eg(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(Pc);
    if (!t) return i;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((r) => rn.includes(r)))) : [], s = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : i.quality;
    return {
      fragments: n,
      secretUnlocked: !!(e.secretUnlocked || n.length >= rn.length),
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
function pi(i) {
  try {
    i.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(Pc, JSON.stringify(i));
  } catch {
  }
}
function Ee(i) {
  return String(i).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const $l = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>', Zl = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>', ig = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2"/><circle cx="5" cy="7" r="1.4"/><circle cx="19" cy="8" r="1.4"/><circle cx="7" cy="18" r="1.4"/><circle cx="18" cy="17" r="1.4"/><line x1="6.4" y1="7.8" x2="10.2" y2="10.6"/><line x1="13.8" y1="10.8" x2="17.6" y2="8.8"/><line x1="10.8" y1="13.7" x2="8.1" y2="16.9"/><line x1="13.5" y1="13.5" x2="16.8" y2="16.1"/></svg>', sg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>', Kl = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
function Jl(i) {
  const n = 2 * Math.PI * 8.5, s = n / 5, r = 2.6;
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: 5 }, (o, l) => {
    const c = l < i, h = -l * s;
    return `<circle cx="12" cy="12" r="${8.5}" fill="none" stroke="${c ? "#78DCE8" : "rgba(228,245,255,0.22)"}" stroke-width="${c ? "2.2" : "1.4"}" stroke-dasharray="${(s - r).toFixed(2)} ${n.toFixed(2)}" stroke-dashoffset="${h.toFixed(2)}" stroke-linecap="round"/>`;
  }).join("")}<circle cx="12" cy="12" r="2.2" fill="${i >= 5 ? "#FFE6A3" : "#E4F5FF"}"/></svg>`;
}
class rg {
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
  constructor(t, e, n, s, r, a, o) {
    this.callbacks = o, this.assetBase = a, this.currentQuality = n, this.currentMuted = s, this.isTouch = (window.matchMedia?.("(pointer: coarse)").matches ?? !1) || window.innerWidth <= 768;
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
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" aria-label="${s ? "Unmute audio" : "Mute audio"}">${s ? Zl : $l}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" aria-label="Iris fragments collected (${r} of ${rn.length})">
            ${Jl(r)}
            <span class="bti-frag-count">${r}/${rn.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" aria-label="Toggle celestial constellation map">${ig}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" aria-label="Open dream world settings">${sg}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${Kl}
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

      <button type="button" class="bti-look-hint ${this.isTouch ? "is-hidden" : ""}">
        Drag to look · Double-click to lock view
      </button>

      <div class="bti-controls-hint">
        <span><strong>WASD</strong> Move</span>
        <span><strong>Mouse</strong> Look</span>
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
            ${d.id !== "hidden-grotto" ? `<text x="${d.x}" y="${d.z + 11.5}" fill="rgba(228,245,255,0.78)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${Ee(d.label.replace("The ", ""))}</text>` : ""}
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
          <button type="button" class="bti-touch-btn bti-touch-btn--act" data-touch="interact">Act</button>
          <button type="button" class="bti-touch-btn" data-touch="jump">Jump</button>
          <button type="button" class="bti-touch-btn" data-touch="sprint">Run</button>
        </div>
      </div>

      <div class="bti-modal-wrap" hidden role="dialog" aria-modal="true">
        <div class="bti-modal">
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${Kl}</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `, t.appendChild(l), this.el = l, this.canvas = l.querySelector(".bti-canvas"), this.curtain = l.querySelector(".bti-curtain"), this.hudTop = l.querySelector(".bti-hud-top"), this.reticle = l.querySelector(".bti-reticle"), this.promptBtn = l.querySelector(".bti-prompt"), this.promptText = l.querySelector(".bti-prompt__text"), this.controlsHint = l.querySelector(".bti-controls-hint"), this.lookHint = l.querySelector(".bti-look-hint"), this.zoneLabel = l.querySelector(".bti-zone-label"), this.zoneTitle = l.querySelector(".bti-zone-label__title"), this.zoneSub = l.querySelector(".bti-zone-label__sub"), this.toastEl = l.querySelector(".bti-toast"), this.muteBtn = l.querySelector('[data-act="mute"]'), this.fragBtn = l.querySelector('[data-act="fragments"]'), this.settingsEl = l.querySelector(".bti-settings"), this.mapEl = l.querySelector(".bti-map"), this.mapPlayer = l.querySelector(".bti-map-player"), this.mapCone = l.querySelector(".bti-map-cone"), this.mapFragsGroup = l.querySelector(".bti-map-frags"), this.touchLayer = l.querySelector(".bti-touch"), this.joystick = l.querySelector(".bti-joystick"), this.joystickKnob = l.querySelector(".bti-joystick__knob"), this.modalWrap = l.querySelector(".bti-modal-wrap"), this.modalBody = l.querySelector(".bti-modal__body"), this.arrivalLayer = l.querySelector(".bti-arrival"), this.arrivalText = l.querySelector(".bti-arrival__text"), this.arrivalCanvas = l.querySelector(".bti-arrival__canvas"), l.querySelector('[data-act="wake"]').addEventListener("click", () => this.callbacks.onWakeUp()), this.muteBtn.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="mute-mirror"]')?.addEventListener("click", () => this.callbacks.onToggleMute()), l.querySelector('[data-act="map"]').addEventListener("click", () => this.toggleMap()), l.querySelector('[data-act="settings"]').addEventListener("click", () => this.toggleSettings()), l.querySelectorAll("[data-q]").forEach((d) => {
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
    }), this.promptBtn.addEventListener("click", () => this.callbacks.onInteract()), this.lookHint.addEventListener("click", () => this.callbacks.onRequestLook()), l.querySelector(".bti-modal__close").addEventListener("click", () => this.closeModal()), this.modalWrap.addEventListener("click", (d) => {
      d.target === this.modalWrap && this.closeModal();
    });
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
      const s = this.arrivalCanvas.width = window.innerWidth, r = this.arrivalCanvas.height = window.innerHeight, a = this.arrivalCanvas.getContext("2d");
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
        l = h, a.clearRect(0, 0, s, r);
        let d = 0;
        for (const f of o) {
          if (f.age += u, f.age >= f.life) continue;
          d++, f.x += f.vx * u, f.y += f.vy * u, f.vy -= 12 * u;
          const m = 1 - f.age / f.life;
          a.globalAlpha = m * 0.9, a.fillStyle = f.c, a.beginPath(), a.arc(f.x, f.y, f.r, 0, Math.PI * 2), a.fill();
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
    this.currentMuted = t, this.muteBtn.innerHTML = t ? Zl : $l, this.muteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio");
    const e = this.el.querySelector('[data-act="mute-mirror"]');
    e && (e.textContent = t ? "Muted" : "Enabled");
  }
  setQuality(t) {
    this.currentQuality = t, this.el.querySelectorAll("[data-q]").forEach((e) => {
      e.classList.toggle("is-on", e.getAttribute("data-q") === t);
    });
  }
  setFragmentCount(t, e) {
    this.fragBtn.innerHTML = `${Jl(t)}<span class="bti-frag-count">${t}/${rn.length}</span>`, this.fragBtn.setAttribute("aria-label", `Iris fragments collected (${t} of ${rn.length})`), this.fragBtn.onclick = () => this.showFragmentLog(e);
    const n = [
      { id: "frag-origin", x: -3.2, z: -3.8 },
      { id: "frag-archive", x: -49, z: -36.5 },
      { id: "frag-waterfall", x: -24, z: -57.5 },
      { id: "frag-workshop", x: 54.5, z: -26.5 },
      { id: "frag-astronaut", x: 46, z: -3.4 }
    ];
    this.mapFragsGroup.innerHTML = n.filter((s) => !e.includes(s.id)).map((s) => `<circle cx="${s.x}" cy="${s.z}" r="2.0" fill="#FFE6A3" opacity="0.92"/>`).join("");
  }
  setTargetInteractable(t) {
    const e = !!(t && !this.modalOpen);
    this.reticle.classList.toggle("is-active", e), this.promptBtn.hidden = !e, this.promptBtn.classList.toggle("is-visible", e), e && t && (this.promptText.textContent = t.prompt);
  }
  showZoneBanner(t) {
    !t || t.id === this.lastZoneId || (this.lastZoneId = t.id, this.zoneTitle.textContent = t.label, this.zoneSub.textContent = t.subtitle, this.zoneLabel.classList.add("is-visible"), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.zoneTimer = window.setTimeout(() => {
      this.zoneLabel.classList.remove("is-visible");
    }, 3200));
  }
  updateMap(t, e, n) {
    this.mapPlayer.setAttribute("cx", t.toFixed(1)), this.mapPlayer.setAttribute("cy", e.toFixed(1));
    const s = 0.52, r = 14, a = t + -Math.sin(n + s) * r, o = e + -Math.cos(n + s) * r, l = t + -Math.sin(n - s) * r, c = e + -Math.cos(n - s) * r;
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
    this.closePopovers(), this.modalBody.innerHTML = t, this.modalWrap.hidden = !1, this.modalOpen = !0, this.setTargetInteractable(null), this.callbacks.onModalToggle(!0);
  }
  closeModal() {
    this.modalOpen && (this.modalWrap.hidden = !0, this.modalOpen = !1, this.callbacks.onModalToggle(!1));
  }
  showFragmentLog(t) {
    const e = rn.map((n) => {
      const s = Os[n], r = t.includes(n);
      return `<div class="bti-list-item ${r ? "is-found" : ""}"><strong>${Ee(s.name)} ${r ? "— Collected" : ""}</strong><span>${r ? "Resonating inside the Unknown Gate." : Ee(s.clue)}</span></div>`;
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
      <h2>${Ee(e)} — ${Ee(n)}</h2>
      <p>Every path inside this dream world originates from <strong>${Ee(n)}</strong>. I design and build custom websites, interactive leaderboards, and creator platforms where visual atmosphere meets crisp engineering.</p>
      <div class="bti-list">
        <div class="bti-list-item"><strong>Tagline</strong><span>${Ee(t?.brand?.tagline ?? "Pixels That Hit Different.")}</span></div>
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
      <div class="bti-modal__eyebrow">Island 02 · The Archive · ${Ee(t.category)}</div>
      <h2>${Ee(t.title)}</h2>
      ${e ? `<img class="bti-modal__shot" src="${Ee(n)}" alt="${Ee(t.title)} preview">` : ""}
      <p>${Ee(t.description)}</p>
      <ul class="bti-tags">${(t.tags || []).map((s) => `<li>${Ee(s)}</li>`).join("")}</ul>
      <div class="bti-note"><strong>${Ee(t.badge ?? "Concept Project")}:</strong> Interactive demonstration showcase from dakshit.xyz.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${Ee(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website</a>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Return to Archive</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showWorkshopModal(t) {
    const e = (t?.services ?? []).map((s) => `<div class="bti-list-item"><strong>${Ee(s.num)} · ${Ee(s.title)}</strong><span>${Ee(s.short)}</span></div>`).join(""), n = (t?.techStack ?? []).map((s) => `<li>${Ee(s.name)}</li>`).join("");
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
      <div class="bti-note"><strong>Direct Delivery:</strong> No fake backend stores wishes. Your brief opens directly in your email client (<strong>${Ee(e)}</strong>) or copies cleanly to your clipboard.</div>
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
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${Ee(n)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${Ee(s)}</a> on Instagram.</p>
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
        ${e.map((n) => `<div class="bti-list-item"><strong>${Ee(Os[n].name)}</strong><span>${Ee(Os[n].clue)}</span></div>`).join("")}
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
      <div class="bti-note"><strong>— ${Ee(e)} (PixelhausGoat)</strong><br/>Pixels That Hit Different.</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay in the Sanctuary</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  dispose() {
    window.cancelAnimationFrame(this.arrivalRaf), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.el.remove();
  }
}
function uo(i, t, e, n) {
  const s = document.createElement("canvas");
  s.width = t, s.height = e;
  const r = s.getContext("2d"), a = r.createImageData(t, e), o = a.data, l = (h, u) => i[(u + e) % e * t + (h + t) % t];
  for (let h = 0; h < e; h++)
    for (let u = 0; u < t; u++) {
      const d = (l(u + 1, h) - l(u - 1, h)) * n, f = (l(u, h + 1) - l(u, h - 1)) * n, m = 1 / Math.hypot(d, f, 1), v = (h * t + u) * 4;
      o[v] = Math.round((-d * m * 0.5 + 0.5) * 255), o[v + 1] = Math.round((-f * m * 0.5 + 0.5) * 255), o[v + 2] = Math.round((m * 0.5 + 0.5) * 255), o[v + 3] = 255;
    }
  r.putImageData(a, 0, 0);
  const c = new Hn(s);
  return c.wrapS = 1e3, c.wrapT = 1e3, c.needsUpdate = !0, c;
}
function ag() {
  const t = document.createElement("canvas");
  t.width = 256, t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = 256, s.height = 256;
  const r = s.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256 * Math.PI * 2, m = u / 256 * Math.PI * 2, v = Math.sin(f * 14 + Math.sin(m * 2) * 1.4) * 0.45 + Math.sin(f * 29 - Math.cos(m * 3) * 0.9) * 0.25 + Math.sin(m * 7 + f * 5) * 0.12 + (Math.random() - 0.5) * 0.18, g = Math.max(0, Math.min(1, 0.5 + v * 0.5));
      o[u * 256 + d] = g;
      const p = Math.max(0, Math.sin(f * 3 + m * 2.1) * Math.cos(m * 4 - f) - 0.35), S = (u * 256 + d) * 4;
      n.data[S] = Math.round(30 + g * 36 - p * 12), n.data[S + 1] = Math.round(34 + g * 42 + p * 34), n.data[S + 2] = Math.round(38 + g * 36 + p * 18), n.data[S + 3] = 255;
      const M = Math.round(180 + (1 - g) * 68);
      a.data[S] = M, a.data[S + 1] = M, a.data[S + 2] = M, a.data[S + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new Hn(t);
  l.colorSpace = Ge, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 4);
  const c = new Hn(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 4);
  const h = uo(o, 256, 256, 3.8);
  return h.repeat.set(2, 4), { map: l, normalMap: h, roughnessMap: c };
}
function og() {
  const t = document.createElement("canvas");
  t.width = 256, t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = 256, s.height = 256;
  const r = s.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256 * Math.PI * 2, m = u / 256 * Math.PI * 2, v = Math.sin(m * 8 + Math.sin(f * 3) * 0.8) * 0.34 + Math.cos(f * 6 - m * 5) * 0.28 + Math.sin(f * 19 + m * 17) * 0.14 + (Math.random() - 0.5) * 0.14, g = Math.max(0, Math.min(1, 0.5 + v * 0.55));
      o[u * 256 + d] = g;
      const p = (u * 256 + d) * 4;
      n.data[p] = Math.round(12 + g * 26), n.data[p + 1] = Math.round(18 + g * 30), n.data[p + 2] = Math.round(28 + g * 38), n.data[p + 3] = 255;
      const S = Math.round(150 + (1 - g) * 86);
      a.data[p] = S, a.data[p + 1] = S, a.data[p + 2] = S, a.data[p + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new Hn(t);
  l.colorSpace = Ge, l.wrapS = l.wrapT = 1e3, l.repeat.set(3, 2);
  const c = new Hn(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(3, 2);
  const h = uo(o, 256, 256, 4.2);
  return h.repeat.set(3, 2), { map: l, normalMap: h, roughnessMap: c };
}
function lg() {
  const t = document.createElement("canvas");
  t.width = 256, t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = 256, s.height = 256;
  const r = s.getContext("2d"), a = r.createImageData(256, 256), o = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256 * Math.PI * 2, m = u / 256 * Math.PI * 2, v = Math.sin(f * 5 + Math.cos(m * 4)) * 0.3 + Math.cos(m * 9 - Math.sin(f * 6)) * 0.2 + (Math.random() - 0.5) * 0.32, g = Math.max(0, Math.min(1, 0.5 + v * 0.52));
      o[u * 256 + d] = g;
      const p = Math.random() > 0.996 ? 1 : 0, S = (u * 256 + d) * 4;
      n.data[S] = Math.round(4 + g * 10 + p * 45), n.data[S + 1] = Math.round(16 + g * 32 + p * 72), n.data[S + 2] = Math.round(12 + g * 20 + p * 64), n.data[S + 3] = 255;
      const M = Math.round(224 + (1 - g) * 30);
      a.data[S] = M, a.data[S + 1] = M, a.data[S + 2] = M, a.data[S + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(a, 0, 0);
  const l = new Hn(t);
  l.colorSpace = Ge, l.wrapS = l.wrapT = 1e3, l.repeat.set(6, 6);
  const c = new Hn(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(6, 6);
  const h = uo(o, 256, 256, 2.2);
  return h.repeat.set(6, 6), { map: l, normalMap: h, roughnessMap: c };
}
function cg(i) {
  return new Le({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: i.clone().normalize() },
      uDeepSpace: { value: new gt("#030609") },
      uMidnight: { value: new gt("#080F21") },
      uEmerald: { value: new gt("#123B2D") },
      uMoonlight: { value: new gt("#E4F5FF") },
      uCyan: { value: new gt("#78DCE8") },
      uLavender: { value: new gt("#8885C9") },
      uGold: { value: new gt("#FFE6A3") },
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
      uniform vec3 uLavender;
      uniform vec3 uGold;
      uniform float uFragmentRatio;
      uniform float uDesaturate;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        // Darkness-rich magical-realism night gradient
        vec3 col = mix(uDeepSpace, uMidnight, smoothstep(0.0, 0.45, h));
        col = mix(col, uDeepSpace * 0.72, smoothstep(0.62, 1.0, h));

        // Subtle emerald/midnight atmospheric horizon haze
        float horizonGlow = exp(-pow((dir.y - 0.03) * 5.8, 2.0));
        col += mix(uEmerald * 0.72, uMidnight * 1.15, 0.45) * horizonGlow * 0.52;
        col += uLavender * horizonGlow * (0.09 + uFragmentRatio * 0.08);

        // Delicate high-altitude nebula wisps (restrained, photographic)
        vec2 uvSky = dir.xz / (abs(dir.y) + 0.42);
        float neb1 = fbm(uvSky * 1.35 + vec2(uTime * 0.008, -uTime * 0.005));
        float neb2 = fbm(uvSky * 2.4 - vec2(uTime * 0.006, uTime * 0.01));
        float veil = smoothstep(0.46, 0.9, neb1) * smoothstep(0.04, 0.42, dir.y) * smoothstep(0.92, 0.34, dir.y);
        col += mix(uEmerald, uCyan, neb2) * veil * 0.14;
        col += uLavender * smoothstep(0.58, 0.94, neb2) * veil * 0.1;

        // Luminous moonlight & crescent planet halo
        float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonlight * pow(moonDot, 16.0) * (0.2 + uFragmentRatio * 0.14);
        col += uCyan * pow(moonDot, 5.5) * (0.08 + uFragmentRatio * 0.07);
        col += uGold * pow(moonDot, 22.0) * (0.04 + uFragmentRatio * 0.1);

        // Lower abyss fade matching atmospheric mist
        float below = smoothstep(0.02, -0.35, dir.y);
        col = mix(col, uDeepSpace, below * 0.85);

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum * 0.82), uDesaturate);

        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  });
}
function hg() {
  return new Le({
    transparent: !0,
    depthWrite: !1,
    fog: !1,
    uniforms: {
      uLightDir: { value: new b(0.66, 0.34, 0.66).normalize() },
      uLitColor: { value: new gt("#E4F5FF") },
      uAtmoColor: { value: new gt("#78DCE8") },
      uGoldTint: { value: new gt("#FFE6A3") },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform vec3 uLightDir;
      uniform vec3 uLitColor;
      uniform vec3 uAtmoColor;
      uniform vec3 uGoldTint;
      uniform float uFragmentRatio;
      uniform float uDesaturate;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewPos);
        vec3 l = normalize(uLightDir);

        float ndl = dot(n, l);
        float crescent = smoothstep(-0.08, 0.58, ndl);
        float bands = sin(vUv.y * 42.0 + sin(vUv.x * 9.0) * 1.6) * 0.08 + 0.92;
        float rim = pow(1.0 - max(dot(n, v), 0.0), 3.4);

        vec3 lit = mix(uLitColor, uGoldTint, uFragmentRatio * 0.38) * bands;
        vec3 darkSide = vec3(0.025, 0.045, 0.095);
        vec3 col = mix(darkSide, lit, crescent);
        col += uAtmoColor * rim * (0.38 + crescent * 0.48);

        float alpha = clamp(crescent * 0.94 + rim * 0.65 + 0.14, 0.0, 0.96);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function ug(i) {
  const t = [
    new se(0, 0, -100, 0),
    new se(0, 0, -100, 0),
    new se(0, 0, -100, 0),
    new se(0, 0, -100, 0)
  ];
  return new Le({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: i.clone().normalize() },
      uDeep: { value: new gt("#030609") },
      uShallow: { value: new gt("#0A1C26") },
      uCyan: { value: new gt("#78DCE8") },
      uMoon: { value: new gt("#E4F5FF") },
      uGold: { value: new gt("#FFE6A3") },
      uRipples: { value: t },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.055 + uTime * 0.65) * cos(p.z * 0.048 + uTime * 0.52) * 0.24;
        float w2 = sin((p.x + p.z) * 0.095 - uTime * 0.85) * 0.14;
        p.y += w1 + w2;
        vWave = w1 + w2;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime;
      uniform vec3 uMoonDir;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uCyan;
      uniform vec3 uMoon;
      uniform vec3 uGold;
      uniform vec4 uRipples[4];
      uniform float uDesaturate;
      varying vec3 vWorldPos;
      varying float vWave;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 uv = vWorldPos.xz * 0.068;
        float n1 = noise(uv + vec2(uTime * 0.055, uTime * 0.035));
        float n2 = noise(uv * 2.3 - vec2(uTime * 0.075, -uTime * 0.045));
        float caustic = smoothstep(0.7, 0.96, n1 * 0.55 + n2 * 0.45);

        float rippleSum = 0.0;
        for (int i = 0; i < 4; i++) {
          float age = uTime - uRipples[i].z;
          if (age > 0.0 && age < 4.5 && uRipples[i].w > 0.01) {
            float d = length(vWorldPos.xz - uRipples[i].xy);
            float ring = sin((d - age * 8.5) * 2.4) * exp(-pow(d - age * 8.5, 2.0) * 0.045);
            rippleSum += ring * (1.0 - age / 4.5) * uRipples[i].w;
          }
        }

        vec3 normal = normalize(vec3(
          (n1 - 0.5) * 0.2 + vWave * 0.12 + rippleSum * 0.35,
          1.0,
          (n2 - 0.5) * 0.2 + rippleSum * 0.35
        ));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.6);

        vec3 reflDir = reflect(-viewDir, normal);
        float moonSpec = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 56.0);
        float moonPath = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 9.0);

        vec3 col = mix(uDeep, uShallow, 0.35 + fresnel * 0.5);
        col = mix(col, uCyan * 0.46, fresnel * 0.34);
        col += uCyan * caustic * 0.14;
        col += uCyan * abs(rippleSum) * 0.42;
        col += uMoon * moonPath * 0.18;
        col += mix(uMoon, uGold, 0.25) * moonSpec * 1.15;

        float dist = length(vWorldPos.xz - cameraPosition.xz);
        float fog = smoothstep(82.0, 290.0, dist);
        col = mix(col, vec3(0.03, 0.055, 0.11), fog);

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 0.94);
      }
    `
    ),
    transparent: !0
  });
}
function dg() {
  return new Le({
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new b(0, 0, 0) },
      uBaseColor: { value: new gt("#06110D") },
      uMidColor: { value: new gt("#123B2D") },
      uTipColor: { value: new gt("#64A49A") },
      uMoonTip: { value: new gt("#BFE8EE") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime;
      uniform vec3 uPlayerPos;
      varying float vH;
      varying float vSeed;
      varying float vProx;
      attribute float aSeed;

      void main() {
        vH = uv.y;
        vSeed = aSeed;

        vec3 pos = position;
        vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);

        float wind = sin(uTime * 1.45 + instWorld.x * 0.36 + instWorld.z * 0.32 + aSeed * 6.28);
        float gust = cos(uTime * 0.62 + instWorld.z * 0.18);
        float bend = pow(uv.y, 1.65);
        pos.x += (wind * 0.18 + gust * 0.08) * bend;
        pos.z += (cos(uTime * 1.2 + instWorld.x * 0.34) * 0.11) * bend;

        vec2 toPlayer = instWorld.xz - uPlayerPos.xz;
        float pd = length(toPlayer);
        vProx = smoothstep(4.2, 0.6, pd) * step(abs(instWorld.y - uPlayerPos.y), 2.5);
        if (pd < 2.25 && abs(instWorld.y - uPlayerPos.y) < 2.2) {
          float push = (1.0 - pd / 2.25) * bend * 0.72;
          vec2 dir = normalize(toPlayer + vec2(0.0001));
          pos.x += dir.x * push;
          pos.z += dir.y * push;
          pos.y -= push * 0.28;
        }

        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform vec3 uBaseColor;
      uniform vec3 uMidColor;
      uniform vec3 uTipColor;
      uniform vec3 uMoonTip;
      uniform float uDesaturate;
      varying float vH;
      varying float vSeed;
      varying float vProx;

      void main() {
        vec3 tip = mix(uTipColor, uMoonTip, step(0.68, vSeed) * 0.7);
        vec3 col = mix(uBaseColor, uMidColor, smoothstep(0.0, 0.6, vH));
        col = mix(col, tip, smoothstep(0.58, 1.0, vH));
        col += tip * pow(vH, 3.0) * (0.1 + vProx * 0.26);

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  });
}
function fg() {
  return new Le({
    transparent: !0,
    depthWrite: !1,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new b(0, 0, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uDesaturate: { value: 0 },
      uCollapse: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime;
      uniform vec3 uPlayerPos;
      uniform float uPixelRatio;
      uniform float uCollapse;
      attribute vec3 aColor;
      attribute float aSeed;
      attribute float aSize;
      varying vec3 vColor;
      varying float vGlow;

      void main() {
        vColor = aColor;
        vec3 wp = position;
        float d = length(wp.xz - uPlayerPos.xz);
        float stepGlow = smoothstep(5.5, 0.9, d) * step(abs(wp.y - uPlayerPos.y), 2.8);
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aSeed * 23.0);
        vGlow = 0.46 + twinkle * 0.48 + stepGlow * 1.15;

        wp.y += sin(uTime * 1.2 + aSeed * 15.0) * 0.025;
        vec3 target = vec3(0.0, 10.0, -45.0);
        wp = mix(wp, target, uCollapse * uCollapse);

        vec4 mv = modelViewMatrix * vec4(wp, 1.0);
        float dist = max(1.2, -mv.z);
        gl_PointSize = clamp((aSize * (1.0 + stepGlow * 0.55) * 145.0 * uPixelRatio) / dist, 1.8, 22.0);
        gl_Position = projectionMatrix * mv;
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uDesaturate;
      varying vec3 vColor;
      varying float vGlow;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        // Soft photographic radial blossom glow with pinpoint bright heart
        float core = exp(-r * r * 38.0);
        float halo = exp(-r * r * 9.5) * 0.48;
        float alpha = clamp(core + halo, 0.0, 1.0);

        vec3 col = mix(vColor, vec3(1.0), core * 0.45) * vGlow;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha * 0.92);
      }
    `
    )
  });
}
function pg() {
  return new Le({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new gt("#78DCE8") },
      uMoon: { value: new gt("#E4F5FF") },
      uDeep: { value: new gt("#080F21") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime;
      uniform vec3 uCyan;
      uniform vec3 uMoon;
      uniform vec3 uDeep;
      uniform float uDesaturate;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 s1 = vec2(vUv.x * 7.5, vUv.y * 2.2 + uTime * 1.15);
        vec2 s2 = vec2(vUv.x * 13.0 + 2.1, vUv.y * 3.8 + uTime * 1.85);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.86, 1.0, vUv.y);
        float foamBot = smoothstep(0.32, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);

        vec3 col = mix(uDeep, uCyan * 0.78, smoothstep(0.22, 0.86, streak));
        col = mix(col, uMoon * 0.82, clamp(foamTop * 0.62 + foamBot * 0.48 + pow(streak, 3.0) * 0.22, 0.0, 0.8));

        float alpha = (0.3 + streak * 0.28 + foamTop * 0.16) * edgeFade * (1.0 - foamBot * 0.68);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function Ha(i = "#E4F5FF", t = "rgba(120,220,232,0)") {
  const e = document.createElement("canvas");
  e.width = 128, e.height = 128;
  const n = e.getContext("2d"), s = n.createRadialGradient(64, 64, 2, 64, 64, 64);
  s.addColorStop(0, i), s.addColorStop(0.26, i + "AA"), s.addColorStop(0.58, t), s.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = s, n.fillRect(0, 0, 128, 128);
  const r = new Hn(e);
  return r.needsUpdate = !0, r;
}
function On(i, t, e) {
  const n = document.createElement("canvas");
  n.width = i, n.height = t;
  const s = n.getContext("2d");
  e(s, i, t);
  const r = new Hn(n);
  return r.colorSpace = Ge, r.needsUpdate = !0, r;
}
function jl(i, t) {
  const e = new an(i, i * 0.85, 1.5, 40, 3);
  e.translate(0, -0.75, 0);
  const n = e.attributes.position;
  for (let s = 0; s < n.count; s++) {
    const r = n.getX(s), a = n.getY(s), o = n.getZ(s), l = Math.atan2(o, r), c = Math.hypot(r, o), h = Math.sin(l * 5 + t) * 0.065 + Math.cos(l * 9 - t * 1.4) * 0.038 + Math.sin(l * 13 + t * 0.7) * 0.018;
    if (c > 0.2 && (n.setX(s, r * (1 + h)), n.setZ(s, o * (1 + h))), a > -0.1) {
      const u = Math.min(1, c / i);
      n.setY(s, Math.cos(u * Math.PI * 0.5) * 0.35 + Math.sin(r * 0.22 + o * 0.18 + t) * 0.06 * u);
    }
  }
  return e.computeVertexNormals(), e;
}
function Ql(i, t, e) {
  const n = new ss(i * 0.88, t, 26, 7);
  n.rotateX(Math.PI), n.translate(0, -1.4 - t * 0.5, 0);
  const s = n.attributes.position;
  for (let r = 0; r < s.count; r++) {
    const a = s.getX(r), o = s.getY(r), l = s.getZ(r), c = Math.max(0, Math.min(1, (-o - 1.4) / t)), h = Math.atan2(l, a), u = (Math.sin(h * 4 + o * 0.32 + e) * 0.2 + Math.cos(h * 7 - o * 0.28 + e * 2.1) * 0.12 + Math.sin(h * 11 + e) * 0.05) * (1 - c * 0.58);
    s.setX(r, a * (1 + u)), s.setZ(r, l * (1 + u)), s.setY(r, o + Math.sin(c * Math.PI * 5 + e) * 0.48 * (1 - c));
  }
  return n.computeVertexNormals(), n;
}
function mg(i, t) {
  const e = new me(), n = t(new le({ color: "#1B222A", roughness: 0.38, metalness: 0.82 })), s = t(new le({ color: "#8FA4B4", roughness: 0.22, metalness: 0.92 })), r = t(new le({ color: "#0B0E13", roughness: 0.88, metalness: 0.06 })), a = t(new le({ color: "#1E1510", roughness: 0.85 })), o = i(new kn(0.42, 0.036, 10, 28)), l = i(new kn(0.385, 0.014, 8, 28)), c = i(new an(0.038, 0.038, 0.1, 10));
  c.rotateX(Math.PI / 2), [-0.58, 0.58].forEach((F) => {
    const C = new me();
    C.position.set(F, 0.42, 0), C.add(new it(o, r)), C.add(new it(l, s)), C.add(new it(c, s));
    for (let R = 0; R < 6; R++) {
      const P = new it(i(new an(5e-3, 5e-3, 0.76, 4)), s);
      P.rotation.z = R / 6 * Math.PI, C.add(P);
    }
    e.add(C);
  });
  const h = (F, C, R = 0.022, P = n) => {
    const T = new xc(F, C);
    e.add(new it(i(new fn(T, 2, R, 8, !1)), P));
  }, u = new b(-0.58, 0.42, 0), d = new b(0.58, 0.42, 0), f = new b(-0.1, 0.34, 0), m = new b(-0.26, 0.94, 0), v = new b(0.38, 0.96, 0), g = new b(0.43, 0.82, 0);
  h(u, f, 0.018), h(u, m, 0.016), h(f, m, 0.024), h(f, g, 0.026), h(m, v, 0.022), h(g, v, 0.026), h(g, d, 0.018, s);
  const p = new b(0.41, 1.12, 0);
  h(v, p, 0.018, s);
  const S = new bn([
    new b(0.35, 1.11, -0.26),
    new b(0.42, 1.13, -0.14),
    p,
    new b(0.42, 1.13, 0.14),
    new b(0.35, 1.11, 0.26)
  ]);
  e.add(new it(i(new fn(S, 14, 0.016, 7, !1)), s)), h(m, new b(-0.29, 1.06, 0), 0.016, s);
  const M = new it(i(new de(0.24, 0.048, 0.13)), a);
  M.position.set(-0.31, 1.07, 0), e.add(M);
  const _ = new it(
    i(new xn(0.048, 10, 8)),
    t(new Te({ color: "#FFE6A3" }))
  );
  return _.position.set(0.48, 0.99, 0), e.add(_), e;
}
function gg(i, t, e, n, s, r) {
  const a = new me(), o = new bn([
    new b(0, -0.35, 0),
    new b(Math.sin(t) * 0.45, i * 0.35, Math.cos(t) * 0.35),
    new b(-Math.cos(t) * 0.55, i * 0.7, Math.sin(t * 2) * 0.4),
    new b(Math.sin(t * 1.4) * 0.3, i, -Math.cos(t) * 0.2)
  ]);
  a.add(new it(s(new fn(o, 12, 0.34 + (i > 8 ? 0.18 : 0.06), 8, !1)), e));
  for (let c = 0; c < 4; c++) {
    const h = c / 4 * Math.PI * 2 + t, u = new bn([
      new b(Math.cos(h) * 0.2, 0.8, Math.sin(h) * 0.2),
      new b(Math.cos(h) * 0.85, 0.2, Math.sin(h) * 0.85),
      new b(Math.cos(h) * 1.5, -0.25, Math.sin(h) * 1.5)
    ]);
    a.add(new it(s(new fn(u, 6, 0.14, 6, !1)), e));
  }
  const l = r === "low" ? 6 : 11;
  for (let c = 0; c < 4; c++) {
    const h = c / 4 * Math.PI * 2 + t * 1.3, u = new b(Math.cos(h) * (1.8 + c % 2 * 0.7), i * (0.86 + c % 2 * 0.12), Math.sin(h) * (1.8 + c % 2 * 0.6)), d = new bn([
      new b(0, i * 0.68, 0),
      u.clone().multiplyScalar(0.55).setY(i * 0.82),
      u
    ]);
    a.add(new it(s(new fn(d, 6, 0.11, 5, !1)), e));
  }
  for (let c = 0; c < l; c++) {
    const h = c / l * Math.PI * 2 + t, u = 0.6 + c % 3 * 1.05, d = new it(s(new Jr(1.15 + c % 2 * 0.45, 1)), n);
    d.position.set(Math.cos(h) * u, i * 0.94 + Math.sin(c * 2.1 + t) * 0.85, Math.sin(h) * u), d.scale.set(1.3, 0.72, 1.15), a.add(d);
  }
  return a;
}
function vg(i, t, e, n, s = "./") {
  const r = new me(), a = [], o = [], l = [], c = [], h = [], u = [], d = [], f = (x) => (h.push(x), x), m = (x) => (u.push(x), x), v = (x) => (d.push(x), x), g = ag(), p = og(), S = lg();
  [g, p, S].forEach((x) => {
    f(x.map), f(x.normalMap), f(x.roughnessMap);
  });
  const M = new b(0.32, 0.34, -0.88).normalize(), _ = v(cg(M)), F = v(hg()), C = v(ug(M)), R = v(dg()), P = v(fg()), T = v(pg()), w = f(Ha("#E4F5FF", "rgba(120,220,232,0)")), D = f(Ha("#FFE6A3", "rgba(255,230,163,0)")), G = f(Ha("#78DCE8", "rgba(120,220,232,0)")), k = v(
    new le({
      color: "#FFFFFF",
      map: p.map,
      normalMap: p.normalMap,
      normalScale: new at(1.2, 1.2),
      roughnessMap: p.roughnessMap,
      roughness: 0.9,
      metalness: 0.08
    })
  ), Y = v(
    new le({
      color: "#466D5E",
      map: S.map,
      normalMap: S.normalMap,
      normalScale: new at(0.85, 0.85),
      roughnessMap: S.roughnessMap,
      roughness: 0.98,
      metalness: 0
    })
  ), et = v(
    new le({
      color: "#768B82",
      emissive: "#0C1B17",
      emissiveIntensity: 0.32,
      map: g.map,
      normalMap: g.normalMap,
      normalScale: new at(1.4, 1.4),
      roughnessMap: g.roughnessMap,
      roughness: 0.92,
      metalness: 0.04
    })
  ), $ = v(
    new le({
      color: "#1D5241",
      emissive: "#0B2620",
      emissiveIntensity: 0.45,
      roughness: 0.88,
      metalness: 0.02
    })
  ), st = v(
    new le({
      color: "#19242D",
      emissive: "#0B1D24",
      emissiveIntensity: 0.22,
      roughness: 0.88,
      metalness: 0.1
    })
  ), q = v(
    new le({
      color: "#78DCE8",
      emissive: "#78DCE8",
      emissiveIntensity: 1.25,
      roughness: 0.25
    })
  ), ct = v(
    new le({
      color: "#0D131A",
      roughness: 0.36,
      metalness: 0.82
    })
  ), wt = new km("#8EC0D8", "#0D261E", 0.95);
  r.add(wt);
  const Mt = new Xl("#DCEEFF", 1.42);
  Mt.position.set(42, 68, -125), t === "high" && (Mt.castShadow = !0, Mt.shadow.mapSize.set(1024, 1024), Mt.shadow.camera.near = 20, Mt.shadow.camera.far = 260, Mt.shadow.camera.left = -80, Mt.shadow.camera.right = 80, Mt.shadow.camera.top = 80, Mt.shadow.camera.bottom = -80, Mt.shadow.bias = -5e-4), r.add(Mt);
  const Wt = new Xl("#1B5240", 0.45);
  Wt.position.set(55, 18, 60), r.add(Wt);
  const he = new it(m(new xn(360, 32, 24)), _);
  r.add(he);
  const K = new it(m(new xn(38, 40, 32)), F);
  K.position.copy(M.clone().multiplyScalar(248)).add(new b(-4, 22, 0)), r.add(K);
  const ot = new ti(
    v(
      new zn({
        map: w,
        color: "#78DCE8",
        transparent: !0,
        opacity: 0.18,
        depthWrite: !1,
        fog: !1,
        blending: 2
      })
    )
  );
  ot.position.copy(K.position), ot.scale.set(172, 172, 1), r.add(ot);
  const Tt = t === "low" ? 950 : t === "medium" ? 1650 : 2500, ht = new Float32Array(Tt * 3), Dt = new Float32Array(Tt * 3), zt = new Float32Array(Tt * 3), Xt = [
    new gt("#E4F5FF"),
    new gt("#FFE6A3"),
    new gt("#78DCE8"),
    new gt("#8885C9")
  ];
  for (let x = 0; x < Tt; x++) {
    const L = Math.random() * Math.PI * 2, O = Math.acos(Math.random() * 0.88 + 0.08), Z = 235 + Math.random() * 92, tt = Z * Math.sin(O) * Math.cos(L), xt = Z * Math.cos(O) + 12, It = Z * Math.sin(O) * Math.sin(L);
    ht[x * 3] = Dt[x * 3] = tt, ht[x * 3 + 1] = Dt[x * 3 + 1] = xt, ht[x * 3 + 2] = Dt[x * 3 + 2] = It;
    const Et = Xt[x % Xt.length];
    zt[x * 3] = Et.r, zt[x * 3 + 1] = Et.g, zt[x * 3 + 2] = Et.b;
  }
  const fe = m(new Me());
  fe.setAttribute("position", new Ce(ht, 3)), fe.setAttribute("color", new Ce(zt, 3));
  const Jt = new As(
    fe,
    v(
      new Ls({
        size: 1.5,
        map: w,
        vertexColors: !0,
        transparent: !0,
        opacity: 0.88,
        depthWrite: !1,
        fog: !1,
        blending: 2
      })
    )
  );
  r.add(Jt);
  const _e = new me();
  _e.position.set(18, 86, -68), _e.rotation.x = 0.72;
  const B = [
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
  ], $e = v(new Ya({ color: "#78DCE8", transparent: !0, opacity: 0.28, fog: !1 }));
  _e.add(new Il(m(new Me().setFromPoints(B)), $e)), _e.add(
    new As(
      m(new Me().setFromPoints(B)),
      v(new Ls({ size: 2.1, map: G, color: "#E4F5FF", transparent: !0, opacity: 0.8, depthWrite: !1, fog: !1, blending: 2 }))
    )
  ), r.add(_e);
  const Yt = [];
  for (let x = 0; x < 24; x++) {
    const L = x / 24, O = Math.cos(L * Math.PI * 2) * 26, Z = Math.sin(L * Math.PI * 2) * 9.5 * (1 - 0.16 * Math.abs(Math.cos(L * Math.PI * 2))), tt = (x + 1) / 24, xt = Math.cos(tt * Math.PI * 2) * 26, It = Math.sin(tt * Math.PI * 2) * 9.5 * (1 - 0.16 * Math.abs(Math.cos(tt * Math.PI * 2)));
    Yt.push(new b(O, Z, 0), new b(xt, It, 0));
  }
  for (let x = 0; x < 16; x++) {
    const L = x / 16 * Math.PI * 2, O = (x + 1) / 16 * Math.PI * 2;
    Yt.push(
      new b(Math.cos(L) * 6.5, Math.sin(L) * 6.5, 0),
      new b(Math.cos(O) * 6.5, Math.sin(O) * 6.5, 0)
    );
  }
  const Zt = v(new Ya({ color: "#FFE6A3", transparent: !0, opacity: 0, fog: !1 })), Ft = new me();
  Ft.position.set(14, 72, -135), Ft.add(new Il(m(new Me().setFromPoints(Yt)), Zt)), r.add(Ft);
  const pe = [];
  for (let x = 0; x < 3; x++) {
    const L = new it(
      m(new an(0.02, 0.2, 16, 6)),
      v(new Te({ color: x === 1 ? "#FFE6A3" : "#E4F5FF", transparent: !0, opacity: 0, depthWrite: !1, fog: !1, blending: 2 }))
    );
    L.rotation.z = Math.PI * 0.36, r.add(L), pe.push({ mesh: L, vel: new b(-44, -14, -10), timer: -1, delay: 4.5 + x * 6.5 });
  }
  const Lt = new me();
  Lt.position.set(92, 34, -210);
  const A = v(new Te({ color: "#CFE0EC", transparent: !0, opacity: 0.08, fog: !0 }));
  Lt.add(new it(m(new xn(28, 28, 22)), A));
  const y = f(
    On(512, 512, (x, L, O) => {
      const Z = L / 2, tt = O / 2, xt = x.createRadialGradient(Z, tt, 24, Z, tt, 250);
      xt.addColorStop(0, "rgba(3,6,9,0.96)"), xt.addColorStop(0.24, "rgba(5,16,14,0.88)"), xt.addColorStop(0.36, "rgba(28,118,86,0.55)"), xt.addColorStop(0.62, "rgba(18,59,45,0.42)"), xt.addColorStop(0.86, "rgba(8,15,33,0.16)"), xt.addColorStop(1, "rgba(3,6,9,0)"), x.fillStyle = xt, x.fillRect(0, 0, L, O), x.strokeStyle = "rgba(120,220,232,0.22)", x.lineWidth = 2;
      for (let It = 0; It < 72; It++) {
        const Et = It / 72 * Math.PI * 2;
        x.beginPath(), x.moveTo(Z + Math.cos(Et) * 60, tt + Math.sin(Et) * 60), x.lineTo(Z + Math.cos(Et) * (175 + Math.sin(It * 3) * 28), tt + Math.sin(Et) * (175 + Math.sin(It * 3) * 28)), x.stroke();
      }
    })
  ), z = v(new Te({ map: y, transparent: !0, opacity: 0.14, fog: !0, depthWrite: !1 })), Q = new it(m(new Ns(18.5, 36)), z);
  Q.position.z = 26.8, Lt.add(Q), r.add(Lt);
  const nt = new it(m(new un(760, 760, 72, 72)), C);
  nt.rotation.x = -Math.PI / 2, nt.position.y = -24, r.add(nt);
  for (let x = 0; x < 38; x++) {
    const L = x / 38 * Math.PI * 2, O = 212 + x % 3 * 30, Z = 38 + Math.sin(x * 2.1) * 16 + x % 4 * 8, tt = 46 + x % 3 * 24, xt = new it(
      m(new ss(tt, Z, 8)),
      v(new le({ color: x % 2 ? "#0B1626" : "#0D1C22", emissive: "#050B14", emissiveIntensity: 0.25, roughness: 1, transparent: !0, opacity: 0.85, flatShading: !0 }))
    );
    xt.scale.set(1.5, 0.72, 0.92), xt.position.set(Math.cos(L) * O, -24 + Z * 0.25, Math.sin(L) * O), xt.rotation.y = L + Math.PI * 0.5, r.add(xt);
  }
  [
    { x: -102, y: 18, z: -138, s: 1.45 },
    { x: 108, y: 24, z: -148, s: 1.28 }
  ].forEach((x, L) => {
    const O = new me();
    O.position.set(x.x, x.y, x.z);
    const Z = new it(m(jl(14 * x.s, L + 12)), Y), tt = new it(m(Ql(14 * x.s, 28 * x.s, L + 19)), k), xt = new it(m(new un(3.8 * x.s, 46)), T);
    xt.position.set(0, -23, 12 * x.s), xt.lookAt(0, -23, 0), O.add(Z, tt, xt), r.add(O);
  });
  const J = f(
    On(256, 256, (x, L, O) => {
      const Z = x.createRadialGradient(L / 2, O / 2, 16, L / 2, O / 2, L / 2);
      Z.addColorStop(0, "rgba(136,168,196,0.34)"), Z.addColorStop(0.48, "rgba(20,42,58,0.22)"), Z.addColorStop(0.78, "rgba(8,15,33,0.12)"), Z.addColorStop(1, "rgba(3,6,9,0)"), x.fillStyle = Z, x.fillRect(0, 0, L, O);
    })
  ), Pt = [], ft = t === "low" ? 32 : t === "medium" ? 56 : 82;
  for (let x = 0; x < ft; x++) {
    const L = v(
      new zn({
        map: J,
        color: x % 4 === 0 ? "#78DCE8" : x % 3 === 0 ? "#8885C9" : "#B7D5E8",
        transparent: !0,
        opacity: 0.24 + Math.random() * 0.2,
        depthWrite: !1
      })
    ), O = new ti(L), Z = (Math.random() - 0.5) * 260, tt = -11.5 - Math.random() * 10, xt = -30 + (Math.random() - 0.5) * 260, It = 34 + Math.random() * 46;
    O.position.set(Z, tt, xt), O.scale.set(It * 1.45, It * 0.5, 1), r.add(O), Pt.push({ sprite: O, baseX: Z, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }
  const _t = new me();
  _t.position.set(-72, -16.5, -88), _t.rotation.set(-0.22, 0.55, 0.08);
  const $t = v(new le({ color: "#0E1924", roughness: 0.96, metalness: 0.06 })), rt = new it(m(new xn(11, 20, 16)), $t);
  rt.scale.set(1, 0.65, 1.35);
  const yt = new it(m(new ss(2.6, 8, 6)), $t);
  yt.position.set(0, 6.2, 1.5), yt.rotation.x = 0.2;
  const Ut = new it(m(new de(11, 2.2, 2.8)), $t);
  Ut.position.set(0, 4.8, -3.5);
  const Nt = new it(m(new xn(17, 16, 12)), $t);
  Nt.scale.set(1.5, 0.45, 0.95), Nt.position.set(0, -3.5, -18);
  const St = new ti(v(new zn({ map: w, color: "#78DCE8", transparent: !0, opacity: 0.12, depthWrite: !1 })));
  St.position.set(0, 8, -2), St.scale.set(42, 22, 1), _t.add(rt, yt, Ut, Nt, St), r.add(_t);
  const kt = (x, L, O) => {
    a.push(x);
    const Z = new me();
    Z.position.set(x.x, x.y, x.z);
    const tt = new it(m(jl(x.radius, O)), Y);
    tt.receiveShadow = t === "high", Z.add(tt);
    const xt = new it(m(Ql(x.radius, L, O)), k);
    Z.add(xt);
    const It = Math.max(4, Math.min(12, Math.floor(x.radius * 0.55)));
    for (let Et = 0; Et < It; Et++) {
      const ee = Et / It * Math.PI * 2 + O * 1.3, Se = x.radius * (0.55 + Math.random() * 0.3), Ne = 2.8 + Math.random() * 5.8, W = new bn([
        new b(Math.cos(ee) * Se, -1.1, Math.sin(ee) * Se),
        new b(Math.cos(ee) * (Se * 0.92), -1.1 - Ne * 0.5, Math.sin(ee) * (Se * 0.92)),
        new b(Math.cos(ee + 0.08) * (Se * 0.85), -1.1 - Ne, Math.sin(ee + 0.08) * (Se * 0.85))
      ]);
      Z.add(new it(m(new fn(W, 6, 0.075 + Math.random() * 0.06, 5, !1)), $));
    }
    for (let Et = 0; Et < 3; Et++) {
      const ee = Et / 3 * Math.PI * 2 + O, Se = new it(
        m(new ei(0.48 + Et % 2 * 0.25, 0)),
        v(new Te({ color: x.color, transparent: !0, opacity: 0.48 }))
      );
      Se.position.set(Math.cos(ee) * x.radius * 0.55, -2.8 - Et % 2 * 1.5, Math.sin(ee) * x.radius * 0.55), Se.scale.set(0.55, 1.8, 0.55), Z.add(Se);
    }
    return r.add(Z), Z;
  }, Gt = (x, L, O, Z, tt, xt, It, Et = 3.2, ee = !0, Se = "#1B2834") => {
    const Ne = tt - L, W = It - Z, we = Math.hypot(Ne, W), Re = (L + tt) * 0.5, Ze = (Z + It) * 0.5, be = (O + xt) * 0.5, ke = Math.atan2(-Ne, -W), Sn = { id: x, cx: Re, cz: Ze, halfW: Et * 0.5, halfL: we * 0.5, yaw: ke, yStart: O, yEnd: xt, active: ee };
    o.push(Sn);
    const hr = Math.atan2(xt - O, we), oi = v(
      new le({
        color: Se,
        emissive: "#102A33",
        emissiveIntensity: 0.28,
        roughness: 0.65,
        metalness: 0.22,
        transparent: !ee,
        opacity: ee ? 1 : 0
      })
    ), wn = new it(m(new de(Et, 0.42, we + 0.35)), oi);
    wn.position.set(Re, be - 0.21, Ze), wn.rotation.order = "YXZ", wn.rotation.y = ke, wn.rotation.x = hr, r.add(wn);
    const Lo = new it(
      m(new de(Et + 0.06, 0.05, we * 0.86)),
      v(new Te({ color: "#78DCE8", transparent: !0, opacity: ee ? 0.36 : 0.06 }))
    );
    return Lo.position.y = 0.22, wn.add(Lo), { mesh: wn, slab: Sn };
  }, jt = (x, L, O, Z, tt, xt, It, Et, ee = 3.2) => {
    for (let Se = 0; Se < Et; Se++) {
      const Ne = Se / Et, W = (Se + 0.86) / Et;
      Gt(
        `${x}-${Se}`,
        L + (tt - L) * Ne,
        O + (xt - O) * Ne,
        Z + (It - Z) * Ne,
        L + (tt - L) * W,
        O + (xt - O) * W,
        Z + (It - Z) * W,
        ee
      );
    }
  };
  kt(
    { id: "origin", label: "The Origin", subtitle: "Identity & Ancient Tree", x: 0, y: 0, z: 0, radius: 22, color: "#78DCE8" },
    18,
    1.1
  );
  for (let x = 0; x < 9; x++) {
    const L = 15.2 - x * 1.65, O = Math.sin(x * 0.55) * 0.55, Z = new it(m(new an(1.05, 1.22, 0.14, 14)), st);
    if (Z.position.set(O, 0.34, L), r.add(Z), x % 2 === 1) {
      const tt = x % 4 === 1 ? -2.35 : 2.35, xt = x === 5 ? "#FFE6A3" : "#E4F5FF", It = new it(
        m(new xn(0.11, 12, 10)),
        v(new Te({ color: xt }))
      );
      It.position.set(O + tt, 0.9, L);
      const Et = new ti(
        v(new zn({ map: x === 5 ? D : w, transparent: !0, opacity: 0.65, depthWrite: !1, blending: 2 }))
      );
      Et.position.copy(It.position), Et.scale.set(0.95, 0.95, 1), r.add(It, Et);
      const ee = new it(m(new an(0.03, 0.048, 0.62, 6)), ct);
      ee.position.set(O + tt, 0.55, L), r.add(ee);
    }
  }
  [
    { x: -5.8, z: 12.2, h: 7.4, s: 1.2 },
    { x: 5.9, z: 11.4, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 }
  ].forEach((x) => {
    const L = gg(x.h, x.s, et, $, m, t);
    L.position.set(x.x, 0.25, x.z), r.add(L);
  });
  const ut = mg(m, v);
  ut.position.set(-3.35, 0.28, 11.45), ut.rotation.set(0.22, 0.56, -0.05), r.add(ut);
  const X = new Rs("#FFE6A3", 1.45, 7, 1.8);
  X.position.set(-2.95, 1.35, 12.1), r.add(X);
  const j = new me();
  j.position.set(3.4, 0.28, 9.8), j.rotation.y = -0.34;
  const vt = v(new le({ color: "#26211E", roughness: 0.92 })), pt = new it(m(new de(0.14, 1.42, 0.14)), vt);
  pt.position.set(0, 0.71, -0.14), j.add(pt);
  const Vt = f(
    On(512, 256, (x, L, O) => {
      x.fillStyle = "#090E14", x.fillRect(0, 0, L, O), x.strokeStyle = "rgba(228,245,255,0.28)", x.lineWidth = 3, x.strokeRect(12, 12, L - 24, O - 24), x.fillStyle = "rgba(228,245,255,0.92)", x.font = "500 29px Georgia, serif", x.textAlign = "center", x.fillText("Welcome to the world", L / 2, 108), x.fillStyle = "rgba(255,230,163,0.92)", x.fillText("behind my eyes.", L / 2, 158);
    })
  ), ye = new it(
    m(new de(2.5, 1.12, 0.1)),
    v(new le({ map: Vt, emissive: "#78DCE8", emissiveMap: Vt, emissiveIntensity: 0.18, roughness: 0.82 }))
  );
  ye.position.set(0, 1.78, 0), j.add(ye), r.add(j);
  const xe = new me();
  xe.position.set(0, 0.22, -2.5);
  const re = new bn([
    new b(0, -0.6, 0),
    new b(0.42, 3, 0.28),
    new b(-0.32, 6.8, -0.2),
    new b(0.18, 9.6, 0.1)
  ]), je = new it(m(new fn(re, 22, 1.42, 14, !1)), et);
  je.castShadow = t === "high", xe.add(je), l.push({ x: 0, z: -2.5, radius: 1.75, minY: 0, maxY: 13 });
  for (let x = 0; x < 7; x++) {
    const L = x / 7 * Math.PI * 2, O = new bn([
      new b(Math.cos(L) * 0.9, 1.65, Math.sin(L) * 0.9),
      new b(Math.cos(L) * 3.4, 0.42, Math.sin(L) * 3.4),
      new b(Math.cos(L) * 5.6, -0.5, Math.sin(L) * 5.6)
    ]);
    xe.add(new it(m(new fn(O, 10, 0.42, 8, !1)), et));
    const Z = new bn([
      new b(Math.cos(L) * 0.35, 7.6, Math.sin(L) * 0.35),
      new b(Math.cos(L) * 2.8, 9.6 + x % 2 * 0.8, Math.sin(L) * 2.8),
      new b(Math.cos(L) * 4.6, 11.4 + x % 3 * 0.5, Math.sin(L) * 4.6)
    ]);
    xe.add(new it(m(new fn(Z, 10, 0.24, 7, !1)), et));
  }
  for (let x = 0; x < 4; x++) {
    const L = x / 4 * Math.PI * 2, O = new ti(
      v(new zn({ map: x % 2 ? D : G, transparent: !0, opacity: 0.24, depthWrite: !1, blending: 2 }))
    );
    O.position.set(Math.cos(L) * 3.4, 10.6 + x % 2 * 1, Math.sin(L) * 3.4), O.scale.set(11, 7, 1), xe.add(O);
  }
  const ln = t === "low" ? 160 : t === "medium" ? 280 : 380, qs = m(new Jr(1.05, 1)), Ys = v(new le({ color: "#FFFFFF", emissive: "#0B2820", emissiveIntensity: 0.42, roughness: 0.88, metalness: 0.02, transparent: !0, opacity: 0.9 })), Qe = new Rl(qs, Ys, ln), tn = new Pe(), Rn = new gt(), hs = ["#123B2D", "#194D3D", "#23594A", "#2B625D"];
  for (let x = 0; x < ln; x++) {
    const L = Math.random() * Math.PI * 2, O = Math.pow(Math.random(), 0.72) * 8.6, Z = 9.4 + Math.cos(O / 9.2 * Math.PI * 0.5) * 4.6 + (Math.random() - 0.5) * 2.4;
    tn.position.set(Math.cos(L) * O, Z, Math.sin(L) * O);
    const tt = 0.72 + Math.random() * 1.08;
    tn.scale.set(tt * 1.38, tt * 0.8, tt), tn.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), tn.updateMatrix(), Qe.setMatrixAt(x, tn.matrix), Rn.set(hs[x % hs.length]), Qe.setColorAt(x, Rn);
  }
  Qe.instanceMatrix.needsUpdate = !0, Qe.instanceColor && (Qe.instanceColor.needsUpdate = !0), xe.add(Qe);
  const Wn = t === "low" ? 180 : t === "medium" ? 420 : 720, ii = new Float32Array(Wn * 3), Pn = new Float32Array(Wn * 3), us = [new gt("#E4F5FF"), new gt("#FFE6A3"), new gt("#78DCE8")];
  for (let x = 0; x < Wn; x++) {
    const L = Math.random() * Math.PI * 2, O = 1.6 + Math.random() * 8.4;
    ii[x * 3] = Math.cos(L) * O, ii[x * 3 + 1] = 4.6 + Math.random() * 8.8, ii[x * 3 + 2] = Math.sin(L) * O;
    const Z = us[x % us.length];
    Pn[x * 3] = Z.r, Pn[x * 3 + 1] = Z.g, Pn[x * 3 + 2] = Z.b;
  }
  const yi = m(new Me());
  yi.setAttribute("position", new Ce(ii, 3)), yi.setAttribute("color", new Ce(Pn, 3));
  const $s = new As(
    yi,
    v(new Ls({ size: 0.42, map: w, vertexColors: !0, transparent: !0, opacity: 0.9, depthWrite: !1, blending: 2 }))
  );
  xe.add($s);
  const Si = new Rs("#78DCE8", 2.4, 28, 1.5);
  Si.position.set(0, 6.2, 1.8), xe.add(Si), r.add(xe), c.push({
    id: "origin-tree",
    label: "The Ancient Tree",
    prompt: "Commune with The Origin",
    x: 0,
    y: 1.8,
    z: 1.5,
    radius: 6.2,
    type: "origin-tree",
    active: !0
  });
  const si = new me();
  si.position.set(-11.2, 0.3, -1.8), si.rotation.y = 0.85;
  const E = new it(m(new de(3.8, 5.2, 0.32)), ct);
  E.position.y = 2.6, si.add(E);
  const U = f(
    On(512, 768, (x, L, O) => {
      const Z = x.createLinearGradient(0, 0, 0, O);
      Z.addColorStop(0, "#100816"), Z.addColorStop(0.36, "#5A223A"), Z.addColorStop(0.68, "#D68948"), Z.addColorStop(1, "#1A0B14"), x.fillStyle = Z, x.fillRect(0, 0, L, O);
      const tt = x.createRadialGradient(L / 2, O * 0.44, 24, L / 2, O * 0.44, 155);
      tt.addColorStop(0, "#FFF6D6"), tt.addColorStop(0.38, "rgba(255,190,115,0.62)"), tt.addColorStop(1, "rgba(214,137,72,0)"), x.fillStyle = tt, x.beginPath(), x.arc(L / 2, O * 0.44, 155, 0, Math.PI * 2), x.fill(), x.fillStyle = "#FFE6A3", x.beginPath(), x.arc(L / 2, O * 0.44, 52, 0, Math.PI * 2), x.fill(), x.fillStyle = "#180814", x.fillRect(0, O * 0.68, L, O * 0.32);
    })
  ), V = new it(m(new un(3.25, 4.6)), v(new Te({ map: U })));
  V.position.set(0, 2.6, 0.18), si.add(V), r.add(si), c.push({
    id: "alt-mirror",
    label: "The Inverse Mirror",
    prompt: "Peer into the alternate sky",
    x: -11.2,
    y: 1.8,
    z: -1.8,
    radius: 4.6,
    type: "mirror",
    active: !0
  }), kt(
    { id: "archive", label: "The Archive", subtitle: "Projects & Portals", x: -42, y: 3.5, z: -24, radius: 16.5, color: "#8885C9" },
    15,
    2.4
  ), jt("br-origin-archive", -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);
  const H = i?.projects ?? [], N = new zm();
  H.forEach((x, L) => {
    const O = Math.max(H.length - 1, 1), Z = Math.PI * 0.16 + L / O * Math.PI * 0.68, tt = -42 - Math.cos(Z) * 9.8, xt = -24 - Math.sin(Z) * 9.2, It = 5.8 + L % 2 * 0.45, Et = new me();
    Et.position.set(tt, It, xt), Et.lookAt(-42, It, -24);
    const ee = x.accent || "#78DCE8";
    Et.add(
      new it(
        m(new de(5.6, 3.6, 0.28)),
        v(new le({ color: "#0B111C", emissive: ee, emissiveIntensity: 0.22, roughness: 0.35, metalness: 0.78 }))
      )
    );
    const Se = v(new Te({ color: "#101829" })), Ne = x.desktopWebp || x.desktopFallback;
    if (Ne) {
      const be = Ne.startsWith("http") ? Ne : `${s}${Ne}`;
      N.load(
        be,
        (ke) => {
          ke.colorSpace = Ge, Se.map = ke, Se.color.set("#FFFFFF"), Se.needsUpdate = !0, h.push(ke);
        },
        void 0,
        () => {
        }
      );
    }
    const W = new it(m(new un(5.1, 3.1)), Se);
    W.position.z = 0.16, Et.add(W);
    const we = f(
      On(512, 96, (be, ke, Sn) => {
        be.fillStyle = "#070D19", be.fillRect(0, 0, ke, Sn), be.strokeStyle = ee, be.lineWidth = 4, be.strokeRect(4, 4, ke - 8, Sn - 8), be.fillStyle = "#E4F5FF", be.font = '700 32px "Space Grotesk", sans-serif', be.textAlign = "center", be.fillText(x.title, ke / 2, 58);
      })
    ), Re = new it(m(new un(3.8, 0.72)), v(new Te({ map: we })));
    Re.position.set(0, -2.35, 0.16), Et.add(Re);
    const Ze = new it(m(new an(0.35, 0.85, 2.2, 8)), ct);
    Ze.position.set(0, -1.6, -0.35), Et.add(Ze), r.add(Et), c.push({
      id: `proj-${x.id}`,
      label: x.title,
      prompt: `Inspect ${x.title}`,
      x: tt,
      y: 4.5,
      z: xt,
      radius: 4.8,
      type: "project",
      payload: { project: x },
      active: !0
    });
  }), kt(
    { id: "archive-spire", label: "Archive Spire", subtitle: "High Pedestal", x: -49, y: 7.4, z: -36.5, radius: 3.4, color: "#FFE6A3" },
    9,
    4.1
  ), jt("br-archive-spire", -46, 3.8, -31.5, -48.5, 7.5, -35.2, 3, 2.4), kt(
    { id: "workshop", label: "The Workshop", subtitle: "Creative Laboratory", x: 40, y: 2.5, z: -22, radius: 16, color: "#78DCE8" },
    15,
    3.7
  ), jt("br-origin-workshop", 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6);
  const lt = f(
    On(512, 320, (x, L, O) => {
      x.fillStyle = "#060C18", x.fillRect(0, 0, L, O), x.strokeStyle = "rgba(120,220,232,0.6)", x.lineWidth = 4, x.strokeRect(8, 8, L - 16, O - 16);
      const Z = ["#78DCE8", "#E4F5FF", "#FFE6A3", "#8885C9"];
      for (let tt = 0; tt < 11; tt++)
        x.fillStyle = Z[tt % Z.length], x.globalAlpha = 0.72, x.fillRect(30 + tt % 3 * 20, 40 + tt * 22, 90 + Math.sin(tt * 2.1) * 65 + 140, 8);
      x.globalAlpha = 1;
    })
  );
  [-4.4, 0, 4.4].forEach((x, L) => {
    const O = new it(m(new de(3.8, 2.25, 0.14)), v(new Te({ map: lt })));
    O.position.set(40 + x, 5.4 + (L === 1 ? 0.55 : 0), -25.2 + Math.abs(x) * 0.28), O.rotation.y = -x * 0.08, r.add(O);
  });
  const mt = f(
    On(512, 192, (x, L, O) => {
      x.fillStyle = "#090F1A", x.fillRect(0, 0, L, O);
      for (let Z = 0; Z < 5; Z++)
        for (let tt = 0; tt < 14; tt++)
          x.fillStyle = (Z + tt) % 7 === 0 ? "#78DCE8" : (Z + tt) % 5 === 0 ? "#FFE6A3" : "#1E2C3B", x.fillRect(20 + tt * 34, 22 + Z * 30, 26, 22);
    })
  ), bt = new it(
    m(new de(5.2, 0.22, 1.9)),
    v(new le({ map: mt, emissive: "#183440", emissiveMap: mt, emissiveIntensity: 0.55, roughness: 0.42 }))
  );
  bt.position.set(40, 3.85, -21.8), bt.rotation.x = 0.28, r.add(bt);
  const At = (i?.techStack ?? [
    { id: "react", name: "React", role: "UI" },
    { id: "ts", name: "TS", role: "Types" },
    { id: "css", name: "CSS3", role: "Motion" },
    { id: "js", name: "JS", role: "Core" },
    { id: "vite", name: "Vite", role: "Build" },
    { id: "git", name: "Git", role: "Ship" }
  ]).slice(0, 6), Bt = new me();
  Bt.position.set(40, 7.6, -22), At.forEach((x, L) => {
    const O = L / At.length * Math.PI * 2, Z = f(
      On(256, 128, (xt, It, Et) => {
        xt.fillStyle = "#070E1A", xt.fillRect(0, 0, It, Et), xt.strokeStyle = L % 2 ? "#FFE6A3" : "#78DCE8", xt.lineWidth = 5, xt.strokeRect(4, 4, It - 8, Et - 8), xt.fillStyle = "#E4F5FF", xt.font = '700 38px "Space Grotesk", sans-serif', xt.textAlign = "center", xt.fillText(x.name, It / 2, 76);
      })
    ), tt = new it(m(new de(2.1, 1.05, 0.14)), v(new Te({ map: Z })));
    tt.position.set(Math.cos(O) * 6.5, Math.sin(O * 2) * 0.9, Math.sin(O) * 6.5), tt.lookAt(0, 0, 0), Bt.add(tt);
  }), r.add(Bt), c.push({
    id: "workshop-console",
    label: "The Workshop",
    prompt: "Explore Skills & Services",
    x: 40,
    y: 3.4,
    z: -21.8,
    radius: 5.5,
    type: "workshop",
    active: !0
  });
  const Ot = new me();
  Ot.position.set(52.2, 6.8, -26.5), Ot.rotation.y = -0.78;
  const Ct = f(
    On(512, 512, (x, L, O) => {
      const Z = L / 2, tt = O / 2;
      x.fillStyle = "#070C17", x.beginPath(), x.arc(Z, tt, 240, 0, Math.PI * 2), x.fill(), x.strokeStyle = "#FFE6A3", x.lineWidth = 10, x.stroke(), x.fillStyle = "#E4F5FF", x.font = "700 34px Georgia, serif", x.textAlign = "center", x.textBaseline = "middle", ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((It, Et) => {
        const ee = Et / 12 * Math.PI * 2 - Math.PI / 2;
        x.fillText(It, Z + Math.cos(ee) * 185, tt + Math.sin(ee) * 185);
      });
    })
  );
  Ot.add(new it(m(new Ns(2.6, 36)), v(new Te({ map: Ct, side: 2 })))), Ot.add(
    new it(
      m(new kn(2.65, 0.14, 12, 42)),
      v(new le({ color: "#FFE6A3", emissive: "#6E5A36", emissiveIntensity: 0.3, metalness: 0.88, roughness: 0.28 }))
    )
  );
  const Kt = new it(m(new de(0.11, 1.9, 0.06)), v(new Te({ color: "#FFE6A3" })));
  Kt.geometry.translate(0, 0.8, 0), Kt.position.z = 0.08;
  const ae = new it(m(new de(0.14, 1.25, 0.06)), q);
  ae.geometry.translate(0, 0.5, 0), ae.position.z = 0.1, Ot.add(Kt, ae), r.add(Ot), c.push({
    id: "backwards-clock",
    label: "Chrono-Reverse Dial",
    prompt: "Observe the backwards clock",
    x: 52.2,
    y: 4.5,
    z: -26.5,
    radius: 5.8,
    type: "clock",
    active: !0
  }), kt(
    { id: "workshop-spire", label: "Clock Spire", subtitle: "Floating Shard", x: 54.5, y: 4.8, z: -26.5, radius: 3.1, color: "#FFE6A3" },
    8,
    5.2
  ), jt("br-workshop-spire", 49.5, 2.8, -24.5, 53.5, 4.9, -26, 2, 2.6), kt(
    { id: "wishing-well", label: "The Wishing Well", subtitle: "Send a Message to the Sky", x: 0, y: 1.5, z: -56, radius: 14, color: "#FFE6A3" },
    14,
    6.3
  ), jt("br-origin-well", 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);
  const oe = new me();
  oe.position.set(0, 1.85, -56);
  const Oe = new it(
    m(new an(2.6, 2.95, 1.6, 16, 1, !0)),
    v(new le({ color: "#FFFFFF", map: p.map, normalMap: p.normalMap, roughness: 0.9, side: 2 }))
  );
  Oe.position.y = 0.8;
  const te = new it(m(new kn(2.65, 0.34, 10, 24)), st);
  te.rotation.x = Math.PI / 2, te.position.y = 1.62;
  const Rt = new it(m(new Ns(2.48, 28)), v(new Te({ color: "#78DCE8", transparent: !0, opacity: 0.8 })));
  Rt.rotation.x = -Math.PI / 2, Rt.position.y = 1.48, oe.add(Oe, te, Rt), [-2.5, 2.5].forEach((x) => {
    const L = new it(m(new an(0.24, 0.28, 3.8, 8)), st);
    L.position.set(x, 3.3, 0), oe.add(L);
  });
  const cn = new it(m(new ss(4.1, 2.1, 6)), ct);
  cn.position.y = 5.6;
  const ne = new Rs("#78DCE8", 2.4, 20, 1.5);
  ne.position.y = 2.6, oe.add(cn, ne), r.add(oe), l.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 }), c.push({
    id: "wishing-well",
    label: "The Wishing Well",
    prompt: "Leave a wish (Email / Brief)",
    x: 0,
    y: 2.8,
    z: -56,
    radius: 5.5,
    type: "wishing-well",
    active: !0
  }), kt(
    { id: "waterfall-ledge", label: "Misty Waterfall", subtitle: "Something Hides Behind It", x: -24, y: 2, z: -48, radius: 9.2, color: "#78DCE8" },
    12,
    7.8
  ), jt("br-origin-wf", -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3);
  const en = new it(m(new un(8.8, 31)), T);
  en.position.set(-24, -1.8, -50.2);
  const yn = new it(m(new un(7.2, 31)), T);
  yn.position.set(-24, -1.8, -51.4), yn.rotation.y = 0.25;
  const ze = new ti(v(new zn({ map: G, transparent: !0, opacity: 0.32, depthWrite: !1 })));
  ze.position.set(-24, -12.5, -49.5), ze.scale.set(22, 16, 1), r.add(en, yn, ze), kt(
    { id: "hidden-grotto", label: "Hidden Grotto", subtitle: "Behind the Waterfall", x: -24, y: 2.1, z: -57.5, radius: 5.5, color: "#FFE6A3" },
    10,
    8.5
  ), Gt("wf-pass", -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, !0, "#182530");
  const Xn = new Rs("#FFE6A3", 2, 14);
  Xn.position.set(-24, 4.2, -57.5), r.add(Xn), kt(
    { id: "unknown", label: "The Unknown", subtitle: "Sanctuary Behind the Mist", x: 0, y: 9.5, z: -108, radius: 17, color: "#8885C9" },
    20,
    9.2
  ), jt("br-well-unknown", 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);
  const ue = [];
  for (let x = 0; x < 6; x++) {
    const L = x / 6, O = (x + 0.85) / 6, Z = Gt(
      `quantum-${x}`,
      -32 + 22 * L,
      4 + 5.7 * L,
      -37 - 58 * L,
      -32 + 22 * O,
      4 + 5.7 * O,
      -37 - 58 * O,
      3,
      !1,
      "#2E3056"
    );
    ue.push({ ...Z, visibleAlpha: 0 });
  }
  const Ue = new me();
  Ue.position.set(0, 9.8, -108.5);
  const Dn = v(new le({ color: "#FFFFFF", map: p.map, normalMap: p.normalMap, roughness: 0.72, metalness: 0.35 })), We = new it(m(new de(1.5, 9.2, 1.6)), Dn);
  We.position.set(-3.6, 4.6, 0);
  const pn = We.clone();
  pn.position.x = 3.6;
  const mn = new it(m(new de(9.8, 1.85, 2)), Dn);
  mn.position.set(0, 9.2, 0);
  const wi = new it(m(new de(0.14, 8.6, 0.14)), q);
  wi.position.set(-2.85, 4.5, 0.82);
  const fo = wi.clone();
  fo.position.x = 2.85, Ue.add(We, pn, mn, wi, fo), [-5.6, 5.6].forEach((x) => {
    const L = new it(m(new an(0.38, 0.56, 2.1, 8)), Dn);
    L.position.set(x, 1.05, 1.5);
    const O = new it(m(new ei(0.34, 0)), v(new Te({ color: "#FFE6A3" })));
    O.position.set(x, 2.55, 1.5), Ue.add(L, O);
  });
  const po = v(new le({ color: "#101624", emissive: "#1D2944", emissiveIntensity: 0.35, roughness: 0.45, metalness: 0.65 })), Ei = new it(m(new de(2.85, 8.2, 0.55)), po);
  Ei.position.set(-1.44, 4.1, 0);
  const Ti = new it(m(new de(2.85, 8.2, 0.55)), po);
  Ti.position.set(1.44, 4.1, 0), Ue.add(Ei, Ti);
  const jr = [];
  for (let x = 0; x < 5; x++) {
    const L = (x - 2) * 0.38 + Math.PI * 0.5, O = new it(
      m(new ei(0.4, 0)),
      v(new le({ color: "#1C2836", emissive: "#78DCE8", emissiveIntensity: e.length > x ? 1.7 : 0.08, roughness: 0.2 }))
    );
    O.position.set(Math.cos(L) * 3.8, 7.6 + Math.sin(L) * 2.1, 0.95), Ue.add(O), jr.push(O);
  }
  const ds = new Rs("#8885C9", n ? 4.2 : 1.5, 30);
  ds.position.set(0, 5.2, 3.2), Ue.add(ds), r.add(Ue);
  const mo = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  n || l.push(mo), c.push({
    id: "unknown-door",
    label: "The Locked Iris Gate",
    prompt: "Inspect the 5-Socket Seal",
    x: 0,
    y: 11.2,
    z: -106.5,
    radius: 5.5,
    type: "unknown-door",
    active: !n
  });
  const ri = new me();
  ri.position.set(0, 9.8, -118);
  const Zs = new it(
    m(new ei(1.75, 0)),
    v(new le({ color: "#E4F5FF", emissive: "#FFE6A3", emissiveIntensity: 1.2, roughness: 0.1, metalness: 0.9 }))
  );
  Zs.position.y = 3.8;
  const Qr = new it(m(new kn(3.2, 0.08, 10, 48)), q);
  Qr.position.y = 3.8;
  const Ks = new it(m(new kn(4, 0.06, 10, 48)), v(new Te({ color: "#FFE6A3" })));
  Ks.position.y = 3.8, Ks.rotation.x = Math.PI * 0.4, ri.add(Zs, Qr, Ks), ri.visible = n, r.add(ri), c.push({
    id: "sanctuary-core",
    label: "Crown of the Lucid Mind",
    prompt: "Awaken the Secret Sanctuary",
    x: 0,
    y: 11.4,
    z: -116,
    radius: 5.2,
    type: "sanctuary-core",
    active: n
  }), kt(
    { id: "astronaut-ledge", label: "Outer Drift Ledge", subtitle: "Quiet Orbit", x: 46, y: 4.5, z: -2, radius: 5.2, color: "#78DCE8" },
    10,
    10.4
  ), jt("br-workshop-astro", 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);
  const bi = new me();
  bi.position.set(46.8, 7.6, -1.8);
  const Js = v(new le({ color: "#C9D8E6", roughness: 0.48, metalness: 0.25 })), Dc = new it(m(new Us(0.55, 0.9, 6, 12)), Js), go = new it(m(new xn(0.52, 16, 14)), Js);
  go.position.y = 1.08;
  const ta = new it(m(new xn(0.42, 20, 16)), v(new le({ color: "#081826", emissive: "#78DCE8", emissiveIntensity: 0.55, roughness: 0.08, metalness: 0.94 })));
  ta.position.set(0, 1.09, 0.28), ta.scale.set(0.95, 0.78, 0.82);
  const vo = new it(m(new de(0.75, 0.95, 0.42)), ct);
  vo.position.set(0, 0.15, -0.58);
  const js = new it(m(new Us(0.18, 0.65, 5, 8)), Js);
  js.position.set(-0.26, -0.95, 0.1), js.rotation.x = 0.25;
  const ea = js.clone();
  ea.position.x = 0.26, ea.rotation.x = -0.18;
  const Qs = new it(m(new Us(0.15, 0.58, 5, 8)), Js);
  Qs.position.set(-0.72, 0.28, 0.18), Qs.rotation.z = 0.62;
  const na = Qs.clone();
  na.position.x = 0.72, na.rotation.z = -0.45;
  const Lc = new bn([
    new b(-0.32, 0.2, -0.75),
    new b(-1.4, -0.4, -1.6),
    new b(-2.6, 0.6, -2.5),
    new b(-3.8, -0.2, -3.2)
  ]), Fc = new it(m(new fn(Lc, 16, 0.04, 6, !1)), v(new Te({ color: "#78DCE8", transparent: !0, opacity: 0.62 })));
  bi.add(Dc, go, ta, vo, js, ea, Qs, na, Fc), r.add(bi), c.push({
    id: "floating-astronaut",
    label: "The Drifting Astronaut",
    prompt: "Listen to the radio signal",
    x: 46.8,
    y: 5.8,
    z: -1.8,
    radius: 5.2,
    type: "astronaut",
    active: !0
  });
  const Ln = [
    new b(14.2, 0.35, 6.2),
    new b(-15.5, 0.35, 7.4),
    new b(31, 2.8, -14.5)
  ], qn = new me();
  qn.position.copy(Ln[0]), qn.rotation.y = -0.85;
  const _o = new it(m(new de(2.35, 3.8, 0.26)), v(new le({ color: "#E4F5FF", emissive: "#FFE6A3", emissiveIntensity: 0.25, roughness: 0.45 })));
  _o.position.y = 1.9;
  const xo = new it(m(new de(1.75, 3.3, 0.3)), v(new le({ color: "#0C1624", emissive: "#1E464D", emissiveIntensity: 0.45, roughness: 0.32 })));
  xo.position.y = 1.85, qn.add(_o, xo), r.add(qn);
  const fs = {
    id: "shifting-door",
    label: "The Restless Door",
    prompt: "Step closer to the shifting door",
    x: Ln[0].x,
    y: Ln[0].y + 1.5,
    z: Ln[0].z,
    radius: 4,
    type: "shifting-door",
    active: !0
  };
  c.push(fs);
  const Ic = [
    { id: "frag-origin", x: -3.2, y: 1.85, z: -3.8 },
    { id: "frag-archive", x: -49, y: 9.2, z: -36.5 },
    { id: "frag-waterfall", x: -24, y: 3.9, z: -57.5 },
    { id: "frag-workshop", x: 54.5, y: 6.7, z: -26.5 },
    { id: "frag-astronaut", x: 46, y: 6.3, z: -3.4 }
  ], ps = /* @__PURE__ */ new Map();
  Ic.forEach((x) => {
    const L = e.includes(x.id), O = new me();
    O.position.set(x.x, x.y, x.z), O.visible = !L;
    const Z = new it(
      m(new ei(0.52, 1)),
      v(new le({ color: "#E4F5FF", emissive: "#78DCE8", emissiveIntensity: 1.5, roughness: 0.08, metalness: 0.9 }))
    );
    Z.scale.set(0.75, 1.25, 0.75);
    const tt = new it(m(new kn(0.92, 0.04, 8, 32)), v(new Te({ color: "#FFE6A3" }))), xt = new ti(v(new zn({ map: G, transparent: !0, opacity: 0.65, depthWrite: !1, blending: 2 })));
    xt.scale.set(3, 3, 1), O.add(Z, tt, xt), r.add(O), ps.set(x.id, { id: x.id, group: O, ring: tt, baseY: x.y, collected: L }), c.push({
      id: x.id,
      label: Os[x.id]?.name ?? "Iris Fragment",
      prompt: `Collect ${Os[x.id]?.name ?? "Iris Fragment"}`,
      x: x.x,
      y: x.y,
      z: x.z,
      radius: 3.4,
      type: "fragment",
      payload: { fragmentId: x.id },
      active: !L
    });
  });
  const Mo = [];
  for (let x = 0; x < 42; x++) {
    const L = x / 42 * Math.PI * 2 + x * 0.4, O = 38 + Math.random() * 80;
    let Z = Math.cos(L) * O, tt = -34 + Math.sin(L) * O;
    Math.abs(Z + 24) < 12 && tt > -62 && tt < -28 && (Z += 18);
    const xt = -6 + Math.random() * 34, It = new it(m(new oo(0.8 + Math.random() * 2.2, 0)), k);
    It.position.set(Z, xt, tt), It.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), r.add(It), Mo.push({ mesh: It, baseY: xt, phase: Math.random() * 6.28 });
  }
  [
    { x: -56, y: 28, z: -74, r: 0.4 },
    { x: 58, y: 31, z: -84, r: -0.5 }
  ].forEach((x) => {
    const L = new me();
    L.position.set(x.x, x.y, x.z), L.rotation.set(Math.PI, x.r, 0.14);
    for (let O = -1; O <= 1; O += 2) {
      const Z = new it(m(new de(1.4, 11, 1.4)), st);
      Z.position.set(O * 4.5, 5.5, 0), L.add(Z);
    }
    L.add(new it(m(new de(12.2, 2.2, 2.4)), st)), r.add(L);
  });
  for (let x = 0; x < 12; x++) {
    const L = new it(m(new de(2.6, 0.35, 1.35)), st);
    L.position.set(22 + x * 1.4, 8.5 + x * 1.25, -48 - x * 1.35), L.rotation.y = 0.65, r.add(L);
  }
  const ms = t === "low" ? 1800 : t === "medium" ? 3800 : 6800, tr = m(new un(0.11, 0.56, 1, 3));
  tr.translate(0, 0.28, 0);
  const er = tr.attributes.position;
  for (let x = 0; x < er.count; x++) {
    const L = er.getY(x);
    er.setX(x, er.getX(x) * (1 - L / 0.56 * 0.85));
  }
  const yo = new Float32Array(ms);
  for (let x = 0; x < ms; x++) yo[x] = Math.random();
  tr.setAttribute("aSeed", new qa(yo, 1));
  const nr = new Rl(tr, R, ms);
  let ia = 0;
  const ir = a.filter((x) => ["origin", "archive", "workshop", "wishing-well", "unknown"].includes(x.id)), Uc = Math.floor(ms / ir.length);
  ir.forEach((x) => {
    for (let L = 0; L < Uc && ia < ms; L++) {
      const O = Math.random() * Math.PI * 2, Z = Math.sqrt(Math.random()) * (x.radius - 1.3), tt = x.x + Math.cos(O) * Z, xt = x.z + Math.sin(O) * Z, It = Z / x.radius, Et = x.y + Math.cos(It * Math.PI * 0.5) * 0.35;
      tn.position.set(tt, Et, xt), tn.rotation.set(0, Math.random() * Math.PI, 0);
      const ee = 0.72 + Math.random() * 0.78;
      tn.scale.set(ee, ee, ee), tn.updateMatrix(), nr.setMatrixAt(ia++, tn.matrix);
    }
  }), nr.count = ia, nr.instanceMatrix.needsUpdate = !0, r.add(nr);
  const Yn = t === "low" ? 680 : t === "medium" ? 1400 : 2200, sr = new Float32Array(Yn * 3), rr = new Float32Array(Yn * 3), So = new Float32Array(Yn), wo = new Float32Array(Yn), ar = ["#E4F5FF", "#FFE6A3", "#78DCE8", "#8885C9"];
  let Xe = 0;
  const Eo = (x, L, O, Z, tt) => {
    sr[Xe * 3] = x, sr[Xe * 3 + 1] = L, sr[Xe * 3 + 2] = O, Rn.set(Z), rr[Xe * 3] = Rn.r, rr[Xe * 3 + 1] = Rn.g, rr[Xe * 3 + 2] = Rn.b, So[Xe] = Math.random(), wo[Xe] = tt, Xe++;
  }, To = Math.floor(Yn * 0.48);
  for (let x = 0; x < To && Xe < Yn; x++) {
    const L = 17.8 - Math.random() * 21.5, O = Math.random() < 0.62 ? 5.2 : 16, Z = (Math.random() - 0.5) * O, tt = Math.min(1, Math.hypot(Z, L) / 22), xt = Math.cos(tt * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.24;
    Eo(Z, xt, L, ar[x % ar.length], 0.55 + Math.random() * 0.65);
  }
  ir.forEach((x) => {
    const L = Math.floor((Yn - To) / ir.length);
    for (let O = 0; O < L && Xe < Yn; O++) {
      const Z = Math.random() * Math.PI * 2, tt = 1.4 + Math.sqrt(Math.random()) * (x.radius - 1.9), xt = tt / x.radius, It = x.y + Math.cos(xt * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.22;
      Eo(
        x.x + Math.cos(Z) * tt,
        It,
        x.z + Math.sin(Z) * tt,
        ar[(O + Xe) % ar.length],
        0.5 + Math.random() * 0.6
      );
    }
  });
  const gs = m(new Me());
  gs.setAttribute("position", new Ce(sr.subarray(0, Xe * 3), 3)), gs.setAttribute("aColor", new Ce(rr.subarray(0, Xe * 3), 3)), gs.setAttribute("aSeed", new Ce(So.subarray(0, Xe), 1)), gs.setAttribute("aSize", new Ce(wo.subarray(0, Xe), 1));
  const Nc = new As(gs, P);
  r.add(Nc);
  const Ai = new wc();
  Ai.moveTo(0, 0), Ai.bezierCurveTo(0.06, 0.14, 0.24, 0.19, 0.26, 0.08), Ai.bezierCurveTo(0.28, -0.01, 0.14, -0.03, 0.1, -0.04), Ai.bezierCurveTo(0.2, -0.09, 0.16, -0.2, 0.06, -0.15), Ai.bezierCurveTo(0.02, -0.12, 0.01, -0.06, 0, 0);
  const bo = m(new lo(Ai, 8)), Ao = [], Co = t === "low" ? 14 : 26;
  for (let x = 0; x < Co; x++) {
    const L = x === 0, O = new me(), Z = v(
      new Te({
        color: L ? "#FFE6A3" : x % 2 ? "#78DCE8" : "#E4F5FF",
        side: 2,
        transparent: !0,
        opacity: L ? 0.94 : 0.72
      })
    ), tt = new it(bo, Z), xt = new it(bo, Z);
    if (xt.scale.x = -1, O.add(xt, tt), L) {
      const Et = new ti(v(new zn({ map: D, transparent: !0, opacity: 0.55, depthWrite: !1, blending: 2 })));
      Et.scale.set(0.95, 0.95, 1), O.add(Et), O.scale.setScalar(1.22);
    }
    const It = L ? new b(0.35, 2, 12.2) : x > Co * 0.65 ? new b((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new b((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    O.position.copy(It), r.add(O), Ao.push({
      group: O,
      leftWing: xt,
      rightWing: tt,
      origin: It,
      pos: It.clone(),
      scatterVel: new b(),
      phase: Math.random() * 6.28,
      speed: 0.36 + Math.random() * 0.45,
      radius: 1.8 + Math.random() * 3.8,
      isGuide: L
    });
  }
  const Ci = t === "low" ? 150 : t === "medium" ? 280 : 420, or = new Float32Array(Ci * 3), Ri = new Float32Array(Ci * 3), lr = new Float32Array(Ci * 3);
  for (let x = 0; x < Ci; x++) {
    const L = (Math.random() - 0.5) * 110, O = 0.8 + Math.random() * 14, Z = -34 + (Math.random() - 0.5) * 120;
    or[x * 3] = Ri[x * 3] = L, or[x * 3 + 1] = Ri[x * 3 + 1] = O, or[x * 3 + 2] = Ri[x * 3 + 2] = Z;
    const tt = x % 3 === 0 ? new gt("#FFE6A3") : x % 2 === 0 ? new gt("#78DCE8") : new gt("#E4F5FF");
    lr[x * 3] = tt.r, lr[x * 3 + 1] = tt.g, lr[x * 3 + 2] = tt.b;
  }
  const cr = m(new Me());
  cr.setAttribute("position", new Ce(or, 3)), cr.setAttribute("color", new Ce(lr, 3));
  const Bc = new As(
    cr,
    v(new Ls({ size: 0.52, map: D, vertexColors: !0, transparent: !0, opacity: 0.82, depthWrite: !1, blending: 2 }))
  );
  r.add(Bc);
  const Ro = [], Oc = (x = 1) => {
    for (let L = 0; L < Math.min(3, Math.max(1, x)); L++) {
      const O = new it(
        m(new ei(0.42, 0)),
        v(new Te({ color: L % 2 ? "#FFE6A3" : "#E4F5FF" }))
      ), Z = new b(0, 3.6, -56), tt = new b((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      O.position.copy(Z), r.add(O), Ro.push({ mesh: O, startPos: Z, targetPos: tt, progress: -L * 0.12, settled: !1 });
    }
  };
  let Pi = n ? 1 : 0, Po = !1, ai = 0, sa = 0, Do = 0, Di = e.length / 5, Li = 0, Fi = 0;
  const ra = (x) => {
    Di = Math.max(0, Math.min(1, x)), _.uniforms.uFragmentRatio.value = Di, F.uniforms.uFragmentRatio.value = Di, ot.material.opacity = 0.16 + Di * 0.18;
  };
  ra(Di);
  const zc = (x) => {
    const L = ps.get(x);
    L && (L.collected = !0, L.group.visible = !1);
    const O = c.find((tt) => tt.id === x);
    O && (O.active = !1);
    const Z = Array.from(ps.values()).filter((tt) => tt.collected).length;
    ra(Z / 5), Li = 1, jr.forEach((tt, xt) => {
      const It = tt.material;
      It.emissiveIntensity = xt < Z ? 2 : 0.08, It.color.set(xt < Z ? "#78DCE8" : "#1C2836");
    });
  }, kc = (x, L, O = 1) => {
    const Z = C.uniforms.uRipples.value;
    Z[sa].set(x, L, Do, O), sa = (sa + 1) % Z.length;
  }, Gc = (x) => {
    const L = Math.max(0, Math.min(1, x));
    _.uniforms.uDesaturate.value = L, F.uniforms.uDesaturate.value = L, C.uniforms.uDesaturate.value = L, R.uniforms.uDesaturate.value = L, T.uniforms.uDesaturate.value = L, P.uniforms.uDesaturate.value = L, P.uniforms.uCollapse.value = L;
    const O = fe.attributes.position, Z = L * L;
    for (let tt = 0; tt < Tt; tt++)
      O.setXYZ(
        tt,
        Dt[tt * 3] * (1 - Z),
        Dt[tt * 3 + 1] + (14 - Dt[tt * 3 + 1]) * Z,
        Dt[tt * 3 + 2] + (-45 - Dt[tt * 3 + 2]) * Z
      );
    O.needsUpdate = !0;
  }, Vc = (x = !0) => {
    Po = !0, ri.visible = !0;
    const L = l.indexOf(mo);
    L >= 0 && l.splice(L, 1);
    const O = c.find((tt) => tt.id === "unknown-door");
    O && (O.active = !1);
    const Z = c.find((tt) => tt.id === "sanctuary-core");
    Z && (Z.active = !0), x || (Pi = 1, Ei.visible = !1, Ti.visible = !1), ds.intensity = 4.6, ds.color.set("#FFE6A3");
  }, Ii = { group: qn, interactable: fs, spotIdx: 0, cooldown: 0 }, aa = new b(), Ui = new b();
  return {
    root: r,
    islands: a,
    slabs: o,
    colliders: l,
    interactables: c,
    grassMat: R,
    skyMat: _,
    oceanMat: C,
    waterfallMat: T,
    flowerMat: P,
    fragments: ps,
    doorSockets: jr,
    doorLeft: Ei,
    doorRight: Ti,
    sanctuaryGroup: ri,
    quantumSteps: ue,
    shiftingDoor: Ii,
    unknownGateLight: ds,
    update: (x, L, O, Z, tt = 0) => {
      Do = x, _.uniforms.uTime.value = x, C.uniforms.uTime.value = x, T.uniforms.uTime.value = x, R.uniforms.uTime.value = x, R.uniforms.uPlayerPos.value.copy(O), P.uniforms.uTime.value = x, P.uniforms.uPlayerPos.value.copy(O), Li > 0 ? (Li = Math.max(0, Li - L * 0.55), Si.intensity = 2.4 + Li * 3.8, Mt.intensity = 1.55 + Li * 0.85) : (Si.intensity = 2.4 + Math.sin(x * 0.8) * 0.25, Mt.intensity = 1.55 + Di * 0.35), Jt.rotation.y = x * 6e-3, $e.opacity = 0.2 + Math.sin(x * 0.7) * 0.12;
      const xt = Math.max(0, Math.sin(x * 0.11 - 1.2) - 0.55) / 0.45;
      Zt.opacity = xt * 0.38;
      const It = Math.max(0, Math.sin(x * 0.14) - 0.28) / 0.72;
      A.opacity = 0.04 + It * 0.18, z.opacity = 0.08 + It * 0.34, Lt.lookAt(O.x, Math.max(4, O.y), O.z);
      for (const W of Pt)
        W.sprite.position.x = W.baseX + Math.sin(x * 0.036 * W.speed + W.phase) * 14;
      for (const W of pe)
        if (W.delay -= L, W.delay <= 0 && W.timer < 0 && (W.timer = 1.5, W.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35)), W.timer >= 0) {
          W.timer -= L, W.mesh.position.addScaledVector(W.vel, L);
          const we = W.mesh.material;
          we.opacity = Math.sin(W.timer / 1.5 * Math.PI) * 0.85, W.timer < 0 && (we.opacity = 0, W.delay = 7 + Math.random() * 11);
        }
      for (const W of Mo)
        W.mesh.position.y = W.baseY + Math.sin(x * 0.48 + W.phase) * 0.65, W.mesh.rotation.y += L * 0.05;
      Bt.rotation.y = x * 0.2, Kt.rotation.z = x * 0.65, ae.rotation.z = x * 0.08, bi.position.y = 7.6 + Math.sin(x * 0.72) * 0.6, bi.rotation.z = Math.sin(x * 0.4) * 0.14, bi.rotation.y = -0.85 + Math.sin(x * 0.24) * 0.42, ri.visible && (Zs.rotation.y = x * 0.85, Zs.position.y = 3.8 + Math.sin(x * 1.4) * 0.35, Qr.rotation.z = x * 0.6, Ks.rotation.y = -x * 0.5), ps.forEach((W, we) => {
        W.collected || (W.group.position.y = W.baseY + Math.sin(x * 2 + we.length) * 0.25, W.group.rotation.y = x * 1.1, W.ring.rotation.x = x * 1.5);
      });
      for (const W of Ao) {
        if (W.isGuide) {
          Fi = Math.min(1, Fi + L * 0.08);
          const Re = 12.2 - Fi * 10.6, Ze = Math.sin(x * 1.15) * 1.15 * (1 - Fi * 0.5), be = 1.9 + Math.sin(x * 2.6) * 0.45 + Fi * 1.1;
          Fi >= 1 ? W.pos.set(Math.cos(x * 0.85) * 3.8, 3.2 + Math.sin(x * 1.6) * 0.6, -2.5 + Math.sin(x * 0.85) * 3.8) : W.pos.lerp(new b(Ze, be, Re), Math.min(1, L * 3)), W.group.position.copy(W.pos), W.group.rotation.y = Math.atan2(O.x - W.pos.x, O.z - W.pos.z) + Math.PI;
        } else {
          const Re = x * W.speed + W.phase, Ze = W.origin.x + Math.cos(Re) * W.radius, be = W.origin.y + Math.sin(Re * 1.8) * 0.7, ke = W.origin.z + Math.sin(Re * 0.7) * W.radius, Sn = W.pos.x - O.x, hr = W.pos.z - O.z, oi = Math.hypot(Sn, hr);
          if (oi < 4.2 && oi > 0.05) {
            const wn = (1 - oi / 4.2) * 14 * L;
            W.scatterVel.x += Sn / oi * wn, W.scatterVel.z += hr / oi * wn, W.scatterVel.y += 4.2 * L;
          }
          W.scatterVel.multiplyScalar(Math.pow(0.25, L)), W.pos.x += (Ze - W.pos.x) * Math.min(1, L * 1.6) + W.scatterVel.x * L, W.pos.y += (be - W.pos.y) * Math.min(1, L * 1.6) + W.scatterVel.y * L, W.pos.z += (ke - W.pos.z) * Math.min(1, L * 1.6) + W.scatterVel.z * L, W.group.position.copy(W.pos), W.group.rotation.y = -Re;
        }
        const we = Math.sin(x * 15 + W.phase) * 0.95;
        W.leftWing.rotation.y = we, W.rightWing.rotation.y = -we;
      }
      const Et = cr.attributes.position, ee = Math.max(0, Math.min(1, (tt - 1.2) / 3.5)), Se = Math.min(28, Ci);
      for (let W = 0; W < Ci; W++) {
        const we = W * 3;
        if (W < Se && ee > 0.01) {
          const Re = x * 0.55 + W * 2.39, Ze = 2 + W % 5 * 0.65, be = O.x + Math.cos(Re) * Ze, ke = O.y + 1.1 + Math.sin(x * 1.4 + W) * 0.85, Sn = O.z + Math.sin(Re) * Ze;
          Et.setXYZ(
            W,
            Et.getX(W) + (be - Et.getX(W)) * L * 1.5 * ee,
            Et.getY(W) + (ke - Et.getY(W)) * L * 1.5 * ee,
            Et.getZ(W) + (Sn - Et.getZ(W)) * L * 1.5 * ee
          );
        } else {
          const Re = Ri[we] + Math.sin(x * 0.25 + W) * 1.6, Ze = Ri[we + 1] + Math.sin(x * 0.4 + W * 1.7) * 0.7, be = Ri[we + 2] + Math.cos(x * 0.22 + W * 0.9) * 1.6;
          Et.setXYZ(
            W,
            Et.getX(W) + (Re - Et.getX(W)) * L * 0.6,
            Et.getY(W) + (Ze - Et.getY(W)) * L * 0.6,
            Et.getZ(W) + (be - Et.getZ(W)) * L * 0.6
          );
        }
      }
      Et.needsUpdate = !0, $s.rotation.y = x * 0.025, aa.set(-Math.sin(Z), 0, -Math.cos(Z)).normalize();
      for (const W of ue) {
        Ui.set(W.slab.cx - O.x, 0, W.slab.cz - O.z).normalize();
        const we = aa.dot(Ui), Re = Math.hypot(W.slab.cx - O.x, W.slab.cz - O.z), be = we < 0.35 || Re < 10 ? 1 : 0;
        W.visibleAlpha += (be - W.visibleAlpha) * Math.min(1, L * 4.5), W.slab.active = W.visibleAlpha > 0.3;
        const ke = W.mesh.material;
        ke.opacity = W.visibleAlpha, ke.transparent = W.visibleAlpha < 0.99, W.mesh.visible = W.visibleAlpha > 0.03;
      }
      Ii.cooldown = Math.max(0, Ii.cooldown - L), Ui.set(qn.position.x - O.x, 0, qn.position.z - O.z);
      const Ne = Ui.length();
      if (Ne > 1 && (Ui.divideScalar(Ne), aa.dot(Ui) < -0.35 && Ii.cooldown <= 0 && Ne < 42 && (ai = (ai + 1) % Ln.length, qn.position.copy(Ln[ai]), fs.x = Ln[ai].x, fs.y = Ln[ai].y + 1.5, fs.z = Ln[ai].z, Ii.spotIdx = ai, Ii.cooldown = 8)), Po && Pi < 1) {
        Pi = Math.min(1, Pi + L * 0.42);
        const W = 1 - Math.pow(1 - Pi, 3);
        Ei.position.x = -1.44 - W * 3.1, Ti.position.x = 1.44 + W * 3.1, Pi >= 1 && (Ei.visible = !1, Ti.visible = !1);
      }
      for (const W of Ro) {
        if (W.settled) {
          W.mesh.scale.setScalar(0.7 + Math.sin(x * 2.5 + W.targetPos.x) * 0.25);
          continue;
        }
        if (W.progress += L * 0.24, W.progress < 0) continue;
        const we = Math.min(1, W.progress), Re = 1 - Math.pow(1 - we, 2.2);
        W.mesh.position.lerpVectors(W.startPos, W.targetPos, Re), W.mesh.position.x += Math.sin(we * Math.PI * 3) * (1 - we) * 2.8, we >= 1 && (W.settled = !0);
      }
    },
    setFragmentCollected: zc,
    setFragmentRatio: ra,
    triggerRipple: kc,
    setWakeProgress: Gc,
    unlockUnknownDoor: Vc,
    launchWishStar: Oc,
    dispose: () => {
      u.forEach((x) => x.dispose()), d.forEach((x) => x.dispose()), h.forEach((x) => x.dispose());
    }
  };
}
class _g {
  opts;
  save;
  ui;
  audio;
  physics;
  renderer;
  scene;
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
  stillSeconds = 0;
  rippleTimer = 0;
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
  boundKeyDown = (t) => this.onKeyDown(t);
  boundKeyUp = (t) => this.onKeyUp(t);
  boundResize = () => this.onResize();
  boundPointerLockChange = () => this.onPointerLockChange();
  boundMouseMove = (t) => this.onMouseMove(t);
  boundContextLost = (t) => {
    t.preventDefault(), !this.disposed && (this.opts.onFatalError?.("context-lost", "WebGL2 context lost"), this.dispose());
  };
  constructor(t) {
    this.opts = t, this.save = ng(), typeof t.initialMuted == "boolean" && (this.save.muted = t.initialMuted), this.physics = new tg(), this.audio = new jm(this.save.muted), t.silentMount || (this.audio.init(), this.audio.playPortalWhoosh(!1)), this.player = {
      x: ts.x,
      y: ts.y,
      z: ts.z,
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
    }, this.scene = new im(), this.scene.fog = new io("#070F1C", 82e-4), this.camera = new on(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 440), this.camera.rotation.order = "YXZ", this.world = vg(
      t.config,
      this.save.quality,
      this.save.fragments,
      this.save.secretUnlocked,
      t.assetBase ?? "./"
    ), this.scene.add(this.world.root), this.physics.islands = this.world.islands, this.physics.slabs = this.world.slabs, this.physics.colliders = this.world.colliders, this.ui = new rg(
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
      this.renderer = new nm({
        canvas: this.ui.canvas,
        antialias: this.save.quality !== "low",
        powerPreference: "high-performance"
      });
    } catch (a) {
      throw this.world.dispose(), this.audio.dispose(), this.ui.dispose(), a;
    }
    this.ui.canvas.addEventListener("webglcontextlost", this.boundContextLost, !1), this.renderer.toneMapping = 4, this.renderer.toneMappingExposure = 1.12;
    const e = this.renderer.getContext(), n = e.getExtension("WEBGL_debug_renderer_info"), s = n ? String(e.getParameter(n.UNMASKED_RENDERER_WEBGL) || "") : "", r = /swiftshader|llvmpipe|software/i.test(s);
    this.save.quality === "high" && !r && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), r || this.setupPostProcessing(), this.onResize(), this.bindEvents(), this.camera.position.set(this.player.x, this.player.y + Hr, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch, this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), t.silentMount || this.presentWorld(), window.__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x,
        y: this.player.y,
        z: this.player.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        fragments: [...this.save.fragments],
        secretUnlocked: this.save.secretUnlocked,
        quality: this.save.quality,
        muted: this.save.muted,
        presented: this.presented,
        interactable: this.activeInteractable?.id ?? null
      }),
      teleport: (a, o, l, c = 0, h = 0) => {
        this.player.x = a, this.player.y = o, this.player.z = l, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.yaw = c, this.player.pitch = h;
      },
      collectAll: () => {
        rn.forEach((a) => this.collectFragment(a));
      }
    }, this.lastFrameTime = performance.now(), this.rafId = window.requestAnimationFrame((a) => this.loop(a));
  }
  presentWorld() {
    this.presented || this.disposed || (this.presented = !0, this.ui.el.classList.remove("is-silent-prep"), this.audio.init(), this.ui.revealScene(), this.ui.setArrivalHidden(!0), this.ui.playArrivalTitle("You've finally arrived.", !!this.opts.reducedMotion), this.arrivalTimer = window.setTimeout(() => {
      this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.world.islands[0] ?? null);
    }, this.opts.reducedMotion ? 900 : 3e3), this.clockHintTimer = window.setTimeout(() => {
      !this.hasMoved && !this.disposed && this.ui.showSpawnControlsHint(!0);
    }, this.opts.reducedMotion ? 1600 : 4200));
  }
  setMuted(t) {
    this.save.muted = !!t, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), pi(this.save);
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new Zm(this.renderer);
    t.addPass(new Km(this.scene, this.camera));
    const e = new as(
      new at(window.innerWidth, window.innerHeight),
      this.save.quality === "high" ? 0.24 : 0.16,
      0.38,
      0.86
    );
    t.addPass(e), this.composer = t, this.bloomPass = e;
  }
  getMaxDpr() {
    return this.save.quality === "low" ? 1 : this.save.quality === "medium" ? 1.35 : Math.min(window.devicePixelRatio || 1, 1.85);
  }
  onResize() {
    const t = window.innerWidth, e = Math.max(window.innerHeight, 1), n = Math.max(0.7, this.getMaxDpr() * this.dprScale);
    this.camera.aspect = t / e, this.camera.updateProjectionMatrix(), this.renderer.setPixelRatio(n), this.renderer.setSize(t, e, !1), this.composer?.setSize(t, e), this.bloomPass?.setSize(t, e), this.world.flowerMat.uniforms.uPixelRatio && (this.world.flowerMat.uniforms.uPixelRatio.value = Math.min(n, 2));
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
    let e = null, n = 0, s = 0;
    t.addEventListener(
      "touchstart",
      (c) => {
        if (this.ui.isModalOpen()) return;
        this.audio.init();
        const h = c.changedTouches[0];
        h && (e = h.identifier, n = h.clientX, s = h.clientY);
      },
      { passive: !0 }
    ), t.addEventListener(
      "touchmove",
      (c) => {
        if (!(e === null || this.ui.isModalOpen()))
          for (let h = 0; h < c.changedTouches.length; h++) {
            const u = c.changedTouches[h];
            if (u.identifier === e) {
              const d = u.clientX - n, f = u.clientY - s;
              n = u.clientX, s = u.clientY, this.player.yaw -= d * 45e-4, this.player.pitch = Math.max(-1.25, Math.min(1.25, this.player.pitch - f * 4e-3)), this.markMoved();
            }
          }
      },
      { passive: !0 }
    );
    const r = () => {
      e = null;
    };
    t.addEventListener("touchend", r, { passive: !0 }), t.addEventListener("touchcancel", r, { passive: !0 });
    let a = null, o = { x: 0, y: 0 };
    this.ui.joystick.addEventListener(
      "touchstart",
      (c) => {
        this.audio.init();
        const h = this.ui.joystick.getBoundingClientRect();
        o = { x: h.left + h.width / 2, y: h.top + h.height / 2 }, a = c.changedTouches[0]?.identifier ?? null;
      },
      { passive: !0 }
    ), this.ui.joystick.addEventListener(
      "touchmove",
      (c) => {
        for (let h = 0; h < c.changedTouches.length; h++) {
          const u = c.changedTouches[h];
          if (u.identifier === a) {
            const d = Math.max(-40, Math.min(40, u.clientX - o.x)), f = Math.max(-40, Math.min(40, u.clientY - o.y));
            this.ui.joystickKnob.style.transform = `translate(${d}px, ${f}px)`, this.joyVec.x = d / 40, this.joyVec.y = -f / 40, this.markMoved();
          }
        }
      },
      { passive: !0 }
    );
    const l = () => {
      a = null, this.joyVec.x = 0, this.joyVec.y = 0, this.ui.joystickKnob.style.transform = "";
    };
    this.ui.joystick.addEventListener("touchend", l, { passive: !0 }), this.ui.joystick.addEventListener("touchcancel", l, { passive: !0 }), this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener("touchstart", () => {
      this.touchJump = !0;
    }, { passive: !0 }), this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener("touchend", () => {
      this.touchJump = !1;
    }, { passive: !0 }), this.ui.el.querySelector('[data-touch="sprint"]')?.addEventListener("touchstart", () => {
      this.touchSprint = !this.touchSprint;
    }, { passive: !0 }), this.ui.el.querySelector('[data-touch="interact"]')?.addEventListener("click", () => {
      this.triggerInteract();
    });
  }
  onPointerLockChange() {
    this.pointerLocked = document.pointerLockElement === this.ui.canvas, this.ui.lookHint.classList.toggle("is-hidden", this.pointerLocked);
  }
  onMouseMove(t) {
    if (!(this.ui.isModalOpen() || !this.presented)) {
      if (this.pointerLocked)
        this.player.yaw -= t.movementX * 22e-4, this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - t.movementY * 2e-3)), this.markMoved();
      else if (this.isDragging) {
        const e = t.clientX - this.dragX, n = t.clientY - this.dragY;
        this.dragX = t.clientX, this.dragY = t.clientY, this.player.yaw -= e * 42e-4, this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - n * 38e-4)), this.markMoved();
      }
    }
  }
  onKeyDown(t) {
    const e = t.code, n = t.target, s = n && ["INPUT", "TEXTAREA"].includes(n.tagName);
    if (e === "Escape") {
      this.ui.isModalOpen() ? this.ui.closeModal() : this.ui.closePopovers();
      return;
    }
    s || !this.presented || (this.keys.add(e), ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e) && this.markMoved(), e === "KeyE" ? this.triggerInteract() : e === "KeyM" && this.ui.toggleMap());
  }
  onKeyUp(t) {
    this.keys.delete(t.code);
  }
  markMoved() {
    this.hasMoved || (this.hasMoved = !0, this.ui.showSpawnControlsHint(!1), this.audio.init());
  }
  toggleMute() {
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), pi(this.save), this.opts.onMuteChange?.(this.save.muted);
  }
  setQuality(t) {
    this.save.quality = t, this.dprScale = 1, this.ui.setQuality(t), this.setupPostProcessing(), this.onResize(), pi(this.save), this.ui.showToast(`Graphics: ${t.toUpperCase()}`);
  }
  resetProgress() {
    this.save.fragments = [], this.save.secretUnlocked = !1, this.save.secretSeen = !1, this.save.wishesSent = 0, pi(this.save), this.ui.setFragmentCount(0, []), this.ui.showToast("Fragment progress reset — re-enter to restore every orb.");
  }
  collectFragment(t) {
    this.save.fragments.includes(t) || (this.save.fragments.push(t), this.world.setFragmentCollected(t), this.world.triggerRipple(this.player.x, this.player.z, 1.4), this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.save.fragments.length >= rn.length ? (this.save.secretUnlocked = !0, this.world.unlockUnknownDoor(!0), this.ui.showToast("All 5 Iris Fragments gathered. The Unknown Gate has opened.", 5200)) : this.ui.showToast(`Iris Fragment collected (${this.save.fragments.length} / ${rn.length})`), pi(this.save));
  }
  handleWishAction(t, e, n) {
    const s = this.opts.config?.contact?.email ?? "dakshitunoffical@gmail.com", r = `Wish / Enquiry from ${e} (Beyond the Iris)`, a = `Hi Dakshit,

Name: ${e}
Message:
${n}

— Sent from Beyond the Iris (dakshit.xyz)`;
    t === "mailto" ? (window.location.href = `mailto:${s}?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(a)}`, this.ui.showToast("Email draft opened — wish released into the stars.")) : (navigator.clipboard?.writeText(`To: ${s}
Subject: ${r}

${a}`).catch(() => {
    }), this.ui.showToast(`Copied for ${s} — wish released into the stars.`)), this.save.wishesSent += 1, pi(this.save), this.audio.playWishRise(), this.world.launchWishStar(1), this.world.triggerRipple(0, -56, 1.2), this.ui.closeModal();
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
        this.audio.playFragmentUnlock(), this.save.secretSeen = !0, pi(this.save), this.ui.showSanctuaryModal(this.opts.config);
        break;
      case "clock":
        this.ui.showToast("Time flows backwards beside the Workshop — memories linger here.");
        break;
      case "mirror":
        this.ui.showToast("Another sky watches back in gold and crimson.");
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
    if (this.wakingUp) {
      const a = Math.min(1, (t - this.wakeStart) / (this.opts.reducedMotion ? 320 : 980));
      if (this.world.setWakeProgress(a), this.camera.fov = 68 + a * 24, this.camera.updateProjectionMatrix(), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), a >= 1) {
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
      this.physics.step(
        this.player,
        {
          forward: Math.max(-1, Math.min(1, a)),
          right: Math.max(-1, Math.min(1, o)),
          sprint: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchSprint,
          jumpPressed: this.keys.has("Space") || this.touchJump
        },
        e,
        () => {
          this.ui.fadeToDark(), this.ui.showToast("You drifted into the clouds — waking back at The Origin."), window.setTimeout(() => {
            this.player.x = ts.x, this.player.y = ts.y, this.player.z = ts.z, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1, this.ui.revealScene();
          }, 520);
        }
      );
    }
    this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds += e : this.stillSeconds = 0, this.rippleTimer += e, this.rippleTimer > 1.8 && this.player.movingSpeed > 1 && (this.rippleTimer = 0, this.world.triggerRipple(this.player.x, this.player.z, 0.72));
    const s = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(n * 1.1) * 0.02;
    this.camera.position.set(this.player.x, this.player.y + Hr + s, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    const r = this.player.movingSpeed > 8.5 ? 74 : 68;
    if (Math.abs(this.camera.fov - r) > 0.1 && (this.camera.fov += (r - this.camera.fov) * Math.min(1, e * 6), this.camera.updateProjectionMatrix()), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, this.stillSeconds), this.presented) {
      this.audio.updateListener(
        this.player.x,
        this.player.y + Hr,
        this.player.z,
        -Math.sin(this.player.yaw),
        -Math.cos(this.player.yaw)
      ), this.audio.tickFootsteps(e, this.player.movingSpeed, this.player.grounded);
      let a = null, o = 1 / 0;
      for (const h of this.world.islands) {
        const u = Math.hypot(this.player.x - h.x, this.player.z - h.z);
        u <= h.radius + 2 && u < o && (o = u, a = h);
      }
      a && ["origin", "archive", "workshop", "wishing-well", "unknown", "hidden-grotto"].includes(a.id) && this.ui.showZoneBanner(a), this.ui.updateMap(this.player.x, this.player.z, this.player.yaw);
      let l = null, c = 1 / 0;
      for (const h of this.world.interactables) {
        if (!h.active) continue;
        const u = Math.hypot(this.player.x - h.x, this.player.y + 1.2 - h.y, this.player.z - h.z);
        u <= h.radius && u < c && (c = u, l = h);
      }
      this.activeInteractable = l, this.ui.setTargetInteractable(l);
    }
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((a) => this.loop(a));
  }
  wakeUp() {
    this.disposed || this.wakingUp || (this.wakingUp = !0, this.wakeStart = performance.now(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.fadeToDark());
  }
  dispose() {
    this.disposed || (this.disposed = !0, window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), this.arrivalTimer !== null && window.clearTimeout(this.arrivalTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), this.ui.canvas.removeEventListener("webglcontextlost", this.boundContextLost), this.world.dispose(), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function xg() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const t = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    return !!(t && typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext);
  } catch {
    return !1;
  }
}
function Sg() {
  return xg();
}
function wg(i) {
  return new _g(i);
}
export {
  xg as isWebGL2Available,
  Sg as isWebGLAvailable,
  wg as launchDreamWorld
};
