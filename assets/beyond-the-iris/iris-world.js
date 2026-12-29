/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Ye = "srgb", Vi = "srgb-linear", xr = "linear", ue = "srgb";
const qa = "300 es";
class Hi {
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
const Oe = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Lr = Math.PI / 180, ga = 180 / Math.PI;
function kn() {
  const s = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Oe[s & 255] + Oe[s >> 8 & 255] + Oe[s >> 16 & 255] + Oe[s >> 24 & 255] + "-" + Oe[t & 255] + Oe[t >> 8 & 255] + "-" + Oe[t >> 16 & 15 | 64] + Oe[t >> 24 & 255] + "-" + Oe[e & 63 | 128] + Oe[e >> 8 & 255] + "-" + Oe[e >> 16 & 255] + Oe[e >> 24 & 255] + Oe[n & 255] + Oe[n >> 8 & 255] + Oe[n >> 16 & 255] + Oe[n >> 24 & 255]).toLowerCase();
}
function Fe(s, t, e) {
  return Math.max(t, Math.min(e, s));
}
function Hl(s, t) {
  return (s % t + t) % t;
}
function Dr(s, t, e) {
  return (1 - e) * s + e * t;
}
function _n(s, t) {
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
function de(s, t) {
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
class lt {
  constructor(t = 0, e = 0) {
    lt.prototype.isVector2 = !0, this.x = t, this.y = e;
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
    return Math.acos(Fe(n, -1, 1));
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
class Ht {
  constructor(t, e, n, i, r, a, o, l, c) {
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
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], u = n[7], p = n[2], f = n[5], m = n[8], _ = i[0], g = i[3], d = i[6], b = i[1], E = i[4], x = i[7], F = i[2], C = i[5], R = i[8];
    return r[0] = a * _ + o * b + l * F, r[3] = a * g + o * E + l * C, r[6] = a * d + o * x + l * R, r[1] = c * _ + h * b + u * F, r[4] = c * g + h * E + u * C, r[7] = c * d + h * x + u * R, r[2] = p * _ + f * b + m * F, r[5] = p * g + f * E + m * C, r[8] = p * d + f * x + m * R, this;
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = h * a - o * c, p = o * l - h * r, f = c * r - a * l, m = e * u + n * p + i * f;
    if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const _ = 1 / m;
    return t[0] = u * _, t[1] = (i * c - h * n) * _, t[2] = (o * n - i * a) * _, t[3] = p * _, t[4] = (h * e - i * l) * _, t[5] = (i * r - o * e) * _, t[6] = f * _, t[7] = (n * l - c * e) * _, t[8] = (a * e - n * r) * _, this;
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
    return this.premultiply(Fr.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Fr.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Fr.makeTranslation(t, e)), this;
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
const Fr = /* @__PURE__ */ new Ht();
function il(s) {
  for (let t = s.length - 1; t >= 0; --t)
    if (s[t] >= 65535) return !0;
  return !1;
}
function Ms(s) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s);
}
function Wl() {
  const s = Ms("canvas");
  return s.style.display = "block", s;
}
const Ya = {};
function ds(s) {
  s in Ya || (Ya[s] = !0, console.warn(s));
}
function Xl(s, t, e) {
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
function ql(s) {
  const t = s.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function Yl(s) {
  const t = s.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const ee = {
  enabled: !0,
  workingColorSpace: Vi,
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
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === ue && (s.r = Rn(s.r), s.g = Rn(s.g), s.b = Rn(s.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (s.applyMatrix3(this.spaces[t].toXYZ), s.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === ue && (s.r = Oi(s.r), s.g = Oi(s.g), s.b = Oi(s.b))), s;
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
    return s === "" ? xr : this.spaces[s].transfer;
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
function Rn(s) {
  return s < 0.04045 ? s * 0.0773993808 : Math.pow(s * 0.9478672986 + 0.0521327014, 2.4);
}
function Oi(s) {
  return s < 31308e-7 ? s * 12.92 : 1.055 * Math.pow(s, 0.41666) - 0.055;
}
const $a = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], Ka = [0.2126, 0.7152, 0.0722], Za = [0.3127, 0.329], Ja = /* @__PURE__ */ new Ht().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), ja = /* @__PURE__ */ new Ht().set(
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
ee.define({
  [Vi]: {
    primaries: $a,
    whitePoint: Za,
    transfer: xr,
    toXYZ: Ja,
    fromXYZ: ja,
    luminanceCoefficients: Ka,
    workingColorSpaceConfig: { unpackColorSpace: Ye },
    outputColorSpaceConfig: { drawingBufferColorSpace: Ye }
  },
  [Ye]: {
    primaries: $a,
    whitePoint: Za,
    transfer: ue,
    toXYZ: Ja,
    fromXYZ: ja,
    luminanceCoefficients: Ka,
    outputColorSpaceConfig: { drawingBufferColorSpace: Ye }
  }
});
let gi;
class $l {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      gi === void 0 && (gi = Ms("canvas")), gi.width = t.width, gi.height = t.height;
      const n = gi.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = gi;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Ms("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const i = n.getImageData(0, 0, t.width, t.height), r = i.data;
      for (let a = 0; a < r.length; a++)
        r[a] = Rn(r[a] / 255) * 255;
      return n.putImageData(i, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Rn(e[n] / 255) * 255) : e[n] = Rn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Kl = 0;
class sl {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Kl++ }), this.uuid = kn(), this.data = t, this.dataReady = !0, this.version = 0;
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
          i[a].isDataTexture ? r.push(Ir(i[a].image)) : r.push(Ir(i[a]));
      } else
        r = Ir(i);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function Ir(s) {
  return typeof HTMLImageElement < "u" && s instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s instanceof ImageBitmap ? $l.getDataURL(s) : s.data ? {
    data: Array.from(s.data),
    width: s.width,
    height: s.height,
    type: s.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Zl = 0;
class Ie extends Hi {
  constructor(t = Ie.DEFAULT_IMAGE, e = Ie.DEFAULT_MAPPING, n = 1001, i = 1001, r = 1006, a = 1008, o = 1023, l = 1009, c = Ie.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Zl++ }), this.uuid = kn(), this.name = "", this.source = new sl(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new lt(0, 0), this.repeat = new lt(1, 1), this.center = new lt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Ht(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
Ie.DEFAULT_IMAGE = null;
Ie.DEFAULT_MAPPING = 300;
Ie.DEFAULT_ANISOTROPY = 1;
class fe {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    fe.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = i;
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
    const l = t.elements, c = l[0], h = l[4], u = l[8], p = l[1], f = l[5], m = l[9], _ = l[2], g = l[6], d = l[10];
    if (Math.abs(h - p) < 0.01 && Math.abs(u - _) < 0.01 && Math.abs(m - g) < 0.01) {
      if (Math.abs(h + p) < 0.1 && Math.abs(u + _) < 0.1 && Math.abs(m + g) < 0.1 && Math.abs(c + f + d - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const E = (c + 1) / 2, x = (f + 1) / 2, F = (d + 1) / 2, C = (h + p) / 4, R = (u + _) / 4, P = (m + g) / 4;
      return E > x && E > F ? E < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(E), i = C / n, r = R / n) : x > F ? x < 0.01 ? (n = 0.707106781, i = 0, r = 0.707106781) : (i = Math.sqrt(x), n = C / i, r = P / i) : F < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(F), n = R / r, i = P / r), this.set(n, i, r, e), this;
    }
    let b = Math.sqrt((g - m) * (g - m) + (u - _) * (u - _) + (p - h) * (p - h));
    return Math.abs(b) < 1e-3 && (b = 1), this.x = (g - m) / b, this.y = (u - _) / b, this.z = (p - h) / b, this.w = Math.acos((c + f + d - 1) / 2), this;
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
class Jl extends Hi {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new fe(0, 0, t, e), this.scissorTest = !1, this.viewport = new fe(0, 0, t, e);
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
    const r = new Ie(i, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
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
    return this.texture.source = new sl(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class un extends Jl {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class rl extends Ie {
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
class jl extends Ie {
  constructor(t = null, e = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: i }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class ys {
  constructor(t = 0, e = 0, n = 0, i = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = i;
  }
  static slerpFlat(t, e, n, i, r, a, o) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], u = n[i + 3];
    const p = r[a + 0], f = r[a + 1], m = r[a + 2], _ = r[a + 3];
    if (o === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = p, t[e + 1] = f, t[e + 2] = m, t[e + 3] = _;
      return;
    }
    if (u !== _ || l !== p || c !== f || h !== m) {
      let g = 1 - o;
      const d = l * p + c * f + h * m + u * _, b = d >= 0 ? 1 : -1, E = 1 - d * d;
      if (E > Number.EPSILON) {
        const F = Math.sqrt(E), C = Math.atan2(F, d * b);
        g = Math.sin(g * C) / F, o = Math.sin(o * C) / F;
      }
      const x = o * b;
      if (l = l * g + p * x, c = c * g + f * x, h = h * g + m * x, u = u * g + _ * x, g === 1 - o) {
        const F = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= F, c *= F, h *= F, u *= F;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, i, r, a) {
    const o = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], u = r[a], p = r[a + 1], f = r[a + 2], m = r[a + 3];
    return t[e] = o * m + h * u + l * f - c * p, t[e + 1] = l * m + h * p + c * u - o * f, t[e + 2] = c * m + h * f + o * p - l * u, t[e + 3] = h * m - o * u - l * p - c * f, t;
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
    const n = t._x, i = t._y, r = t._z, a = t._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(i / 2), u = o(r / 2), p = l(n / 2), f = l(i / 2), m = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = p * h * u + c * f * m, this._y = c * f * u - p * h * m, this._z = c * h * m + p * f * u, this._w = c * h * u - p * f * m;
        break;
      case "YXZ":
        this._x = p * h * u + c * f * m, this._y = c * f * u - p * h * m, this._z = c * h * m - p * f * u, this._w = c * h * u + p * f * m;
        break;
      case "ZXY":
        this._x = p * h * u - c * f * m, this._y = c * f * u + p * h * m, this._z = c * h * m + p * f * u, this._w = c * h * u - p * f * m;
        break;
      case "ZYX":
        this._x = p * h * u - c * f * m, this._y = c * f * u + p * h * m, this._z = c * h * m - p * f * u, this._w = c * h * u + p * f * m;
        break;
      case "YZX":
        this._x = p * h * u + c * f * m, this._y = c * f * u + p * h * m, this._z = c * h * m - p * f * u, this._w = c * h * u - p * f * m;
        break;
      case "XZY":
        this._x = p * h * u - c * f * m, this._y = c * f * u - p * h * m, this._z = c * h * m + p * f * u, this._w = c * h * u + p * f * m;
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
    const e = t.elements, n = e[0], i = e[4], r = e[8], a = e[1], o = e[5], l = e[9], c = e[2], h = e[6], u = e[10], p = n + o + u;
    if (p > 0) {
      const f = 0.5 / Math.sqrt(p + 1);
      this._w = 0.25 / f, this._x = (h - l) * f, this._y = (r - c) * f, this._z = (a - i) * f;
    } else if (n > o && n > u) {
      const f = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - l) / f, this._x = 0.25 * f, this._y = (i + a) / f, this._z = (r + c) / f;
    } else if (o > u) {
      const f = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - c) / f, this._x = (i + a) / f, this._y = 0.25 * f, this._z = (l + h) / f;
    } else {
      const f = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - i) / f, this._x = (r + c) / f, this._y = (l + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Fe(this.dot(t), -1, 1)));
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
      const f = 1 - e;
      return this._w = f * a + e * this._w, this._x = f * n + e * this._x, this._y = f * i + e * this._y, this._z = f * r + e * this._z, this.normalize(), this;
    }
    const c = Math.sqrt(l), h = Math.atan2(c, o), u = Math.sin((1 - e) * h) / c, p = Math.sin(e * h) / c;
    return this._w = a * u + this._w * p, this._x = n * u + this._x * p, this._y = i * u + this._y * p, this._z = r * u + this._z * p, this._onChangeCallback(), this;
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
class w {
  constructor(t = 0, e = 0, n = 0) {
    w.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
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
    return this.applyQuaternion(Qa.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Qa.setFromAxisAngle(t, e));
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
    return Ur.copy(this).projectOnVector(t), this.sub(Ur);
  }
  reflect(t) {
    return this.sub(Ur.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Fe(n, -1, 1));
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
const Ur = /* @__PURE__ */ new w(), Qa = /* @__PURE__ */ new ys();
class ri {
  constructor(t = new w(1 / 0, 1 / 0, 1 / 0), e = new w(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(an.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(an.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = an.copy(e).multiplyScalar(0.5);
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
          t.isMesh === !0 ? t.getVertexPosition(a, an) : an.fromBufferAttribute(r, a), an.applyMatrix4(t.matrixWorld), this.expandByPoint(an);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Bs.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Bs.copy(n.boundingBox)), Bs.applyMatrix4(t.matrixWorld), this.union(Bs);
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
    return this.clampPoint(t.center, an), an.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ts), Os.subVectors(this.max, ts), _i.subVectors(t.a, ts), vi.subVectors(t.b, ts), xi.subVectors(t.c, ts), In.subVectors(vi, _i), Un.subVectors(xi, vi), $n.subVectors(_i, xi);
    let e = [
      0,
      -In.z,
      In.y,
      0,
      -Un.z,
      Un.y,
      0,
      -$n.z,
      $n.y,
      In.z,
      0,
      -In.x,
      Un.z,
      0,
      -Un.x,
      $n.z,
      0,
      -$n.x,
      -In.y,
      In.x,
      0,
      -Un.y,
      Un.x,
      0,
      -$n.y,
      $n.x,
      0
    ];
    return !Nr(e, _i, vi, xi, Os) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Nr(e, _i, vi, xi, Os)) ? !1 : (zs.crossVectors(In, Un), e = [zs.x, zs.y, zs.z], Nr(e, _i, vi, xi, Os));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, an).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(an).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Tn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Tn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Tn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Tn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Tn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Tn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Tn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Tn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Tn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Tn = [
  /* @__PURE__ */ new w(),
  /* @__PURE__ */ new w(),
  /* @__PURE__ */ new w(),
  /* @__PURE__ */ new w(),
  /* @__PURE__ */ new w(),
  /* @__PURE__ */ new w(),
  /* @__PURE__ */ new w(),
  /* @__PURE__ */ new w()
], an = /* @__PURE__ */ new w(), Bs = /* @__PURE__ */ new ri(), _i = /* @__PURE__ */ new w(), vi = /* @__PURE__ */ new w(), xi = /* @__PURE__ */ new w(), In = /* @__PURE__ */ new w(), Un = /* @__PURE__ */ new w(), $n = /* @__PURE__ */ new w(), ts = /* @__PURE__ */ new w(), Os = /* @__PURE__ */ new w(), zs = /* @__PURE__ */ new w(), Kn = /* @__PURE__ */ new w();
function Nr(s, t, e, n, i) {
  for (let r = 0, a = s.length - 3; r <= a; r += 3) {
    Kn.fromArray(s, r);
    const o = i.x * Math.abs(Kn.x) + i.y * Math.abs(Kn.y) + i.z * Math.abs(Kn.z), l = t.dot(Kn), c = e.dot(Kn), h = n.dot(Kn);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o)
      return !1;
  }
  return !0;
}
const Ql = /* @__PURE__ */ new ri(), es = /* @__PURE__ */ new w(), Br = /* @__PURE__ */ new w();
class ai {
  constructor(t = new w(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Ql.setFromPoints(t).getCenter(n);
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
    es.subVectors(t, this.center);
    const e = es.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(es, i / n), this.radius += i;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Br.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(es.copy(t.center).add(Br)), this.expandByPoint(es.copy(t.center).sub(Br))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const En = /* @__PURE__ */ new w(), Or = /* @__PURE__ */ new w(), ks = /* @__PURE__ */ new w(), Nn = /* @__PURE__ */ new w(), zr = /* @__PURE__ */ new w(), Gs = /* @__PURE__ */ new w(), kr = /* @__PURE__ */ new w();
class Sa {
  constructor(t = new w(), e = new w(0, 0, -1)) {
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
    return this.origin.copy(this.at(t, En)), this;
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
    const e = En.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (En.copy(this.origin).addScaledVector(this.direction, e), En.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, i) {
    Or.copy(t).add(e).multiplyScalar(0.5), ks.copy(e).sub(t).normalize(), Nn.copy(this.origin).sub(Or);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(ks), o = Nn.dot(this.direction), l = -Nn.dot(ks), c = Nn.lengthSq(), h = Math.abs(1 - a * a);
    let u, p, f, m;
    if (h > 0)
      if (u = a * l - o, p = a * o - l, m = r * h, u >= 0)
        if (p >= -m)
          if (p <= m) {
            const _ = 1 / h;
            u *= _, p *= _, f = u * (u + a * p + 2 * o) + p * (a * u + p + 2 * l) + c;
          } else
            p = r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * l) + c;
        else
          p = -r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * l) + c;
      else
        p <= -m ? (u = Math.max(0, -(-a * r + o)), p = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + p * (p + 2 * l) + c) : p <= m ? (u = 0, p = Math.min(Math.max(-r, -l), r), f = p * (p + 2 * l) + c) : (u = Math.max(0, -(a * r + o)), p = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + p * (p + 2 * l) + c);
    else
      p = a > 0 ? -r : r, u = Math.max(0, -(a * p + o)), f = -u * u + p * (p + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), i && i.copy(Or).addScaledVector(ks, p), f;
  }
  intersectSphere(t, e) {
    En.subVectors(t.center, this.origin);
    const n = En.dot(this.direction), i = En.dot(En) - n * n, r = t.radius * t.radius;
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
    const c = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, p = this.origin;
    return c >= 0 ? (n = (t.min.x - p.x) * c, i = (t.max.x - p.x) * c) : (n = (t.max.x - p.x) * c, i = (t.min.x - p.x) * c), h >= 0 ? (r = (t.min.y - p.y) * h, a = (t.max.y - p.y) * h) : (r = (t.max.y - p.y) * h, a = (t.min.y - p.y) * h), n > a || r > i || ((r > n || isNaN(n)) && (n = r), (a < i || isNaN(i)) && (i = a), u >= 0 ? (o = (t.min.z - p.z) * u, l = (t.max.z - p.z) * u) : (o = (t.max.z - p.z) * u, l = (t.min.z - p.z) * u), n > l || o > i) || ((o > n || n !== n) && (n = o), (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, En) !== null;
  }
  intersectTriangle(t, e, n, i, r) {
    zr.subVectors(e, t), Gs.subVectors(n, t), kr.crossVectors(zr, Gs);
    let a = this.direction.dot(kr), o;
    if (a > 0) {
      if (i) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    Nn.subVectors(this.origin, t);
    const l = o * this.direction.dot(Gs.crossVectors(Nn, Gs));
    if (l < 0)
      return null;
    const c = o * this.direction.dot(zr.cross(Nn));
    if (c < 0 || l + c > a)
      return null;
    const h = -o * Nn.dot(kr);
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
class ae {
  constructor(t, e, n, i, r, a, o, l, c, h, u, p, f, m, _, g) {
    ae.prototype.isMatrix4 = !0, this.elements = [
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
    ], t !== void 0 && this.set(t, e, n, i, r, a, o, l, c, h, u, p, f, m, _, g);
  }
  set(t, e, n, i, r, a, o, l, c, h, u, p, f, m, _, g) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = i, d[1] = r, d[5] = a, d[9] = o, d[13] = l, d[2] = c, d[6] = h, d[10] = u, d[14] = p, d[3] = f, d[7] = m, d[11] = _, d[15] = g, this;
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
    return new ae().fromArray(this.elements);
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
    const e = this.elements, n = t.elements, i = 1 / Mi.setFromMatrixColumn(t, 0).length(), r = 1 / Mi.setFromMatrixColumn(t, 1).length(), a = 1 / Mi.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * i, e[1] = n[1] * i, e[2] = n[2] * i, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, i = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const p = a * h, f = a * u, m = o * h, _ = o * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + m * c, e[5] = p - _ * c, e[9] = -o * l, e[2] = _ - p * c, e[6] = m + f * c, e[10] = a * l;
    } else if (t.order === "YXZ") {
      const p = l * h, f = l * u, m = c * h, _ = c * u;
      e[0] = p + _ * o, e[4] = m * o - f, e[8] = a * c, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = f * o - m, e[6] = _ + p * o, e[10] = a * l;
    } else if (t.order === "ZXY") {
      const p = l * h, f = l * u, m = c * h, _ = c * u;
      e[0] = p - _ * o, e[4] = -a * u, e[8] = m + f * o, e[1] = f + m * o, e[5] = a * h, e[9] = _ - p * o, e[2] = -a * c, e[6] = o, e[10] = a * l;
    } else if (t.order === "ZYX") {
      const p = a * h, f = a * u, m = o * h, _ = o * u;
      e[0] = l * h, e[4] = m * c - f, e[8] = p * c + _, e[1] = l * u, e[5] = _ * c + p, e[9] = f * c - m, e[2] = -c, e[6] = o * l, e[10] = a * l;
    } else if (t.order === "YZX") {
      const p = a * l, f = a * c, m = o * l, _ = o * c;
      e[0] = l * h, e[4] = _ - p * u, e[8] = m * u + f, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -c * h, e[6] = f * u + m, e[10] = p - _ * u;
    } else if (t.order === "XZY") {
      const p = a * l, f = a * c, m = o * l, _ = o * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = p * u + _, e[5] = a * h, e[9] = f * u - m, e[2] = m * u - f, e[6] = o * h, e[10] = _ * u + p;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(tc, t, ec);
  }
  lookAt(t, e, n) {
    const i = this.elements;
    return Ze.subVectors(t, e), Ze.lengthSq() === 0 && (Ze.z = 1), Ze.normalize(), Bn.crossVectors(n, Ze), Bn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ze.x += 1e-4 : Ze.z += 1e-4, Ze.normalize(), Bn.crossVectors(n, Ze)), Bn.normalize(), Vs.crossVectors(Ze, Bn), i[0] = Bn.x, i[4] = Vs.x, i[8] = Ze.x, i[1] = Bn.y, i[5] = Vs.y, i[9] = Ze.y, i[2] = Bn.z, i[6] = Vs.z, i[10] = Ze.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, i = e.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], u = n[5], p = n[9], f = n[13], m = n[2], _ = n[6], g = n[10], d = n[14], b = n[3], E = n[7], x = n[11], F = n[15], C = i[0], R = i[4], P = i[8], S = i[12], M = i[1], L = i[5], k = i[9], z = i[13], H = i[2], et = i[6], $ = i[10], rt = i[14], q = i[3], ut = i[7], xt = i[11], Rt = i[15];
    return r[0] = a * C + o * M + l * H + c * q, r[4] = a * R + o * L + l * et + c * ut, r[8] = a * P + o * k + l * $ + c * xt, r[12] = a * S + o * z + l * rt + c * Rt, r[1] = h * C + u * M + p * H + f * q, r[5] = h * R + u * L + p * et + f * ut, r[9] = h * P + u * k + p * $ + f * xt, r[13] = h * S + u * z + p * rt + f * Rt, r[2] = m * C + _ * M + g * H + d * q, r[6] = m * R + _ * L + g * et + d * ut, r[10] = m * P + _ * k + g * $ + d * xt, r[14] = m * S + _ * z + g * rt + d * Rt, r[3] = b * C + E * M + x * H + F * q, r[7] = b * R + E * L + x * et + F * ut, r[11] = b * P + E * k + x * $ + F * xt, r[15] = b * S + E * z + x * rt + F * Rt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], i = t[8], r = t[12], a = t[1], o = t[5], l = t[9], c = t[13], h = t[2], u = t[6], p = t[10], f = t[14], m = t[3], _ = t[7], g = t[11], d = t[15];
    return m * (+r * l * u - i * c * u - r * o * p + n * c * p + i * o * f - n * l * f) + _ * (+e * l * f - e * c * p + r * a * p - i * a * f + i * c * h - r * l * h) + g * (+e * c * u - e * o * f - r * a * u + n * a * f + r * o * h - n * c * h) + d * (-i * o * h - e * l * u + e * o * p + i * a * u - n * a * p + n * l * h);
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
    const t = this.elements, e = t[0], n = t[1], i = t[2], r = t[3], a = t[4], o = t[5], l = t[6], c = t[7], h = t[8], u = t[9], p = t[10], f = t[11], m = t[12], _ = t[13], g = t[14], d = t[15], b = u * g * c - _ * p * c + _ * l * f - o * g * f - u * l * d + o * p * d, E = m * p * c - h * g * c - m * l * f + a * g * f + h * l * d - a * p * d, x = h * _ * c - m * u * c + m * o * f - a * _ * f - h * o * d + a * u * d, F = m * u * l - h * _ * l - m * o * p + a * _ * p + h * o * g - a * u * g, C = e * b + n * E + i * x + r * F;
    if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / C;
    return t[0] = b * R, t[1] = (_ * p * r - u * g * r - _ * i * f + n * g * f + u * i * d - n * p * d) * R, t[2] = (o * g * r - _ * l * r + _ * i * c - n * g * c - o * i * d + n * l * d) * R, t[3] = (u * l * r - o * p * r - u * i * c + n * p * c + o * i * f - n * l * f) * R, t[4] = E * R, t[5] = (h * g * r - m * p * r + m * i * f - e * g * f - h * i * d + e * p * d) * R, t[6] = (m * l * r - a * g * r - m * i * c + e * g * c + a * i * d - e * l * d) * R, t[7] = (a * p * r - h * l * r + h * i * c - e * p * c - a * i * f + e * l * f) * R, t[8] = x * R, t[9] = (m * u * r - h * _ * r - m * n * f + e * _ * f + h * n * d - e * u * d) * R, t[10] = (a * _ * r - m * o * r + m * n * c - e * _ * c - a * n * d + e * o * d) * R, t[11] = (h * o * r - a * u * r - h * n * c + e * u * c + a * n * f - e * o * f) * R, t[12] = F * R, t[13] = (h * _ * i - m * u * i + m * n * p - e * _ * p - h * n * g + e * u * g) * R, t[14] = (m * o * i - a * _ * i - m * n * l + e * _ * l + a * n * g - e * o * g) * R, t[15] = (a * u * i - h * o * i + h * n * l - e * u * l - a * n * p + e * o * p) * R, this;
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
    const i = this.elements, r = e._x, a = e._y, o = e._z, l = e._w, c = r + r, h = a + a, u = o + o, p = r * c, f = r * h, m = r * u, _ = a * h, g = a * u, d = o * u, b = l * c, E = l * h, x = l * u, F = n.x, C = n.y, R = n.z;
    return i[0] = (1 - (_ + d)) * F, i[1] = (f + x) * F, i[2] = (m - E) * F, i[3] = 0, i[4] = (f - x) * C, i[5] = (1 - (p + d)) * C, i[6] = (g + b) * C, i[7] = 0, i[8] = (m + E) * R, i[9] = (g - b) * R, i[10] = (1 - (p + _)) * R, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
  }
  decompose(t, e, n) {
    const i = this.elements;
    let r = Mi.set(i[0], i[1], i[2]).length();
    const a = Mi.set(i[4], i[5], i[6]).length(), o = Mi.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), t.x = i[12], t.y = i[13], t.z = i[14], on.copy(this);
    const c = 1 / r, h = 1 / a, u = 1 / o;
    return on.elements[0] *= c, on.elements[1] *= c, on.elements[2] *= c, on.elements[4] *= h, on.elements[5] *= h, on.elements[6] *= h, on.elements[8] *= u, on.elements[9] *= u, on.elements[10] *= u, e.setFromRotationMatrix(on), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - i), u = (e + t) / (e - t), p = (n + i) / (n - i);
    let f, m;
    if (o === 2e3)
      f = -(a + r) / (a - r), m = -2 * a * r / (a - r);
    else if (o === 2001)
      f = -a / (a - r), m = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = p, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = m, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, i, r, a, o = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - i), u = 1 / (a - r), p = (e + t) * c, f = (n + i) * h;
    let m, _;
    if (o === 2e3)
      m = (a + r) * u, _ = -2 * u;
    else if (o === 2001)
      m = r * u, _ = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -p, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -f, l[2] = 0, l[6] = 0, l[10] = _, l[14] = -m, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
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
const Mi = /* @__PURE__ */ new w(), on = /* @__PURE__ */ new ae(), tc = /* @__PURE__ */ new w(0, 0, 0), ec = /* @__PURE__ */ new w(1, 1, 1), Bn = /* @__PURE__ */ new w(), Vs = /* @__PURE__ */ new w(), Ze = /* @__PURE__ */ new w(), to = /* @__PURE__ */ new ae(), eo = /* @__PURE__ */ new ys();
class vn {
  constructor(t = 0, e = 0, n = 0, i = vn.DEFAULT_ORDER) {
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
    const i = t.elements, r = i[0], a = i[4], o = i[8], l = i[1], c = i[5], h = i[9], u = i[2], p = i[6], f = i[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Fe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(p, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Fe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Fe(p, -1, 1)), Math.abs(p) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Fe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(p, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(Fe(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-Fe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(p, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return to.makeRotationFromQuaternion(t), this.setFromRotationMatrix(to, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return eo.setFromEuler(this), this.setFromQuaternion(eo, t);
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
vn.DEFAULT_ORDER = "XYZ";
class al {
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
let nc = 0;
const no = /* @__PURE__ */ new w(), yi = /* @__PURE__ */ new ys(), bn = /* @__PURE__ */ new ae(), Hs = /* @__PURE__ */ new w(), ns = /* @__PURE__ */ new w(), ic = /* @__PURE__ */ new w(), sc = /* @__PURE__ */ new ys(), io = /* @__PURE__ */ new w(1, 0, 0), so = /* @__PURE__ */ new w(0, 1, 0), ro = /* @__PURE__ */ new w(0, 0, 1), ao = { type: "added" }, rc = { type: "removed" }, Si = { type: "childadded", child: null }, Gr = { type: "childremoved", child: null };
class Te extends Hi {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: nc++ }), this.uuid = kn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Te.DEFAULT_UP.clone();
    const t = new w(), e = new vn(), n = new ys(), i = new w(1, 1, 1);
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
        value: new ae()
      },
      normalMatrix: {
        value: new Ht()
      }
    }), this.matrix = new ae(), this.matrixWorld = new ae(), this.matrixAutoUpdate = Te.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new al(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return yi.setFromAxisAngle(t, e), this.quaternion.multiply(yi), this;
  }
  rotateOnWorldAxis(t, e) {
    return yi.setFromAxisAngle(t, e), this.quaternion.premultiply(yi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(io, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(so, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(ro, t);
  }
  translateOnAxis(t, e) {
    return no.copy(t).applyQuaternion(this.quaternion), this.position.add(no.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(io, t);
  }
  translateY(t) {
    return this.translateOnAxis(so, t);
  }
  translateZ(t) {
    return this.translateOnAxis(ro, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(bn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Hs.copy(t) : Hs.set(t, e, n);
    const i = this.parent;
    this.updateWorldMatrix(!0, !1), ns.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? bn.lookAt(ns, Hs, this.up) : bn.lookAt(Hs, ns, this.up), this.quaternion.setFromRotationMatrix(bn), i && (bn.extractRotation(i.matrixWorld), yi.setFromRotationMatrix(bn), this.quaternion.premultiply(yi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(ao), Si.child = t, this.dispatchEvent(Si), Si.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(rc), Gr.child = t, this.dispatchEvent(Gr), Gr.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), bn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), bn.multiply(t.parent.matrixWorld)), t.applyMatrix4(bn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(ao), Si.child = t, this.dispatchEvent(Si), Si.child = null, this;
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
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ns, t, ic), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ns, sc, t), t;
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
      const o = a(t.geometries), l = a(t.materials), c = a(t.textures), h = a(t.images), u = a(t.shapes), p = a(t.skeletons), f = a(t.animations), m = a(t.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), p.length > 0 && (n.skeletons = p), f.length > 0 && (n.animations = f), m.length > 0 && (n.nodes = m);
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
Te.DEFAULT_UP = /* @__PURE__ */ new w(0, 1, 0);
Te.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const ln = /* @__PURE__ */ new w(), wn = /* @__PURE__ */ new w(), Vr = /* @__PURE__ */ new w(), An = /* @__PURE__ */ new w(), Ti = /* @__PURE__ */ new w(), Ei = /* @__PURE__ */ new w(), oo = /* @__PURE__ */ new w(), Hr = /* @__PURE__ */ new w(), Wr = /* @__PURE__ */ new w(), Xr = /* @__PURE__ */ new w(), qr = /* @__PURE__ */ new fe(), Yr = /* @__PURE__ */ new fe(), $r = /* @__PURE__ */ new fe();
class sn {
  constructor(t = new w(), e = new w(), n = new w()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, i) {
    i.subVectors(n, e), ln.subVectors(t, e), i.cross(ln);
    const r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, i, r) {
    ln.subVectors(i, e), wn.subVectors(n, e), Vr.subVectors(t, e);
    const a = ln.dot(ln), o = ln.dot(wn), l = ln.dot(Vr), c = wn.dot(wn), h = wn.dot(Vr), u = a * c - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const p = 1 / u, f = (c * l - o * h) * p, m = (a * h - o * l) * p;
    return r.set(1 - f - m, m, f);
  }
  static containsPoint(t, e, n, i) {
    return this.getBarycoord(t, e, n, i, An) === null ? !1 : An.x >= 0 && An.y >= 0 && An.x + An.y <= 1;
  }
  static getInterpolation(t, e, n, i, r, a, o, l) {
    return this.getBarycoord(t, e, n, i, An) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, An.x), l.addScaledVector(a, An.y), l.addScaledVector(o, An.z), l);
  }
  static getInterpolatedAttribute(t, e, n, i, r, a) {
    return qr.setScalar(0), Yr.setScalar(0), $r.setScalar(0), qr.fromBufferAttribute(t, e), Yr.fromBufferAttribute(t, n), $r.fromBufferAttribute(t, i), a.setScalar(0), a.addScaledVector(qr, r.x), a.addScaledVector(Yr, r.y), a.addScaledVector($r, r.z), a;
  }
  static isFrontFacing(t, e, n, i) {
    return ln.subVectors(n, e), wn.subVectors(t, e), ln.cross(wn).dot(i) < 0;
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
    return ln.subVectors(this.c, this.b), wn.subVectors(this.a, this.b), ln.cross(wn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return sn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return sn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, i, r) {
    return sn.getInterpolation(t, this.a, this.b, this.c, e, n, i, r);
  }
  containsPoint(t) {
    return sn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return sn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, i = this.b, r = this.c;
    let a, o;
    Ti.subVectors(i, n), Ei.subVectors(r, n), Hr.subVectors(t, n);
    const l = Ti.dot(Hr), c = Ei.dot(Hr);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    Wr.subVectors(t, i);
    const h = Ti.dot(Wr), u = Ei.dot(Wr);
    if (h >= 0 && u <= h)
      return e.copy(i);
    const p = l * u - h * c;
    if (p <= 0 && l >= 0 && h <= 0)
      return a = l / (l - h), e.copy(n).addScaledVector(Ti, a);
    Xr.subVectors(t, r);
    const f = Ti.dot(Xr), m = Ei.dot(Xr);
    if (m >= 0 && f <= m)
      return e.copy(r);
    const _ = f * c - l * m;
    if (_ <= 0 && c >= 0 && m <= 0)
      return o = c / (c - m), e.copy(n).addScaledVector(Ei, o);
    const g = h * m - f * u;
    if (g <= 0 && u - h >= 0 && f - m >= 0)
      return oo.subVectors(r, i), o = (u - h) / (u - h + (f - m)), e.copy(i).addScaledVector(oo, o);
    const d = 1 / (g + _ + p);
    return a = _ * d, o = p * d, e.copy(n).addScaledVector(Ti, a).addScaledVector(Ei, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const ol = {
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
}, On = { h: 0, s: 0, l: 0 }, Ws = { h: 0, s: 0, l: 0 };
function Kr(s, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? s + (t - s) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? s + (t - s) * 6 * (2 / 3 - e) : s;
}
class St {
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
  setHex(t, e = Ye) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, ee.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, i = ee.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, ee.toWorkingColorSpace(this, i), this;
  }
  setHSL(t, e, n, i = ee.workingColorSpace) {
    if (t = Hl(t, 1), e = Fe(e, 0, 1), n = Fe(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = Kr(a, r, t + 1 / 3), this.g = Kr(a, r, t), this.b = Kr(a, r, t - 1 / 3);
    }
    return ee.toWorkingColorSpace(this, i), this;
  }
  setStyle(t, e = Ye) {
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
  setColorName(t, e = Ye) {
    const n = ol[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Rn(t.r), this.g = Rn(t.g), this.b = Rn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Oi(t.r), this.g = Oi(t.g), this.b = Oi(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Ye) {
    return ee.fromWorkingColorSpace(ze.copy(this), t), Math.round(Fe(ze.r * 255, 0, 255)) * 65536 + Math.round(Fe(ze.g * 255, 0, 255)) * 256 + Math.round(Fe(ze.b * 255, 0, 255));
  }
  getHexString(t = Ye) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = ee.workingColorSpace) {
    ee.fromWorkingColorSpace(ze.copy(this), e);
    const n = ze.r, i = ze.g, r = ze.b, a = Math.max(n, i, r), o = Math.min(n, i, r);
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
  getRGB(t, e = ee.workingColorSpace) {
    return ee.fromWorkingColorSpace(ze.copy(this), e), t.r = ze.r, t.g = ze.g, t.b = ze.b, t;
  }
  getStyle(t = Ye) {
    ee.fromWorkingColorSpace(ze.copy(this), t);
    const e = ze.r, n = ze.g, i = ze.b;
    return t !== Ye ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(On), this.setHSL(On.h + t, On.s + e, On.l + n);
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
    this.getHSL(On), t.getHSL(Ws);
    const n = Dr(On.h, Ws.h, e), i = Dr(On.s, Ws.s, e), r = Dr(On.l, Ws.l, e);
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
const ze = /* @__PURE__ */ new St();
St.NAMES = ol;
let ac = 0;
class Gn extends Hi {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: ac++ }), this.uuid = kn(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new St(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
class _e extends Gn {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new St(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new vn(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Ee = /* @__PURE__ */ new w(), Xs = /* @__PURE__ */ new lt();
class ke {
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
        Xs.fromBufferAttribute(this, e), Xs.applyMatrix3(t), this.setXY(e, Xs.x, Xs.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Ee.fromBufferAttribute(this, e), Ee.applyMatrix3(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ee.fromBufferAttribute(this, e), Ee.applyMatrix4(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ee.fromBufferAttribute(this, e), Ee.applyNormalMatrix(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ee.fromBufferAttribute(this, e), Ee.transformDirection(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = _n(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = de(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = de(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = de(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = de(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = de(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = de(e, this.array), n = de(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t *= this.itemSize, this.normalized && (e = de(e, this.array), n = de(n, this.array), i = de(i, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t *= this.itemSize, this.normalized && (e = de(e, this.array), n = de(n, this.array), i = de(i, this.array), r = de(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = i, this.array[t + 3] = r, this;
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
class ll extends ke {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class cl extends ke {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class ne extends ke {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let oc = 0;
const en = /* @__PURE__ */ new ae(), Zr = /* @__PURE__ */ new Te(), bi = /* @__PURE__ */ new w(), Je = /* @__PURE__ */ new ri(), is = /* @__PURE__ */ new ri(), Pe = /* @__PURE__ */ new w();
class Se extends Hi {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: oc++ }), this.uuid = kn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (il(t) ? cl : ll)(t, 1) : this.index = t, this;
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
    const i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(t), i.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return en.makeRotationFromQuaternion(t), this.applyMatrix4(en), this;
  }
  rotateX(t) {
    return en.makeRotationX(t), this.applyMatrix4(en), this;
  }
  rotateY(t) {
    return en.makeRotationY(t), this.applyMatrix4(en), this;
  }
  rotateZ(t) {
    return en.makeRotationZ(t), this.applyMatrix4(en), this;
  }
  translate(t, e, n) {
    return en.makeTranslation(t, e, n), this.applyMatrix4(en), this;
  }
  scale(t, e, n) {
    return en.makeScale(t, e, n), this.applyMatrix4(en), this;
  }
  lookAt(t) {
    return Zr.lookAt(t), Zr.updateMatrix(), this.applyMatrix4(Zr.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(bi).negate(), this.translate(bi.x, bi.y, bi.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let i = 0, r = t.length; i < r; i++) {
        const a = t[i];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new ne(n, 3));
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
    this.boundingBox === null && (this.boundingBox = new ri());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new w(-1 / 0, -1 / 0, -1 / 0),
        new w(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, i = e.length; n < i; n++) {
          const r = e[n];
          Je.setFromBufferAttribute(r), this.morphTargetsRelative ? (Pe.addVectors(this.boundingBox.min, Je.min), this.boundingBox.expandByPoint(Pe), Pe.addVectors(this.boundingBox.max, Je.max), this.boundingBox.expandByPoint(Pe)) : (this.boundingBox.expandByPoint(Je.min), this.boundingBox.expandByPoint(Je.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new ai());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new w(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Je.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          is.setFromBufferAttribute(o), this.morphTargetsRelative ? (Pe.addVectors(Je.min, is.min), Je.expandByPoint(Pe), Pe.addVectors(Je.max, is.max), Je.expandByPoint(Pe)) : (Je.expandByPoint(is.min), Je.expandByPoint(is.max));
        }
      Je.getCenter(n);
      let i = 0;
      for (let r = 0, a = t.count; r < a; r++)
        Pe.fromBufferAttribute(t, r), i = Math.max(i, n.distanceToSquared(Pe));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = o.count; c < h; c++)
            Pe.fromBufferAttribute(o, c), l && (bi.fromBufferAttribute(t, c), Pe.add(bi)), i = Math.max(i, n.distanceToSquared(Pe));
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
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new ke(new Float32Array(4 * n.count), 4));
    const a = this.getAttribute("tangent"), o = [], l = [];
    for (let P = 0; P < n.count; P++)
      o[P] = new w(), l[P] = new w();
    const c = new w(), h = new w(), u = new w(), p = new lt(), f = new lt(), m = new lt(), _ = new w(), g = new w();
    function d(P, S, M) {
      c.fromBufferAttribute(n, P), h.fromBufferAttribute(n, S), u.fromBufferAttribute(n, M), p.fromBufferAttribute(r, P), f.fromBufferAttribute(r, S), m.fromBufferAttribute(r, M), h.sub(c), u.sub(c), f.sub(p), m.sub(p);
      const L = 1 / (f.x * m.y - m.x * f.y);
      isFinite(L) && (_.copy(h).multiplyScalar(m.y).addScaledVector(u, -f.y).multiplyScalar(L), g.copy(u).multiplyScalar(f.x).addScaledVector(h, -m.x).multiplyScalar(L), o[P].add(_), o[S].add(_), o[M].add(_), l[P].add(g), l[S].add(g), l[M].add(g));
    }
    let b = this.groups;
    b.length === 0 && (b = [{
      start: 0,
      count: t.count
    }]);
    for (let P = 0, S = b.length; P < S; ++P) {
      const M = b[P], L = M.start, k = M.count;
      for (let z = L, H = L + k; z < H; z += 3)
        d(
          t.getX(z + 0),
          t.getX(z + 1),
          t.getX(z + 2)
        );
    }
    const E = new w(), x = new w(), F = new w(), C = new w();
    function R(P) {
      F.fromBufferAttribute(i, P), C.copy(F);
      const S = o[P];
      E.copy(S), E.sub(F.multiplyScalar(F.dot(S))).normalize(), x.crossVectors(C, S);
      const L = x.dot(l[P]) < 0 ? -1 : 1;
      a.setXYZW(P, E.x, E.y, E.z, L);
    }
    for (let P = 0, S = b.length; P < S; ++P) {
      const M = b[P], L = M.start, k = M.count;
      for (let z = L, H = L + k; z < H; z += 3)
        R(t.getX(z + 0)), R(t.getX(z + 1)), R(t.getX(z + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new ke(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let p = 0, f = n.count; p < f; p++)
          n.setXYZ(p, 0, 0, 0);
      const i = new w(), r = new w(), a = new w(), o = new w(), l = new w(), c = new w(), h = new w(), u = new w();
      if (t)
        for (let p = 0, f = t.count; p < f; p += 3) {
          const m = t.getX(p + 0), _ = t.getX(p + 1), g = t.getX(p + 2);
          i.fromBufferAttribute(e, m), r.fromBufferAttribute(e, _), a.fromBufferAttribute(e, g), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), o.fromBufferAttribute(n, m), l.fromBufferAttribute(n, _), c.fromBufferAttribute(n, g), o.add(h), l.add(h), c.add(h), n.setXYZ(m, o.x, o.y, o.z), n.setXYZ(_, l.x, l.y, l.z), n.setXYZ(g, c.x, c.y, c.z);
        }
      else
        for (let p = 0, f = e.count; p < f; p += 3)
          i.fromBufferAttribute(e, p + 0), r.fromBufferAttribute(e, p + 1), a.fromBufferAttribute(e, p + 2), h.subVectors(a, r), u.subVectors(i, r), h.cross(u), n.setXYZ(p + 0, h.x, h.y, h.z), n.setXYZ(p + 1, h.x, h.y, h.z), n.setXYZ(p + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      Pe.fromBufferAttribute(t, e), Pe.normalize(), t.setXYZ(e, Pe.x, Pe.y, Pe.z);
  }
  toNonIndexed() {
    function t(o, l) {
      const c = o.array, h = o.itemSize, u = o.normalized, p = new c.constructor(l.length * h);
      let f = 0, m = 0;
      for (let _ = 0, g = l.length; _ < g; _++) {
        o.isInterleavedBufferAttribute ? f = l[_] * o.data.stride + o.offset : f = l[_] * h;
        for (let d = 0; d < h; d++)
          p[m++] = c[f++];
      }
      return new ke(p, h, u);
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
        const p = c[h], f = t(p, n);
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
    const i = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l], h = [];
      for (let u = 0, p = c.length; u < p; u++) {
        const f = c[u];
        h.push(f.toJSON(t.data));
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
      for (let p = 0, f = u.length; p < f; p++)
        h.push(u[p].clone(e));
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
const lo = /* @__PURE__ */ new ae(), Zn = /* @__PURE__ */ new Sa(), qs = /* @__PURE__ */ new ai(), co = /* @__PURE__ */ new w(), Ys = /* @__PURE__ */ new w(), $s = /* @__PURE__ */ new w(), Ks = /* @__PURE__ */ new w(), Jr = /* @__PURE__ */ new w(), Zs = /* @__PURE__ */ new w(), ho = /* @__PURE__ */ new w(), Js = /* @__PURE__ */ new w();
class ot extends Te {
  constructor(t = new Se(), e = new _e()) {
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
      Zs.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = o[l], u = r[l];
        h !== 0 && (Jr.fromBufferAttribute(u, t), a ? Zs.addScaledVector(Jr, h) : Zs.addScaledVector(Jr.sub(e), h));
      }
      e.add(Zs);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), qs.copy(n.boundingSphere), qs.applyMatrix4(r), Zn.copy(t.ray).recast(t.near), !(qs.containsPoint(Zn.origin) === !1 && (Zn.intersectSphere(qs, co) === null || Zn.origin.distanceToSquared(co) > (t.far - t.near) ** 2)) && (lo.copy(r).invert(), Zn.copy(t.ray).applyMatrix4(lo), !(n.boundingBox !== null && Zn.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, Zn)));
  }
  _computeIntersections(t, e, n) {
    let i;
    const r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, p = r.groups, f = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let m = 0, _ = p.length; m < _; m++) {
          const g = p[m], d = a[g.materialIndex], b = Math.max(g.start, f.start), E = Math.min(o.count, Math.min(g.start + g.count, f.start + f.count));
          for (let x = b, F = E; x < F; x += 3) {
            const C = o.getX(x), R = o.getX(x + 1), P = o.getX(x + 2);
            i = js(this, d, t, n, c, h, u, C, R, P), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = g.materialIndex, e.push(i));
          }
        }
      else {
        const m = Math.max(0, f.start), _ = Math.min(o.count, f.start + f.count);
        for (let g = m, d = _; g < d; g += 3) {
          const b = o.getX(g), E = o.getX(g + 1), x = o.getX(g + 2);
          i = js(this, a, t, n, c, h, u, b, E, x), i && (i.faceIndex = Math.floor(g / 3), e.push(i));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(a))
        for (let m = 0, _ = p.length; m < _; m++) {
          const g = p[m], d = a[g.materialIndex], b = Math.max(g.start, f.start), E = Math.min(l.count, Math.min(g.start + g.count, f.start + f.count));
          for (let x = b, F = E; x < F; x += 3) {
            const C = x, R = x + 1, P = x + 2;
            i = js(this, d, t, n, c, h, u, C, R, P), i && (i.faceIndex = Math.floor(x / 3), i.face.materialIndex = g.materialIndex, e.push(i));
          }
        }
      else {
        const m = Math.max(0, f.start), _ = Math.min(l.count, f.start + f.count);
        for (let g = m, d = _; g < d; g += 3) {
          const b = g, E = g + 1, x = g + 2;
          i = js(this, a, t, n, c, h, u, b, E, x), i && (i.faceIndex = Math.floor(g / 3), e.push(i));
        }
      }
  }
}
function lc(s, t, e, n, i, r, a, o) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(a, r, i, !0, o) : l = n.intersectTriangle(i, r, a, t.side === 0, o), l === null) return null;
  Js.copy(o), Js.applyMatrix4(s.matrixWorld);
  const c = e.ray.origin.distanceTo(Js);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: Js.clone(),
    object: s
  };
}
function js(s, t, e, n, i, r, a, o, l, c) {
  s.getVertexPosition(o, Ys), s.getVertexPosition(l, $s), s.getVertexPosition(c, Ks);
  const h = lc(s, t, e, n, Ys, $s, Ks, ho);
  if (h) {
    const u = new w();
    sn.getBarycoord(ho, Ys, $s, Ks, u), i && (h.uv = sn.getInterpolatedAttribute(i, o, l, c, u, new lt())), r && (h.uv1 = sn.getInterpolatedAttribute(r, o, l, c, u, new lt())), a && (h.normal = sn.getInterpolatedAttribute(a, o, l, c, u, new w()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const p = {
      a: o,
      b: l,
      c,
      normal: new w(),
      materialIndex: 0
    };
    sn.getNormal(Ys, $s, Ks, p.normal), h.face = p, h.barycoord = u;
  }
  return h;
}
class he extends Se {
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
    let p = 0, f = 0;
    m("z", "y", "x", -1, -1, n, e, t, a, r, 0), m("z", "y", "x", 1, -1, n, e, -t, a, r, 1), m("x", "z", "y", 1, 1, t, n, e, i, a, 2), m("x", "z", "y", 1, -1, t, n, -e, i, a, 3), m("x", "y", "z", 1, -1, t, e, n, i, r, 4), m("x", "y", "z", -1, -1, t, e, -n, i, r, 5), this.setIndex(l), this.setAttribute("position", new ne(c, 3)), this.setAttribute("normal", new ne(h, 3)), this.setAttribute("uv", new ne(u, 2));
    function m(_, g, d, b, E, x, F, C, R, P, S) {
      const M = x / R, L = F / P, k = x / 2, z = F / 2, H = C / 2, et = R + 1, $ = P + 1;
      let rt = 0, q = 0;
      const ut = new w();
      for (let xt = 0; xt < $; xt++) {
        const Rt = xt * L - z;
        for (let Vt = 0; Vt < et; Vt++) {
          const se = Vt * M - k;
          ut[_] = se * b, ut[g] = Rt * E, ut[d] = H, c.push(ut.x, ut.y, ut.z), ut[_] = 0, ut[g] = 0, ut[d] = C > 0 ? 1 : -1, h.push(ut.x, ut.y, ut.z), u.push(Vt / R), u.push(1 - xt / P), rt += 1;
        }
      }
      for (let xt = 0; xt < P; xt++)
        for (let Rt = 0; Rt < R; Rt++) {
          const Vt = p + Rt + et * xt, se = p + Rt + et * (xt + 1), Z = p + (Rt + 1) + et * (xt + 1), at = p + (Rt + 1) + et * xt;
          l.push(Vt, se, at), l.push(se, Z, at), q += 6;
        }
      o.addGroup(f, q, S), f += q, p += rt;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new he(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function ki(s) {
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
function He(s) {
  const t = {};
  for (let e = 0; e < s.length; e++) {
    const n = ki(s[e]);
    for (const i in n)
      t[i] = n[i];
  }
  return t;
}
function cc(s) {
  const t = [];
  for (let e = 0; e < s.length; e++)
    t.push(s[e].clone());
  return t;
}
function hl(s) {
  const t = s.getRenderTarget();
  return t === null ? s.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : ee.workingColorSpace;
}
const mr = { clone: ki, merge: He };
var hc = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, uc = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Le extends Gn {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = hc, this.fragmentShader = uc, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = ki(t.uniforms), this.uniformsGroups = cc(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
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
class ul extends Te {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new ae(), this.projectionMatrix = new ae(), this.projectionMatrixInverse = new ae(), this.coordinateSystem = 2e3;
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
const zn = /* @__PURE__ */ new w(), uo = /* @__PURE__ */ new lt(), fo = /* @__PURE__ */ new lt();
class je extends ul {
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
    this.fov = ga * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(Lr * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return ga * 2 * Math.atan(
      Math.tan(Lr * 0.5 * this.fov) / this.zoom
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
    zn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(zn.x, zn.y).multiplyScalar(-t / zn.z), zn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(zn.x, zn.y).multiplyScalar(-t / zn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, uo, fo), e.subVectors(fo, uo);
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
    let e = t * Math.tan(Lr * 0.5 * this.fov) / this.zoom, n = 2 * e, i = this.aspect * n, r = -0.5 * i;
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
const wi = -90, Ai = 1;
class dc extends Te {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const i = new je(wi, Ai, t, e);
    i.layers = this.layers, this.add(i);
    const r = new je(wi, Ai, t, e);
    r.layers = this.layers, this.add(r);
    const a = new je(wi, Ai, t, e);
    a.layers = this.layers, this.add(a);
    const o = new je(wi, Ai, t, e);
    o.layers = this.layers, this.add(o);
    const l = new je(wi, Ai, t, e);
    l.layers = this.layers, this.add(l);
    const c = new je(wi, Ai, t, e);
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
    const [r, a, o, l, c, h] = this.children, u = t.getRenderTarget(), p = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), m = t.xr.enabled;
    t.xr.enabled = !1;
    const _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, i), t.render(e, r), t.setRenderTarget(n, 1, i), t.render(e, a), t.setRenderTarget(n, 2, i), t.render(e, o), t.setRenderTarget(n, 3, i), t.render(e, l), t.setRenderTarget(n, 4, i), t.render(e, c), n.texture.generateMipmaps = _, t.setRenderTarget(n, 5, i), t.render(e, h), t.setRenderTarget(u, p, f), t.xr.enabled = m, n.texture.needsPMREMUpdate = !0;
  }
}
class dl extends Ie {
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
class fc extends un {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new dl(i, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, i = new he(5, 5, 5), r = new Le({
      name: "CubemapFromEquirect",
      uniforms: ki(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const a = new ot(i, r), o = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new dc(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, i) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, i);
    t.setRenderTarget(r);
  }
}
const jr = /* @__PURE__ */ new w(), pc = /* @__PURE__ */ new w(), mc = /* @__PURE__ */ new Ht();
class ti {
  constructor(t = new w(1, 0, 0), e = 0) {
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
    const i = jr.subVectors(n, e).cross(pc.subVectors(t, e)).normalize();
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
    const n = t.delta(jr), i = this.normal.dot(n);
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
    const n = e || mc.getNormalMatrix(t), i = this.coplanarPoint(jr).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
const Jn = /* @__PURE__ */ new ai(), Qs = /* @__PURE__ */ new w();
class Ta {
  constructor(t = new ti(), e = new ti(), n = new ti(), i = new ti(), r = new ti(), a = new ti()) {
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
    const n = this.planes, i = t.elements, r = i[0], a = i[1], o = i[2], l = i[3], c = i[4], h = i[5], u = i[6], p = i[7], f = i[8], m = i[9], _ = i[10], g = i[11], d = i[12], b = i[13], E = i[14], x = i[15];
    if (n[0].setComponents(l - r, p - c, g - f, x - d).normalize(), n[1].setComponents(l + r, p + c, g + f, x + d).normalize(), n[2].setComponents(l + a, p + h, g + m, x + b).normalize(), n[3].setComponents(l - a, p - h, g - m, x - b).normalize(), n[4].setComponents(l - o, p - u, g - _, x - E).normalize(), e === 2e3)
      n[5].setComponents(l + o, p + u, g + _, x + E).normalize();
    else if (e === 2001)
      n[5].setComponents(o, u, _, E).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Jn);
  }
  intersectsSprite(t) {
    return Jn.center.set(0, 0, 0), Jn.radius = 0.7071067811865476, Jn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Jn);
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
      if (Qs.x = i.normal.x > 0 ? t.max.x : t.min.x, Qs.y = i.normal.y > 0 ? t.max.y : t.min.y, Qs.z = i.normal.z > 0 ? t.max.z : t.min.z, i.distanceToPoint(Qs) < 0)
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
function fl() {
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
function gc(s) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(o, l) {
    const c = o.array, h = o.usage, u = c.byteLength, p = s.createBuffer();
    s.bindBuffer(l, p), s.bufferData(l, c, h), o.onUploadCallback();
    let f;
    if (c instanceof Float32Array)
      f = s.FLOAT;
    else if (c instanceof Uint16Array)
      o.isFloat16BufferAttribute ? f = s.HALF_FLOAT : f = s.UNSIGNED_SHORT;
    else if (c instanceof Int16Array)
      f = s.SHORT;
    else if (c instanceof Uint32Array)
      f = s.UNSIGNED_INT;
    else if (c instanceof Int32Array)
      f = s.INT;
    else if (c instanceof Int8Array)
      f = s.BYTE;
    else if (c instanceof Uint8Array)
      f = s.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray)
      f = s.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return {
      buffer: p,
      type: f,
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
      u.sort((f, m) => f.start - m.start);
      let p = 0;
      for (let f = 1; f < u.length; f++) {
        const m = u[p], _ = u[f];
        _.start <= m.start + m.count + 1 ? m.count = Math.max(
          m.count,
          _.start + _.count - m.start
        ) : (++p, u[p] = _);
      }
      u.length = p + 1;
      for (let f = 0, m = u.length; f < m; f++) {
        const _ = u[f];
        s.bufferSubData(
          c,
          _.start * h.BYTES_PER_ELEMENT,
          h,
          _.start,
          _.count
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
class nn extends Se {
  constructor(t = 1, e = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: i
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), l = Math.floor(i), c = o + 1, h = l + 1, u = t / o, p = e / l, f = [], m = [], _ = [], g = [];
    for (let d = 0; d < h; d++) {
      const b = d * p - a;
      for (let E = 0; E < c; E++) {
        const x = E * u - r;
        m.push(x, -b, 0), _.push(0, 0, 1), g.push(E / o), g.push(1 - d / l);
      }
    }
    for (let d = 0; d < l; d++)
      for (let b = 0; b < o; b++) {
        const E = b + c * d, x = b + c * (d + 1), F = b + 1 + c * (d + 1), C = b + 1 + c * d;
        f.push(E, x, C), f.push(x, F, C);
      }
    this.setIndex(f), this.setAttribute("position", new ne(m, 3)), this.setAttribute("normal", new ne(_, 3)), this.setAttribute("uv", new ne(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new nn(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var _c = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, vc = `#ifdef USE_ALPHAHASH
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
#endif`, xc = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Mc = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, yc = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Sc = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Tc = `#ifdef USE_AOMAP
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
#endif`, Ec = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, bc = `#ifdef USE_BATCHING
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
#endif`, wc = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Ac = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Cc = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Rc = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, Pc = `#ifdef USE_IRIDESCENCE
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
#endif`, Lc = `#ifdef USE_BUMPMAP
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
#endif`, Dc = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, Fc = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Ic = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Uc = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Nc = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Bc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Oc = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, zc = `#if defined( USE_COLOR_ALPHA )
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
#endif`, kc = `#define PI 3.141592653589793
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
} // validated`, Gc = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Vc = `vec3 transformedNormal = objectNormal;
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
#endif`, Hc = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Wc = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Xc = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, qc = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Yc = "gl_FragColor = linearToOutputTexel( gl_FragColor );", $c = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Kc = `#ifdef USE_ENVMAP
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
#endif`, Zc = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Jc = `#ifdef USE_ENVMAP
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
#endif`, jc = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Qc = `#ifdef USE_ENVMAP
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
#endif`, th = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, eh = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, nh = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, ih = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, sh = `#ifdef USE_GRADIENTMAP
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
}`, rh = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, ah = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, oh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, lh = `uniform bool receiveShadow;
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
#endif`, ch = `#ifdef USE_ENVMAP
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
#endif`, hh = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, uh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, dh = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, fh = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, ph = `PhysicalMaterial material;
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
#endif`, mh = `struct PhysicalMaterial {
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
}`, gh = `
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
#endif`, _h = `#if defined( RE_IndirectDiffuse )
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
#endif`, vh = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, xh = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Mh = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, yh = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Sh = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Th = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Eh = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, bh = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, wh = `#if defined( USE_POINTS_UV )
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
#endif`, Ah = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, Ch = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Rh = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, Ph = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, Lh = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Dh = `#ifdef USE_MORPHTARGETS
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
#endif`, Fh = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, Ih = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, Uh = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, Nh = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Bh = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Oh = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, zh = `#ifdef USE_NORMALMAP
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
#endif`, kh = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Gh = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Vh = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Hh = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Wh = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Xh = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, qh = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Yh = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, $h = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Kh = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Zh = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Jh = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, jh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Qh = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, tu = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, eu = `float getShadowMask() {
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
}`, nu = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, iu = `#ifdef USE_SKINNING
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
#endif`, su = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, ru = `#ifdef USE_SKINNING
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
#endif`, au = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, ou = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, lu = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, cu = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, hu = `#ifdef USE_TRANSMISSION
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
#endif`, uu = `#ifdef USE_TRANSMISSION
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
#endif`, du = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, fu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, pu = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, mu = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const gu = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, _u = `uniform sampler2D t2D;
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
}`, vu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, xu = `#ifdef ENVMAP_TYPE_CUBE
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
}`, Mu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, yu = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Su = `#include <common>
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
}`, Tu = `#if DEPTH_PACKING == 3200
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
}`, Eu = `#define DISTANCE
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
}`, bu = `#define DISTANCE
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
}`, wu = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Au = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Cu = `uniform float scale;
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
}`, Ru = `uniform vec3 diffuse;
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
}`, Pu = `#include <common>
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
}`, Lu = `uniform vec3 diffuse;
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
}`, Du = `#define LAMBERT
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
}`, Fu = `#define LAMBERT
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
}`, Iu = `#define MATCAP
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
}`, Uu = `#define MATCAP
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
}`, Nu = `#define NORMAL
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
}`, Bu = `#define NORMAL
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
}`, Ou = `#define PHONG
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
}`, zu = `#define PHONG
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
}`, ku = `#define STANDARD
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
}`, Gu = `#define STANDARD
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
}`, Vu = `#define TOON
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
}`, Hu = `#define TOON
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
}`, Wu = `uniform float size;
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
}`, Xu = `uniform vec3 diffuse;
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
}`, qu = `#include <common>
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
}`, Yu = `uniform vec3 color;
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
}`, $u = `uniform float rotation;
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
}`, Ku = `uniform vec3 diffuse;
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
}`, Xt = {
  alphahash_fragment: _c,
  alphahash_pars_fragment: vc,
  alphamap_fragment: xc,
  alphamap_pars_fragment: Mc,
  alphatest_fragment: yc,
  alphatest_pars_fragment: Sc,
  aomap_fragment: Tc,
  aomap_pars_fragment: Ec,
  batching_pars_vertex: bc,
  batching_vertex: wc,
  begin_vertex: Ac,
  beginnormal_vertex: Cc,
  bsdfs: Rc,
  iridescence_fragment: Pc,
  bumpmap_pars_fragment: Lc,
  clipping_planes_fragment: Dc,
  clipping_planes_pars_fragment: Fc,
  clipping_planes_pars_vertex: Ic,
  clipping_planes_vertex: Uc,
  color_fragment: Nc,
  color_pars_fragment: Bc,
  color_pars_vertex: Oc,
  color_vertex: zc,
  common: kc,
  cube_uv_reflection_fragment: Gc,
  defaultnormal_vertex: Vc,
  displacementmap_pars_vertex: Hc,
  displacementmap_vertex: Wc,
  emissivemap_fragment: Xc,
  emissivemap_pars_fragment: qc,
  colorspace_fragment: Yc,
  colorspace_pars_fragment: $c,
  envmap_fragment: Kc,
  envmap_common_pars_fragment: Zc,
  envmap_pars_fragment: Jc,
  envmap_pars_vertex: jc,
  envmap_physical_pars_fragment: ch,
  envmap_vertex: Qc,
  fog_vertex: th,
  fog_pars_vertex: eh,
  fog_fragment: nh,
  fog_pars_fragment: ih,
  gradientmap_pars_fragment: sh,
  lightmap_pars_fragment: rh,
  lights_lambert_fragment: ah,
  lights_lambert_pars_fragment: oh,
  lights_pars_begin: lh,
  lights_toon_fragment: hh,
  lights_toon_pars_fragment: uh,
  lights_phong_fragment: dh,
  lights_phong_pars_fragment: fh,
  lights_physical_fragment: ph,
  lights_physical_pars_fragment: mh,
  lights_fragment_begin: gh,
  lights_fragment_maps: _h,
  lights_fragment_end: vh,
  logdepthbuf_fragment: xh,
  logdepthbuf_pars_fragment: Mh,
  logdepthbuf_pars_vertex: yh,
  logdepthbuf_vertex: Sh,
  map_fragment: Th,
  map_pars_fragment: Eh,
  map_particle_fragment: bh,
  map_particle_pars_fragment: wh,
  metalnessmap_fragment: Ah,
  metalnessmap_pars_fragment: Ch,
  morphinstance_vertex: Rh,
  morphcolor_vertex: Ph,
  morphnormal_vertex: Lh,
  morphtarget_pars_vertex: Dh,
  morphtarget_vertex: Fh,
  normal_fragment_begin: Ih,
  normal_fragment_maps: Uh,
  normal_pars_fragment: Nh,
  normal_pars_vertex: Bh,
  normal_vertex: Oh,
  normalmap_pars_fragment: zh,
  clearcoat_normal_fragment_begin: kh,
  clearcoat_normal_fragment_maps: Gh,
  clearcoat_pars_fragment: Vh,
  iridescence_pars_fragment: Hh,
  opaque_fragment: Wh,
  packing: Xh,
  premultiplied_alpha_fragment: qh,
  project_vertex: Yh,
  dithering_fragment: $h,
  dithering_pars_fragment: Kh,
  roughnessmap_fragment: Zh,
  roughnessmap_pars_fragment: Jh,
  shadowmap_pars_fragment: jh,
  shadowmap_pars_vertex: Qh,
  shadowmap_vertex: tu,
  shadowmask_pars_fragment: eu,
  skinbase_vertex: nu,
  skinning_pars_vertex: iu,
  skinning_vertex: su,
  skinnormal_vertex: ru,
  specularmap_fragment: au,
  specularmap_pars_fragment: ou,
  tonemapping_fragment: lu,
  tonemapping_pars_fragment: cu,
  transmission_fragment: hu,
  transmission_pars_fragment: uu,
  uv_pars_fragment: du,
  uv_pars_vertex: fu,
  uv_vertex: pu,
  worldpos_vertex: mu,
  background_vert: gu,
  background_frag: _u,
  backgroundCube_vert: vu,
  backgroundCube_frag: xu,
  cube_vert: Mu,
  cube_frag: yu,
  depth_vert: Su,
  depth_frag: Tu,
  distanceRGBA_vert: Eu,
  distanceRGBA_frag: bu,
  equirect_vert: wu,
  equirect_frag: Au,
  linedashed_vert: Cu,
  linedashed_frag: Ru,
  meshbasic_vert: Pu,
  meshbasic_frag: Lu,
  meshlambert_vert: Du,
  meshlambert_frag: Fu,
  meshmatcap_vert: Iu,
  meshmatcap_frag: Uu,
  meshnormal_vert: Nu,
  meshnormal_frag: Bu,
  meshphong_vert: Ou,
  meshphong_frag: zu,
  meshphysical_vert: ku,
  meshphysical_frag: Gu,
  meshtoon_vert: Vu,
  meshtoon_frag: Hu,
  points_vert: Wu,
  points_frag: Xu,
  shadow_vert: qu,
  shadow_frag: Yu,
  sprite_vert: $u,
  sprite_frag: Ku
}, ft = {
  common: {
    diffuse: { value: /* @__PURE__ */ new St(16777215) },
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
    normalScale: { value: /* @__PURE__ */ new lt(1, 1) }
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
    fogColor: { value: /* @__PURE__ */ new St(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new St(16777215) },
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
    diffuse: { value: /* @__PURE__ */ new St(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new lt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Ht() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Ht() },
    alphaTest: { value: 0 }
  }
}, gn = {
  basic: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.specularmap,
      ft.envmap,
      ft.aomap,
      ft.lightmap,
      ft.fog
    ]),
    vertexShader: Xt.meshbasic_vert,
    fragmentShader: Xt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.specularmap,
      ft.envmap,
      ft.aomap,
      ft.lightmap,
      ft.emissivemap,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      ft.fog,
      ft.lights,
      {
        emissive: { value: /* @__PURE__ */ new St(0) }
      }
    ]),
    vertexShader: Xt.meshlambert_vert,
    fragmentShader: Xt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.specularmap,
      ft.envmap,
      ft.aomap,
      ft.lightmap,
      ft.emissivemap,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      ft.fog,
      ft.lights,
      {
        emissive: { value: /* @__PURE__ */ new St(0) },
        specular: { value: /* @__PURE__ */ new St(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Xt.meshphong_vert,
    fragmentShader: Xt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.envmap,
      ft.aomap,
      ft.lightmap,
      ft.emissivemap,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      ft.roughnessmap,
      ft.metalnessmap,
      ft.fog,
      ft.lights,
      {
        emissive: { value: /* @__PURE__ */ new St(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Xt.meshphysical_vert,
    fragmentShader: Xt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.aomap,
      ft.lightmap,
      ft.emissivemap,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      ft.gradientmap,
      ft.fog,
      ft.lights,
      {
        emissive: { value: /* @__PURE__ */ new St(0) }
      }
    ]),
    vertexShader: Xt.meshtoon_vert,
    fragmentShader: Xt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      ft.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Xt.meshmatcap_vert,
    fragmentShader: Xt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ He([
      ft.points,
      ft.fog
    ]),
    vertexShader: Xt.points_vert,
    fragmentShader: Xt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Xt.linedashed_vert,
    fragmentShader: Xt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.displacementmap
    ]),
    vertexShader: Xt.depth_vert,
    fragmentShader: Xt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.bumpmap,
      ft.normalmap,
      ft.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Xt.meshnormal_vert,
    fragmentShader: Xt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ He([
      ft.sprite,
      ft.fog
    ]),
    vertexShader: Xt.sprite_vert,
    fragmentShader: Xt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Ht() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Xt.background_vert,
    fragmentShader: Xt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Ht() }
    },
    vertexShader: Xt.backgroundCube_vert,
    fragmentShader: Xt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Xt.cube_vert,
    fragmentShader: Xt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Xt.equirect_vert,
    fragmentShader: Xt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ He([
      ft.common,
      ft.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new w() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Xt.distanceRGBA_vert,
    fragmentShader: Xt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ He([
      ft.lights,
      ft.fog,
      {
        color: { value: /* @__PURE__ */ new St(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Xt.shadow_vert,
    fragmentShader: Xt.shadow_frag
  }
};
gn.physical = {
  uniforms: /* @__PURE__ */ He([
    gn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Ht() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Ht() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new lt(1, 1) },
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
      sheenColor: { value: /* @__PURE__ */ new St(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Ht() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Ht() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Ht() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new lt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Ht() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new St(0) },
      specularColor: { value: /* @__PURE__ */ new St(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Ht() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Ht() },
      anisotropyVector: { value: /* @__PURE__ */ new lt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Ht() }
    }
  ]),
  vertexShader: Xt.meshphysical_vert,
  fragmentShader: Xt.meshphysical_frag
};
const tr = { r: 0, b: 0, g: 0 }, jn = /* @__PURE__ */ new vn(), Zu = /* @__PURE__ */ new ae();
function Ju(s, t, e, n, i, r, a) {
  const o = new St(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, p = 0, f = null;
  function m(b) {
    let E = b.isScene === !0 ? b.background : null;
    return E && E.isTexture && (E = (b.backgroundBlurriness > 0 ? e : t).get(E)), E;
  }
  function _(b) {
    let E = !1;
    const x = m(b);
    x === null ? d(o, l) : x && x.isColor && (d(x, 1), E = !0);
    const F = s.xr.getEnvironmentBlendMode();
    F === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : F === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (s.autoClear || E) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil));
  }
  function g(b, E) {
    const x = m(E);
    x && (x.isCubeTexture || x.mapping === 306) ? (h === void 0 && (h = new ot(
      new he(1, 1, 1),
      new Le({
        name: "BackgroundCubeMaterial",
        uniforms: ki(gn.backgroundCube.uniforms),
        vertexShader: gn.backgroundCube.vertexShader,
        fragmentShader: gn.backgroundCube.fragmentShader,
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
    }), i.update(h)), jn.copy(E.backgroundRotation), jn.x *= -1, jn.y *= -1, jn.z *= -1, x.isCubeTexture && x.isRenderTargetTexture === !1 && (jn.y *= -1, jn.z *= -1), h.material.uniforms.envMap.value = x, h.material.uniforms.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = E.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = E.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zu.makeRotationFromEuler(jn)), h.material.toneMapped = ee.getTransfer(x.colorSpace) !== ue, (u !== x || p !== x.version || f !== s.toneMapping) && (h.material.needsUpdate = !0, u = x, p = x.version, f = s.toneMapping), h.layers.enableAll(), b.unshift(h, h.geometry, h.material, 0, 0, null)) : x && x.isTexture && (c === void 0 && (c = new ot(
      new nn(2, 2),
      new Le({
        name: "BackgroundMaterial",
        uniforms: ki(gn.background.uniforms),
        vertexShader: gn.background.vertexShader,
        fragmentShader: gn.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), i.update(c)), c.material.uniforms.t2D.value = x, c.material.uniforms.backgroundIntensity.value = E.backgroundIntensity, c.material.toneMapped = ee.getTransfer(x.colorSpace) !== ue, x.matrixAutoUpdate === !0 && x.updateMatrix(), c.material.uniforms.uvTransform.value.copy(x.matrix), (u !== x || p !== x.version || f !== s.toneMapping) && (c.material.needsUpdate = !0, u = x, p = x.version, f = s.toneMapping), c.layers.enableAll(), b.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function d(b, E) {
    b.getRGB(tr, hl(s)), n.buffers.color.setClear(tr.r, tr.g, tr.b, E, a);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(b, E = 1) {
      o.set(b), l = E, d(o, l);
    },
    getClearAlpha: function() {
      return l;
    },
    setClearAlpha: function(b) {
      l = b, d(o, l);
    },
    render: _,
    addToRenderList: g
  };
}
function ju(s, t) {
  const e = s.getParameter(s.MAX_VERTEX_ATTRIBS), n = {}, i = p(null);
  let r = i, a = !1;
  function o(M, L, k, z, H) {
    let et = !1;
    const $ = u(z, k, L);
    r !== $ && (r = $, c(r.object)), et = f(M, z, k, H), et && m(M, z, k, H), H !== null && t.update(H, s.ELEMENT_ARRAY_BUFFER), (et || a) && (a = !1, x(M, L, k, z), H !== null && s.bindBuffer(s.ELEMENT_ARRAY_BUFFER, t.get(H).buffer));
  }
  function l() {
    return s.createVertexArray();
  }
  function c(M) {
    return s.bindVertexArray(M);
  }
  function h(M) {
    return s.deleteVertexArray(M);
  }
  function u(M, L, k) {
    const z = k.wireframe === !0;
    let H = n[M.id];
    H === void 0 && (H = {}, n[M.id] = H);
    let et = H[L.id];
    et === void 0 && (et = {}, H[L.id] = et);
    let $ = et[z];
    return $ === void 0 && ($ = p(l()), et[z] = $), $;
  }
  function p(M) {
    const L = [], k = [], z = [];
    for (let H = 0; H < e; H++)
      L[H] = 0, k[H] = 0, z[H] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: L,
      enabledAttributes: k,
      attributeDivisors: z,
      object: M,
      attributes: {},
      index: null
    };
  }
  function f(M, L, k, z) {
    const H = r.attributes, et = L.attributes;
    let $ = 0;
    const rt = k.getAttributes();
    for (const q in rt)
      if (rt[q].location >= 0) {
        const xt = H[q];
        let Rt = et[q];
        if (Rt === void 0 && (q === "instanceMatrix" && M.instanceMatrix && (Rt = M.instanceMatrix), q === "instanceColor" && M.instanceColor && (Rt = M.instanceColor)), xt === void 0 || xt.attribute !== Rt || Rt && xt.data !== Rt.data) return !0;
        $++;
      }
    return r.attributesNum !== $ || r.index !== z;
  }
  function m(M, L, k, z) {
    const H = {}, et = L.attributes;
    let $ = 0;
    const rt = k.getAttributes();
    for (const q in rt)
      if (rt[q].location >= 0) {
        let xt = et[q];
        xt === void 0 && (q === "instanceMatrix" && M.instanceMatrix && (xt = M.instanceMatrix), q === "instanceColor" && M.instanceColor && (xt = M.instanceColor));
        const Rt = {};
        Rt.attribute = xt, xt && xt.data && (Rt.data = xt.data), H[q] = Rt, $++;
      }
    r.attributes = H, r.attributesNum = $, r.index = z;
  }
  function _() {
    const M = r.newAttributes;
    for (let L = 0, k = M.length; L < k; L++)
      M[L] = 0;
  }
  function g(M) {
    d(M, 0);
  }
  function d(M, L) {
    const k = r.newAttributes, z = r.enabledAttributes, H = r.attributeDivisors;
    k[M] = 1, z[M] === 0 && (s.enableVertexAttribArray(M), z[M] = 1), H[M] !== L && (s.vertexAttribDivisor(M, L), H[M] = L);
  }
  function b() {
    const M = r.newAttributes, L = r.enabledAttributes;
    for (let k = 0, z = L.length; k < z; k++)
      L[k] !== M[k] && (s.disableVertexAttribArray(k), L[k] = 0);
  }
  function E(M, L, k, z, H, et, $) {
    $ === !0 ? s.vertexAttribIPointer(M, L, k, H, et) : s.vertexAttribPointer(M, L, k, z, H, et);
  }
  function x(M, L, k, z) {
    _();
    const H = z.attributes, et = k.getAttributes(), $ = L.defaultAttributeValues;
    for (const rt in et) {
      const q = et[rt];
      if (q.location >= 0) {
        let ut = H[rt];
        if (ut === void 0 && (rt === "instanceMatrix" && M.instanceMatrix && (ut = M.instanceMatrix), rt === "instanceColor" && M.instanceColor && (ut = M.instanceColor)), ut !== void 0) {
          const xt = ut.normalized, Rt = ut.itemSize, Vt = t.get(ut);
          if (Vt === void 0) continue;
          const se = Vt.buffer, Z = Vt.type, at = Vt.bytesPerElement, wt = Z === s.INT || Z === s.UNSIGNED_INT || ut.gpuType === 1013;
          if (ut.isInterleavedBufferAttribute) {
            const ht = ut.data, Ut = ht.stride, Bt = ut.offset;
            if (ht.isInstancedInterleavedBuffer) {
              for (let Wt = 0; Wt < q.locationSize; Wt++)
                d(q.location + Wt, ht.meshPerAttribute);
              M.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = ht.meshPerAttribute * ht.count);
            } else
              for (let Wt = 0; Wt < q.locationSize; Wt++)
                g(q.location + Wt);
            s.bindBuffer(s.ARRAY_BUFFER, se);
            for (let Wt = 0; Wt < q.locationSize; Wt++)
              E(
                q.location + Wt,
                Rt / q.locationSize,
                Z,
                xt,
                Ut * at,
                (Bt + Rt / q.locationSize * Wt) * at,
                wt
              );
          } else {
            if (ut.isInstancedBufferAttribute) {
              for (let ht = 0; ht < q.locationSize; ht++)
                d(q.location + ht, ut.meshPerAttribute);
              M.isInstancedMesh !== !0 && z._maxInstanceCount === void 0 && (z._maxInstanceCount = ut.meshPerAttribute * ut.count);
            } else
              for (let ht = 0; ht < q.locationSize; ht++)
                g(q.location + ht);
            s.bindBuffer(s.ARRAY_BUFFER, se);
            for (let ht = 0; ht < q.locationSize; ht++)
              E(
                q.location + ht,
                Rt / q.locationSize,
                Z,
                xt,
                Rt * at,
                Rt / q.locationSize * ht * at,
                wt
              );
          }
        } else if ($ !== void 0) {
          const xt = $[rt];
          if (xt !== void 0)
            switch (xt.length) {
              case 2:
                s.vertexAttrib2fv(q.location, xt);
                break;
              case 3:
                s.vertexAttrib3fv(q.location, xt);
                break;
              case 4:
                s.vertexAttrib4fv(q.location, xt);
                break;
              default:
                s.vertexAttrib1fv(q.location, xt);
            }
        }
      }
    }
    b();
  }
  function F() {
    P();
    for (const M in n) {
      const L = n[M];
      for (const k in L) {
        const z = L[k];
        for (const H in z)
          h(z[H].object), delete z[H];
        delete L[k];
      }
      delete n[M];
    }
  }
  function C(M) {
    if (n[M.id] === void 0) return;
    const L = n[M.id];
    for (const k in L) {
      const z = L[k];
      for (const H in z)
        h(z[H].object), delete z[H];
      delete L[k];
    }
    delete n[M.id];
  }
  function R(M) {
    for (const L in n) {
      const k = n[L];
      if (k[M.id] === void 0) continue;
      const z = k[M.id];
      for (const H in z)
        h(z[H].object), delete z[H];
      delete k[M.id];
    }
  }
  function P() {
    S(), a = !0, r !== i && (r = i, c(r.object));
  }
  function S() {
    i.geometry = null, i.program = null, i.wireframe = !1;
  }
  return {
    setup: o,
    reset: P,
    resetDefaultState: S,
    dispose: F,
    releaseStatesOfGeometry: C,
    releaseStatesOfProgram: R,
    initAttributes: _,
    enableAttribute: g,
    disableUnusedAttributes: b
  };
}
function Qu(s, t, e) {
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
    let f = 0;
    for (let m = 0; m < u; m++)
      f += h[m];
    e.update(f, n, 1);
  }
  function l(c, h, u, p) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let m = 0; m < c.length; m++)
        a(c[m], h[m], p[m]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, p, 0, u);
      let m = 0;
      for (let _ = 0; _ < u; _++)
        m += h[_] * p[_];
      e.update(m, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function td(s, t, e, n) {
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
  const u = e.logarithmicDepthBuffer === !0, p = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS), m = s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = s.getParameter(s.MAX_TEXTURE_SIZE), g = s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE), d = s.getParameter(s.MAX_VERTEX_ATTRIBS), b = s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS), E = s.getParameter(s.MAX_VARYING_VECTORS), x = s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS), F = m > 0, C = s.getParameter(s.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: a,
    textureTypeReadable: o,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: p,
    maxTextures: f,
    maxVertexTextures: m,
    maxTextureSize: _,
    maxCubemapSize: g,
    maxAttributes: d,
    maxVertexUniforms: b,
    maxVaryings: E,
    maxFragmentUniforms: x,
    vertexTextures: F,
    maxSamples: C
  };
}
function ed(s) {
  const t = this;
  let e = null, n = 0, i = !1, r = !1;
  const a = new ti(), o = new Ht(), l = { value: null, needsUpdate: !1 };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, p) {
    const f = u.length !== 0 || p || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || i;
    return i = p, n = u.length, f;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, p) {
    e = h(u, p, 0);
  }, this.setState = function(u, p, f) {
    const m = u.clippingPlanes, _ = u.clipIntersection, g = u.clipShadows, d = s.get(u);
    if (!i || m === null || m.length === 0 || r && !g)
      r ? h(null) : c();
    else {
      const b = r ? 0 : n, E = b * 4;
      let x = d.clippingState || null;
      l.value = x, x = h(m, p, E, f);
      for (let F = 0; F !== E; ++F)
        x[F] = e[F];
      d.clippingState = x, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += b;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, p, f, m) {
    const _ = u !== null ? u.length : 0;
    let g = null;
    if (_ !== 0) {
      if (g = l.value, m !== !0 || g === null) {
        const d = f + _ * 4, b = p.matrixWorldInverse;
        o.getNormalMatrix(b), (g === null || g.length < d) && (g = new Float32Array(d));
        for (let E = 0, x = f; E !== _; ++E, x += 4)
          a.copy(u[E]).applyMatrix4(b, o), a.normal.toArray(g, x), g[x + 3] = a.constant;
      }
      l.value = g, l.needsUpdate = !0;
    }
    return t.numPlanes = _, t.numIntersection = 0, g;
  }
}
function nd(s) {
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
            const c = new fc(l.height);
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
class Ea extends ul {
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
const Ni = 4, po = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], ii = 20, Qr = /* @__PURE__ */ new Ea(), mo = /* @__PURE__ */ new St();
let ta = null, ea = 0, na = 0, ia = !1;
const ei = (1 + Math.sqrt(5)) / 2, Ci = 1 / ei, go = [
  /* @__PURE__ */ new w(-ei, Ci, 0),
  /* @__PURE__ */ new w(ei, Ci, 0),
  /* @__PURE__ */ new w(-Ci, 0, ei),
  /* @__PURE__ */ new w(Ci, 0, ei),
  /* @__PURE__ */ new w(0, ei, -Ci),
  /* @__PURE__ */ new w(0, ei, Ci),
  /* @__PURE__ */ new w(-1, 1, -1),
  /* @__PURE__ */ new w(1, 1, -1),
  /* @__PURE__ */ new w(-1, 1, 1),
  /* @__PURE__ */ new w(1, 1, 1)
];
class _o {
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
    ta = this._renderer.getRenderTarget(), ea = this._renderer.getActiveCubeFace(), na = this._renderer.getActiveMipmapLevel(), ia = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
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
    this._cubemapMaterial === null && (this._cubemapMaterial = Mo(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = xo(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(ta, ea, na), this._renderer.xr.enabled = ia, t.scissorTest = !1, er(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), ta = this._renderer.getRenderTarget(), ea = this._renderer.getActiveCubeFace(), na = this._renderer.getActiveMipmapLevel(), ia = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: Vi,
      depthBuffer: !1
    }, i = vo(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = vo(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = id(r)), this._blurMaterial = sd(r, t, e);
    }
    return i;
  }
  _compileMaterial(t) {
    const e = new ot(this._lodPlanes[0], t);
    this._renderer.compile(e, Qr);
  }
  _sceneToCubeUV(t, e, n, i) {
    const o = new je(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, p = h.toneMapping;
    h.getClearColor(mo), h.toneMapping = 0, h.autoClear = !1;
    const f = new _e({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), m = new ot(new he(), f);
    let _ = !1;
    const g = t.background;
    g ? g.isColor && (f.color.copy(g), t.background = null, _ = !0) : (f.color.copy(mo), _ = !0);
    for (let d = 0; d < 6; d++) {
      const b = d % 3;
      b === 0 ? (o.up.set(0, l[d], 0), o.lookAt(c[d], 0, 0)) : b === 1 ? (o.up.set(0, 0, l[d]), o.lookAt(0, c[d], 0)) : (o.up.set(0, l[d], 0), o.lookAt(0, 0, c[d]));
      const E = this._cubeSize;
      er(i, b * E, d > 2 ? E : 0, E, E), h.setRenderTarget(i), _ && h.render(m, o), h.render(t, o);
    }
    m.geometry.dispose(), m.material.dispose(), h.toneMapping = p, h.autoClear = u, t.background = g;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, i = t.mapping === 301 || t.mapping === 302;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = Mo()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = xo());
    const r = i ? this._cubemapMaterial : this._equirectMaterial, a = new ot(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const l = this._cubeSize;
    er(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(a, Qr);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      const a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = go[(i - r - 1) % go.length];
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
    const h = 3, u = new ot(this._lodPlanes[i], c), p = c.uniforms, f = this._sizeLods[n] - 1, m = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * ii - 1), _ = r / m, g = isFinite(r) ? 1 + Math.floor(h * _) : ii;
    g > ii && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ii}`);
    const d = [];
    let b = 0;
    for (let R = 0; R < ii; ++R) {
      const P = R / _, S = Math.exp(-P * P / 2);
      d.push(S), R === 0 ? b += S : R < g && (b += 2 * S);
    }
    for (let R = 0; R < d.length; R++)
      d[R] = d[R] / b;
    p.envMap.value = t.texture, p.samples.value = g, p.weights.value = d, p.latitudinal.value = a === "latitudinal", o && (p.poleAxis.value = o);
    const { _lodMax: E } = this;
    p.dTheta.value = m, p.mipInt.value = E - n;
    const x = this._sizeLods[i], F = 3 * x * (i > E - Ni ? i - E + Ni : 0), C = 4 * (this._cubeSize - x);
    er(e, F, C, 3 * x, 2 * x), l.setRenderTarget(e), l.render(u, Qr);
  }
}
function id(s) {
  const t = [], e = [], n = [];
  let i = s;
  const r = s - Ni + 1 + po.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, i);
    e.push(o);
    let l = 1 / o;
    a > s - Ni ? l = po[a - s + Ni - 1] : a === 0 && (l = 0), n.push(l);
    const c = 1 / (o - 2), h = -c, u = 1 + c, p = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, m = 6, _ = 3, g = 2, d = 1, b = new Float32Array(_ * m * f), E = new Float32Array(g * m * f), x = new Float32Array(d * m * f);
    for (let C = 0; C < f; C++) {
      const R = C % 3 * 2 / 3 - 1, P = C > 2 ? 0 : -1, S = [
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
      b.set(S, _ * m * C), E.set(p, g * m * C);
      const M = [C, C, C, C, C, C];
      x.set(M, d * m * C);
    }
    const F = new Se();
    F.setAttribute("position", new ke(b, _)), F.setAttribute("uv", new ke(E, g)), F.setAttribute("faceIndex", new ke(x, d)), t.push(F), i > Ni && i--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function vo(s, t, e) {
  const n = new un(s, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function er(s, t, e, n, i) {
  s.viewport.set(t, e, n, i), s.scissor.set(t, e, n, i);
}
function sd(s, t, e) {
  const n = new Float32Array(ii), i = new w(0, 1, 0);
  return new Le({
    name: "SphericalGaussianBlur",
    defines: {
      n: ii,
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
    vertexShader: ba(),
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
function xo() {
  return new Le({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: ba(),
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
function Mo() {
  return new Le({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: ba(),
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
function ba() {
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
function rd(s) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const l = o.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(o);
        const p = u !== void 0 ? u.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== p)
          return e === null && (e = new _o(s)), u = c ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = o.image;
          return c && f && f.height > 0 || h && f && i(f) ? (e === null && (e = new _o(s)), u = c ? e.fromEquirectangular(o) : e.fromCubemap(o), u.texture.pmremVersion = o.pmremVersion, t.set(o, u), o.addEventListener("dispose", r), u.texture) : null;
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
function ad(s) {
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
      return i === null && ds("THREE.WebGLRenderer: " + n + " extension not supported."), i;
    }
  };
}
function od(s, t, e, n) {
  const i = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const p = u.target;
    p.index !== null && t.remove(p.index);
    for (const m in p.attributes)
      t.remove(p.attributes[m]);
    for (const m in p.morphAttributes) {
      const _ = p.morphAttributes[m];
      for (let g = 0, d = _.length; g < d; g++)
        t.remove(_[g]);
    }
    p.removeEventListener("dispose", a), delete i[p.id];
    const f = r.get(p);
    f && (t.remove(f), r.delete(p)), n.releaseStatesOfGeometry(p), p.isInstancedBufferGeometry === !0 && delete p._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, p) {
    return i[p.id] === !0 || (p.addEventListener("dispose", a), i[p.id] = !0, e.memory.geometries++), p;
  }
  function l(u) {
    const p = u.attributes;
    for (const m in p)
      t.update(p[m], s.ARRAY_BUFFER);
    const f = u.morphAttributes;
    for (const m in f) {
      const _ = f[m];
      for (let g = 0, d = _.length; g < d; g++)
        t.update(_[g], s.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const p = [], f = u.index, m = u.attributes.position;
    let _ = 0;
    if (f !== null) {
      const b = f.array;
      _ = f.version;
      for (let E = 0, x = b.length; E < x; E += 3) {
        const F = b[E + 0], C = b[E + 1], R = b[E + 2];
        p.push(F, C, C, R, R, F);
      }
    } else if (m !== void 0) {
      const b = m.array;
      _ = m.version;
      for (let E = 0, x = b.length / 3 - 1; E < x; E += 3) {
        const F = E + 0, C = E + 1, R = E + 2;
        p.push(F, C, C, R, R, F);
      }
    } else
      return;
    const g = new (il(p) ? cl : ll)(p, 1);
    g.version = _;
    const d = r.get(u);
    d && t.remove(d), r.set(u, g);
  }
  function h(u) {
    const p = r.get(u);
    if (p) {
      const f = u.index;
      f !== null && p.version < f.version && c(u);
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
function ld(s, t, e) {
  let n;
  function i(p) {
    n = p;
  }
  let r, a;
  function o(p) {
    r = p.type, a = p.bytesPerElement;
  }
  function l(p, f) {
    s.drawElements(n, f, r, p * a), e.update(f, n, 1);
  }
  function c(p, f, m) {
    m !== 0 && (s.drawElementsInstanced(n, f, r, p * a, m), e.update(f, n, m));
  }
  function h(p, f, m) {
    if (m === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, p, 0, m);
    let g = 0;
    for (let d = 0; d < m; d++)
      g += f[d];
    e.update(g, n, 1);
  }
  function u(p, f, m, _) {
    if (m === 0) return;
    const g = t.get("WEBGL_multi_draw");
    if (g === null)
      for (let d = 0; d < p.length; d++)
        c(p[d] / a, f[d], _[d]);
    else {
      g.multiDrawElementsInstancedWEBGL(n, f, 0, r, p, 0, _, 0, m);
      let d = 0;
      for (let b = 0; b < m; b++)
        d += f[b] * _[b];
      e.update(d, n, 1);
    }
  }
  this.setMode = i, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function cd(s) {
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
function hd(s, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), i = new fe();
  function r(a, o, l) {
    const c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let p = n.get(o);
    if (p === void 0 || p.count !== u) {
      let S = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", S);
      };
      p !== void 0 && p.texture.dispose();
      const f = o.morphAttributes.position !== void 0, m = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, g = o.morphAttributes.position || [], d = o.morphAttributes.normal || [], b = o.morphAttributes.color || [];
      let E = 0;
      f === !0 && (E = 1), m === !0 && (E = 2), _ === !0 && (E = 3);
      let x = o.attributes.position.count * E, F = 1;
      x > t.maxTextureSize && (F = Math.ceil(x / t.maxTextureSize), x = t.maxTextureSize);
      const C = new Float32Array(x * F * 4 * u), R = new rl(C, x, F, u);
      R.type = 1015, R.needsUpdate = !0;
      const P = E * 4;
      for (let M = 0; M < u; M++) {
        const L = g[M], k = d[M], z = b[M], H = x * F * 4 * M;
        for (let et = 0; et < L.count; et++) {
          const $ = et * P;
          f === !0 && (i.fromBufferAttribute(L, et), C[H + $ + 0] = i.x, C[H + $ + 1] = i.y, C[H + $ + 2] = i.z, C[H + $ + 3] = 0), m === !0 && (i.fromBufferAttribute(k, et), C[H + $ + 4] = i.x, C[H + $ + 5] = i.y, C[H + $ + 6] = i.z, C[H + $ + 7] = 0), _ === !0 && (i.fromBufferAttribute(z, et), C[H + $ + 8] = i.x, C[H + $ + 9] = i.y, C[H + $ + 10] = i.z, C[H + $ + 11] = z.itemSize === 4 ? i.w : 1);
        }
      }
      p = {
        count: u,
        texture: R,
        size: new lt(x, F)
      }, n.set(o, p), o.addEventListener("dispose", S);
    }
    if (a.isInstancedMesh === !0 && a.morphTexture !== null)
      l.getUniforms().setValue(s, "morphTexture", a.morphTexture, e);
    else {
      let f = 0;
      for (let _ = 0; _ < c.length; _++)
        f += c[_];
      const m = o.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(s, "morphTargetBaseInfluence", m), l.getUniforms().setValue(s, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s, "morphTargetsTexture", p.texture, e), l.getUniforms().setValue(s, "morphTargetsTextureSize", p.size);
  }
  return {
    update: r
  };
}
function ud(s, t, e, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(l) {
    const c = n.render.frame, h = l.geometry, u = t.get(l, h);
    if (i.get(u) !== c && (t.update(u), i.set(u, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === !1 && l.addEventListener("dispose", o), i.get(l) !== c && (e.update(l.instanceMatrix, s.ARRAY_BUFFER), l.instanceColor !== null && e.update(l.instanceColor, s.ARRAY_BUFFER), i.set(l, c))), l.isSkinnedMesh) {
      const p = l.skeleton;
      i.get(p) !== c && (p.update(), i.set(p, c));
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
class pl extends Ie {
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
const ml = /* @__PURE__ */ new Ie(), yo = /* @__PURE__ */ new pl(1, 1), gl = /* @__PURE__ */ new rl(), _l = /* @__PURE__ */ new jl(), vl = /* @__PURE__ */ new dl(), So = [], To = [], Eo = new Float32Array(16), bo = new Float32Array(9), wo = new Float32Array(4);
function Wi(s, t, e) {
  const n = s[0];
  if (n <= 0 || n > 0) return s;
  const i = t * e;
  let r = So[i];
  if (r === void 0 && (r = new Float32Array(i), So[i] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, s[a].toArray(r, o);
  }
  return r;
}
function be(s, t) {
  if (s.length !== t.length) return !1;
  for (let e = 0, n = s.length; e < n; e++)
    if (s[e] !== t[e]) return !1;
  return !0;
}
function we(s, t) {
  for (let e = 0, n = t.length; e < n; e++)
    s[e] = t[e];
}
function Mr(s, t) {
  let e = To[t];
  e === void 0 && (e = new Int32Array(t), To[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = s.allocateTextureUnit();
  return e;
}
function dd(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1f(this.addr, t), e[0] = t);
}
function fd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (be(e, t)) return;
    s.uniform2fv(this.addr, t), we(e, t);
  }
}
function pd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (s.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (be(e, t)) return;
    s.uniform3fv(this.addr, t), we(e, t);
  }
}
function md(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (be(e, t)) return;
    s.uniform4fv(this.addr, t), we(e, t);
  }
}
function gd(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (be(e, t)) return;
    s.uniformMatrix2fv(this.addr, !1, t), we(e, t);
  } else {
    if (be(e, n)) return;
    wo.set(n), s.uniformMatrix2fv(this.addr, !1, wo), we(e, n);
  }
}
function _d(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (be(e, t)) return;
    s.uniformMatrix3fv(this.addr, !1, t), we(e, t);
  } else {
    if (be(e, n)) return;
    bo.set(n), s.uniformMatrix3fv(this.addr, !1, bo), we(e, n);
  }
}
function vd(s, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (be(e, t)) return;
    s.uniformMatrix4fv(this.addr, !1, t), we(e, t);
  } else {
    if (be(e, n)) return;
    Eo.set(n), s.uniformMatrix4fv(this.addr, !1, Eo), we(e, n);
  }
}
function xd(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1i(this.addr, t), e[0] = t);
}
function Md(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (be(e, t)) return;
    s.uniform2iv(this.addr, t), we(e, t);
  }
}
function yd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (be(e, t)) return;
    s.uniform3iv(this.addr, t), we(e, t);
  }
}
function Sd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (be(e, t)) return;
    s.uniform4iv(this.addr, t), we(e, t);
  }
}
function Td(s, t) {
  const e = this.cache;
  e[0] !== t && (s.uniform1ui(this.addr, t), e[0] = t);
}
function Ed(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (s.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (be(e, t)) return;
    s.uniform2uiv(this.addr, t), we(e, t);
  }
}
function bd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (s.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (be(e, t)) return;
    s.uniform3uiv(this.addr, t), we(e, t);
  }
}
function wd(s, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (s.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (be(e, t)) return;
    s.uniform4uiv(this.addr, t), we(e, t);
  }
}
function Ad(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s.SAMPLER_2D_SHADOW ? (yo.compareFunction = 515, r = yo) : r = ml, e.setTexture2D(t || r, i);
}
function Cd(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture3D(t || _l, i);
}
function Rd(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTextureCube(t || vl, i);
}
function Pd(s, t, e) {
  const n = this.cache, i = e.allocateTextureUnit();
  n[0] !== i && (s.uniform1i(this.addr, i), n[0] = i), e.setTexture2DArray(t || gl, i);
}
function Ld(s) {
  switch (s) {
    case 5126:
      return dd;
    // FLOAT
    case 35664:
      return fd;
    // _VEC2
    case 35665:
      return pd;
    // _VEC3
    case 35666:
      return md;
    // _VEC4
    case 35674:
      return gd;
    // _MAT2
    case 35675:
      return _d;
    // _MAT3
    case 35676:
      return vd;
    // _MAT4
    case 5124:
    case 35670:
      return xd;
    // INT, BOOL
    case 35667:
    case 35671:
      return Md;
    // _VEC2
    case 35668:
    case 35672:
      return yd;
    // _VEC3
    case 35669:
    case 35673:
      return Sd;
    // _VEC4
    case 5125:
      return Td;
    // UINT
    case 36294:
      return Ed;
    // _VEC2
    case 36295:
      return bd;
    // _VEC3
    case 36296:
      return wd;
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
      return Ad;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Cd;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Rd;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Pd;
  }
}
function Dd(s, t) {
  s.uniform1fv(this.addr, t);
}
function Fd(s, t) {
  const e = Wi(t, this.size, 2);
  s.uniform2fv(this.addr, e);
}
function Id(s, t) {
  const e = Wi(t, this.size, 3);
  s.uniform3fv(this.addr, e);
}
function Ud(s, t) {
  const e = Wi(t, this.size, 4);
  s.uniform4fv(this.addr, e);
}
function Nd(s, t) {
  const e = Wi(t, this.size, 4);
  s.uniformMatrix2fv(this.addr, !1, e);
}
function Bd(s, t) {
  const e = Wi(t, this.size, 9);
  s.uniformMatrix3fv(this.addr, !1, e);
}
function Od(s, t) {
  const e = Wi(t, this.size, 16);
  s.uniformMatrix4fv(this.addr, !1, e);
}
function zd(s, t) {
  s.uniform1iv(this.addr, t);
}
function kd(s, t) {
  s.uniform2iv(this.addr, t);
}
function Gd(s, t) {
  s.uniform3iv(this.addr, t);
}
function Vd(s, t) {
  s.uniform4iv(this.addr, t);
}
function Hd(s, t) {
  s.uniform1uiv(this.addr, t);
}
function Wd(s, t) {
  s.uniform2uiv(this.addr, t);
}
function Xd(s, t) {
  s.uniform3uiv(this.addr, t);
}
function qd(s, t) {
  s.uniform4uiv(this.addr, t);
}
function Yd(s, t, e) {
  const n = this.cache, i = t.length, r = Mr(e, i);
  be(n, r) || (s.uniform1iv(this.addr, r), we(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2D(t[a] || ml, r[a]);
}
function $d(s, t, e) {
  const n = this.cache, i = t.length, r = Mr(e, i);
  be(n, r) || (s.uniform1iv(this.addr, r), we(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture3D(t[a] || _l, r[a]);
}
function Kd(s, t, e) {
  const n = this.cache, i = t.length, r = Mr(e, i);
  be(n, r) || (s.uniform1iv(this.addr, r), we(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTextureCube(t[a] || vl, r[a]);
}
function Zd(s, t, e) {
  const n = this.cache, i = t.length, r = Mr(e, i);
  be(n, r) || (s.uniform1iv(this.addr, r), we(n, r));
  for (let a = 0; a !== i; ++a)
    e.setTexture2DArray(t[a] || gl, r[a]);
}
function Jd(s) {
  switch (s) {
    case 5126:
      return Dd;
    // FLOAT
    case 35664:
      return Fd;
    // _VEC2
    case 35665:
      return Id;
    // _VEC3
    case 35666:
      return Ud;
    // _VEC4
    case 35674:
      return Nd;
    // _MAT2
    case 35675:
      return Bd;
    // _MAT3
    case 35676:
      return Od;
    // _MAT4
    case 5124:
    case 35670:
      return zd;
    // INT, BOOL
    case 35667:
    case 35671:
      return kd;
    // _VEC2
    case 35668:
    case 35672:
      return Gd;
    // _VEC3
    case 35669:
    case 35673:
      return Vd;
    // _VEC4
    case 5125:
      return Hd;
    // UINT
    case 36294:
      return Wd;
    // _VEC2
    case 36295:
      return Xd;
    // _VEC3
    case 36296:
      return qd;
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
      return Yd;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return $d;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Kd;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Zd;
  }
}
class jd {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Ld(e.type);
  }
}
class Qd {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Jd(e.type);
  }
}
class tf {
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
const sa = /(\w+)(\])?(\[|\.)?/g;
function Ao(s, t) {
  s.seq.push(t), s.map[t.id] = t;
}
function ef(s, t, e) {
  const n = s.name, i = n.length;
  for (sa.lastIndex = 0; ; ) {
    const r = sa.exec(n), a = sa.lastIndex;
    let o = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === i) {
      Ao(e, c === void 0 ? new jd(o, s, t) : new Qd(o, s, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new tf(o), Ao(e, u)), e = u;
    }
  }
}
class fr {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      const r = t.getActiveUniform(e, i), a = t.getUniformLocation(e, r.name);
      ef(r, a, this);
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
function Co(s, t, e) {
  const n = s.createShader(t);
  return s.shaderSource(n, e), s.compileShader(n), n;
}
const nf = 37297;
let sf = 0;
function rf(s, t) {
  const e = s.split(`
`), n = [], i = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = i; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
const Ro = /* @__PURE__ */ new Ht();
function af(s) {
  ee._getMatrix(Ro, ee.workingColorSpace, s);
  const t = `mat3( ${Ro.elements.map((e) => e.toFixed(4))} )`;
  switch (ee.getTransfer(s)) {
    case xr:
      return [t, "LinearTransferOETF"];
    case ue:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s), [t, "LinearTransferOETF"];
  }
}
function Po(s, t, e) {
  const n = s.getShaderParameter(t, s.COMPILE_STATUS), i = s.getShaderInfoLog(t).trim();
  if (n && i === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(i);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + i + `

` + rf(s.getShaderSource(t), a);
  } else
    return i;
}
function of(s, t) {
  const e = af(t);
  return [
    `vec4 ${s}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function lf(s, t) {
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
const nr = /* @__PURE__ */ new w();
function cf() {
  ee.getLuminanceCoefficients(nr);
  const s = nr.x.toFixed(4), t = nr.y.toFixed(4), e = nr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function hf(s) {
  return [
    s.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    s.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(fs).join(`
`);
}
function uf(s) {
  const t = [];
  for (const e in s) {
    const n = s[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function df(s, t) {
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
function fs(s) {
  return s !== "";
}
function Lo(s, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return s.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Do(s, t) {
  return s.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const ff = /^[ \t]*#include +<([\w\d./]+)>/gm;
function _a(s) {
  return s.replace(ff, mf);
}
const pf = /* @__PURE__ */ new Map();
function mf(s, t) {
  let e = Xt[t];
  if (e === void 0) {
    const n = pf.get(t);
    if (n !== void 0)
      e = Xt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return _a(e);
}
const gf = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Fo(s) {
  return s.replace(gf, _f);
}
function _f(s, t, e, n) {
  let i = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function Io(s) {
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
function vf(s) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return s.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : s.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : s.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function xf(s) {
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
function Mf(s) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (s.envMap)
    switch (s.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function yf(s) {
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
function Sf(s) {
  const t = s.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function Tf(s, t, e, n) {
  const i = s.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const l = vf(e), c = xf(e), h = Mf(e), u = yf(e), p = Sf(e), f = hf(e), m = uf(r), _ = i.createProgram();
  let g, d, b = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (g = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    m
  ].filter(fs).join(`
`), g.length > 0 && (g += `
`), d = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    m
  ].filter(fs).join(`
`), d.length > 0 && (d += `
`)) : (g = [
    Io(e),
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
  ].filter(fs).join(`
`), d = [
    Io(e),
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
    p ? "#define CUBEUV_TEXEL_WIDTH " + p.texelWidth : "",
    p ? "#define CUBEUV_TEXEL_HEIGHT " + p.texelHeight : "",
    p ? "#define CUBEUV_MAX_MIP " + p.maxMip + ".0" : "",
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
    e.toneMapping !== 0 ? Xt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? lf("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Xt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    of("linearToOutputTexel", e.outputColorSpace),
    cf(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(fs).join(`
`)), a = _a(a), a = Lo(a, e), a = Do(a, e), o = _a(o), o = Lo(o, e), o = Do(o, e), a = Fo(a), o = Fo(o), e.isRawShaderMaterial !== !0 && (b = `#version 300 es
`, g = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + g, d = [
    "#define varying in",
    e.glslVersion === qa ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === qa ? "" : "#define gl_FragColor pc_fragColor",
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
` + d);
  const E = b + g + a, x = b + d + o, F = Co(i, i.VERTEX_SHADER, E), C = Co(i, i.FRAGMENT_SHADER, x);
  i.attachShader(_, F), i.attachShader(_, C), e.index0AttributeName !== void 0 ? i.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === !0 && i.bindAttribLocation(_, 0, "position"), i.linkProgram(_);
  function R(L) {
    if (s.debug.checkShaderErrors) {
      const k = i.getProgramInfoLog(_).trim(), z = i.getShaderInfoLog(F).trim(), H = i.getShaderInfoLog(C).trim();
      let et = !0, $ = !0;
      if (i.getProgramParameter(_, i.LINK_STATUS) === !1)
        if (et = !1, typeof s.debug.onShaderError == "function")
          s.debug.onShaderError(i, _, F, C);
        else {
          const rt = Po(i, F, "vertex"), q = Po(i, C, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(_, i.VALIDATE_STATUS) + `

Material Name: ` + L.name + `
Material Type: ` + L.type + `

Program Info Log: ` + k + `
` + rt + `
` + q
          );
        }
      else k !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", k) : (z === "" || H === "") && ($ = !1);
      $ && (L.diagnostics = {
        runnable: et,
        programLog: k,
        vertexShader: {
          log: z,
          prefix: g
        },
        fragmentShader: {
          log: H,
          prefix: d
        }
      });
    }
    i.deleteShader(F), i.deleteShader(C), P = new fr(i, _), S = df(i, _);
  }
  let P;
  this.getUniforms = function() {
    return P === void 0 && R(this), P;
  };
  let S;
  this.getAttributes = function() {
    return S === void 0 && R(this), S;
  };
  let M = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return M === !1 && (M = i.getProgramParameter(_, nf)), M;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = sf++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = F, this.fragmentShader = C, this;
}
let Ef = 0;
class bf {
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
    return n === void 0 && (n = new wf(t), e.set(t, n)), n;
  }
}
class wf {
  constructor(t) {
    this.id = Ef++, this.code = t, this.usedTimes = 0;
  }
}
function Af(s, t, e, n, i, r, a) {
  const o = new al(), l = new bf(), c = /* @__PURE__ */ new Set(), h = [], u = i.logarithmicDepthBuffer, p = i.vertexTextures;
  let f = i.precision;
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
  function _(S) {
    return c.add(S), S === 0 ? "uv" : `uv${S}`;
  }
  function g(S, M, L, k, z) {
    const H = k.fog, et = z.geometry, $ = S.isMeshStandardMaterial ? k.environment : null, rt = (S.isMeshStandardMaterial ? e : t).get(S.envMap || $), q = rt && rt.mapping === 306 ? rt.image.height : null, ut = m[S.type];
    S.precision !== null && (f = i.getMaxPrecision(S.precision), f !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision, "not supported, using", f, "instead."));
    const xt = et.morphAttributes.position || et.morphAttributes.normal || et.morphAttributes.color, Rt = xt !== void 0 ? xt.length : 0;
    let Vt = 0;
    et.morphAttributes.position !== void 0 && (Vt = 1), et.morphAttributes.normal !== void 0 && (Vt = 2), et.morphAttributes.color !== void 0 && (Vt = 3);
    let se, Z, at, wt;
    if (ut) {
      const Ot = gn[ut];
      se = Ot.vertexShader, Z = Ot.fragmentShader;
    } else
      se = S.vertexShader, Z = S.fragmentShader, l.update(S), at = l.getVertexShaderID(S), wt = l.getFragmentShaderID(S);
    const ht = s.getRenderTarget(), Ut = s.state.buffers.depth.getReversed(), Bt = z.isInstancedMesh === !0, Wt = z.isBatchedMesh === !0, me = !!S.map, jt = !!S.matcap, ve = !!rt, U = !!S.aoMap, Ge = !!S.lightMap, $t = !!S.bumpMap, Kt = !!S.normalMap, Dt = !!S.displacementMap, le = !!S.emissiveMap, Pt = !!S.metalnessMap, A = !!S.roughnessMap, v = S.anisotropy > 0, O = S.clearcoat > 0, J = S.dispersion > 0, Q = S.iridescence > 0, K = S.sheen > 0, Ct = S.transmission > 0, dt = v && !!S.anisotropyMap, yt = O && !!S.clearcoatMap, Yt = O && !!S.clearcoatNormalMap, st = O && !!S.clearcoatRoughnessMap, pt = Q && !!S.iridescenceMap, Ft = Q && !!S.iridescenceThicknessMap, Lt = K && !!S.sheenColorMap, vt = K && !!S.sheenRoughnessMap, Zt = !!S.specularMap, kt = !!S.specularColorMap, oe = !!S.specularIntensityMap, D = Ct && !!S.transmissionMap, ct = Ct && !!S.thicknessMap, X = !!S.gradientMap, j = !!S.alphaMap, _t = S.alphaTest > 0, mt = !!S.alphaHash, Gt = !!S.extensions;
    let xe = 0;
    S.toneMapped && (ht === null || ht.isXRRenderTarget === !0) && (xe = s.toneMapping);
    const Me = {
      shaderID: ut,
      shaderType: S.type,
      shaderName: S.name,
      vertexShader: se,
      fragmentShader: Z,
      defines: S.defines,
      customVertexShaderID: at,
      customFragmentShaderID: wt,
      isRawShaderMaterial: S.isRawShaderMaterial === !0,
      glslVersion: S.glslVersion,
      precision: f,
      batching: Wt,
      batchingColor: Wt && z._colorsTexture !== null,
      instancing: Bt,
      instancingColor: Bt && z.instanceColor !== null,
      instancingMorph: Bt && z.morphTexture !== null,
      supportsVertexTextures: p,
      outputColorSpace: ht === null ? s.outputColorSpace : ht.isXRRenderTarget === !0 ? ht.texture.colorSpace : Vi,
      alphaToCoverage: !!S.alphaToCoverage,
      map: me,
      matcap: jt,
      envMap: ve,
      envMapMode: ve && rt.mapping,
      envMapCubeUVHeight: q,
      aoMap: U,
      lightMap: Ge,
      bumpMap: $t,
      normalMap: Kt,
      displacementMap: p && Dt,
      emissiveMap: le,
      normalMapObjectSpace: Kt && S.normalMapType === 1,
      normalMapTangentSpace: Kt && S.normalMapType === 0,
      metalnessMap: Pt,
      roughnessMap: A,
      anisotropy: v,
      anisotropyMap: dt,
      clearcoat: O,
      clearcoatMap: yt,
      clearcoatNormalMap: Yt,
      clearcoatRoughnessMap: st,
      dispersion: J,
      iridescence: Q,
      iridescenceMap: pt,
      iridescenceThicknessMap: Ft,
      sheen: K,
      sheenColorMap: Lt,
      sheenRoughnessMap: vt,
      specularMap: Zt,
      specularColorMap: kt,
      specularIntensityMap: oe,
      transmission: Ct,
      transmissionMap: D,
      thicknessMap: ct,
      gradientMap: X,
      opaque: S.transparent === !1 && S.blending === 1 && S.alphaToCoverage === !1,
      alphaMap: j,
      alphaTest: _t,
      alphaHash: mt,
      combine: S.combine,
      //
      mapUv: me && _(S.map.channel),
      aoMapUv: U && _(S.aoMap.channel),
      lightMapUv: Ge && _(S.lightMap.channel),
      bumpMapUv: $t && _(S.bumpMap.channel),
      normalMapUv: Kt && _(S.normalMap.channel),
      displacementMapUv: Dt && _(S.displacementMap.channel),
      emissiveMapUv: le && _(S.emissiveMap.channel),
      metalnessMapUv: Pt && _(S.metalnessMap.channel),
      roughnessMapUv: A && _(S.roughnessMap.channel),
      anisotropyMapUv: dt && _(S.anisotropyMap.channel),
      clearcoatMapUv: yt && _(S.clearcoatMap.channel),
      clearcoatNormalMapUv: Yt && _(S.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: st && _(S.clearcoatRoughnessMap.channel),
      iridescenceMapUv: pt && _(S.iridescenceMap.channel),
      iridescenceThicknessMapUv: Ft && _(S.iridescenceThicknessMap.channel),
      sheenColorMapUv: Lt && _(S.sheenColorMap.channel),
      sheenRoughnessMapUv: vt && _(S.sheenRoughnessMap.channel),
      specularMapUv: Zt && _(S.specularMap.channel),
      specularColorMapUv: kt && _(S.specularColorMap.channel),
      specularIntensityMapUv: oe && _(S.specularIntensityMap.channel),
      transmissionMapUv: D && _(S.transmissionMap.channel),
      thicknessMapUv: ct && _(S.thicknessMap.channel),
      alphaMapUv: j && _(S.alphaMap.channel),
      //
      vertexTangents: !!et.attributes.tangent && (Kt || v),
      vertexColors: S.vertexColors,
      vertexAlphas: S.vertexColors === !0 && !!et.attributes.color && et.attributes.color.itemSize === 4,
      pointsUvs: z.isPoints === !0 && !!et.attributes.uv && (me || j),
      fog: !!H,
      useFog: S.fog === !0,
      fogExp2: !!H && H.isFogExp2,
      flatShading: S.flatShading === !0,
      sizeAttenuation: S.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Ut,
      skinning: z.isSkinnedMesh === !0,
      morphTargets: et.morphAttributes.position !== void 0,
      morphNormals: et.morphAttributes.normal !== void 0,
      morphColors: et.morphAttributes.color !== void 0,
      morphTargetsCount: Rt,
      morphTextureStride: Vt,
      numDirLights: M.directional.length,
      numPointLights: M.point.length,
      numSpotLights: M.spot.length,
      numSpotLightMaps: M.spotLightMap.length,
      numRectAreaLights: M.rectArea.length,
      numHemiLights: M.hemi.length,
      numDirLightShadows: M.directionalShadowMap.length,
      numPointLightShadows: M.pointShadowMap.length,
      numSpotLightShadows: M.spotShadowMap.length,
      numSpotLightShadowsWithMaps: M.numSpotLightShadowsWithMaps,
      numLightProbes: M.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: S.dithering,
      shadowMapEnabled: s.shadowMap.enabled && L.length > 0,
      shadowMapType: s.shadowMap.type,
      toneMapping: xe,
      decodeVideoTexture: me && S.map.isVideoTexture === !0 && ee.getTransfer(S.map.colorSpace) === ue,
      decodeVideoTextureEmissive: le && S.emissiveMap.isVideoTexture === !0 && ee.getTransfer(S.emissiveMap.colorSpace) === ue,
      premultipliedAlpha: S.premultipliedAlpha,
      doubleSided: S.side === 2,
      flipSided: S.side === 1,
      useDepthPacking: S.depthPacking >= 0,
      depthPacking: S.depthPacking || 0,
      index0AttributeName: S.index0AttributeName,
      extensionClipCullDistance: Gt && S.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Gt && S.extensions.multiDraw === !0 || Wt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: S.customProgramCacheKey()
    };
    return Me.vertexUv1s = c.has(1), Me.vertexUv2s = c.has(2), Me.vertexUv3s = c.has(3), c.clear(), Me;
  }
  function d(S) {
    const M = [];
    if (S.shaderID ? M.push(S.shaderID) : (M.push(S.customVertexShaderID), M.push(S.customFragmentShaderID)), S.defines !== void 0)
      for (const L in S.defines)
        M.push(L), M.push(S.defines[L]);
    return S.isRawShaderMaterial === !1 && (b(M, S), E(M, S), M.push(s.outputColorSpace)), M.push(S.customProgramCacheKey), M.join();
  }
  function b(S, M) {
    S.push(M.precision), S.push(M.outputColorSpace), S.push(M.envMapMode), S.push(M.envMapCubeUVHeight), S.push(M.mapUv), S.push(M.alphaMapUv), S.push(M.lightMapUv), S.push(M.aoMapUv), S.push(M.bumpMapUv), S.push(M.normalMapUv), S.push(M.displacementMapUv), S.push(M.emissiveMapUv), S.push(M.metalnessMapUv), S.push(M.roughnessMapUv), S.push(M.anisotropyMapUv), S.push(M.clearcoatMapUv), S.push(M.clearcoatNormalMapUv), S.push(M.clearcoatRoughnessMapUv), S.push(M.iridescenceMapUv), S.push(M.iridescenceThicknessMapUv), S.push(M.sheenColorMapUv), S.push(M.sheenRoughnessMapUv), S.push(M.specularMapUv), S.push(M.specularColorMapUv), S.push(M.specularIntensityMapUv), S.push(M.transmissionMapUv), S.push(M.thicknessMapUv), S.push(M.combine), S.push(M.fogExp2), S.push(M.sizeAttenuation), S.push(M.morphTargetsCount), S.push(M.morphAttributeCount), S.push(M.numDirLights), S.push(M.numPointLights), S.push(M.numSpotLights), S.push(M.numSpotLightMaps), S.push(M.numHemiLights), S.push(M.numRectAreaLights), S.push(M.numDirLightShadows), S.push(M.numPointLightShadows), S.push(M.numSpotLightShadows), S.push(M.numSpotLightShadowsWithMaps), S.push(M.numLightProbes), S.push(M.shadowMapType), S.push(M.toneMapping), S.push(M.numClippingPlanes), S.push(M.numClipIntersection), S.push(M.depthPacking);
  }
  function E(S, M) {
    o.disableAll(), M.supportsVertexTextures && o.enable(0), M.instancing && o.enable(1), M.instancingColor && o.enable(2), M.instancingMorph && o.enable(3), M.matcap && o.enable(4), M.envMap && o.enable(5), M.normalMapObjectSpace && o.enable(6), M.normalMapTangentSpace && o.enable(7), M.clearcoat && o.enable(8), M.iridescence && o.enable(9), M.alphaTest && o.enable(10), M.vertexColors && o.enable(11), M.vertexAlphas && o.enable(12), M.vertexUv1s && o.enable(13), M.vertexUv2s && o.enable(14), M.vertexUv3s && o.enable(15), M.vertexTangents && o.enable(16), M.anisotropy && o.enable(17), M.alphaHash && o.enable(18), M.batching && o.enable(19), M.dispersion && o.enable(20), M.batchingColor && o.enable(21), S.push(o.mask), o.disableAll(), M.fog && o.enable(0), M.useFog && o.enable(1), M.flatShading && o.enable(2), M.logarithmicDepthBuffer && o.enable(3), M.reverseDepthBuffer && o.enable(4), M.skinning && o.enable(5), M.morphTargets && o.enable(6), M.morphNormals && o.enable(7), M.morphColors && o.enable(8), M.premultipliedAlpha && o.enable(9), M.shadowMapEnabled && o.enable(10), M.doubleSided && o.enable(11), M.flipSided && o.enable(12), M.useDepthPacking && o.enable(13), M.dithering && o.enable(14), M.transmission && o.enable(15), M.sheen && o.enable(16), M.opaque && o.enable(17), M.pointsUvs && o.enable(18), M.decodeVideoTexture && o.enable(19), M.decodeVideoTextureEmissive && o.enable(20), M.alphaToCoverage && o.enable(21), S.push(o.mask);
  }
  function x(S) {
    const M = m[S.type];
    let L;
    if (M) {
      const k = gn[M];
      L = mr.clone(k.uniforms);
    } else
      L = S.uniforms;
    return L;
  }
  function F(S, M) {
    let L;
    for (let k = 0, z = h.length; k < z; k++) {
      const H = h[k];
      if (H.cacheKey === M) {
        L = H, ++L.usedTimes;
        break;
      }
    }
    return L === void 0 && (L = new Tf(s, M, S, r), h.push(L)), L;
  }
  function C(S) {
    if (--S.usedTimes === 0) {
      const M = h.indexOf(S);
      h[M] = h[h.length - 1], h.pop(), S.destroy();
    }
  }
  function R(S) {
    l.remove(S);
  }
  function P() {
    l.dispose();
  }
  return {
    getParameters: g,
    getProgramCacheKey: d,
    getUniforms: x,
    acquireProgram: F,
    releaseProgram: C,
    releaseShaderCache: R,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: P
  };
}
function Cf() {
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
function Rf(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.material.id !== t.material.id ? s.material.id - t.material.id : s.z !== t.z ? s.z - t.z : s.id - t.id;
}
function Uo(s, t) {
  return s.groupOrder !== t.groupOrder ? s.groupOrder - t.groupOrder : s.renderOrder !== t.renderOrder ? s.renderOrder - t.renderOrder : s.z !== t.z ? t.z - s.z : s.id - t.id;
}
function No() {
  const s = [];
  let t = 0;
  const e = [], n = [], i = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, i.length = 0;
  }
  function a(u, p, f, m, _, g) {
    let d = s[t];
    return d === void 0 ? (d = {
      id: u.id,
      object: u,
      geometry: p,
      material: f,
      groupOrder: m,
      renderOrder: u.renderOrder,
      z: _,
      group: g
    }, s[t] = d) : (d.id = u.id, d.object = u, d.geometry = p, d.material = f, d.groupOrder = m, d.renderOrder = u.renderOrder, d.z = _, d.group = g), t++, d;
  }
  function o(u, p, f, m, _, g) {
    const d = a(u, p, f, m, _, g);
    f.transmission > 0 ? n.push(d) : f.transparent === !0 ? i.push(d) : e.push(d);
  }
  function l(u, p, f, m, _, g) {
    const d = a(u, p, f, m, _, g);
    f.transmission > 0 ? n.unshift(d) : f.transparent === !0 ? i.unshift(d) : e.unshift(d);
  }
  function c(u, p) {
    e.length > 1 && e.sort(u || Rf), n.length > 1 && n.sort(p || Uo), i.length > 1 && i.sort(p || Uo);
  }
  function h() {
    for (let u = t, p = s.length; u < p; u++) {
      const f = s[u];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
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
function Pf() {
  let s = /* @__PURE__ */ new WeakMap();
  function t(n, i) {
    const r = s.get(n);
    let a;
    return r === void 0 ? (a = new No(), s.set(n, [a])) : i >= r.length ? (a = new No(), r.push(a)) : a = r[i], a;
  }
  function e() {
    s = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function Lf() {
  const s = {};
  return {
    get: function(t) {
      if (s[t.id] !== void 0)
        return s[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new w(),
            color: new St()
          };
          break;
        case "SpotLight":
          e = {
            position: new w(),
            direction: new w(),
            color: new St(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new w(),
            color: new St(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new w(),
            skyColor: new St(),
            groundColor: new St()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new St(),
            position: new w(),
            halfWidth: new w(),
            halfHeight: new w()
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
function Df() {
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
            shadowMapSize: new lt()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new lt()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new lt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return s[t.id] = e, e;
    }
  };
}
let Ff = 0;
function If(s, t) {
  return (t.castShadow ? 2 : 0) - (s.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (s.map ? 1 : 0);
}
function Uf(s) {
  const t = new Lf(), e = Df(), n = {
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
  for (let c = 0; c < 9; c++) n.probe.push(new w());
  const i = new w(), r = new ae(), a = new ae();
  function o(c) {
    let h = 0, u = 0, p = 0;
    for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
    let f = 0, m = 0, _ = 0, g = 0, d = 0, b = 0, E = 0, x = 0, F = 0, C = 0, R = 0;
    c.sort(If);
    for (let S = 0, M = c.length; S < M; S++) {
      const L = c[S], k = L.color, z = L.intensity, H = L.distance, et = L.shadow && L.shadow.map ? L.shadow.map.texture : null;
      if (L.isAmbientLight)
        h += k.r * z, u += k.g * z, p += k.b * z;
      else if (L.isLightProbe) {
        for (let $ = 0; $ < 9; $++)
          n.probe[$].addScaledVector(L.sh.coefficients[$], z);
        R++;
      } else if (L.isDirectionalLight) {
        const $ = t.get(L);
        if ($.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
          const rt = L.shadow, q = e.get(L);
          q.shadowIntensity = rt.intensity, q.shadowBias = rt.bias, q.shadowNormalBias = rt.normalBias, q.shadowRadius = rt.radius, q.shadowMapSize = rt.mapSize, n.directionalShadow[f] = q, n.directionalShadowMap[f] = et, n.directionalShadowMatrix[f] = L.shadow.matrix, b++;
        }
        n.directional[f] = $, f++;
      } else if (L.isSpotLight) {
        const $ = t.get(L);
        $.position.setFromMatrixPosition(L.matrixWorld), $.color.copy(k).multiplyScalar(z), $.distance = H, $.coneCos = Math.cos(L.angle), $.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), $.decay = L.decay, n.spot[_] = $;
        const rt = L.shadow;
        if (L.map && (n.spotLightMap[F] = L.map, F++, rt.updateMatrices(L), L.castShadow && C++), n.spotLightMatrix[_] = rt.matrix, L.castShadow) {
          const q = e.get(L);
          q.shadowIntensity = rt.intensity, q.shadowBias = rt.bias, q.shadowNormalBias = rt.normalBias, q.shadowRadius = rt.radius, q.shadowMapSize = rt.mapSize, n.spotShadow[_] = q, n.spotShadowMap[_] = et, x++;
        }
        _++;
      } else if (L.isRectAreaLight) {
        const $ = t.get(L);
        $.color.copy(k).multiplyScalar(z), $.halfWidth.set(L.width * 0.5, 0, 0), $.halfHeight.set(0, L.height * 0.5, 0), n.rectArea[g] = $, g++;
      } else if (L.isPointLight) {
        const $ = t.get(L);
        if ($.color.copy(L.color).multiplyScalar(L.intensity), $.distance = L.distance, $.decay = L.decay, L.castShadow) {
          const rt = L.shadow, q = e.get(L);
          q.shadowIntensity = rt.intensity, q.shadowBias = rt.bias, q.shadowNormalBias = rt.normalBias, q.shadowRadius = rt.radius, q.shadowMapSize = rt.mapSize, q.shadowCameraNear = rt.camera.near, q.shadowCameraFar = rt.camera.far, n.pointShadow[m] = q, n.pointShadowMap[m] = et, n.pointShadowMatrix[m] = L.shadow.matrix, E++;
        }
        n.point[m] = $, m++;
      } else if (L.isHemisphereLight) {
        const $ = t.get(L);
        $.skyColor.copy(L.color).multiplyScalar(z), $.groundColor.copy(L.groundColor).multiplyScalar(z), n.hemi[d] = $, d++;
      }
    }
    g > 0 && (s.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = ft.LTC_FLOAT_1, n.rectAreaLTC2 = ft.LTC_FLOAT_2) : (n.rectAreaLTC1 = ft.LTC_HALF_1, n.rectAreaLTC2 = ft.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = p;
    const P = n.hash;
    (P.directionalLength !== f || P.pointLength !== m || P.spotLength !== _ || P.rectAreaLength !== g || P.hemiLength !== d || P.numDirectionalShadows !== b || P.numPointShadows !== E || P.numSpotShadows !== x || P.numSpotMaps !== F || P.numLightProbes !== R) && (n.directional.length = f, n.spot.length = _, n.rectArea.length = g, n.point.length = m, n.hemi.length = d, n.directionalShadow.length = b, n.directionalShadowMap.length = b, n.pointShadow.length = E, n.pointShadowMap.length = E, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = b, n.pointShadowMatrix.length = E, n.spotLightMatrix.length = x + F - C, n.spotLightMap.length = F, n.numSpotLightShadowsWithMaps = C, n.numLightProbes = R, P.directionalLength = f, P.pointLength = m, P.spotLength = _, P.rectAreaLength = g, P.hemiLength = d, P.numDirectionalShadows = b, P.numPointShadows = E, P.numSpotShadows = x, P.numSpotMaps = F, P.numLightProbes = R, n.version = Ff++);
  }
  function l(c, h) {
    let u = 0, p = 0, f = 0, m = 0, _ = 0;
    const g = h.matrixWorldInverse;
    for (let d = 0, b = c.length; d < b; d++) {
      const E = c[d];
      if (E.isDirectionalLight) {
        const x = n.directional[u];
        x.direction.setFromMatrixPosition(E.matrixWorld), i.setFromMatrixPosition(E.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(g), u++;
      } else if (E.isSpotLight) {
        const x = n.spot[f];
        x.position.setFromMatrixPosition(E.matrixWorld), x.position.applyMatrix4(g), x.direction.setFromMatrixPosition(E.matrixWorld), i.setFromMatrixPosition(E.target.matrixWorld), x.direction.sub(i), x.direction.transformDirection(g), f++;
      } else if (E.isRectAreaLight) {
        const x = n.rectArea[m];
        x.position.setFromMatrixPosition(E.matrixWorld), x.position.applyMatrix4(g), a.identity(), r.copy(E.matrixWorld), r.premultiply(g), a.extractRotation(r), x.halfWidth.set(E.width * 0.5, 0, 0), x.halfHeight.set(0, E.height * 0.5, 0), x.halfWidth.applyMatrix4(a), x.halfHeight.applyMatrix4(a), m++;
      } else if (E.isPointLight) {
        const x = n.point[p];
        x.position.setFromMatrixPosition(E.matrixWorld), x.position.applyMatrix4(g), p++;
      } else if (E.isHemisphereLight) {
        const x = n.hemi[_];
        x.direction.setFromMatrixPosition(E.matrixWorld), x.direction.transformDirection(g), _++;
      }
    }
  }
  return {
    setup: o,
    setupView: l,
    state: n
  };
}
function Bo(s) {
  const t = new Uf(s), e = [], n = [];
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
function Nf(s) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(i, r = 0) {
    const a = t.get(i);
    let o;
    return a === void 0 ? (o = new Bo(s), t.set(i, [o])) : r >= a.length ? (o = new Bo(s), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class Bf extends Gn {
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
class Of extends Gn {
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
const zf = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, kf = `uniform sampler2D shadow_pass;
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
function Gf(s, t, e) {
  let n = new Ta();
  const i = new lt(), r = new lt(), a = new fe(), o = new Bf({ depthPacking: 3201 }), l = new Of(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, p = new Le({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new lt() },
      radius: { value: 4 }
    },
    vertexShader: zf,
    fragmentShader: kf
  }), f = p.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const m = new Se();
  m.setAttribute(
    "position",
    new ke(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const _ = new ot(m, p), g = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let d = this.type;
  this.render = function(C, R, P) {
    if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || C.length === 0) return;
    const S = s.getRenderTarget(), M = s.getActiveCubeFace(), L = s.getActiveMipmapLevel(), k = s.state;
    k.setBlending(0), k.buffers.color.setClear(1, 1, 1, 1), k.buffers.depth.setTest(!0), k.setScissorTest(!1);
    const z = d !== 3 && this.type === 3, H = d === 3 && this.type !== 3;
    for (let et = 0, $ = C.length; et < $; et++) {
      const rt = C[et], q = rt.shadow;
      if (q === void 0) {
        console.warn("THREE.WebGLShadowMap:", rt, "has no shadow.");
        continue;
      }
      if (q.autoUpdate === !1 && q.needsUpdate === !1) continue;
      i.copy(q.mapSize);
      const ut = q.getFrameExtents();
      if (i.multiply(ut), r.copy(q.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / ut.x), i.x = r.x * ut.x, q.mapSize.x = r.x), i.y > h && (r.y = Math.floor(h / ut.y), i.y = r.y * ut.y, q.mapSize.y = r.y)), q.map === null || z === !0 || H === !0) {
        const Rt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        q.map !== null && q.map.dispose(), q.map = new un(i.x, i.y, Rt), q.map.texture.name = rt.name + ".shadowMap", q.camera.updateProjectionMatrix();
      }
      s.setRenderTarget(q.map), s.clear();
      const xt = q.getViewportCount();
      for (let Rt = 0; Rt < xt; Rt++) {
        const Vt = q.getViewport(Rt);
        a.set(
          r.x * Vt.x,
          r.y * Vt.y,
          r.x * Vt.z,
          r.y * Vt.w
        ), k.viewport(a), q.updateMatrices(rt, Rt), n = q.getFrustum(), x(R, P, q.camera, rt, this.type);
      }
      q.isPointLightShadow !== !0 && this.type === 3 && b(q, P), q.needsUpdate = !1;
    }
    d = this.type, g.needsUpdate = !1, s.setRenderTarget(S, M, L);
  };
  function b(C, R) {
    const P = t.update(_);
    p.defines.VSM_SAMPLES !== C.blurSamples && (p.defines.VSM_SAMPLES = C.blurSamples, f.defines.VSM_SAMPLES = C.blurSamples, p.needsUpdate = !0, f.needsUpdate = !0), C.mapPass === null && (C.mapPass = new un(i.x, i.y)), p.uniforms.shadow_pass.value = C.map.texture, p.uniforms.resolution.value = C.mapSize, p.uniforms.radius.value = C.radius, s.setRenderTarget(C.mapPass), s.clear(), s.renderBufferDirect(R, null, P, p, _, null), f.uniforms.shadow_pass.value = C.mapPass.texture, f.uniforms.resolution.value = C.mapSize, f.uniforms.radius.value = C.radius, s.setRenderTarget(C.map), s.clear(), s.renderBufferDirect(R, null, P, f, _, null);
  }
  function E(C, R, P, S) {
    let M = null;
    const L = P.isPointLight === !0 ? C.customDistanceMaterial : C.customDepthMaterial;
    if (L !== void 0)
      M = L;
    else if (M = P.isPointLight === !0 ? l : o, s.localClippingEnabled && R.clipShadows === !0 && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0) {
      const k = M.uuid, z = R.uuid;
      let H = c[k];
      H === void 0 && (H = {}, c[k] = H);
      let et = H[z];
      et === void 0 && (et = M.clone(), H[z] = et, R.addEventListener("dispose", F)), M = et;
    }
    if (M.visible = R.visible, M.wireframe = R.wireframe, S === 3 ? M.side = R.shadowSide !== null ? R.shadowSide : R.side : M.side = R.shadowSide !== null ? R.shadowSide : u[R.side], M.alphaMap = R.alphaMap, M.alphaTest = R.alphaTest, M.map = R.map, M.clipShadows = R.clipShadows, M.clippingPlanes = R.clippingPlanes, M.clipIntersection = R.clipIntersection, M.displacementMap = R.displacementMap, M.displacementScale = R.displacementScale, M.displacementBias = R.displacementBias, M.wireframeLinewidth = R.wireframeLinewidth, M.linewidth = R.linewidth, P.isPointLight === !0 && M.isMeshDistanceMaterial === !0) {
      const k = s.properties.get(M);
      k.light = P;
    }
    return M;
  }
  function x(C, R, P, S, M) {
    if (C.visible === !1) return;
    if (C.layers.test(R.layers) && (C.isMesh || C.isLine || C.isPoints) && (C.castShadow || C.receiveShadow && M === 3) && (!C.frustumCulled || n.intersectsObject(C))) {
      C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, C.matrixWorld);
      const z = t.update(C), H = C.material;
      if (Array.isArray(H)) {
        const et = z.groups;
        for (let $ = 0, rt = et.length; $ < rt; $++) {
          const q = et[$], ut = H[q.materialIndex];
          if (ut && ut.visible) {
            const xt = E(C, ut, S, M);
            C.onBeforeShadow(s, C, R, P, z, xt, q), s.renderBufferDirect(P, null, z, xt, C, q), C.onAfterShadow(s, C, R, P, z, xt, q);
          }
        }
      } else if (H.visible) {
        const et = E(C, H, S, M);
        C.onBeforeShadow(s, C, R, P, z, et, null), s.renderBufferDirect(P, null, z, et, C, null), C.onAfterShadow(s, C, R, P, z, et, null);
      }
    }
    const k = C.children;
    for (let z = 0, H = k.length; z < H; z++)
      x(k[z], R, P, S, M);
  }
  function F(C) {
    C.target.removeEventListener("dispose", F);
    for (const P in c) {
      const S = c[P], M = C.target.uuid;
      M in S && (S[M].dispose(), delete S[M]);
    }
  }
}
const Vf = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function Hf(s, t) {
  function e() {
    let D = !1;
    const ct = new fe();
    let X = null;
    const j = new fe(0, 0, 0, 0);
    return {
      setMask: function(_t) {
        X !== _t && !D && (s.colorMask(_t, _t, _t, _t), X = _t);
      },
      setLocked: function(_t) {
        D = _t;
      },
      setClear: function(_t, mt, Gt, xe, Me) {
        Me === !0 && (_t *= xe, mt *= xe, Gt *= xe), ct.set(_t, mt, Gt, xe), j.equals(ct) === !1 && (s.clearColor(_t, mt, Gt, xe), j.copy(ct));
      },
      reset: function() {
        D = !1, X = null, j.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let D = !1, ct = !1, X = null, j = null, _t = null;
    return {
      setReversed: function(mt) {
        if (ct !== mt) {
          const Gt = t.get("EXT_clip_control");
          ct ? Gt.clipControlEXT(Gt.LOWER_LEFT_EXT, Gt.ZERO_TO_ONE_EXT) : Gt.clipControlEXT(Gt.LOWER_LEFT_EXT, Gt.NEGATIVE_ONE_TO_ONE_EXT);
          const xe = _t;
          _t = null, this.setClear(xe);
        }
        ct = mt;
      },
      getReversed: function() {
        return ct;
      },
      setTest: function(mt) {
        mt ? ht(s.DEPTH_TEST) : Ut(s.DEPTH_TEST);
      },
      setMask: function(mt) {
        X !== mt && !D && (s.depthMask(mt), X = mt);
      },
      setFunc: function(mt) {
        if (ct && (mt = Vf[mt]), j !== mt) {
          switch (mt) {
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
          j = mt;
        }
      },
      setLocked: function(mt) {
        D = mt;
      },
      setClear: function(mt) {
        _t !== mt && (ct && (mt = 1 - mt), s.clearDepth(mt), _t = mt);
      },
      reset: function() {
        D = !1, X = null, j = null, _t = null, ct = !1;
      }
    };
  }
  function i() {
    let D = !1, ct = null, X = null, j = null, _t = null, mt = null, Gt = null, xe = null, Me = null;
    return {
      setTest: function(Ot) {
        D || (Ot ? ht(s.STENCIL_TEST) : Ut(s.STENCIL_TEST));
      },
      setMask: function(Ot) {
        ct !== Ot && !D && (s.stencilMask(Ot), ct = Ot);
      },
      setFunc: function(Ot, Ue, Qe) {
        (X !== Ot || j !== Ue || _t !== Qe) && (s.stencilFunc(Ot, Ue, Qe), X = Ot, j = Ue, _t = Qe);
      },
      setOp: function(Ot, Ue, Qe) {
        (mt !== Ot || Gt !== Ue || xe !== Qe) && (s.stencilOp(Ot, Ue, Qe), mt = Ot, Gt = Ue, xe = Qe);
      },
      setLocked: function(Ot) {
        D = Ot;
      },
      setClear: function(Ot) {
        Me !== Ot && (s.clearStencil(Ot), Me = Ot);
      },
      reset: function() {
        D = !1, ct = null, X = null, j = null, _t = null, mt = null, Gt = null, xe = null, Me = null;
      }
    };
  }
  const r = new e(), a = new n(), o = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), f = [], m = null, _ = !1, g = null, d = null, b = null, E = null, x = null, F = null, C = null, R = new St(0, 0, 0), P = 0, S = !1, M = null, L = null, k = null, z = null, H = null;
  const et = s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let $ = !1, rt = 0;
  const q = s.getParameter(s.VERSION);
  q.indexOf("WebGL") !== -1 ? (rt = parseFloat(/^WebGL (\d)/.exec(q)[1]), $ = rt >= 1) : q.indexOf("OpenGL ES") !== -1 && (rt = parseFloat(/^OpenGL ES (\d)/.exec(q)[1]), $ = rt >= 2);
  let ut = null, xt = {};
  const Rt = s.getParameter(s.SCISSOR_BOX), Vt = s.getParameter(s.VIEWPORT), se = new fe().fromArray(Rt), Z = new fe().fromArray(Vt);
  function at(D, ct, X, j) {
    const _t = new Uint8Array(4), mt = s.createTexture();
    s.bindTexture(D, mt), s.texParameteri(D, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(D, s.TEXTURE_MAG_FILTER, s.NEAREST);
    for (let Gt = 0; Gt < X; Gt++)
      D === s.TEXTURE_3D || D === s.TEXTURE_2D_ARRAY ? s.texImage3D(ct, 0, s.RGBA, 1, 1, j, 0, s.RGBA, s.UNSIGNED_BYTE, _t) : s.texImage2D(ct + Gt, 0, s.RGBA, 1, 1, 0, s.RGBA, s.UNSIGNED_BYTE, _t);
    return mt;
  }
  const wt = {};
  wt[s.TEXTURE_2D] = at(s.TEXTURE_2D, s.TEXTURE_2D, 1), wt[s.TEXTURE_CUBE_MAP] = at(s.TEXTURE_CUBE_MAP, s.TEXTURE_CUBE_MAP_POSITIVE_X, 6), wt[s.TEXTURE_2D_ARRAY] = at(s.TEXTURE_2D_ARRAY, s.TEXTURE_2D_ARRAY, 1, 1), wt[s.TEXTURE_3D] = at(s.TEXTURE_3D, s.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ht(s.DEPTH_TEST), a.setFunc(3), $t(!1), Kt(1), ht(s.CULL_FACE), U(0);
  function ht(D) {
    h[D] !== !0 && (s.enable(D), h[D] = !0);
  }
  function Ut(D) {
    h[D] !== !1 && (s.disable(D), h[D] = !1);
  }
  function Bt(D, ct) {
    return u[D] !== ct ? (s.bindFramebuffer(D, ct), u[D] = ct, D === s.DRAW_FRAMEBUFFER && (u[s.FRAMEBUFFER] = ct), D === s.FRAMEBUFFER && (u[s.DRAW_FRAMEBUFFER] = ct), !0) : !1;
  }
  function Wt(D, ct) {
    let X = f, j = !1;
    if (D) {
      X = p.get(ct), X === void 0 && (X = [], p.set(ct, X));
      const _t = D.textures;
      if (X.length !== _t.length || X[0] !== s.COLOR_ATTACHMENT0) {
        for (let mt = 0, Gt = _t.length; mt < Gt; mt++)
          X[mt] = s.COLOR_ATTACHMENT0 + mt;
        X.length = _t.length, j = !0;
      }
    } else
      X[0] !== s.BACK && (X[0] = s.BACK, j = !0);
    j && s.drawBuffers(X);
  }
  function me(D) {
    return m !== D ? (s.useProgram(D), m = D, !0) : !1;
  }
  const jt = {
    100: s.FUNC_ADD,
    101: s.FUNC_SUBTRACT,
    102: s.FUNC_REVERSE_SUBTRACT
  };
  jt[103] = s.MIN, jt[104] = s.MAX;
  const ve = {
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
  function U(D, ct, X, j, _t, mt, Gt, xe, Me, Ot) {
    if (D === 0) {
      _ === !0 && (Ut(s.BLEND), _ = !1);
      return;
    }
    if (_ === !1 && (ht(s.BLEND), _ = !0), D !== 5) {
      if (D !== g || Ot !== S) {
        if ((d !== 100 || x !== 100) && (s.blendEquation(s.FUNC_ADD), d = 100, x = 100), Ot)
          switch (D) {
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
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        else
          switch (D) {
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
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        b = null, E = null, F = null, C = null, R.set(0, 0, 0), P = 0, g = D, S = Ot;
      }
      return;
    }
    _t = _t || ct, mt = mt || X, Gt = Gt || j, (ct !== d || _t !== x) && (s.blendEquationSeparate(jt[ct], jt[_t]), d = ct, x = _t), (X !== b || j !== E || mt !== F || Gt !== C) && (s.blendFuncSeparate(ve[X], ve[j], ve[mt], ve[Gt]), b = X, E = j, F = mt, C = Gt), (xe.equals(R) === !1 || Me !== P) && (s.blendColor(xe.r, xe.g, xe.b, Me), R.copy(xe), P = Me), g = D, S = !1;
  }
  function Ge(D, ct) {
    D.side === 2 ? Ut(s.CULL_FACE) : ht(s.CULL_FACE);
    let X = D.side === 1;
    ct && (X = !X), $t(X), D.blending === 1 && D.transparent === !1 ? U(0) : U(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), a.setFunc(D.depthFunc), a.setTest(D.depthTest), a.setMask(D.depthWrite), r.setMask(D.colorWrite);
    const j = D.stencilWrite;
    o.setTest(j), j && (o.setMask(D.stencilWriteMask), o.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), o.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), le(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? ht(s.SAMPLE_ALPHA_TO_COVERAGE) : Ut(s.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function $t(D) {
    M !== D && (D ? s.frontFace(s.CW) : s.frontFace(s.CCW), M = D);
  }
  function Kt(D) {
    D !== 0 ? (ht(s.CULL_FACE), D !== L && (D === 1 ? s.cullFace(s.BACK) : D === 2 ? s.cullFace(s.FRONT) : s.cullFace(s.FRONT_AND_BACK))) : Ut(s.CULL_FACE), L = D;
  }
  function Dt(D) {
    D !== k && ($ && s.lineWidth(D), k = D);
  }
  function le(D, ct, X) {
    D ? (ht(s.POLYGON_OFFSET_FILL), (z !== ct || H !== X) && (s.polygonOffset(ct, X), z = ct, H = X)) : Ut(s.POLYGON_OFFSET_FILL);
  }
  function Pt(D) {
    D ? ht(s.SCISSOR_TEST) : Ut(s.SCISSOR_TEST);
  }
  function A(D) {
    D === void 0 && (D = s.TEXTURE0 + et - 1), ut !== D && (s.activeTexture(D), ut = D);
  }
  function v(D, ct, X) {
    X === void 0 && (ut === null ? X = s.TEXTURE0 + et - 1 : X = ut);
    let j = xt[X];
    j === void 0 && (j = { type: void 0, texture: void 0 }, xt[X] = j), (j.type !== D || j.texture !== ct) && (ut !== X && (s.activeTexture(X), ut = X), s.bindTexture(D, ct || wt[D]), j.type = D, j.texture = ct);
  }
  function O() {
    const D = xt[ut];
    D !== void 0 && D.type !== void 0 && (s.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function J() {
    try {
      s.compressedTexImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Q() {
    try {
      s.compressedTexImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function K() {
    try {
      s.texSubImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Ct() {
    try {
      s.texSubImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function dt() {
    try {
      s.compressedTexSubImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function yt() {
    try {
      s.compressedTexSubImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Yt() {
    try {
      s.texStorage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function st() {
    try {
      s.texStorage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function pt() {
    try {
      s.texImage2D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Ft() {
    try {
      s.texImage3D.apply(s, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Lt(D) {
    se.equals(D) === !1 && (s.scissor(D.x, D.y, D.z, D.w), se.copy(D));
  }
  function vt(D) {
    Z.equals(D) === !1 && (s.viewport(D.x, D.y, D.z, D.w), Z.copy(D));
  }
  function Zt(D, ct) {
    let X = c.get(ct);
    X === void 0 && (X = /* @__PURE__ */ new WeakMap(), c.set(ct, X));
    let j = X.get(D);
    j === void 0 && (j = s.getUniformBlockIndex(ct, D.name), X.set(D, j));
  }
  function kt(D, ct) {
    const j = c.get(ct).get(D);
    l.get(ct) !== j && (s.uniformBlockBinding(ct, j, D.__bindingPointIndex), l.set(ct, j));
  }
  function oe() {
    s.disable(s.BLEND), s.disable(s.CULL_FACE), s.disable(s.DEPTH_TEST), s.disable(s.POLYGON_OFFSET_FILL), s.disable(s.SCISSOR_TEST), s.disable(s.STENCIL_TEST), s.disable(s.SAMPLE_ALPHA_TO_COVERAGE), s.blendEquation(s.FUNC_ADD), s.blendFunc(s.ONE, s.ZERO), s.blendFuncSeparate(s.ONE, s.ZERO, s.ONE, s.ZERO), s.blendColor(0, 0, 0, 0), s.colorMask(!0, !0, !0, !0), s.clearColor(0, 0, 0, 0), s.depthMask(!0), s.depthFunc(s.LESS), a.setReversed(!1), s.clearDepth(1), s.stencilMask(4294967295), s.stencilFunc(s.ALWAYS, 0, 4294967295), s.stencilOp(s.KEEP, s.KEEP, s.KEEP), s.clearStencil(0), s.cullFace(s.BACK), s.frontFace(s.CCW), s.polygonOffset(0, 0), s.activeTexture(s.TEXTURE0), s.bindFramebuffer(s.FRAMEBUFFER, null), s.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), s.bindFramebuffer(s.READ_FRAMEBUFFER, null), s.useProgram(null), s.lineWidth(1), s.scissor(0, 0, s.canvas.width, s.canvas.height), s.viewport(0, 0, s.canvas.width, s.canvas.height), h = {}, ut = null, xt = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), f = [], m = null, _ = !1, g = null, d = null, b = null, E = null, x = null, F = null, C = null, R = new St(0, 0, 0), P = 0, S = !1, M = null, L = null, k = null, z = null, H = null, se.set(0, 0, s.canvas.width, s.canvas.height), Z.set(0, 0, s.canvas.width, s.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return {
    buffers: {
      color: r,
      depth: a,
      stencil: o
    },
    enable: ht,
    disable: Ut,
    bindFramebuffer: Bt,
    drawBuffers: Wt,
    useProgram: me,
    setBlending: U,
    setMaterial: Ge,
    setFlipSided: $t,
    setCullFace: Kt,
    setLineWidth: Dt,
    setPolygonOffset: le,
    setScissorTest: Pt,
    activeTexture: A,
    bindTexture: v,
    unbindTexture: O,
    compressedTexImage2D: J,
    compressedTexImage3D: Q,
    texImage2D: pt,
    texImage3D: Ft,
    updateUBOMapping: Zt,
    uniformBlockBinding: kt,
    texStorage2D: Yt,
    texStorage3D: st,
    texSubImage2D: K,
    texSubImage3D: Ct,
    compressedTexSubImage2D: dt,
    compressedTexSubImage3D: yt,
    scissor: Lt,
    viewport: vt,
    reset: oe
  };
}
function Oo(s, t, e, n) {
  const i = Wf(n);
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
function Wf(s) {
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
function Xf(s, t, e, n, i, r, a) {
  const o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new lt(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const p = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function m(A, v) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, v)
    ) : Ms("canvas");
  }
  function _(A, v, O) {
    let J = 1;
    const Q = Pt(A);
    if ((Q.width > O || Q.height > O) && (J = O / Math.max(Q.width, Q.height)), J < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const K = Math.floor(J * Q.width), Ct = Math.floor(J * Q.height);
        u === void 0 && (u = m(K, Ct));
        const dt = v ? m(K, Ct) : u;
        return dt.width = K, dt.height = Ct, dt.getContext("2d").drawImage(A, 0, 0, K, Ct), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + Q.width + "x" + Q.height + ") to (" + K + "x" + Ct + ")."), dt;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + Q.width + "x" + Q.height + ")."), A;
    return A;
  }
  function g(A) {
    return A.generateMipmaps;
  }
  function d(A) {
    s.generateMipmap(A);
  }
  function b(A) {
    return A.isWebGLCubeRenderTarget ? s.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? s.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? s.TEXTURE_2D_ARRAY : s.TEXTURE_2D;
  }
  function E(A, v, O, J, Q = !1) {
    if (A !== null) {
      if (s[A] !== void 0) return s[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let K = v;
    if (v === s.RED && (O === s.FLOAT && (K = s.R32F), O === s.HALF_FLOAT && (K = s.R16F), O === s.UNSIGNED_BYTE && (K = s.R8)), v === s.RED_INTEGER && (O === s.UNSIGNED_BYTE && (K = s.R8UI), O === s.UNSIGNED_SHORT && (K = s.R16UI), O === s.UNSIGNED_INT && (K = s.R32UI), O === s.BYTE && (K = s.R8I), O === s.SHORT && (K = s.R16I), O === s.INT && (K = s.R32I)), v === s.RG && (O === s.FLOAT && (K = s.RG32F), O === s.HALF_FLOAT && (K = s.RG16F), O === s.UNSIGNED_BYTE && (K = s.RG8)), v === s.RG_INTEGER && (O === s.UNSIGNED_BYTE && (K = s.RG8UI), O === s.UNSIGNED_SHORT && (K = s.RG16UI), O === s.UNSIGNED_INT && (K = s.RG32UI), O === s.BYTE && (K = s.RG8I), O === s.SHORT && (K = s.RG16I), O === s.INT && (K = s.RG32I)), v === s.RGB_INTEGER && (O === s.UNSIGNED_BYTE && (K = s.RGB8UI), O === s.UNSIGNED_SHORT && (K = s.RGB16UI), O === s.UNSIGNED_INT && (K = s.RGB32UI), O === s.BYTE && (K = s.RGB8I), O === s.SHORT && (K = s.RGB16I), O === s.INT && (K = s.RGB32I)), v === s.RGBA_INTEGER && (O === s.UNSIGNED_BYTE && (K = s.RGBA8UI), O === s.UNSIGNED_SHORT && (K = s.RGBA16UI), O === s.UNSIGNED_INT && (K = s.RGBA32UI), O === s.BYTE && (K = s.RGBA8I), O === s.SHORT && (K = s.RGBA16I), O === s.INT && (K = s.RGBA32I)), v === s.RGB && O === s.UNSIGNED_INT_5_9_9_9_REV && (K = s.RGB9_E5), v === s.RGBA) {
      const Ct = Q ? xr : ee.getTransfer(J);
      O === s.FLOAT && (K = s.RGBA32F), O === s.HALF_FLOAT && (K = s.RGBA16F), O === s.UNSIGNED_BYTE && (K = Ct === ue ? s.SRGB8_ALPHA8 : s.RGBA8), O === s.UNSIGNED_SHORT_4_4_4_4 && (K = s.RGBA4), O === s.UNSIGNED_SHORT_5_5_5_1 && (K = s.RGB5_A1);
    }
    return (K === s.R16F || K === s.R32F || K === s.RG16F || K === s.RG32F || K === s.RGBA16F || K === s.RGBA32F) && t.get("EXT_color_buffer_float"), K;
  }
  function x(A, v) {
    let O;
    return A ? v === null || v === 1014 || v === 1020 ? O = s.DEPTH24_STENCIL8 : v === 1015 ? O = s.DEPTH32F_STENCIL8 : v === 1012 && (O = s.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === 1014 || v === 1020 ? O = s.DEPTH_COMPONENT24 : v === 1015 ? O = s.DEPTH_COMPONENT32F : v === 1012 && (O = s.DEPTH_COMPONENT16), O;
  }
  function F(A, v) {
    return g(A) === !0 || A.isFramebufferTexture && A.minFilter !== 1003 && A.minFilter !== 1006 ? Math.log2(Math.max(v.width, v.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? v.mipmaps.length : 1;
  }
  function C(A) {
    const v = A.target;
    v.removeEventListener("dispose", C), P(v), v.isVideoTexture && h.delete(v);
  }
  function R(A) {
    const v = A.target;
    v.removeEventListener("dispose", R), M(v);
  }
  function P(A) {
    const v = n.get(A);
    if (v.__webglInit === void 0) return;
    const O = A.source, J = p.get(O);
    if (J) {
      const Q = J[v.__cacheKey];
      Q.usedTimes--, Q.usedTimes === 0 && S(A), Object.keys(J).length === 0 && p.delete(O);
    }
    n.remove(A);
  }
  function S(A) {
    const v = n.get(A);
    s.deleteTexture(v.__webglTexture);
    const O = A.source, J = p.get(O);
    delete J[v.__cacheKey], a.memory.textures--;
  }
  function M(A) {
    const v = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let J = 0; J < 6; J++) {
        if (Array.isArray(v.__webglFramebuffer[J]))
          for (let Q = 0; Q < v.__webglFramebuffer[J].length; Q++) s.deleteFramebuffer(v.__webglFramebuffer[J][Q]);
        else
          s.deleteFramebuffer(v.__webglFramebuffer[J]);
        v.__webglDepthbuffer && s.deleteRenderbuffer(v.__webglDepthbuffer[J]);
      }
    else {
      if (Array.isArray(v.__webglFramebuffer))
        for (let J = 0; J < v.__webglFramebuffer.length; J++) s.deleteFramebuffer(v.__webglFramebuffer[J]);
      else
        s.deleteFramebuffer(v.__webglFramebuffer);
      if (v.__webglDepthbuffer && s.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && s.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer)
        for (let J = 0; J < v.__webglColorRenderbuffer.length; J++)
          v.__webglColorRenderbuffer[J] && s.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);
      v.__webglDepthRenderbuffer && s.deleteRenderbuffer(v.__webglDepthRenderbuffer);
    }
    const O = A.textures;
    for (let J = 0, Q = O.length; J < Q; J++) {
      const K = n.get(O[J]);
      K.__webglTexture && (s.deleteTexture(K.__webglTexture), a.memory.textures--), n.remove(O[J]);
    }
    n.remove(A);
  }
  let L = 0;
  function k() {
    L = 0;
  }
  function z() {
    const A = L;
    return A >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + i.maxTextures), L += 1, A;
  }
  function H(A) {
    const v = [];
    return v.push(A.wrapS), v.push(A.wrapT), v.push(A.wrapR || 0), v.push(A.magFilter), v.push(A.minFilter), v.push(A.anisotropy), v.push(A.internalFormat), v.push(A.format), v.push(A.type), v.push(A.generateMipmaps), v.push(A.premultiplyAlpha), v.push(A.flipY), v.push(A.unpackAlignment), v.push(A.colorSpace), v.join();
  }
  function et(A, v) {
    const O = n.get(A);
    if (A.isVideoTexture && Dt(A), A.isRenderTargetTexture === !1 && A.version > 0 && O.__version !== A.version) {
      const J = A.image;
      if (J === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (J.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Z(O, A, v);
        return;
      }
    }
    e.bindTexture(s.TEXTURE_2D, O.__webglTexture, s.TEXTURE0 + v);
  }
  function $(A, v) {
    const O = n.get(A);
    if (A.version > 0 && O.__version !== A.version) {
      Z(O, A, v);
      return;
    }
    e.bindTexture(s.TEXTURE_2D_ARRAY, O.__webglTexture, s.TEXTURE0 + v);
  }
  function rt(A, v) {
    const O = n.get(A);
    if (A.version > 0 && O.__version !== A.version) {
      Z(O, A, v);
      return;
    }
    e.bindTexture(s.TEXTURE_3D, O.__webglTexture, s.TEXTURE0 + v);
  }
  function q(A, v) {
    const O = n.get(A);
    if (A.version > 0 && O.__version !== A.version) {
      at(O, A, v);
      return;
    }
    e.bindTexture(s.TEXTURE_CUBE_MAP, O.__webglTexture, s.TEXTURE0 + v);
  }
  const ut = {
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
  }, Rt = {
    512: s.NEVER,
    519: s.ALWAYS,
    513: s.LESS,
    515: s.LEQUAL,
    514: s.EQUAL,
    518: s.GEQUAL,
    516: s.GREATER,
    517: s.NOTEQUAL
  };
  function Vt(A, v) {
    if (v.type === 1015 && t.has("OES_texture_float_linear") === !1 && (v.magFilter === 1006 || v.magFilter === 1007 || v.magFilter === 1005 || v.magFilter === 1008 || v.minFilter === 1006 || v.minFilter === 1007 || v.minFilter === 1005 || v.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), s.texParameteri(A, s.TEXTURE_WRAP_S, ut[v.wrapS]), s.texParameteri(A, s.TEXTURE_WRAP_T, ut[v.wrapT]), (A === s.TEXTURE_3D || A === s.TEXTURE_2D_ARRAY) && s.texParameteri(A, s.TEXTURE_WRAP_R, ut[v.wrapR]), s.texParameteri(A, s.TEXTURE_MAG_FILTER, xt[v.magFilter]), s.texParameteri(A, s.TEXTURE_MIN_FILTER, xt[v.minFilter]), v.compareFunction && (s.texParameteri(A, s.TEXTURE_COMPARE_MODE, s.COMPARE_REF_TO_TEXTURE), s.texParameteri(A, s.TEXTURE_COMPARE_FUNC, Rt[v.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (v.magFilter === 1003 || v.minFilter !== 1005 && v.minFilter !== 1008 || v.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (v.anisotropy > 1 || n.get(v).__currentAnisotropy) {
        const O = t.get("EXT_texture_filter_anisotropic");
        s.texParameterf(A, O.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, i.getMaxAnisotropy())), n.get(v).__currentAnisotropy = v.anisotropy;
      }
    }
  }
  function se(A, v) {
    let O = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, v.addEventListener("dispose", C));
    const J = v.source;
    let Q = p.get(J);
    Q === void 0 && (Q = {}, p.set(J, Q));
    const K = H(v);
    if (K !== A.__cacheKey) {
      Q[K] === void 0 && (Q[K] = {
        texture: s.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, O = !0), Q[K].usedTimes++;
      const Ct = Q[A.__cacheKey];
      Ct !== void 0 && (Q[A.__cacheKey].usedTimes--, Ct.usedTimes === 0 && S(v)), A.__cacheKey = K, A.__webglTexture = Q[K].texture;
    }
    return O;
  }
  function Z(A, v, O) {
    let J = s.TEXTURE_2D;
    (v.isDataArrayTexture || v.isCompressedArrayTexture) && (J = s.TEXTURE_2D_ARRAY), v.isData3DTexture && (J = s.TEXTURE_3D);
    const Q = se(A, v), K = v.source;
    e.bindTexture(J, A.__webglTexture, s.TEXTURE0 + O);
    const Ct = n.get(K);
    if (K.version !== Ct.__version || Q === !0) {
      e.activeTexture(s.TEXTURE0 + O);
      const dt = ee.getPrimaries(ee.workingColorSpace), yt = v.colorSpace === "" ? null : ee.getPrimaries(v.colorSpace), Yt = v.colorSpace === "" || dt === yt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, v.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, v.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, Yt);
      let st = _(v.image, !1, i.maxTextureSize);
      st = le(v, st);
      const pt = r.convert(v.format, v.colorSpace), Ft = r.convert(v.type);
      let Lt = E(v.internalFormat, pt, Ft, v.colorSpace, v.isVideoTexture);
      Vt(J, v);
      let vt;
      const Zt = v.mipmaps, kt = v.isVideoTexture !== !0, oe = Ct.__version === void 0 || Q === !0, D = K.dataReady, ct = F(v, st);
      if (v.isDepthTexture)
        Lt = x(v.format === 1027, v.type), oe && (kt ? e.texStorage2D(s.TEXTURE_2D, 1, Lt, st.width, st.height) : e.texImage2D(s.TEXTURE_2D, 0, Lt, st.width, st.height, 0, pt, Ft, null));
      else if (v.isDataTexture)
        if (Zt.length > 0) {
          kt && oe && e.texStorage2D(s.TEXTURE_2D, ct, Lt, Zt[0].width, Zt[0].height);
          for (let X = 0, j = Zt.length; X < j; X++)
            vt = Zt[X], kt ? D && e.texSubImage2D(s.TEXTURE_2D, X, 0, 0, vt.width, vt.height, pt, Ft, vt.data) : e.texImage2D(s.TEXTURE_2D, X, Lt, vt.width, vt.height, 0, pt, Ft, vt.data);
          v.generateMipmaps = !1;
        } else
          kt ? (oe && e.texStorage2D(s.TEXTURE_2D, ct, Lt, st.width, st.height), D && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, st.width, st.height, pt, Ft, st.data)) : e.texImage2D(s.TEXTURE_2D, 0, Lt, st.width, st.height, 0, pt, Ft, st.data);
      else if (v.isCompressedTexture)
        if (v.isCompressedArrayTexture) {
          kt && oe && e.texStorage3D(s.TEXTURE_2D_ARRAY, ct, Lt, Zt[0].width, Zt[0].height, st.depth);
          for (let X = 0, j = Zt.length; X < j; X++)
            if (vt = Zt[X], v.format !== 1023)
              if (pt !== null)
                if (kt) {
                  if (D)
                    if (v.layerUpdates.size > 0) {
                      const _t = Oo(vt.width, vt.height, v.format, v.type);
                      for (const mt of v.layerUpdates) {
                        const Gt = vt.data.subarray(
                          mt * _t / vt.data.BYTES_PER_ELEMENT,
                          (mt + 1) * _t / vt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, X, 0, 0, mt, vt.width, vt.height, 1, pt, Gt);
                      }
                      v.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY, X, 0, 0, 0, vt.width, vt.height, st.depth, pt, vt.data);
                } else
                  e.compressedTexImage3D(s.TEXTURE_2D_ARRAY, X, Lt, vt.width, vt.height, st.depth, 0, vt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              kt ? D && e.texSubImage3D(s.TEXTURE_2D_ARRAY, X, 0, 0, 0, vt.width, vt.height, st.depth, pt, Ft, vt.data) : e.texImage3D(s.TEXTURE_2D_ARRAY, X, Lt, vt.width, vt.height, st.depth, 0, pt, Ft, vt.data);
        } else {
          kt && oe && e.texStorage2D(s.TEXTURE_2D, ct, Lt, Zt[0].width, Zt[0].height);
          for (let X = 0, j = Zt.length; X < j; X++)
            vt = Zt[X], v.format !== 1023 ? pt !== null ? kt ? D && e.compressedTexSubImage2D(s.TEXTURE_2D, X, 0, 0, vt.width, vt.height, pt, vt.data) : e.compressedTexImage2D(s.TEXTURE_2D, X, Lt, vt.width, vt.height, 0, vt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : kt ? D && e.texSubImage2D(s.TEXTURE_2D, X, 0, 0, vt.width, vt.height, pt, Ft, vt.data) : e.texImage2D(s.TEXTURE_2D, X, Lt, vt.width, vt.height, 0, pt, Ft, vt.data);
        }
      else if (v.isDataArrayTexture)
        if (kt) {
          if (oe && e.texStorage3D(s.TEXTURE_2D_ARRAY, ct, Lt, st.width, st.height, st.depth), D)
            if (v.layerUpdates.size > 0) {
              const X = Oo(st.width, st.height, v.format, v.type);
              for (const j of v.layerUpdates) {
                const _t = st.data.subarray(
                  j * X / st.data.BYTES_PER_ELEMENT,
                  (j + 1) * X / st.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, j, st.width, st.height, 1, pt, Ft, _t);
              }
              v.clearLayerUpdates();
            } else
              e.texSubImage3D(s.TEXTURE_2D_ARRAY, 0, 0, 0, 0, st.width, st.height, st.depth, pt, Ft, st.data);
        } else
          e.texImage3D(s.TEXTURE_2D_ARRAY, 0, Lt, st.width, st.height, st.depth, 0, pt, Ft, st.data);
      else if (v.isData3DTexture)
        kt ? (oe && e.texStorage3D(s.TEXTURE_3D, ct, Lt, st.width, st.height, st.depth), D && e.texSubImage3D(s.TEXTURE_3D, 0, 0, 0, 0, st.width, st.height, st.depth, pt, Ft, st.data)) : e.texImage3D(s.TEXTURE_3D, 0, Lt, st.width, st.height, st.depth, 0, pt, Ft, st.data);
      else if (v.isFramebufferTexture) {
        if (oe)
          if (kt)
            e.texStorage2D(s.TEXTURE_2D, ct, Lt, st.width, st.height);
          else {
            let X = st.width, j = st.height;
            for (let _t = 0; _t < ct; _t++)
              e.texImage2D(s.TEXTURE_2D, _t, Lt, X, j, 0, pt, Ft, null), X >>= 1, j >>= 1;
          }
      } else if (Zt.length > 0) {
        if (kt && oe) {
          const X = Pt(Zt[0]);
          e.texStorage2D(s.TEXTURE_2D, ct, Lt, X.width, X.height);
        }
        for (let X = 0, j = Zt.length; X < j; X++)
          vt = Zt[X], kt ? D && e.texSubImage2D(s.TEXTURE_2D, X, 0, 0, pt, Ft, vt) : e.texImage2D(s.TEXTURE_2D, X, Lt, pt, Ft, vt);
        v.generateMipmaps = !1;
      } else if (kt) {
        if (oe) {
          const X = Pt(st);
          e.texStorage2D(s.TEXTURE_2D, ct, Lt, X.width, X.height);
        }
        D && e.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, pt, Ft, st);
      } else
        e.texImage2D(s.TEXTURE_2D, 0, Lt, pt, Ft, st);
      g(v) && d(J), Ct.__version = K.version, v.onUpdate && v.onUpdate(v);
    }
    A.__version = v.version;
  }
  function at(A, v, O) {
    if (v.image.length !== 6) return;
    const J = se(A, v), Q = v.source;
    e.bindTexture(s.TEXTURE_CUBE_MAP, A.__webglTexture, s.TEXTURE0 + O);
    const K = n.get(Q);
    if (Q.version !== K.__version || J === !0) {
      e.activeTexture(s.TEXTURE0 + O);
      const Ct = ee.getPrimaries(ee.workingColorSpace), dt = v.colorSpace === "" ? null : ee.getPrimaries(v.colorSpace), yt = v.colorSpace === "" || Ct === dt ? s.NONE : s.BROWSER_DEFAULT_WEBGL;
      s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL, v.flipY), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), s.pixelStorei(s.UNPACK_ALIGNMENT, v.unpackAlignment), s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL, yt);
      const Yt = v.isCompressedTexture || v.image[0].isCompressedTexture, st = v.image[0] && v.image[0].isDataTexture, pt = [];
      for (let j = 0; j < 6; j++)
        !Yt && !st ? pt[j] = _(v.image[j], !0, i.maxCubemapSize) : pt[j] = st ? v.image[j].image : v.image[j], pt[j] = le(v, pt[j]);
      const Ft = pt[0], Lt = r.convert(v.format, v.colorSpace), vt = r.convert(v.type), Zt = E(v.internalFormat, Lt, vt, v.colorSpace), kt = v.isVideoTexture !== !0, oe = K.__version === void 0 || J === !0, D = Q.dataReady;
      let ct = F(v, Ft);
      Vt(s.TEXTURE_CUBE_MAP, v);
      let X;
      if (Yt) {
        kt && oe && e.texStorage2D(s.TEXTURE_CUBE_MAP, ct, Zt, Ft.width, Ft.height);
        for (let j = 0; j < 6; j++) {
          X = pt[j].mipmaps;
          for (let _t = 0; _t < X.length; _t++) {
            const mt = X[_t];
            v.format !== 1023 ? Lt !== null ? kt ? D && e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t, 0, 0, mt.width, mt.height, Lt, mt.data) : e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t, Zt, mt.width, mt.height, 0, mt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : kt ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t, 0, 0, mt.width, mt.height, Lt, vt, mt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t, Zt, mt.width, mt.height, 0, Lt, vt, mt.data);
          }
        }
      } else {
        if (X = v.mipmaps, kt && oe) {
          X.length > 0 && ct++;
          const j = Pt(pt[0]);
          e.texStorage2D(s.TEXTURE_CUBE_MAP, ct, Zt, j.width, j.height);
        }
        for (let j = 0; j < 6; j++)
          if (st) {
            kt ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, 0, 0, pt[j].width, pt[j].height, Lt, vt, pt[j].data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, Zt, pt[j].width, pt[j].height, 0, Lt, vt, pt[j].data);
            for (let _t = 0; _t < X.length; _t++) {
              const Gt = X[_t].image[j].image;
              kt ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t + 1, 0, 0, Gt.width, Gt.height, Lt, vt, Gt.data) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t + 1, Zt, Gt.width, Gt.height, 0, Lt, vt, Gt.data);
            }
          } else {
            kt ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, 0, 0, Lt, vt, pt[j]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, 0, Zt, Lt, vt, pt[j]);
            for (let _t = 0; _t < X.length; _t++) {
              const mt = X[_t];
              kt ? D && e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t + 1, 0, 0, Lt, vt, mt.image[j]) : e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X + j, _t + 1, Zt, Lt, vt, mt.image[j]);
            }
          }
      }
      g(v) && d(s.TEXTURE_CUBE_MAP), K.__version = Q.version, v.onUpdate && v.onUpdate(v);
    }
    A.__version = v.version;
  }
  function wt(A, v, O, J, Q, K) {
    const Ct = r.convert(O.format, O.colorSpace), dt = r.convert(O.type), yt = E(O.internalFormat, Ct, dt, O.colorSpace), Yt = n.get(v), st = n.get(O);
    if (st.__renderTarget = v, !Yt.__hasExternalTextures) {
      const pt = Math.max(1, v.width >> K), Ft = Math.max(1, v.height >> K);
      Q === s.TEXTURE_3D || Q === s.TEXTURE_2D_ARRAY ? e.texImage3D(Q, K, yt, pt, Ft, v.depth, 0, Ct, dt, null) : e.texImage2D(Q, K, yt, pt, Ft, 0, Ct, dt, null);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, A), Kt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, J, Q, st.__webglTexture, 0, $t(v)) : (Q === s.TEXTURE_2D || Q >= s.TEXTURE_CUBE_MAP_POSITIVE_X && Q <= s.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s.framebufferTexture2D(s.FRAMEBUFFER, J, Q, st.__webglTexture, K), e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function ht(A, v, O) {
    if (s.bindRenderbuffer(s.RENDERBUFFER, A), v.depthBuffer) {
      const J = v.depthTexture, Q = J && J.isDepthTexture ? J.type : null, K = x(v.stencilBuffer, Q), Ct = v.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, dt = $t(v);
      Kt(v) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, dt, K, v.width, v.height) : O ? s.renderbufferStorageMultisample(s.RENDERBUFFER, dt, K, v.width, v.height) : s.renderbufferStorage(s.RENDERBUFFER, K, v.width, v.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, Ct, s.RENDERBUFFER, A);
    } else {
      const J = v.textures;
      for (let Q = 0; Q < J.length; Q++) {
        const K = J[Q], Ct = r.convert(K.format, K.colorSpace), dt = r.convert(K.type), yt = E(K.internalFormat, Ct, dt, K.colorSpace), Yt = $t(v);
        O && Kt(v) === !1 ? s.renderbufferStorageMultisample(s.RENDERBUFFER, Yt, yt, v.width, v.height) : Kt(v) ? o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER, Yt, yt, v.width, v.height) : s.renderbufferStorage(s.RENDERBUFFER, yt, v.width, v.height);
      }
    }
    s.bindRenderbuffer(s.RENDERBUFFER, null);
  }
  function Ut(A, v) {
    if (v && v.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(s.FRAMEBUFFER, A), !(v.depthTexture && v.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const J = n.get(v.depthTexture);
    J.__renderTarget = v, (!J.__webglTexture || v.depthTexture.image.width !== v.width || v.depthTexture.image.height !== v.height) && (v.depthTexture.image.width = v.width, v.depthTexture.image.height = v.height, v.depthTexture.needsUpdate = !0), et(v.depthTexture, 0);
    const Q = J.__webglTexture, K = $t(v);
    if (v.depthTexture.format === 1026)
      Kt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, Q, 0, K) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_ATTACHMENT, s.TEXTURE_2D, Q, 0);
    else if (v.depthTexture.format === 1027)
      Kt(v) ? o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, Q, 0, K) : s.framebufferTexture2D(s.FRAMEBUFFER, s.DEPTH_STENCIL_ATTACHMENT, s.TEXTURE_2D, Q, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Bt(A) {
    const v = n.get(A), O = A.isWebGLCubeRenderTarget === !0;
    if (v.__boundDepthTexture !== A.depthTexture) {
      const J = A.depthTexture;
      if (v.__depthDisposeCallback && v.__depthDisposeCallback(), J) {
        const Q = () => {
          delete v.__boundDepthTexture, delete v.__depthDisposeCallback, J.removeEventListener("dispose", Q);
        };
        J.addEventListener("dispose", Q), v.__depthDisposeCallback = Q;
      }
      v.__boundDepthTexture = J;
    }
    if (A.depthTexture && !v.__autoAllocateDepthBuffer) {
      if (O) throw new Error("target.depthTexture not supported in Cube render targets");
      Ut(v.__webglFramebuffer, A);
    } else if (O) {
      v.__webglDepthbuffer = [];
      for (let J = 0; J < 6; J++)
        if (e.bindFramebuffer(s.FRAMEBUFFER, v.__webglFramebuffer[J]), v.__webglDepthbuffer[J] === void 0)
          v.__webglDepthbuffer[J] = s.createRenderbuffer(), ht(v.__webglDepthbuffer[J], A, !1);
        else {
          const Q = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, K = v.__webglDepthbuffer[J];
          s.bindRenderbuffer(s.RENDERBUFFER, K), s.framebufferRenderbuffer(s.FRAMEBUFFER, Q, s.RENDERBUFFER, K);
        }
    } else if (e.bindFramebuffer(s.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0)
      v.__webglDepthbuffer = s.createRenderbuffer(), ht(v.__webglDepthbuffer, A, !1);
    else {
      const J = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Q = v.__webglDepthbuffer;
      s.bindRenderbuffer(s.RENDERBUFFER, Q), s.framebufferRenderbuffer(s.FRAMEBUFFER, J, s.RENDERBUFFER, Q);
    }
    e.bindFramebuffer(s.FRAMEBUFFER, null);
  }
  function Wt(A, v, O) {
    const J = n.get(A);
    v !== void 0 && wt(J.__webglFramebuffer, A, A.texture, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, 0), O !== void 0 && Bt(A);
  }
  function me(A) {
    const v = A.texture, O = n.get(A), J = n.get(v);
    A.addEventListener("dispose", R);
    const Q = A.textures, K = A.isWebGLCubeRenderTarget === !0, Ct = Q.length > 1;
    if (Ct || (J.__webglTexture === void 0 && (J.__webglTexture = s.createTexture()), J.__version = v.version, a.memory.textures++), K) {
      O.__webglFramebuffer = [];
      for (let dt = 0; dt < 6; dt++)
        if (v.mipmaps && v.mipmaps.length > 0) {
          O.__webglFramebuffer[dt] = [];
          for (let yt = 0; yt < v.mipmaps.length; yt++)
            O.__webglFramebuffer[dt][yt] = s.createFramebuffer();
        } else
          O.__webglFramebuffer[dt] = s.createFramebuffer();
    } else {
      if (v.mipmaps && v.mipmaps.length > 0) {
        O.__webglFramebuffer = [];
        for (let dt = 0; dt < v.mipmaps.length; dt++)
          O.__webglFramebuffer[dt] = s.createFramebuffer();
      } else
        O.__webglFramebuffer = s.createFramebuffer();
      if (Ct)
        for (let dt = 0, yt = Q.length; dt < yt; dt++) {
          const Yt = n.get(Q[dt]);
          Yt.__webglTexture === void 0 && (Yt.__webglTexture = s.createTexture(), a.memory.textures++);
        }
      if (A.samples > 0 && Kt(A) === !1) {
        O.__webglMultisampledFramebuffer = s.createFramebuffer(), O.__webglColorRenderbuffer = [], e.bindFramebuffer(s.FRAMEBUFFER, O.__webglMultisampledFramebuffer);
        for (let dt = 0; dt < Q.length; dt++) {
          const yt = Q[dt];
          O.__webglColorRenderbuffer[dt] = s.createRenderbuffer(), s.bindRenderbuffer(s.RENDERBUFFER, O.__webglColorRenderbuffer[dt]);
          const Yt = r.convert(yt.format, yt.colorSpace), st = r.convert(yt.type), pt = E(yt.internalFormat, Yt, st, yt.colorSpace, A.isXRRenderTarget === !0), Ft = $t(A);
          s.renderbufferStorageMultisample(s.RENDERBUFFER, Ft, pt, A.width, A.height), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + dt, s.RENDERBUFFER, O.__webglColorRenderbuffer[dt]);
        }
        s.bindRenderbuffer(s.RENDERBUFFER, null), A.depthBuffer && (O.__webglDepthRenderbuffer = s.createRenderbuffer(), ht(O.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(s.FRAMEBUFFER, null);
      }
    }
    if (K) {
      e.bindTexture(s.TEXTURE_CUBE_MAP, J.__webglTexture), Vt(s.TEXTURE_CUBE_MAP, v);
      for (let dt = 0; dt < 6; dt++)
        if (v.mipmaps && v.mipmaps.length > 0)
          for (let yt = 0; yt < v.mipmaps.length; yt++)
            wt(O.__webglFramebuffer[dt][yt], A, v, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + dt, yt);
        else
          wt(O.__webglFramebuffer[dt], A, v, s.COLOR_ATTACHMENT0, s.TEXTURE_CUBE_MAP_POSITIVE_X + dt, 0);
      g(v) && d(s.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Ct) {
      for (let dt = 0, yt = Q.length; dt < yt; dt++) {
        const Yt = Q[dt], st = n.get(Yt);
        e.bindTexture(s.TEXTURE_2D, st.__webglTexture), Vt(s.TEXTURE_2D, Yt), wt(O.__webglFramebuffer, A, Yt, s.COLOR_ATTACHMENT0 + dt, s.TEXTURE_2D, 0), g(Yt) && d(s.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let dt = s.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (dt = A.isWebGL3DRenderTarget ? s.TEXTURE_3D : s.TEXTURE_2D_ARRAY), e.bindTexture(dt, J.__webglTexture), Vt(dt, v), v.mipmaps && v.mipmaps.length > 0)
        for (let yt = 0; yt < v.mipmaps.length; yt++)
          wt(O.__webglFramebuffer[yt], A, v, s.COLOR_ATTACHMENT0, dt, yt);
      else
        wt(O.__webglFramebuffer, A, v, s.COLOR_ATTACHMENT0, dt, 0);
      g(v) && d(dt), e.unbindTexture();
    }
    A.depthBuffer && Bt(A);
  }
  function jt(A) {
    const v = A.textures;
    for (let O = 0, J = v.length; O < J; O++) {
      const Q = v[O];
      if (g(Q)) {
        const K = b(A), Ct = n.get(Q).__webglTexture;
        e.bindTexture(K, Ct), d(K), e.unbindTexture();
      }
    }
  }
  const ve = [], U = [];
  function Ge(A) {
    if (A.samples > 0) {
      if (Kt(A) === !1) {
        const v = A.textures, O = A.width, J = A.height;
        let Q = s.COLOR_BUFFER_BIT;
        const K = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT, Ct = n.get(A), dt = v.length > 1;
        if (dt)
          for (let yt = 0; yt < v.length; yt++)
            e.bindFramebuffer(s.FRAMEBUFFER, Ct.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.RENDERBUFFER, null), e.bindFramebuffer(s.FRAMEBUFFER, Ct.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.TEXTURE_2D, null, 0);
        e.bindFramebuffer(s.READ_FRAMEBUFFER, Ct.__webglMultisampledFramebuffer), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Ct.__webglFramebuffer);
        for (let yt = 0; yt < v.length; yt++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (Q |= s.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (Q |= s.STENCIL_BUFFER_BIT)), dt) {
            s.framebufferRenderbuffer(s.READ_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.RENDERBUFFER, Ct.__webglColorRenderbuffer[yt]);
            const Yt = n.get(v[yt]).__webglTexture;
            s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, Yt, 0);
          }
          s.blitFramebuffer(0, 0, O, J, 0, 0, O, J, Q, s.NEAREST), l === !0 && (ve.length = 0, U.length = 0, ve.push(s.COLOR_ATTACHMENT0 + yt), A.depthBuffer && A.resolveDepthBuffer === !1 && (ve.push(K), U.push(K), s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, U)), s.invalidateFramebuffer(s.READ_FRAMEBUFFER, ve));
        }
        if (e.bindFramebuffer(s.READ_FRAMEBUFFER, null), e.bindFramebuffer(s.DRAW_FRAMEBUFFER, null), dt)
          for (let yt = 0; yt < v.length; yt++) {
            e.bindFramebuffer(s.FRAMEBUFFER, Ct.__webglMultisampledFramebuffer), s.framebufferRenderbuffer(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.RENDERBUFFER, Ct.__webglColorRenderbuffer[yt]);
            const Yt = n.get(v[yt]).__webglTexture;
            e.bindFramebuffer(s.FRAMEBUFFER, Ct.__webglFramebuffer), s.framebufferTexture2D(s.DRAW_FRAMEBUFFER, s.COLOR_ATTACHMENT0 + yt, s.TEXTURE_2D, Yt, 0);
          }
        e.bindFramebuffer(s.DRAW_FRAMEBUFFER, Ct.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const v = A.stencilBuffer ? s.DEPTH_STENCIL_ATTACHMENT : s.DEPTH_ATTACHMENT;
        s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER, [v]);
      }
    }
  }
  function $t(A) {
    return Math.min(i.maxSamples, A.samples);
  }
  function Kt(A) {
    const v = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1;
  }
  function Dt(A) {
    const v = a.render.frame;
    h.get(A) !== v && (h.set(A, v), A.update());
  }
  function le(A, v) {
    const O = A.colorSpace, J = A.format, Q = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || O !== Vi && O !== "" && (ee.getTransfer(O) === ue ? (J !== 1023 || Q !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", O)), v;
  }
  function Pt(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = z, this.resetTextureUnits = k, this.setTexture2D = et, this.setTexture2DArray = $, this.setTexture3D = rt, this.setTextureCube = q, this.rebindTextures = Wt, this.setupRenderTarget = me, this.updateRenderTargetMipmap = jt, this.updateMultisampleRenderTarget = Ge, this.setupDepthRenderbuffer = Bt, this.setupFrameBufferTexture = wt, this.useMultisampledRTT = Kt;
}
function qf(s, t) {
  function e(n, i = "") {
    let r;
    const a = ee.getTransfer(i);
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
      if (a === ue)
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
        if (n === 36196 || n === 37492) return a === ue ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return a === ue ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return a === ue ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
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
class Yf extends je {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class ye extends Te {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const $f = { type: "move" };
class ra {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new ye(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new ye(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new w(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new w()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new ye(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new w(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new w()), this._grip;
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
        for (const _ of t.hand.values()) {
          const g = e.getJointPose(_, n), d = this._getHandJoint(c, _);
          g !== null && (d.matrix.fromArray(g.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = !0, d.jointRadius = g.radius), d.visible = g !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], p = h.position.distanceTo(u.position), f = 0.02, m = 5e-3;
        c.inputState.pinching && p > f + m ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && p <= f - m && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      o !== null && (i = e.getPose(t.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (o.matrix.fromArray(i.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, i.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(i.linearVelocity)) : o.hasLinearVelocity = !1, i.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(i.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent($f)));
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
const Kf = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Zf = `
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
class Jf {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const i = new Ie(), r = t.properties.get(i);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Le({
        vertexShader: Kf,
        fragmentShader: Zf,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new ot(new nn(20, 20), n);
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
class jf extends Hi {
  constructor(t, e) {
    super();
    const n = this;
    let i = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, u = null, p = null, f = null, m = null;
    const _ = new Jf(), g = e.getContextAttributes();
    let d = null, b = null;
    const E = [], x = [], F = new lt();
    let C = null;
    const R = new je();
    R.viewport = new fe();
    const P = new je();
    P.viewport = new fe();
    const S = [R, P], M = new Yf();
    let L = null, k = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(Z) {
      let at = E[Z];
      return at === void 0 && (at = new ra(), E[Z] = at), at.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let at = E[Z];
      return at === void 0 && (at = new ra(), E[Z] = at), at.getGripSpace();
    }, this.getHand = function(Z) {
      let at = E[Z];
      return at === void 0 && (at = new ra(), E[Z] = at), at.getHandSpace();
    };
    function z(Z) {
      const at = x.indexOf(Z.inputSource);
      if (at === -1)
        return;
      const wt = E[at];
      wt !== void 0 && (wt.update(Z.inputSource, Z.frame, c || a), wt.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function H() {
      i.removeEventListener("select", z), i.removeEventListener("selectstart", z), i.removeEventListener("selectend", z), i.removeEventListener("squeeze", z), i.removeEventListener("squeezestart", z), i.removeEventListener("squeezeend", z), i.removeEventListener("end", H), i.removeEventListener("inputsourceschange", et);
      for (let Z = 0; Z < E.length; Z++) {
        const at = x[Z];
        at !== null && (x[Z] = null, E[Z].disconnect(at));
      }
      L = null, k = null, _.reset(), t.setRenderTarget(d), f = null, p = null, u = null, i = null, b = null, se.stop(), n.isPresenting = !1, t.setPixelRatio(C), t.setSize(F.width, F.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      r = Z, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      o = Z, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(Z) {
      c = Z;
    }, this.getBaseLayer = function() {
      return p !== null ? p : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return m;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(Z) {
      if (i = Z, i !== null) {
        if (d = t.getRenderTarget(), i.addEventListener("select", z), i.addEventListener("selectstart", z), i.addEventListener("selectend", z), i.addEventListener("squeeze", z), i.addEventListener("squeezestart", z), i.addEventListener("squeezeend", z), i.addEventListener("end", H), i.addEventListener("inputsourceschange", et), g.xrCompatible !== !0 && await e.makeXRCompatible(), C = t.getPixelRatio(), t.getSize(F), i.renderState.layers === void 0) {
          const at = {
            antialias: g.antialias,
            alpha: !0,
            depth: g.depth,
            stencil: g.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(i, e, at), i.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), b = new un(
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
          let at = null, wt = null, ht = null;
          g.depth && (ht = g.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, at = g.stencil ? 1027 : 1026, wt = g.stencil ? 1020 : 1014);
          const Ut = {
            colorFormat: e.RGBA8,
            depthFormat: ht,
            scaleFactor: r
          };
          u = new XRWebGLBinding(i, e), p = u.createProjectionLayer(Ut), i.updateRenderState({ layers: [p] }), t.setPixelRatio(1), t.setSize(p.textureWidth, p.textureHeight, !1), b = new un(
            p.textureWidth,
            p.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new pl(p.textureWidth, p.textureHeight, wt, void 0, void 0, void 0, void 0, void 0, void 0, at),
              stencilBuffer: g.stencil,
              colorSpace: t.outputColorSpace,
              samples: g.antialias ? 4 : 0,
              resolveDepthBuffer: p.ignoreDepthValues === !1
            }
          );
        }
        b.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await i.requestReferenceSpace(o), se.setContext(i), se.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null)
        return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return _.getDepthTexture();
    };
    function et(Z) {
      for (let at = 0; at < Z.removed.length; at++) {
        const wt = Z.removed[at], ht = x.indexOf(wt);
        ht >= 0 && (x[ht] = null, E[ht].disconnect(wt));
      }
      for (let at = 0; at < Z.added.length; at++) {
        const wt = Z.added[at];
        let ht = x.indexOf(wt);
        if (ht === -1) {
          for (let Bt = 0; Bt < E.length; Bt++)
            if (Bt >= x.length) {
              x.push(wt), ht = Bt;
              break;
            } else if (x[Bt] === null) {
              x[Bt] = wt, ht = Bt;
              break;
            }
          if (ht === -1) break;
        }
        const Ut = E[ht];
        Ut && Ut.connect(wt);
      }
    }
    const $ = new w(), rt = new w();
    function q(Z, at, wt) {
      $.setFromMatrixPosition(at.matrixWorld), rt.setFromMatrixPosition(wt.matrixWorld);
      const ht = $.distanceTo(rt), Ut = at.projectionMatrix.elements, Bt = wt.projectionMatrix.elements, Wt = Ut[14] / (Ut[10] - 1), me = Ut[14] / (Ut[10] + 1), jt = (Ut[9] + 1) / Ut[5], ve = (Ut[9] - 1) / Ut[5], U = (Ut[8] - 1) / Ut[0], Ge = (Bt[8] + 1) / Bt[0], $t = Wt * U, Kt = Wt * Ge, Dt = ht / (-U + Ge), le = Dt * -U;
      if (at.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX(le), Z.translateZ(Dt), Z.matrixWorld.compose(Z.position, Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), Ut[10] === -1)
        Z.projectionMatrix.copy(at.projectionMatrix), Z.projectionMatrixInverse.copy(at.projectionMatrixInverse);
      else {
        const Pt = Wt + Dt, A = me + Dt, v = $t - le, O = Kt + (ht - le), J = jt * me / A * Pt, Q = ve * me / A * Pt;
        Z.projectionMatrix.makePerspective(v, O, J, Q, Pt, A), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
      }
    }
    function ut(Z, at) {
      at === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(at.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (i === null) return;
      let at = Z.near, wt = Z.far;
      _.texture !== null && (_.depthNear > 0 && (at = _.depthNear), _.depthFar > 0 && (wt = _.depthFar)), M.near = P.near = R.near = at, M.far = P.far = R.far = wt, (L !== M.near || k !== M.far) && (i.updateRenderState({
        depthNear: M.near,
        depthFar: M.far
      }), L = M.near, k = M.far), R.layers.mask = Z.layers.mask | 2, P.layers.mask = Z.layers.mask | 4, M.layers.mask = R.layers.mask | P.layers.mask;
      const ht = Z.parent, Ut = M.cameras;
      ut(M, ht);
      for (let Bt = 0; Bt < Ut.length; Bt++)
        ut(Ut[Bt], ht);
      Ut.length === 2 ? q(M, R, P) : M.projectionMatrix.copy(R.projectionMatrix), xt(Z, M, ht);
    };
    function xt(Z, at, wt) {
      wt === null ? Z.matrix.copy(at.matrixWorld) : (Z.matrix.copy(wt.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(at.matrixWorld)), Z.matrix.decompose(Z.position, Z.quaternion, Z.scale), Z.updateMatrixWorld(!0), Z.projectionMatrix.copy(at.projectionMatrix), Z.projectionMatrixInverse.copy(at.projectionMatrixInverse), Z.isPerspectiveCamera && (Z.fov = ga * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return M;
    }, this.getFoveation = function() {
      if (!(p === null && f === null))
        return l;
    }, this.setFoveation = function(Z) {
      l = Z, p !== null && (p.fixedFoveation = Z), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return _.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return _.getMesh(M);
    };
    let Rt = null;
    function Vt(Z, at) {
      if (h = at.getViewerPose(c || a), m = at, h !== null) {
        const wt = h.views;
        f !== null && (t.setRenderTargetFramebuffer(b, f.framebuffer), t.setRenderTarget(b));
        let ht = !1;
        wt.length !== M.cameras.length && (M.cameras.length = 0, ht = !0);
        for (let Bt = 0; Bt < wt.length; Bt++) {
          const Wt = wt[Bt];
          let me = null;
          if (f !== null)
            me = f.getViewport(Wt);
          else {
            const ve = u.getViewSubImage(p, Wt);
            me = ve.viewport, Bt === 0 && (t.setRenderTargetTextures(
              b,
              ve.colorTexture,
              p.ignoreDepthValues ? void 0 : ve.depthStencilTexture
            ), t.setRenderTarget(b));
          }
          let jt = S[Bt];
          jt === void 0 && (jt = new je(), jt.layers.enable(Bt), jt.viewport = new fe(), S[Bt] = jt), jt.matrix.fromArray(Wt.transform.matrix), jt.matrix.decompose(jt.position, jt.quaternion, jt.scale), jt.projectionMatrix.fromArray(Wt.projectionMatrix), jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(), jt.viewport.set(me.x, me.y, me.width, me.height), Bt === 0 && (M.matrix.copy(jt.matrix), M.matrix.decompose(M.position, M.quaternion, M.scale)), ht === !0 && M.cameras.push(jt);
        }
        const Ut = i.enabledFeatures;
        if (Ut && Ut.includes("depth-sensing")) {
          const Bt = u.getDepthInformation(wt[0]);
          Bt && Bt.isValid && Bt.texture && _.init(t, Bt, i.renderState);
        }
      }
      for (let wt = 0; wt < E.length; wt++) {
        const ht = x[wt], Ut = E[wt];
        ht !== null && Ut !== void 0 && Ut.update(ht, at, c || a);
      }
      Rt && Rt(Z, at), at.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: at }), m = null;
    }
    const se = new fl();
    se.setAnimationLoop(Vt), this.setAnimationLoop = function(Z) {
      Rt = Z;
    }, this.dispose = function() {
    };
  }
}
const Qn = /* @__PURE__ */ new vn(), Qf = /* @__PURE__ */ new ae();
function tp(s, t) {
  function e(g, d) {
    g.matrixAutoUpdate === !0 && g.updateMatrix(), d.value.copy(g.matrix);
  }
  function n(g, d) {
    d.color.getRGB(g.fogColor.value, hl(s)), d.isFog ? (g.fogNear.value = d.near, g.fogFar.value = d.far) : d.isFogExp2 && (g.fogDensity.value = d.density);
  }
  function i(g, d, b, E, x) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(g, d) : d.isMeshToonMaterial ? (r(g, d), u(g, d)) : d.isMeshPhongMaterial ? (r(g, d), h(g, d)) : d.isMeshStandardMaterial ? (r(g, d), p(g, d), d.isMeshPhysicalMaterial && f(g, d, x)) : d.isMeshMatcapMaterial ? (r(g, d), m(g, d)) : d.isMeshDepthMaterial ? r(g, d) : d.isMeshDistanceMaterial ? (r(g, d), _(g, d)) : d.isMeshNormalMaterial ? r(g, d) : d.isLineBasicMaterial ? (a(g, d), d.isLineDashedMaterial && o(g, d)) : d.isPointsMaterial ? l(g, d, b, E) : d.isSpriteMaterial ? c(g, d) : d.isShadowMaterial ? (g.color.value.copy(d.color), g.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(g, d) {
    g.opacity.value = d.opacity, d.color && g.diffuse.value.copy(d.color), d.emissive && g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (g.map.value = d.map, e(d.map, g.mapTransform)), d.alphaMap && (g.alphaMap.value = d.alphaMap, e(d.alphaMap, g.alphaMapTransform)), d.bumpMap && (g.bumpMap.value = d.bumpMap, e(d.bumpMap, g.bumpMapTransform), g.bumpScale.value = d.bumpScale, d.side === 1 && (g.bumpScale.value *= -1)), d.normalMap && (g.normalMap.value = d.normalMap, e(d.normalMap, g.normalMapTransform), g.normalScale.value.copy(d.normalScale), d.side === 1 && g.normalScale.value.negate()), d.displacementMap && (g.displacementMap.value = d.displacementMap, e(d.displacementMap, g.displacementMapTransform), g.displacementScale.value = d.displacementScale, g.displacementBias.value = d.displacementBias), d.emissiveMap && (g.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, g.emissiveMapTransform)), d.specularMap && (g.specularMap.value = d.specularMap, e(d.specularMap, g.specularMapTransform)), d.alphaTest > 0 && (g.alphaTest.value = d.alphaTest);
    const b = t.get(d), E = b.envMap, x = b.envMapRotation;
    E && (g.envMap.value = E, Qn.copy(x), Qn.x *= -1, Qn.y *= -1, Qn.z *= -1, E.isCubeTexture && E.isRenderTargetTexture === !1 && (Qn.y *= -1, Qn.z *= -1), g.envMapRotation.value.setFromMatrix4(Qf.makeRotationFromEuler(Qn)), g.flipEnvMap.value = E.isCubeTexture && E.isRenderTargetTexture === !1 ? -1 : 1, g.reflectivity.value = d.reflectivity, g.ior.value = d.ior, g.refractionRatio.value = d.refractionRatio), d.lightMap && (g.lightMap.value = d.lightMap, g.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, g.lightMapTransform)), d.aoMap && (g.aoMap.value = d.aoMap, g.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, g.aoMapTransform));
  }
  function a(g, d) {
    g.diffuse.value.copy(d.color), g.opacity.value = d.opacity, d.map && (g.map.value = d.map, e(d.map, g.mapTransform));
  }
  function o(g, d) {
    g.dashSize.value = d.dashSize, g.totalSize.value = d.dashSize + d.gapSize, g.scale.value = d.scale;
  }
  function l(g, d, b, E) {
    g.diffuse.value.copy(d.color), g.opacity.value = d.opacity, g.size.value = d.size * b, g.scale.value = E * 0.5, d.map && (g.map.value = d.map, e(d.map, g.uvTransform)), d.alphaMap && (g.alphaMap.value = d.alphaMap, e(d.alphaMap, g.alphaMapTransform)), d.alphaTest > 0 && (g.alphaTest.value = d.alphaTest);
  }
  function c(g, d) {
    g.diffuse.value.copy(d.color), g.opacity.value = d.opacity, g.rotation.value = d.rotation, d.map && (g.map.value = d.map, e(d.map, g.mapTransform)), d.alphaMap && (g.alphaMap.value = d.alphaMap, e(d.alphaMap, g.alphaMapTransform)), d.alphaTest > 0 && (g.alphaTest.value = d.alphaTest);
  }
  function h(g, d) {
    g.specular.value.copy(d.specular), g.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(g, d) {
    d.gradientMap && (g.gradientMap.value = d.gradientMap);
  }
  function p(g, d) {
    g.metalness.value = d.metalness, d.metalnessMap && (g.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, g.metalnessMapTransform)), g.roughness.value = d.roughness, d.roughnessMap && (g.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, g.roughnessMapTransform)), d.envMap && (g.envMapIntensity.value = d.envMapIntensity);
  }
  function f(g, d, b) {
    g.ior.value = d.ior, d.sheen > 0 && (g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), g.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (g.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, g.sheenColorMapTransform)), d.sheenRoughnessMap && (g.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, g.sheenRoughnessMapTransform))), d.clearcoat > 0 && (g.clearcoat.value = d.clearcoat, g.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (g.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, g.clearcoatMapTransform)), d.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (g.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === 1 && g.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (g.dispersion.value = d.dispersion), d.iridescence > 0 && (g.iridescence.value = d.iridescence, g.iridescenceIOR.value = d.iridescenceIOR, g.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (g.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, g.iridescenceMapTransform)), d.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), d.transmission > 0 && (g.transmission.value = d.transmission, g.transmissionSamplerMap.value = b.texture, g.transmissionSamplerSize.value.set(b.width, b.height), d.transmissionMap && (g.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, g.transmissionMapTransform)), g.thickness.value = d.thickness, d.thicknessMap && (g.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, g.thicknessMapTransform)), g.attenuationDistance.value = d.attenuationDistance, g.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (g.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (g.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, g.anisotropyMapTransform))), g.specularIntensity.value = d.specularIntensity, g.specularColor.value.copy(d.specularColor), d.specularColorMap && (g.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, g.specularColorMapTransform)), d.specularIntensityMap && (g.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, g.specularIntensityMapTransform));
  }
  function m(g, d) {
    d.matcap && (g.matcap.value = d.matcap);
  }
  function _(g, d) {
    const b = t.get(d).light;
    g.referencePosition.value.setFromMatrixPosition(b.matrixWorld), g.nearDistance.value = b.shadow.camera.near, g.farDistance.value = b.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: i
  };
}
function ep(s, t, e, n) {
  let i = {}, r = {}, a = [];
  const o = s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(b, E) {
    const x = E.program;
    n.uniformBlockBinding(b, x);
  }
  function c(b, E) {
    let x = i[b.id];
    x === void 0 && (m(b), x = h(b), i[b.id] = x, b.addEventListener("dispose", g));
    const F = E.program;
    n.updateUBOMapping(b, F);
    const C = t.render.frame;
    r[b.id] !== C && (p(b), r[b.id] = C);
  }
  function h(b) {
    const E = u();
    b.__bindingPointIndex = E;
    const x = s.createBuffer(), F = b.__size, C = b.usage;
    return s.bindBuffer(s.UNIFORM_BUFFER, x), s.bufferData(s.UNIFORM_BUFFER, F, C), s.bindBuffer(s.UNIFORM_BUFFER, null), s.bindBufferBase(s.UNIFORM_BUFFER, E, x), x;
  }
  function u() {
    for (let b = 0; b < o; b++)
      if (a.indexOf(b) === -1)
        return a.push(b), b;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function p(b) {
    const E = i[b.id], x = b.uniforms, F = b.__cache;
    s.bindBuffer(s.UNIFORM_BUFFER, E);
    for (let C = 0, R = x.length; C < R; C++) {
      const P = Array.isArray(x[C]) ? x[C] : [x[C]];
      for (let S = 0, M = P.length; S < M; S++) {
        const L = P[S];
        if (f(L, C, S, F) === !0) {
          const k = L.__offset, z = Array.isArray(L.value) ? L.value : [L.value];
          let H = 0;
          for (let et = 0; et < z.length; et++) {
            const $ = z[et], rt = _($);
            typeof $ == "number" || typeof $ == "boolean" ? (L.__data[0] = $, s.bufferSubData(s.UNIFORM_BUFFER, k + H, L.__data)) : $.isMatrix3 ? (L.__data[0] = $.elements[0], L.__data[1] = $.elements[1], L.__data[2] = $.elements[2], L.__data[3] = 0, L.__data[4] = $.elements[3], L.__data[5] = $.elements[4], L.__data[6] = $.elements[5], L.__data[7] = 0, L.__data[8] = $.elements[6], L.__data[9] = $.elements[7], L.__data[10] = $.elements[8], L.__data[11] = 0) : ($.toArray(L.__data, H), H += rt.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s.bufferSubData(s.UNIFORM_BUFFER, k, L.__data);
        }
      }
    }
    s.bindBuffer(s.UNIFORM_BUFFER, null);
  }
  function f(b, E, x, F) {
    const C = b.value, R = E + "_" + x;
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
  function m(b) {
    const E = b.uniforms;
    let x = 0;
    const F = 16;
    for (let R = 0, P = E.length; R < P; R++) {
      const S = Array.isArray(E[R]) ? E[R] : [E[R]];
      for (let M = 0, L = S.length; M < L; M++) {
        const k = S[M], z = Array.isArray(k.value) ? k.value : [k.value];
        for (let H = 0, et = z.length; H < et; H++) {
          const $ = z[H], rt = _($), q = x % F, ut = q % rt.boundary, xt = q + ut;
          x += ut, xt !== 0 && F - xt < rt.storage && (x += F - xt), k.__data = new Float32Array(rt.storage / Float32Array.BYTES_PER_ELEMENT), k.__offset = x, x += rt.storage;
        }
      }
    }
    const C = x % F;
    return C > 0 && (x += F - C), b.__size = x, b.__cache = {}, this;
  }
  function _(b) {
    const E = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof b == "number" || typeof b == "boolean" ? (E.boundary = 4, E.storage = 4) : b.isVector2 ? (E.boundary = 8, E.storage = 8) : b.isVector3 || b.isColor ? (E.boundary = 16, E.storage = 12) : b.isVector4 ? (E.boundary = 16, E.storage = 16) : b.isMatrix3 ? (E.boundary = 48, E.storage = 48) : b.isMatrix4 ? (E.boundary = 64, E.storage = 64) : b.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", b), E;
  }
  function g(b) {
    const E = b.target;
    E.removeEventListener("dispose", g);
    const x = a.indexOf(E.__bindingPointIndex);
    a.splice(x, 1), s.deleteBuffer(i[E.id]), delete i[E.id], delete r[E.id];
  }
  function d() {
    for (const b in i)
      s.deleteBuffer(i[b]);
    a = [], i = {}, r = {};
  }
  return {
    bind: l,
    update: c,
    dispose: d
  };
}
class np {
  constructor(t = {}) {
    const {
      canvas: e = Wl(),
      context: n = null,
      depth: i = !0,
      stencil: r = !1,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: p = !1
    } = t;
    this.isWebGLRenderer = !0;
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else
      f = a;
    const m = new Uint32Array(4), _ = new Int32Array(4);
    let g = null, d = null;
    const b = [], E = [];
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Ye, this.toneMapping = 0, this.toneMappingExposure = 1;
    const x = this;
    let F = !1, C = 0, R = 0, P = null, S = -1, M = null;
    const L = new fe(), k = new fe();
    let z = null;
    const H = new St(0);
    let et = 0, $ = e.width, rt = e.height, q = 1, ut = null, xt = null;
    const Rt = new fe(0, 0, $, rt), Vt = new fe(0, 0, $, rt);
    let se = !1;
    const Z = new Ta();
    let at = !1, wt = !1;
    const ht = new ae(), Ut = new ae(), Bt = new w(), Wt = new fe(), me = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let jt = !1;
    function ve() {
      return P === null ? q : 1;
    }
    let U = n;
    function Ge(y, N) {
      return e.getContext(y, N);
    }
    try {
      const y = {
        alpha: !0,
        depth: i,
        stencil: r,
        antialias: o,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", j, !1), e.addEventListener("webglcontextrestored", _t, !1), e.addEventListener("webglcontextcreationerror", mt, !1), U === null) {
        const N = "webgl2";
        if (U = Ge(N, y), U === null)
          throw Ge(N) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (y) {
      throw console.error("THREE.WebGLRenderer: " + y.message), y;
    }
    let $t, Kt, Dt, le, Pt, A, v, O, J, Q, K, Ct, dt, yt, Yt, st, pt, Ft, Lt, vt, Zt, kt, oe, D;
    function ct() {
      $t = new ad(U), $t.init(), kt = new qf(U, $t), Kt = new td(U, $t, t, kt), Dt = new Hf(U, $t), Kt.reverseDepthBuffer && p && Dt.buffers.depth.setReversed(!0), le = new cd(U), Pt = new Cf(), A = new Xf(U, $t, Dt, Pt, Kt, kt, le), v = new nd(x), O = new rd(x), J = new gc(U), oe = new ju(U, J), Q = new od(U, J, le, oe), K = new ud(U, Q, J, le), Lt = new hd(U, Kt, A), st = new ed(Pt), Ct = new Af(x, v, O, $t, Kt, oe, st), dt = new tp(x, Pt), yt = new Pf(), Yt = new Nf($t), Ft = new Ju(x, v, O, Dt, K, f, l), pt = new Gf(x, K, Kt), D = new ep(U, le, Kt, Dt), vt = new Qu(U, $t, le), Zt = new ld(U, $t, le), le.programs = Ct.programs, x.capabilities = Kt, x.extensions = $t, x.properties = Pt, x.renderLists = yt, x.shadowMap = pt, x.state = Dt, x.info = le;
    }
    ct();
    const X = new jf(x, U);
    this.xr = X, this.getContext = function() {
      return U;
    }, this.getContextAttributes = function() {
      return U.getContextAttributes();
    }, this.forceContextLoss = function() {
      const y = $t.get("WEBGL_lose_context");
      y && y.loseContext();
    }, this.forceContextRestore = function() {
      const y = $t.get("WEBGL_lose_context");
      y && y.restoreContext();
    }, this.getPixelRatio = function() {
      return q;
    }, this.setPixelRatio = function(y) {
      y !== void 0 && (q = y, this.setSize($, rt, !1));
    }, this.getSize = function(y) {
      return y.set($, rt);
    }, this.setSize = function(y, N, V = !0) {
      if (X.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      $ = y, rt = N, e.width = Math.floor(y * q), e.height = Math.floor(N * q), V === !0 && (e.style.width = y + "px", e.style.height = N + "px"), this.setViewport(0, 0, y, N);
    }, this.getDrawingBufferSize = function(y) {
      return y.set($ * q, rt * q).floor();
    }, this.setDrawingBufferSize = function(y, N, V) {
      $ = y, rt = N, q = V, e.width = Math.floor(y * V), e.height = Math.floor(N * V), this.setViewport(0, 0, y, N);
    }, this.getCurrentViewport = function(y) {
      return y.copy(L);
    }, this.getViewport = function(y) {
      return y.copy(Rt);
    }, this.setViewport = function(y, N, V, G) {
      y.isVector4 ? Rt.set(y.x, y.y, y.z, y.w) : Rt.set(y, N, V, G), Dt.viewport(L.copy(Rt).multiplyScalar(q).round());
    }, this.getScissor = function(y) {
      return y.copy(Vt);
    }, this.setScissor = function(y, N, V, G) {
      y.isVector4 ? Vt.set(y.x, y.y, y.z, y.w) : Vt.set(y, N, V, G), Dt.scissor(k.copy(Vt).multiplyScalar(q).round());
    }, this.getScissorTest = function() {
      return se;
    }, this.setScissorTest = function(y) {
      Dt.setScissorTest(se = y);
    }, this.setOpaqueSort = function(y) {
      ut = y;
    }, this.setTransparentSort = function(y) {
      xt = y;
    }, this.getClearColor = function(y) {
      return y.copy(Ft.getClearColor());
    }, this.setClearColor = function() {
      Ft.setClearColor.apply(Ft, arguments);
    }, this.getClearAlpha = function() {
      return Ft.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ft.setClearAlpha.apply(Ft, arguments);
    }, this.clear = function(y = !0, N = !0, V = !0) {
      let G = 0;
      if (y) {
        let I = !1;
        if (P !== null) {
          const it = P.texture.format;
          I = it === 1033 || it === 1031 || it === 1029;
        }
        if (I) {
          const it = P.texture.type, gt = it === 1009 || it === 1014 || it === 1012 || it === 1020 || it === 1017 || it === 1018, Tt = Ft.getClearColor(), Et = Ft.getClearAlpha(), Nt = Tt.r, zt = Tt.g, bt = Tt.b;
          gt ? (m[0] = Nt, m[1] = zt, m[2] = bt, m[3] = Et, U.clearBufferuiv(U.COLOR, 0, m)) : (_[0] = Nt, _[1] = zt, _[2] = bt, _[3] = Et, U.clearBufferiv(U.COLOR, 0, _));
        } else
          G |= U.COLOR_BUFFER_BIT;
      }
      N && (G |= U.DEPTH_BUFFER_BIT), V && (G |= U.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), U.clear(G);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", j, !1), e.removeEventListener("webglcontextrestored", _t, !1), e.removeEventListener("webglcontextcreationerror", mt, !1), yt.dispose(), Yt.dispose(), Pt.dispose(), v.dispose(), O.dispose(), K.dispose(), oe.dispose(), D.dispose(), Ct.dispose(), X.dispose(), X.removeEventListener("sessionstart", Xi), X.removeEventListener("sessionend", Pn), dn.stop();
    };
    function j(y) {
      y.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), F = !0;
    }
    function _t() {
      console.log("THREE.WebGLRenderer: Context Restored."), F = !1;
      const y = le.autoReset, N = pt.enabled, V = pt.autoUpdate, G = pt.needsUpdate, I = pt.type;
      ct(), le.autoReset = y, pt.enabled = N, pt.autoUpdate = V, pt.needsUpdate = G, pt.type = I;
    }
    function mt(y) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", y.statusMessage);
    }
    function Gt(y) {
      const N = y.target;
      N.removeEventListener("dispose", Gt), xe(N);
    }
    function xe(y) {
      Me(y), Pt.remove(y);
    }
    function Me(y) {
      const N = Pt.get(y).programs;
      N !== void 0 && (N.forEach(function(V) {
        Ct.releaseProgram(V);
      }), y.isShaderMaterial && Ct.releaseShaderCache(y));
    }
    this.renderBufferDirect = function(y, N, V, G, I, it) {
      N === null && (N = me);
      const gt = I.isMesh && I.matrixWorld.determinant() < 0, Tt = ci(y, N, V, G, I);
      Dt.setMaterial(G, gt);
      let Et = V.index, Nt = 1;
      if (G.wireframe === !0) {
        if (Et = Q.getWireframeAttribute(V), Et === void 0) return;
        Nt = 2;
      }
      const zt = V.drawRange, bt = V.attributes.position;
      let Jt = zt.start * Nt, re = (zt.start + zt.count) * Nt;
      it !== null && (Jt = Math.max(Jt, it.start * Nt), re = Math.min(re, (it.start + it.count) * Nt)), Et !== null ? (Jt = Math.max(Jt, 0), re = Math.min(re, Et.count)) : bt != null && (Jt = Math.max(Jt, 0), re = Math.min(re, bt.count));
      const ce = re - Jt;
      if (ce < 0 || ce === 1 / 0) return;
      oe.setup(I, G, Tt, V, Et);
      let Ae, qt = vt;
      if (Et !== null && (Ae = J.get(Et), qt = Zt, qt.setIndex(Ae)), I.isMesh)
        G.wireframe === !0 ? (Dt.setLineWidth(G.wireframeLinewidth * ve()), qt.setMode(U.LINES)) : qt.setMode(U.TRIANGLES);
      else if (I.isLine) {
        let At = G.linewidth;
        At === void 0 && (At = 1), Dt.setLineWidth(At * ve()), I.isLineSegments ? qt.setMode(U.LINES) : I.isLineLoop ? qt.setMode(U.LINE_LOOP) : qt.setMode(U.LINE_STRIP);
      } else I.isPoints ? qt.setMode(U.POINTS) : I.isSprite && qt.setMode(U.TRIANGLES);
      if (I.isBatchedMesh)
        if (I._multiDrawInstances !== null)
          qt.renderMultiDrawInstances(I._multiDrawStarts, I._multiDrawCounts, I._multiDrawCount, I._multiDrawInstances);
        else if ($t.get("WEBGL_multi_draw"))
          qt.renderMultiDraw(I._multiDrawStarts, I._multiDrawCounts, I._multiDrawCount);
        else {
          const At = I._multiDrawStarts, $e = I._multiDrawCounts, Qt = I._multiDrawCount, We = Et ? J.get(Et).bytesPerElement : 1, fn = Pt.get(G).currentProgram.getUniforms();
          for (let Ne = 0; Ne < Qt; Ne++)
            fn.setValue(U, "_gl_DrawID", Ne), qt.render(At[Ne] / We, $e[Ne]);
        }
      else if (I.isInstancedMesh)
        qt.renderInstances(Jt, ce, I.count);
      else if (V.isInstancedBufferGeometry) {
        const At = V._maxInstanceCount !== void 0 ? V._maxInstanceCount : 1 / 0, $e = Math.min(V.instanceCount, At);
        qt.renderInstances(Jt, ce, $e);
      } else
        qt.render(Jt, ce);
    };
    function Ot(y, N, V) {
      y.transparent === !0 && y.side === 2 && y.forceSinglePass === !1 ? (y.side = 1, y.needsUpdate = !0, Vn(y, N, V), y.side = 0, y.needsUpdate = !0, Vn(y, N, V), y.side = 2) : Vn(y, N, V);
    }
    this.compile = function(y, N, V = null) {
      V === null && (V = y), d = Yt.get(V), d.init(N), E.push(d), V.traverseVisible(function(I) {
        I.isLight && I.layers.test(N.layers) && (d.pushLight(I), I.castShadow && d.pushShadow(I));
      }), y !== V && y.traverseVisible(function(I) {
        I.isLight && I.layers.test(N.layers) && (d.pushLight(I), I.castShadow && d.pushShadow(I));
      }), d.setupLights();
      const G = /* @__PURE__ */ new Set();
      return y.traverse(function(I) {
        if (!(I.isMesh || I.isPoints || I.isLine || I.isSprite))
          return;
        const it = I.material;
        if (it)
          if (Array.isArray(it))
            for (let gt = 0; gt < it.length; gt++) {
              const Tt = it[gt];
              Ot(Tt, V, I), G.add(Tt);
            }
          else
            Ot(it, V, I), G.add(it);
      }), E.pop(), d = null, G;
    }, this.compileAsync = function(y, N, V = null) {
      const G = this.compile(y, N, V);
      return new Promise((I) => {
        function it() {
          if (G.forEach(function(gt) {
            Pt.get(gt).currentProgram.isReady() && G.delete(gt);
          }), G.size === 0) {
            I(y);
            return;
          }
          setTimeout(it, 10);
        }
        $t.get("KHR_parallel_shader_compile") !== null ? it() : setTimeout(it, 10);
      });
    };
    let Ue = null;
    function Qe(y) {
      Ue && Ue(y);
    }
    function Xi() {
      dn.stop();
    }
    function Pn() {
      dn.start();
    }
    const dn = new fl();
    dn.setAnimationLoop(Qe), typeof self < "u" && dn.setContext(self), this.setAnimationLoop = function(y) {
      Ue = y, X.setAnimationLoop(y), y === null ? dn.stop() : dn.start();
    }, X.addEventListener("sessionstart", Xi), X.addEventListener("sessionend", Pn), this.render = function(y, N) {
      if (N !== void 0 && N.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (F === !0) return;
      if (y.matrixWorldAutoUpdate === !0 && y.updateMatrixWorld(), N.parent === null && N.matrixWorldAutoUpdate === !0 && N.updateMatrixWorld(), X.enabled === !0 && X.isPresenting === !0 && (X.cameraAutoUpdate === !0 && X.updateCamera(N), N = X.getCamera()), y.isScene === !0 && y.onBeforeRender(x, y, N, P), d = Yt.get(y, E.length), d.init(N), E.push(d), Ut.multiplyMatrices(N.projectionMatrix, N.matrixWorldInverse), Z.setFromProjectionMatrix(Ut), wt = this.localClippingEnabled, at = st.init(this.clippingPlanes, wt), g = yt.get(y, b.length), g.init(), b.push(g), X.enabled === !0 && X.isPresenting === !0) {
        const it = x.xr.getDepthSensingMesh();
        it !== null && qi(it, N, -1 / 0, x.sortObjects);
      }
      qi(y, N, 0, x.sortObjects), g.finish(), x.sortObjects === !0 && g.sort(ut, xt), jt = X.enabled === !1 || X.isPresenting === !1 || X.hasDepthSensing() === !1, jt && Ft.addToRenderList(g, y), this.info.render.frame++, at === !0 && st.beginShadows();
      const V = d.state.shadowsArray;
      pt.render(V, y, N), at === !0 && st.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const G = g.opaque, I = g.transmissive;
      if (d.setupLights(), N.isArrayCamera) {
        const it = N.cameras;
        if (I.length > 0)
          for (let gt = 0, Tt = it.length; gt < Tt; gt++) {
            const Et = it[gt];
            $i(G, I, y, Et);
          }
        jt && Ft.render(y);
        for (let gt = 0, Tt = it.length; gt < Tt; gt++) {
          const Et = it[gt];
          Yi(g, y, Et, Et.viewport);
        }
      } else
        I.length > 0 && $i(G, I, y, N), jt && Ft.render(y), Yi(g, y, N);
      P !== null && (A.updateMultisampleRenderTarget(P), A.updateRenderTargetMipmap(P)), y.isScene === !0 && y.onAfterRender(x, y, N), oe.resetDefaultState(), S = -1, M = null, E.pop(), E.length > 0 ? (d = E[E.length - 1], at === !0 && st.setGlobalState(x.clippingPlanes, d.state.camera)) : d = null, b.pop(), b.length > 0 ? g = b[b.length - 1] : g = null;
    };
    function qi(y, N, V, G) {
      if (y.visible === !1) return;
      if (y.layers.test(N.layers)) {
        if (y.isGroup)
          V = y.renderOrder;
        else if (y.isLOD)
          y.autoUpdate === !0 && y.update(N);
        else if (y.isLight)
          d.pushLight(y), y.castShadow && d.pushShadow(y);
        else if (y.isSprite) {
          if (!y.frustumCulled || Z.intersectsSprite(y)) {
            G && Wt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ut);
            const gt = K.update(y), Tt = y.material;
            Tt.visible && g.push(y, gt, Tt, V, Wt.z, null);
          }
        } else if ((y.isMesh || y.isLine || y.isPoints) && (!y.frustumCulled || Z.intersectsObject(y))) {
          const gt = K.update(y), Tt = y.material;
          if (G && (y.boundingSphere !== void 0 ? (y.boundingSphere === null && y.computeBoundingSphere(), Wt.copy(y.boundingSphere.center)) : (gt.boundingSphere === null && gt.computeBoundingSphere(), Wt.copy(gt.boundingSphere.center)), Wt.applyMatrix4(y.matrixWorld).applyMatrix4(Ut)), Array.isArray(Tt)) {
            const Et = gt.groups;
            for (let Nt = 0, zt = Et.length; Nt < zt; Nt++) {
              const bt = Et[Nt], Jt = Tt[bt.materialIndex];
              Jt && Jt.visible && g.push(y, gt, Jt, V, Wt.z, bt);
            }
          } else Tt.visible && g.push(y, gt, Tt, V, Wt.z, null);
        }
      }
      const it = y.children;
      for (let gt = 0, Tt = it.length; gt < Tt; gt++)
        qi(it[gt], N, V, G);
    }
    function Yi(y, N, V, G) {
      const I = y.opaque, it = y.transmissive, gt = y.transparent;
      d.setupLightsView(V), at === !0 && st.setGlobalState(x.clippingPlanes, V), G && Dt.viewport(L.copy(G)), I.length > 0 && oi(I, N, V), it.length > 0 && oi(it, N, V), gt.length > 0 && oi(gt, N, V), Dt.buffers.depth.setTest(!0), Dt.buffers.depth.setMask(!0), Dt.buffers.color.setMask(!0), Dt.setPolygonOffset(!1);
    }
    function $i(y, N, V, G) {
      if ((V.isScene === !0 ? V.overrideMaterial : null) !== null)
        return;
      d.state.transmissionRenderTarget[G.id] === void 0 && (d.state.transmissionRenderTarget[G.id] = new un(1, 1, {
        generateMipmaps: !0,
        type: $t.has("EXT_color_buffer_half_float") || $t.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: ee.workingColorSpace
      }));
      const it = d.state.transmissionRenderTarget[G.id], gt = G.viewport || L;
      it.setSize(gt.z, gt.w);
      const Tt = x.getRenderTarget();
      x.setRenderTarget(it), x.getClearColor(H), et = x.getClearAlpha(), et < 1 && x.setClearColor(16777215, 0.5), x.clear(), jt && Ft.render(V);
      const Et = x.toneMapping;
      x.toneMapping = 0;
      const Nt = G.viewport;
      if (G.viewport !== void 0 && (G.viewport = void 0), d.setupLightsView(G), at === !0 && st.setGlobalState(x.clippingPlanes, G), oi(y, V, G), A.updateMultisampleRenderTarget(it), A.updateRenderTargetMipmap(it), $t.has("WEBGL_multisampled_render_to_texture") === !1) {
        let zt = !1;
        for (let bt = 0, Jt = N.length; bt < Jt; bt++) {
          const re = N[bt], ce = re.object, Ae = re.geometry, qt = re.material, At = re.group;
          if (qt.side === 2 && ce.layers.test(G.layers)) {
            const $e = qt.side;
            qt.side = 1, qt.needsUpdate = !0, Es(ce, V, G, Ae, qt, At), qt.side = $e, qt.needsUpdate = !0, zt = !0;
          }
        }
        zt === !0 && (A.updateMultisampleRenderTarget(it), A.updateRenderTargetMipmap(it));
      }
      x.setRenderTarget(Tt), x.setClearColor(H, et), Nt !== void 0 && (G.viewport = Nt), x.toneMapping = Et;
    }
    function oi(y, N, V) {
      const G = N.isScene === !0 ? N.overrideMaterial : null;
      for (let I = 0, it = y.length; I < it; I++) {
        const gt = y[I], Tt = gt.object, Et = gt.geometry, Nt = G === null ? gt.material : G, zt = gt.group;
        Tt.layers.test(V.layers) && Es(Tt, N, V, Et, Nt, zt);
      }
    }
    function Es(y, N, V, G, I, it) {
      y.onBeforeRender(x, N, V, G, I, it), y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse, y.matrixWorld), y.normalMatrix.getNormalMatrix(y.modelViewMatrix), I.onBeforeRender(x, N, V, G, y, it), I.transparent === !0 && I.side === 2 && I.forceSinglePass === !1 ? (I.side = 1, I.needsUpdate = !0, x.renderBufferDirect(V, N, G, I, y, it), I.side = 0, I.needsUpdate = !0, x.renderBufferDirect(V, N, G, I, y, it), I.side = 2) : x.renderBufferDirect(V, N, G, I, y, it), y.onAfterRender(x, N, V, G, I, it);
    }
    function Vn(y, N, V) {
      N.isScene !== !0 && (N = me);
      const G = Pt.get(y), I = d.state.lights, it = d.state.shadowsArray, gt = I.state.version, Tt = Ct.getParameters(y, I.state, it, N, V), Et = Ct.getProgramCacheKey(Tt);
      let Nt = G.programs;
      G.environment = y.isMeshStandardMaterial ? N.environment : null, G.fog = N.fog, G.envMap = (y.isMeshStandardMaterial ? O : v).get(y.envMap || G.environment), G.envMapRotation = G.environment !== null && y.envMap === null ? N.environmentRotation : y.envMapRotation, Nt === void 0 && (y.addEventListener("dispose", Gt), Nt = /* @__PURE__ */ new Map(), G.programs = Nt);
      let zt = Nt.get(Et);
      if (zt !== void 0) {
        if (G.currentProgram === zt && G.lightsStateVersion === gt)
          return Ki(y, Tt), zt;
      } else
        Tt.uniforms = Ct.getUniforms(y), y.onBeforeCompile(Tt, x), zt = Ct.acquireProgram(Tt, Et), Nt.set(Et, zt), G.uniforms = Tt.uniforms;
      const bt = G.uniforms;
      return (!y.isShaderMaterial && !y.isRawShaderMaterial || y.clipping === !0) && (bt.clippingPlanes = st.uniform), Ki(y, Tt), G.needsLights = yr(y), G.lightsStateVersion = gt, G.needsLights && (bt.ambientLightColor.value = I.state.ambient, bt.lightProbe.value = I.state.probe, bt.directionalLights.value = I.state.directional, bt.directionalLightShadows.value = I.state.directionalShadow, bt.spotLights.value = I.state.spot, bt.spotLightShadows.value = I.state.spotShadow, bt.rectAreaLights.value = I.state.rectArea, bt.ltc_1.value = I.state.rectAreaLTC1, bt.ltc_2.value = I.state.rectAreaLTC2, bt.pointLights.value = I.state.point, bt.pointLightShadows.value = I.state.pointShadow, bt.hemisphereLights.value = I.state.hemi, bt.directionalShadowMap.value = I.state.directionalShadowMap, bt.directionalShadowMatrix.value = I.state.directionalShadowMatrix, bt.spotShadowMap.value = I.state.spotShadowMap, bt.spotLightMatrix.value = I.state.spotLightMatrix, bt.spotLightMap.value = I.state.spotLightMap, bt.pointShadowMap.value = I.state.pointShadowMap, bt.pointShadowMatrix.value = I.state.pointShadowMatrix), G.currentProgram = zt, G.uniformsList = null, zt;
    }
    function li(y) {
      if (y.uniformsList === null) {
        const N = y.currentProgram.getUniforms();
        y.uniformsList = fr.seqWithValue(N.seq, y.uniforms);
      }
      return y.uniformsList;
    }
    function Ki(y, N) {
      const V = Pt.get(y);
      V.outputColorSpace = N.outputColorSpace, V.batching = N.batching, V.batchingColor = N.batchingColor, V.instancing = N.instancing, V.instancingColor = N.instancingColor, V.instancingMorph = N.instancingMorph, V.skinning = N.skinning, V.morphTargets = N.morphTargets, V.morphNormals = N.morphNormals, V.morphColors = N.morphColors, V.morphTargetsCount = N.morphTargetsCount, V.numClippingPlanes = N.numClippingPlanes, V.numIntersection = N.numClipIntersection, V.vertexAlphas = N.vertexAlphas, V.vertexTangents = N.vertexTangents, V.toneMapping = N.toneMapping;
    }
    function ci(y, N, V, G, I) {
      N.isScene !== !0 && (N = me), A.resetTextureUnits();
      const it = N.fog, gt = G.isMeshStandardMaterial ? N.environment : null, Tt = P === null ? x.outputColorSpace : P.isXRRenderTarget === !0 ? P.texture.colorSpace : Vi, Et = (G.isMeshStandardMaterial ? O : v).get(G.envMap || gt), Nt = G.vertexColors === !0 && !!V.attributes.color && V.attributes.color.itemSize === 4, zt = !!V.attributes.tangent && (!!G.normalMap || G.anisotropy > 0), bt = !!V.morphAttributes.position, Jt = !!V.morphAttributes.normal, re = !!V.morphAttributes.color;
      let ce = 0;
      G.toneMapped && (P === null || P.isXRRenderTarget === !0) && (ce = x.toneMapping);
      const Ae = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color, qt = Ae !== void 0 ? Ae.length : 0, At = Pt.get(G), $e = d.state.lights;
      if (at === !0 && (wt === !0 || y !== M)) {
        const Re = y === M && G.id === S;
        st.setState(G, y, Re);
      }
      let Qt = !1;
      G.version === At.__version ? (At.needsLights && At.lightsStateVersion !== $e.state.version || At.outputColorSpace !== Tt || I.isBatchedMesh && At.batching === !1 || !I.isBatchedMesh && At.batching === !0 || I.isBatchedMesh && At.batchingColor === !0 && I.colorTexture === null || I.isBatchedMesh && At.batchingColor === !1 && I.colorTexture !== null || I.isInstancedMesh && At.instancing === !1 || !I.isInstancedMesh && At.instancing === !0 || I.isSkinnedMesh && At.skinning === !1 || !I.isSkinnedMesh && At.skinning === !0 || I.isInstancedMesh && At.instancingColor === !0 && I.instanceColor === null || I.isInstancedMesh && At.instancingColor === !1 && I.instanceColor !== null || I.isInstancedMesh && At.instancingMorph === !0 && I.morphTexture === null || I.isInstancedMesh && At.instancingMorph === !1 && I.morphTexture !== null || At.envMap !== Et || G.fog === !0 && At.fog !== it || At.numClippingPlanes !== void 0 && (At.numClippingPlanes !== st.numPlanes || At.numIntersection !== st.numIntersection) || At.vertexAlphas !== Nt || At.vertexTangents !== zt || At.morphTargets !== bt || At.morphNormals !== Jt || At.morphColors !== re || At.toneMapping !== ce || At.morphTargetsCount !== qt) && (Qt = !0) : (Qt = !0, At.__version = G.version);
      let We = At.currentProgram;
      Qt === !0 && (We = Vn(G, N, I));
      let fn = !1, Ne = !1, Dn = !1;
      const te = We.getUniforms(), Ce = At.uniforms;
      if (Dt.useProgram(We.program) && (fn = !0, Ne = !0, Dn = !0), G.id !== S && (S = G.id, Ne = !0), fn || M !== y) {
        Dt.buffers.depth.getReversed() ? (ht.copy(y.projectionMatrix), ql(ht), Yl(ht), te.setValue(U, "projectionMatrix", ht)) : te.setValue(U, "projectionMatrix", y.projectionMatrix), te.setValue(U, "viewMatrix", y.matrixWorldInverse);
        const rn = te.map.cameraPosition;
        rn !== void 0 && rn.setValue(U, Bt.setFromMatrixPosition(y.matrixWorld)), Kt.logarithmicDepthBuffer && te.setValue(
          U,
          "logDepthBufFC",
          2 / (Math.log(y.far + 1) / Math.LN2)
        ), (G.isMeshPhongMaterial || G.isMeshToonMaterial || G.isMeshLambertMaterial || G.isMeshBasicMaterial || G.isMeshStandardMaterial || G.isShaderMaterial) && te.setValue(U, "isOrthographic", y.isOrthographicCamera === !0), M !== y && (M = y, Ne = !0, Dn = !0);
      }
      if (I.isSkinnedMesh) {
        te.setOptional(U, I, "bindMatrix"), te.setOptional(U, I, "bindMatrixInverse");
        const Re = I.skeleton;
        Re && (Re.boneTexture === null && Re.computeBoneTexture(), te.setValue(U, "boneTexture", Re.boneTexture, A));
      }
      I.isBatchedMesh && (te.setOptional(U, I, "batchingTexture"), te.setValue(U, "batchingTexture", I._matricesTexture, A), te.setOptional(U, I, "batchingIdTexture"), te.setValue(U, "batchingIdTexture", I._indirectTexture, A), te.setOptional(U, I, "batchingColorTexture"), I._colorsTexture !== null && te.setValue(U, "batchingColorTexture", I._colorsTexture, A));
      const Mn = V.morphAttributes;
      if ((Mn.position !== void 0 || Mn.normal !== void 0 || Mn.color !== void 0) && Lt.update(I, V, We), (Ne || At.receiveShadow !== I.receiveShadow) && (At.receiveShadow = I.receiveShadow, te.setValue(U, "receiveShadow", I.receiveShadow)), G.isMeshGouraudMaterial && G.envMap !== null && (Ce.envMap.value = Et, Ce.flipEnvMap.value = Et.isCubeTexture && Et.isRenderTargetTexture === !1 ? -1 : 1), G.isMeshStandardMaterial && G.envMap === null && N.environment !== null && (Ce.envMapIntensity.value = N.environmentIntensity), Ne && (te.setValue(U, "toneMappingExposure", x.toneMappingExposure), At.needsLights && Ln(Ce, Dn), it && G.fog === !0 && dt.refreshFogUniforms(Ce, it), dt.refreshMaterialUniforms(Ce, G, q, rt, d.state.transmissionRenderTarget[y.id]), fr.upload(U, li(At), Ce, A)), G.isShaderMaterial && G.uniformsNeedUpdate === !0 && (fr.upload(U, li(At), Ce, A), G.uniformsNeedUpdate = !1), G.isSpriteMaterial && te.setValue(U, "center", I.center), te.setValue(U, "modelViewMatrix", I.modelViewMatrix), te.setValue(U, "normalMatrix", I.normalMatrix), te.setValue(U, "modelMatrix", I.matrixWorld), G.isShaderMaterial || G.isRawShaderMaterial) {
        const Re = G.uniformsGroups;
        for (let rn = 0, De = Re.length; rn < De; rn++) {
          const Hn = Re[rn];
          D.update(Hn, We), D.bind(Hn, We);
        }
      }
      return We;
    }
    function Ln(y, N) {
      y.ambientLightColor.needsUpdate = N, y.lightProbe.needsUpdate = N, y.directionalLights.needsUpdate = N, y.directionalLightShadows.needsUpdate = N, y.pointLights.needsUpdate = N, y.pointLightShadows.needsUpdate = N, y.spotLights.needsUpdate = N, y.spotLightShadows.needsUpdate = N, y.rectAreaLights.needsUpdate = N, y.hemisphereLights.needsUpdate = N;
    }
    function yr(y) {
      return y.isMeshLambertMaterial || y.isMeshToonMaterial || y.isMeshPhongMaterial || y.isMeshStandardMaterial || y.isShadowMaterial || y.isShaderMaterial && y.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return C;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return P;
    }, this.setRenderTargetTextures = function(y, N, V) {
      Pt.get(y.texture).__webglTexture = N, Pt.get(y.depthTexture).__webglTexture = V;
      const G = Pt.get(y);
      G.__hasExternalTextures = !0, G.__autoAllocateDepthBuffer = V === void 0, G.__autoAllocateDepthBuffer || $t.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), G.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(y, N) {
      const V = Pt.get(y);
      V.__webglFramebuffer = N, V.__useDefaultFramebuffer = N === void 0;
    }, this.setRenderTarget = function(y, N = 0, V = 0) {
      P = y, C = N, R = V;
      let G = !0, I = null, it = !1, gt = !1;
      if (y) {
        const Et = Pt.get(y);
        if (Et.__useDefaultFramebuffer !== void 0)
          Dt.bindFramebuffer(U.FRAMEBUFFER, null), G = !1;
        else if (Et.__webglFramebuffer === void 0)
          A.setupRenderTarget(y);
        else if (Et.__hasExternalTextures)
          A.rebindTextures(y, Pt.get(y.texture).__webglTexture, Pt.get(y.depthTexture).__webglTexture);
        else if (y.depthBuffer) {
          const bt = y.depthTexture;
          if (Et.__boundDepthTexture !== bt) {
            if (bt !== null && Pt.has(bt) && (y.width !== bt.image.width || y.height !== bt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(y);
          }
        }
        const Nt = y.texture;
        (Nt.isData3DTexture || Nt.isDataArrayTexture || Nt.isCompressedArrayTexture) && (gt = !0);
        const zt = Pt.get(y).__webglFramebuffer;
        y.isWebGLCubeRenderTarget ? (Array.isArray(zt[N]) ? I = zt[N][V] : I = zt[N], it = !0) : y.samples > 0 && A.useMultisampledRTT(y) === !1 ? I = Pt.get(y).__webglMultisampledFramebuffer : Array.isArray(zt) ? I = zt[V] : I = zt, L.copy(y.viewport), k.copy(y.scissor), z = y.scissorTest;
      } else
        L.copy(Rt).multiplyScalar(q).floor(), k.copy(Vt).multiplyScalar(q).floor(), z = se;
      if (Dt.bindFramebuffer(U.FRAMEBUFFER, I) && G && Dt.drawBuffers(y, I), Dt.viewport(L), Dt.scissor(k), Dt.setScissorTest(z), it) {
        const Et = Pt.get(y.texture);
        U.framebufferTexture2D(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, U.TEXTURE_CUBE_MAP_POSITIVE_X + N, Et.__webglTexture, V);
      } else if (gt) {
        const Et = Pt.get(y.texture), Nt = N || 0;
        U.framebufferTextureLayer(U.FRAMEBUFFER, U.COLOR_ATTACHMENT0, Et.__webglTexture, V || 0, Nt);
      }
      S = -1;
    }, this.readRenderTargetPixels = function(y, N, V, G, I, it, gt) {
      if (!(y && y.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Tt = Pt.get(y).__webglFramebuffer;
      if (y.isWebGLCubeRenderTarget && gt !== void 0 && (Tt = Tt[gt]), Tt) {
        Dt.bindFramebuffer(U.FRAMEBUFFER, Tt);
        try {
          const Et = y.texture, Nt = Et.format, zt = Et.type;
          if (!Kt.textureFormatReadable(Nt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Kt.textureTypeReadable(zt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          N >= 0 && N <= y.width - G && V >= 0 && V <= y.height - I && U.readPixels(N, V, G, I, kt.convert(Nt), kt.convert(zt), it);
        } finally {
          const Et = P !== null ? Pt.get(P).__webglFramebuffer : null;
          Dt.bindFramebuffer(U.FRAMEBUFFER, Et);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(y, N, V, G, I, it, gt) {
      if (!(y && y.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Tt = Pt.get(y).__webglFramebuffer;
      if (y.isWebGLCubeRenderTarget && gt !== void 0 && (Tt = Tt[gt]), Tt) {
        const Et = y.texture, Nt = Et.format, zt = Et.type;
        if (!Kt.textureFormatReadable(Nt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Kt.textureTypeReadable(zt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (N >= 0 && N <= y.width - G && V >= 0 && V <= y.height - I) {
          Dt.bindFramebuffer(U.FRAMEBUFFER, Tt);
          const bt = U.createBuffer();
          U.bindBuffer(U.PIXEL_PACK_BUFFER, bt), U.bufferData(U.PIXEL_PACK_BUFFER, it.byteLength, U.STREAM_READ), U.readPixels(N, V, G, I, kt.convert(Nt), kt.convert(zt), 0);
          const Jt = P !== null ? Pt.get(P).__webglFramebuffer : null;
          Dt.bindFramebuffer(U.FRAMEBUFFER, Jt);
          const re = U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return U.flush(), await Xl(U, re, 4), U.bindBuffer(U.PIXEL_PACK_BUFFER, bt), U.getBufferSubData(U.PIXEL_PACK_BUFFER, 0, it), U.deleteBuffer(bt), U.deleteSync(re), it;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(y, N = null, V = 0) {
      y.isTexture !== !0 && (ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."), N = arguments[0] || null, y = arguments[1]);
      const G = Math.pow(2, -V), I = Math.floor(y.image.width * G), it = Math.floor(y.image.height * G), gt = N !== null ? N.x : 0, Tt = N !== null ? N.y : 0;
      A.setTexture2D(y, 0), U.copyTexSubImage2D(U.TEXTURE_2D, V, 0, 0, gt, Tt, I, it), Dt.unbindTexture();
    }, this.copyTextureToTexture = function(y, N, V = null, G = null, I = 0) {
      y.isTexture !== !0 && (ds("WebGLRenderer: copyTextureToTexture function signature has changed."), G = arguments[0] || null, y = arguments[1], N = arguments[2], I = arguments[3] || 0, V = null);
      let it, gt, Tt, Et, Nt, zt, bt, Jt, re;
      const ce = y.isCompressedTexture ? y.mipmaps[I] : y.image;
      V !== null ? (it = V.max.x - V.min.x, gt = V.max.y - V.min.y, Tt = V.isBox3 ? V.max.z - V.min.z : 1, Et = V.min.x, Nt = V.min.y, zt = V.isBox3 ? V.min.z : 0) : (it = ce.width, gt = ce.height, Tt = ce.depth || 1, Et = 0, Nt = 0, zt = 0), G !== null ? (bt = G.x, Jt = G.y, re = G.z) : (bt = 0, Jt = 0, re = 0);
      const Ae = kt.convert(N.format), qt = kt.convert(N.type);
      let At;
      N.isData3DTexture ? (A.setTexture3D(N, 0), At = U.TEXTURE_3D) : N.isDataArrayTexture || N.isCompressedArrayTexture ? (A.setTexture2DArray(N, 0), At = U.TEXTURE_2D_ARRAY) : (A.setTexture2D(N, 0), At = U.TEXTURE_2D), U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL, N.flipY), U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL, N.premultiplyAlpha), U.pixelStorei(U.UNPACK_ALIGNMENT, N.unpackAlignment);
      const $e = U.getParameter(U.UNPACK_ROW_LENGTH), Qt = U.getParameter(U.UNPACK_IMAGE_HEIGHT), We = U.getParameter(U.UNPACK_SKIP_PIXELS), fn = U.getParameter(U.UNPACK_SKIP_ROWS), Ne = U.getParameter(U.UNPACK_SKIP_IMAGES);
      U.pixelStorei(U.UNPACK_ROW_LENGTH, ce.width), U.pixelStorei(U.UNPACK_IMAGE_HEIGHT, ce.height), U.pixelStorei(U.UNPACK_SKIP_PIXELS, Et), U.pixelStorei(U.UNPACK_SKIP_ROWS, Nt), U.pixelStorei(U.UNPACK_SKIP_IMAGES, zt);
      const Dn = y.isDataArrayTexture || y.isData3DTexture, te = N.isDataArrayTexture || N.isData3DTexture;
      if (y.isRenderTargetTexture || y.isDepthTexture) {
        const Ce = Pt.get(y), Mn = Pt.get(N), Re = Pt.get(Ce.__renderTarget), rn = Pt.get(Mn.__renderTarget);
        Dt.bindFramebuffer(U.READ_FRAMEBUFFER, Re.__webglFramebuffer), Dt.bindFramebuffer(U.DRAW_FRAMEBUFFER, rn.__webglFramebuffer);
        for (let De = 0; De < Tt; De++)
          Dn && U.framebufferTextureLayer(U.READ_FRAMEBUFFER, U.COLOR_ATTACHMENT0, Pt.get(y).__webglTexture, I, zt + De), y.isDepthTexture ? (te && U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER, U.COLOR_ATTACHMENT0, Pt.get(N).__webglTexture, I, re + De), U.blitFramebuffer(Et, Nt, it, gt, bt, Jt, it, gt, U.DEPTH_BUFFER_BIT, U.NEAREST)) : te ? U.copyTexSubImage3D(At, I, bt, Jt, re + De, Et, Nt, it, gt) : U.copyTexSubImage2D(At, I, bt, Jt, re + De, Et, Nt, it, gt);
        Dt.bindFramebuffer(U.READ_FRAMEBUFFER, null), Dt.bindFramebuffer(U.DRAW_FRAMEBUFFER, null);
      } else
        te ? y.isDataTexture || y.isData3DTexture ? U.texSubImage3D(At, I, bt, Jt, re, it, gt, Tt, Ae, qt, ce.data) : N.isCompressedArrayTexture ? U.compressedTexSubImage3D(At, I, bt, Jt, re, it, gt, Tt, Ae, ce.data) : U.texSubImage3D(At, I, bt, Jt, re, it, gt, Tt, Ae, qt, ce) : y.isDataTexture ? U.texSubImage2D(U.TEXTURE_2D, I, bt, Jt, it, gt, Ae, qt, ce.data) : y.isCompressedTexture ? U.compressedTexSubImage2D(U.TEXTURE_2D, I, bt, Jt, ce.width, ce.height, Ae, ce.data) : U.texSubImage2D(U.TEXTURE_2D, I, bt, Jt, it, gt, Ae, qt, ce);
      U.pixelStorei(U.UNPACK_ROW_LENGTH, $e), U.pixelStorei(U.UNPACK_IMAGE_HEIGHT, Qt), U.pixelStorei(U.UNPACK_SKIP_PIXELS, We), U.pixelStorei(U.UNPACK_SKIP_ROWS, fn), U.pixelStorei(U.UNPACK_SKIP_IMAGES, Ne), I === 0 && N.generateMipmaps && U.generateMipmap(At), Dt.unbindTexture();
    }, this.copyTextureToTexture3D = function(y, N, V = null, G = null, I = 0) {
      return y.isTexture !== !0 && (ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."), V = arguments[0] || null, G = arguments[1] || null, y = arguments[2], N = arguments[3], I = arguments[4] || 0), ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(y, N, V, G, I);
    }, this.initRenderTarget = function(y) {
      Pt.get(y).__webglFramebuffer === void 0 && A.setupRenderTarget(y);
    }, this.initTexture = function(y) {
      y.isCubeTexture ? A.setTextureCube(y, 0) : y.isData3DTexture ? A.setTexture3D(y, 0) : y.isDataArrayTexture || y.isCompressedArrayTexture ? A.setTexture2DArray(y, 0) : A.setTexture2D(y, 0), Dt.unbindTexture();
    }, this.resetState = function() {
      C = 0, R = 0, P = null, Dt.reset(), oe.reset();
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
    e.drawingBufferColorspace = ee._getDrawingBufferColorSpace(t), e.unpackColorSpace = ee._getUnpackColorSpace();
  }
}
class wa {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new St(t), this.density = e;
  }
  clone() {
    return new wa(this.color, this.density);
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
class ip extends Te {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new vn(), this.environmentIntensity = 1, this.environmentRotation = new vn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class sp {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = kn();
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
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = kn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = kn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const Ve = /* @__PURE__ */ new w();
class gr {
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
      Ve.fromBufferAttribute(this, e), Ve.applyMatrix4(t), this.setXYZ(e, Ve.x, Ve.y, Ve.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ve.fromBufferAttribute(this, e), Ve.applyNormalMatrix(t), this.setXYZ(e, Ve.x, Ve.y, Ve.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ve.fromBufferAttribute(this, e), Ve.transformDirection(t), this.setXYZ(e, Ve.x, Ve.y, Ve.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = _n(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = de(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = de(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = de(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = de(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = de(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = _n(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = de(e, this.array), n = de(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, i) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = de(e, this.array), n = de(n, this.array), i = de(i, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this;
  }
  setXYZW(t, e, n, i, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = de(e, this.array), n = de(n, this.array), i = de(i, this.array), r = de(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = i, this.data.array[t + 3] = r, this;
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
      return new ke(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new gr(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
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
class ni extends Gn {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new St(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let Ri;
const ss = /* @__PURE__ */ new w(), Pi = /* @__PURE__ */ new w(), Li = /* @__PURE__ */ new w(), Di = /* @__PURE__ */ new lt(), rs = /* @__PURE__ */ new lt(), xl = /* @__PURE__ */ new ae(), ir = /* @__PURE__ */ new w(), as = /* @__PURE__ */ new w(), sr = /* @__PURE__ */ new w(), zo = /* @__PURE__ */ new lt(), aa = /* @__PURE__ */ new lt(), ko = /* @__PURE__ */ new lt();
class Fi extends Te {
  constructor(t = new ni()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", Ri === void 0) {
      Ri = new Se();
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
      ]), n = new sp(e, 5);
      Ri.setIndex([0, 1, 2, 0, 2, 3]), Ri.setAttribute("position", new gr(n, 3, 0, !1)), Ri.setAttribute("uv", new gr(n, 2, 3, !1));
    }
    this.geometry = Ri, this.material = t, this.center = new lt(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Pi.setFromMatrixScale(this.matrixWorld), xl.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), Li.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Pi.multiplyScalar(-Li.z);
    const n = this.material.rotation;
    let i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    const a = this.center;
    rr(ir.set(-0.5, -0.5, 0), Li, a, Pi, i, r), rr(as.set(0.5, -0.5, 0), Li, a, Pi, i, r), rr(sr.set(0.5, 0.5, 0), Li, a, Pi, i, r), zo.set(0, 0), aa.set(1, 0), ko.set(1, 1);
    let o = t.ray.intersectTriangle(ir, as, sr, !1, ss);
    if (o === null && (rr(as.set(-0.5, 0.5, 0), Li, a, Pi, i, r), aa.set(0, 1), o = t.ray.intersectTriangle(ir, sr, as, !1, ss), o === null))
      return;
    const l = t.ray.origin.distanceTo(ss);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: ss.clone(),
      uv: sn.getInterpolation(ss, ir, as, sr, zo, aa, ko, new lt()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function rr(s, t, e, n, i, r) {
  Di.subVectors(s, e).addScalar(0.5).multiply(n), i !== void 0 ? (rs.x = r * Di.x - i * Di.y, rs.y = i * Di.x + r * Di.y) : rs.copy(Di), s.copy(t), s.x += rs.x, s.y += rs.y, s.applyMatrix4(xl);
}
class rp extends Ie {
  constructor(t = null, e = 1, n = 1, i, r, a, o, l, c = 1003, h = 1003, u, p) {
    super(null, a, o, l, c, h, i, r, u, p), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class va extends ke {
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
const Ii = /* @__PURE__ */ new ae(), Go = /* @__PURE__ */ new ae(), ar = [], Vo = /* @__PURE__ */ new ri(), ap = /* @__PURE__ */ new ae(), os = /* @__PURE__ */ new ot(), ls = /* @__PURE__ */ new ai();
class oa extends ot {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new va(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++)
      this.setMatrixAt(i, ap);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new ri()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ii), Vo.copy(t.boundingBox).applyMatrix4(Ii), this.boundingBox.union(Vo);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new ai()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ii), ls.copy(t.boundingSphere).applyMatrix4(Ii), this.boundingSphere.union(ls);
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
    if (os.geometry = this.geometry, os.material = this.material, os.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ls.copy(this.boundingSphere), ls.applyMatrix4(n), t.ray.intersectsSphere(ls) !== !1))
      for (let r = 0; r < i; r++) {
        this.getMatrixAt(r, Ii), Go.multiplyMatrices(n, Ii), os.matrixWorld = Go, os.raycast(t, ar);
        for (let a = 0, o = ar.length; a < o; a++) {
          const l = ar[a];
          l.instanceId = r, l.object = this, e.push(l);
        }
        ar.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new va(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new rp(new Float32Array(i * this.count), i, this.count, 1028, 1015));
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
class Ml extends Gn {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new St(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const _r = /* @__PURE__ */ new w(), vr = /* @__PURE__ */ new w(), Ho = /* @__PURE__ */ new ae(), cs = /* @__PURE__ */ new Sa(), or = /* @__PURE__ */ new ai(), la = /* @__PURE__ */ new w(), Wo = /* @__PURE__ */ new w();
class op extends Te {
  constructor(t = new Se(), e = new Ml()) {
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
        _r.fromBufferAttribute(e, i - 1), vr.fromBufferAttribute(e, i), n[i] = n[i - 1], n[i] += _r.distanceTo(vr);
      t.setAttribute("lineDistance", new ne(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), or.copy(n.boundingSphere), or.applyMatrix4(i), or.radius += r, t.ray.intersectsSphere(or) === !1) return;
    Ho.copy(i).invert(), cs.copy(t.ray).applyMatrix4(Ho);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, h = n.index, p = n.attributes.position;
    if (h !== null) {
      const f = Math.max(0, a.start), m = Math.min(h.count, a.start + a.count);
      for (let _ = f, g = m - 1; _ < g; _ += c) {
        const d = h.getX(_), b = h.getX(_ + 1), E = lr(this, t, cs, l, d, b);
        E && e.push(E);
      }
      if (this.isLineLoop) {
        const _ = h.getX(m - 1), g = h.getX(f), d = lr(this, t, cs, l, _, g);
        d && e.push(d);
      }
    } else {
      const f = Math.max(0, a.start), m = Math.min(p.count, a.start + a.count);
      for (let _ = f, g = m - 1; _ < g; _ += c) {
        const d = lr(this, t, cs, l, _, _ + 1);
        d && e.push(d);
      }
      if (this.isLineLoop) {
        const _ = lr(this, t, cs, l, m - 1, f);
        _ && e.push(_);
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
function lr(s, t, e, n, i, r) {
  const a = s.geometry.attributes.position;
  if (_r.fromBufferAttribute(a, i), vr.fromBufferAttribute(a, r), e.distanceSqToSegment(_r, vr, la, Wo) > n) return;
  la.applyMatrix4(s.matrixWorld);
  const l = t.ray.origin.distanceTo(la);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: Wo.clone().applyMatrix4(s.matrixWorld),
      index: i,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: s
    };
}
const Xo = /* @__PURE__ */ new w(), qo = /* @__PURE__ */ new w();
class lp extends op {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let i = 0, r = e.count; i < r; i += 2)
        Xo.fromBufferAttribute(e, i), qo.fromBufferAttribute(e, i + 1), n[i] = i === 0 ? 0 : n[i - 1], n[i + 1] = n[i] + Xo.distanceTo(qo);
      t.setAttribute("lineDistance", new ne(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class pr extends Gn {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new St(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const Yo = /* @__PURE__ */ new ae(), xa = /* @__PURE__ */ new Sa(), cr = /* @__PURE__ */ new ai(), hr = /* @__PURE__ */ new w();
class ca extends Te {
  constructor(t = new Se(), e = new pr()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, i = this.matrixWorld, r = t.params.Points.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), cr.copy(n.boundingSphere), cr.applyMatrix4(i), cr.radius += r, t.ray.intersectsSphere(cr) === !1) return;
    Yo.copy(i).invert(), xa.copy(t.ray).applyMatrix4(Yo);
    const o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = n.index, u = n.attributes.position;
    if (c !== null) {
      const p = Math.max(0, a.start), f = Math.min(c.count, a.start + a.count);
      for (let m = p, _ = f; m < _; m++) {
        const g = c.getX(m);
        hr.fromBufferAttribute(u, g), $o(hr, g, l, i, t, e, this);
      }
    } else {
      const p = Math.max(0, a.start), f = Math.min(u.count, a.start + a.count);
      for (let m = p, _ = f; m < _; m++)
        hr.fromBufferAttribute(u, m), $o(hr, m, l, i, t, e, this);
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
function $o(s, t, e, n, i, r, a) {
  const o = xa.distanceSqToPoint(s);
  if (o < e) {
    const l = new w();
    xa.closestPointToPoint(s, l), l.applyMatrix4(n);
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
class yl extends Ie {
  constructor(t, e, n, i, r, a, o, l, c) {
    super(t, e, n, i, r, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class xn {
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
    const h = n[i], p = n[i + 1] - h, f = (a - h) / p;
    return (i + f) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let i = t - 1e-4, r = t + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    const a = this.getPoint(i), o = this.getPoint(r), l = e || (a.isVector2 ? new lt() : new w());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new w(), i = [], r = [], a = [], o = new w(), l = new ae();
    for (let f = 0; f <= t; f++) {
      const m = f / t;
      i[f] = this.getTangentAt(m, new w());
    }
    r[0] = new w(), a[0] = new w();
    let c = Number.MAX_VALUE;
    const h = Math.abs(i[0].x), u = Math.abs(i[0].y), p = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), p <= c && n.set(0, 0, 1), o.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0], o), a[0].crossVectors(i[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(i[f - 1], i[f]), o.length() > Number.EPSILON) {
        o.normalize();
        const m = Math.acos(Fe(i[f - 1].dot(i[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(o, m));
      }
      a[f].crossVectors(i[f], r[f]);
    }
    if (e === !0) {
      let f = Math.acos(Fe(r[0].dot(r[t]), -1, 1));
      f /= t, i[0].dot(o.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let m = 1; m <= t; m++)
        r[m].applyMatrix4(l.makeRotationAxis(i[m], f * m)), a[m].crossVectors(i[m], r[m]);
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
class Aa extends xn {
  constructor(t = 0, e = 0, n = 1, i = 1, r = 0, a = Math.PI * 2, o = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = i, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(t, e = new lt()) {
    const n = e, i = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (a ? r = 0 : r = i), this.aClockwise === !0 && !a && (r === i ? r = -i : r = r - i);
    const o = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), p = l - this.aX, f = c - this.aY;
      l = p * h - f * u + this.aX, c = p * u + f * h + this.aY;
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
class cp extends Aa {
  constructor(t, e, n, i, r, a) {
    super(t, e, n, n, i, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Ca() {
  let s = 0, t = 0, e = 0, n = 0;
  function i(r, a, o, l) {
    s = r, t = o, e = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return {
    initCatmullRom: function(r, a, o, l, c) {
      i(a, o, c * (o - r), c * (l - a));
    },
    initNonuniformCatmullRom: function(r, a, o, l, c, h, u) {
      let p = (a - r) / c - (o - r) / (c + h) + (o - a) / h, f = (o - a) / h - (l - a) / (h + u) + (l - o) / u;
      p *= h, f *= h, i(a, o, p, f);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return s + t * r + e * a + n * o;
    }
  };
}
const ur = /* @__PURE__ */ new w(), ha = /* @__PURE__ */ new Ca(), ua = /* @__PURE__ */ new Ca(), da = /* @__PURE__ */ new Ca();
class ps extends xn {
  constructor(t = [], e = !1, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = i;
  }
  getPoint(t, e = new w()) {
    const n = e, i = this.points, r = i.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, h;
    this.closed || o > 0 ? c = i[(o - 1) % r] : (ur.subVectors(i[0], i[1]).add(i[0]), c = ur);
    const u = i[o % r], p = i[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = i[(o + 2) % r] : (ur.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = ur), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let m = Math.pow(c.distanceToSquared(u), f), _ = Math.pow(u.distanceToSquared(p), f), g = Math.pow(p.distanceToSquared(h), f);
      _ < 1e-4 && (_ = 1), m < 1e-4 && (m = _), g < 1e-4 && (g = _), ha.initNonuniformCatmullRom(c.x, u.x, p.x, h.x, m, _, g), ua.initNonuniformCatmullRom(c.y, u.y, p.y, h.y, m, _, g), da.initNonuniformCatmullRom(c.z, u.z, p.z, h.z, m, _, g);
    } else this.curveType === "catmullrom" && (ha.initCatmullRom(c.x, u.x, p.x, h.x, this.tension), ua.initCatmullRom(c.y, u.y, p.y, h.y, this.tension), da.initCatmullRom(c.z, u.z, p.z, h.z, this.tension));
    return n.set(
      ha.calc(l),
      ua.calc(l),
      da.calc(l)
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
      this.points.push(new w().fromArray(i));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function Ko(s, t, e, n, i) {
  const r = (n - t) * 0.5, a = (i - e) * 0.5, o = s * s, l = s * o;
  return (2 * e - 2 * n + r + a) * l + (-3 * e + 3 * n - 2 * r - a) * o + r * s + e;
}
function hp(s, t) {
  const e = 1 - s;
  return e * e * t;
}
function up(s, t) {
  return 2 * (1 - s) * s * t;
}
function dp(s, t) {
  return s * s * t;
}
function ms(s, t, e, n) {
  return hp(s, t) + up(s, e) + dp(s, n);
}
function fp(s, t) {
  const e = 1 - s;
  return e * e * e * t;
}
function pp(s, t) {
  const e = 1 - s;
  return 3 * e * e * s * t;
}
function mp(s, t) {
  return 3 * (1 - s) * s * s * t;
}
function gp(s, t) {
  return s * s * s * t;
}
function gs(s, t, e, n, i) {
  return fp(s, t) + pp(s, e) + mp(s, n) + gp(s, i);
}
class Sl extends xn {
  constructor(t = new lt(), e = new lt(), n = new lt(), i = new lt()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new lt()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      gs(t, i.x, r.x, a.x, o.x),
      gs(t, i.y, r.y, a.y, o.y)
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
class _p extends xn {
  constructor(t = new w(), e = new w(), n = new w(), i = new w()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = i;
  }
  getPoint(t, e = new w()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      gs(t, i.x, r.x, a.x, o.x),
      gs(t, i.y, r.y, a.y, o.y),
      gs(t, i.z, r.z, a.z, o.z)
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
class Tl extends xn {
  constructor(t = new lt(), e = new lt()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new lt()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new lt()) {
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
class vp extends xn {
  constructor(t = new w(), e = new w()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new w()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new w()) {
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
class El extends xn {
  constructor(t = new lt(), e = new lt(), n = new lt()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new lt()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      ms(t, i.x, r.x, a.x),
      ms(t, i.y, r.y, a.y)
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
class bl extends xn {
  constructor(t = new w(), e = new w(), n = new w()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new w()) {
    const n = e, i = this.v0, r = this.v1, a = this.v2;
    return n.set(
      ms(t, i.x, r.x, a.x),
      ms(t, i.y, r.y, a.y),
      ms(t, i.z, r.z, a.z)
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
class wl extends xn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new lt()) {
    const n = e, i = this.points, r = (i.length - 1) * t, a = Math.floor(r), o = r - a, l = i[a === 0 ? a : a - 1], c = i[a], h = i[a > i.length - 2 ? i.length - 1 : a + 1], u = i[a > i.length - 3 ? i.length - 1 : a + 2];
    return n.set(
      Ko(o, l.x, c.x, h.x, u.x),
      Ko(o, l.y, c.y, h.y, u.y)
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
      this.points.push(new lt().fromArray(i));
    }
    return this;
  }
}
var Ma = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: cp,
  CatmullRomCurve3: ps,
  CubicBezierCurve: Sl,
  CubicBezierCurve3: _p,
  EllipseCurve: Aa,
  LineCurve: Tl,
  LineCurve3: vp,
  QuadraticBezierCurve: El,
  QuadraticBezierCurve3: bl,
  SplineCurve: wl
});
class xp extends xn {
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
      this.curves.push(new Ma[n](e, t));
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
      this.curves.push(new Ma[i.type]().fromJSON(i));
    }
    return this;
  }
}
class Mp extends xp {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new lt(), t && this.setFromPoints(t);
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
    const n = new Tl(this.currentPoint.clone(), new lt(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, i) {
    const r = new El(
      this.currentPoint.clone(),
      new lt(t, e),
      new lt(n, i)
    );
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(t, e, n, i, r, a) {
    const o = new Sl(
      this.currentPoint.clone(),
      new lt(t, e),
      new lt(n, i),
      new lt(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new wl(e);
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
    const c = new Aa(t, e, n, i, r, a, o, l);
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
class Ra extends Se {
  constructor(t = [new lt(0, -0.5), new lt(0.5, 0), new lt(0, 0.5)], e = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: i
    }, e = Math.floor(e), i = Fe(i, 0, Math.PI * 2);
    const r = [], a = [], o = [], l = [], c = [], h = 1 / e, u = new w(), p = new lt(), f = new w(), m = new w(), _ = new w();
    let g = 0, d = 0;
    for (let b = 0; b <= t.length - 1; b++)
      switch (b) {
        case 0:
          g = t[b + 1].x - t[b].x, d = t[b + 1].y - t[b].y, f.x = d * 1, f.y = -g, f.z = d * 0, _.copy(f), f.normalize(), l.push(f.x, f.y, f.z);
          break;
        case t.length - 1:
          l.push(_.x, _.y, _.z);
          break;
        default:
          g = t[b + 1].x - t[b].x, d = t[b + 1].y - t[b].y, f.x = d * 1, f.y = -g, f.z = d * 0, m.copy(f), f.x += _.x, f.y += _.y, f.z += _.z, f.normalize(), l.push(f.x, f.y, f.z), _.copy(m);
      }
    for (let b = 0; b <= e; b++) {
      const E = n + b * h * i, x = Math.sin(E), F = Math.cos(E);
      for (let C = 0; C <= t.length - 1; C++) {
        u.x = t[C].x * x, u.y = t[C].y, u.z = t[C].x * F, a.push(u.x, u.y, u.z), p.x = b / e, p.y = C / (t.length - 1), o.push(p.x, p.y);
        const R = l[3 * C + 0] * x, P = l[3 * C + 1], S = l[3 * C + 0] * F;
        c.push(R, P, S);
      }
    }
    for (let b = 0; b < e; b++)
      for (let E = 0; E < t.length - 1; E++) {
        const x = E + b * t.length, F = x, C = x + t.length, R = x + t.length + 1, P = x + 1;
        r.push(F, C, P), r.push(R, P, C);
      }
    this.setIndex(r), this.setAttribute("position", new ne(a, 3)), this.setAttribute("uv", new ne(o, 2)), this.setAttribute("normal", new ne(c, 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ra(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class _s extends Ra {
  constructor(t = 1, e = 1, n = 4, i = 8) {
    const r = new Mp();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), i), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: i
    };
  }
  static fromJSON(t) {
    return new _s(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class vs extends Se {
  constructor(t = 1, e = 32, n = 0, i = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: i
    }, e = Math.max(3, e);
    const r = [], a = [], o = [], l = [], c = new w(), h = new lt();
    a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
    for (let u = 0, p = 3; u <= e; u++, p += 3) {
      const f = n + u / e * i;
      c.x = t * Math.cos(f), c.y = t * Math.sin(f), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[p] / t + 1) / 2, h.y = (a[p + 1] / t + 1) / 2, l.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new ne(a, 3)), this.setAttribute("normal", new ne(o, 3)), this.setAttribute("uv", new ne(l, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new vs(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class cn extends Se {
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
    const h = [], u = [], p = [], f = [];
    let m = 0;
    const _ = [], g = n / 2;
    let d = 0;
    b(), a === !1 && (t > 0 && E(!0), e > 0 && E(!1)), this.setIndex(h), this.setAttribute("position", new ne(u, 3)), this.setAttribute("normal", new ne(p, 3)), this.setAttribute("uv", new ne(f, 2));
    function b() {
      const x = new w(), F = new w();
      let C = 0;
      const R = (e - t) / n;
      for (let P = 0; P <= r; P++) {
        const S = [], M = P / r, L = M * (e - t) + t;
        for (let k = 0; k <= i; k++) {
          const z = k / i, H = z * l + o, et = Math.sin(H), $ = Math.cos(H);
          F.x = L * et, F.y = -M * n + g, F.z = L * $, u.push(F.x, F.y, F.z), x.set(et, R, $).normalize(), p.push(x.x, x.y, x.z), f.push(z, 1 - M), S.push(m++);
        }
        _.push(S);
      }
      for (let P = 0; P < i; P++)
        for (let S = 0; S < r; S++) {
          const M = _[S][P], L = _[S + 1][P], k = _[S + 1][P + 1], z = _[S][P + 1];
          (t > 0 || S !== 0) && (h.push(M, L, z), C += 3), (e > 0 || S !== r - 1) && (h.push(L, k, z), C += 3);
        }
      c.addGroup(d, C, 0), d += C;
    }
    function E(x) {
      const F = m, C = new lt(), R = new w();
      let P = 0;
      const S = x === !0 ? t : e, M = x === !0 ? 1 : -1;
      for (let k = 1; k <= i; k++)
        u.push(0, g * M, 0), p.push(0, M, 0), f.push(0.5, 0.5), m++;
      const L = m;
      for (let k = 0; k <= i; k++) {
        const H = k / i * l + o, et = Math.cos(H), $ = Math.sin(H);
        R.x = S * $, R.y = g * M, R.z = S * et, u.push(R.x, R.y, R.z), p.push(0, M, 0), C.x = et * 0.5 + 0.5, C.y = $ * 0.5 * M + 0.5, f.push(C.x, C.y), m++;
      }
      for (let k = 0; k < i; k++) {
        const z = F + k, H = L + k;
        x === !0 ? h.push(H, H + 1, z) : h.push(H + 1, H, z), P += 3;
      }
      c.addGroup(d, P, x === !0 ? 1 : 2), d += P;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new cn(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class zi extends cn {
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
    return new zi(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Ss extends Se {
  constructor(t = [], e = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: i
    };
    const r = [], a = [];
    o(i), c(n), h(), this.setAttribute("position", new ne(r, 3)), this.setAttribute("normal", new ne(r.slice(), 3)), this.setAttribute("uv", new ne(a, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(b) {
      const E = new w(), x = new w(), F = new w();
      for (let C = 0; C < e.length; C += 3)
        f(e[C + 0], E), f(e[C + 1], x), f(e[C + 2], F), l(E, x, F, b);
    }
    function l(b, E, x, F) {
      const C = F + 1, R = [];
      for (let P = 0; P <= C; P++) {
        R[P] = [];
        const S = b.clone().lerp(x, P / C), M = E.clone().lerp(x, P / C), L = C - P;
        for (let k = 0; k <= L; k++)
          k === 0 && P === C ? R[P][k] = S : R[P][k] = S.clone().lerp(M, k / L);
      }
      for (let P = 0; P < C; P++)
        for (let S = 0; S < 2 * (C - P) - 1; S++) {
          const M = Math.floor(S / 2);
          S % 2 === 0 ? (p(R[P][M + 1]), p(R[P + 1][M]), p(R[P][M])) : (p(R[P][M + 1]), p(R[P + 1][M + 1]), p(R[P + 1][M]));
        }
    }
    function c(b) {
      const E = new w();
      for (let x = 0; x < r.length; x += 3)
        E.x = r[x + 0], E.y = r[x + 1], E.z = r[x + 2], E.normalize().multiplyScalar(b), r[x + 0] = E.x, r[x + 1] = E.y, r[x + 2] = E.z;
    }
    function h() {
      const b = new w();
      for (let E = 0; E < r.length; E += 3) {
        b.x = r[E + 0], b.y = r[E + 1], b.z = r[E + 2];
        const x = g(b) / 2 / Math.PI + 0.5, F = d(b) / Math.PI + 0.5;
        a.push(x, 1 - F);
      }
      m(), u();
    }
    function u() {
      for (let b = 0; b < a.length; b += 6) {
        const E = a[b + 0], x = a[b + 2], F = a[b + 4], C = Math.max(E, x, F), R = Math.min(E, x, F);
        C > 0.9 && R < 0.1 && (E < 0.2 && (a[b + 0] += 1), x < 0.2 && (a[b + 2] += 1), F < 0.2 && (a[b + 4] += 1));
      }
    }
    function p(b) {
      r.push(b.x, b.y, b.z);
    }
    function f(b, E) {
      const x = b * 3;
      E.x = t[x + 0], E.y = t[x + 1], E.z = t[x + 2];
    }
    function m() {
      const b = new w(), E = new w(), x = new w(), F = new w(), C = new lt(), R = new lt(), P = new lt();
      for (let S = 0, M = 0; S < r.length; S += 9, M += 6) {
        b.set(r[S + 0], r[S + 1], r[S + 2]), E.set(r[S + 3], r[S + 4], r[S + 5]), x.set(r[S + 6], r[S + 7], r[S + 8]), C.set(a[M + 0], a[M + 1]), R.set(a[M + 2], a[M + 3]), P.set(a[M + 4], a[M + 5]), F.copy(b).add(E).add(x).divideScalar(3);
        const L = g(F);
        _(C, M + 0, b, L), _(R, M + 2, E, L), _(P, M + 4, x, L);
      }
    }
    function _(b, E, x, F) {
      F < 0 && b.x === 1 && (a[E] = b.x - 1), x.x === 0 && x.z === 0 && (a[E] = F / 2 / Math.PI + 0.5);
    }
    function g(b) {
      return Math.atan2(b.z, -b.x);
    }
    function d(b) {
      return Math.atan2(-b.y, Math.sqrt(b.x * b.x + b.z * b.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ss(t.vertices, t.indices, t.radius, t.details);
  }
}
class Pa extends Ss {
  constructor(t = 1, e = 0) {
    const n = (1 + Math.sqrt(5)) / 2, i = 1 / n, r = [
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
      -i,
      -n,
      0,
      -i,
      n,
      0,
      i,
      -n,
      0,
      i,
      n,
      // (±1/φ, ±φ, 0)
      -i,
      -n,
      0,
      -i,
      n,
      0,
      i,
      -n,
      0,
      i,
      n,
      0,
      // (±φ, 0, ±1/φ)
      -n,
      0,
      -i,
      n,
      0,
      -i,
      -n,
      0,
      i,
      n,
      0,
      i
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
    return new Pa(t.radius, t.detail);
  }
}
class La extends Ss {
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
    return new La(t.radius, t.detail);
  }
}
class mn extends Ss {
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
    return new mn(t.radius, t.detail);
  }
}
class Cn extends Se {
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
    const h = [], u = new w(), p = new w(), f = [], m = [], _ = [], g = [];
    for (let d = 0; d <= n; d++) {
      const b = [], E = d / n;
      let x = 0;
      d === 0 && a === 0 ? x = 0.5 / e : d === n && l === Math.PI && (x = -0.5 / e);
      for (let F = 0; F <= e; F++) {
        const C = F / e;
        u.x = -t * Math.cos(i + C * r) * Math.sin(a + E * o), u.y = t * Math.cos(a + E * o), u.z = t * Math.sin(i + C * r) * Math.sin(a + E * o), m.push(u.x, u.y, u.z), p.copy(u).normalize(), _.push(p.x, p.y, p.z), g.push(C + x, 1 - E), b.push(c++);
      }
      h.push(b);
    }
    for (let d = 0; d < n; d++)
      for (let b = 0; b < e; b++) {
        const E = h[d][b + 1], x = h[d][b], F = h[d + 1][b], C = h[d + 1][b + 1];
        (d !== 0 || a > 0) && f.push(E, x, C), (d !== n - 1 || l < Math.PI) && f.push(x, F, C);
      }
    this.setIndex(f), this.setAttribute("position", new ne(m, 3)), this.setAttribute("normal", new ne(_, 3)), this.setAttribute("uv", new ne(g, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Cn(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class si extends Se {
  constructor(t = 1, e = 0.4, n = 12, i = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: i,
      arc: r
    }, n = Math.floor(n), i = Math.floor(i);
    const a = [], o = [], l = [], c = [], h = new w(), u = new w(), p = new w();
    for (let f = 0; f <= n; f++)
      for (let m = 0; m <= i; m++) {
        const _ = m / i * r, g = f / n * Math.PI * 2;
        u.x = (t + e * Math.cos(g)) * Math.cos(_), u.y = (t + e * Math.cos(g)) * Math.sin(_), u.z = e * Math.sin(g), o.push(u.x, u.y, u.z), h.x = t * Math.cos(_), h.y = t * Math.sin(_), p.subVectors(u, h).normalize(), l.push(p.x, p.y, p.z), c.push(m / i), c.push(f / n);
      }
    for (let f = 1; f <= n; f++)
      for (let m = 1; m <= i; m++) {
        const _ = (i + 1) * f + m - 1, g = (i + 1) * (f - 1) + m - 1, d = (i + 1) * (f - 1) + m, b = (i + 1) * f + m;
        a.push(_, g, b), a.push(g, d, b);
      }
    this.setIndex(a), this.setAttribute("position", new ne(o, 3)), this.setAttribute("normal", new ne(l, 3)), this.setAttribute("uv", new ne(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new si(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class Bi extends Se {
  constructor(t = new bl(new w(-1, -1, 0), new w(-1, 1, 0), new w(1, 1, 0)), e = 64, n = 1, i = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: i,
      closed: r
    };
    const a = t.computeFrenetFrames(e, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    const o = new w(), l = new w(), c = new lt();
    let h = new w();
    const u = [], p = [], f = [], m = [];
    _(), this.setIndex(m), this.setAttribute("position", new ne(u, 3)), this.setAttribute("normal", new ne(p, 3)), this.setAttribute("uv", new ne(f, 2));
    function _() {
      for (let E = 0; E < e; E++)
        g(E);
      g(r === !1 ? e : 0), b(), d();
    }
    function g(E) {
      h = t.getPointAt(E / e, h);
      const x = a.normals[E], F = a.binormals[E];
      for (let C = 0; C <= i; C++) {
        const R = C / i * Math.PI * 2, P = Math.sin(R), S = -Math.cos(R);
        l.x = S * x.x + P * F.x, l.y = S * x.y + P * F.y, l.z = S * x.z + P * F.z, l.normalize(), p.push(l.x, l.y, l.z), o.x = h.x + n * l.x, o.y = h.y + n * l.y, o.z = h.z + n * l.z, u.push(o.x, o.y, o.z);
      }
    }
    function d() {
      for (let E = 1; E <= e; E++)
        for (let x = 1; x <= i; x++) {
          const F = (i + 1) * (E - 1) + (x - 1), C = (i + 1) * E + (x - 1), R = (i + 1) * E + x, P = (i + 1) * (E - 1) + x;
          m.push(F, C, P), m.push(C, R, P);
        }
    }
    function b() {
      for (let E = 0; E <= e; E++)
        for (let x = 0; x <= i; x++)
          c.x = E / e, c.y = x / i, f.push(c.x, c.y);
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
    return new Bi(
      new Ma[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class ge extends Gn {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new St(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new St(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new lt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new vn(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
const Zo = {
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
class yp {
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
      for (let u = 0, p = c.length; u < p; u += 2) {
        const f = c[u], m = c[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h))
          return m;
      }
      return null;
    };
  }
}
const Sp = /* @__PURE__ */ new yp();
class Da {
  constructor(t) {
    this.manager = t !== void 0 ? t : Sp, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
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
Da.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class Tp extends Da {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, a = Zo.get(t);
    if (a !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(a), r.manager.itemEnd(t);
      }, 0), a;
    const o = Ms("img");
    function l() {
      h(), Zo.add(t, this), e && e(this), r.manager.itemEnd(t);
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
class Ep extends Da {
  constructor(t) {
    super(t);
  }
  load(t, e, n, i) {
    const r = new Ie(), a = new Tp(this.manager);
    return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(t, function(o) {
      r.image = o, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, i), r;
  }
}
class Fa extends Te {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new St(t), this.intensity = e;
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
class bp extends Fa {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Te.DEFAULT_UP), this.updateMatrix(), this.groundColor = new St(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const fa = /* @__PURE__ */ new ae(), Jo = /* @__PURE__ */ new w(), jo = /* @__PURE__ */ new w();
class Al {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new lt(512, 512), this.map = null, this.mapPass = null, this.matrix = new ae(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Ta(), this._frameExtents = new lt(1, 1), this._viewportCount = 1, this._viewports = [
      new fe(0, 0, 1, 1)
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
    Jo.setFromMatrixPosition(t.matrixWorld), e.position.copy(Jo), jo.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(jo), e.updateMatrixWorld(), fa.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(fa), n.set(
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
    ), n.multiply(fa);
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
const Qo = /* @__PURE__ */ new ae(), hs = /* @__PURE__ */ new w(), pa = /* @__PURE__ */ new w();
class wp extends Al {
  constructor() {
    super(new je(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new lt(4, 2), this._viewportCount = 6, this._viewports = [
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
      new fe(2, 1, 1, 1),
      // negative X
      new fe(0, 1, 1, 1),
      // positive Z
      new fe(3, 1, 1, 1),
      // negative Z
      new fe(1, 1, 1, 1),
      // positive Y
      new fe(3, 0, 1, 1),
      // negative Y
      new fe(1, 0, 1, 1)
    ], this._cubeDirections = [
      new w(1, 0, 0),
      new w(-1, 0, 0),
      new w(0, 0, 1),
      new w(0, 0, -1),
      new w(0, 1, 0),
      new w(0, -1, 0)
    ], this._cubeUps = [
      new w(0, 1, 0),
      new w(0, 1, 0),
      new w(0, 1, 0),
      new w(0, 1, 0),
      new w(0, 0, 1),
      new w(0, 0, -1)
    ];
  }
  updateMatrices(t, e = 0) {
    const n = this.camera, i = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), hs.setFromMatrixPosition(t.matrixWorld), n.position.copy(hs), pa.copy(n.position), pa.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(pa), n.updateMatrixWorld(), i.makeTranslation(-hs.x, -hs.y, -hs.z), Qo.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Qo);
  }
}
class dr extends Fa {
  constructor(t, e, n = 0, i = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new wp();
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
class Ap extends Al {
  constructor() {
    super(new Ea(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class tl extends Fa {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Te.DEFAULT_UP), this.updateMatrix(), this.target = new Te(), this.shadow = new Ap();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Cp {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = el(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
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
      const e = el();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function el() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const Cl = {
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
class Ts {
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
const Rp = new Ea(-1, 1, 1, -1, 0, 1);
class Pp extends Se {
  constructor() {
    super(), this.setAttribute("position", new ne([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new ne([0, 2, 0, 0, 2, 0], 2));
  }
}
const Lp = new Pp();
class Rl {
  constructor(t) {
    this._mesh = new ot(Lp, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, Rp);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class Dp extends Ts {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Le ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = mr.clone(t.uniforms), this.material = new Le({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new Rl(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class nl extends Ts {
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
class Fp extends Ts {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class Ip {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new lt());
      this._width = n.width, this._height = n.height, e = new un(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Dp(Cl), this.copyPass.material.blending = 0, this.clock = new Cp();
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
        nl !== void 0 && (a instanceof nl ? n = !0 : a instanceof Fp && (n = !1));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      const e = this.renderer.getSize(new lt());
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
class Up extends Ts {
  constructor(t, e, n = null, i = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = i, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new St();
  }
  render(t, e, n) {
    const i = t.autoClear;
    t.autoClear = !1;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), t.autoClear = i;
  }
}
const Np = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new St(0) },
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
class Gi extends Ts {
  constructor(t, e, n, i) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = i, this.resolution = t !== void 0 ? new lt(t.x, t.y) : new lt(256, 256), this.clearColor = new St(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new un(r, a, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const p = new un(r, a, { type: 1016 });
      p.texture.name = "UnrealBloomPass.h" + u, p.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(p);
      const f = new un(r, a, { type: 1016 });
      f.texture.name = "UnrealBloomPass.v" + u, f.texture.generateMipmaps = !1, this.renderTargetsVertical.push(f), r = Math.round(r / 2), a = Math.round(a / 2);
    }
    const o = Np;
    this.highPassUniforms = mr.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Le({
      uniforms: this.highPassUniforms,
      vertexShader: o.vertexShader,
      fragmentShader: o.fragmentShader
    }), this.separableBlurMaterials = [];
    const l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    for (let u = 0; u < this.nMips; u++)
      this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new lt(1 / r, 1 / a), r = Math.round(r / 2), a = Math.round(a / 2);
    this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    const c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new w(1, 1, 1), new w(1, 1, 1), new w(1, 1, 1), new w(1, 1, 1), new w(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
    const h = Cl;
    this.copyUniforms = mr.clone(h.uniforms), this.blendMaterial = new Le({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new St(), this.oldClearAlpha = 1, this.basic = new _e(), this.fsQuad = new Rl(null);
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
      this.renderTargetsHorizontal[r].setSize(n, i), this.renderTargetsVertical[r].setSize(n, i), this.separableBlurMaterials[r].uniforms.invSize.value = new lt(1 / n, 1 / i), n = Math.round(n / 2), i = Math.round(i / 2);
  }
  render(t, e, n, i, r) {
    t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
    const a = t.autoClear;
    t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
    let o = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++)
      this.fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture, this.separableBlurMaterials[l].uniforms.direction.value = Gi.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = Gi.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), t.clear(), this.fsQuad.render(t), o = this.renderTargetsVertical[l];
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
        invSize: { value: new lt(0.5, 0.5) },
        // inverse texture size
        direction: { value: new lt(0.5, 0.5) },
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
Gi.BlurDirectionX = new lt(1, 0);
Gi.BlurDirectionY = new lt(0, 1);
class Bp {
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
    const n = t.sampleRate * e, i = t.createBuffer(1, n, t.sampleRate), r = i.getChannelData(0);
    let a = 0, o = 0, l = 0, c = 0, h = 0, u = 0, p = 0;
    for (let f = 0; f < n; f++) {
      const m = Math.random() * 2 - 1;
      a = 0.99886 * a + m * 0.0555179, o = 0.99332 * o + m * 0.0750759, l = 0.969 * l + m * 0.153852, c = 0.8665 * c + m * 0.3104856, h = 0.55 * h + m * 0.5329522, u = -0.7616 * u - m * 0.016898, r[f] = (a + o + l + c + h + u + p + m * 0.5362) * 0.04, p = m * 0.115926;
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
const ya = 1.72, Op = 0.48, Ui = { x: 0, y: 0.4, z: 16.5 };
class zp {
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
    const r = Math.min(n, 0.05), l = e.sprint ? 10.6 : 6.2, c = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -c, p = -h, f = h, m = -c;
    let _ = u * e.forward + f * e.right, g = p * e.forward + m * e.right;
    const d = Math.hypot(_, g);
    d > 1 && (_ /= d, g /= d);
    const b = t.grounded ? 13.5 : 5.2, E = t.grounded ? 10.2 : 1.6;
    d > 0.01 ? (t.vx += (_ * l - t.vx) * Math.min(1, b * r), t.vz += (g * l - t.vz) * Math.min(1, b * r)) : (t.vx -= t.vx * Math.min(1, E * r), t.vz -= t.vz * Math.min(1, E * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const x = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - x * r);
    let F = t.x + t.vx * r, C = t.z + t.vz * r, R = t.y + t.vy * r;
    for (const S of this.colliders) {
      if (R + ya < S.minY || R > S.maxY) continue;
      const M = F - S.x, L = C - S.z, k = Math.hypot(M, L), z = S.radius + Op;
      if (k < z)
        if (k > 1e-4) {
          const H = M / k, et = L / k;
          F = S.x + H * z, C = S.z + et * z;
        } else
          F = S.x + z;
    }
    const P = this.getGroundHeightAt(F, C, t.y);
    P !== null && R <= P + 0.08 && t.vy <= 0.1 ? (R = P, t.vy = 0, t.grounded = !0) : P !== null && t.grounded && R - P < 0.65 && t.vy <= 0 ? (R = P, t.vy = 0) : t.grounded = !1, t.x = F, t.y = R, t.z = C, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, i());
  }
}
const Pl = "pixelhaus_beyond_the_iris_v1", hn = ["frag-origin", "frag-archive", "frag-waterfall", "frag-workshop", "frag-astronaut"], xs = {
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
function kp() {
  if (typeof window > "u") return "medium";
  const s = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return s || t <= 4 || e <= 4 ? "medium" : "high";
}
function Gp() {
  const s = {
    fragments: [],
    secretUnlocked: !1,
    secretSeen: !1,
    quality: kp(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(Pl);
    if (!t) return s;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((r) => hn.includes(r)))) : [], i = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : s.quality;
    return {
      fragments: n,
      secretUnlocked: !!(e.secretUnlocked || n.length >= hn.length),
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
function us(s) {
  try {
    s.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(Pl, JSON.stringify(s));
  } catch {
  }
}
function pe(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
class Vp {
  el;
  canvas;
  curtain;
  lookHint;
  touchLayer;
  joystick;
  joystickKnob;
  reticle;
  promptBtn;
  promptText;
  controlsHint;
  zoneLabel;
  zoneTitle;
  zoneSub;
  toastEl;
  muteBtn;
  fragCountEl;
  qualBtn;
  mapEl;
  mapPlayer;
  mapCone;
  mapFragsGroup;
  modalWrap;
  modalBody;
  toastTimer = null;
  zoneTimer = null;
  lastZoneId = "";
  modalOpen = !1;
  isTouch = !1;
  assetBase;
  callbacks;
  constructor(t, e, n, i, r, a, o) {
    this.callbacks = o, this.assetBase = a, this.isTouch = (window.matchMedia?.("(pointer: coarse)").matches ?? !1) || window.innerWidth <= 768;
    const l = document.createElement("div");
    l.className = "bti-root", l.setAttribute("role", "region"), l.setAttribute("aria-label", "Beyond the Iris — 3D Dream World"), l.innerHTML = `
      <canvas class="bti-canvas"></canvas>
      <div class="bti-grain" aria-hidden="true"></div>
      <div class="bti-vignette" aria-hidden="true"></div>

      <div class="bti-hud-top">
        <div class="bti-pill-group">
          <button type="button" class="bti-pill" data-act="mute" aria-label="Toggle audio">${i ? "🔇 Muted" : "🔊 Audio"}</button>
          <button type="button" class="bti-pill" data-act="fragments" aria-label="Iris fragments collected">
            <span aria-hidden="true">◈</span>
            <span class="bti-frag-count">${r} / ${hn.length}</span>
          </button>
          <button type="button" class="bti-pill" data-act="map" aria-label="Toggle astral map">Map</button>
          <button type="button" class="bti-pill" data-act="quality" aria-label="Cycle graphics quality">${n.toUpperCase()}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">Wake Up ↗</button>
        </div>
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
        Click to look around · Drag to orbit
      </button>

      <div class="bti-controls-hint">
        <span><strong>WASD</strong> Move</span>
        <span><strong>Mouse</strong> Look</span>
        <span><strong>Space</strong> Jump</span>
        <span><strong>Shift</strong> Run</span>
        <span><strong>E</strong> Interact</span>
        <span><strong>M</strong> Map</span>
        <span><strong>ESC</strong> Release Cursor</span>
      </div>

      <div class="bti-toast" role="status" aria-live="polite"></div>

      <div class="bti-map" hidden>
        <div class="bti-map__head"><span>Astral Atlas</span><span>N ↑</span></div>
        <svg viewBox="-68 -132 142 162" width="100%" height="196">
          <line x1="-18" y1="-8" x2="-30" y2="-18" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="18" y1="-8" x2="28" y2="-18" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="0" y1="-19" x2="0" y2="-43" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="0" y1="-69" x2="0" y2="-92" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="-14" y1="-17" x2="-21" y2="-41" stroke="rgba(108,245,255,0.38)" stroke-width="1.3" stroke-dasharray="2 2"/>
          ${e.map(
      (c) => `
            <circle cx="${c.x}" cy="${c.z}" r="${Math.max(4, c.radius * 0.66)}" fill="${c.color}28" stroke="${c.color}" stroke-width="1.2"/>
            ${["origin", "archive", "workshop", "wishing-well", "unknown"].includes(c.id) ? `<text x="${c.x}" y="${c.z + c.radius * 0.9 + 5}" fill="#E8F4FF" font-size="6.4" text-anchor="middle">${pe(c.label.replace("The ", ""))}</text>` : ""}
          `
    ).join("")}
          <g class="bti-map-frags"></g>
          <path class="bti-map-cone" fill="rgba(108,245,255,0.38)" d=""/>
          <circle class="bti-map-player" cx="0" cy="16" r="3.4" fill="#FFFFFF" stroke="#6CF5FF" stroke-width="1.4"/>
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
          <button type="button" class="bti-modal__close" aria-label="Close overlay">&times;</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `, t.appendChild(l), this.el = l, this.canvas = l.querySelector(".bti-canvas"), this.curtain = l.querySelector(".bti-curtain"), this.reticle = l.querySelector(".bti-reticle"), this.promptBtn = l.querySelector(".bti-prompt"), this.promptText = l.querySelector(".bti-prompt__text"), this.controlsHint = l.querySelector(".bti-controls-hint"), this.lookHint = l.querySelector(".bti-look-hint"), this.zoneLabel = l.querySelector(".bti-zone-label"), this.zoneTitle = l.querySelector(".bti-zone-label__title"), this.zoneSub = l.querySelector(".bti-zone-label__sub"), this.toastEl = l.querySelector(".bti-toast"), this.muteBtn = l.querySelector('[data-act="mute"]'), this.fragCountEl = l.querySelector(".bti-frag-count"), this.qualBtn = l.querySelector('[data-act="quality"]'), this.mapEl = l.querySelector(".bti-map"), this.mapPlayer = l.querySelector(".bti-map-player"), this.mapCone = l.querySelector(".bti-map-cone"), this.mapFragsGroup = l.querySelector(".bti-map-frags"), this.touchLayer = l.querySelector(".bti-touch"), this.joystick = l.querySelector(".bti-joystick"), this.joystickKnob = l.querySelector(".bti-joystick__knob"), this.modalWrap = l.querySelector(".bti-modal-wrap"), this.modalBody = l.querySelector(".bti-modal__body"), l.querySelector('[data-act="wake"]').addEventListener("click", () => this.callbacks.onWakeUp()), this.muteBtn.addEventListener("click", () => this.callbacks.onToggleMute()), this.qualBtn.addEventListener("click", () => this.callbacks.onCycleQuality()), l.querySelector('[data-act="map"]').addEventListener("click", () => this.toggleMap()), l.querySelector('[data-act="fragments"]').addEventListener("click", () => this.showFragmentLog([])), this.promptBtn.addEventListener("click", () => this.callbacks.onInteract()), this.lookHint.addEventListener("click", () => this.callbacks.onRequestLook()), l.querySelector(".bti-modal__close").addEventListener("click", () => this.closeModal()), this.modalWrap.addEventListener("click", (c) => {
      c.target === this.modalWrap && this.closeModal();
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
  showSpawnControlsHint(t) {
    this.controlsHint.classList.toggle("is-visible", t && !this.isTouch);
  }
  setMuted(t) {
    this.muteBtn.textContent = t ? "🔇 Muted" : "🔊 Audio";
  }
  setQuality(t) {
    this.qualBtn.textContent = t.toUpperCase();
  }
  setFragmentCount(t, e) {
    this.fragCountEl.textContent = `${t} / ${hn.length}`;
    const n = [
      { id: "frag-origin", x: -3.2, z: -3.8 },
      { id: "frag-archive", x: -49, z: -36.5 },
      { id: "frag-waterfall", x: -24, z: -57.5 },
      { id: "frag-workshop", x: 54.5, z: -26.5 },
      { id: "frag-astronaut", x: 46, z: -3.4 }
    ];
    this.mapFragsGroup.innerHTML = n.filter((r) => !e.includes(r.id)).map((r) => `<circle cx="${r.x}" cy="${r.z}" r="2.2" fill="#53FC96" opacity="0.9"/>`).join("");
    const i = this.el.querySelector('[data-act="fragments"]');
    i && (i.onclick = () => this.showFragmentLog(e));
  }
  setTargetInteractable(t) {
    const e = !!(t && !this.modalOpen);
    this.reticle.classList.toggle("is-active", e), this.promptBtn.hidden = !e, this.promptBtn.classList.toggle("is-visible", e), e && t && (this.promptText.textContent = t.prompt);
  }
  showZoneBanner(t) {
    !t || t.id === this.lastZoneId || (this.lastZoneId = t.id, this.zoneTitle.textContent = t.label, this.zoneSub.textContent = t.subtitle, this.zoneLabel.classList.add("is-visible"), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.zoneTimer = window.setTimeout(() => {
      this.zoneLabel.classList.remove("is-visible");
    }, 3400));
  }
  updateMap(t, e, n) {
    this.mapPlayer.setAttribute("cx", t.toFixed(1)), this.mapPlayer.setAttribute("cy", e.toFixed(1));
    const i = -Math.sin(n), r = -Math.cos(n), a = 0.55, o = 14, l = t + -Math.sin(n + a) * o, c = e + -Math.cos(n + a) * o, h = t + -Math.sin(n - a) * o, u = e + -Math.cos(n - a) * o;
    Number.isFinite(i + r) && this.mapCone.setAttribute("d", `M ${t.toFixed(1)} ${e.toFixed(1)} L ${l.toFixed(1)} ${c.toFixed(1)} L ${h.toFixed(1)} ${u.toFixed(1)} Z`);
  }
  toggleMap() {
    this.mapEl.hidden = !this.mapEl.hidden;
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
    this.modalBody.innerHTML = t, this.modalWrap.hidden = !1, this.modalOpen = !0, this.setTargetInteractable(null), this.callbacks.onModalToggle(!0);
  }
  closeModal() {
    this.modalOpen && (this.modalWrap.hidden = !0, this.modalOpen = !1, this.callbacks.onModalToggle(!1));
  }
  showFragmentLog(t) {
    const e = hn.map((n) => {
      const i = xs[n], r = t.includes(n);
      return `<div class="bti-list-item"><strong>${r ? "✦ " : "◇ "}${pe(i.name)} ${r ? "(Collected)" : ""}</strong><span>${r ? "Resonating inside the Unknown Gate." : pe(i.clue)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Secrets · ${t.length} / ${hn.length}</div>
      <h2>Iris Fragments</h2>
      <p>Gather all five glowing fragments scattered across the dream world to shatter the seal of <strong>The Unknown</strong>.</p>
      <div class="bti-list">${e}</div>
    `);
  }
  showOriginModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari", n = t?.brand?.name ?? "PixelhausGoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${pe(e)} — ${pe(n)}</h2>
      <p>Every pixel in this world comes from the imagination behind <strong>${pe(n)}</strong>. I blend frontend engineering, art direction, and motion to craft custom websites, creator hubs, interactive leaderboards, and memorable web experiences for streamers and online communities.</p>
      <div class="bti-list">
        <div class="bti-list-item"><strong>Tagline</strong><span>${pe(t?.brand?.tagline ?? "Pixels That Hit Different.")}</span></div>
        <div class="bti-list-item"><strong>Explore the Sky</strong><span>West to <em>The Archive</em> for live projects · East to <em>The Workshop</em> for skills · North to <em>The Wishing Well</em> to send a brief · Beyond the mist lies <em>The Unknown</em>.</span></div>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Keep Exploring</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showProjectModal(t) {
    const e = t.desktopWebp || t.desktopFallback || "", n = e.startsWith("http") ? e : `${this.assetBase}${e}`;
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 02 · The Archive · ${pe(t.category)}</div>
      <h2>${pe(t.title)}</h2>
      ${e ? `<img class="bti-modal__shot" src="${pe(n)}" alt="${pe(t.title)} preview">` : ""}
      <p>${pe(t.description)}</p>
      <ul class="bti-tags">${(t.tags || []).map((i) => `<li>${pe(i)}</li>`).join("")}</ul>
      <div class="bti-note"><strong>${pe(t.badge ?? "Concept Project")}:</strong> Interactive demonstration showcase from ${pe("dakshit.xyz")}.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${pe(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website ↗</a>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Return to Archive</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showWorkshopModal(t) {
    const e = (t?.services ?? []).map((i) => `<div class="bti-list-item"><strong>${pe(i.num)} · ${pe(i.title)}</strong><span>${pe(i.short)}</span></div>`).join(""), n = (t?.techStack ?? []).map((i) => `<li>${pe(i.name)}</li>`).join("");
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
      <p>Leave a thought or project brief. Opening your email draft or copying it releases a glowing star upward into the dream sky.</p>
      <div class="bti-note"><strong>Honest Delivery:</strong> No backend server stores wishes. Your message opens directly in your email app (<strong>${pe(e)}</strong>) or copies cleanly to your clipboard.</div>
      <div class="bti-field">
        <label for="bti-wish-name">Your Name / Brand</label>
        <input id="bti-wish-name" type="text" placeholder="e.g. Alex / Streamer">
      </div>
      <div class="bti-field">
        <label for="bti-wish-msg">Message or Project Idea</label>
        <textarea id="bti-wish-msg" rows="3" placeholder="Tell me what you'd like to build or leave a quiet wish..."></textarea>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-wish-mail">Open Email Draft &amp; Release Star</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-wish-copy">Copy Brief &amp; Release Star</button>
      </div>
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${pe(n)}" target="_blank" rel="noopener noreferrer" style="color:#6CF5FF">${pe(i)} ↗</a> on Instagram.</p>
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
    const e = hn.filter((n) => !t.includes(n));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Unknown</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${t.length} of ${hn.length} sockets burn brightly. Find the remaining fragments to part the obsidian doors.</p>
      <div class="bti-list">
        ${e.map((n) => `<div class="bti-list-item"><strong>◇ ${pe(xs[n].name)}</strong><span>${pe(xs[n].clue)}</span></div>`).join("")}
      </div>
    `);
  }
  showSanctuaryModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari";
    this.openModal(`
      <div class="bti-modal__eyebrow">Secret Unlocked · All 5 Iris Fragments</div>
      <h2>Welcome to the Lucid Sanctuary</h2>
      <p>You found every fragment hidden behind the waterfall, the archives, the backwards clock, and the quiet orbit of the astronaut.</p>
      <p>Most visitors never even click the eye. Thank you for exploring what lives behind mine — curiosity is where every memorable piece of work starts.</p>
      <div class="bti-note"><strong>— ${pe(e)} (PixelhausGoat)</strong><br/>Pixels That Hit Different.</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay in the Sanctuary</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  dispose() {
    this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.el.remove();
  }
}
function Hp(s) {
  return new Le({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uMidnight: { value: new St("#080B1A") },
      uPurple: { value: new St("#4229A6") },
      uLavender: { value: new St("#8E74EA") },
      uPink: { value: new St("#FF8BD4") },
      uCyan: { value: new St("#6CF5FF") },
      uMoonColor: { value: new St("#E8F4FF") }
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
      uniform vec3 uMidnight;
      uniform vec3 uPurple;
      uniform vec3 uLavender;
      uniform vec3 uPink;
      uniform vec3 uCyan;
      uniform vec3 uMoonColor;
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
          p = rot * p * 2.03;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        // Surreal dreamy vertical gradient: abyss -> pink horizon -> purple -> midnight zenith
        float horizonGlow = exp(-pow((dir.y - 0.04) * 5.2, 2.0));
        vec3 col = mix(uMidnight * 0.85, uPurple * 0.9, smoothstep(0.18, 0.52, h));
        col = mix(col, uMidnight * 0.58, smoothstep(0.56, 0.95, h));
        col = mix(col, mix(uPink, uLavender, 0.45), horizonGlow * 0.62);

        // Subconscious aurora ribbons flowing overhead
        vec2 uvSky = dir.xz / (abs(dir.y) + 0.45);
        float neb1 = fbm(uvSky * 1.45 + vec2(uTime * 0.014, -uTime * 0.008));
        float neb2 = fbm(uvSky * 2.6 - vec2(uTime * 0.01, uTime * 0.016));
        float auroraBand = smoothstep(0.42, 0.88, neb1) * smoothstep(0.05, 0.45, dir.y) * smoothstep(0.95, 0.3, dir.y);
        col += mix(uPurple, uCyan, neb2) * auroraBand * 0.36;
        col += uPink * smoothstep(0.56, 0.92, neb2) * smoothstep(-0.08, 0.32, dir.y) * 0.22;

        // Luminous moon halo scatter
        float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonColor * pow(moonDot, 12.0) * 0.28;
        col += uLavender * pow(moonDot, 4.0) * 0.16;
        col += uPink * pow(moonDot, 2.5) * 0.08;

        // Lower abyss fade matching fog
        float below = smoothstep(0.02, -0.35, dir.y);
        col = mix(col, vec3(0.06, 0.04, 0.14), below * 0.78);

        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  });
}
function Wp(s) {
  return new Le({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: s.clone().normalize() },
      uDeep: { value: new St("#090C24") },
      uShallow: { value: new St("#2D2170") },
      uPink: { value: new St("#FF9EDB") },
      uCyan: { value: new St("#6CF5FF") },
      uMoon: { value: new St("#E8F4FF") }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.06 + uTime * 0.9) * cos(p.z * 0.05 + uTime * 0.7) * 0.32;
        float w2 = sin((p.x + p.z) * 0.11 - uTime * 1.15) * 0.18;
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
      uniform vec3 uPink;
      uniform vec3 uCyan;
      uniform vec3 uMoon;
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
        vec2 uv = vWorldPos.xz * 0.075;
        float n1 = noise(uv + vec2(uTime * 0.08, uTime * 0.05));
        float n2 = noise(uv * 2.2 - vec2(uTime * 0.11, -uTime * 0.07));
        float caustic = smoothstep(0.66, 0.96, n1 * 0.55 + n2 * 0.45);

        vec3 normal = normalize(vec3(
          (n1 - 0.5) * 0.24 + vWave * 0.14,
          1.0,
          (n2 - 0.5) * 0.24
        ));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.2);

        vec3 reflDir = reflect(-viewDir, normal);
        float moonSpec = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 42.0);
        float moonPath = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 6.0);

        vec3 col = mix(uDeep, uShallow, 0.35 + fresnel * 0.55);
        col = mix(col, mix(uPink, uCyan, 0.48), fresnel * 0.46);
        col += uCyan * caustic * 0.26;
        col += uMoon * moonPath * 0.26;
        col += uMoon * moonSpec * 1.35;

        // Soft circular distance mist fade
        float dist = length(vWorldPos.xz - cameraPosition.xz);
        float fog = smoothstep(75.0, 290.0, dist);
        col = mix(col, vec3(0.11, 0.08, 0.24), fog);

        gl_FragColor = vec4(col, 0.94);
      }
    `
    ),
    transparent: !0
  });
}
function Xp() {
  return new Le({
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new w(0, 0, 0) },
      uBaseColor: { value: new St("#13173A") },
      uMidColor: { value: new St("#3940A0") },
      uTipColor: { value: new St("#77F4FF") },
      uPinkTip: { value: new St("#FF9EDB") }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime;
      uniform vec3 uPlayerPos;
      varying float vH;
      varying float vSeed;
      attribute float aSeed;

      void main() {
        vH = uv.y;
        vSeed = aSeed;

        vec3 pos = position;
        vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);

        // Gentle dream-wind wave swaying tips
        float wind = sin(uTime * 1.85 + instWorld.x * 0.42 + instWorld.z * 0.36 + aSeed * 6.28);
        float gust = cos(uTime * 0.72 + instWorld.z * 0.18);
        float bend = pow(uv.y, 1.6);
        pos.x += (wind * 0.2 + gust * 0.09) * bend;
        pos.z += (cos(uTime * 1.5 + instWorld.x * 0.38) * 0.12) * bend;

        // Player step push ripple
        vec2 toPlayer = instWorld.xz - uPlayerPos.xz;
        float pd = length(toPlayer);
        if (pd < 1.9 && abs(instWorld.y - uPlayerPos.y) < 2.2) {
          float push = (1.0 - pd / 1.9) * bend * 0.52;
          vec2 dir = normalize(toPlayer + vec2(0.0001));
          pos.x += dir.x * push;
          pos.z += dir.y * push;
          pos.y -= push * 0.22;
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
      uniform vec3 uPinkTip;
      varying float vH;
      varying float vSeed;

      void main() {
        vec3 tip = mix(uTipColor * 0.85, uPinkTip * 0.82, step(0.62, vSeed) * 0.85);
        vec3 col = mix(uBaseColor, uMidColor * 0.82, smoothstep(0.0, 0.62, vH));
        col = mix(col, tip, smoothstep(0.55, 1.0, vH));
        // Subtle dreamy moonlight edge glow
        col += tip * pow(vH, 3.2) * 0.18;
        gl_FragColor = vec4(col, 1.0);
      }
    `
    )
  });
}
function qp() {
  return new Le({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new St("#6CF5FF") },
      uLavender: { value: new St("#C6B5FF") },
      uMoon: { value: new St("#E8F4FF") }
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
      uniform vec3 uLavender;
      uniform vec3 uMoon;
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
        float foamBot = smoothstep(0.28, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);

        vec3 col = mix(uLavender * 0.65, uCyan * 0.72, smoothstep(0.25, 0.85, streak));
        col = mix(col, uMoon * 0.78, clamp(foamTop * 0.65 + foamBot * 0.55 + pow(streak, 3.0) * 0.25, 0.0, 0.82));

        float alpha = (0.34 + streak * 0.28 + foamTop * 0.16) * edgeFade * (1.0 - foamBot * 0.62);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function ma(s = "#E8F4FF", t = "rgba(118,84,255,0)") {
  const e = document.createElement("canvas");
  e.width = 128, e.height = 128;
  const n = e.getContext("2d"), i = n.createRadialGradient(64, 64, 2, 64, 64, 64);
  i.addColorStop(0, s), i.addColorStop(0.28, s + "B0"), i.addColorStop(0.6, t), i.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = i, n.fillRect(0, 0, 128, 128);
  const r = new yl(e);
  return r.needsUpdate = !0, r;
}
function pn(s, t, e) {
  const n = document.createElement("canvas");
  n.width = s, n.height = t;
  const i = n.getContext("2d");
  e(i, s, t);
  const r = new yl(n);
  return r.colorSpace = Ye, r.needsUpdate = !0, r;
}
function Yp(s, t, e) {
  const n = new cn(s, s * 0.86, 1.35, 36, 2);
  n.translate(0, -0.675, 0);
  const i = n.attributes.position;
  for (let r = 0; r < i.count; r++) {
    const a = i.getX(r), o = i.getY(r), l = i.getZ(r), c = Math.atan2(l, a), h = Math.hypot(a, l), u = Math.sin(c * 5 + e) * 0.045 + Math.cos(c * 9 - e * 1.4) * 0.025;
    if (h > 0.2 && (i.setX(r, a * (1 + u)), i.setZ(r, l * (1 + u))), o > -0.1) {
      const p = Math.min(1, h / s);
      i.setY(r, Math.cos(p * Math.PI * 0.5) * 0.35);
    }
  }
  return n.computeVertexNormals(), n;
}
function $p(s, t, e) {
  const n = new zi(s * 0.9, t, 22, 6);
  n.rotateX(Math.PI), n.translate(0, -1.25 - t * 0.5, 0);
  const i = n.attributes.position;
  for (let r = 0; r < i.count; r++) {
    const a = i.getX(r), o = i.getY(r), l = i.getZ(r), c = Math.max(0, Math.min(1, (-o - 1.25) / t)), h = Math.atan2(l, a), u = (Math.sin(h * 4 + o * 0.35 + e) * 0.16 + Math.cos(h * 7 - o * 0.25 + e * 2) * 0.09) * (1 - c * 0.65);
    i.setX(r, a * (1 + u)), i.setZ(r, l * (1 + u)), i.setY(r, o + Math.sin(c * Math.PI * 5 + e) * 0.35 * (1 - c));
  }
  return n.computeVertexNormals(), n;
}
function Kp(s, t, e, n, i = "./") {
  const r = new ye(), a = [], o = [], l = [], c = [], h = [], u = [], p = [], f = (T) => (h.push(T), T), m = (T) => (u.push(T), T), _ = (T) => (p.push(T), T), g = new w(-0.22, 0.27, -0.94).normalize(), d = _(Hp(g)), b = _(Wp(g)), E = _(Xp()), x = _(qp()), F = f(ma("#E8F4FF", "rgba(118,84,255,0)")), C = f(ma("#FF9EDB", "rgba(255,158,219,0)")), R = f(ma("#6CF5FF", "rgba(108,245,255,0)")), P = _(
    new ge({
      color: "#201B3B",
      roughness: 0.88,
      metalness: 0.12,
      flatShading: !0
    })
  ), S = _(
    new ge({
      color: "#1E234E",
      roughness: 0.92,
      metalness: 0.04
    })
  ), M = _(
    new ge({
      color: "#342F5F",
      emissive: "#4D3BA8",
      emissiveIntensity: 0.22,
      roughness: 0.65,
      metalness: 0.2
    })
  ), L = _(
    new ge({
      color: "#6CF5FF",
      emissive: "#6CF5FF",
      emissiveIntensity: 1.4,
      roughness: 0.25
    })
  ), k = _(
    new ge({
      color: "#141729",
      roughness: 0.35,
      metalness: 0.82
    })
  ), z = new bp("#C6B5FF", "#2B174D", 0.95);
  r.add(z);
  const H = new tl("#DCEEFF", 1.45);
  H.position.set(-48, 72, -135), t === "high" && (H.castShadow = !0, H.shadow.mapSize.set(1024, 1024), H.shadow.camera.near = 20, H.shadow.camera.far = 260, H.shadow.camera.left = -80, H.shadow.camera.right = 80, H.shadow.camera.top = 80, H.shadow.camera.bottom = -80, H.shadow.bias = -5e-4), r.add(H);
  const et = new tl("#FF9EDB", 0.55);
  et.position.set(70, 26, 55), r.add(et);
  const $ = new ot(m(new Cn(360, 32, 24)), d);
  r.add($);
  const rt = f(
    pn(512, 512, (T, B, W) => {
      const tt = T.createRadialGradient(B * 0.42, W * 0.38, 18, B * 0.5, W * 0.5, B * 0.5);
      tt.addColorStop(0, "#D4E0F7"), tt.addColorStop(0.55, "#B2C0E8"), tt.addColorStop(0.85, "#8A8FD1"), tt.addColorStop(1, "#6869B0"), T.fillStyle = tt, T.fillRect(0, 0, B, W), T.globalAlpha = 0.28;
      for (let nt = 0; nt < 32; nt++) {
        const Mt = B * 0.14 + Math.random() * B * 0.72, Y = W * 0.14 + Math.random() * W * 0.72, It = 12 + Math.random() * 54;
        T.fillStyle = nt % 2 ? "#595199" : "#6A78B8", T.beginPath(), T.arc(Mt, Y, It, 0, Math.PI * 2), T.fill();
      }
      T.globalAlpha = 1;
    })
  ), q = new ot(
    m(new Cn(28, 32, 24)),
    _(new _e({ map: rt, fog: !1 }))
  );
  q.position.copy(g.clone().multiplyScalar(255)), r.add(q);
  const ut = new Fi(
    _(new ni({ map: F, color: "#BFAFFF", transparent: !0, opacity: 0.32, depthWrite: !1, fog: !1, blending: 2 }))
  );
  ut.position.copy(q.position), ut.scale.set(140, 140, 1), r.add(ut);
  const xt = t === "low" ? 900 : t === "medium" ? 1600 : 2400, Rt = new Float32Array(xt * 3), Vt = new Float32Array(xt * 3), se = [
    new St("#E8F4FF"),
    new St("#C6B5FF"),
    new St("#FF9EDB"),
    new St("#6CF5FF")
  ];
  for (let T = 0; T < xt; T++) {
    const B = Math.random() * Math.PI * 2, W = Math.acos(Math.random() * 0.88 + 0.08), tt = 240 + Math.random() * 90;
    Rt[T * 3] = tt * Math.sin(W) * Math.cos(B), Rt[T * 3 + 1] = tt * Math.cos(W) + 10, Rt[T * 3 + 2] = tt * Math.sin(W) * Math.sin(B);
    const nt = se[T % se.length];
    Vt[T * 3] = nt.r, Vt[T * 3 + 1] = nt.g, Vt[T * 3 + 2] = nt.b;
  }
  const Z = m(new Se());
  Z.setAttribute("position", new ke(Rt, 3)), Z.setAttribute("color", new ke(Vt, 3));
  const at = _(
    new pr({
      size: 1.55,
      map: F,
      vertexColors: !0,
      transparent: !0,
      opacity: 0.9,
      depthWrite: !1,
      fog: !1,
      blending: 2
    })
  ), wt = new ca(Z, at);
  r.add(wt);
  const ht = new ye();
  ht.position.set(16, 86, -68), ht.rotation.x = 0.72;
  const Ut = [
    // P
    new w(-18, -6, 0),
    new w(-18, 6, 0),
    new w(-18, 6, 0),
    new w(-11, 6, 0),
    new w(-11, 6, 0),
    new w(-11, 1, 0),
    new w(-11, 1, 0),
    new w(-18, 1, 0),
    // H
    new w(-4, -6, 0),
    new w(-4, 6, 0),
    new w(3, -6, 0),
    new w(3, 6, 0),
    new w(-4, 0, 0),
    new w(3, 0, 0),
    // G / Diamond Iris
    new w(10, 0, 0),
    new w(16, 6, 0),
    new w(16, 6, 0),
    new w(22, 0, 0),
    new w(22, 0, 0),
    new w(16, -6, 0),
    new w(16, -6, 0),
    new w(10, 0, 0),
    new w(16, 2, 0),
    new w(16, -2, 0)
  ], Bt = m(new Se().setFromPoints(Ut)), Wt = _(
    new Ml({ color: "#6CF5FF", transparent: !0, opacity: 0.42, fog: !1 })
  );
  ht.add(new lp(Bt, Wt));
  const me = m(new Se().setFromPoints(Ut)), jt = new ca(
    me,
    _(new pr({ size: 2.2, map: R, color: "#B4FFFA", transparent: !0, opacity: 0.9, depthWrite: !1, fog: !1, blending: 2 }))
  );
  ht.add(jt), r.add(ht);
  const ve = [];
  for (let T = 0; T < 3; T++) {
    const B = new ot(
      m(new cn(0.02, 0.24, 14, 6)),
      _(new _e({ color: T === 1 ? "#FF9EDB" : "#E8F4FF", transparent: !0, opacity: 0, depthWrite: !1, fog: !1, blending: 2 }))
    );
    B.rotation.z = Math.PI * 0.36, r.add(B), ve.push({ mesh: B, vel: new w(-42, -14, -10), timer: -1, delay: 4 + T * 5.5 });
  }
  const U = new ye();
  U.position.set(108, 30, -210), U.lookAt(0, 4, 0);
  const Ge = _(
    new _e({ color: "#C8D8F0", transparent: !0, opacity: 0.22, fog: !0 })
  ), $t = new ot(m(new Cn(28, 28, 22)), Ge);
  U.add($t);
  const Kt = f(
    pn(512, 512, (T, B, W) => {
      const tt = B / 2, nt = W / 2, Mt = T.createRadialGradient(tt, nt, 24, tt, nt, 252);
      Mt.addColorStop(0, "rgba(6,8,18,0.92)"), Mt.addColorStop(0.24, "rgba(10,16,38,0.86)"), Mt.addColorStop(0.32, "rgba(83,252,150,0.45)"), Mt.addColorStop(0.56, "rgba(118,84,255,0.42)"), Mt.addColorStop(0.84, "rgba(56,36,120,0.18)"), Mt.addColorStop(1, "rgba(18,16,42,0)"), T.fillStyle = Mt, T.fillRect(0, 0, B, W), T.strokeStyle = "rgba(108,245,255,0.22)", T.lineWidth = 2;
      for (let Y = 0; Y < 64; Y++) {
        const It = Y / 64 * Math.PI * 2;
        T.beginPath(), T.moveTo(tt + Math.cos(It) * 62, nt + Math.sin(It) * 62), T.lineTo(tt + Math.cos(It) * (175 + Math.sin(Y * 3) * 28), nt + Math.sin(It) * (175 + Math.sin(Y * 3) * 28)), T.stroke();
      }
    })
  ), Dt = _(
    new _e({ map: Kt, transparent: !0, opacity: 0.28, fog: !0, depthWrite: !1 })
  ), le = new ot(m(new vs(18.5, 36)), Dt);
  le.position.z = 26.8, U.add(le), r.add(U);
  const Pt = new ot(m(new nn(760, 760, 70, 70)), b);
  Pt.rotation.x = -Math.PI / 2, Pt.position.y = -24, r.add(Pt);
  const A = 38;
  for (let T = 0; T < A; T++) {
    const B = T / A * Math.PI * 2, W = 212 + T % 3 * 28, tt = 34 + Math.sin(T * 2.1) * 14 + T % 4 * 7, nt = 46 + T % 3 * 22, Mt = m(new zi(nt, tt, 7)), Y = new ot(
      Mt,
      _(new ge({ color: T % 2 ? "#2A1F59" : "#3A2766", emissive: "#1D1245", emissiveIntensity: 0.32, roughness: 1, transparent: !0, opacity: 0.72, flatShading: !0 }))
    );
    Y.scale.set(1.45, 0.72, 0.9), Y.position.set(Math.cos(B) * W, -24 + tt * 0.25, Math.sin(B) * W), Y.rotation.y = B + Math.PI * 0.5, r.add(Y);
  }
  const v = f(
    pn(256, 256, (T, B, W) => {
      const tt = T.createRadialGradient(B / 2, W / 2, 16, B / 2, W / 2, B / 2);
      tt.addColorStop(0, "rgba(198,181,255,0.48)"), tt.addColorStop(0.45, "rgba(130,96,214,0.24)"), tt.addColorStop(0.75, "rgba(255,158,219,0.12)"), tt.addColorStop(1, "rgba(8,11,26,0)"), T.fillStyle = tt, T.fillRect(0, 0, B, W);
    })
  ), O = [], J = t === "low" ? 32 : t === "medium" ? 58 : 84;
  for (let T = 0; T < J; T++) {
    const B = _(
      new ni({
        map: v,
        color: T % 4 === 0 ? "#FF9EDB" : T % 3 === 0 ? "#6CF5FF" : "#C6B5FF",
        transparent: !0,
        opacity: 0.28 + Math.random() * 0.24,
        depthWrite: !1
      })
    ), W = new Fi(B), tt = (Math.random() - 0.5) * 260, nt = -11.5 - Math.random() * 10, Mt = -30 + (Math.random() - 0.5) * 260, Y = 30 + Math.random() * 44;
    W.position.set(tt, nt, Mt), W.scale.set(Y * 1.4, Y * 0.52, 1), r.add(W), O.push({ sprite: W, baseX: tt, speed: 0.5 + Math.random() * 0.9, phase: Math.random() * 6.28 });
  }
  const Q = new ye();
  Q.position.set(-72, -16.5, -88), Q.rotation.set(-0.22, 0.55, 0.08);
  const K = _(new ge({ color: "#1F1B44", roughness: 0.95, metalness: 0.05 })), Ct = new ot(m(new Cn(11, 20, 16)), K);
  Ct.scale.set(1, 0.65, 1.35), Q.add(Ct);
  const dt = new ot(m(new zi(2.6, 8, 6)), K);
  dt.position.set(0, 6.2, 1.5), dt.rotation.x = 0.2, Q.add(dt);
  const yt = new ot(m(new he(11, 2.2, 2.8)), K);
  yt.position.set(0, 4.8, -3.5), Q.add(yt);
  const Yt = new ot(m(new Cn(17, 16, 12)), K);
  Yt.scale.set(1.5, 0.45, 0.95), Yt.position.set(0, -3.5, -18), Q.add(Yt);
  const st = new Fi(
    _(new ni({ map: F, color: "#6CF5FF", transparent: !0, opacity: 0.16, depthWrite: !1 }))
  );
  st.position.set(0, 8, -2), st.scale.set(42, 22, 1), Q.add(st), r.add(Q);
  const pt = (T, B, W) => {
    a.push(T);
    const tt = new ye();
    tt.position.set(T.x, T.y, T.z);
    const nt = new ot(m(Yp(T.radius, B, W)), S);
    nt.receiveShadow = t === "high", tt.add(nt);
    const Mt = new ot(m($p(T.radius, B, W)), P);
    tt.add(Mt);
    for (let Y = 0; Y < 4; Y++) {
      const It = Y / 4 * Math.PI * 2 + W, ie = new ot(
        m(new mn(0.6 + Y % 2 * 0.35, 0)),
        _(new _e({ color: T.color, transparent: !0, opacity: 0.72 }))
      );
      ie.position.set(Math.cos(It) * T.radius * 0.5, -2.5 - Y % 2 * 1.4, Math.sin(It) * T.radius * 0.5), ie.scale.set(0.6, 1.9, 0.6), tt.add(ie);
    }
    return r.add(tt), tt;
  }, Ft = (T, B, W, tt, nt, Mt, Y, It = 3.2, ie = !0, Xe = "#3F3772") => {
    const Ke = nt - B, qe = Y - tt, Sn = Math.hypot(Ke, qe), pi = (B + nt) * 0.5, qn = (tt + Y) * 0.5, mi = (W + Mt) * 0.5, Be = Math.atan2(-Ke, -qe), tn = {
      id: T,
      cx: pi,
      cz: qn,
      halfW: It * 0.5,
      halfL: Sn * 0.5,
      yaw: Be,
      yStart: W,
      yEnd: Mt,
      active: ie
    };
    o.push(tn);
    const Ns = Math.atan2(Mt - W, Sn), Gl = _(
      new ge({
        color: Xe,
        emissive: "#6B4EFF",
        emissiveIntensity: 0.24,
        roughness: 0.5,
        metalness: 0.25,
        transparent: !ie,
        opacity: ie ? 1 : 0
      })
    ), Vl = m(new he(It, 0.44, Sn + 0.35)), Yn = new ot(Vl, Gl);
    Yn.position.set(pi, mi - 0.22, qn), Yn.rotation.order = "YXZ", Yn.rotation.y = Be, Yn.rotation.x = Ns, r.add(Yn);
    const Xa = new ot(
      m(new he(It + 0.08, 0.08, Sn * 0.86)),
      _(new _e({ color: "#6CF5FF", transparent: !0, opacity: ie ? 0.5 : 0.08 }))
    );
    return Xa.position.y = 0.22, Yn.add(Xa), { mesh: Yn, slab: tn };
  }, Lt = (T, B, W, tt, nt, Mt, Y, It, ie = 3.2) => {
    for (let Xe = 0; Xe < It; Xe++) {
      const Ke = Xe / It, qe = (Xe + 0.86) / It, Sn = B + (nt - B) * Ke, pi = W + (Mt - W) * Ke, qn = tt + (Y - tt) * Ke, mi = B + (nt - B) * qe, Be = W + (Mt - W) * qe, tn = tt + (Y - tt) * qe;
      Ft(`${T}-${Xe}`, Sn, pi, qn, mi, Be, tn, ie);
    }
  };
  pt(
    { id: "origin", label: "The Origin", subtitle: "Identity & Ancient Tree", x: 0, y: 0, z: 0, radius: 21, color: "#6CF5FF" },
    17,
    1.1
  );
  for (let T = 0; T < 8; T++) {
    const B = 14.5 - T * 1.8, W = Math.sin(T * 0.7) * 0.85, tt = new ot(m(new cn(1.1, 1.25, 0.16, 12)), M);
    if (tt.position.set(W, 0.34, B), r.add(tt), T % 2 === 0) {
      const nt = T % 4 === 0 ? -1.9 : 1.9, Mt = new ot(
        m(new mn(0.24, 0)),
        _(new _e({ color: T === 4 ? "#FF9EDB" : "#6CF5FF" }))
      );
      Mt.position.set(W + nt, 1.15, B), r.add(Mt);
      const Y = new ot(m(new cn(0.05, 0.08, 0.9, 6)), k);
      Y.position.set(W + nt, 0.65, B), r.add(Y);
    }
  }
  const vt = new ye();
  vt.position.set(2.8, 0.3, 9.6), vt.rotation.y = -0.28;
  const Zt = _(new ge({ color: "#4B322D", roughness: 0.9 })), kt = new ot(m(new he(0.18, 1.55, 0.16)), Zt);
  kt.position.set(0, 0.78, -0.14), vt.add(kt);
  const oe = f(
    pn(512, 256, (T, B, W) => {
      T.fillStyle = "#2B1B2E", T.fillRect(0, 0, B, W), T.strokeStyle = "#C6B5FF", T.lineWidth = 8, T.strokeRect(10, 10, B - 20, W - 20), T.fillStyle = "#E8F4FF", T.font = "600 32px Georgia, serif", T.textAlign = "center", T.fillText("Welcome to the world", B / 2, 108), T.fillStyle = "#6CF5FF", T.fillText("behind my eyes.", B / 2, 162);
    })
  ), D = new ot(
    m(new he(2.85, 1.28, 0.14)),
    _(new ge({ map: oe, emissive: "#6CF5FF", emissiveMap: oe, emissiveIntensity: 0.24, roughness: 0.72 }))
  );
  D.position.set(0, 1.98, 0), vt.add(D), r.add(vt);
  const ct = new ye();
  ct.position.set(0, 0.25, -2.2);
  const X = _(
    new ge({ color: "#3F306E", emissive: "#281C54", emissiveIntensity: 0.52, roughness: 0.82 })
  ), j = new ps([
    new w(0, -0.5, 0),
    new w(0.35, 2.8, 0.25),
    new w(-0.25, 6.2, -0.15),
    new w(0.15, 8.6, 0.08)
  ]), _t = new ot(m(new Bi(j, 18, 1.28, 12, !1)), X);
  _t.castShadow = t === "high", ct.add(_t), l.push({ x: 0, z: -2.2, radius: 1.65, minY: 0, maxY: 12 });
  for (let T = 0; T < 6; T++) {
    const B = T / 6 * Math.PI * 2, W = new ps([
      new w(Math.cos(B) * 0.85, 1.35, Math.sin(B) * 0.85),
      new w(Math.cos(B) * 3, 0.35, Math.sin(B) * 3),
      new w(Math.cos(B) * 4.8, -0.45, Math.sin(B) * 4.8)
    ]);
    ct.add(new ot(m(new Bi(W, 10, 0.38, 8, !1)), X));
    const tt = new ps([
      new w(Math.cos(B) * 0.35, 6.8, Math.sin(B) * 0.35),
      new w(Math.cos(B) * 3.1, 8.4 + T % 2 * 0.9, Math.sin(B) * 3.1),
      new w(Math.cos(B) * 5.2, 9.6 + T % 3 * 0.6, Math.sin(B) * 5.2)
    ]);
    ct.add(new ot(m(new Bi(tt, 10, 0.28, 7, !1)), X));
  }
  for (let T = 0; T < 5; T++) {
    const B = T / 5 * Math.PI * 2, W = new Fi(
      _(new ni({ map: T % 2 ? C : F, transparent: !0, opacity: 0.42, depthWrite: !1, blending: 2 }))
    );
    W.position.set(Math.cos(B) * 3.2, 9.8 + T % 2 * 1.1, Math.sin(B) * 3.2), W.scale.set(9.5, 6.5, 1), ct.add(W);
  }
  const mt = t === "low" ? 180 : t === "medium" ? 320 : 460, Gt = m(new La(1.05, 1)), xe = _(
    new ge({
      color: "#C6B5FF",
      emissive: "#8E68F5",
      emissiveIntensity: 0.45,
      roughness: 0.55,
      transparent: !0,
      opacity: 0.88
    })
  ), Me = new oa(Gt, xe, mt), Ot = new Te(), Ue = new St(), Qe = ["#C6B5FF", "#FF9EDB", "#6CF5FF", "#997BFF"];
  for (let T = 0; T < mt; T++) {
    const B = Math.random() * Math.PI * 2, W = Math.pow(Math.random(), 0.68) * 9.2, tt = 7.9 + Math.cos(W / 9.5 * Math.PI * 0.5) * 4.8 + (Math.random() - 0.5) * 2.1;
    Ot.position.set(Math.cos(B) * W, tt, Math.sin(B) * W);
    const nt = 0.68 + Math.random() * 1.05;
    Ot.scale.set(nt * 1.32, nt * 0.82, nt), Ot.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), Ot.updateMatrix(), Me.setMatrixAt(T, Ot.matrix), Ue.set(Qe[T % Qe.length]), Me.setColorAt(T, Ue);
  }
  Me.instanceMatrix.needsUpdate = !0, Me.instanceColor && (Me.instanceColor.needsUpdate = !0), ct.add(Me);
  const Xi = new dr("#C6B5FF", 2.8, 30, 1.4);
  Xi.position.set(0, 6.2, 1.5), ct.add(Xi), r.add(ct), c.push({
    id: "origin-tree",
    label: "The Ancient Tree",
    prompt: "Commune with The Origin",
    x: 0,
    y: 1.8,
    z: 1.6,
    radius: 6.2,
    type: "origin-tree",
    active: !0
  });
  const Pn = new ye();
  Pn.position.set(-10.5, 0.3, -1.5), Pn.rotation.y = 0.85;
  const dn = new ot(m(new he(3.8, 5.2, 0.32)), k);
  dn.position.y = 2.6, Pn.add(dn);
  const qi = f(
    pn(512, 768, (T, B, W) => {
      const tt = T.createLinearGradient(0, 0, 0, W);
      tt.addColorStop(0, "#16081F"), tt.addColorStop(0.36, "#6E1E52"), tt.addColorStop(0.68, "#EC8B49"), tt.addColorStop(1, "#260E1F"), T.fillStyle = tt, T.fillRect(0, 0, B, W);
      const nt = T.createRadialGradient(B / 2, W * 0.44, 24, B / 2, W * 0.44, 155);
      nt.addColorStop(0, "#FFF6D6"), nt.addColorStop(0.35, "rgba(255,190,115,0.68)"), nt.addColorStop(1, "rgba(236,139,73,0)"), T.fillStyle = nt, T.beginPath(), T.arc(B / 2, W * 0.44, 155, 0, Math.PI * 2), T.fill(), T.fillStyle = "#FFE8B6", T.beginPath(), T.arc(B / 2, W * 0.44, 56, 0, Math.PI * 2), T.fill(), T.fillStyle = "#1E081B", T.fillRect(0, W * 0.68, B, W * 0.32), T.fillStyle = "rgba(255,196,120,0.28)";
      for (let Mt = 0; Mt < 8; Mt++)
        T.fillRect(B * 0.25 + Mt * 8, W * 0.72 + Mt * 24, B * 0.5 - Mt * 16, 4);
      T.strokeStyle = "rgba(255,214,158,0.45)", T.lineWidth = 4, T.beginPath(), T.arc(B / 2, W * 0.68, 92, Math.PI, 0), T.stroke();
    })
  ), Yi = new ot(
    m(new nn(3.25, 4.6)),
    _(new _e({ map: qi }))
  );
  Yi.position.set(0, 2.6, 0.18), Pn.add(Yi), r.add(Pn), c.push({
    id: "alt-mirror",
    label: "The Inverse Mirror",
    prompt: "Peer into the alternate sky",
    x: -10.5,
    y: 1.8,
    z: -1.5,
    radius: 4.5,
    type: "mirror",
    active: !0
  }), pt(
    { id: "archive", label: "The Archive", subtitle: "Projects & Portals", x: -42, y: 3.5, z: -24, radius: 16.5, color: "#7654FF" },
    15,
    2.4
  ), Lt("br-origin-archive", -18.5, 0.25, -8.5, -28.5, 3.7, -18.5, 4, 3.6);
  const $i = s?.projects ?? [], oi = new Ep();
  $i.forEach((T, B) => {
    const W = Math.max($i.length - 1, 1), tt = Math.PI * 0.16 + B / W * Math.PI * 0.68, nt = -42 - Math.cos(tt) * 9.8, Mt = -24 - Math.sin(tt) * 9.2, Y = 5.8 + B % 2 * 0.45, It = new ye();
    It.position.set(nt, Y, Mt), It.lookAt(-42, Y, -24);
    const ie = T.accent || "#6CF5FF", Xe = new ot(
      m(new he(5.6, 3.6, 0.28)),
      _(new ge({ color: "#14172B", emissive: ie, emissiveIntensity: 0.3, roughness: 0.3, metalness: 0.78 }))
    );
    It.add(Xe);
    const Ke = _(new _e({ color: "#1E2144" })), qe = T.desktopWebp || T.desktopFallback;
    if (qe) {
      const Be = qe.startsWith("http") ? qe : `${i}${qe}`;
      oi.load(
        Be,
        (tn) => {
          tn.colorSpace = Ye, Ke.map = tn, Ke.color.set("#FFFFFF"), Ke.needsUpdate = !0, h.push(tn);
        },
        void 0,
        () => {
        }
      );
    }
    const Sn = new ot(m(new nn(5.1, 3.1)), Ke);
    Sn.position.z = 0.16, It.add(Sn);
    const pi = f(
      pn(512, 96, (Be, tn, Ns) => {
        Be.fillStyle = "#0B0F26", Be.fillRect(0, 0, tn, Ns), Be.strokeStyle = ie, Be.lineWidth = 5, Be.strokeRect(4, 4, tn - 8, Ns - 8), Be.fillStyle = "#FFFFFF", Be.font = '700 34px "Space Grotesk", sans-serif', Be.textAlign = "center", Be.fillText(T.title, tn / 2, 58);
      })
    ), qn = new ot(
      m(new nn(3.8, 0.72)),
      _(new _e({ map: pi }))
    );
    qn.position.set(0, -2.35, 0.16), It.add(qn);
    const mi = new ot(m(new cn(0.35, 0.85, 2.2, 8)), k);
    mi.position.set(0, -1.6, -0.35), It.add(mi), r.add(It), c.push({
      id: `proj-${T.id}`,
      label: T.title,
      prompt: `Inspect ${T.title}`,
      x: nt,
      y: 4.5,
      z: Mt,
      radius: 4.8,
      type: "project",
      payload: { project: T },
      active: !0
    });
  }), pt(
    { id: "archive-spire", label: "Archive Spire", subtitle: "High Pedestal", x: -49, y: 7.4, z: -36.5, radius: 3.4, color: "#FF9EDB" },
    9,
    4.1
  ), Lt("br-archive-spire", -46, 3.8, -31.5, -48.5, 7.5, -35.2, 3, 2.4), pt(
    { id: "workshop", label: "The Workshop", subtitle: "Creative Laboratory", x: 40, y: 2.5, z: -22, radius: 16, color: "#6CF5FF" },
    15,
    3.7
  ), Lt("br-origin-workshop", 18.5, 0.25, -8.5, 27.5, 2.7, -17.5, 4, 3.6);
  const Es = f(
    pn(512, 320, (T, B, W) => {
      T.fillStyle = "#090D24", T.fillRect(0, 0, B, W), T.strokeStyle = "#6CF5FF", T.lineWidth = 4, T.strokeRect(8, 8, B - 16, W - 16);
      const tt = ["#6CF5FF", "#C6B5FF", "#FF9EDB", "#63FF28"];
      for (let nt = 0; nt < 11; nt++)
        T.fillStyle = tt[nt % tt.length], T.globalAlpha = 0.72, T.fillRect(30 + nt % 3 * 20, 40 + nt * 22, 90 + Math.sin(nt * 2.1) * 65 + 140, 8);
      T.globalAlpha = 1;
    })
  );
  [-4.4, 0, 4.4].forEach((T, B) => {
    const W = new ot(
      m(new he(3.8, 2.25, 0.14)),
      _(new _e({ map: Es }))
    );
    W.position.set(40 + T, 5.4 + (B === 1 ? 0.55 : 0), -25.2 + Math.abs(T) * 0.28), W.rotation.y = -T * 0.08, r.add(W);
  });
  const Vn = f(
    pn(512, 192, (T, B, W) => {
      T.fillStyle = "#12152B", T.fillRect(0, 0, B, W);
      for (let tt = 0; tt < 5; tt++)
        for (let nt = 0; nt < 14; nt++)
          T.fillStyle = (tt + nt) % 7 === 0 ? "#6CF5FF" : (tt + nt) % 5 === 0 ? "#FF9EDB" : "#3A3472", T.fillRect(20 + nt * 34, 22 + tt * 30, 26, 22);
    })
  ), li = new ot(
    m(new he(5.2, 0.22, 1.9)),
    _(new ge({ map: Vn, emissive: "#7654FF", emissiveMap: Vn, emissiveIntensity: 0.65, roughness: 0.4 }))
  );
  li.position.set(40, 3.85, -21.8), li.rotation.x = 0.28, r.add(li);
  const Ki = (s?.techStack ?? [
    { id: "react", name: "React", role: "UI" },
    { id: "ts", name: "TS", role: "Types" },
    { id: "css", name: "CSS3", role: "Motion" },
    { id: "js", name: "JS", role: "Core" },
    { id: "vite", name: "Vite", role: "Build" },
    { id: "git", name: "Git", role: "Ship" }
  ]).slice(0, 6), ci = new ye();
  ci.position.set(40, 7.6, -22), Ki.forEach((T, B) => {
    const W = B / Ki.length * Math.PI * 2, tt = f(
      pn(256, 128, (Mt, Y, It) => {
        Mt.fillStyle = "#0D102A", Mt.fillRect(0, 0, Y, It), Mt.strokeStyle = B % 2 ? "#FF9EDB" : "#6CF5FF", Mt.lineWidth = 6, Mt.strokeRect(4, 4, Y - 8, It - 8), Mt.fillStyle = "#FFFFFF", Mt.font = '700 38px "Space Grotesk", sans-serif', Mt.textAlign = "center", Mt.fillText(T.name, Y / 2, 76);
      })
    ), nt = new ot(
      m(new he(2.1, 1.05, 0.14)),
      _(new _e({ map: tt }))
    );
    nt.position.set(Math.cos(W) * 6.5, Math.sin(W * 2) * 0.9, Math.sin(W) * 6.5), nt.lookAt(0, 0, 0), ci.add(nt);
  }), r.add(ci), c.push({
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
  const Ln = new ye();
  Ln.position.set(52.2, 6.8, -26.5), Ln.rotation.y = -0.78;
  const yr = f(
    pn(512, 512, (T, B, W) => {
      const tt = B / 2, nt = W / 2;
      T.fillStyle = "#120D2A", T.beginPath(), T.arc(tt, nt, 240, 0, Math.PI * 2), T.fill(), T.strokeStyle = "#C6B5FF", T.lineWidth = 14, T.stroke(), T.fillStyle = "#E8F4FF", T.font = "700 34px Georgia, serif", T.textAlign = "center", T.textBaseline = "middle", ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((Y, It) => {
        const ie = It / 12 * Math.PI * 2 - Math.PI / 2;
        T.fillText(Y, tt + Math.cos(ie) * 185, nt + Math.sin(ie) * 185);
      });
    })
  ), y = new ot(
    m(new vs(2.6, 36)),
    _(new _e({ map: yr, side: 2 }))
  );
  Ln.add(y);
  const N = new ot(
    m(new si(2.65, 0.14, 12, 42)),
    _(new ge({ color: "#E9C46A", emissive: "#9B7BFF", emissiveIntensity: 0.4, metalness: 0.85, roughness: 0.25 }))
  );
  Ln.add(N);
  const V = _(new _e({ color: "#FF9EDB" })), G = new ot(m(new he(0.11, 1.9, 0.06)), V);
  G.geometry.translate(0, 0.8, 0), G.position.z = 0.08;
  const I = new ot(m(new he(0.14, 1.25, 0.06)), L);
  I.geometry.translate(0, 0.5, 0), I.position.z = 0.1, Ln.add(G, I), r.add(Ln), c.push({
    id: "backwards-clock",
    label: "Chrono-Reverse Dial",
    prompt: "Observe the backwards clock",
    x: 52.2,
    y: 4.5,
    z: -26.5,
    radius: 5.8,
    type: "clock",
    active: !0
  }), pt(
    { id: "workshop-spire", label: "Clock Spire", subtitle: "Floating Shard", x: 54.5, y: 4.8, z: -26.5, radius: 3.1, color: "#E9C46A" },
    8,
    5.2
  ), Lt("br-workshop-spire", 49.5, 2.8, -24.5, 53.5, 4.9, -26, 2, 2.6), pt(
    { id: "wishing-well", label: "The Wishing Well", subtitle: "Send a Message to the Sky", x: 0, y: 1.5, z: -56, radius: 14, color: "#FF9EDB" },
    14,
    6.3
  ), Lt("br-origin-well", 0, 0.25, -20.2, 0, 1.7, -43, 5, 3.6);
  const it = new ye();
  it.position.set(0, 1.85, -56);
  const gt = new ot(
    m(new cn(2.6, 2.95, 1.6, 16, 1, !0)),
    _(new ge({ color: "#393268", roughness: 0.85, side: 2 }))
  );
  gt.position.y = 0.8, it.add(gt);
  const Tt = new ot(m(new si(2.65, 0.34, 10, 24)), M);
  Tt.rotation.x = Math.PI / 2, Tt.position.y = 1.62, it.add(Tt);
  const Et = new ot(
    m(new vs(2.48, 28)),
    _(new _e({ color: "#6CF5FF", transparent: !0, opacity: 0.88 }))
  );
  Et.rotation.x = -Math.PI / 2, Et.position.y = 1.48, it.add(Et), [-2.5, 2.5].forEach((T) => {
    const B = new ot(m(new cn(0.24, 0.28, 3.8, 8)), M);
    B.position.set(T, 3.3, 0), it.add(B);
  });
  const Nt = new ot(m(new zi(4.1, 2.1, 6)), k);
  Nt.position.y = 5.6, it.add(Nt);
  const zt = new dr("#6CF5FF", 3, 20, 1.5);
  zt.position.y = 2.6, it.add(zt), r.add(it), l.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 }), c.push({
    id: "wishing-well",
    label: "The Wishing Well",
    prompt: "Leave a wish (Email / Brief)",
    x: 0,
    y: 2.8,
    z: -56,
    radius: 5.5,
    type: "wishing-well",
    active: !0
  }), pt(
    { id: "waterfall-ledge", label: "Misty Waterfall", subtitle: "Something Hides Behind It", x: -24, y: 2, z: -48, radius: 9.2, color: "#6CF5FF" },
    12,
    7.8
  ), Lt("br-origin-wf", -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3);
  const bt = new ot(m(new nn(8.8, 31)), x);
  bt.position.set(-24, -1.8, -50.2), r.add(bt);
  const Jt = new ot(m(new nn(7.2, 31)), x);
  Jt.position.set(-24, -1.8, -51.4), Jt.rotation.y = 0.25, r.add(Jt);
  const re = new Fi(
    _(new ni({ map: R, transparent: !0, opacity: 0.45, depthWrite: !1 }))
  );
  re.position.set(-24, -12.5, -49.5), re.scale.set(22, 16, 1), r.add(re), pt(
    { id: "hidden-grotto", label: "Hidden Grotto", subtitle: "Behind the Waterfall", x: -24, y: 2.1, z: -57.5, radius: 5.5, color: "#FF9EDB" },
    10,
    8.5
  ), Ft("wf-pass", -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, !0, "#2C3166");
  const ce = new dr("#FF9EDB", 2.4, 15);
  ce.position.set(-24, 4.2, -57.5), r.add(ce), pt(
    { id: "unknown", label: "The Unknown", subtitle: "Sanctuary Behind the Mist", x: 0, y: 9.5, z: -108, radius: 17, color: "#C6B5FF" },
    20,
    9.2
  ), Lt("br-well-unknown", 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);
  const Ae = [];
  for (let T = 0; T < 6; T++) {
    const B = T / 6, W = (T + 0.85) / 6, tt = -32 + 22 * B, nt = 4 + 5.7 * B, Mt = -37 - 58 * B, Y = -32 + 22 * W, It = 4 + 5.7 * W, ie = -37 - 58 * W, Xe = Ft(`quantum-${T}`, tt, nt, Mt, Y, It, ie, 3, !1, "#A78BFA");
    Ae.push({ ...Xe, visibleAlpha: 0 });
  }
  const qt = new ye();
  qt.position.set(0, 9.8, -108.5);
  const At = _(
    new ge({ color: "#26214D", emissive: "#19123B", emissiveIntensity: 0.4, roughness: 0.65, metalness: 0.35 })
  ), $e = new ot(m(new he(1.5, 9.2, 1.6)), At);
  $e.position.set(-3.6, 4.6, 0);
  const Qt = $e.clone();
  Qt.position.x = 3.6;
  const We = new ot(m(new he(9.8, 1.85, 2)), At);
  We.position.set(0, 9.2, 0);
  const fn = new ot(m(new he(0.16, 8.6, 0.16)), L);
  fn.position.set(-2.85, 4.5, 0.82);
  const Ne = fn.clone();
  Ne.position.x = 2.85, qt.add($e, Qt, We, fn, Ne), [-5.6, 5.6].forEach((T) => {
    const B = new ot(m(new cn(0.38, 0.56, 2.1, 8)), At);
    B.position.set(T, 1.05, 1.5);
    const W = new ot(m(new mn(0.38, 0)), _(new _e({ color: "#FF9EDB" })));
    W.position.set(T, 2.55, 1.5), qt.add(B, W);
  });
  const Dn = _(
    new ge({ color: "#231A4E", emissive: "#5838C4", emissiveIntensity: 0.32, roughness: 0.42, metalness: 0.62 })
  ), te = new ot(m(new he(2.85, 8.2, 0.55)), Dn);
  te.position.set(-1.44, 4.1, 0);
  const Ce = new ot(m(new he(2.85, 8.2, 0.55)), Dn);
  Ce.position.set(1.44, 4.1, 0), qt.add(te, Ce);
  const Mn = [];
  for (let T = 0; T < 5; T++) {
    const B = (T - 2) * 0.38 + Math.PI * 0.5, W = new ot(
      m(new mn(0.42, 0)),
      _(new ge({ color: "#272947", emissive: "#6CF5FF", emissiveIntensity: e.length > T ? 1.8 : 0.08, roughness: 0.2 }))
    );
    W.position.set(Math.cos(B) * 3.8, 7.6 + Math.sin(B) * 2.1, 0.95), qt.add(W), Mn.push(W);
  }
  const Re = new dr("#7654FF", n ? 4.5 : 1.6, 32);
  Re.position.set(0, 5.2, 3.2), qt.add(Re), r.add(qt);
  const rn = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  n || l.push(rn), c.push({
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
  const De = new ye();
  De.position.set(0, 9.8, -118);
  const Hn = new ot(
    m(new mn(1.75, 0)),
    _(new ge({ color: "#E8F4FF", emissive: "#FF9EDB", emissiveIntensity: 1.5, roughness: 0.08, metalness: 0.9 }))
  );
  Hn.position.y = 3.8, De.add(Hn);
  const bs = new ot(m(new si(3.2, 0.09, 10, 48)), L);
  bs.position.y = 3.8;
  const ws = new ot(
    m(new si(4, 0.07, 10, 48)),
    _(new _e({ color: "#FF9EDB" }))
  );
  ws.position.y = 3.8, ws.rotation.x = Math.PI * 0.4, De.add(bs, ws), De.visible = n, r.add(De), c.push({
    id: "sanctuary-core",
    label: "Crown of the Lucid Mind",
    prompt: "Awaken the Secret Sanctuary",
    x: 0,
    y: 11.4,
    z: -116,
    radius: 5.2,
    type: "sanctuary-core",
    active: n
  }), pt(
    { id: "astronaut-ledge", label: "Outer Drift Ledge", subtitle: "Quiet Orbit", x: 46, y: 4.5, z: -2, radius: 5.2, color: "#6CF5FF" },
    10,
    10.4
  ), Lt("br-workshop-astro", 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);
  const hi = new ye();
  hi.position.set(46.8, 7.6, -1.8);
  const As = _(new ge({ color: "#DCE3F5", roughness: 0.45, metalness: 0.25 })), Ll = new ot(m(new _s(0.55, 0.9, 6, 12)), As), Ia = new ot(m(new Cn(0.52, 16, 14)), As);
  Ia.position.y = 1.08;
  const Sr = new ot(
    m(new Cn(0.42, 20, 16)),
    _(new ge({ color: "#0B244F", emissive: "#6CF5FF", emissiveIntensity: 0.72, roughness: 0.08, metalness: 0.94 }))
  );
  Sr.position.set(0, 1.09, 0.28), Sr.scale.set(0.95, 0.78, 0.82);
  const Ua = new ot(m(new he(0.75, 0.95, 0.42)), k);
  Ua.position.set(0, 0.15, -0.58);
  const Cs = new ot(m(new _s(0.18, 0.65, 5, 8)), As);
  Cs.position.set(-0.26, -0.95, 0.1), Cs.rotation.x = 0.25;
  const Tr = Cs.clone();
  Tr.position.x = 0.26, Tr.rotation.x = -0.18;
  const Rs = new ot(m(new _s(0.15, 0.58, 5, 8)), As);
  Rs.position.set(-0.72, 0.28, 0.18), Rs.rotation.z = 0.62;
  const Er = Rs.clone();
  Er.position.x = 0.72, Er.rotation.z = -0.45;
  const Dl = new ps([
    new w(-0.32, 0.2, -0.75),
    new w(-1.4, -0.4, -1.6),
    new w(-2.6, 0.6, -2.5),
    new w(-3.8, -0.2, -3.2)
  ]), Fl = new ot(
    m(new Bi(Dl, 16, 0.04, 6, !1)),
    _(new _e({ color: "#6CF5FF", transparent: !0, opacity: 0.72 }))
  );
  hi.add(Ll, Ia, Sr, Ua, Cs, Tr, Rs, Er, Fl), r.add(hi), c.push({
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
  const yn = [
    new w(14.2, 0.35, 6.2),
    new w(-15.5, 0.35, 7.4),
    new w(31, 2.8, -14.5)
  ], Fn = new ye();
  Fn.position.copy(yn[0]), Fn.rotation.y = -0.85;
  const Na = new ot(
    m(new he(2.35, 3.8, 0.26)),
    _(new ge({ color: "#E8F4FF", emissive: "#FF9EDB", emissiveIntensity: 0.45, roughness: 0.45 }))
  );
  Na.position.y = 1.9;
  const Ba = new ot(
    m(new he(1.75, 3.3, 0.3)),
    _(new ge({ color: "#1F1347", emissive: "#7654FF", emissiveIntensity: 0.6, roughness: 0.3 }))
  );
  Ba.position.y = 1.85, Fn.add(Na, Ba), r.add(Fn);
  const Zi = {
    id: "shifting-door",
    label: "The Restless Door",
    prompt: "Step closer to the shifting door",
    x: yn[0].x,
    y: yn[0].y + 1.5,
    z: yn[0].z,
    radius: 4,
    type: "shifting-door",
    active: !0
  };
  c.push(Zi);
  const Il = [
    { id: "frag-origin", x: -3.2, y: 1.85, z: -3.8 },
    { id: "frag-archive", x: -49, y: 9.2, z: -36.5 },
    { id: "frag-waterfall", x: -24, y: 3.9, z: -57.5 },
    { id: "frag-workshop", x: 54.5, y: 6.7, z: -26.5 },
    { id: "frag-astronaut", x: 46, y: 6.3, z: -3.4 }
  ], Ji = /* @__PURE__ */ new Map();
  Il.forEach((T) => {
    const B = e.includes(T.id), W = new ye();
    W.position.set(T.x, T.y, T.z), W.visible = !B;
    const tt = new ot(
      m(new mn(0.56, 1)),
      _(new ge({ color: "#6CF5FF", emissive: "#53FC96", emissiveIntensity: 1.8, roughness: 0.08, metalness: 0.88 }))
    );
    tt.scale.set(0.75, 1.25, 0.75);
    const nt = new ot(
      m(new si(0.95, 0.045, 8, 32)),
      _(new _e({ color: "#FF9EDB" }))
    ), Mt = new Fi(
      _(new ni({ map: R, transparent: !0, opacity: 0.78, depthWrite: !1, blending: 2 }))
    );
    Mt.scale.set(3.2, 3.2, 1), W.add(tt, nt, Mt), r.add(W), Ji.set(T.id, { id: T.id, group: W, ring: nt, baseY: T.y, collected: B }), c.push({
      id: T.id,
      label: xs[T.id]?.name ?? "Iris Fragment",
      prompt: `Collect ${xs[T.id]?.name ?? "Iris Fragment"}`,
      x: T.x,
      y: T.y,
      z: T.z,
      radius: 3.4,
      type: "fragment",
      payload: { fragmentId: T.id },
      active: !B
    });
  });
  const Oa = [];
  for (let T = 0; T < 42; T++) {
    const B = T / 42 * Math.PI * 2 + T * 0.4, W = 36 + Math.random() * 82;
    let tt = Math.cos(B) * W, nt = -34 + Math.sin(B) * W;
    Math.abs(tt + 24) < 12 && nt > -62 && nt < -28 && (tt += 18);
    const Mt = -6 + Math.random() * 34, Y = new ot(m(new Pa(0.8 + Math.random() * 2.4, 0)), P);
    Y.position.set(tt, Mt, nt), Y.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), r.add(Y), Oa.push({ mesh: Y, baseY: Mt, phase: Math.random() * 6.28 });
  }
  [
    { x: -56, y: 28, z: -74, r: 0.4 },
    { x: 58, y: 31, z: -84, r: -0.5 }
  ].forEach((T) => {
    const B = new ye();
    B.position.set(T.x, T.y, T.z), B.rotation.set(Math.PI, T.r, 0.14);
    for (let tt = -1; tt <= 1; tt += 2) {
      const nt = new ot(m(new he(1.4, 11, 1.4)), M);
      nt.position.set(tt * 4.5, 5.5, 0), B.add(nt);
    }
    const W = new ot(m(new he(12.2, 2.2, 2.4)), M);
    B.add(W), r.add(B);
  });
  for (let T = 0; T < 12; T++) {
    const B = new ot(m(new he(2.6, 0.35, 1.35)), M);
    B.position.set(22 + T * 1.4, 8.5 + T * 1.25, -48 - T * 1.35), B.rotation.y = 0.65, r.add(B);
  }
  const ji = t === "low" ? 1600 : t === "medium" ? 3400 : 6200, Ps = m(new nn(0.11, 0.52, 1, 3));
  Ps.translate(0, 0.26, 0);
  const Ls = Ps.attributes.position;
  for (let T = 0; T < Ls.count; T++) {
    const B = Ls.getY(T);
    Ls.setX(T, Ls.getX(T) * (1 - B / 0.52 * 0.84));
  }
  const za = new Float32Array(ji);
  for (let T = 0; T < ji; T++) za[T] = Math.random();
  Ps.setAttribute("aSeed", new va(za, 1));
  const Ds = new oa(Ps, E, ji);
  let br = 0;
  const Fs = a.filter((T) => ["origin", "archive", "workshop", "wishing-well", "unknown"].includes(T.id)), Ul = Math.floor(ji / Fs.length);
  Fs.forEach((T) => {
    for (let B = 0; B < Ul && br < ji; B++) {
      const W = Math.random() * Math.PI * 2, tt = Math.sqrt(Math.random()) * (T.radius - 1.4), nt = T.x + Math.cos(W) * tt, Mt = T.z + Math.sin(W) * tt, Y = tt / T.radius, It = T.y + Math.cos(Y * Math.PI * 0.5) * 0.35;
      Ot.position.set(nt, It, Mt), Ot.rotation.set(0, Math.random() * Math.PI, 0);
      const ie = 0.72 + Math.random() * 0.75;
      Ot.scale.set(ie, ie, ie), Ot.updateMatrix(), Ds.setMatrixAt(br++, Ot.matrix);
    }
  }), Ds.count = br, Ds.instanceMatrix.needsUpdate = !0, r.add(Ds);
  const wr = t === "low" ? 60 : t === "medium" ? 120 : 180, Nl = m(new mn(0.18, 0)), Bl = _(new _e({ color: "#FFFFFF" })), Wn = new oa(Nl, Bl, wr);
  let Qi = 0;
  Fs.forEach((T) => {
    const B = Math.floor(wr / Fs.length);
    for (let W = 0; W < B && Qi < wr; W++) {
      const tt = Math.random() * Math.PI * 2, nt = 2 + Math.sqrt(Math.random()) * (T.radius - 3), Mt = nt / T.radius;
      Ot.position.set(T.x + Math.cos(tt) * nt, T.y + Math.cos(Mt * Math.PI * 0.5) * 0.35 + 0.36, T.z + Math.sin(tt) * nt), Ot.scale.set(1, 0.75, 1), Ot.updateMatrix(), Wn.setMatrixAt(Qi, Ot.matrix), Ue.set(W % 3 === 0 ? "#FF9EDB" : W % 2 === 0 ? "#6CF5FF" : "#C6B5FF"), Wn.setColorAt(Qi, Ue), Qi++;
    }
  }), Wn.count = Qi, Wn.instanceMatrix.needsUpdate = !0, Wn.instanceColor && (Wn.instanceColor.needsUpdate = !0), r.add(Wn);
  const ka = [], Ga = m(new nn(0.28, 0.22)), Va = t === "low" ? 16 : 34;
  for (let T = 0; T < Va; T++) {
    const B = new ye(), W = _(
      new _e({ color: T % 2 ? "#6CF5FF" : "#FF9EDB", side: 2, transparent: !0, opacity: 0.9 })
    ), tt = new ot(Ga, W);
    tt.position.x = -0.14;
    const nt = new ot(Ga, W);
    nt.position.x = 0.14, B.add(tt, nt);
    const Mt = new w((Math.random() - 0.5) * 28, 1.8 + Math.random() * 4.5, -2 + (Math.random() - 0.5) * 26);
    T > Va * 0.65 && Mt.set(0 + (Math.random() - 0.5) * 14, 3.2 + Math.random() * 3, -56 + (Math.random() - 0.5) * 14), B.position.copy(Mt), r.add(B), ka.push({ group: B, leftWing: tt, rightWing: nt, origin: Mt, phase: Math.random() * 6.28, speed: 0.4 + Math.random() * 0.5, radius: 2 + Math.random() * 4 });
  }
  const Ar = t === "low" ? 140 : t === "medium" ? 260 : 380, Is = new Float32Array(Ar * 3), Us = new Float32Array(Ar * 3);
  for (let T = 0; T < Ar; T++) {
    Is[T * 3] = (Math.random() - 0.5) * 120, Is[T * 3 + 1] = 1 + Math.random() * 20, Is[T * 3 + 2] = -38 + (Math.random() - 0.5) * 130;
    const B = T % 3 === 0 ? new St("#FF9EDB") : T % 2 === 0 ? new St("#6CF5FF") : new St("#C6B5FF");
    Us[T * 3] = B.r, Us[T * 3 + 1] = B.g, Us[T * 3 + 2] = B.b;
  }
  const Cr = m(new Se());
  Cr.setAttribute("position", new ke(Is, 3)), Cr.setAttribute("color", new ke(Us, 3));
  const Rr = new ca(
    Cr,
    _(new pr({ size: 0.62, map: C, vertexColors: !0, transparent: !0, opacity: 0.82, depthWrite: !1, blending: 2 }))
  );
  r.add(Rr);
  const Ha = [], Ol = (T = 1) => {
    for (let B = 0; B < Math.min(3, Math.max(1, T)); B++) {
      const W = new ot(
        m(new mn(0.45, 0)),
        _(new _e({ color: B % 2 ? "#FF9EDB" : "#E8F4FF" }))
      ), tt = new w(0, 3.6, -56), nt = new w((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      W.position.copy(tt), r.add(W), Ha.push({ mesh: W, startPos: tt, targetPos: nt, progress: -B * 0.12, settled: !1 });
    }
  };
  let ui = n ? 1 : 0, Wa = !1, Xn = 0;
  const zl = (T) => {
    const B = Ji.get(T);
    B && (B.collected = !0, B.group.visible = !1);
    const W = c.find((nt) => nt.id === T);
    W && (W.active = !1);
    const tt = Array.from(Ji.values()).filter((nt) => nt.collected).length;
    Mn.forEach((nt, Mt) => {
      const Y = nt.material;
      Y.emissiveIntensity = Mt < tt ? 2.1 : 0.08, Y.color.set(Mt < tt ? "#6CF5FF" : "#272947");
    });
  }, kl = (T = !0) => {
    Wa = !0, De.visible = !0;
    const B = l.indexOf(rn);
    B >= 0 && l.splice(B, 1);
    const W = c.find((nt) => nt.id === "unknown-door");
    W && (W.active = !1);
    const tt = c.find((nt) => nt.id === "sanctuary-core");
    tt && (tt.active = !0), T || (ui = 1, te.position.x = -3.8, Ce.position.x = 3.8, te.visible = !1, Ce.visible = !1), Re.intensity = 5, Re.color.set("#FF9EDB");
  }, di = { group: Fn, interactable: Zi, spotIdx: 0, cooldown: 0 }, Pr = new w(), fi = new w();
  return {
    root: r,
    islands: a,
    slabs: o,
    colliders: l,
    interactables: c,
    grassMat: E,
    skyMat: d,
    oceanMat: b,
    waterfallMat: x,
    fragments: Ji,
    doorSockets: Mn,
    doorLeft: te,
    doorRight: Ce,
    sanctuaryGroup: De,
    quantumSteps: Ae,
    shiftingDoor: di,
    unknownGateLight: Re,
    update: (T, B, W, tt) => {
      d.uniforms.uTime.value = T, b.uniforms.uTime.value = T, x.uniforms.uTime.value = T, E.uniforms.uTime.value = T, E.uniforms.uPlayerPos.value.copy(W), wt.rotation.y = T * 8e-3, Wt.opacity = 0.28 + Math.sin(T * 0.85) * 0.16;
      const nt = Math.sin(T * 0.18);
      Ge.opacity = Math.max(0.06, 0.22 + nt * 0.14), Dt.opacity = Math.max(0.1, 0.34 + nt * 0.22), U.lookAt(W.x, Math.max(4, W.y), W.z);
      for (const Y of O)
        Y.sprite.position.x = Y.baseX + Math.sin(T * 0.045 * Y.speed + Y.phase) * 14;
      for (const Y of ve)
        if (Y.delay -= B, Y.delay <= 0 && Y.timer < 0 && (Y.timer = 1.6, Y.mesh.position.set(110 + Math.random() * 40, 75 + Math.random() * 40, -135 + Math.random() * 35)), Y.timer >= 0) {
          Y.timer -= B, Y.mesh.position.addScaledVector(Y.vel, B);
          const It = Y.mesh.material;
          It.opacity = Math.sin(Y.timer / 1.6 * Math.PI) * 0.9, Y.timer < 0 && (It.opacity = 0, Y.delay = 6 + Math.random() * 10);
        }
      for (const Y of Oa)
        Y.mesh.position.y = Y.baseY + Math.sin(T * 0.55 + Y.phase) * 0.7, Y.mesh.rotation.y += B * 0.06;
      ci.rotation.y = T * 0.22, G.rotation.z = T * 0.65, I.rotation.z = T * 0.08, hi.position.y = 7.6 + Math.sin(T * 0.75) * 0.65, hi.rotation.z = Math.sin(T * 0.42) * 0.14, hi.rotation.y = -0.85 + Math.sin(T * 0.24) * 0.45, De.visible && (Hn.rotation.y = T * 0.85, Hn.position.y = 3.8 + Math.sin(T * 1.4) * 0.35, bs.rotation.z = T * 0.6, bs.rotation.x = Math.sin(T * 0.4) * 0.4, ws.rotation.y = -T * 0.5), Ji.forEach((Y, It) => {
        if (Y.collected) return;
        const ie = It.length;
        Y.group.position.y = Y.baseY + Math.sin(T * 2.1 + ie) * 0.26, Y.group.rotation.y = T * 1.15, Y.ring.rotation.x = T * 1.6;
      });
      for (const Y of ka) {
        const It = T * Y.speed + Y.phase;
        Y.group.position.set(
          Y.origin.x + Math.cos(It) * Y.radius,
          Y.origin.y + Math.sin(It * 1.8) * 0.8,
          Y.origin.z + Math.sin(It * 0.7) * Y.radius
        ), Y.group.rotation.y = -It;
        const ie = Math.sin(T * 14 + Y.phase) * 0.95;
        Y.leftWing.rotation.y = ie, Y.rightWing.rotation.y = -ie;
      }
      Rr.position.y = Math.sin(T * 0.4) * 0.8, Rr.rotation.y = T * 0.015, Pr.set(-Math.sin(tt), 0, -Math.cos(tt)).normalize();
      for (const Y of Ae) {
        fi.set(Y.slab.cx - W.x, 0, Y.slab.cz - W.z).normalize();
        const It = Pr.dot(fi), ie = Math.hypot(Y.slab.cx - W.x, Y.slab.cz - W.z), Ke = It < 0.35 || ie < 10 ? 1 : 0;
        Y.visibleAlpha += (Ke - Y.visibleAlpha) * Math.min(1, B * 4.5), Y.slab.active = Y.visibleAlpha > 0.3;
        const qe = Y.mesh.material;
        qe.opacity = Y.visibleAlpha, qe.transparent = Y.visibleAlpha < 0.99, Y.mesh.visible = Y.visibleAlpha > 0.03;
      }
      di.cooldown = Math.max(0, di.cooldown - B), fi.set(Fn.position.x - W.x, 0, Fn.position.z - W.z);
      const Mt = fi.length();
      if (Mt > 1 && (fi.divideScalar(Mt), Pr.dot(fi) < -0.35 && di.cooldown <= 0 && Mt < 42 && (Xn = (Xn + 1) % yn.length, Fn.position.copy(yn[Xn]), Zi.x = yn[Xn].x, Zi.y = yn[Xn].y + 1.5, Zi.z = yn[Xn].z, di.spotIdx = Xn, di.cooldown = 8)), Wa && ui < 1) {
        ui = Math.min(1, ui + B * 0.42);
        const Y = 1 - Math.pow(1 - ui, 3);
        te.position.x = -1.44 - Y * 3.1, Ce.position.x = 1.44 + Y * 3.1, ui >= 1 && (te.visible = !1, Ce.visible = !1);
      }
      for (const Y of Ha) {
        if (Y.settled) {
          const Xe = 0.7 + Math.sin(T * 2.5 + Y.targetPos.x) * 0.25;
          Y.mesh.scale.setScalar(Xe);
          continue;
        }
        if (Y.progress += B * 0.24, Y.progress < 0) continue;
        const It = Math.min(1, Y.progress), ie = 1 - Math.pow(1 - It, 2.2);
        Y.mesh.position.lerpVectors(Y.startPos, Y.targetPos, ie), Y.mesh.position.x += Math.sin(It * Math.PI * 3) * (1 - It) * 2.8, It >= 1 && (Y.settled = !0);
      }
    },
    setFragmentCollected: zl,
    unlockUnknownDoor: kl,
    launchWishStar: Ol,
    dispose: () => {
      u.forEach((T) => T.dispose()), p.forEach((T) => T.dispose()), h.forEach((T) => T.dispose());
    }
  };
}
class Zp {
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
  activeInteractable = null;
  rafId = 0;
  disposed = !1;
  startTime = performance.now();
  lastFrameTime = performance.now();
  fpsSamples = [];
  dprScale = 1;
  clockHintTimer = null;
  tmpPos = new w();
  boundKeyDown = (t) => this.onKeyDown(t);
  boundKeyUp = (t) => this.onKeyUp(t);
  boundResize = () => this.onResize();
  boundPointerLockChange = () => this.onPointerLockChange();
  boundMouseMove = (t) => this.onMouseMove(t);
  constructor(t) {
    this.opts = t, this.save = Gp(), this.physics = new zp(), this.audio = new Bp(this.save.muted), this.audio.init(), this.audio.playPortalWhoosh(!1), this.player = {
      x: Ui.x,
      y: Ui.y,
      z: Ui.z,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0,
      // facing -Z toward Ancient Tree
      pitch: 0.06,
      grounded: !0,
      coyoteTimer: 0.15,
      jumpBufferTimer: 0,
      bobPhase: 0,
      movingSpeed: 0,
      respawning: !1
    }, this.scene = new ip(), this.scene.fog = new wa("#160E34", 85e-4), this.camera = new je(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 440), this.camera.rotation.order = "YXZ", this.world = Kp(
      t.config,
      this.save.quality,
      this.save.fragments,
      this.save.secretUnlocked,
      t.assetBase ?? "./"
    ), this.scene.add(this.world.root), this.physics.islands = this.world.islands, this.physics.slabs = this.world.slabs, this.physics.colliders = this.world.colliders, this.ui = new Vp(
      document.body,
      this.world.islands,
      this.save.quality,
      this.save.muted,
      this.save.fragments.length,
      t.assetBase ?? "./",
      {
        onWakeUp: () => this.wakeUp(),
        onToggleMute: () => this.toggleMute(),
        onCycleQuality: () => this.cycleQuality(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (e, n, i) => this.handleWishAction(e, n, i),
        onModalToggle: (e) => {
          e && document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.();
        },
        onRequestLook: () => this.requestPointerLook()
      }
    ), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.renderer = new np({
      canvas: this.ui.canvas,
      antialias: this.save.quality !== "low",
      powerPreference: "high-performance"
    }), this.renderer.toneMapping = 4, this.renderer.toneMappingExposure = 1.08, this.save.quality === "high" && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), this.setupPostProcessing(), this.onResize(), this.bindEvents(), this.ui.revealScene(), this.ui.showZoneBanner(this.world.islands[0] ?? null), this.clockHintTimer = window.setTimeout(() => {
      this.hasMoved || this.ui.showSpawnControlsHint(!0);
    }, 2600), window.__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x,
        y: this.player.y,
        z: this.player.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        fragments: [...this.save.fragments],
        secretUnlocked: this.save.secretUnlocked,
        quality: this.save.quality,
        interactable: this.activeInteractable?.id ?? null
      }),
      teleport: (e, n, i, r = 0, a = 0) => {
        this.player.x = e, this.player.y = n, this.player.z = i, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.yaw = r, this.player.pitch = a;
      },
      collectAll: () => {
        hn.forEach((e) => this.collectFragment(e));
      }
    }, this.lastFrameTime = performance.now(), this.rafId = window.requestAnimationFrame((e) => this.loop(e));
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new Ip(this.renderer);
    t.addPass(new Up(this.scene, this.camera));
    const e = new Gi(
      new lt(window.innerWidth, window.innerHeight),
      this.save.quality === "high" ? 0.28 : 0.2,
      0.42,
      0.84
    );
    t.addPass(e), this.composer = t, this.bloomPass = e;
  }
  getMaxDpr() {
    return this.save.quality === "low" ? 1 : this.save.quality === "medium" ? 1.35 : Math.min(window.devicePixelRatio || 1, 1.85);
  }
  onResize() {
    const t = window.innerWidth, e = Math.max(window.innerHeight, 1), n = Math.max(0.7, this.getMaxDpr() * this.dprScale);
    this.camera.aspect = t / e, this.camera.updateProjectionMatrix(), this.renderer.setPixelRatio(n), this.renderer.setSize(t, e, !1), this.composer && this.composer.setSize(t, e), this.bloomPass && this.bloomPass.setSize(t, e);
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
    t.addEventListener(
      "touchstart",
      (c) => {
        if (this.ui.isModalOpen()) return;
        this.audio.init();
        const h = c.changedTouches[0];
        h && (e = h.identifier, n = h.clientX, i = h.clientY);
      },
      { passive: !0 }
    ), t.addEventListener(
      "touchmove",
      (c) => {
        if (!(e === null || this.ui.isModalOpen()))
          for (let h = 0; h < c.changedTouches.length; h++) {
            const u = c.changedTouches[h];
            if (u.identifier === e) {
              const p = u.clientX - n, f = u.clientY - i;
              n = u.clientX, i = u.clientY, this.player.yaw -= p * 45e-4, this.player.pitch = Math.max(-1.25, Math.min(1.25, this.player.pitch - f * 4e-3)), this.markMoved();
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
            const p = Math.max(-40, Math.min(40, u.clientX - o.x)), f = Math.max(-40, Math.min(40, u.clientY - o.y));
            this.ui.joystickKnob.style.transform = `translate(${p}px, ${f}px)`, this.joyVec.x = p / 40, this.joyVec.y = -f / 40, this.markMoved();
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
    if (!this.ui.isModalOpen()) {
      if (this.pointerLocked)
        this.player.yaw -= t.movementX * 22e-4, this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - t.movementY * 2e-3)), this.markMoved();
      else if (this.isDragging) {
        const e = t.clientX - this.dragX, n = t.clientY - this.dragY;
        this.dragX = t.clientX, this.dragY = t.clientY, this.player.yaw -= e * 42e-4, this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - n * 38e-4)), this.markMoved();
      }
    }
  }
  onKeyDown(t) {
    const e = t.code, n = t.target, i = n && ["INPUT", "TEXTAREA"].includes(n.tagName);
    if (e === "Escape") {
      this.ui.isModalOpen() && this.ui.closeModal();
      return;
    }
    i || (this.keys.add(e), ["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e) && this.markMoved(), e === "KeyE" ? this.triggerInteract() : e === "KeyM" && this.ui.toggleMap());
  }
  onKeyUp(t) {
    this.keys.delete(t.code);
  }
  markMoved() {
    this.hasMoved || (this.hasMoved = !0, this.ui.showSpawnControlsHint(!1), this.audio.init());
  }
  toggleMute() {
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), us(this.save);
  }
  cycleQuality() {
    const t = ["low", "medium", "high"], e = t.indexOf(this.save.quality);
    this.save.quality = t[(e + 1) % t.length], this.dprScale = 1, this.ui.setQuality(this.save.quality), this.setupPostProcessing(), this.onResize(), us(this.save), this.ui.showToast(`Graphics: ${this.save.quality.toUpperCase()}`);
  }
  collectFragment(t) {
    this.save.fragments.includes(t) || (this.save.fragments.push(t), this.world.setFragmentCollected(t), this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.save.fragments.length >= hn.length ? (this.save.secretUnlocked = !0, this.world.unlockUnknownDoor(!0), this.ui.showToast("All 5 Iris Fragments gathered! The Unknown Gate has opened.", 5200)) : this.ui.showToast(`Iris Fragment collected (${this.save.fragments.length} / ${hn.length})`), us(this.save));
  }
  handleWishAction(t, e, n) {
    const i = this.opts.config?.contact?.email ?? "dakshitunoffical@gmail.com", r = `Wish / Enquiry from ${e} (Beyond the Iris)`, a = `Hi Dakshit,

Name: ${e}
Message:
${n}

— Sent from Beyond the Iris (dakshit.xyz)`;
    if (t === "mailto") {
      const o = `mailto:${i}?subject=${encodeURIComponent(r)}&body=${encodeURIComponent(a)}`;
      window.location.href = o, this.ui.showToast("Email draft opened — wish released into the stars.");
    } else
      navigator.clipboard?.writeText(`To: ${i}
Subject: ${r}

${a}`).catch(() => {
      }), this.ui.showToast(`Copied for ${i} — wish released into the stars.`);
    this.save.wishesSent += 1, us(this.save), this.audio.playWishRise(), this.world.launchWishStar(1), this.ui.closeModal();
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
        this.audio.playChime([440, 554.37, 659.25]), this.ui.showWishingWellModal(this.opts.config);
        break;
      case "fragment":
        this.collectFragment(String(t.payload?.fragmentId ?? t.id));
        break;
      case "unknown-door":
        this.audio.playChime([220, 261.63, 329.63]), this.ui.showUnknownDoorModal(this.save.fragments);
        break;
      case "sanctuary-core":
        this.audio.playFragmentUnlock(), this.save.secretSeen = !0, us(this.save), this.ui.showSanctuaryModal(this.opts.config);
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
    if (this.fpsSamples.push(e), this.fpsSamples.length >= 60) {
      const h = this.fpsSamples.reduce((u, p) => u + p, 0) / this.fpsSamples.length;
      this.fpsSamples = [], h > 0.036 && this.dprScale > 0.72 && (this.dprScale = Math.max(0.72, this.dprScale - 0.14), this.onResize());
    }
    if (!this.ui.isModalOpen()) {
      const h = (this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0) - (this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0) + this.joyVec.y, u = (this.keys.has("KeyD") || this.keys.has("ArrowRight") ? 1 : 0) - (this.keys.has("KeyA") || this.keys.has("ArrowLeft") ? 1 : 0) + this.joyVec.x;
      this.physics.step(
        this.player,
        {
          forward: Math.max(-1, Math.min(1, h)),
          right: Math.max(-1, Math.min(1, u)),
          sprint: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchSprint,
          jumpPressed: this.keys.has("Space") || this.touchJump
        },
        e,
        () => {
          this.ui.fadeToDark(), this.ui.showToast("You drifted into the clouds… waking back at The Origin."), window.setTimeout(() => {
            this.player.x = Ui.x, this.player.y = Ui.y, this.player.z = Ui.z, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1, this.ui.revealScene();
          }, 520);
        }
      );
    }
    const i = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(n * 1.1) * 0.025;
    this.camera.position.set(this.player.x, this.player.y + ya + i, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    const r = this.player.movingSpeed > 8.5 ? 74 : 68;
    Math.abs(this.camera.fov - r) > 0.1 && (this.camera.fov += (r - this.camera.fov) * Math.min(1, e * 6), this.camera.updateProjectionMatrix()), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw), this.audio.updateListener(
      this.player.x,
      this.player.y + ya,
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
    this.activeInteractable = l, this.ui.setTargetInteractable(l), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.rafId = window.requestAnimationFrame((h) => this.loop(h));
  }
  wakeUp() {
    this.disposed || (document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.fadeToDark(), window.setTimeout(() => {
      this.dispose(), this.opts.onWakeUp?.();
    }, 680));
  }
  dispose() {
    this.disposed || (this.disposed = !0, window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), this.world.dispose(), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function Qp() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const s = document.createElement("canvas");
    return !!(s.getContext("webgl2") || s.getContext("webgl"));
  } catch {
    return !1;
  }
}
function tm(s) {
  return new Zp(s);
}
export {
  Qp as isWebGLAvailable,
  tm as launchDreamWorld
};
