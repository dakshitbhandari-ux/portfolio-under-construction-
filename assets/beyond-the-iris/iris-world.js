/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const De = "srgb", Ms = "srgb-linear", vo = "linear", Se = "srgb";
const uc = "300 es";
class ys {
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
const Qe = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], jo = Math.PI / 180, Fa = 180 / Math.PI;
function $n() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Qe[i & 255] + Qe[i >> 8 & 255] + Qe[i >> 16 & 255] + Qe[i >> 24 & 255] + "-" + Qe[t & 255] + Qe[t >> 8 & 255] + "-" + Qe[t >> 16 & 15 | 64] + Qe[t >> 24 & 255] + "-" + Qe[e & 63 | 128] + Qe[e >> 8 & 255] + "-" + Qe[e >> 16 & 255] + Qe[e >> 24 & 255] + Qe[n & 255] + Qe[n >> 8 & 255] + Qe[n >> 16 & 255] + Qe[n >> 24 & 255]).toLowerCase();
}
function Xe(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function Tu(i, t) {
  return (i % t + t) % t;
}
function Jo(i, t, e) {
  return (1 - e) * i + e * t;
}
function Fn(i, t) {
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
function we(i, t) {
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
class nt {
  constructor(t = 0, e = 0) {
    nt.prototype.isVector2 = !0, this.x = t, this.y = e;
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
    return Math.acos(Xe(n, -1, 1));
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
class Qt {
  constructor(t, e, n, s, r, o, a, l, c) {
    Qt.prototype.isMatrix3 = !0, this.elements = [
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
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], u = n[7], d = n[2], f = n[5], _ = n[8], g = s[0], p = s[3], m = s[6], w = s[1], M = s[4], x = s[7], U = s[2], C = s[5], D = s[8];
    return r[0] = o * g + a * w + l * U, r[3] = o * p + a * M + l * C, r[6] = o * m + a * x + l * D, r[1] = c * g + h * w + u * U, r[4] = c * p + h * M + u * C, r[7] = c * m + h * x + u * D, r[2] = d * g + f * w + _ * U, r[5] = d * p + f * M + _ * C, r[8] = d * m + f * x + _ * D, this;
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
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = h * o - a * c, d = a * l - h * r, f = c * r - o * l, _ = e * u + n * d + s * f;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const g = 1 / _;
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
    return this.premultiply(Ko.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Ko.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Ko.makeTranslation(t, e)), this;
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
const Ko = /* @__PURE__ */ new Qt();
function Ph(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function nr(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function bu() {
  const i = nr("canvas");
  return i.style.display = "block", i;
}
const dc = {};
function js(i) {
  i in dc || (dc[i] = !0, console.warn(i));
}
function Au(i, t, e) {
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
function Cu(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function Ru(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const he = {
  enabled: !0,
  workingColorSpace: Ms,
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
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === Se && (i.r = Zn(i.r), i.g = Zn(i.g), i.b = Zn(i.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (i.applyMatrix3(this.spaces[t].toXYZ), i.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === Se && (i.r = gs(i.r), i.g = gs(i.g), i.b = gs(i.b))), i;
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
    return i === "" ? vo : this.spaces[i].transfer;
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
function Zn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function gs(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const fc = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], pc = [0.2126, 0.7152, 0.0722], mc = [0.3127, 0.329], gc = /* @__PURE__ */ new Qt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), vc = /* @__PURE__ */ new Qt().set(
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
he.define({
  [Ms]: {
    primaries: fc,
    whitePoint: mc,
    transfer: vo,
    toXYZ: gc,
    fromXYZ: vc,
    luminanceCoefficients: pc,
    workingColorSpaceConfig: { unpackColorSpace: De },
    outputColorSpaceConfig: { drawingBufferColorSpace: De }
  },
  [De]: {
    primaries: fc,
    whitePoint: mc,
    transfer: Se,
    toXYZ: gc,
    fromXYZ: vc,
    luminanceCoefficients: pc,
    outputColorSpaceConfig: { drawingBufferColorSpace: De }
  }
});
let $i;
class Pu {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      $i === void 0 && ($i = nr("canvas")), $i.width = t.width, $i.height = t.height;
      const n = $i.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = $i;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = nr("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let o = 0; o < r.length; o++)
        r[o] = Zn(r[o] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Zn(e[n] / 255) * 255) : e[n] = Zn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Du = 0;
class Dh {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Du++ }), this.uuid = $n(), this.data = t, this.dataReady = !0, this.version = 0;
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
          s[o].isDataTexture ? r.push(Qo(s[o].image)) : r.push(Qo(s[o]));
      } else
        r = Qo(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function Qo(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Pu.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Lu = 0;
class je extends ys {
  constructor(t = je.DEFAULT_IMAGE, e = je.DEFAULT_MAPPING, n = 1001, s = 1001, r = 1006, o = 1008, a = 1023, l = 1009, c = je.DEFAULT_ANISOTROPY, h = "") {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Lu++ }), this.uuid = $n(), this.name = "", this.source = new Dh(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = c, this.format = a, this.internalFormat = null, this.type = l, this.offset = new nt(0, 0), this.repeat = new nt(1, 1), this.center = new nt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Qt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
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
je.DEFAULT_IMAGE = null;
je.DEFAULT_MAPPING = 300;
je.DEFAULT_ANISOTROPY = 1;
class fe {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    fe.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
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
    const l = t.elements, c = l[0], h = l[4], u = l[8], d = l[1], f = l[5], _ = l[9], g = l[2], p = l[6], m = l[10];
    if (Math.abs(h - d) < 0.01 && Math.abs(u - g) < 0.01 && Math.abs(_ - p) < 0.01) {
      if (Math.abs(h + d) < 0.1 && Math.abs(u + g) < 0.1 && Math.abs(_ + p) < 0.1 && Math.abs(c + f + m - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const M = (c + 1) / 2, x = (f + 1) / 2, U = (m + 1) / 2, C = (h + d) / 4, D = (u + g) / 4, L = (_ + p) / 4;
      return M > x && M > U ? M < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(M), s = C / n, r = D / n) : x > U ? x < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(x), n = C / s, r = L / s) : U < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(U), n = D / r, s = L / r), this.set(n, s, r, e), this;
    }
    let w = Math.sqrt((p - _) * (p - _) + (u - g) * (u - g) + (d - h) * (d - h));
    return Math.abs(w) < 1e-3 && (w = 1), this.x = (p - _) / w, this.y = (u - g) / w, this.z = (d - h) / w, this.w = Math.acos((c + f + m - 1) / 2), this;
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
class Fu extends ys {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new fe(0, 0, t, e), this.scissorTest = !1, this.viewport = new fe(0, 0, t, e);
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
    const r = new je(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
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
    return this.texture.source = new Dh(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Sn extends Fu {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class Lh extends je {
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
class Iu extends je {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = 1003, this.minFilter = 1003, this.wrapR = 1001, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class or {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, o, a) {
    let l = n[s + 0], c = n[s + 1], h = n[s + 2], u = n[s + 3];
    const d = r[o + 0], f = r[o + 1], _ = r[o + 2], g = r[o + 3];
    if (a === 0) {
      t[e + 0] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (a === 1) {
      t[e + 0] = d, t[e + 1] = f, t[e + 2] = _, t[e + 3] = g;
      return;
    }
    if (u !== g || l !== d || c !== f || h !== _) {
      let p = 1 - a;
      const m = l * d + c * f + h * _ + u * g, w = m >= 0 ? 1 : -1, M = 1 - m * m;
      if (M > Number.EPSILON) {
        const U = Math.sqrt(M), C = Math.atan2(U, m * w);
        p = Math.sin(p * C) / U, a = Math.sin(a * C) / U;
      }
      const x = a * w;
      if (l = l * p + d * x, c = c * p + f * x, h = h * p + _ * x, u = u * p + g * x, p === 1 - a) {
        const U = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        l *= U, c *= U, h *= U, u *= U;
      }
    }
    t[e] = l, t[e + 1] = c, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, o) {
    const a = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], u = r[o], d = r[o + 1], f = r[o + 2], _ = r[o + 3];
    return t[e] = a * _ + h * u + l * f - c * d, t[e + 1] = l * _ + h * d + c * u - a * f, t[e + 2] = c * _ + h * f + a * d - l * u, t[e + 3] = h * _ - a * u - l * d - c * f, t;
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
    const n = t._x, s = t._y, r = t._z, o = t._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(s / 2), u = a(r / 2), d = l(n / 2), f = l(s / 2), _ = l(r / 2);
    switch (o) {
      case "XYZ":
        this._x = d * h * u + c * f * _, this._y = c * f * u - d * h * _, this._z = c * h * _ + d * f * u, this._w = c * h * u - d * f * _;
        break;
      case "YXZ":
        this._x = d * h * u + c * f * _, this._y = c * f * u - d * h * _, this._z = c * h * _ - d * f * u, this._w = c * h * u + d * f * _;
        break;
      case "ZXY":
        this._x = d * h * u - c * f * _, this._y = c * f * u + d * h * _, this._z = c * h * _ + d * f * u, this._w = c * h * u - d * f * _;
        break;
      case "ZYX":
        this._x = d * h * u - c * f * _, this._y = c * f * u + d * h * _, this._z = c * h * _ - d * f * u, this._w = c * h * u + d * f * _;
        break;
      case "YZX":
        this._x = d * h * u + c * f * _, this._y = c * f * u + d * h * _, this._z = c * h * _ - d * f * u, this._w = c * h * u - d * f * _;
        break;
      case "XZY":
        this._x = d * h * u - c * f * _, this._y = c * f * u - d * h * _, this._z = c * h * _ + d * f * u, this._w = c * h * u + d * f * _;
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
    return 2 * Math.acos(Math.abs(Xe(this.dot(t), -1, 1)));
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
    return this.applyQuaternion(_c.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(_c.setFromAxisAngle(t, e));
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
    return ta.copy(this).projectOnVector(t), this.sub(ta);
  }
  reflect(t) {
    return this.sub(ta.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Xe(n, -1, 1));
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
const ta = /* @__PURE__ */ new b(), _c = /* @__PURE__ */ new or();
class Li {
  constructor(t = new b(1 / 0, 1 / 0, 1 / 0), e = new b(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(wn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(wn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = wn.copy(e).multiplyScalar(0.5);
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
          t.isMesh === !0 ? t.getVertexPosition(o, wn) : wn.fromBufferAttribute(r, o), wn.applyMatrix4(t.matrixWorld), this.expandByPoint(wn);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Rr.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Rr.copy(n.boundingBox)), Rr.applyMatrix4(t.matrixWorld), this.union(Rr);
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
    return this.clampPoint(t.center, wn), wn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(zs), Pr.subVectors(this.max, zs), Zi.subVectors(t.a, zs), ji.subVectors(t.b, zs), Ji.subVectors(t.c, zs), ei.subVectors(ji, Zi), ni.subVectors(Ji, ji), vi.subVectors(Zi, Ji);
    let e = [
      0,
      -ei.z,
      ei.y,
      0,
      -ni.z,
      ni.y,
      0,
      -vi.z,
      vi.y,
      ei.z,
      0,
      -ei.x,
      ni.z,
      0,
      -ni.x,
      vi.z,
      0,
      -vi.x,
      -ei.y,
      ei.x,
      0,
      -ni.y,
      ni.x,
      0,
      -vi.y,
      vi.x,
      0
    ];
    return !ea(e, Zi, ji, Ji, Pr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !ea(e, Zi, ji, Ji, Pr)) ? !1 : (Dr.crossVectors(ei, ni), e = [Dr.x, Dr.y, Dr.z], ea(e, Zi, ji, Ji, Pr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, wn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(wn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (Gn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), Gn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), Gn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), Gn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), Gn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), Gn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), Gn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), Gn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(Gn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const Gn = [
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b(),
  /* @__PURE__ */ new b()
], wn = /* @__PURE__ */ new b(), Rr = /* @__PURE__ */ new Li(), Zi = /* @__PURE__ */ new b(), ji = /* @__PURE__ */ new b(), Ji = /* @__PURE__ */ new b(), ei = /* @__PURE__ */ new b(), ni = /* @__PURE__ */ new b(), vi = /* @__PURE__ */ new b(), zs = /* @__PURE__ */ new b(), Pr = /* @__PURE__ */ new b(), Dr = /* @__PURE__ */ new b(), _i = /* @__PURE__ */ new b();
function ea(i, t, e, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    _i.fromArray(i, r);
    const a = s.x * Math.abs(_i.x) + s.y * Math.abs(_i.y) + s.z * Math.abs(_i.z), l = t.dot(_i), c = e.dot(_i), h = n.dot(_i);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a)
      return !1;
  }
  return !0;
}
const Uu = /* @__PURE__ */ new Li(), Os = /* @__PURE__ */ new b(), na = /* @__PURE__ */ new b();
class Fi {
  constructor(t = new b(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Uu.setFromPoints(t).getCenter(n);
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
    Os.subVectors(t, this.center);
    const e = Os.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Os, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (na.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Os.copy(t.center).add(na)), this.expandByPoint(Os.copy(t.center).sub(na))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Vn = /* @__PURE__ */ new b(), ia = /* @__PURE__ */ new b(), Lr = /* @__PURE__ */ new b(), ii = /* @__PURE__ */ new b(), sa = /* @__PURE__ */ new b(), Fr = /* @__PURE__ */ new b(), ra = /* @__PURE__ */ new b();
class Ga {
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
    return this.origin.copy(this.at(t, Vn)), this;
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
    const e = Vn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (Vn.copy(this.origin).addScaledVector(this.direction, e), Vn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    ia.copy(t).add(e).multiplyScalar(0.5), Lr.copy(e).sub(t).normalize(), ii.copy(this.origin).sub(ia);
    const r = t.distanceTo(e) * 0.5, o = -this.direction.dot(Lr), a = ii.dot(this.direction), l = -ii.dot(Lr), c = ii.lengthSq(), h = Math.abs(1 - o * o);
    let u, d, f, _;
    if (h > 0)
      if (u = o * l - a, d = o * a - l, _ = r * h, u >= 0)
        if (d >= -_)
          if (d <= _) {
            const g = 1 / h;
            u *= g, d *= g, f = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * l) + c;
          } else
            d = r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
        else
          d = -r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
      else
        d <= -_ ? (u = Math.max(0, -(-o * r + a)), d = u > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c) : d <= _ ? (u = 0, d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (u = Math.max(0, -(o * r + a)), d = u > 0 ? r : Math.min(Math.max(-r, -l), r), f = -u * u + d * (d + 2 * l) + c);
    else
      d = o > 0 ? -r : r, u = Math.max(0, -(o * d + a)), f = -u * u + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(ia).addScaledVector(Lr, d), f;
  }
  intersectSphere(t, e) {
    Vn.subVectors(t.center, this.origin);
    const n = Vn.dot(this.direction), s = Vn.dot(Vn) - n * n, r = t.radius * t.radius;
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
    return this.intersectBox(t, Vn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    sa.subVectors(e, t), Fr.subVectors(n, t), ra.crossVectors(sa, Fr);
    let o = this.direction.dot(ra), a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    ii.subVectors(this.origin, t);
    const l = a * this.direction.dot(Fr.crossVectors(ii, Fr));
    if (l < 0)
      return null;
    const c = a * this.direction.dot(sa.cross(ii));
    if (c < 0 || l + c > o)
      return null;
    const h = -a * ii.dot(ra);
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
class ve {
  constructor(t, e, n, s, r, o, a, l, c, h, u, d, f, _, g, p) {
    ve.prototype.isMatrix4 = !0, this.elements = [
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
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, l, c, h, u, d, f, _, g, p);
  }
  set(t, e, n, s, r, o, a, l, c, h, u, d, f, _, g, p) {
    const m = this.elements;
    return m[0] = t, m[4] = e, m[8] = n, m[12] = s, m[1] = r, m[5] = o, m[9] = a, m[13] = l, m[2] = c, m[6] = h, m[10] = u, m[14] = d, m[3] = f, m[7] = _, m[11] = g, m[15] = p, this;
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
    return new ve().fromArray(this.elements);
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
    const e = this.elements, n = t.elements, s = 1 / Ki.setFromMatrixColumn(t, 0).length(), r = 1 / Ki.setFromMatrixColumn(t, 1).length(), o = 1 / Ki.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = o * h, f = o * u, _ = a * h, g = a * u;
      e[0] = l * h, e[4] = -l * u, e[8] = c, e[1] = f + _ * c, e[5] = d - g * c, e[9] = -a * l, e[2] = g - d * c, e[6] = _ + f * c, e[10] = o * l;
    } else if (t.order === "YXZ") {
      const d = l * h, f = l * u, _ = c * h, g = c * u;
      e[0] = d + g * a, e[4] = _ * a - f, e[8] = o * c, e[1] = o * u, e[5] = o * h, e[9] = -a, e[2] = f * a - _, e[6] = g + d * a, e[10] = o * l;
    } else if (t.order === "ZXY") {
      const d = l * h, f = l * u, _ = c * h, g = c * u;
      e[0] = d - g * a, e[4] = -o * u, e[8] = _ + f * a, e[1] = f + _ * a, e[5] = o * h, e[9] = g - d * a, e[2] = -o * c, e[6] = a, e[10] = o * l;
    } else if (t.order === "ZYX") {
      const d = o * h, f = o * u, _ = a * h, g = a * u;
      e[0] = l * h, e[4] = _ * c - f, e[8] = d * c + g, e[1] = l * u, e[5] = g * c + d, e[9] = f * c - _, e[2] = -c, e[6] = a * l, e[10] = o * l;
    } else if (t.order === "YZX") {
      const d = o * l, f = o * c, _ = a * l, g = a * c;
      e[0] = l * h, e[4] = g - d * u, e[8] = _ * u + f, e[1] = u, e[5] = o * h, e[9] = -a * h, e[2] = -c * h, e[6] = f * u + _, e[10] = d - g * u;
    } else if (t.order === "XZY") {
      const d = o * l, f = o * c, _ = a * l, g = a * c;
      e[0] = l * h, e[4] = -u, e[8] = c * h, e[1] = d * u + g, e[5] = o * h, e[9] = f * u - _, e[2] = _ * u - f, e[6] = a * h, e[10] = g * u + d;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Nu, t, Bu);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return un.subVectors(t, e), un.lengthSq() === 0 && (un.z = 1), un.normalize(), si.crossVectors(n, un), si.lengthSq() === 0 && (Math.abs(n.z) === 1 ? un.x += 1e-4 : un.z += 1e-4, un.normalize(), si.crossVectors(n, un)), si.normalize(), Ir.crossVectors(un, si), s[0] = si.x, s[4] = Ir.x, s[8] = un.x, s[1] = si.y, s[5] = Ir.y, s[9] = un.y, s[2] = si.z, s[6] = Ir.z, s[10] = un.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], u = n[5], d = n[9], f = n[13], _ = n[2], g = n[6], p = n[10], m = n[14], w = n[3], M = n[7], x = n[11], U = n[15], C = s[0], D = s[4], L = s[8], T = s[12], S = s[1], F = s[5], W = s[9], V = s[13], q = s[2], it = s[6], $ = s[10], lt = s[14], j = s[3], pt = s[7], vt = s[11], Pt = s[15];
    return r[0] = o * C + a * S + l * q + c * j, r[4] = o * D + a * F + l * it + c * pt, r[8] = o * L + a * W + l * $ + c * vt, r[12] = o * T + a * V + l * lt + c * Pt, r[1] = h * C + u * S + d * q + f * j, r[5] = h * D + u * F + d * it + f * pt, r[9] = h * L + u * W + d * $ + f * vt, r[13] = h * T + u * V + d * lt + f * Pt, r[2] = _ * C + g * S + p * q + m * j, r[6] = _ * D + g * F + p * it + m * pt, r[10] = _ * L + g * W + p * $ + m * vt, r[14] = _ * T + g * V + p * lt + m * Pt, r[3] = w * C + M * S + x * q + U * j, r[7] = w * D + M * F + x * it + U * pt, r[11] = w * L + M * W + x * $ + U * vt, r[15] = w * T + M * V + x * lt + U * Pt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], o = t[1], a = t[5], l = t[9], c = t[13], h = t[2], u = t[6], d = t[10], f = t[14], _ = t[3], g = t[7], p = t[11], m = t[15];
    return _ * (+r * l * u - s * c * u - r * a * d + n * c * d + s * a * f - n * l * f) + g * (+e * l * f - e * c * d + r * o * d - s * o * f + s * c * h - r * l * h) + p * (+e * c * u - e * a * f - r * o * u + n * o * f + r * a * h - n * c * h) + m * (-s * a * h - e * l * u + e * a * d + s * o * u - n * o * d + n * l * h);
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
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], l = t[6], c = t[7], h = t[8], u = t[9], d = t[10], f = t[11], _ = t[12], g = t[13], p = t[14], m = t[15], w = u * p * c - g * d * c + g * l * f - a * p * f - u * l * m + a * d * m, M = _ * d * c - h * p * c - _ * l * f + o * p * f + h * l * m - o * d * m, x = h * g * c - _ * u * c + _ * a * f - o * g * f - h * a * m + o * u * m, U = _ * u * l - h * g * l - _ * a * d + o * g * d + h * a * p - o * u * p, C = e * w + n * M + s * x + r * U;
    if (C === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const D = 1 / C;
    return t[0] = w * D, t[1] = (g * d * r - u * p * r - g * s * f + n * p * f + u * s * m - n * d * m) * D, t[2] = (a * p * r - g * l * r + g * s * c - n * p * c - a * s * m + n * l * m) * D, t[3] = (u * l * r - a * d * r - u * s * c + n * d * c + a * s * f - n * l * f) * D, t[4] = M * D, t[5] = (h * p * r - _ * d * r + _ * s * f - e * p * f - h * s * m + e * d * m) * D, t[6] = (_ * l * r - o * p * r - _ * s * c + e * p * c + o * s * m - e * l * m) * D, t[7] = (o * d * r - h * l * r + h * s * c - e * d * c - o * s * f + e * l * f) * D, t[8] = x * D, t[9] = (_ * u * r - h * g * r - _ * n * f + e * g * f + h * n * m - e * u * m) * D, t[10] = (o * g * r - _ * a * r + _ * n * c - e * g * c - o * n * m + e * a * m) * D, t[11] = (h * a * r - o * u * r - h * n * c + e * u * c + o * n * f - e * a * f) * D, t[12] = U * D, t[13] = (h * g * s - _ * u * s + _ * n * d - e * g * d - h * n * p + e * u * p) * D, t[14] = (_ * a * s - o * g * s - _ * n * l + e * g * l + o * n * p - e * a * p) * D, t[15] = (o * u * s - h * a * s + h * n * l - e * u * l - o * n * d + e * a * d) * D, this;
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
    const s = this.elements, r = e._x, o = e._y, a = e._z, l = e._w, c = r + r, h = o + o, u = a + a, d = r * c, f = r * h, _ = r * u, g = o * h, p = o * u, m = a * u, w = l * c, M = l * h, x = l * u, U = n.x, C = n.y, D = n.z;
    return s[0] = (1 - (g + m)) * U, s[1] = (f + x) * U, s[2] = (_ - M) * U, s[3] = 0, s[4] = (f - x) * C, s[5] = (1 - (d + m)) * C, s[6] = (p + w) * C, s[7] = 0, s[8] = (_ + M) * D, s[9] = (p - w) * D, s[10] = (1 - (d + g)) * D, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = Ki.set(s[0], s[1], s[2]).length();
    const o = Ki.set(s[4], s[5], s[6]).length(), a = Ki.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], En.copy(this);
    const c = 1 / r, h = 1 / o, u = 1 / a;
    return En.elements[0] *= c, En.elements[1] *= c, En.elements[2] *= c, En.elements[4] *= h, En.elements[5] *= h, En.elements[6] *= h, En.elements[8] *= u, En.elements[9] *= u, En.elements[10] *= u, e.setFromRotationMatrix(En), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, s, r, o, a = 2e3) {
    const l = this.elements, c = 2 * r / (e - t), h = 2 * r / (n - s), u = (e + t) / (e - t), d = (n + s) / (n - s);
    let f, _;
    if (a === 2e3)
      f = -(o + r) / (o - r), _ = -2 * o * r / (o - r);
    else if (a === 2001)
      f = -o / (o - r), _ = -o * r / (o - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return l[0] = c, l[4] = 0, l[8] = u, l[12] = 0, l[1] = 0, l[5] = h, l[9] = d, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = f, l[14] = _, l[3] = 0, l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, o, a = 2e3) {
    const l = this.elements, c = 1 / (e - t), h = 1 / (n - s), u = 1 / (o - r), d = (e + t) * c, f = (n + s) * h;
    let _, g;
    if (a === 2e3)
      _ = (o + r) * u, g = -2 * u;
    else if (a === 2001)
      _ = r * u, g = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return l[0] = 2 * c, l[4] = 0, l[8] = 0, l[12] = -d, l[1] = 0, l[5] = 2 * h, l[9] = 0, l[13] = -f, l[2] = 0, l[6] = 0, l[10] = g, l[14] = -_, l[3] = 0, l[7] = 0, l[11] = 0, l[15] = 1, this;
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
const Ki = /* @__PURE__ */ new b(), En = /* @__PURE__ */ new ve(), Nu = /* @__PURE__ */ new b(0, 0, 0), Bu = /* @__PURE__ */ new b(1, 1, 1), si = /* @__PURE__ */ new b(), Ir = /* @__PURE__ */ new b(), un = /* @__PURE__ */ new b(), xc = /* @__PURE__ */ new ve(), Mc = /* @__PURE__ */ new or();
class In {
  constructor(t = 0, e = 0, n = 0, s = In.DEFAULT_ORDER) {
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
        this._y = Math.asin(Xe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(d, c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Xe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Xe(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-o, c)) : (this._y = 0, this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Xe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Xe(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, f));
        break;
      case "XZY":
        this._z = Math.asin(-Xe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return xc.makeRotationFromQuaternion(t), this.setFromRotationMatrix(xc, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Mc.setFromEuler(this), this.setFromQuaternion(Mc, t);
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
In.DEFAULT_ORDER = "XYZ";
class Fh {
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
let zu = 0;
const yc = /* @__PURE__ */ new b(), Qi = /* @__PURE__ */ new or(), Hn = /* @__PURE__ */ new ve(), Ur = /* @__PURE__ */ new b(), ks = /* @__PURE__ */ new b(), Ou = /* @__PURE__ */ new b(), ku = /* @__PURE__ */ new or(), Sc = /* @__PURE__ */ new b(1, 0, 0), wc = /* @__PURE__ */ new b(0, 1, 0), Ec = /* @__PURE__ */ new b(0, 0, 1), Tc = { type: "added" }, Gu = { type: "removed" }, ts = { type: "childadded", child: null }, oa = { type: "childremoved", child: null };
class Fe extends ys {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: zu++ }), this.uuid = $n(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Fe.DEFAULT_UP.clone();
    const t = new b(), e = new In(), n = new or(), s = new b(1, 1, 1);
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
        value: new ve()
      },
      normalMatrix: {
        value: new Qt()
      }
    }), this.matrix = new ve(), this.matrixWorld = new ve(), this.matrixAutoUpdate = Fe.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Fh(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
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
    return Qi.setFromAxisAngle(t, e), this.quaternion.multiply(Qi), this;
  }
  rotateOnWorldAxis(t, e) {
    return Qi.setFromAxisAngle(t, e), this.quaternion.premultiply(Qi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Sc, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(wc, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Ec, t);
  }
  translateOnAxis(t, e) {
    return yc.copy(t).applyQuaternion(this.quaternion), this.position.add(yc.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Sc, t);
  }
  translateY(t) {
    return this.translateOnAxis(wc, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Ec, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(Hn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Ur.copy(t) : Ur.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), ks.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Hn.lookAt(ks, Ur, this.up) : Hn.lookAt(Ur, ks, this.up), this.quaternion.setFromRotationMatrix(Hn), s && (Hn.extractRotation(s.matrixWorld), Qi.setFromRotationMatrix(Hn), this.quaternion.premultiply(Qi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Tc), ts.child = t, this.dispatchEvent(ts), ts.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Gu), oa.child = t, this.dispatchEvent(oa), oa.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), Hn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), Hn.multiply(t.parent.matrixWorld)), t.applyMatrix4(Hn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Tc), ts.child = t, this.dispatchEvent(ts), ts.child = null, this;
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
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ks, t, Ou), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ks, ku, t), t;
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
      const a = o(t.geometries), l = o(t.materials), c = o(t.textures), h = o(t.images), u = o(t.shapes), d = o(t.skeletons), f = o(t.animations), _ = o(t.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), _.length > 0 && (n.nodes = _);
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
Fe.DEFAULT_UP = /* @__PURE__ */ new b(0, 1, 0);
Fe.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Tn = /* @__PURE__ */ new b(), Wn = /* @__PURE__ */ new b(), aa = /* @__PURE__ */ new b(), Xn = /* @__PURE__ */ new b(), es = /* @__PURE__ */ new b(), ns = /* @__PURE__ */ new b(), bc = /* @__PURE__ */ new b(), la = /* @__PURE__ */ new b(), ca = /* @__PURE__ */ new b(), ha = /* @__PURE__ */ new b(), ua = /* @__PURE__ */ new fe(), da = /* @__PURE__ */ new fe(), fa = /* @__PURE__ */ new fe();
class yn {
  constructor(t = new b(), e = new b(), n = new b()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), Tn.subVectors(t, e), s.cross(Tn);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, s, r) {
    Tn.subVectors(s, e), Wn.subVectors(n, e), aa.subVectors(t, e);
    const o = Tn.dot(Tn), a = Tn.dot(Wn), l = Tn.dot(aa), c = Wn.dot(Wn), h = Wn.dot(aa), u = o * c - a * a;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const d = 1 / u, f = (c * l - a * h) * d, _ = (o * h - a * l) * d;
    return r.set(1 - f - _, _, f);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, Xn) === null ? !1 : Xn.x >= 0 && Xn.y >= 0 && Xn.x + Xn.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, o, a, l) {
    return this.getBarycoord(t, e, n, s, Xn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Xn.x), l.addScaledVector(o, Xn.y), l.addScaledVector(a, Xn.z), l);
  }
  static getInterpolatedAttribute(t, e, n, s, r, o) {
    return ua.setScalar(0), da.setScalar(0), fa.setScalar(0), ua.fromBufferAttribute(t, e), da.fromBufferAttribute(t, n), fa.fromBufferAttribute(t, s), o.setScalar(0), o.addScaledVector(ua, r.x), o.addScaledVector(da, r.y), o.addScaledVector(fa, r.z), o;
  }
  static isFrontFacing(t, e, n, s) {
    return Tn.subVectors(n, e), Wn.subVectors(t, e), Tn.cross(Wn).dot(s) < 0;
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
    return Tn.subVectors(this.c, this.b), Wn.subVectors(this.a, this.b), Tn.cross(Wn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return yn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return yn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return yn.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return yn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return yn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let o, a;
    es.subVectors(s, n), ns.subVectors(r, n), la.subVectors(t, n);
    const l = es.dot(la), c = ns.dot(la);
    if (l <= 0 && c <= 0)
      return e.copy(n);
    ca.subVectors(t, s);
    const h = es.dot(ca), u = ns.dot(ca);
    if (h >= 0 && u <= h)
      return e.copy(s);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return o = l / (l - h), e.copy(n).addScaledVector(es, o);
    ha.subVectors(t, r);
    const f = es.dot(ha), _ = ns.dot(ha);
    if (_ >= 0 && f <= _)
      return e.copy(r);
    const g = f * c - l * _;
    if (g <= 0 && c >= 0 && _ <= 0)
      return a = c / (c - _), e.copy(n).addScaledVector(ns, a);
    const p = h * _ - f * u;
    if (p <= 0 && u - h >= 0 && f - _ >= 0)
      return bc.subVectors(r, s), a = (u - h) / (u - h + (f - _)), e.copy(s).addScaledVector(bc, a);
    const m = 1 / (p + g + d);
    return o = g * m, a = d * m, e.copy(n).addScaledVector(es, o).addScaledVector(ns, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const Ih = {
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
}, ri = { h: 0, s: 0, l: 0 }, Nr = { h: 0, s: 0, l: 0 };
function pa(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class ft {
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
  setHex(t, e = De) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, he.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, s = he.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, he.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, n, s = he.workingColorSpace) {
    if (t = Tu(t, 1), e = Xe(e, 0, 1), n = Xe(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = pa(o, r, t + 1 / 3), this.g = pa(o, r, t), this.b = pa(o, r, t - 1 / 3);
    }
    return he.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = De) {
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
  setColorName(t, e = De) {
    const n = Ih[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Zn(t.r), this.g = Zn(t.g), this.b = Zn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = gs(t.r), this.g = gs(t.g), this.b = gs(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = De) {
    return he.fromWorkingColorSpace(tn.copy(this), t), Math.round(Xe(tn.r * 255, 0, 255)) * 65536 + Math.round(Xe(tn.g * 255, 0, 255)) * 256 + Math.round(Xe(tn.b * 255, 0, 255));
  }
  getHexString(t = De) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = he.workingColorSpace) {
    he.fromWorkingColorSpace(tn.copy(this), e);
    const n = tn.r, s = tn.g, r = tn.b, o = Math.max(n, s, r), a = Math.min(n, s, r);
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
  getRGB(t, e = he.workingColorSpace) {
    return he.fromWorkingColorSpace(tn.copy(this), e), t.r = tn.r, t.g = tn.g, t.b = tn.b, t;
  }
  getStyle(t = De) {
    he.fromWorkingColorSpace(tn.copy(this), t);
    const e = tn.r, n = tn.g, s = tn.b;
    return t !== De ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(ri), this.setHSL(ri.h + t, ri.s + e, ri.l + n);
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
    this.getHSL(ri), t.getHSL(Nr);
    const n = Jo(ri.h, Nr.h, e), s = Jo(ri.s, Nr.s, e), r = Jo(ri.l, Nr.l, e);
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
const tn = /* @__PURE__ */ new ft();
ft.NAMES = Ih;
let Vu = 0;
class ci extends ys {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Vu++ }), this.uuid = $n(), this.name = "", this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ft(0, 0, 0), this.blendAlpha = 0, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = 7680, this.stencilZFail = 7680, this.stencilZPass = 7680, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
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
class ee extends ci {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new ft(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new In(), this.combine = 0, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Oe = /* @__PURE__ */ new b(), Br = /* @__PURE__ */ new nt();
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
        Br.fromBufferAttribute(this, e), Br.applyMatrix3(t), this.setXY(e, Br.x, Br.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Oe.fromBufferAttribute(this, e), Oe.applyMatrix3(t), this.setXYZ(e, Oe.x, Oe.y, Oe.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Oe.fromBufferAttribute(this, e), Oe.applyMatrix4(t), this.setXYZ(e, Oe.x, Oe.y, Oe.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Oe.fromBufferAttribute(this, e), Oe.applyNormalMatrix(t), this.setXYZ(e, Oe.x, Oe.y, Oe.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Oe.fromBufferAttribute(this, e), Oe.transformDirection(t), this.setXYZ(e, Oe.x, Oe.y, Oe.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Fn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = we(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = we(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = we(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = we(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = we(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = we(e, this.array), n = we(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = we(e, this.array), n = we(n, this.array), s = we(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = we(e, this.array), n = we(n, this.array), s = we(s, this.array), r = we(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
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
class Uh extends Ce {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class Nh extends Ce {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class ae extends Ce {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Hu = 0;
const xn = /* @__PURE__ */ new ve(), ma = /* @__PURE__ */ new Fe(), is = /* @__PURE__ */ new b(), dn = /* @__PURE__ */ new Li(), Gs = /* @__PURE__ */ new Li(), We = /* @__PURE__ */ new b();
class Te extends ys {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Hu++ }), this.uuid = $n(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (Ph(t) ? Nh : Uh)(t, 1) : this.index = t, this;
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
      const r = new Qt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return xn.makeRotationFromQuaternion(t), this.applyMatrix4(xn), this;
  }
  rotateX(t) {
    return xn.makeRotationX(t), this.applyMatrix4(xn), this;
  }
  rotateY(t) {
    return xn.makeRotationY(t), this.applyMatrix4(xn), this;
  }
  rotateZ(t) {
    return xn.makeRotationZ(t), this.applyMatrix4(xn), this;
  }
  translate(t, e, n) {
    return xn.makeTranslation(t, e, n), this.applyMatrix4(xn), this;
  }
  scale(t, e, n) {
    return xn.makeScale(t, e, n), this.applyMatrix4(xn), this;
  }
  lookAt(t) {
    return ma.lookAt(t), ma.updateMatrix(), this.applyMatrix4(ma.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(is).negate(), this.translate(is.x, is.y, is.z), this;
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
    this.boundingBox === null && (this.boundingBox = new Li());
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
          dn.setFromBufferAttribute(r), this.morphTargetsRelative ? (We.addVectors(this.boundingBox.min, dn.min), this.boundingBox.expandByPoint(We), We.addVectors(this.boundingBox.max, dn.max), this.boundingBox.expandByPoint(We)) : (this.boundingBox.expandByPoint(dn.min), this.boundingBox.expandByPoint(dn.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Fi());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new b(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (dn.setFromBufferAttribute(t), e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r];
          Gs.setFromBufferAttribute(a), this.morphTargetsRelative ? (We.addVectors(dn.min, Gs.min), dn.expandByPoint(We), We.addVectors(dn.max, Gs.max), dn.expandByPoint(We)) : (dn.expandByPoint(Gs.min), dn.expandByPoint(Gs.max));
        }
      dn.getCenter(n);
      let s = 0;
      for (let r = 0, o = t.count; r < o; r++)
        We.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(We));
      if (e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r], l = this.morphTargetsRelative;
          for (let c = 0, h = a.count; c < h; c++)
            We.fromBufferAttribute(a, c), l && (is.fromBufferAttribute(t, c), We.add(is)), s = Math.max(s, n.distanceToSquared(We));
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
    const o = this.getAttribute("tangent"), a = [], l = [];
    for (let L = 0; L < n.count; L++)
      a[L] = new b(), l[L] = new b();
    const c = new b(), h = new b(), u = new b(), d = new nt(), f = new nt(), _ = new nt(), g = new b(), p = new b();
    function m(L, T, S) {
      c.fromBufferAttribute(n, L), h.fromBufferAttribute(n, T), u.fromBufferAttribute(n, S), d.fromBufferAttribute(r, L), f.fromBufferAttribute(r, T), _.fromBufferAttribute(r, S), h.sub(c), u.sub(c), f.sub(d), _.sub(d);
      const F = 1 / (f.x * _.y - _.x * f.y);
      isFinite(F) && (g.copy(h).multiplyScalar(_.y).addScaledVector(u, -f.y).multiplyScalar(F), p.copy(u).multiplyScalar(f.x).addScaledVector(h, -_.x).multiplyScalar(F), a[L].add(g), a[T].add(g), a[S].add(g), l[L].add(p), l[T].add(p), l[S].add(p));
    }
    let w = this.groups;
    w.length === 0 && (w = [{
      start: 0,
      count: t.count
    }]);
    for (let L = 0, T = w.length; L < T; ++L) {
      const S = w[L], F = S.start, W = S.count;
      for (let V = F, q = F + W; V < q; V += 3)
        m(
          t.getX(V + 0),
          t.getX(V + 1),
          t.getX(V + 2)
        );
    }
    const M = new b(), x = new b(), U = new b(), C = new b();
    function D(L) {
      U.fromBufferAttribute(s, L), C.copy(U);
      const T = a[L];
      M.copy(T), M.sub(U.multiplyScalar(U.dot(T))).normalize(), x.crossVectors(C, T);
      const F = x.dot(l[L]) < 0 ? -1 : 1;
      o.setXYZW(L, M.x, M.y, M.z, F);
    }
    for (let L = 0, T = w.length; L < T; ++L) {
      const S = w[L], F = S.start, W = S.count;
      for (let V = F, q = F + W; V < q; V += 3)
        D(t.getX(V + 0)), D(t.getX(V + 1)), D(t.getX(V + 2));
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
      const s = new b(), r = new b(), o = new b(), a = new b(), l = new b(), c = new b(), h = new b(), u = new b();
      if (t)
        for (let d = 0, f = t.count; d < f; d += 3) {
          const _ = t.getX(d + 0), g = t.getX(d + 1), p = t.getX(d + 2);
          s.fromBufferAttribute(e, _), r.fromBufferAttribute(e, g), o.fromBufferAttribute(e, p), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), a.fromBufferAttribute(n, _), l.fromBufferAttribute(n, g), c.fromBufferAttribute(n, p), a.add(h), l.add(h), c.add(h), n.setXYZ(_, a.x, a.y, a.z), n.setXYZ(g, l.x, l.y, l.z), n.setXYZ(p, c.x, c.y, c.z);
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
      We.fromBufferAttribute(t, e), We.normalize(), t.setXYZ(e, We.x, We.y, We.z);
  }
  toNonIndexed() {
    function t(a, l) {
      const c = a.array, h = a.itemSize, u = a.normalized, d = new c.constructor(l.length * h);
      let f = 0, _ = 0;
      for (let g = 0, p = l.length; g < p; g++) {
        a.isInterleavedBufferAttribute ? f = l[g] * a.data.stride + a.offset : f = l[g] * h;
        for (let m = 0; m < h; m++)
          d[_++] = c[f++];
      }
      return new Ce(d, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Te(), n = this.index.array, s = this.attributes;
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
const Ac = /* @__PURE__ */ new ve(), xi = /* @__PURE__ */ new Ga(), zr = /* @__PURE__ */ new Fi(), Cc = /* @__PURE__ */ new b(), Or = /* @__PURE__ */ new b(), kr = /* @__PURE__ */ new b(), Gr = /* @__PURE__ */ new b(), ga = /* @__PURE__ */ new b(), Vr = /* @__PURE__ */ new b(), Rc = /* @__PURE__ */ new b(), Hr = /* @__PURE__ */ new b();
class B extends Fe {
  constructor(t = new Te(), e = new ee()) {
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
      Vr.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = a[l], u = r[l];
        h !== 0 && (ga.fromBufferAttribute(u, t), o ? Vr.addScaledVector(ga, h) : Vr.addScaledVector(ga.sub(e), h));
      }
      e.add(Vr);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), zr.copy(n.boundingSphere), zr.applyMatrix4(r), xi.copy(t.ray).recast(t.near), !(zr.containsPoint(xi.origin) === !1 && (xi.intersectSphere(zr, Cc) === null || xi.origin.distanceToSquared(Cc) > (t.far - t.near) ** 2)) && (Ac.copy(r).invert(), xi.copy(t.ray).applyMatrix4(Ac), !(n.boundingBox !== null && xi.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, xi)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, d = r.groups, f = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let _ = 0, g = d.length; _ < g; _++) {
          const p = d[_], m = o[p.materialIndex], w = Math.max(p.start, f.start), M = Math.min(a.count, Math.min(p.start + p.count, f.start + f.count));
          for (let x = w, U = M; x < U; x += 3) {
            const C = a.getX(x), D = a.getX(x + 1), L = a.getX(x + 2);
            s = Wr(this, m, t, n, c, h, u, C, D, L), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = p.materialIndex, e.push(s));
          }
        }
      else {
        const _ = Math.max(0, f.start), g = Math.min(a.count, f.start + f.count);
        for (let p = _, m = g; p < m; p += 3) {
          const w = a.getX(p), M = a.getX(p + 1), x = a.getX(p + 2);
          s = Wr(this, o, t, n, c, h, u, w, M, x), s && (s.faceIndex = Math.floor(p / 3), e.push(s));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let _ = 0, g = d.length; _ < g; _++) {
          const p = d[_], m = o[p.materialIndex], w = Math.max(p.start, f.start), M = Math.min(l.count, Math.min(p.start + p.count, f.start + f.count));
          for (let x = w, U = M; x < U; x += 3) {
            const C = x, D = x + 1, L = x + 2;
            s = Wr(this, m, t, n, c, h, u, C, D, L), s && (s.faceIndex = Math.floor(x / 3), s.face.materialIndex = p.materialIndex, e.push(s));
          }
        }
      else {
        const _ = Math.max(0, f.start), g = Math.min(l.count, f.start + f.count);
        for (let p = _, m = g; p < m; p += 3) {
          const w = p, M = p + 1, x = p + 2;
          s = Wr(this, o, t, n, c, h, u, w, M, x), s && (s.faceIndex = Math.floor(p / 3), e.push(s));
        }
      }
  }
}
function Wu(i, t, e, n, s, r, o, a) {
  let l;
  if (t.side === 1 ? l = n.intersectTriangle(o, r, s, !0, a) : l = n.intersectTriangle(s, r, o, t.side === 0, a), l === null) return null;
  Hr.copy(a), Hr.applyMatrix4(i.matrixWorld);
  const c = e.ray.origin.distanceTo(Hr);
  return c < e.near || c > e.far ? null : {
    distance: c,
    point: Hr.clone(),
    object: i
  };
}
function Wr(i, t, e, n, s, r, o, a, l, c) {
  i.getVertexPosition(a, Or), i.getVertexPosition(l, kr), i.getVertexPosition(c, Gr);
  const h = Wu(i, t, e, n, Or, kr, Gr, Rc);
  if (h) {
    const u = new b();
    yn.getBarycoord(Rc, Or, kr, Gr, u), s && (h.uv = yn.getInterpolatedAttribute(s, a, l, c, u, new nt())), r && (h.uv1 = yn.getInterpolatedAttribute(r, a, l, c, u, new nt())), o && (h.normal = yn.getInterpolatedAttribute(o, a, l, c, u, new b()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const d = {
      a,
      b: l,
      c,
      normal: new b(),
      materialIndex: 0
    };
    yn.getNormal(Or, kr, Gr, d.normal), h.face = d, h.barycoord = u;
  }
  return h;
}
class qt extends Te {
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
    _("z", "y", "x", -1, -1, n, e, t, o, r, 0), _("z", "y", "x", 1, -1, n, e, -t, o, r, 1), _("x", "z", "y", 1, 1, t, n, e, s, o, 2), _("x", "z", "y", 1, -1, t, n, -e, s, o, 3), _("x", "y", "z", 1, -1, t, e, n, s, r, 4), _("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new ae(c, 3)), this.setAttribute("normal", new ae(h, 3)), this.setAttribute("uv", new ae(u, 2));
    function _(g, p, m, w, M, x, U, C, D, L, T) {
      const S = x / D, F = U / L, W = x / 2, V = U / 2, q = C / 2, it = D + 1, $ = L + 1;
      let lt = 0, j = 0;
      const pt = new b();
      for (let vt = 0; vt < $; vt++) {
        const Pt = vt * F - V;
        for (let $t = 0; $t < it; $t++) {
          const oe = $t * S - W;
          pt[g] = oe * w, pt[p] = Pt * M, pt[m] = q, c.push(pt.x, pt.y, pt.z), pt[g] = 0, pt[p] = 0, pt[m] = C > 0 ? 1 : -1, h.push(pt.x, pt.y, pt.z), u.push($t / D), u.push(1 - vt / L), lt += 1;
        }
      }
      for (let vt = 0; vt < L; vt++)
        for (let Pt = 0; Pt < D; Pt++) {
          const $t = d + Pt + it * vt, oe = d + Pt + it * (vt + 1), et = d + (Pt + 1) + it * (vt + 1), dt = d + (Pt + 1) + it * vt;
          l.push($t, oe, dt), l.push(oe, et, dt), j += 6;
        }
      a.addGroup(f, j, T), f += j, d += lt;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new qt(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function vs(i) {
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
function on(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = vs(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function Xu(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function Bh(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : he.workingColorSpace;
}
const ho = { clone: vs, merge: on };
var qu = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Yu = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Re extends ci {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = qu, this.fragmentShader = Yu, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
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
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = vs(t.uniforms), this.uniformsGroups = Xu(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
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
class zh extends Fe {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new ve(), this.projectionMatrix = new ve(), this.projectionMatrixInverse = new ve(), this.coordinateSystem = 2e3;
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
const oi = /* @__PURE__ */ new b(), Pc = /* @__PURE__ */ new nt(), Dc = /* @__PURE__ */ new nt();
class pn extends zh {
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
    this.fov = Fa * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(jo * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Fa * 2 * Math.atan(
      Math.tan(jo * 0.5 * this.fov) / this.zoom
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
    oi.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(oi.x, oi.y).multiplyScalar(-t / oi.z), oi.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(oi.x, oi.y).multiplyScalar(-t / oi.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, Pc, Dc), e.subVectors(Dc, Pc);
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
    let e = t * Math.tan(jo * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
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
const ss = -90, rs = 1;
class $u extends Fe {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new pn(ss, rs, t, e);
    s.layers = this.layers, this.add(s);
    const r = new pn(ss, rs, t, e);
    r.layers = this.layers, this.add(r);
    const o = new pn(ss, rs, t, e);
    o.layers = this.layers, this.add(o);
    const a = new pn(ss, rs, t, e);
    a.layers = this.layers, this.add(a);
    const l = new pn(ss, rs, t, e);
    l.layers = this.layers, this.add(l);
    const c = new pn(ss, rs, t, e);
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
    const [r, o, a, l, c, h] = this.children, u = t.getRenderTarget(), d = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), _ = t.xr.enabled;
    t.xr.enabled = !1;
    const g = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, o), t.setRenderTarget(n, 2, s), t.render(e, a), t.setRenderTarget(n, 3, s), t.render(e, l), t.setRenderTarget(n, 4, s), t.render(e, c), n.texture.generateMipmaps = g, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, d, f), t.xr.enabled = _, n.texture.needsPMREMUpdate = !0;
  }
}
class Oh extends je {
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
class Zu extends Sn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new Oh(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : 1006;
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
    }, s = new qt(5, 5, 5), r = new Re({
      name: "CubemapFromEquirect",
      uniforms: vs(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: 1,
      blending: 0
    });
    r.uniforms.tEquirect.value = e;
    const o = new B(s, r), a = e.minFilter;
    return e.minFilter === 1008 && (e.minFilter = 1006), new $u(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let o = 0; o < 6; o++)
      t.setRenderTarget(this, o), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
const va = /* @__PURE__ */ new b(), ju = /* @__PURE__ */ new b(), Ju = /* @__PURE__ */ new Qt();
class bi {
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
    const s = va.subVectors(n, e).cross(ju.subVectors(t, e)).normalize();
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
    const n = t.delta(va), s = this.normal.dot(n);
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
    const n = e || Ju.getNormalMatrix(t), s = this.coplanarPoint(va).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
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
const Mi = /* @__PURE__ */ new Fi(), Xr = /* @__PURE__ */ new b();
class Va {
  constructor(t = new bi(), e = new bi(), n = new bi(), s = new bi(), r = new bi(), o = new bi()) {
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
    const n = this.planes, s = t.elements, r = s[0], o = s[1], a = s[2], l = s[3], c = s[4], h = s[5], u = s[6], d = s[7], f = s[8], _ = s[9], g = s[10], p = s[11], m = s[12], w = s[13], M = s[14], x = s[15];
    if (n[0].setComponents(l - r, d - c, p - f, x - m).normalize(), n[1].setComponents(l + r, d + c, p + f, x + m).normalize(), n[2].setComponents(l + o, d + h, p + _, x + w).normalize(), n[3].setComponents(l - o, d - h, p - _, x - w).normalize(), n[4].setComponents(l - a, d - u, p - g, x - M).normalize(), e === 2e3)
      n[5].setComponents(l + a, d + u, p + g, x + M).normalize();
    else if (e === 2001)
      n[5].setComponents(a, u, g, M).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Mi);
  }
  intersectsSprite(t) {
    return Mi.center.set(0, 0, 0), Mi.radius = 0.7071067811865476, Mi.applyMatrix4(t.matrixWorld), this.intersectsSphere(Mi);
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
      if (Xr.x = s.normal.x > 0 ? t.max.x : t.min.x, Xr.y = s.normal.y > 0 ? t.max.y : t.min.y, Xr.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Xr) < 0)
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
function kh() {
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
function Ku(i) {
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
      u.sort((f, _) => f.start - _.start);
      let d = 0;
      for (let f = 1; f < u.length; f++) {
        const _ = u[d], g = u[f];
        g.start <= _.start + _.count + 1 ? _.count = Math.max(
          _.count,
          g.start + g.count - _.start
        ) : (++d, u[d] = g);
      }
      u.length = d + 1;
      for (let f = 0, _ = u.length; f < _; f++) {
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
class Be extends Te {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, o = e / 2, a = Math.floor(n), l = Math.floor(s), c = a + 1, h = l + 1, u = t / a, d = e / l, f = [], _ = [], g = [], p = [];
    for (let m = 0; m < h; m++) {
      const w = m * d - o;
      for (let M = 0; M < c; M++) {
        const x = M * u - r;
        _.push(x, -w, 0), g.push(0, 0, 1), p.push(M / a), p.push(1 - m / l);
      }
    }
    for (let m = 0; m < l; m++)
      for (let w = 0; w < a; w++) {
        const M = w + c * m, x = w + c * (m + 1), U = w + 1 + c * (m + 1), C = w + 1 + c * m;
        f.push(M, x, C), f.push(x, U, C);
      }
    this.setIndex(f), this.setAttribute("position", new ae(_, 3)), this.setAttribute("normal", new ae(g, 3)), this.setAttribute("uv", new ae(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Be(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var Qu = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, td = `#ifdef USE_ALPHAHASH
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
#endif`, ed = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, nd = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, id = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, sd = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, rd = `#ifdef USE_AOMAP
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
#endif`, od = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, ad = `#ifdef USE_BATCHING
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
#endif`, ld = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, cd = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, hd = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, ud = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, dd = `#ifdef USE_IRIDESCENCE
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
#endif`, fd = `#ifdef USE_BUMPMAP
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
#endif`, pd = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, md = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, gd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, vd = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, _d = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, xd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Md = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, yd = `#if defined( USE_COLOR_ALPHA )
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
#endif`, Sd = `#define PI 3.141592653589793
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
} // validated`, wd = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, Ed = `vec3 transformedNormal = objectNormal;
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
#endif`, Td = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, bd = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Ad = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Cd = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Rd = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Pd = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Dd = `#ifdef USE_ENVMAP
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
#endif`, Ld = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Fd = `#ifdef USE_ENVMAP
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
#endif`, Id = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Ud = `#ifdef USE_ENVMAP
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
#endif`, Nd = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Bd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, zd = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Od = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, kd = `#ifdef USE_GRADIENTMAP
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
}`, Gd = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Vd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Hd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Wd = `uniform bool receiveShadow;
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
#endif`, Xd = `#ifdef USE_ENVMAP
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
#endif`, qd = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Yd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, $d = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Zd = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, jd = `PhysicalMaterial material;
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
#endif`, Jd = `struct PhysicalMaterial {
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
}`, Kd = `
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
#endif`, Qd = `#if defined( RE_IndirectDiffuse )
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
#endif`, tf = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, ef = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, nf = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, sf = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, rf = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, of = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, af = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, lf = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, cf = `#if defined( USE_POINTS_UV )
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
#endif`, hf = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, uf = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, df = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, ff = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, pf = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, mf = `#ifdef USE_MORPHTARGETS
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
#endif`, gf = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, vf = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, _f = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, xf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Mf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, yf = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Sf = `#ifdef USE_NORMALMAP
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
#endif`, wf = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Ef = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Tf = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, bf = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Af = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Cf = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Rf = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Pf = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Df = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Lf = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Ff = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, If = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Uf = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Nf = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Bf = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, zf = `float getShadowMask() {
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
}`, Of = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, kf = `#ifdef USE_SKINNING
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
#endif`, Gf = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Vf = `#ifdef USE_SKINNING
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
#endif`, Hf = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Wf = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Xf = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, qf = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Yf = `#ifdef USE_TRANSMISSION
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
#endif`, $f = `#ifdef USE_TRANSMISSION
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
#endif`, Zf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, jf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Jf = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Kf = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const Qf = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, tp = `uniform sampler2D t2D;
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
}`, ep = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, np = `#ifdef ENVMAP_TYPE_CUBE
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
}`, ip = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, sp = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, rp = `#include <common>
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
}`, op = `#if DEPTH_PACKING == 3200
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
}`, ap = `#define DISTANCE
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
}`, lp = `#define DISTANCE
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
}`, cp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, hp = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, up = `uniform float scale;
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
}`, dp = `uniform vec3 diffuse;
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
}`, fp = `#include <common>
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
}`, pp = `uniform vec3 diffuse;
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
}`, mp = `#define LAMBERT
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
}`, gp = `#define LAMBERT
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
}`, vp = `#define MATCAP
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
}`, _p = `#define MATCAP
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
}`, xp = `#define NORMAL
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
}`, Mp = `#define NORMAL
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
}`, yp = `#define PHONG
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
}`, Sp = `#define PHONG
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
}`, wp = `#define STANDARD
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
}`, Ep = `#define STANDARD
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
}`, Tp = `#define TOON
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
}`, bp = `#define TOON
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
}`, Ap = `uniform float size;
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
}`, Cp = `uniform vec3 diffuse;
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
}`, Rp = `#include <common>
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
}`, Pp = `uniform vec3 color;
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
}`, Dp = `uniform float rotation;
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
}`, Lp = `uniform vec3 diffuse;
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
}`, te = {
  alphahash_fragment: Qu,
  alphahash_pars_fragment: td,
  alphamap_fragment: ed,
  alphamap_pars_fragment: nd,
  alphatest_fragment: id,
  alphatest_pars_fragment: sd,
  aomap_fragment: rd,
  aomap_pars_fragment: od,
  batching_pars_vertex: ad,
  batching_vertex: ld,
  begin_vertex: cd,
  beginnormal_vertex: hd,
  bsdfs: ud,
  iridescence_fragment: dd,
  bumpmap_pars_fragment: fd,
  clipping_planes_fragment: pd,
  clipping_planes_pars_fragment: md,
  clipping_planes_pars_vertex: gd,
  clipping_planes_vertex: vd,
  color_fragment: _d,
  color_pars_fragment: xd,
  color_pars_vertex: Md,
  color_vertex: yd,
  common: Sd,
  cube_uv_reflection_fragment: wd,
  defaultnormal_vertex: Ed,
  displacementmap_pars_vertex: Td,
  displacementmap_vertex: bd,
  emissivemap_fragment: Ad,
  emissivemap_pars_fragment: Cd,
  colorspace_fragment: Rd,
  colorspace_pars_fragment: Pd,
  envmap_fragment: Dd,
  envmap_common_pars_fragment: Ld,
  envmap_pars_fragment: Fd,
  envmap_pars_vertex: Id,
  envmap_physical_pars_fragment: Xd,
  envmap_vertex: Ud,
  fog_vertex: Nd,
  fog_pars_vertex: Bd,
  fog_fragment: zd,
  fog_pars_fragment: Od,
  gradientmap_pars_fragment: kd,
  lightmap_pars_fragment: Gd,
  lights_lambert_fragment: Vd,
  lights_lambert_pars_fragment: Hd,
  lights_pars_begin: Wd,
  lights_toon_fragment: qd,
  lights_toon_pars_fragment: Yd,
  lights_phong_fragment: $d,
  lights_phong_pars_fragment: Zd,
  lights_physical_fragment: jd,
  lights_physical_pars_fragment: Jd,
  lights_fragment_begin: Kd,
  lights_fragment_maps: Qd,
  lights_fragment_end: tf,
  logdepthbuf_fragment: ef,
  logdepthbuf_pars_fragment: nf,
  logdepthbuf_pars_vertex: sf,
  logdepthbuf_vertex: rf,
  map_fragment: of,
  map_pars_fragment: af,
  map_particle_fragment: lf,
  map_particle_pars_fragment: cf,
  metalnessmap_fragment: hf,
  metalnessmap_pars_fragment: uf,
  morphinstance_vertex: df,
  morphcolor_vertex: ff,
  morphnormal_vertex: pf,
  morphtarget_pars_vertex: mf,
  morphtarget_vertex: gf,
  normal_fragment_begin: vf,
  normal_fragment_maps: _f,
  normal_pars_fragment: xf,
  normal_pars_vertex: Mf,
  normal_vertex: yf,
  normalmap_pars_fragment: Sf,
  clearcoat_normal_fragment_begin: wf,
  clearcoat_normal_fragment_maps: Ef,
  clearcoat_pars_fragment: Tf,
  iridescence_pars_fragment: bf,
  opaque_fragment: Af,
  packing: Cf,
  premultiplied_alpha_fragment: Rf,
  project_vertex: Pf,
  dithering_fragment: Df,
  dithering_pars_fragment: Lf,
  roughnessmap_fragment: Ff,
  roughnessmap_pars_fragment: If,
  shadowmap_pars_fragment: Uf,
  shadowmap_pars_vertex: Nf,
  shadowmap_vertex: Bf,
  shadowmask_pars_fragment: zf,
  skinbase_vertex: Of,
  skinning_pars_vertex: kf,
  skinning_vertex: Gf,
  skinnormal_vertex: Vf,
  specularmap_fragment: Hf,
  specularmap_pars_fragment: Wf,
  tonemapping_fragment: Xf,
  tonemapping_pars_fragment: qf,
  transmission_fragment: Yf,
  transmission_pars_fragment: $f,
  uv_pars_fragment: Zf,
  uv_pars_vertex: jf,
  uv_vertex: Jf,
  worldpos_vertex: Kf,
  background_vert: Qf,
  background_frag: tp,
  backgroundCube_vert: ep,
  backgroundCube_frag: np,
  cube_vert: ip,
  cube_frag: sp,
  depth_vert: rp,
  depth_frag: op,
  distanceRGBA_vert: ap,
  distanceRGBA_frag: lp,
  equirect_vert: cp,
  equirect_frag: hp,
  linedashed_vert: up,
  linedashed_frag: dp,
  meshbasic_vert: fp,
  meshbasic_frag: pp,
  meshlambert_vert: mp,
  meshlambert_frag: gp,
  meshmatcap_vert: vp,
  meshmatcap_frag: _p,
  meshnormal_vert: xp,
  meshnormal_frag: Mp,
  meshphong_vert: yp,
  meshphong_frag: Sp,
  meshphysical_vert: wp,
  meshphysical_frag: Ep,
  meshtoon_vert: Tp,
  meshtoon_frag: bp,
  points_vert: Ap,
  points_frag: Cp,
  shadow_vert: Rp,
  shadow_frag: Pp,
  sprite_vert: Dp,
  sprite_frag: Lp
}, xt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new ft(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Qt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Qt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Qt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new Qt() },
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
    aoMapTransform: { value: /* @__PURE__ */ new Qt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Qt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Qt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Qt() },
    normalScale: { value: /* @__PURE__ */ new nt(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Qt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Qt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Qt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Qt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new ft(16777215) }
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
    diffuse: { value: /* @__PURE__ */ new ft(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Qt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Qt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new ft(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new nt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Qt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Qt() },
    alphaTest: { value: 0 }
  }
}, Ln = {
  basic: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.specularmap,
      xt.envmap,
      xt.aomap,
      xt.lightmap,
      xt.fog
    ]),
    vertexShader: te.meshbasic_vert,
    fragmentShader: te.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.specularmap,
      xt.envmap,
      xt.aomap,
      xt.lightmap,
      xt.emissivemap,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      xt.fog,
      xt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ft(0) }
      }
    ]),
    vertexShader: te.meshlambert_vert,
    fragmentShader: te.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.specularmap,
      xt.envmap,
      xt.aomap,
      xt.lightmap,
      xt.emissivemap,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      xt.fog,
      xt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ft(0) },
        specular: { value: /* @__PURE__ */ new ft(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: te.meshphong_vert,
    fragmentShader: te.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.envmap,
      xt.aomap,
      xt.lightmap,
      xt.emissivemap,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      xt.roughnessmap,
      xt.metalnessmap,
      xt.fog,
      xt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ft(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: te.meshphysical_vert,
    fragmentShader: te.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.aomap,
      xt.lightmap,
      xt.emissivemap,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      xt.gradientmap,
      xt.fog,
      xt.lights,
      {
        emissive: { value: /* @__PURE__ */ new ft(0) }
      }
    ]),
    vertexShader: te.meshtoon_vert,
    fragmentShader: te.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      xt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: te.meshmatcap_vert,
    fragmentShader: te.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ on([
      xt.points,
      xt.fog
    ]),
    vertexShader: te.points_vert,
    fragmentShader: te.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: te.linedashed_vert,
    fragmentShader: te.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.displacementmap
    ]),
    vertexShader: te.depth_vert,
    fragmentShader: te.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.bumpmap,
      xt.normalmap,
      xt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: te.meshnormal_vert,
    fragmentShader: te.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ on([
      xt.sprite,
      xt.fog
    ]),
    vertexShader: te.sprite_vert,
    fragmentShader: te.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Qt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: te.background_vert,
    fragmentShader: te.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new Qt() }
    },
    vertexShader: te.backgroundCube_vert,
    fragmentShader: te.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: te.cube_vert,
    fragmentShader: te.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: te.equirect_vert,
    fragmentShader: te.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ on([
      xt.common,
      xt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new b() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: te.distanceRGBA_vert,
    fragmentShader: te.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ on([
      xt.lights,
      xt.fog,
      {
        color: { value: /* @__PURE__ */ new ft(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: te.shadow_vert,
    fragmentShader: te.shadow_frag
  }
};
Ln.physical = {
  uniforms: /* @__PURE__ */ on([
    Ln.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Qt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Qt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new nt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Qt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Qt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Qt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new ft(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Qt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Qt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Qt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new nt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Qt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new ft(0) },
      specularColor: { value: /* @__PURE__ */ new ft(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Qt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Qt() },
      anisotropyVector: { value: /* @__PURE__ */ new nt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Qt() }
    }
  ]),
  vertexShader: te.meshphysical_vert,
  fragmentShader: te.meshphysical_frag
};
const qr = { r: 0, b: 0, g: 0 }, yi = /* @__PURE__ */ new In(), Fp = /* @__PURE__ */ new ve();
function Ip(i, t, e, n, s, r, o) {
  const a = new ft(0);
  let l = r === !0 ? 0 : 1, c, h, u = null, d = 0, f = null;
  function _(w) {
    let M = w.isScene === !0 ? w.background : null;
    return M && M.isTexture && (M = (w.backgroundBlurriness > 0 ? e : t).get(M)), M;
  }
  function g(w) {
    let M = !1;
    const x = _(w);
    x === null ? m(a, l) : x && x.isColor && (m(x, 1), M = !0);
    const U = i.xr.getEnvironmentBlendMode();
    U === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : U === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || M) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function p(w, M) {
    const x = _(M);
    x && (x.isCubeTexture || x.mapping === 306) ? (h === void 0 && (h = new B(
      new qt(1, 1, 1),
      new Re({
        name: "BackgroundCubeMaterial",
        uniforms: vs(Ln.backgroundCube.uniforms),
        vertexShader: Ln.backgroundCube.vertexShader,
        fragmentShader: Ln.backgroundCube.fragmentShader,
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
    }), s.update(h)), yi.copy(M.backgroundRotation), yi.x *= -1, yi.y *= -1, yi.z *= -1, x.isCubeTexture && x.isRenderTargetTexture === !1 && (yi.y *= -1, yi.z *= -1), h.material.uniforms.envMap.value = x, h.material.uniforms.flipEnvMap.value = x.isCubeTexture && x.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = M.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(yi)), h.material.toneMapped = he.getTransfer(x.colorSpace) !== Se, (u !== x || d !== x.version || f !== i.toneMapping) && (h.material.needsUpdate = !0, u = x, d = x.version, f = i.toneMapping), h.layers.enableAll(), w.unshift(h, h.geometry, h.material, 0, 0, null)) : x && x.isTexture && (c === void 0 && (c = new B(
      new Be(2, 2),
      new Re({
        name: "BackgroundMaterial",
        uniforms: vs(Ln.background.uniforms),
        vertexShader: Ln.background.vertexShader,
        fragmentShader: Ln.background.fragmentShader,
        side: 0,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(c)), c.material.uniforms.t2D.value = x, c.material.uniforms.backgroundIntensity.value = M.backgroundIntensity, c.material.toneMapped = he.getTransfer(x.colorSpace) !== Se, x.matrixAutoUpdate === !0 && x.updateMatrix(), c.material.uniforms.uvTransform.value.copy(x.matrix), (u !== x || d !== x.version || f !== i.toneMapping) && (c.material.needsUpdate = !0, u = x, d = x.version, f = i.toneMapping), c.layers.enableAll(), w.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function m(w, M) {
    w.getRGB(qr, Bh(i)), n.buffers.color.setClear(qr.r, qr.g, qr.b, M, o);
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
function Up(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = d(null);
  let r = s, o = !1;
  function a(S, F, W, V, q) {
    let it = !1;
    const $ = u(V, W, F);
    r !== $ && (r = $, c(r.object)), it = f(S, V, W, q), it && _(S, V, W, q), q !== null && t.update(q, i.ELEMENT_ARRAY_BUFFER), (it || o) && (o = !1, x(S, F, W, V), q !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(q).buffer));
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
    const V = W.wireframe === !0;
    let q = n[S.id];
    q === void 0 && (q = {}, n[S.id] = q);
    let it = q[F.id];
    it === void 0 && (it = {}, q[F.id] = it);
    let $ = it[V];
    return $ === void 0 && ($ = d(l()), it[V] = $), $;
  }
  function d(S) {
    const F = [], W = [], V = [];
    for (let q = 0; q < e; q++)
      F[q] = 0, W[q] = 0, V[q] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: F,
      enabledAttributes: W,
      attributeDivisors: V,
      object: S,
      attributes: {},
      index: null
    };
  }
  function f(S, F, W, V) {
    const q = r.attributes, it = F.attributes;
    let $ = 0;
    const lt = W.getAttributes();
    for (const j in lt)
      if (lt[j].location >= 0) {
        const vt = q[j];
        let Pt = it[j];
        if (Pt === void 0 && (j === "instanceMatrix" && S.instanceMatrix && (Pt = S.instanceMatrix), j === "instanceColor" && S.instanceColor && (Pt = S.instanceColor)), vt === void 0 || vt.attribute !== Pt || Pt && vt.data !== Pt.data) return !0;
        $++;
      }
    return r.attributesNum !== $ || r.index !== V;
  }
  function _(S, F, W, V) {
    const q = {}, it = F.attributes;
    let $ = 0;
    const lt = W.getAttributes();
    for (const j in lt)
      if (lt[j].location >= 0) {
        let vt = it[j];
        vt === void 0 && (j === "instanceMatrix" && S.instanceMatrix && (vt = S.instanceMatrix), j === "instanceColor" && S.instanceColor && (vt = S.instanceColor));
        const Pt = {};
        Pt.attribute = vt, vt && vt.data && (Pt.data = vt.data), q[j] = Pt, $++;
      }
    r.attributes = q, r.attributesNum = $, r.index = V;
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
    const W = r.newAttributes, V = r.enabledAttributes, q = r.attributeDivisors;
    W[S] = 1, V[S] === 0 && (i.enableVertexAttribArray(S), V[S] = 1), q[S] !== F && (i.vertexAttribDivisor(S, F), q[S] = F);
  }
  function w() {
    const S = r.newAttributes, F = r.enabledAttributes;
    for (let W = 0, V = F.length; W < V; W++)
      F[W] !== S[W] && (i.disableVertexAttribArray(W), F[W] = 0);
  }
  function M(S, F, W, V, q, it, $) {
    $ === !0 ? i.vertexAttribIPointer(S, F, W, q, it) : i.vertexAttribPointer(S, F, W, V, q, it);
  }
  function x(S, F, W, V) {
    g();
    const q = V.attributes, it = W.getAttributes(), $ = F.defaultAttributeValues;
    for (const lt in it) {
      const j = it[lt];
      if (j.location >= 0) {
        let pt = q[lt];
        if (pt === void 0 && (lt === "instanceMatrix" && S.instanceMatrix && (pt = S.instanceMatrix), lt === "instanceColor" && S.instanceColor && (pt = S.instanceColor)), pt !== void 0) {
          const vt = pt.normalized, Pt = pt.itemSize, $t = t.get(pt);
          if ($t === void 0) continue;
          const oe = $t.buffer, et = $t.type, dt = $t.bytesPerElement, bt = et === i.INT || et === i.UNSIGNED_INT || pt.gpuType === 1013;
          if (pt.isInterleavedBufferAttribute) {
            const mt = pt.data, kt = mt.stride, Ht = pt.offset;
            if (mt.isInstancedInterleavedBuffer) {
              for (let Wt = 0; Wt < j.locationSize; Wt++)
                m(j.location + Wt, mt.meshPerAttribute);
              S.isInstancedMesh !== !0 && V._maxInstanceCount === void 0 && (V._maxInstanceCount = mt.meshPerAttribute * mt.count);
            } else
              for (let Wt = 0; Wt < j.locationSize; Wt++)
                p(j.location + Wt);
            i.bindBuffer(i.ARRAY_BUFFER, oe);
            for (let Wt = 0; Wt < j.locationSize; Wt++)
              M(
                j.location + Wt,
                Pt / j.locationSize,
                et,
                vt,
                kt * dt,
                (Ht + Pt / j.locationSize * Wt) * dt,
                bt
              );
          } else {
            if (pt.isInstancedBufferAttribute) {
              for (let mt = 0; mt < j.locationSize; mt++)
                m(j.location + mt, pt.meshPerAttribute);
              S.isInstancedMesh !== !0 && V._maxInstanceCount === void 0 && (V._maxInstanceCount = pt.meshPerAttribute * pt.count);
            } else
              for (let mt = 0; mt < j.locationSize; mt++)
                p(j.location + mt);
            i.bindBuffer(i.ARRAY_BUFFER, oe);
            for (let mt = 0; mt < j.locationSize; mt++)
              M(
                j.location + mt,
                Pt / j.locationSize,
                et,
                vt,
                Pt * dt,
                Pt / j.locationSize * mt * dt,
                bt
              );
          }
        } else if ($ !== void 0) {
          const vt = $[lt];
          if (vt !== void 0)
            switch (vt.length) {
              case 2:
                i.vertexAttrib2fv(j.location, vt);
                break;
              case 3:
                i.vertexAttrib3fv(j.location, vt);
                break;
              case 4:
                i.vertexAttrib4fv(j.location, vt);
                break;
              default:
                i.vertexAttrib1fv(j.location, vt);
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
        const V = F[W];
        for (const q in V)
          h(V[q].object), delete V[q];
        delete F[W];
      }
      delete n[S];
    }
  }
  function C(S) {
    if (n[S.id] === void 0) return;
    const F = n[S.id];
    for (const W in F) {
      const V = F[W];
      for (const q in V)
        h(V[q].object), delete V[q];
      delete F[W];
    }
    delete n[S.id];
  }
  function D(S) {
    for (const F in n) {
      const W = n[F];
      if (W[S.id] === void 0) continue;
      const V = W[S.id];
      for (const q in V)
        h(V[q].object), delete V[q];
      delete W[S.id];
    }
  }
  function L() {
    T(), o = !0, r !== s && (r = s, c(r.object));
  }
  function T() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: a,
    reset: L,
    resetDefaultState: T,
    dispose: U,
    releaseStatesOfGeometry: C,
    releaseStatesOfProgram: D,
    initAttributes: g,
    enableAttribute: p,
    disableUnusedAttributes: w
  };
}
function Np(i, t, e) {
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
    for (let _ = 0; _ < u; _++)
      f += h[_];
    e.update(f, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let _ = 0; _ < c.length; _++)
        o(c[_], h[_], d[_]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let _ = 0;
      for (let g = 0; g < u; g++)
        _ += h[g] * d[g];
      e.update(_, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function Bp(i, t, e, n) {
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
  const u = e.logarithmicDepthBuffer === !0, d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), g = i.getParameter(i.MAX_TEXTURE_SIZE), p = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), m = i.getParameter(i.MAX_VERTEX_ATTRIBS), w = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), M = i.getParameter(i.MAX_VARYING_VECTORS), x = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), U = _ > 0, C = i.getParameter(i.MAX_SAMPLES);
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
    maxVertexTextures: _,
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
function zp(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const o = new bi(), a = new Qt(), l = { value: null, needsUpdate: !1 };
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
    const _ = u.clippingPlanes, g = u.clipIntersection, p = u.clipShadows, m = i.get(u);
    if (!s || _ === null || _.length === 0 || r && !p)
      r ? h(null) : c();
    else {
      const w = r ? 0 : n, M = w * 4;
      let x = m.clippingState || null;
      l.value = x, x = h(_, d, M, f);
      for (let U = 0; U !== M; ++U)
        x[U] = e[U];
      m.clippingState = x, this.numIntersection = g ? this.numPlanes : 0, this.numPlanes += w;
    }
  };
  function c() {
    l.value !== e && (l.value = e, l.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, d, f, _) {
    const g = u !== null ? u.length : 0;
    let p = null;
    if (g !== 0) {
      if (p = l.value, _ !== !0 || p === null) {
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
function Op(i) {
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
            const c = new Zu(l.height);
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
class Ha extends zh {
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
const fs = 4, Lc = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Ri = 20, _a = /* @__PURE__ */ new Ha(), Fc = /* @__PURE__ */ new ft();
let xa = null, Ma = 0, ya = 0, Sa = !1;
const Ai = (1 + Math.sqrt(5)) / 2, os = 1 / Ai, Ic = [
  /* @__PURE__ */ new b(-Ai, os, 0),
  /* @__PURE__ */ new b(Ai, os, 0),
  /* @__PURE__ */ new b(-os, 0, Ai),
  /* @__PURE__ */ new b(os, 0, Ai),
  /* @__PURE__ */ new b(0, Ai, -os),
  /* @__PURE__ */ new b(0, Ai, os),
  /* @__PURE__ */ new b(-1, 1, -1),
  /* @__PURE__ */ new b(1, 1, -1),
  /* @__PURE__ */ new b(-1, 1, 1),
  /* @__PURE__ */ new b(1, 1, 1)
];
class Ia {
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
    xa = this._renderer.getRenderTarget(), Ma = this._renderer.getActiveCubeFace(), ya = this._renderer.getActiveMipmapLevel(), Sa = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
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
    this._cubemapMaterial === null && (this._cubemapMaterial = Bc(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Nc(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(xa, Ma, ya), this._renderer.xr.enabled = Sa, t.scissorTest = !1, Yr(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === 301 || t.mapping === 302 ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), xa = this._renderer.getRenderTarget(), Ma = this._renderer.getActiveCubeFace(), ya = this._renderer.getActiveMipmapLevel(), Sa = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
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
      colorSpace: Ms,
      depthBuffer: !1
    }, s = Uc(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Uc(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = kp(r)), this._blurMaterial = Gp(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new B(this._lodPlanes[0], t);
    this._renderer.compile(e, _a);
  }
  _sceneToCubeUV(t, e, n, s) {
    const a = new pn(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], c = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, d = h.toneMapping;
    h.getClearColor(Fc), h.toneMapping = 0, h.autoClear = !1;
    const f = new ee({
      name: "PMREM.Background",
      side: 1,
      depthWrite: !1,
      depthTest: !1
    }), _ = new B(new qt(), f);
    let g = !1;
    const p = t.background;
    p ? p.isColor && (f.color.copy(p), t.background = null, g = !0) : (f.color.copy(Fc), g = !0);
    for (let m = 0; m < 6; m++) {
      const w = m % 3;
      w === 0 ? (a.up.set(0, l[m], 0), a.lookAt(c[m], 0, 0)) : w === 1 ? (a.up.set(0, 0, l[m]), a.lookAt(0, c[m], 0)) : (a.up.set(0, l[m], 0), a.lookAt(0, 0, c[m]));
      const M = this._cubeSize;
      Yr(s, w * M, m > 2 ? M : 0, M, M), h.setRenderTarget(s), g && h.render(_, a), h.render(t, a);
    }
    _.geometry.dispose(), _.material.dispose(), h.toneMapping = d, h.autoClear = u, t.background = p;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === 301 || t.mapping === 302;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Bc()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Nc());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, o = new B(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    const l = this._cubeSize;
    Yr(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, _a);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = Ic[(s - r - 1) % Ic.length];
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
    const h = 3, u = new B(this._lodPlanes[s], c), d = c.uniforms, f = this._sizeLods[n] - 1, _ = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Ri - 1), g = r / _, p = isFinite(r) ? 1 + Math.floor(h * g) : Ri;
    p > Ri && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);
    const m = [];
    let w = 0;
    for (let D = 0; D < Ri; ++D) {
      const L = D / g, T = Math.exp(-L * L / 2);
      m.push(T), D === 0 ? w += T : D < p && (w += 2 * T);
    }
    for (let D = 0; D < m.length; D++)
      m[D] = m[D] / w;
    d.envMap.value = t.texture, d.samples.value = p, d.weights.value = m, d.latitudinal.value = o === "latitudinal", a && (d.poleAxis.value = a);
    const { _lodMax: M } = this;
    d.dTheta.value = _, d.mipInt.value = M - n;
    const x = this._sizeLods[s], U = 3 * x * (s > M - fs ? s - M + fs : 0), C = 4 * (this._cubeSize - x);
    Yr(e, U, C, 3 * x, 2 * x), l.setRenderTarget(e), l.render(u, _a);
  }
}
function kp(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - fs + 1 + Lc.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, s);
    e.push(a);
    let l = 1 / a;
    o > i - fs ? l = Lc[o - i + fs - 1] : o === 0 && (l = 0), n.push(l);
    const c = 1 / (a - 2), h = -c, u = 1 + c, d = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, _ = 6, g = 3, p = 2, m = 1, w = new Float32Array(g * _ * f), M = new Float32Array(p * _ * f), x = new Float32Array(m * _ * f);
    for (let C = 0; C < f; C++) {
      const D = C % 3 * 2 / 3 - 1, L = C > 2 ? 0 : -1, T = [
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
      w.set(T, g * _ * C), M.set(d, p * _ * C);
      const S = [C, C, C, C, C, C];
      x.set(S, m * _ * C);
    }
    const U = new Te();
    U.setAttribute("position", new Ce(w, g)), U.setAttribute("uv", new Ce(M, p)), U.setAttribute("faceIndex", new Ce(x, m)), t.push(U), s > fs && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Uc(i, t, e) {
  const n = new Sn(i, t, e);
  return n.texture.mapping = 306, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Yr(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function Gp(i, t, e) {
  const n = new Float32Array(Ri), s = new b(0, 1, 0);
  return new Re({
    name: "SphericalGaussianBlur",
    defines: {
      n: Ri,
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
    vertexShader: Wa(),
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
function Nc() {
  return new Re({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Wa(),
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
function Bc() {
  return new Re({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Wa(),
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
function Wa() {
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
function Vp(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping, c = l === 303 || l === 304, h = l === 301 || l === 302;
      if (c || h) {
        let u = t.get(a);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== d)
          return e === null && (e = new Ia(i)), u = c ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = a.image;
          return c && f && f.height > 0 || h && f && s(f) ? (e === null && (e = new Ia(i)), u = c ? e.fromEquirectangular(a) : e.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), a.addEventListener("dispose", r), u.texture) : null;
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
function Hp(i) {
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
      return s === null && js("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function Wp(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function o(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const _ in d.attributes)
      t.remove(d.attributes[_]);
    for (const _ in d.morphAttributes) {
      const g = d.morphAttributes[_];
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
    for (const _ in d)
      t.update(d[_], i.ARRAY_BUFFER);
    const f = u.morphAttributes;
    for (const _ in f) {
      const g = f[_];
      for (let p = 0, m = g.length; p < m; p++)
        t.update(g[p], i.ARRAY_BUFFER);
    }
  }
  function c(u) {
    const d = [], f = u.index, _ = u.attributes.position;
    let g = 0;
    if (f !== null) {
      const w = f.array;
      g = f.version;
      for (let M = 0, x = w.length; M < x; M += 3) {
        const U = w[M + 0], C = w[M + 1], D = w[M + 2];
        d.push(U, C, C, D, D, U);
      }
    } else if (_ !== void 0) {
      const w = _.array;
      g = _.version;
      for (let M = 0, x = w.length / 3 - 1; M < x; M += 3) {
        const U = M + 0, C = M + 1, D = M + 2;
        d.push(U, C, C, D, D, U);
      }
    } else
      return;
    const p = new (Ph(d) ? Nh : Uh)(d, 1);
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
function Xp(i, t, e) {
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
  function c(d, f, _) {
    _ !== 0 && (i.drawElementsInstanced(n, f, r, d * o, _), e.update(f, n, _));
  }
  function h(d, f, _) {
    if (_ === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, _);
    let p = 0;
    for (let m = 0; m < _; m++)
      p += f[m];
    e.update(p, n, 1);
  }
  function u(d, f, _, g) {
    if (_ === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let m = 0; m < d.length; m++)
        c(d[m] / o, f[m], g[m]);
    else {
      p.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, g, 0, _);
      let m = 0;
      for (let w = 0; w < _; w++)
        m += f[w] * g[w];
      e.update(m, n, 1);
    }
  }
  this.setMode = s, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function qp(i) {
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
function Yp(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), s = new fe();
  function r(o, a, l) {
    const c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let d = n.get(a);
    if (d === void 0 || d.count !== u) {
      let T = function() {
        D.dispose(), n.delete(a), a.removeEventListener("dispose", T);
      };
      d !== void 0 && d.texture.dispose();
      const f = a.morphAttributes.position !== void 0, _ = a.morphAttributes.normal !== void 0, g = a.morphAttributes.color !== void 0, p = a.morphAttributes.position || [], m = a.morphAttributes.normal || [], w = a.morphAttributes.color || [];
      let M = 0;
      f === !0 && (M = 1), _ === !0 && (M = 2), g === !0 && (M = 3);
      let x = a.attributes.position.count * M, U = 1;
      x > t.maxTextureSize && (U = Math.ceil(x / t.maxTextureSize), x = t.maxTextureSize);
      const C = new Float32Array(x * U * 4 * u), D = new Lh(C, x, U, u);
      D.type = 1015, D.needsUpdate = !0;
      const L = M * 4;
      for (let S = 0; S < u; S++) {
        const F = p[S], W = m[S], V = w[S], q = x * U * 4 * S;
        for (let it = 0; it < F.count; it++) {
          const $ = it * L;
          f === !0 && (s.fromBufferAttribute(F, it), C[q + $ + 0] = s.x, C[q + $ + 1] = s.y, C[q + $ + 2] = s.z, C[q + $ + 3] = 0), _ === !0 && (s.fromBufferAttribute(W, it), C[q + $ + 4] = s.x, C[q + $ + 5] = s.y, C[q + $ + 6] = s.z, C[q + $ + 7] = 0), g === !0 && (s.fromBufferAttribute(V, it), C[q + $ + 8] = s.x, C[q + $ + 9] = s.y, C[q + $ + 10] = s.z, C[q + $ + 11] = V.itemSize === 4 ? s.w : 1);
        }
      }
      d = {
        count: u,
        texture: D,
        size: new nt(x, U)
      }, n.set(a, d), a.addEventListener("dispose", T);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let f = 0;
      for (let g = 0; g < c.length; g++)
        f += c[g];
      const _ = a.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(i, "morphTargetBaseInfluence", _), l.getUniforms().setValue(i, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e), l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size);
  }
  return {
    update: r
  };
}
function $p(i, t, e, n) {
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
class Gh extends je {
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
const Vh = /* @__PURE__ */ new je(), zc = /* @__PURE__ */ new Gh(1, 1), Hh = /* @__PURE__ */ new Lh(), Wh = /* @__PURE__ */ new Iu(), Xh = /* @__PURE__ */ new Oh(), Oc = [], kc = [], Gc = new Float32Array(16), Vc = new Float32Array(9), Hc = new Float32Array(4);
function Ss(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = Oc[s];
  if (r === void 0 && (r = new Float32Array(s), Oc[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o)
      a += e, i[o].toArray(r, a);
  }
  return r;
}
function Ge(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function Ve(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function _o(i, t) {
  let e = kc[t];
  e === void 0 && (e = new Int32Array(t), kc[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function Zp(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function jp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ge(e, t)) return;
    i.uniform2fv(this.addr, t), Ve(e, t);
  }
}
function Jp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Ge(e, t)) return;
    i.uniform3fv(this.addr, t), Ve(e, t);
  }
}
function Kp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ge(e, t)) return;
    i.uniform4fv(this.addr, t), Ve(e, t);
  }
}
function Qp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ge(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), Ve(e, t);
  } else {
    if (Ge(e, n)) return;
    Hc.set(n), i.uniformMatrix2fv(this.addr, !1, Hc), Ve(e, n);
  }
}
function tm(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ge(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), Ve(e, t);
  } else {
    if (Ge(e, n)) return;
    Vc.set(n), i.uniformMatrix3fv(this.addr, !1, Vc), Ve(e, n);
  }
}
function em(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ge(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), Ve(e, t);
  } else {
    if (Ge(e, n)) return;
    Gc.set(n), i.uniformMatrix4fv(this.addr, !1, Gc), Ve(e, n);
  }
}
function nm(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function im(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ge(e, t)) return;
    i.uniform2iv(this.addr, t), Ve(e, t);
  }
}
function sm(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ge(e, t)) return;
    i.uniform3iv(this.addr, t), Ve(e, t);
  }
}
function rm(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ge(e, t)) return;
    i.uniform4iv(this.addr, t), Ve(e, t);
  }
}
function om(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function am(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ge(e, t)) return;
    i.uniform2uiv(this.addr, t), Ve(e, t);
  }
}
function lm(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ge(e, t)) return;
    i.uniform3uiv(this.addr, t), Ve(e, t);
  }
}
function cm(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ge(e, t)) return;
    i.uniform4uiv(this.addr, t), Ve(e, t);
  }
}
function hm(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (zc.compareFunction = 515, r = zc) : r = Vh, e.setTexture2D(t || r, s);
}
function um(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || Wh, s);
}
function dm(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || Xh, s);
}
function fm(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || Hh, s);
}
function pm(i) {
  switch (i) {
    case 5126:
      return Zp;
    // FLOAT
    case 35664:
      return jp;
    // _VEC2
    case 35665:
      return Jp;
    // _VEC3
    case 35666:
      return Kp;
    // _VEC4
    case 35674:
      return Qp;
    // _MAT2
    case 35675:
      return tm;
    // _MAT3
    case 35676:
      return em;
    // _MAT4
    case 5124:
    case 35670:
      return nm;
    // INT, BOOL
    case 35667:
    case 35671:
      return im;
    // _VEC2
    case 35668:
    case 35672:
      return sm;
    // _VEC3
    case 35669:
    case 35673:
      return rm;
    // _VEC4
    case 5125:
      return om;
    // UINT
    case 36294:
      return am;
    // _VEC2
    case 36295:
      return lm;
    // _VEC3
    case 36296:
      return cm;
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
      return hm;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return um;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return dm;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return fm;
  }
}
function mm(i, t) {
  i.uniform1fv(this.addr, t);
}
function gm(i, t) {
  const e = Ss(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function vm(i, t) {
  const e = Ss(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function _m(i, t) {
  const e = Ss(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function xm(i, t) {
  const e = Ss(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function Mm(i, t) {
  const e = Ss(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function ym(i, t) {
  const e = Ss(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function Sm(i, t) {
  i.uniform1iv(this.addr, t);
}
function wm(i, t) {
  i.uniform2iv(this.addr, t);
}
function Em(i, t) {
  i.uniform3iv(this.addr, t);
}
function Tm(i, t) {
  i.uniform4iv(this.addr, t);
}
function bm(i, t) {
  i.uniform1uiv(this.addr, t);
}
function Am(i, t) {
  i.uniform2uiv(this.addr, t);
}
function Cm(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Rm(i, t) {
  i.uniform4uiv(this.addr, t);
}
function Pm(i, t, e) {
  const n = this.cache, s = t.length, r = _o(e, s);
  Ge(n, r) || (i.uniform1iv(this.addr, r), Ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2D(t[o] || Vh, r[o]);
}
function Dm(i, t, e) {
  const n = this.cache, s = t.length, r = _o(e, s);
  Ge(n, r) || (i.uniform1iv(this.addr, r), Ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture3D(t[o] || Wh, r[o]);
}
function Lm(i, t, e) {
  const n = this.cache, s = t.length, r = _o(e, s);
  Ge(n, r) || (i.uniform1iv(this.addr, r), Ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTextureCube(t[o] || Xh, r[o]);
}
function Fm(i, t, e) {
  const n = this.cache, s = t.length, r = _o(e, s);
  Ge(n, r) || (i.uniform1iv(this.addr, r), Ve(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2DArray(t[o] || Hh, r[o]);
}
function Im(i) {
  switch (i) {
    case 5126:
      return mm;
    // FLOAT
    case 35664:
      return gm;
    // _VEC2
    case 35665:
      return vm;
    // _VEC3
    case 35666:
      return _m;
    // _VEC4
    case 35674:
      return xm;
    // _MAT2
    case 35675:
      return Mm;
    // _MAT3
    case 35676:
      return ym;
    // _MAT4
    case 5124:
    case 35670:
      return Sm;
    // INT, BOOL
    case 35667:
    case 35671:
      return wm;
    // _VEC2
    case 35668:
    case 35672:
      return Em;
    // _VEC3
    case 35669:
    case 35673:
      return Tm;
    // _VEC4
    case 5125:
      return bm;
    // UINT
    case 36294:
      return Am;
    // _VEC2
    case 36295:
      return Cm;
    // _VEC3
    case 36296:
      return Rm;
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
      return Pm;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Dm;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Lm;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Fm;
  }
}
class Um {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = pm(e.type);
  }
}
class Nm {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Im(e.type);
  }
}
class Bm {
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
const wa = /(\w+)(\])?(\[|\.)?/g;
function Wc(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function zm(i, t, e) {
  const n = i.name, s = n.length;
  for (wa.lastIndex = 0; ; ) {
    const r = wa.exec(n), o = wa.lastIndex;
    let a = r[1];
    const l = r[2] === "]", c = r[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === s) {
      Wc(e, c === void 0 ? new Um(a, i, t) : new Nm(a, i, t));
      break;
    } else {
      let u = e.map[a];
      u === void 0 && (u = new Bm(a), Wc(e, u)), e = u;
    }
  }
}
class lo {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), o = t.getUniformLocation(e, r.name);
      zm(r, o, this);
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
function Xc(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const Om = 37297;
let km = 0;
function Gm(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const qc = /* @__PURE__ */ new Qt();
function Vm(i) {
  he._getMatrix(qc, he.workingColorSpace, i);
  const t = `mat3( ${qc.elements.map((e) => e.toFixed(4))} )`;
  switch (he.getTransfer(i)) {
    case vo:
      return [t, "LinearTransferOETF"];
    case Se:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function Yc(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const o = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + Gm(i.getShaderSource(t), o);
  } else
    return s;
}
function Hm(i, t) {
  const e = Vm(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Wm(i, t) {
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
const $r = /* @__PURE__ */ new b();
function Xm() {
  he.getLuminanceCoefficients($r);
  const i = $r.x.toFixed(4), t = $r.y.toFixed(4), e = $r.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function qm(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter(Js).join(`
`);
}
function Ym(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function $m(i, t) {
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
function Js(i) {
  return i !== "";
}
function $c(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Zc(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const Zm = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ua(i) {
  return i.replace(Zm, Jm);
}
const jm = /* @__PURE__ */ new Map();
function Jm(i, t) {
  let e = te[t];
  if (e === void 0) {
    const n = jm.get(t);
    if (n !== void 0)
      e = te[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return Ua(e);
}
const Km = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function jc(i) {
  return i.replace(Km, Qm);
}
function Qm(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Jc(i) {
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
function t0(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function e0(i) {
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
function n0(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case 302:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function i0(i) {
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
function s0(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function r0(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let o = e.vertexShader, a = e.fragmentShader;
  const l = t0(e), c = e0(e), h = n0(e), u = i0(e), d = s0(e), f = qm(e), _ = Ym(r), g = s.createProgram();
  let p, m, w = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (p = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter(Js).join(`
`), p.length > 0 && (p += `
`), m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter(Js).join(`
`), m.length > 0 && (m += `
`)) : (p = [
    Jc(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _,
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
  ].filter(Js).join(`
`), m = [
    Jc(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _,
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
    e.toneMapping !== 0 ? te.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== 0 ? Wm("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    te.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    Hm("linearToOutputTexel", e.outputColorSpace),
    Xm(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Js).join(`
`)), o = Ua(o), o = $c(o, e), o = Zc(o, e), a = Ua(a), a = $c(a, e), a = Zc(a, e), o = jc(o), a = jc(a), e.isRawShaderMaterial !== !0 && (w = `#version 300 es
`, p = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + p, m = [
    "#define varying in",
    e.glslVersion === uc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === uc ? "" : "#define gl_FragColor pc_fragColor",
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
  const M = w + p + o, x = w + m + a, U = Xc(s, s.VERTEX_SHADER, M), C = Xc(s, s.FRAGMENT_SHADER, x);
  s.attachShader(g, U), s.attachShader(g, C), e.index0AttributeName !== void 0 ? s.bindAttribLocation(g, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(g, 0, "position"), s.linkProgram(g);
  function D(F) {
    if (i.debug.checkShaderErrors) {
      const W = s.getProgramInfoLog(g).trim(), V = s.getShaderInfoLog(U).trim(), q = s.getShaderInfoLog(C).trim();
      let it = !0, $ = !0;
      if (s.getProgramParameter(g, s.LINK_STATUS) === !1)
        if (it = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, g, U, C);
        else {
          const lt = Yc(s, U, "vertex"), j = Yc(s, C, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(g, s.VALIDATE_STATUS) + `

Material Name: ` + F.name + `
Material Type: ` + F.type + `

Program Info Log: ` + W + `
` + lt + `
` + j
          );
        }
      else W !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", W) : (V === "" || q === "") && ($ = !1);
      $ && (F.diagnostics = {
        runnable: it,
        programLog: W,
        vertexShader: {
          log: V,
          prefix: p
        },
        fragmentShader: {
          log: q,
          prefix: m
        }
      });
    }
    s.deleteShader(U), s.deleteShader(C), L = new lo(s, g), T = $m(s, g);
  }
  let L;
  this.getUniforms = function() {
    return L === void 0 && D(this), L;
  };
  let T;
  this.getAttributes = function() {
    return T === void 0 && D(this), T;
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return S === !1 && (S = s.getProgramParameter(g, Om)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(g), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = km++, this.cacheKey = t, this.usedTimes = 1, this.program = g, this.vertexShader = U, this.fragmentShader = C, this;
}
let o0 = 0;
class a0 {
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
    return n === void 0 && (n = new l0(t), e.set(t, n)), n;
  }
}
class l0 {
  constructor(t) {
    this.id = o0++, this.code = t, this.usedTimes = 0;
  }
}
function c0(i, t, e, n, s, r, o) {
  const a = new Fh(), l = new a0(), c = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, d = s.vertexTextures;
  let f = s.precision;
  const _ = {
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
  function p(T, S, F, W, V) {
    const q = W.fog, it = V.geometry, $ = T.isMeshStandardMaterial ? W.environment : null, lt = (T.isMeshStandardMaterial ? e : t).get(T.envMap || $), j = lt && lt.mapping === 306 ? lt.image.height : null, pt = _[T.type];
    T.precision !== null && (f = s.getMaxPrecision(T.precision), f !== T.precision && console.warn("THREE.WebGLProgram.getParameters:", T.precision, "not supported, using", f, "instead."));
    const vt = it.morphAttributes.position || it.morphAttributes.normal || it.morphAttributes.color, Pt = vt !== void 0 ? vt.length : 0;
    let $t = 0;
    it.morphAttributes.position !== void 0 && ($t = 1), it.morphAttributes.normal !== void 0 && ($t = 2), it.morphAttributes.color !== void 0 && ($t = 3);
    let oe, et, dt, bt;
    if (pt) {
      const ue = Ln[pt];
      oe = ue.vertexShader, et = ue.fragmentShader;
    } else
      oe = T.vertexShader, et = T.fragmentShader, l.update(T), dt = l.getVertexShaderID(T), bt = l.getFragmentShaderID(T);
    const mt = i.getRenderTarget(), kt = i.state.buffers.depth.getReversed(), Ht = V.isInstancedMesh === !0, Wt = V.isBatchedMesh === !0, se = !!T.map, rt = !!T.matcap, at = !!lt, R = !!T.aoMap, It = !!T.lightMap, tt = !!T.bumpMap, Mt = !!T.normalMap, ct = !!T.displacementMap, Lt = !!T.emissiveMap, At = !!T.metalnessMap, A = !!T.roughnessMap, y = T.anisotropy > 0, G = T.clearcoat > 0, K = T.dispersion > 0, st = T.iridescence > 0, Q = T.sheen > 0, Nt = T.transmission > 0, gt = y && !!T.anisotropyMap, Ct = G && !!T.clearcoatMap, Jt = G && !!T.clearcoatNormalMap, ht = G && !!T.clearcoatRoughnessMap, Dt = st && !!T.iridescenceMap, Vt = st && !!T.iridescenceThicknessMap, Xt = Q && !!T.sheenColorMap, wt = Q && !!T.sheenRoughnessMap, ne = !!T.specularMap, Kt = !!T.specularColorMap, _e = !!T.specularIntensityMap, N = Nt && !!T.transmissionMap, _t = Nt && !!T.thicknessMap, J = !!T.gradientMap, ot = !!T.alphaMap, Et = T.alphaTest > 0, yt = !!T.alphaHash, jt = !!T.extensions;
    let Ee = 0;
    T.toneMapped && (mt === null || mt.isXRRenderTarget === !0) && (Ee = i.toneMapping);
    const Ie = {
      shaderID: pt,
      shaderType: T.type,
      shaderName: T.name,
      vertexShader: oe,
      fragmentShader: et,
      defines: T.defines,
      customVertexShaderID: dt,
      customFragmentShaderID: bt,
      isRawShaderMaterial: T.isRawShaderMaterial === !0,
      glslVersion: T.glslVersion,
      precision: f,
      batching: Wt,
      batchingColor: Wt && V._colorsTexture !== null,
      instancing: Ht,
      instancingColor: Ht && V.instanceColor !== null,
      instancingMorph: Ht && V.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace: mt === null ? i.outputColorSpace : mt.isXRRenderTarget === !0 ? mt.texture.colorSpace : Ms,
      alphaToCoverage: !!T.alphaToCoverage,
      map: se,
      matcap: rt,
      envMap: at,
      envMapMode: at && lt.mapping,
      envMapCubeUVHeight: j,
      aoMap: R,
      lightMap: It,
      bumpMap: tt,
      normalMap: Mt,
      displacementMap: d && ct,
      emissiveMap: Lt,
      normalMapObjectSpace: Mt && T.normalMapType === 1,
      normalMapTangentSpace: Mt && T.normalMapType === 0,
      metalnessMap: At,
      roughnessMap: A,
      anisotropy: y,
      anisotropyMap: gt,
      clearcoat: G,
      clearcoatMap: Ct,
      clearcoatNormalMap: Jt,
      clearcoatRoughnessMap: ht,
      dispersion: K,
      iridescence: st,
      iridescenceMap: Dt,
      iridescenceThicknessMap: Vt,
      sheen: Q,
      sheenColorMap: Xt,
      sheenRoughnessMap: wt,
      specularMap: ne,
      specularColorMap: Kt,
      specularIntensityMap: _e,
      transmission: Nt,
      transmissionMap: N,
      thicknessMap: _t,
      gradientMap: J,
      opaque: T.transparent === !1 && T.blending === 1 && T.alphaToCoverage === !1,
      alphaMap: ot,
      alphaTest: Et,
      alphaHash: yt,
      combine: T.combine,
      //
      mapUv: se && g(T.map.channel),
      aoMapUv: R && g(T.aoMap.channel),
      lightMapUv: It && g(T.lightMap.channel),
      bumpMapUv: tt && g(T.bumpMap.channel),
      normalMapUv: Mt && g(T.normalMap.channel),
      displacementMapUv: ct && g(T.displacementMap.channel),
      emissiveMapUv: Lt && g(T.emissiveMap.channel),
      metalnessMapUv: At && g(T.metalnessMap.channel),
      roughnessMapUv: A && g(T.roughnessMap.channel),
      anisotropyMapUv: gt && g(T.anisotropyMap.channel),
      clearcoatMapUv: Ct && g(T.clearcoatMap.channel),
      clearcoatNormalMapUv: Jt && g(T.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: ht && g(T.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Dt && g(T.iridescenceMap.channel),
      iridescenceThicknessMapUv: Vt && g(T.iridescenceThicknessMap.channel),
      sheenColorMapUv: Xt && g(T.sheenColorMap.channel),
      sheenRoughnessMapUv: wt && g(T.sheenRoughnessMap.channel),
      specularMapUv: ne && g(T.specularMap.channel),
      specularColorMapUv: Kt && g(T.specularColorMap.channel),
      specularIntensityMapUv: _e && g(T.specularIntensityMap.channel),
      transmissionMapUv: N && g(T.transmissionMap.channel),
      thicknessMapUv: _t && g(T.thicknessMap.channel),
      alphaMapUv: ot && g(T.alphaMap.channel),
      //
      vertexTangents: !!it.attributes.tangent && (Mt || y),
      vertexColors: T.vertexColors,
      vertexAlphas: T.vertexColors === !0 && !!it.attributes.color && it.attributes.color.itemSize === 4,
      pointsUvs: V.isPoints === !0 && !!it.attributes.uv && (se || ot),
      fog: !!q,
      useFog: T.fog === !0,
      fogExp2: !!q && q.isFogExp2,
      flatShading: T.flatShading === !0,
      sizeAttenuation: T.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: kt,
      skinning: V.isSkinnedMesh === !0,
      morphTargets: it.morphAttributes.position !== void 0,
      morphNormals: it.morphAttributes.normal !== void 0,
      morphColors: it.morphAttributes.color !== void 0,
      morphTargetsCount: Pt,
      morphTextureStride: $t,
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
      dithering: T.dithering,
      shadowMapEnabled: i.shadowMap.enabled && F.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: Ee,
      decodeVideoTexture: se && T.map.isVideoTexture === !0 && he.getTransfer(T.map.colorSpace) === Se,
      decodeVideoTextureEmissive: Lt && T.emissiveMap.isVideoTexture === !0 && he.getTransfer(T.emissiveMap.colorSpace) === Se,
      premultipliedAlpha: T.premultipliedAlpha,
      doubleSided: T.side === 2,
      flipSided: T.side === 1,
      useDepthPacking: T.depthPacking >= 0,
      depthPacking: T.depthPacking || 0,
      index0AttributeName: T.index0AttributeName,
      extensionClipCullDistance: jt && T.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (jt && T.extensions.multiDraw === !0 || Wt) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: T.customProgramCacheKey()
    };
    return Ie.vertexUv1s = c.has(1), Ie.vertexUv2s = c.has(2), Ie.vertexUv3s = c.has(3), c.clear(), Ie;
  }
  function m(T) {
    const S = [];
    if (T.shaderID ? S.push(T.shaderID) : (S.push(T.customVertexShaderID), S.push(T.customFragmentShaderID)), T.defines !== void 0)
      for (const F in T.defines)
        S.push(F), S.push(T.defines[F]);
    return T.isRawShaderMaterial === !1 && (w(S, T), M(S, T), S.push(i.outputColorSpace)), S.push(T.customProgramCacheKey), S.join();
  }
  function w(T, S) {
    T.push(S.precision), T.push(S.outputColorSpace), T.push(S.envMapMode), T.push(S.envMapCubeUVHeight), T.push(S.mapUv), T.push(S.alphaMapUv), T.push(S.lightMapUv), T.push(S.aoMapUv), T.push(S.bumpMapUv), T.push(S.normalMapUv), T.push(S.displacementMapUv), T.push(S.emissiveMapUv), T.push(S.metalnessMapUv), T.push(S.roughnessMapUv), T.push(S.anisotropyMapUv), T.push(S.clearcoatMapUv), T.push(S.clearcoatNormalMapUv), T.push(S.clearcoatRoughnessMapUv), T.push(S.iridescenceMapUv), T.push(S.iridescenceThicknessMapUv), T.push(S.sheenColorMapUv), T.push(S.sheenRoughnessMapUv), T.push(S.specularMapUv), T.push(S.specularColorMapUv), T.push(S.specularIntensityMapUv), T.push(S.transmissionMapUv), T.push(S.thicknessMapUv), T.push(S.combine), T.push(S.fogExp2), T.push(S.sizeAttenuation), T.push(S.morphTargetsCount), T.push(S.morphAttributeCount), T.push(S.numDirLights), T.push(S.numPointLights), T.push(S.numSpotLights), T.push(S.numSpotLightMaps), T.push(S.numHemiLights), T.push(S.numRectAreaLights), T.push(S.numDirLightShadows), T.push(S.numPointLightShadows), T.push(S.numSpotLightShadows), T.push(S.numSpotLightShadowsWithMaps), T.push(S.numLightProbes), T.push(S.shadowMapType), T.push(S.toneMapping), T.push(S.numClippingPlanes), T.push(S.numClipIntersection), T.push(S.depthPacking);
  }
  function M(T, S) {
    a.disableAll(), S.supportsVertexTextures && a.enable(0), S.instancing && a.enable(1), S.instancingColor && a.enable(2), S.instancingMorph && a.enable(3), S.matcap && a.enable(4), S.envMap && a.enable(5), S.normalMapObjectSpace && a.enable(6), S.normalMapTangentSpace && a.enable(7), S.clearcoat && a.enable(8), S.iridescence && a.enable(9), S.alphaTest && a.enable(10), S.vertexColors && a.enable(11), S.vertexAlphas && a.enable(12), S.vertexUv1s && a.enable(13), S.vertexUv2s && a.enable(14), S.vertexUv3s && a.enable(15), S.vertexTangents && a.enable(16), S.anisotropy && a.enable(17), S.alphaHash && a.enable(18), S.batching && a.enable(19), S.dispersion && a.enable(20), S.batchingColor && a.enable(21), T.push(a.mask), a.disableAll(), S.fog && a.enable(0), S.useFog && a.enable(1), S.flatShading && a.enable(2), S.logarithmicDepthBuffer && a.enable(3), S.reverseDepthBuffer && a.enable(4), S.skinning && a.enable(5), S.morphTargets && a.enable(6), S.morphNormals && a.enable(7), S.morphColors && a.enable(8), S.premultipliedAlpha && a.enable(9), S.shadowMapEnabled && a.enable(10), S.doubleSided && a.enable(11), S.flipSided && a.enable(12), S.useDepthPacking && a.enable(13), S.dithering && a.enable(14), S.transmission && a.enable(15), S.sheen && a.enable(16), S.opaque && a.enable(17), S.pointsUvs && a.enable(18), S.decodeVideoTexture && a.enable(19), S.decodeVideoTextureEmissive && a.enable(20), S.alphaToCoverage && a.enable(21), T.push(a.mask);
  }
  function x(T) {
    const S = _[T.type];
    let F;
    if (S) {
      const W = Ln[S];
      F = ho.clone(W.uniforms);
    } else
      F = T.uniforms;
    return F;
  }
  function U(T, S) {
    let F;
    for (let W = 0, V = h.length; W < V; W++) {
      const q = h[W];
      if (q.cacheKey === S) {
        F = q, ++F.usedTimes;
        break;
      }
    }
    return F === void 0 && (F = new r0(i, S, T, r), h.push(F)), F;
  }
  function C(T) {
    if (--T.usedTimes === 0) {
      const S = h.indexOf(T);
      h[S] = h[h.length - 1], h.pop(), T.destroy();
    }
  }
  function D(T) {
    l.remove(T);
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
function h0() {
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
function u0(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function Kc(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function Qc() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function o(u, d, f, _, g, p) {
    let m = i[t];
    return m === void 0 ? (m = {
      id: u.id,
      object: u,
      geometry: d,
      material: f,
      groupOrder: _,
      renderOrder: u.renderOrder,
      z: g,
      group: p
    }, i[t] = m) : (m.id = u.id, m.object = u, m.geometry = d, m.material = f, m.groupOrder = _, m.renderOrder = u.renderOrder, m.z = g, m.group = p), t++, m;
  }
  function a(u, d, f, _, g, p) {
    const m = o(u, d, f, _, g, p);
    f.transmission > 0 ? n.push(m) : f.transparent === !0 ? s.push(m) : e.push(m);
  }
  function l(u, d, f, _, g, p) {
    const m = o(u, d, f, _, g, p);
    f.transmission > 0 ? n.unshift(m) : f.transparent === !0 ? s.unshift(m) : e.unshift(m);
  }
  function c(u, d) {
    e.length > 1 && e.sort(u || u0), n.length > 1 && n.sort(d || Kc), s.length > 1 && s.sort(d || Kc);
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
function d0() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let o;
    return r === void 0 ? (o = new Qc(), i.set(n, [o])) : s >= r.length ? (o = new Qc(), r.push(o)) : o = r[s], o;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function f0() {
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
            color: new ft()
          };
          break;
        case "SpotLight":
          e = {
            position: new b(),
            direction: new b(),
            color: new ft(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new b(),
            color: new ft(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new b(),
            skyColor: new ft(),
            groundColor: new ft()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new ft(),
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
function p0() {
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
            shadowMapSize: new nt()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new nt()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new nt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let m0 = 0;
function g0(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function v0(i) {
  const t = new f0(), e = p0(), n = {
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
  const s = new b(), r = new ve(), o = new ve();
  function a(c) {
    let h = 0, u = 0, d = 0;
    for (let T = 0; T < 9; T++) n.probe[T].set(0, 0, 0);
    let f = 0, _ = 0, g = 0, p = 0, m = 0, w = 0, M = 0, x = 0, U = 0, C = 0, D = 0;
    c.sort(g0);
    for (let T = 0, S = c.length; T < S; T++) {
      const F = c[T], W = F.color, V = F.intensity, q = F.distance, it = F.shadow && F.shadow.map ? F.shadow.map.texture : null;
      if (F.isAmbientLight)
        h += W.r * V, u += W.g * V, d += W.b * V;
      else if (F.isLightProbe) {
        for (let $ = 0; $ < 9; $++)
          n.probe[$].addScaledVector(F.sh.coefficients[$], V);
        D++;
      } else if (F.isDirectionalLight) {
        const $ = t.get(F);
        if ($.color.copy(F.color).multiplyScalar(F.intensity), F.castShadow) {
          const lt = F.shadow, j = e.get(F);
          j.shadowIntensity = lt.intensity, j.shadowBias = lt.bias, j.shadowNormalBias = lt.normalBias, j.shadowRadius = lt.radius, j.shadowMapSize = lt.mapSize, n.directionalShadow[f] = j, n.directionalShadowMap[f] = it, n.directionalShadowMatrix[f] = F.shadow.matrix, w++;
        }
        n.directional[f] = $, f++;
      } else if (F.isSpotLight) {
        const $ = t.get(F);
        $.position.setFromMatrixPosition(F.matrixWorld), $.color.copy(W).multiplyScalar(V), $.distance = q, $.coneCos = Math.cos(F.angle), $.penumbraCos = Math.cos(F.angle * (1 - F.penumbra)), $.decay = F.decay, n.spot[g] = $;
        const lt = F.shadow;
        if (F.map && (n.spotLightMap[U] = F.map, U++, lt.updateMatrices(F), F.castShadow && C++), n.spotLightMatrix[g] = lt.matrix, F.castShadow) {
          const j = e.get(F);
          j.shadowIntensity = lt.intensity, j.shadowBias = lt.bias, j.shadowNormalBias = lt.normalBias, j.shadowRadius = lt.radius, j.shadowMapSize = lt.mapSize, n.spotShadow[g] = j, n.spotShadowMap[g] = it, x++;
        }
        g++;
      } else if (F.isRectAreaLight) {
        const $ = t.get(F);
        $.color.copy(W).multiplyScalar(V), $.halfWidth.set(F.width * 0.5, 0, 0), $.halfHeight.set(0, F.height * 0.5, 0), n.rectArea[p] = $, p++;
      } else if (F.isPointLight) {
        const $ = t.get(F);
        if ($.color.copy(F.color).multiplyScalar(F.intensity), $.distance = F.distance, $.decay = F.decay, F.castShadow) {
          const lt = F.shadow, j = e.get(F);
          j.shadowIntensity = lt.intensity, j.shadowBias = lt.bias, j.shadowNormalBias = lt.normalBias, j.shadowRadius = lt.radius, j.shadowMapSize = lt.mapSize, j.shadowCameraNear = lt.camera.near, j.shadowCameraFar = lt.camera.far, n.pointShadow[_] = j, n.pointShadowMap[_] = it, n.pointShadowMatrix[_] = F.shadow.matrix, M++;
        }
        n.point[_] = $, _++;
      } else if (F.isHemisphereLight) {
        const $ = t.get(F);
        $.skyColor.copy(F.color).multiplyScalar(V), $.groundColor.copy(F.groundColor).multiplyScalar(V), n.hemi[m] = $, m++;
      }
    }
    p > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = xt.LTC_FLOAT_1, n.rectAreaLTC2 = xt.LTC_FLOAT_2) : (n.rectAreaLTC1 = xt.LTC_HALF_1, n.rectAreaLTC2 = xt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = d;
    const L = n.hash;
    (L.directionalLength !== f || L.pointLength !== _ || L.spotLength !== g || L.rectAreaLength !== p || L.hemiLength !== m || L.numDirectionalShadows !== w || L.numPointShadows !== M || L.numSpotShadows !== x || L.numSpotMaps !== U || L.numLightProbes !== D) && (n.directional.length = f, n.spot.length = g, n.rectArea.length = p, n.point.length = _, n.hemi.length = m, n.directionalShadow.length = w, n.directionalShadowMap.length = w, n.pointShadow.length = M, n.pointShadowMap.length = M, n.spotShadow.length = x, n.spotShadowMap.length = x, n.directionalShadowMatrix.length = w, n.pointShadowMatrix.length = M, n.spotLightMatrix.length = x + U - C, n.spotLightMap.length = U, n.numSpotLightShadowsWithMaps = C, n.numLightProbes = D, L.directionalLength = f, L.pointLength = _, L.spotLength = g, L.rectAreaLength = p, L.hemiLength = m, L.numDirectionalShadows = w, L.numPointShadows = M, L.numSpotShadows = x, L.numSpotMaps = U, L.numLightProbes = D, n.version = m0++);
  }
  function l(c, h) {
    let u = 0, d = 0, f = 0, _ = 0, g = 0;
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
        const x = n.rectArea[_];
        x.position.setFromMatrixPosition(M.matrixWorld), x.position.applyMatrix4(p), o.identity(), r.copy(M.matrixWorld), r.premultiply(p), o.extractRotation(r), x.halfWidth.set(M.width * 0.5, 0, 0), x.halfHeight.set(0, M.height * 0.5, 0), x.halfWidth.applyMatrix4(o), x.halfHeight.applyMatrix4(o), _++;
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
function th(i) {
  const t = new v0(i), e = [], n = [];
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
function _0(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const o = t.get(s);
    let a;
    return o === void 0 ? (a = new th(i), t.set(s, [a])) : r >= o.length ? (a = new th(i), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class x0 extends ci {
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
class M0 extends ci {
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
const y0 = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, S0 = `uniform sampler2D shadow_pass;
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
function w0(i, t, e) {
  let n = new Va();
  const s = new nt(), r = new nt(), o = new fe(), a = new x0({ depthPacking: 3201 }), l = new M0(), c = {}, h = e.maxTextureSize, u = { 0: 1, 1: 0, 2: 2 }, d = new Re({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new nt() },
      radius: { value: 4 }
    },
    vertexShader: y0,
    fragmentShader: S0
  }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const _ = new Te();
  _.setAttribute(
    "position",
    new Ce(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const g = new B(_, d), p = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1;
  let m = this.type;
  this.render = function(C, D, L) {
    if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || C.length === 0) return;
    const T = i.getRenderTarget(), S = i.getActiveCubeFace(), F = i.getActiveMipmapLevel(), W = i.state;
    W.setBlending(0), W.buffers.color.setClear(1, 1, 1, 1), W.buffers.depth.setTest(!0), W.setScissorTest(!1);
    const V = m !== 3 && this.type === 3, q = m === 3 && this.type !== 3;
    for (let it = 0, $ = C.length; it < $; it++) {
      const lt = C[it], j = lt.shadow;
      if (j === void 0) {
        console.warn("THREE.WebGLShadowMap:", lt, "has no shadow.");
        continue;
      }
      if (j.autoUpdate === !1 && j.needsUpdate === !1) continue;
      s.copy(j.mapSize);
      const pt = j.getFrameExtents();
      if (s.multiply(pt), r.copy(j.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / pt.x), s.x = r.x * pt.x, j.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / pt.y), s.y = r.y * pt.y, j.mapSize.y = r.y)), j.map === null || V === !0 || q === !0) {
        const Pt = this.type !== 3 ? { minFilter: 1003, magFilter: 1003 } : {};
        j.map !== null && j.map.dispose(), j.map = new Sn(s.x, s.y, Pt), j.map.texture.name = lt.name + ".shadowMap", j.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(j.map), i.clear();
      const vt = j.getViewportCount();
      for (let Pt = 0; Pt < vt; Pt++) {
        const $t = j.getViewport(Pt);
        o.set(
          r.x * $t.x,
          r.y * $t.y,
          r.x * $t.z,
          r.y * $t.w
        ), W.viewport(o), j.updateMatrices(lt, Pt), n = j.getFrustum(), x(D, L, j.camera, lt, this.type);
      }
      j.isPointLightShadow !== !0 && this.type === 3 && w(j, L), j.needsUpdate = !1;
    }
    m = this.type, p.needsUpdate = !1, i.setRenderTarget(T, S, F);
  };
  function w(C, D) {
    const L = t.update(g);
    d.defines.VSM_SAMPLES !== C.blurSamples && (d.defines.VSM_SAMPLES = C.blurSamples, f.defines.VSM_SAMPLES = C.blurSamples, d.needsUpdate = !0, f.needsUpdate = !0), C.mapPass === null && (C.mapPass = new Sn(s.x, s.y)), d.uniforms.shadow_pass.value = C.map.texture, d.uniforms.resolution.value = C.mapSize, d.uniforms.radius.value = C.radius, i.setRenderTarget(C.mapPass), i.clear(), i.renderBufferDirect(D, null, L, d, g, null), f.uniforms.shadow_pass.value = C.mapPass.texture, f.uniforms.resolution.value = C.mapSize, f.uniforms.radius.value = C.radius, i.setRenderTarget(C.map), i.clear(), i.renderBufferDirect(D, null, L, f, g, null);
  }
  function M(C, D, L, T) {
    let S = null;
    const F = L.isPointLight === !0 ? C.customDistanceMaterial : C.customDepthMaterial;
    if (F !== void 0)
      S = F;
    else if (S = L.isPointLight === !0 ? l : a, i.localClippingEnabled && D.clipShadows === !0 && Array.isArray(D.clippingPlanes) && D.clippingPlanes.length !== 0 || D.displacementMap && D.displacementScale !== 0 || D.alphaMap && D.alphaTest > 0 || D.map && D.alphaTest > 0) {
      const W = S.uuid, V = D.uuid;
      let q = c[W];
      q === void 0 && (q = {}, c[W] = q);
      let it = q[V];
      it === void 0 && (it = S.clone(), q[V] = it, D.addEventListener("dispose", U)), S = it;
    }
    if (S.visible = D.visible, S.wireframe = D.wireframe, T === 3 ? S.side = D.shadowSide !== null ? D.shadowSide : D.side : S.side = D.shadowSide !== null ? D.shadowSide : u[D.side], S.alphaMap = D.alphaMap, S.alphaTest = D.alphaTest, S.map = D.map, S.clipShadows = D.clipShadows, S.clippingPlanes = D.clippingPlanes, S.clipIntersection = D.clipIntersection, S.displacementMap = D.displacementMap, S.displacementScale = D.displacementScale, S.displacementBias = D.displacementBias, S.wireframeLinewidth = D.wireframeLinewidth, S.linewidth = D.linewidth, L.isPointLight === !0 && S.isMeshDistanceMaterial === !0) {
      const W = i.properties.get(S);
      W.light = L;
    }
    return S;
  }
  function x(C, D, L, T, S) {
    if (C.visible === !1) return;
    if (C.layers.test(D.layers) && (C.isMesh || C.isLine || C.isPoints) && (C.castShadow || C.receiveShadow && S === 3) && (!C.frustumCulled || n.intersectsObject(C))) {
      C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, C.matrixWorld);
      const V = t.update(C), q = C.material;
      if (Array.isArray(q)) {
        const it = V.groups;
        for (let $ = 0, lt = it.length; $ < lt; $++) {
          const j = it[$], pt = q[j.materialIndex];
          if (pt && pt.visible) {
            const vt = M(C, pt, T, S);
            C.onBeforeShadow(i, C, D, L, V, vt, j), i.renderBufferDirect(L, null, V, vt, C, j), C.onAfterShadow(i, C, D, L, V, vt, j);
          }
        }
      } else if (q.visible) {
        const it = M(C, q, T, S);
        C.onBeforeShadow(i, C, D, L, V, it, null), i.renderBufferDirect(L, null, V, it, C, null), C.onAfterShadow(i, C, D, L, V, it, null);
      }
    }
    const W = C.children;
    for (let V = 0, q = W.length; V < q; V++)
      x(W[V], D, L, T, S);
  }
  function U(C) {
    C.target.removeEventListener("dispose", U);
    for (const L in c) {
      const T = c[L], S = C.target.uuid;
      S in T && (T[S].dispose(), delete T[S]);
    }
  }
}
const E0 = {
  0: 1,
  2: 6,
  4: 7,
  3: 5,
  1: 0,
  6: 2,
  7: 4,
  5: 3
};
function T0(i, t) {
  function e() {
    let N = !1;
    const _t = new fe();
    let J = null;
    const ot = new fe(0, 0, 0, 0);
    return {
      setMask: function(Et) {
        J !== Et && !N && (i.colorMask(Et, Et, Et, Et), J = Et);
      },
      setLocked: function(Et) {
        N = Et;
      },
      setClear: function(Et, yt, jt, Ee, Ie) {
        Ie === !0 && (Et *= Ee, yt *= Ee, jt *= Ee), _t.set(Et, yt, jt, Ee), ot.equals(_t) === !1 && (i.clearColor(Et, yt, jt, Ee), ot.copy(_t));
      },
      reset: function() {
        N = !1, J = null, ot.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let N = !1, _t = !1, J = null, ot = null, Et = null;
    return {
      setReversed: function(yt) {
        if (_t !== yt) {
          const jt = t.get("EXT_clip_control");
          _t ? jt.clipControlEXT(jt.LOWER_LEFT_EXT, jt.ZERO_TO_ONE_EXT) : jt.clipControlEXT(jt.LOWER_LEFT_EXT, jt.NEGATIVE_ONE_TO_ONE_EXT);
          const Ee = Et;
          Et = null, this.setClear(Ee);
        }
        _t = yt;
      },
      getReversed: function() {
        return _t;
      },
      setTest: function(yt) {
        yt ? mt(i.DEPTH_TEST) : kt(i.DEPTH_TEST);
      },
      setMask: function(yt) {
        J !== yt && !N && (i.depthMask(yt), J = yt);
      },
      setFunc: function(yt) {
        if (_t && (yt = E0[yt]), ot !== yt) {
          switch (yt) {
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
          ot = yt;
        }
      },
      setLocked: function(yt) {
        N = yt;
      },
      setClear: function(yt) {
        Et !== yt && (_t && (yt = 1 - yt), i.clearDepth(yt), Et = yt);
      },
      reset: function() {
        N = !1, J = null, ot = null, Et = null, _t = !1;
      }
    };
  }
  function s() {
    let N = !1, _t = null, J = null, ot = null, Et = null, yt = null, jt = null, Ee = null, Ie = null;
    return {
      setTest: function(ue) {
        N || (ue ? mt(i.STENCIL_TEST) : kt(i.STENCIL_TEST));
      },
      setMask: function(ue) {
        _t !== ue && !N && (i.stencilMask(ue), _t = ue);
      },
      setFunc: function(ue, en, mn) {
        (J !== ue || ot !== en || Et !== mn) && (i.stencilFunc(ue, en, mn), J = ue, ot = en, Et = mn);
      },
      setOp: function(ue, en, mn) {
        (yt !== ue || jt !== en || Ee !== mn) && (i.stencilOp(ue, en, mn), yt = ue, jt = en, Ee = mn);
      },
      setLocked: function(ue) {
        N = ue;
      },
      setClear: function(ue) {
        Ie !== ue && (i.clearStencil(ue), Ie = ue);
      },
      reset: function() {
        N = !1, _t = null, J = null, ot = null, Et = null, yt = null, jt = null, Ee = null, Ie = null;
      }
    };
  }
  const r = new e(), o = new n(), a = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], _ = null, g = !1, p = null, m = null, w = null, M = null, x = null, U = null, C = null, D = new ft(0, 0, 0), L = 0, T = !1, S = null, F = null, W = null, V = null, q = null;
  const it = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let $ = !1, lt = 0;
  const j = i.getParameter(i.VERSION);
  j.indexOf("WebGL") !== -1 ? (lt = parseFloat(/^WebGL (\d)/.exec(j)[1]), $ = lt >= 1) : j.indexOf("OpenGL ES") !== -1 && (lt = parseFloat(/^OpenGL ES (\d)/.exec(j)[1]), $ = lt >= 2);
  let pt = null, vt = {};
  const Pt = i.getParameter(i.SCISSOR_BOX), $t = i.getParameter(i.VIEWPORT), oe = new fe().fromArray(Pt), et = new fe().fromArray($t);
  function dt(N, _t, J, ot) {
    const Et = new Uint8Array(4), yt = i.createTexture();
    i.bindTexture(N, yt), i.texParameteri(N, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(N, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let jt = 0; jt < J; jt++)
      N === i.TEXTURE_3D || N === i.TEXTURE_2D_ARRAY ? i.texImage3D(_t, 0, i.RGBA, 1, 1, ot, 0, i.RGBA, i.UNSIGNED_BYTE, Et) : i.texImage2D(_t + jt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, Et);
    return yt;
  }
  const bt = {};
  bt[i.TEXTURE_2D] = dt(i.TEXTURE_2D, i.TEXTURE_2D, 1), bt[i.TEXTURE_CUBE_MAP] = dt(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), bt[i.TEXTURE_2D_ARRAY] = dt(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), bt[i.TEXTURE_3D] = dt(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), mt(i.DEPTH_TEST), o.setFunc(3), tt(!1), Mt(1), mt(i.CULL_FACE), R(0);
  function mt(N) {
    h[N] !== !0 && (i.enable(N), h[N] = !0);
  }
  function kt(N) {
    h[N] !== !1 && (i.disable(N), h[N] = !1);
  }
  function Ht(N, _t) {
    return u[N] !== _t ? (i.bindFramebuffer(N, _t), u[N] = _t, N === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = _t), N === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = _t), !0) : !1;
  }
  function Wt(N, _t) {
    let J = f, ot = !1;
    if (N) {
      J = d.get(_t), J === void 0 && (J = [], d.set(_t, J));
      const Et = N.textures;
      if (J.length !== Et.length || J[0] !== i.COLOR_ATTACHMENT0) {
        for (let yt = 0, jt = Et.length; yt < jt; yt++)
          J[yt] = i.COLOR_ATTACHMENT0 + yt;
        J.length = Et.length, ot = !0;
      }
    } else
      J[0] !== i.BACK && (J[0] = i.BACK, ot = !0);
    ot && i.drawBuffers(J);
  }
  function se(N) {
    return _ !== N ? (i.useProgram(N), _ = N, !0) : !1;
  }
  const rt = {
    100: i.FUNC_ADD,
    101: i.FUNC_SUBTRACT,
    102: i.FUNC_REVERSE_SUBTRACT
  };
  rt[103] = i.MIN, rt[104] = i.MAX;
  const at = {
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
  function R(N, _t, J, ot, Et, yt, jt, Ee, Ie, ue) {
    if (N === 0) {
      g === !0 && (kt(i.BLEND), g = !1);
      return;
    }
    if (g === !1 && (mt(i.BLEND), g = !0), N !== 5) {
      if (N !== p || ue !== T) {
        if ((m !== 100 || x !== 100) && (i.blendEquation(i.FUNC_ADD), m = 100, x = 100), ue)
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
        w = null, M = null, U = null, C = null, D.set(0, 0, 0), L = 0, p = N, T = ue;
      }
      return;
    }
    Et = Et || _t, yt = yt || J, jt = jt || ot, (_t !== m || Et !== x) && (i.blendEquationSeparate(rt[_t], rt[Et]), m = _t, x = Et), (J !== w || ot !== M || yt !== U || jt !== C) && (i.blendFuncSeparate(at[J], at[ot], at[yt], at[jt]), w = J, M = ot, U = yt, C = jt), (Ee.equals(D) === !1 || Ie !== L) && (i.blendColor(Ee.r, Ee.g, Ee.b, Ie), D.copy(Ee), L = Ie), p = N, T = !1;
  }
  function It(N, _t) {
    N.side === 2 ? kt(i.CULL_FACE) : mt(i.CULL_FACE);
    let J = N.side === 1;
    _t && (J = !J), tt(J), N.blending === 1 && N.transparent === !1 ? R(0) : R(N.blending, N.blendEquation, N.blendSrc, N.blendDst, N.blendEquationAlpha, N.blendSrcAlpha, N.blendDstAlpha, N.blendColor, N.blendAlpha, N.premultipliedAlpha), o.setFunc(N.depthFunc), o.setTest(N.depthTest), o.setMask(N.depthWrite), r.setMask(N.colorWrite);
    const ot = N.stencilWrite;
    a.setTest(ot), ot && (a.setMask(N.stencilWriteMask), a.setFunc(N.stencilFunc, N.stencilRef, N.stencilFuncMask), a.setOp(N.stencilFail, N.stencilZFail, N.stencilZPass)), Lt(N.polygonOffset, N.polygonOffsetFactor, N.polygonOffsetUnits), N.alphaToCoverage === !0 ? mt(i.SAMPLE_ALPHA_TO_COVERAGE) : kt(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function tt(N) {
    S !== N && (N ? i.frontFace(i.CW) : i.frontFace(i.CCW), S = N);
  }
  function Mt(N) {
    N !== 0 ? (mt(i.CULL_FACE), N !== F && (N === 1 ? i.cullFace(i.BACK) : N === 2 ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : kt(i.CULL_FACE), F = N;
  }
  function ct(N) {
    N !== W && ($ && i.lineWidth(N), W = N);
  }
  function Lt(N, _t, J) {
    N ? (mt(i.POLYGON_OFFSET_FILL), (V !== _t || q !== J) && (i.polygonOffset(_t, J), V = _t, q = J)) : kt(i.POLYGON_OFFSET_FILL);
  }
  function At(N) {
    N ? mt(i.SCISSOR_TEST) : kt(i.SCISSOR_TEST);
  }
  function A(N) {
    N === void 0 && (N = i.TEXTURE0 + it - 1), pt !== N && (i.activeTexture(N), pt = N);
  }
  function y(N, _t, J) {
    J === void 0 && (pt === null ? J = i.TEXTURE0 + it - 1 : J = pt);
    let ot = vt[J];
    ot === void 0 && (ot = { type: void 0, texture: void 0 }, vt[J] = ot), (ot.type !== N || ot.texture !== _t) && (pt !== J && (i.activeTexture(J), pt = J), i.bindTexture(N, _t || bt[N]), ot.type = N, ot.texture = _t);
  }
  function G() {
    const N = vt[pt];
    N !== void 0 && N.type !== void 0 && (i.bindTexture(N.type, null), N.type = void 0, N.texture = void 0);
  }
  function K() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function st() {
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
  function Nt() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function gt() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Ct() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Jt() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function ht() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (N) {
      console.error("THREE.WebGLState:", N);
    }
  }
  function Dt() {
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
  function Xt(N) {
    oe.equals(N) === !1 && (i.scissor(N.x, N.y, N.z, N.w), oe.copy(N));
  }
  function wt(N) {
    et.equals(N) === !1 && (i.viewport(N.x, N.y, N.z, N.w), et.copy(N));
  }
  function ne(N, _t) {
    let J = c.get(_t);
    J === void 0 && (J = /* @__PURE__ */ new WeakMap(), c.set(_t, J));
    let ot = J.get(N);
    ot === void 0 && (ot = i.getUniformBlockIndex(_t, N.name), J.set(N, ot));
  }
  function Kt(N, _t) {
    const ot = c.get(_t).get(N);
    l.get(_t) !== ot && (i.uniformBlockBinding(_t, ot, N.__bindingPointIndex), l.set(_t, ot));
  }
  function _e() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, pt = null, vt = {}, u = {}, d = /* @__PURE__ */ new WeakMap(), f = [], _ = null, g = !1, p = null, m = null, w = null, M = null, x = null, U = null, C = null, D = new ft(0, 0, 0), L = 0, T = !1, S = null, F = null, W = null, V = null, q = null, oe.set(0, 0, i.canvas.width, i.canvas.height), et.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: r,
      depth: o,
      stencil: a
    },
    enable: mt,
    disable: kt,
    bindFramebuffer: Ht,
    drawBuffers: Wt,
    useProgram: se,
    setBlending: R,
    setMaterial: It,
    setFlipSided: tt,
    setCullFace: Mt,
    setLineWidth: ct,
    setPolygonOffset: Lt,
    setScissorTest: At,
    activeTexture: A,
    bindTexture: y,
    unbindTexture: G,
    compressedTexImage2D: K,
    compressedTexImage3D: st,
    texImage2D: Dt,
    texImage3D: Vt,
    updateUBOMapping: ne,
    uniformBlockBinding: Kt,
    texStorage2D: Jt,
    texStorage3D: ht,
    texSubImage2D: Q,
    texSubImage3D: Nt,
    compressedTexSubImage2D: gt,
    compressedTexSubImage3D: Ct,
    scissor: Xt,
    viewport: wt,
    reset: _e
  };
}
function eh(i, t, e, n) {
  const s = b0(n);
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
function b0(i) {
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
function A0(i, t, e, n, s, r, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), c = new nt(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const d = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function _(A, y) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, y)
    ) : nr("canvas");
  }
  function g(A, y, G) {
    let K = 1;
    const st = At(A);
    if ((st.width > G || st.height > G) && (K = G / Math.max(st.width, st.height)), K < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const Q = Math.floor(K * st.width), Nt = Math.floor(K * st.height);
        u === void 0 && (u = _(Q, Nt));
        const gt = y ? _(Q, Nt) : u;
        return gt.width = Q, gt.height = Nt, gt.getContext("2d").drawImage(A, 0, 0, Q, Nt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + st.width + "x" + st.height + ") to (" + Q + "x" + Nt + ")."), gt;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + st.width + "x" + st.height + ")."), A;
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
  function M(A, y, G, K, st = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let Q = y;
    if (y === i.RED && (G === i.FLOAT && (Q = i.R32F), G === i.HALF_FLOAT && (Q = i.R16F), G === i.UNSIGNED_BYTE && (Q = i.R8)), y === i.RED_INTEGER && (G === i.UNSIGNED_BYTE && (Q = i.R8UI), G === i.UNSIGNED_SHORT && (Q = i.R16UI), G === i.UNSIGNED_INT && (Q = i.R32UI), G === i.BYTE && (Q = i.R8I), G === i.SHORT && (Q = i.R16I), G === i.INT && (Q = i.R32I)), y === i.RG && (G === i.FLOAT && (Q = i.RG32F), G === i.HALF_FLOAT && (Q = i.RG16F), G === i.UNSIGNED_BYTE && (Q = i.RG8)), y === i.RG_INTEGER && (G === i.UNSIGNED_BYTE && (Q = i.RG8UI), G === i.UNSIGNED_SHORT && (Q = i.RG16UI), G === i.UNSIGNED_INT && (Q = i.RG32UI), G === i.BYTE && (Q = i.RG8I), G === i.SHORT && (Q = i.RG16I), G === i.INT && (Q = i.RG32I)), y === i.RGB_INTEGER && (G === i.UNSIGNED_BYTE && (Q = i.RGB8UI), G === i.UNSIGNED_SHORT && (Q = i.RGB16UI), G === i.UNSIGNED_INT && (Q = i.RGB32UI), G === i.BYTE && (Q = i.RGB8I), G === i.SHORT && (Q = i.RGB16I), G === i.INT && (Q = i.RGB32I)), y === i.RGBA_INTEGER && (G === i.UNSIGNED_BYTE && (Q = i.RGBA8UI), G === i.UNSIGNED_SHORT && (Q = i.RGBA16UI), G === i.UNSIGNED_INT && (Q = i.RGBA32UI), G === i.BYTE && (Q = i.RGBA8I), G === i.SHORT && (Q = i.RGBA16I), G === i.INT && (Q = i.RGBA32I)), y === i.RGB && G === i.UNSIGNED_INT_5_9_9_9_REV && (Q = i.RGB9_E5), y === i.RGBA) {
      const Nt = st ? vo : he.getTransfer(K);
      G === i.FLOAT && (Q = i.RGBA32F), G === i.HALF_FLOAT && (Q = i.RGBA16F), G === i.UNSIGNED_BYTE && (Q = Nt === Se ? i.SRGB8_ALPHA8 : i.RGBA8), G === i.UNSIGNED_SHORT_4_4_4_4 && (Q = i.RGBA4), G === i.UNSIGNED_SHORT_5_5_5_1 && (Q = i.RGB5_A1);
    }
    return (Q === i.R16F || Q === i.R32F || Q === i.RG16F || Q === i.RG32F || Q === i.RGBA16F || Q === i.RGBA32F) && t.get("EXT_color_buffer_float"), Q;
  }
  function x(A, y) {
    let G;
    return A ? y === null || y === 1014 || y === 1020 ? G = i.DEPTH24_STENCIL8 : y === 1015 ? G = i.DEPTH32F_STENCIL8 : y === 1012 && (G = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : y === null || y === 1014 || y === 1020 ? G = i.DEPTH_COMPONENT24 : y === 1015 ? G = i.DEPTH_COMPONENT32F : y === 1012 && (G = i.DEPTH_COMPONENT16), G;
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
    const G = A.source, K = d.get(G);
    if (K) {
      const st = K[y.__cacheKey];
      st.usedTimes--, st.usedTimes === 0 && T(A), Object.keys(K).length === 0 && d.delete(G);
    }
    n.remove(A);
  }
  function T(A) {
    const y = n.get(A);
    i.deleteTexture(y.__webglTexture);
    const G = A.source, K = d.get(G);
    delete K[y.__cacheKey], o.memory.textures--;
  }
  function S(A) {
    const y = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(y.__webglFramebuffer[K]))
          for (let st = 0; st < y.__webglFramebuffer[K].length; st++) i.deleteFramebuffer(y.__webglFramebuffer[K][st]);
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
    const G = A.textures;
    for (let K = 0, st = G.length; K < st; K++) {
      const Q = n.get(G[K]);
      Q.__webglTexture && (i.deleteTexture(Q.__webglTexture), o.memory.textures--), n.remove(G[K]);
    }
    n.remove(A);
  }
  let F = 0;
  function W() {
    F = 0;
  }
  function V() {
    const A = F;
    return A >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + s.maxTextures), F += 1, A;
  }
  function q(A) {
    const y = [];
    return y.push(A.wrapS), y.push(A.wrapT), y.push(A.wrapR || 0), y.push(A.magFilter), y.push(A.minFilter), y.push(A.anisotropy), y.push(A.internalFormat), y.push(A.format), y.push(A.type), y.push(A.generateMipmaps), y.push(A.premultiplyAlpha), y.push(A.flipY), y.push(A.unpackAlignment), y.push(A.colorSpace), y.join();
  }
  function it(A, y) {
    const G = n.get(A);
    if (A.isVideoTexture && ct(A), A.isRenderTargetTexture === !1 && A.version > 0 && G.__version !== A.version) {
      const K = A.image;
      if (K === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (K.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        et(G, A, y);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, G.__webglTexture, i.TEXTURE0 + y);
  }
  function $(A, y) {
    const G = n.get(A);
    if (A.version > 0 && G.__version !== A.version) {
      et(G, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, G.__webglTexture, i.TEXTURE0 + y);
  }
  function lt(A, y) {
    const G = n.get(A);
    if (A.version > 0 && G.__version !== A.version) {
      et(G, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, G.__webglTexture, i.TEXTURE0 + y);
  }
  function j(A, y) {
    const G = n.get(A);
    if (A.version > 0 && G.__version !== A.version) {
      dt(G, A, y);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, G.__webglTexture, i.TEXTURE0 + y);
  }
  const pt = {
    1e3: i.REPEAT,
    1001: i.CLAMP_TO_EDGE,
    1002: i.MIRRORED_REPEAT
  }, vt = {
    1003: i.NEAREST,
    1004: i.NEAREST_MIPMAP_NEAREST,
    1005: i.NEAREST_MIPMAP_LINEAR,
    1006: i.LINEAR,
    1007: i.LINEAR_MIPMAP_NEAREST,
    1008: i.LINEAR_MIPMAP_LINEAR
  }, Pt = {
    512: i.NEVER,
    519: i.ALWAYS,
    513: i.LESS,
    515: i.LEQUAL,
    514: i.EQUAL,
    518: i.GEQUAL,
    516: i.GREATER,
    517: i.NOTEQUAL
  };
  function $t(A, y) {
    if (y.type === 1015 && t.has("OES_texture_float_linear") === !1 && (y.magFilter === 1006 || y.magFilter === 1007 || y.magFilter === 1005 || y.magFilter === 1008 || y.minFilter === 1006 || y.minFilter === 1007 || y.minFilter === 1005 || y.minFilter === 1008) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(A, i.TEXTURE_WRAP_S, pt[y.wrapS]), i.texParameteri(A, i.TEXTURE_WRAP_T, pt[y.wrapT]), (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) && i.texParameteri(A, i.TEXTURE_WRAP_R, pt[y.wrapR]), i.texParameteri(A, i.TEXTURE_MAG_FILTER, vt[y.magFilter]), i.texParameteri(A, i.TEXTURE_MIN_FILTER, vt[y.minFilter]), y.compareFunction && (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, Pt[y.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (y.magFilter === 1003 || y.minFilter !== 1005 && y.minFilter !== 1008 || y.type === 1015 && t.has("OES_texture_float_linear") === !1) return;
      if (y.anisotropy > 1 || n.get(y).__currentAnisotropy) {
        const G = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(A, G.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(y.anisotropy, s.getMaxAnisotropy())), n.get(y).__currentAnisotropy = y.anisotropy;
      }
    }
  }
  function oe(A, y) {
    let G = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, y.addEventListener("dispose", C));
    const K = y.source;
    let st = d.get(K);
    st === void 0 && (st = {}, d.set(K, st));
    const Q = q(y);
    if (Q !== A.__cacheKey) {
      st[Q] === void 0 && (st[Q] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, G = !0), st[Q].usedTimes++;
      const Nt = st[A.__cacheKey];
      Nt !== void 0 && (st[A.__cacheKey].usedTimes--, Nt.usedTimes === 0 && T(y)), A.__cacheKey = Q, A.__webglTexture = st[Q].texture;
    }
    return G;
  }
  function et(A, y, G) {
    let K = i.TEXTURE_2D;
    (y.isDataArrayTexture || y.isCompressedArrayTexture) && (K = i.TEXTURE_2D_ARRAY), y.isData3DTexture && (K = i.TEXTURE_3D);
    const st = oe(A, y), Q = y.source;
    e.bindTexture(K, A.__webglTexture, i.TEXTURE0 + G);
    const Nt = n.get(Q);
    if (Q.version !== Nt.__version || st === !0) {
      e.activeTexture(i.TEXTURE0 + G);
      const gt = he.getPrimaries(he.workingColorSpace), Ct = y.colorSpace === "" ? null : he.getPrimaries(y.colorSpace), Jt = y.colorSpace === "" || gt === Ct ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, y.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, y.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Jt);
      let ht = g(y.image, !1, s.maxTextureSize);
      ht = Lt(y, ht);
      const Dt = r.convert(y.format, y.colorSpace), Vt = r.convert(y.type);
      let Xt = M(y.internalFormat, Dt, Vt, y.colorSpace, y.isVideoTexture);
      $t(K, y);
      let wt;
      const ne = y.mipmaps, Kt = y.isVideoTexture !== !0, _e = Nt.__version === void 0 || st === !0, N = Q.dataReady, _t = U(y, ht);
      if (y.isDepthTexture)
        Xt = x(y.format === 1027, y.type), _e && (Kt ? e.texStorage2D(i.TEXTURE_2D, 1, Xt, ht.width, ht.height) : e.texImage2D(i.TEXTURE_2D, 0, Xt, ht.width, ht.height, 0, Dt, Vt, null));
      else if (y.isDataTexture)
        if (ne.length > 0) {
          Kt && _e && e.texStorage2D(i.TEXTURE_2D, _t, Xt, ne[0].width, ne[0].height);
          for (let J = 0, ot = ne.length; J < ot; J++)
            wt = ne[J], Kt ? N && e.texSubImage2D(i.TEXTURE_2D, J, 0, 0, wt.width, wt.height, Dt, Vt, wt.data) : e.texImage2D(i.TEXTURE_2D, J, Xt, wt.width, wt.height, 0, Dt, Vt, wt.data);
          y.generateMipmaps = !1;
        } else
          Kt ? (_e && e.texStorage2D(i.TEXTURE_2D, _t, Xt, ht.width, ht.height), N && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ht.width, ht.height, Dt, Vt, ht.data)) : e.texImage2D(i.TEXTURE_2D, 0, Xt, ht.width, ht.height, 0, Dt, Vt, ht.data);
      else if (y.isCompressedTexture)
        if (y.isCompressedArrayTexture) {
          Kt && _e && e.texStorage3D(i.TEXTURE_2D_ARRAY, _t, Xt, ne[0].width, ne[0].height, ht.depth);
          for (let J = 0, ot = ne.length; J < ot; J++)
            if (wt = ne[J], y.format !== 1023)
              if (Dt !== null)
                if (Kt) {
                  if (N)
                    if (y.layerUpdates.size > 0) {
                      const Et = eh(wt.width, wt.height, y.format, y.type);
                      for (const yt of y.layerUpdates) {
                        const jt = wt.data.subarray(
                          yt * Et / wt.data.BYTES_PER_ELEMENT,
                          (yt + 1) * Et / wt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, J, 0, 0, yt, wt.width, wt.height, 1, Dt, jt);
                      }
                      y.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, J, 0, 0, 0, wt.width, wt.height, ht.depth, Dt, wt.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, J, Xt, wt.width, wt.height, ht.depth, 0, wt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              Kt ? N && e.texSubImage3D(i.TEXTURE_2D_ARRAY, J, 0, 0, 0, wt.width, wt.height, ht.depth, Dt, Vt, wt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, J, Xt, wt.width, wt.height, ht.depth, 0, Dt, Vt, wt.data);
        } else {
          Kt && _e && e.texStorage2D(i.TEXTURE_2D, _t, Xt, ne[0].width, ne[0].height);
          for (let J = 0, ot = ne.length; J < ot; J++)
            wt = ne[J], y.format !== 1023 ? Dt !== null ? Kt ? N && e.compressedTexSubImage2D(i.TEXTURE_2D, J, 0, 0, wt.width, wt.height, Dt, wt.data) : e.compressedTexImage2D(i.TEXTURE_2D, J, Xt, wt.width, wt.height, 0, wt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : Kt ? N && e.texSubImage2D(i.TEXTURE_2D, J, 0, 0, wt.width, wt.height, Dt, Vt, wt.data) : e.texImage2D(i.TEXTURE_2D, J, Xt, wt.width, wt.height, 0, Dt, Vt, wt.data);
        }
      else if (y.isDataArrayTexture)
        if (Kt) {
          if (_e && e.texStorage3D(i.TEXTURE_2D_ARRAY, _t, Xt, ht.width, ht.height, ht.depth), N)
            if (y.layerUpdates.size > 0) {
              const J = eh(ht.width, ht.height, y.format, y.type);
              for (const ot of y.layerUpdates) {
                const Et = ht.data.subarray(
                  ot * J / ht.data.BYTES_PER_ELEMENT,
                  (ot + 1) * J / ht.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, ot, ht.width, ht.height, 1, Dt, Vt, Et);
              }
              y.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, ht.width, ht.height, ht.depth, Dt, Vt, ht.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, Xt, ht.width, ht.height, ht.depth, 0, Dt, Vt, ht.data);
      else if (y.isData3DTexture)
        Kt ? (_e && e.texStorage3D(i.TEXTURE_3D, _t, Xt, ht.width, ht.height, ht.depth), N && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, ht.width, ht.height, ht.depth, Dt, Vt, ht.data)) : e.texImage3D(i.TEXTURE_3D, 0, Xt, ht.width, ht.height, ht.depth, 0, Dt, Vt, ht.data);
      else if (y.isFramebufferTexture) {
        if (_e)
          if (Kt)
            e.texStorage2D(i.TEXTURE_2D, _t, Xt, ht.width, ht.height);
          else {
            let J = ht.width, ot = ht.height;
            for (let Et = 0; Et < _t; Et++)
              e.texImage2D(i.TEXTURE_2D, Et, Xt, J, ot, 0, Dt, Vt, null), J >>= 1, ot >>= 1;
          }
      } else if (ne.length > 0) {
        if (Kt && _e) {
          const J = At(ne[0]);
          e.texStorage2D(i.TEXTURE_2D, _t, Xt, J.width, J.height);
        }
        for (let J = 0, ot = ne.length; J < ot; J++)
          wt = ne[J], Kt ? N && e.texSubImage2D(i.TEXTURE_2D, J, 0, 0, Dt, Vt, wt) : e.texImage2D(i.TEXTURE_2D, J, Xt, Dt, Vt, wt);
        y.generateMipmaps = !1;
      } else if (Kt) {
        if (_e) {
          const J = At(ht);
          e.texStorage2D(i.TEXTURE_2D, _t, Xt, J.width, J.height);
        }
        N && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, Dt, Vt, ht);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, Xt, Dt, Vt, ht);
      p(y) && m(K), Nt.__version = Q.version, y.onUpdate && y.onUpdate(y);
    }
    A.__version = y.version;
  }
  function dt(A, y, G) {
    if (y.image.length !== 6) return;
    const K = oe(A, y), st = y.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + G);
    const Q = n.get(st);
    if (st.version !== Q.__version || K === !0) {
      e.activeTexture(i.TEXTURE0 + G);
      const Nt = he.getPrimaries(he.workingColorSpace), gt = y.colorSpace === "" ? null : he.getPrimaries(y.colorSpace), Ct = y.colorSpace === "" || Nt === gt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, y.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, y.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, y.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ct);
      const Jt = y.isCompressedTexture || y.image[0].isCompressedTexture, ht = y.image[0] && y.image[0].isDataTexture, Dt = [];
      for (let ot = 0; ot < 6; ot++)
        !Jt && !ht ? Dt[ot] = g(y.image[ot], !0, s.maxCubemapSize) : Dt[ot] = ht ? y.image[ot].image : y.image[ot], Dt[ot] = Lt(y, Dt[ot]);
      const Vt = Dt[0], Xt = r.convert(y.format, y.colorSpace), wt = r.convert(y.type), ne = M(y.internalFormat, Xt, wt, y.colorSpace), Kt = y.isVideoTexture !== !0, _e = Q.__version === void 0 || K === !0, N = st.dataReady;
      let _t = U(y, Vt);
      $t(i.TEXTURE_CUBE_MAP, y);
      let J;
      if (Jt) {
        Kt && _e && e.texStorage2D(i.TEXTURE_CUBE_MAP, _t, ne, Vt.width, Vt.height);
        for (let ot = 0; ot < 6; ot++) {
          J = Dt[ot].mipmaps;
          for (let Et = 0; Et < J.length; Et++) {
            const yt = J[Et];
            y.format !== 1023 ? Xt !== null ? Kt ? N && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et, 0, 0, yt.width, yt.height, Xt, yt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et, ne, yt.width, yt.height, 0, yt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Kt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et, 0, 0, yt.width, yt.height, Xt, wt, yt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et, ne, yt.width, yt.height, 0, Xt, wt, yt.data);
          }
        }
      } else {
        if (J = y.mipmaps, Kt && _e) {
          J.length > 0 && _t++;
          const ot = At(Dt[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, _t, ne, ot.width, ot.height);
        }
        for (let ot = 0; ot < 6; ot++)
          if (ht) {
            Kt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, 0, 0, Dt[ot].width, Dt[ot].height, Xt, wt, Dt[ot].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, ne, Dt[ot].width, Dt[ot].height, 0, Xt, wt, Dt[ot].data);
            for (let Et = 0; Et < J.length; Et++) {
              const jt = J[Et].image[ot].image;
              Kt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et + 1, 0, 0, jt.width, jt.height, Xt, wt, jt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et + 1, ne, jt.width, jt.height, 0, Xt, wt, jt.data);
            }
          } else {
            Kt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, 0, 0, Xt, wt, Dt[ot]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, 0, ne, Xt, wt, Dt[ot]);
            for (let Et = 0; Et < J.length; Et++) {
              const yt = J[Et];
              Kt ? N && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et + 1, 0, 0, Xt, wt, yt.image[ot]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + ot, Et + 1, ne, Xt, wt, yt.image[ot]);
            }
          }
      }
      p(y) && m(i.TEXTURE_CUBE_MAP), Q.__version = st.version, y.onUpdate && y.onUpdate(y);
    }
    A.__version = y.version;
  }
  function bt(A, y, G, K, st, Q) {
    const Nt = r.convert(G.format, G.colorSpace), gt = r.convert(G.type), Ct = M(G.internalFormat, Nt, gt, G.colorSpace), Jt = n.get(y), ht = n.get(G);
    if (ht.__renderTarget = y, !Jt.__hasExternalTextures) {
      const Dt = Math.max(1, y.width >> Q), Vt = Math.max(1, y.height >> Q);
      st === i.TEXTURE_3D || st === i.TEXTURE_2D_ARRAY ? e.texImage3D(st, Q, Ct, Dt, Vt, y.depth, 0, Nt, gt, null) : e.texImage2D(st, Q, Ct, Dt, Vt, 0, Nt, gt, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, A), Mt(y) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, K, st, ht.__webglTexture, 0, tt(y)) : (st === i.TEXTURE_2D || st >= i.TEXTURE_CUBE_MAP_POSITIVE_X && st <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, K, st, ht.__webglTexture, Q), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function mt(A, y, G) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, A), y.depthBuffer) {
      const K = y.depthTexture, st = K && K.isDepthTexture ? K.type : null, Q = x(y.stencilBuffer, st), Nt = y.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, gt = tt(y);
      Mt(y) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, gt, Q, y.width, y.height) : G ? i.renderbufferStorageMultisample(i.RENDERBUFFER, gt, Q, y.width, y.height) : i.renderbufferStorage(i.RENDERBUFFER, Q, y.width, y.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Nt, i.RENDERBUFFER, A);
    } else {
      const K = y.textures;
      for (let st = 0; st < K.length; st++) {
        const Q = K[st], Nt = r.convert(Q.format, Q.colorSpace), gt = r.convert(Q.type), Ct = M(Q.internalFormat, Nt, gt, Q.colorSpace), Jt = tt(y);
        G && Mt(y) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Jt, Ct, y.width, y.height) : Mt(y) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Jt, Ct, y.width, y.height) : i.renderbufferStorage(i.RENDERBUFFER, Ct, y.width, y.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function kt(A, y) {
    if (y && y.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, A), !(y.depthTexture && y.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const K = n.get(y.depthTexture);
    K.__renderTarget = y, (!K.__webglTexture || y.depthTexture.image.width !== y.width || y.depthTexture.image.height !== y.height) && (y.depthTexture.image.width = y.width, y.depthTexture.image.height = y.height, y.depthTexture.needsUpdate = !0), it(y.depthTexture, 0);
    const st = K.__webglTexture, Q = tt(y);
    if (y.depthTexture.format === 1026)
      Mt(y) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, st, 0, Q) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, st, 0);
    else if (y.depthTexture.format === 1027)
      Mt(y) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, st, 0, Q) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, st, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Ht(A) {
    const y = n.get(A), G = A.isWebGLCubeRenderTarget === !0;
    if (y.__boundDepthTexture !== A.depthTexture) {
      const K = A.depthTexture;
      if (y.__depthDisposeCallback && y.__depthDisposeCallback(), K) {
        const st = () => {
          delete y.__boundDepthTexture, delete y.__depthDisposeCallback, K.removeEventListener("dispose", st);
        };
        K.addEventListener("dispose", st), y.__depthDisposeCallback = st;
      }
      y.__boundDepthTexture = K;
    }
    if (A.depthTexture && !y.__autoAllocateDepthBuffer) {
      if (G) throw new Error("target.depthTexture not supported in Cube render targets");
      kt(y.__webglFramebuffer, A);
    } else if (G) {
      y.__webglDepthbuffer = [];
      for (let K = 0; K < 6; K++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, y.__webglFramebuffer[K]), y.__webglDepthbuffer[K] === void 0)
          y.__webglDepthbuffer[K] = i.createRenderbuffer(), mt(y.__webglDepthbuffer[K], A, !1);
        else {
          const st = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Q = y.__webglDepthbuffer[K];
          i.bindRenderbuffer(i.RENDERBUFFER, Q), i.framebufferRenderbuffer(i.FRAMEBUFFER, st, i.RENDERBUFFER, Q);
        }
    } else if (e.bindFramebuffer(i.FRAMEBUFFER, y.__webglFramebuffer), y.__webglDepthbuffer === void 0)
      y.__webglDepthbuffer = i.createRenderbuffer(), mt(y.__webglDepthbuffer, A, !1);
    else {
      const K = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, st = y.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, st), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, st);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Wt(A, y, G) {
    const K = n.get(A);
    y !== void 0 && bt(K.__webglFramebuffer, A, A.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), G !== void 0 && Ht(A);
  }
  function se(A) {
    const y = A.texture, G = n.get(A), K = n.get(y);
    A.addEventListener("dispose", D);
    const st = A.textures, Q = A.isWebGLCubeRenderTarget === !0, Nt = st.length > 1;
    if (Nt || (K.__webglTexture === void 0 && (K.__webglTexture = i.createTexture()), K.__version = y.version, o.memory.textures++), Q) {
      G.__webglFramebuffer = [];
      for (let gt = 0; gt < 6; gt++)
        if (y.mipmaps && y.mipmaps.length > 0) {
          G.__webglFramebuffer[gt] = [];
          for (let Ct = 0; Ct < y.mipmaps.length; Ct++)
            G.__webglFramebuffer[gt][Ct] = i.createFramebuffer();
        } else
          G.__webglFramebuffer[gt] = i.createFramebuffer();
    } else {
      if (y.mipmaps && y.mipmaps.length > 0) {
        G.__webglFramebuffer = [];
        for (let gt = 0; gt < y.mipmaps.length; gt++)
          G.__webglFramebuffer[gt] = i.createFramebuffer();
      } else
        G.__webglFramebuffer = i.createFramebuffer();
      if (Nt)
        for (let gt = 0, Ct = st.length; gt < Ct; gt++) {
          const Jt = n.get(st[gt]);
          Jt.__webglTexture === void 0 && (Jt.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (A.samples > 0 && Mt(A) === !1) {
        G.__webglMultisampledFramebuffer = i.createFramebuffer(), G.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, G.__webglMultisampledFramebuffer);
        for (let gt = 0; gt < st.length; gt++) {
          const Ct = st[gt];
          G.__webglColorRenderbuffer[gt] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, G.__webglColorRenderbuffer[gt]);
          const Jt = r.convert(Ct.format, Ct.colorSpace), ht = r.convert(Ct.type), Dt = M(Ct.internalFormat, Jt, ht, Ct.colorSpace, A.isXRRenderTarget === !0), Vt = tt(A);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Vt, Dt, A.width, A.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + gt, i.RENDERBUFFER, G.__webglColorRenderbuffer[gt]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), A.depthBuffer && (G.__webglDepthRenderbuffer = i.createRenderbuffer(), mt(G.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, K.__webglTexture), $t(i.TEXTURE_CUBE_MAP, y);
      for (let gt = 0; gt < 6; gt++)
        if (y.mipmaps && y.mipmaps.length > 0)
          for (let Ct = 0; Ct < y.mipmaps.length; Ct++)
            bt(G.__webglFramebuffer[gt][Ct], A, y, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + gt, Ct);
        else
          bt(G.__webglFramebuffer[gt], A, y, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + gt, 0);
      p(y) && m(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Nt) {
      for (let gt = 0, Ct = st.length; gt < Ct; gt++) {
        const Jt = st[gt], ht = n.get(Jt);
        e.bindTexture(i.TEXTURE_2D, ht.__webglTexture), $t(i.TEXTURE_2D, Jt), bt(G.__webglFramebuffer, A, Jt, i.COLOR_ATTACHMENT0 + gt, i.TEXTURE_2D, 0), p(Jt) && m(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let gt = i.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (gt = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(gt, K.__webglTexture), $t(gt, y), y.mipmaps && y.mipmaps.length > 0)
        for (let Ct = 0; Ct < y.mipmaps.length; Ct++)
          bt(G.__webglFramebuffer[Ct], A, y, i.COLOR_ATTACHMENT0, gt, Ct);
      else
        bt(G.__webglFramebuffer, A, y, i.COLOR_ATTACHMENT0, gt, 0);
      p(y) && m(gt), e.unbindTexture();
    }
    A.depthBuffer && Ht(A);
  }
  function rt(A) {
    const y = A.textures;
    for (let G = 0, K = y.length; G < K; G++) {
      const st = y[G];
      if (p(st)) {
        const Q = w(A), Nt = n.get(st).__webglTexture;
        e.bindTexture(Q, Nt), m(Q), e.unbindTexture();
      }
    }
  }
  const at = [], R = [];
  function It(A) {
    if (A.samples > 0) {
      if (Mt(A) === !1) {
        const y = A.textures, G = A.width, K = A.height;
        let st = i.COLOR_BUFFER_BIT;
        const Q = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Nt = n.get(A), gt = y.length > 1;
        if (gt)
          for (let Ct = 0; Ct < y.length; Ct++)
            e.bindFramebuffer(i.FRAMEBUFFER, Nt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ct, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Nt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ct, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, Nt.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Nt.__webglFramebuffer);
        for (let Ct = 0; Ct < y.length; Ct++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (st |= i.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (st |= i.STENCIL_BUFFER_BIT)), gt) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Nt.__webglColorRenderbuffer[Ct]);
            const Jt = n.get(y[Ct]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Jt, 0);
          }
          i.blitFramebuffer(0, 0, G, K, 0, 0, G, K, st, i.NEAREST), l === !0 && (at.length = 0, R.length = 0, at.push(i.COLOR_ATTACHMENT0 + Ct), A.depthBuffer && A.resolveDepthBuffer === !1 && (at.push(Q), R.push(Q), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, R)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, at));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), gt)
          for (let Ct = 0; Ct < y.length; Ct++) {
            e.bindFramebuffer(i.FRAMEBUFFER, Nt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ct, i.RENDERBUFFER, Nt.__webglColorRenderbuffer[Ct]);
            const Jt = n.get(y[Ct]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, Nt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ct, i.TEXTURE_2D, Jt, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Nt.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const y = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [y]);
      }
    }
  }
  function tt(A) {
    return Math.min(s.maxSamples, A.samples);
  }
  function Mt(A) {
    const y = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && y.__useRenderToTexture !== !1;
  }
  function ct(A) {
    const y = o.render.frame;
    h.get(A) !== y && (h.set(A, y), A.update());
  }
  function Lt(A, y) {
    const G = A.colorSpace, K = A.format, st = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || G !== Ms && G !== "" && (he.getTransfer(G) === Se ? (K !== 1023 || st !== 1009) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", G)), y;
  }
  function At(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (c.width = A.naturalWidth || A.width, c.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (c.width = A.displayWidth, c.height = A.displayHeight) : (c.width = A.width, c.height = A.height), c;
  }
  this.allocateTextureUnit = V, this.resetTextureUnits = W, this.setTexture2D = it, this.setTexture2DArray = $, this.setTexture3D = lt, this.setTextureCube = j, this.rebindTextures = Wt, this.setupRenderTarget = se, this.updateRenderTargetMipmap = rt, this.updateMultisampleRenderTarget = It, this.setupDepthRenderbuffer = Ht, this.setupFrameBufferTexture = bt, this.useMultisampledRTT = Mt;
}
function C0(i, t) {
  function e(n, s = "") {
    let r;
    const o = he.getTransfer(s);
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
      if (o === Se)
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
        if (n === 36196 || n === 37492) return o === Se ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === 37496) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === 37808 || n === 37809 || n === 37810 || n === 37811 || n === 37812 || n === 37813 || n === 37814 || n === 37815 || n === 37816 || n === 37817 || n === 37818 || n === 37819 || n === 37820 || n === 37821)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === 37808) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === 37809) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === 37810) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === 37811) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === 37812) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === 37813) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === 37814) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === 37815) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === 37816) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === 37817) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === 37818) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === 37819) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === 37820) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === 37821) return o === Se ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === 36492 || n === 36494 || n === 36495)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === 36492) return o === Se ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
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
class R0 extends pn {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class ye extends Fe {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const P0 = { type: "move" };
class Ea {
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
    let s = null, r = null, o = null;
    const a = this._targetRay, l = this._grip, c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        o = !0;
        for (const g of t.hand.values()) {
          const p = e.getJointPose(g, n), m = this._getHandJoint(c, g);
          p !== null && (m.matrix.fromArray(p.transform.matrix), m.matrix.decompose(m.position, m.rotation, m.scale), m.matrixWorldNeedsUpdate = !0, m.jointRadius = p.radius), m.visible = p !== null;
        }
        const h = c.joints["index-finger-tip"], u = c.joints["thumb-tip"], d = h.position.distanceTo(u.position), f = 0.02, _ = 5e-3;
        c.inputState.pinching && d > f + _ ? (c.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !c.inputState.pinching && d <= f - _ && (c.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        l !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.rotation, l.scale), l.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = !1, r.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = !1));
      a !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(P0)));
    }
    return a !== null && (a.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this;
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
const D0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, L0 = `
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
class F0 {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const s = new je(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new Re({
        vertexShader: D0,
        fragmentShader: L0,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new B(new Be(20, 20), n);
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
class I0 extends ys {
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, u = null, d = null, f = null, _ = null;
    const g = new F0(), p = e.getContextAttributes();
    let m = null, w = null;
    const M = [], x = [], U = new nt();
    let C = null;
    const D = new pn();
    D.viewport = new fe();
    const L = new pn();
    L.viewport = new fe();
    const T = [D, L], S = new R0();
    let F = null, W = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(et) {
      let dt = M[et];
      return dt === void 0 && (dt = new Ea(), M[et] = dt), dt.getTargetRaySpace();
    }, this.getControllerGrip = function(et) {
      let dt = M[et];
      return dt === void 0 && (dt = new Ea(), M[et] = dt), dt.getGripSpace();
    }, this.getHand = function(et) {
      let dt = M[et];
      return dt === void 0 && (dt = new Ea(), M[et] = dt), dt.getHandSpace();
    };
    function V(et) {
      const dt = x.indexOf(et.inputSource);
      if (dt === -1)
        return;
      const bt = M[dt];
      bt !== void 0 && (bt.update(et.inputSource, et.frame, c || o), bt.dispatchEvent({ type: et.type, data: et.inputSource }));
    }
    function q() {
      s.removeEventListener("select", V), s.removeEventListener("selectstart", V), s.removeEventListener("selectend", V), s.removeEventListener("squeeze", V), s.removeEventListener("squeezestart", V), s.removeEventListener("squeezeend", V), s.removeEventListener("end", q), s.removeEventListener("inputsourceschange", it);
      for (let et = 0; et < M.length; et++) {
        const dt = x[et];
        dt !== null && (x[et] = null, M[et].disconnect(dt));
      }
      F = null, W = null, g.reset(), t.setRenderTarget(m), f = null, d = null, u = null, s = null, w = null, oe.stop(), n.isPresenting = !1, t.setPixelRatio(C), t.setSize(U.width, U.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(et) {
      r = et, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(et) {
      a = et, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(et) {
      c = et;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return _;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(et) {
      if (s = et, s !== null) {
        if (m = t.getRenderTarget(), s.addEventListener("select", V), s.addEventListener("selectstart", V), s.addEventListener("selectend", V), s.addEventListener("squeeze", V), s.addEventListener("squeezestart", V), s.addEventListener("squeezeend", V), s.addEventListener("end", q), s.addEventListener("inputsourceschange", it), p.xrCompatible !== !0 && await e.makeXRCompatible(), C = t.getPixelRatio(), t.getSize(U), s.renderState.layers === void 0) {
          const dt = {
            antialias: p.antialias,
            alpha: !0,
            depth: p.depth,
            stencil: p.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(s, e, dt), s.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), w = new Sn(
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
          let dt = null, bt = null, mt = null;
          p.depth && (mt = p.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, dt = p.stencil ? 1027 : 1026, bt = p.stencil ? 1020 : 1014);
          const kt = {
            colorFormat: e.RGBA8,
            depthFormat: mt,
            scaleFactor: r
          };
          u = new XRWebGLBinding(s, e), d = u.createProjectionLayer(kt), s.updateRenderState({ layers: [d] }), t.setPixelRatio(1), t.setSize(d.textureWidth, d.textureHeight, !1), w = new Sn(
            d.textureWidth,
            d.textureHeight,
            {
              format: 1023,
              type: 1009,
              depthTexture: new Gh(d.textureWidth, d.textureHeight, bt, void 0, void 0, void 0, void 0, void 0, void 0, dt),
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
    function it(et) {
      for (let dt = 0; dt < et.removed.length; dt++) {
        const bt = et.removed[dt], mt = x.indexOf(bt);
        mt >= 0 && (x[mt] = null, M[mt].disconnect(bt));
      }
      for (let dt = 0; dt < et.added.length; dt++) {
        const bt = et.added[dt];
        let mt = x.indexOf(bt);
        if (mt === -1) {
          for (let Ht = 0; Ht < M.length; Ht++)
            if (Ht >= x.length) {
              x.push(bt), mt = Ht;
              break;
            } else if (x[Ht] === null) {
              x[Ht] = bt, mt = Ht;
              break;
            }
          if (mt === -1) break;
        }
        const kt = M[mt];
        kt && kt.connect(bt);
      }
    }
    const $ = new b(), lt = new b();
    function j(et, dt, bt) {
      $.setFromMatrixPosition(dt.matrixWorld), lt.setFromMatrixPosition(bt.matrixWorld);
      const mt = $.distanceTo(lt), kt = dt.projectionMatrix.elements, Ht = bt.projectionMatrix.elements, Wt = kt[14] / (kt[10] - 1), se = kt[14] / (kt[10] + 1), rt = (kt[9] + 1) / kt[5], at = (kt[9] - 1) / kt[5], R = (kt[8] - 1) / kt[0], It = (Ht[8] + 1) / Ht[0], tt = Wt * R, Mt = Wt * It, ct = mt / (-R + It), Lt = ct * -R;
      if (dt.matrixWorld.decompose(et.position, et.quaternion, et.scale), et.translateX(Lt), et.translateZ(ct), et.matrixWorld.compose(et.position, et.quaternion, et.scale), et.matrixWorldInverse.copy(et.matrixWorld).invert(), kt[10] === -1)
        et.projectionMatrix.copy(dt.projectionMatrix), et.projectionMatrixInverse.copy(dt.projectionMatrixInverse);
      else {
        const At = Wt + ct, A = se + ct, y = tt - Lt, G = Mt + (mt - Lt), K = rt * se / A * At, st = at * se / A * At;
        et.projectionMatrix.makePerspective(y, G, K, st, At, A), et.projectionMatrixInverse.copy(et.projectionMatrix).invert();
      }
    }
    function pt(et, dt) {
      dt === null ? et.matrixWorld.copy(et.matrix) : et.matrixWorld.multiplyMatrices(dt.matrixWorld, et.matrix), et.matrixWorldInverse.copy(et.matrixWorld).invert();
    }
    this.updateCamera = function(et) {
      if (s === null) return;
      let dt = et.near, bt = et.far;
      g.texture !== null && (g.depthNear > 0 && (dt = g.depthNear), g.depthFar > 0 && (bt = g.depthFar)), S.near = L.near = D.near = dt, S.far = L.far = D.far = bt, (F !== S.near || W !== S.far) && (s.updateRenderState({
        depthNear: S.near,
        depthFar: S.far
      }), F = S.near, W = S.far), D.layers.mask = et.layers.mask | 2, L.layers.mask = et.layers.mask | 4, S.layers.mask = D.layers.mask | L.layers.mask;
      const mt = et.parent, kt = S.cameras;
      pt(S, mt);
      for (let Ht = 0; Ht < kt.length; Ht++)
        pt(kt[Ht], mt);
      kt.length === 2 ? j(S, D, L) : S.projectionMatrix.copy(D.projectionMatrix), vt(et, S, mt);
    };
    function vt(et, dt, bt) {
      bt === null ? et.matrix.copy(dt.matrixWorld) : (et.matrix.copy(bt.matrixWorld), et.matrix.invert(), et.matrix.multiply(dt.matrixWorld)), et.matrix.decompose(et.position, et.quaternion, et.scale), et.updateMatrixWorld(!0), et.projectionMatrix.copy(dt.projectionMatrix), et.projectionMatrixInverse.copy(dt.projectionMatrixInverse), et.isPerspectiveCamera && (et.fov = Fa * 2 * Math.atan(1 / et.projectionMatrix.elements[5]), et.zoom = 1);
    }
    this.getCamera = function() {
      return S;
    }, this.getFoveation = function() {
      if (!(d === null && f === null))
        return l;
    }, this.setFoveation = function(et) {
      l = et, d !== null && (d.fixedFoveation = et), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = et);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(S);
    };
    let Pt = null;
    function $t(et, dt) {
      if (h = dt.getViewerPose(c || o), _ = dt, h !== null) {
        const bt = h.views;
        f !== null && (t.setRenderTargetFramebuffer(w, f.framebuffer), t.setRenderTarget(w));
        let mt = !1;
        bt.length !== S.cameras.length && (S.cameras.length = 0, mt = !0);
        for (let Ht = 0; Ht < bt.length; Ht++) {
          const Wt = bt[Ht];
          let se = null;
          if (f !== null)
            se = f.getViewport(Wt);
          else {
            const at = u.getViewSubImage(d, Wt);
            se = at.viewport, Ht === 0 && (t.setRenderTargetTextures(
              w,
              at.colorTexture,
              d.ignoreDepthValues ? void 0 : at.depthStencilTexture
            ), t.setRenderTarget(w));
          }
          let rt = T[Ht];
          rt === void 0 && (rt = new pn(), rt.layers.enable(Ht), rt.viewport = new fe(), T[Ht] = rt), rt.matrix.fromArray(Wt.transform.matrix), rt.matrix.decompose(rt.position, rt.quaternion, rt.scale), rt.projectionMatrix.fromArray(Wt.projectionMatrix), rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(), rt.viewport.set(se.x, se.y, se.width, se.height), Ht === 0 && (S.matrix.copy(rt.matrix), S.matrix.decompose(S.position, S.quaternion, S.scale)), mt === !0 && S.cameras.push(rt);
        }
        const kt = s.enabledFeatures;
        if (kt && kt.includes("depth-sensing")) {
          const Ht = u.getDepthInformation(bt[0]);
          Ht && Ht.isValid && Ht.texture && g.init(t, Ht, s.renderState);
        }
      }
      for (let bt = 0; bt < M.length; bt++) {
        const mt = x[bt], kt = M[bt];
        mt !== null && kt !== void 0 && kt.update(mt, dt, c || o);
      }
      Pt && Pt(et, dt), dt.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: dt }), _ = null;
    }
    const oe = new kh();
    oe.setAnimationLoop($t), this.setAnimationLoop = function(et) {
      Pt = et;
    }, this.dispose = function() {
    };
  }
}
const Si = /* @__PURE__ */ new In(), U0 = /* @__PURE__ */ new ve();
function N0(i, t) {
  function e(p, m) {
    p.matrixAutoUpdate === !0 && p.updateMatrix(), m.value.copy(p.matrix);
  }
  function n(p, m) {
    m.color.getRGB(p.fogColor.value, Bh(i)), m.isFog ? (p.fogNear.value = m.near, p.fogFar.value = m.far) : m.isFogExp2 && (p.fogDensity.value = m.density);
  }
  function s(p, m, w, M, x) {
    m.isMeshBasicMaterial || m.isMeshLambertMaterial ? r(p, m) : m.isMeshToonMaterial ? (r(p, m), u(p, m)) : m.isMeshPhongMaterial ? (r(p, m), h(p, m)) : m.isMeshStandardMaterial ? (r(p, m), d(p, m), m.isMeshPhysicalMaterial && f(p, m, x)) : m.isMeshMatcapMaterial ? (r(p, m), _(p, m)) : m.isMeshDepthMaterial ? r(p, m) : m.isMeshDistanceMaterial ? (r(p, m), g(p, m)) : m.isMeshNormalMaterial ? r(p, m) : m.isLineBasicMaterial ? (o(p, m), m.isLineDashedMaterial && a(p, m)) : m.isPointsMaterial ? l(p, m, w, M) : m.isSpriteMaterial ? c(p, m) : m.isShadowMaterial ? (p.color.value.copy(m.color), p.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = !1);
  }
  function r(p, m) {
    p.opacity.value = m.opacity, m.color && p.diffuse.value.copy(m.color), m.emissive && p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (p.map.value = m.map, e(m.map, p.mapTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, e(m.alphaMap, p.alphaMapTransform)), m.bumpMap && (p.bumpMap.value = m.bumpMap, e(m.bumpMap, p.bumpMapTransform), p.bumpScale.value = m.bumpScale, m.side === 1 && (p.bumpScale.value *= -1)), m.normalMap && (p.normalMap.value = m.normalMap, e(m.normalMap, p.normalMapTransform), p.normalScale.value.copy(m.normalScale), m.side === 1 && p.normalScale.value.negate()), m.displacementMap && (p.displacementMap.value = m.displacementMap, e(m.displacementMap, p.displacementMapTransform), p.displacementScale.value = m.displacementScale, p.displacementBias.value = m.displacementBias), m.emissiveMap && (p.emissiveMap.value = m.emissiveMap, e(m.emissiveMap, p.emissiveMapTransform)), m.specularMap && (p.specularMap.value = m.specularMap, e(m.specularMap, p.specularMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
    const w = t.get(m), M = w.envMap, x = w.envMapRotation;
    M && (p.envMap.value = M, Si.copy(x), Si.x *= -1, Si.y *= -1, Si.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === !1 && (Si.y *= -1, Si.z *= -1), p.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(Si)), p.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1, p.reflectivity.value = m.reflectivity, p.ior.value = m.ior, p.refractionRatio.value = m.refractionRatio), m.lightMap && (p.lightMap.value = m.lightMap, p.lightMapIntensity.value = m.lightMapIntensity, e(m.lightMap, p.lightMapTransform)), m.aoMap && (p.aoMap.value = m.aoMap, p.aoMapIntensity.value = m.aoMapIntensity, e(m.aoMap, p.aoMapTransform));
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
  function _(p, m) {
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
function B0(i, t, e, n) {
  let s = {}, r = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(w, M) {
    const x = M.program;
    n.uniformBlockBinding(w, x);
  }
  function c(w, M) {
    let x = s[w.id];
    x === void 0 && (_(w), x = h(w), s[w.id] = x, w.addEventListener("dispose", p));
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
      for (let T = 0, S = L.length; T < S; T++) {
        const F = L[T];
        if (f(F, C, T, U) === !0) {
          const W = F.__offset, V = Array.isArray(F.value) ? F.value : [F.value];
          let q = 0;
          for (let it = 0; it < V.length; it++) {
            const $ = V[it], lt = g($);
            typeof $ == "number" || typeof $ == "boolean" ? (F.__data[0] = $, i.bufferSubData(i.UNIFORM_BUFFER, W + q, F.__data)) : $.isMatrix3 ? (F.__data[0] = $.elements[0], F.__data[1] = $.elements[1], F.__data[2] = $.elements[2], F.__data[3] = 0, F.__data[4] = $.elements[3], F.__data[5] = $.elements[4], F.__data[6] = $.elements[5], F.__data[7] = 0, F.__data[8] = $.elements[6], F.__data[9] = $.elements[7], F.__data[10] = $.elements[8], F.__data[11] = 0) : ($.toArray(F.__data, q), q += lt.storage / Float32Array.BYTES_PER_ELEMENT);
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
  function _(w) {
    const M = w.uniforms;
    let x = 0;
    const U = 16;
    for (let D = 0, L = M.length; D < L; D++) {
      const T = Array.isArray(M[D]) ? M[D] : [M[D]];
      for (let S = 0, F = T.length; S < F; S++) {
        const W = T[S], V = Array.isArray(W.value) ? W.value : [W.value];
        for (let q = 0, it = V.length; q < it; q++) {
          const $ = V[q], lt = g($), j = x % U, pt = j % lt.boundary, vt = j + pt;
          x += pt, vt !== 0 && U - vt < lt.storage && (x += U - vt), W.__data = new Float32Array(lt.storage / Float32Array.BYTES_PER_ELEMENT), W.__offset = x, x += lt.storage;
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
class z0 {
  constructor(t = {}) {
    const {
      canvas: e = bu(),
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
    const _ = new Uint32Array(4), g = new Int32Array(4);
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
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = De, this.toneMapping = 0, this.toneMappingExposure = 1;
    const x = this;
    let U = !1, C = 0, D = 0, L = null, T = -1, S = null;
    const F = new fe(), W = new fe();
    let V = null;
    const q = new ft(0);
    let it = 0, $ = e.width, lt = e.height, j = 1, pt = null, vt = null;
    const Pt = new fe(0, 0, $, lt), $t = new fe(0, 0, $, lt);
    let oe = !1;
    const et = new Va();
    let dt = !1, bt = !1;
    const mt = new ve(), kt = new ve(), Ht = new b(), Wt = new fe(), se = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let rt = !1;
    function at() {
      return L === null ? j : 1;
    }
    let R = n;
    function It(E, z) {
      return e.getContext(E, z);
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
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r170"), e.addEventListener("webglcontextlost", ot, !1), e.addEventListener("webglcontextrestored", Et, !1), e.addEventListener("webglcontextcreationerror", yt, !1), R === null) {
        const z = "webgl2";
        if (R = It(z, E), R === null)
          throw It(z) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (E) {
      throw console.error("THREE.WebGLRenderer: " + E.message), E;
    }
    let tt, Mt, ct, Lt, At, A, y, G, K, st, Q, Nt, gt, Ct, Jt, ht, Dt, Vt, Xt, wt, ne, Kt, _e, N;
    function _t() {
      tt = new Hp(R), tt.init(), Kt = new C0(R, tt), Mt = new Bp(R, tt, t, Kt), ct = new T0(R, tt), Mt.reverseDepthBuffer && d && ct.buffers.depth.setReversed(!0), Lt = new qp(R), At = new h0(), A = new A0(R, tt, ct, At, Mt, Kt, Lt), y = new Op(x), G = new Vp(x), K = new Ku(R), _e = new Up(R, K), st = new Wp(R, K, Lt, _e), Q = new $p(R, st, K, Lt), Xt = new Yp(R, Mt, A), ht = new zp(At), Nt = new c0(x, y, G, tt, Mt, _e, ht), gt = new N0(x, At), Ct = new d0(), Jt = new _0(tt), Vt = new Ip(x, y, G, ct, Q, f, l), Dt = new w0(x, Q, Mt), N = new B0(R, Lt, Mt, ct), wt = new Np(R, tt, Lt), ne = new Xp(R, tt, Lt), Lt.programs = Nt.programs, x.capabilities = Mt, x.extensions = tt, x.properties = At, x.renderLists = Ct, x.shadowMap = Dt, x.state = ct, x.info = Lt;
    }
    _t();
    const J = new I0(x, R);
    this.xr = J, this.getContext = function() {
      return R;
    }, this.getContextAttributes = function() {
      return R.getContextAttributes();
    }, this.forceContextLoss = function() {
      const E = tt.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      const E = tt.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return j;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (j = E, this.setSize($, lt, !1));
    }, this.getSize = function(E) {
      return E.set($, lt);
    }, this.setSize = function(E, z, H = !0) {
      if (J.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      $ = E, lt = z, e.width = Math.floor(E * j), e.height = Math.floor(z * j), H === !0 && (e.style.width = E + "px", e.style.height = z + "px"), this.setViewport(0, 0, E, z);
    }, this.getDrawingBufferSize = function(E) {
      return E.set($ * j, lt * j).floor();
    }, this.setDrawingBufferSize = function(E, z, H) {
      $ = E, lt = z, j = H, e.width = Math.floor(E * H), e.height = Math.floor(z * H), this.setViewport(0, 0, E, z);
    }, this.getCurrentViewport = function(E) {
      return E.copy(F);
    }, this.getViewport = function(E) {
      return E.copy(Pt);
    }, this.setViewport = function(E, z, H, X) {
      E.isVector4 ? Pt.set(E.x, E.y, E.z, E.w) : Pt.set(E, z, H, X), ct.viewport(F.copy(Pt).multiplyScalar(j).round());
    }, this.getScissor = function(E) {
      return E.copy($t);
    }, this.setScissor = function(E, z, H, X) {
      E.isVector4 ? $t.set(E.x, E.y, E.z, E.w) : $t.set(E, z, H, X), ct.scissor(W.copy($t).multiplyScalar(j).round());
    }, this.getScissorTest = function() {
      return oe;
    }, this.setScissorTest = function(E) {
      ct.setScissorTest(oe = E);
    }, this.setOpaqueSort = function(E) {
      pt = E;
    }, this.setTransparentSort = function(E) {
      vt = E;
    }, this.getClearColor = function(E) {
      return E.copy(Vt.getClearColor());
    }, this.setClearColor = function() {
      Vt.setClearColor.apply(Vt, arguments);
    }, this.getClearAlpha = function() {
      return Vt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Vt.setClearAlpha.apply(Vt, arguments);
    }, this.clear = function(E = !0, z = !0, H = !0) {
      let X = 0;
      if (E) {
        let O = !1;
        if (L !== null) {
          const ut = L.texture.format;
          O = ut === 1033 || ut === 1031 || ut === 1029;
        }
        if (O) {
          const ut = L.texture.type, St = ut === 1009 || ut === 1014 || ut === 1012 || ut === 1020 || ut === 1017 || ut === 1018, Rt = Vt.getClearColor(), Ut = Vt.getClearAlpha(), Gt = Rt.r, Zt = Rt.g, zt = Rt.b;
          St ? (_[0] = Gt, _[1] = Zt, _[2] = zt, _[3] = Ut, R.clearBufferuiv(R.COLOR, 0, _)) : (g[0] = Gt, g[1] = Zt, g[2] = zt, g[3] = Ut, R.clearBufferiv(R.COLOR, 0, g));
        } else
          X |= R.COLOR_BUFFER_BIT;
      }
      z && (X |= R.DEPTH_BUFFER_BIT), H && (X |= R.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), R.clear(X);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", ot, !1), e.removeEventListener("webglcontextrestored", Et, !1), e.removeEventListener("webglcontextcreationerror", yt, !1), Ct.dispose(), Jt.dispose(), At.dispose(), y.dispose(), G.dispose(), Q.dispose(), _e.dispose(), N.dispose(), Nt.dispose(), J.dispose(), J.removeEventListener("sessionstart", Ii), J.removeEventListener("sessionend", hn), Nn.stop();
    };
    function ot(E) {
      E.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), U = !0;
    }
    function Et() {
      console.log("THREE.WebGLRenderer: Context Restored."), U = !1;
      const E = Lt.autoReset, z = Dt.enabled, H = Dt.autoUpdate, X = Dt.needsUpdate, O = Dt.type;
      _t(), Lt.autoReset = E, Dt.enabled = z, Dt.autoUpdate = H, Dt.needsUpdate = X, Dt.type = O;
    }
    function yt(E) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function jt(E) {
      const z = E.target;
      z.removeEventListener("dispose", jt), Ee(z);
    }
    function Ee(E) {
      Ie(E), At.remove(E);
    }
    function Ie(E) {
      const z = At.get(E).programs;
      z !== void 0 && (z.forEach(function(H) {
        Nt.releaseProgram(H);
      }), E.isShaderMaterial && Nt.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, z, H, X, O, ut) {
      z === null && (z = se);
      const St = O.isMesh && O.matrixWorld.determinant() < 0, Rt = bs(E, z, H, X, O);
      ct.setMaterial(X, St);
      let Ut = H.index, Gt = 1;
      if (X.wireframe === !0) {
        if (Ut = st.getWireframeAttribute(H), Ut === void 0) return;
        Gt = 2;
      }
      const Zt = H.drawRange, zt = H.attributes.position;
      let re = Zt.start * Gt, pe = (Zt.start + Zt.count) * Gt;
      ut !== null && (re = Math.max(re, ut.start * Gt), pe = Math.min(pe, (ut.start + ut.count) * Gt)), Ut !== null ? (re = Math.max(re, 0), pe = Math.min(pe, Ut.count)) : zt != null && (re = Math.max(re, 0), pe = Math.min(pe, zt.count));
      const xe = pe - re;
      if (xe < 0 || xe === 1 / 0) return;
      _e.setup(O, X, Rt, H, Ut);
      let Ye, de = wt;
      if (Ut !== null && (Ye = K.get(Ut), de = ne, de.setIndex(Ye)), O.isMesh)
        X.wireframe === !0 ? (ct.setLineWidth(X.wireframeLinewidth * at()), de.setMode(R.LINES)) : de.setMode(R.TRIANGLES);
      else if (O.isLine) {
        let Bt = X.linewidth;
        Bt === void 0 && (Bt = 1), ct.setLineWidth(Bt * at()), O.isLineSegments ? de.setMode(R.LINES) : O.isLineLoop ? de.setMode(R.LINE_LOOP) : de.setMode(R.LINE_STRIP);
      } else O.isPoints ? de.setMode(R.POINTS) : O.isSprite && de.setMode(R.TRIANGLES);
      if (O.isBatchedMesh)
        if (O._multiDrawInstances !== null)
          de.renderMultiDrawInstances(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount, O._multiDrawInstances);
        else if (tt.get("WEBGL_multi_draw"))
          de.renderMultiDraw(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount);
        else {
          const Bt = O._multiDrawStarts, gn = O._multiDrawCounts, le = O._multiDrawCount, nn = Ut ? K.get(Ut).bytesPerElement : 1, zn = At.get(X).currentProgram.getUniforms();
          for (let Pe = 0; Pe < le; Pe++)
            zn.setValue(R, "_gl_DrawID", Pe), de.render(Bt[Pe] / nn, gn[Pe]);
        }
      else if (O.isInstancedMesh)
        de.renderInstances(re, xe, O.count);
      else if (H.isInstancedBufferGeometry) {
        const Bt = H._maxInstanceCount !== void 0 ? H._maxInstanceCount : 1 / 0, gn = Math.min(H.instanceCount, Bt);
        de.renderInstances(re, xe, gn);
      } else
        de.render(re, xe);
    };
    function ue(E, z, H) {
      E.transparent === !0 && E.side === 2 && E.forceSinglePass === !1 ? (E.side = 1, E.needsUpdate = !0, Ni(E, z, H), E.side = 0, E.needsUpdate = !0, Ni(E, z, H), E.side = 2) : Ni(E, z, H);
    }
    this.compile = function(E, z, H = null) {
      H === null && (H = E), m = Jt.get(H), m.init(z), M.push(m), H.traverseVisible(function(O) {
        O.isLight && O.layers.test(z.layers) && (m.pushLight(O), O.castShadow && m.pushShadow(O));
      }), E !== H && E.traverseVisible(function(O) {
        O.isLight && O.layers.test(z.layers) && (m.pushLight(O), O.castShadow && m.pushShadow(O));
      }), m.setupLights();
      const X = /* @__PURE__ */ new Set();
      return E.traverse(function(O) {
        if (!(O.isMesh || O.isPoints || O.isLine || O.isSprite))
          return;
        const ut = O.material;
        if (ut)
          if (Array.isArray(ut))
            for (let St = 0; St < ut.length; St++) {
              const Rt = ut[St];
              ue(Rt, H, O), X.add(Rt);
            }
          else
            ue(ut, H, O), X.add(ut);
      }), M.pop(), m = null, X;
    }, this.compileAsync = function(E, z, H = null) {
      const X = this.compile(E, z, H);
      return new Promise((O) => {
        function ut() {
          if (X.forEach(function(St) {
            At.get(St).currentProgram.isReady() && X.delete(St);
          }), X.size === 0) {
            O(E);
            return;
          }
          setTimeout(ut, 10);
        }
        tt.get("KHR_parallel_shader_compile") !== null ? ut() : setTimeout(ut, 10);
      });
    };
    let en = null;
    function mn(E) {
      en && en(E);
    }
    function Ii() {
      Nn.stop();
    }
    function hn() {
      Nn.start();
    }
    const Nn = new kh();
    Nn.setAnimationLoop(mn), typeof self < "u" && Nn.setContext(self), this.setAnimationLoop = function(E) {
      en = E, J.setAnimationLoop(E), E === null ? Nn.stop() : Nn.start();
    }, J.addEventListener("sessionstart", Ii), J.addEventListener("sessionend", hn), this.render = function(E, z) {
      if (z !== void 0 && z.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (U === !0) return;
      if (E.matrixWorldAutoUpdate === !0 && E.updateMatrixWorld(), z.parent === null && z.matrixWorldAutoUpdate === !0 && z.updateMatrixWorld(), J.enabled === !0 && J.isPresenting === !0 && (J.cameraAutoUpdate === !0 && J.updateCamera(z), z = J.getCamera()), E.isScene === !0 && E.onBeforeRender(x, E, z, L), m = Jt.get(E, M.length), m.init(z), M.push(m), kt.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse), et.setFromProjectionMatrix(kt), bt = this.localClippingEnabled, dt = ht.init(this.clippingPlanes, bt), p = Ct.get(E, w.length), p.init(), w.push(p), J.enabled === !0 && J.isPresenting === !0) {
        const ut = x.xr.getDepthSensingMesh();
        ut !== null && Es(ut, z, -1 / 0, x.sortObjects);
      }
      Es(E, z, 0, x.sortObjects), p.finish(), x.sortObjects === !0 && p.sort(pt, vt), rt = J.enabled === !1 || J.isPresenting === !1 || J.hasDepthSensing() === !1, rt && Vt.addToRenderList(p, E), this.info.render.frame++, dt === !0 && ht.beginShadows();
      const H = m.state.shadowsArray;
      Dt.render(H, E, z), dt === !0 && ht.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const X = p.opaque, O = p.transmissive;
      if (m.setupLights(), z.isArrayCamera) {
        const ut = z.cameras;
        if (O.length > 0)
          for (let St = 0, Rt = ut.length; St < Rt; St++) {
            const Ut = ut[St];
            Ui(X, O, E, Ut);
          }
        rt && Vt.render(E);
        for (let St = 0, Rt = ut.length; St < Rt; St++) {
          const Ut = ut[St];
          hi(p, E, Ut, Ut.viewport);
        }
      } else
        O.length > 0 && Ui(X, O, E, z), rt && Vt.render(E), hi(p, E, z);
      L !== null && (A.updateMultisampleRenderTarget(L), A.updateRenderTargetMipmap(L)), E.isScene === !0 && E.onAfterRender(x, E, z), _e.resetDefaultState(), T = -1, S = null, M.pop(), M.length > 0 ? (m = M[M.length - 1], dt === !0 && ht.setGlobalState(x.clippingPlanes, m.state.camera)) : m = null, w.pop(), w.length > 0 ? p = w[w.length - 1] : p = null;
    };
    function Es(E, z, H, X) {
      if (E.visible === !1) return;
      if (E.layers.test(z.layers)) {
        if (E.isGroup)
          H = E.renderOrder;
        else if (E.isLOD)
          E.autoUpdate === !0 && E.update(z);
        else if (E.isLight)
          m.pushLight(E), E.castShadow && m.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || et.intersectsSprite(E)) {
            X && Wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(kt);
            const St = Q.update(E), Rt = E.material;
            Rt.visible && p.push(E, St, Rt, H, Wt.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || et.intersectsObject(E))) {
          const St = Q.update(E), Rt = E.material;
          if (X && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), Wt.copy(E.boundingSphere.center)) : (St.boundingSphere === null && St.computeBoundingSphere(), Wt.copy(St.boundingSphere.center)), Wt.applyMatrix4(E.matrixWorld).applyMatrix4(kt)), Array.isArray(Rt)) {
            const Ut = St.groups;
            for (let Gt = 0, Zt = Ut.length; Gt < Zt; Gt++) {
              const zt = Ut[Gt], re = Rt[zt.materialIndex];
              re && re.visible && p.push(E, St, re, H, Wt.z, zt);
            }
          } else Rt.visible && p.push(E, St, Rt, H, Wt.z, null);
        }
      }
      const ut = E.children;
      for (let St = 0, Rt = ut.length; St < Rt; St++)
        Es(ut[St], z, H, X);
    }
    function hi(E, z, H, X) {
      const O = E.opaque, ut = E.transmissive, St = E.transparent;
      m.setupLightsView(H), dt === !0 && ht.setGlobalState(x.clippingPlanes, H), X && ct.viewport(F.copy(X)), O.length > 0 && Bn(O, z, H), ut.length > 0 && Bn(ut, z, H), St.length > 0 && Bn(St, z, H), ct.buffers.depth.setTest(!0), ct.buffers.depth.setMask(!0), ct.buffers.color.setMask(!0), ct.setPolygonOffset(!1);
    }
    function Ui(E, z, H, X) {
      if ((H.isScene === !0 ? H.overrideMaterial : null) !== null)
        return;
      m.state.transmissionRenderTarget[X.id] === void 0 && (m.state.transmissionRenderTarget[X.id] = new Sn(1, 1, {
        generateMipmaps: !0,
        type: tt.has("EXT_color_buffer_half_float") || tt.has("EXT_color_buffer_float") ? 1016 : 1009,
        minFilter: 1008,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: he.workingColorSpace
      }));
      const ut = m.state.transmissionRenderTarget[X.id], St = X.viewport || F;
      ut.setSize(St.z, St.w);
      const Rt = x.getRenderTarget();
      x.setRenderTarget(ut), x.getClearColor(q), it = x.getClearAlpha(), it < 1 && x.setClearColor(16777215, 0.5), x.clear(), rt && Vt.render(H);
      const Ut = x.toneMapping;
      x.toneMapping = 0;
      const Gt = X.viewport;
      if (X.viewport !== void 0 && (X.viewport = void 0), m.setupLightsView(X), dt === !0 && ht.setGlobalState(x.clippingPlanes, X), Bn(E, H, X), A.updateMultisampleRenderTarget(ut), A.updateRenderTargetMipmap(ut), tt.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Zt = !1;
        for (let zt = 0, re = z.length; zt < re; zt++) {
          const pe = z[zt], xe = pe.object, Ye = pe.geometry, de = pe.material, Bt = pe.group;
          if (de.side === 2 && xe.layers.test(X.layers)) {
            const gn = de.side;
            de.side = 1, de.needsUpdate = !0, lr(xe, H, X, Ye, de, Bt), de.side = gn, de.needsUpdate = !0, Zt = !0;
          }
        }
        Zt === !0 && (A.updateMultisampleRenderTarget(ut), A.updateRenderTargetMipmap(ut));
      }
      x.setRenderTarget(Rt), x.setClearColor(q, it), Gt !== void 0 && (X.viewport = Gt), x.toneMapping = Ut;
    }
    function Bn(E, z, H) {
      const X = z.isScene === !0 ? z.overrideMaterial : null;
      for (let O = 0, ut = E.length; O < ut; O++) {
        const St = E[O], Rt = St.object, Ut = St.geometry, Gt = X === null ? St.material : X, Zt = St.group;
        Rt.layers.test(H.layers) && lr(Rt, z, H, Ut, Gt, Zt);
      }
    }
    function lr(E, z, H, X, O, ut) {
      E.onBeforeRender(x, z, H, X, O, ut), E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix), O.onBeforeRender(x, z, H, X, E, ut), O.transparent === !0 && O.side === 2 && O.forceSinglePass === !1 ? (O.side = 1, O.needsUpdate = !0, x.renderBufferDirect(H, z, X, O, E, ut), O.side = 0, O.needsUpdate = !0, x.renderBufferDirect(H, z, X, O, E, ut), O.side = 2) : x.renderBufferDirect(H, z, X, O, E, ut), E.onAfterRender(x, z, H, X, O, ut);
    }
    function Ni(E, z, H) {
      z.isScene !== !0 && (z = se);
      const X = At.get(E), O = m.state.lights, ut = m.state.shadowsArray, St = O.state.version, Rt = Nt.getParameters(E, O.state, ut, z, H), Ut = Nt.getProgramCacheKey(Rt);
      let Gt = X.programs;
      X.environment = E.isMeshStandardMaterial ? z.environment : null, X.fog = z.fog, X.envMap = (E.isMeshStandardMaterial ? G : y).get(E.envMap || X.environment), X.envMapRotation = X.environment !== null && E.envMap === null ? z.environmentRotation : E.envMapRotation, Gt === void 0 && (E.addEventListener("dispose", jt), Gt = /* @__PURE__ */ new Map(), X.programs = Gt);
      let Zt = Gt.get(Ut);
      if (Zt !== void 0) {
        if (X.currentProgram === Zt && X.lightsStateVersion === St)
          return Ts(E, Rt), Zt;
      } else
        Rt.uniforms = Nt.getUniforms(E), E.onBeforeCompile(Rt, x), Zt = Nt.acquireProgram(Rt, Ut), Gt.set(Ut, Zt), X.uniforms = Rt.uniforms;
      const zt = X.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === !0) && (zt.clippingPlanes = ht.uniform), Ts(E, Rt), X.needsLights = Bi(E), X.lightsStateVersion = St, X.needsLights && (zt.ambientLightColor.value = O.state.ambient, zt.lightProbe.value = O.state.probe, zt.directionalLights.value = O.state.directional, zt.directionalLightShadows.value = O.state.directionalShadow, zt.spotLights.value = O.state.spot, zt.spotLightShadows.value = O.state.spotShadow, zt.rectAreaLights.value = O.state.rectArea, zt.ltc_1.value = O.state.rectAreaLTC1, zt.ltc_2.value = O.state.rectAreaLTC2, zt.pointLights.value = O.state.point, zt.pointLightShadows.value = O.state.pointShadow, zt.hemisphereLights.value = O.state.hemi, zt.directionalShadowMap.value = O.state.directionalShadowMap, zt.directionalShadowMatrix.value = O.state.directionalShadowMatrix, zt.spotShadowMap.value = O.state.spotShadowMap, zt.spotLightMatrix.value = O.state.spotLightMatrix, zt.spotLightMap.value = O.state.spotLightMap, zt.pointShadowMap.value = O.state.pointShadowMap, zt.pointShadowMatrix.value = O.state.pointShadowMatrix), X.currentProgram = Zt, X.uniformsList = null, Zt;
    }
    function ui(E) {
      if (E.uniformsList === null) {
        const z = E.currentProgram.getUniforms();
        E.uniformsList = lo.seqWithValue(z.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function Ts(E, z) {
      const H = At.get(E);
      H.outputColorSpace = z.outputColorSpace, H.batching = z.batching, H.batchingColor = z.batchingColor, H.instancing = z.instancing, H.instancingColor = z.instancingColor, H.instancingMorph = z.instancingMorph, H.skinning = z.skinning, H.morphTargets = z.morphTargets, H.morphNormals = z.morphNormals, H.morphColors = z.morphColors, H.morphTargetsCount = z.morphTargetsCount, H.numClippingPlanes = z.numClippingPlanes, H.numIntersection = z.numClipIntersection, H.vertexAlphas = z.vertexAlphas, H.vertexTangents = z.vertexTangents, H.toneMapping = z.toneMapping;
    }
    function bs(E, z, H, X, O) {
      z.isScene !== !0 && (z = se), A.resetTextureUnits();
      const ut = z.fog, St = X.isMeshStandardMaterial ? z.environment : null, Rt = L === null ? x.outputColorSpace : L.isXRRenderTarget === !0 ? L.texture.colorSpace : Ms, Ut = (X.isMeshStandardMaterial ? G : y).get(X.envMap || St), Gt = X.vertexColors === !0 && !!H.attributes.color && H.attributes.color.itemSize === 4, Zt = !!H.attributes.tangent && (!!X.normalMap || X.anisotropy > 0), zt = !!H.morphAttributes.position, re = !!H.morphAttributes.normal, pe = !!H.morphAttributes.color;
      let xe = 0;
      X.toneMapped && (L === null || L.isXRRenderTarget === !0) && (xe = x.toneMapping);
      const Ye = H.morphAttributes.position || H.morphAttributes.normal || H.morphAttributes.color, de = Ye !== void 0 ? Ye.length : 0, Bt = At.get(X), gn = m.state.lights;
      if (dt === !0 && (bt === !0 || E !== S)) {
        const $e = E === S && X.id === T;
        ht.setState(X, E, $e);
      }
      let le = !1;
      X.version === Bt.__version ? (Bt.needsLights && Bt.lightsStateVersion !== gn.state.version || Bt.outputColorSpace !== Rt || O.isBatchedMesh && Bt.batching === !1 || !O.isBatchedMesh && Bt.batching === !0 || O.isBatchedMesh && Bt.batchingColor === !0 && O.colorTexture === null || O.isBatchedMesh && Bt.batchingColor === !1 && O.colorTexture !== null || O.isInstancedMesh && Bt.instancing === !1 || !O.isInstancedMesh && Bt.instancing === !0 || O.isSkinnedMesh && Bt.skinning === !1 || !O.isSkinnedMesh && Bt.skinning === !0 || O.isInstancedMesh && Bt.instancingColor === !0 && O.instanceColor === null || O.isInstancedMesh && Bt.instancingColor === !1 && O.instanceColor !== null || O.isInstancedMesh && Bt.instancingMorph === !0 && O.morphTexture === null || O.isInstancedMesh && Bt.instancingMorph === !1 && O.morphTexture !== null || Bt.envMap !== Ut || X.fog === !0 && Bt.fog !== ut || Bt.numClippingPlanes !== void 0 && (Bt.numClippingPlanes !== ht.numPlanes || Bt.numIntersection !== ht.numIntersection) || Bt.vertexAlphas !== Gt || Bt.vertexTangents !== Zt || Bt.morphTargets !== zt || Bt.morphNormals !== re || Bt.morphColors !== pe || Bt.toneMapping !== xe || Bt.morphTargetsCount !== de) && (le = !0) : (le = !0, Bt.__version = X.version);
      let nn = Bt.currentProgram;
      le === !0 && (nn = Ni(X, z, O));
      let zn = !1, Pe = !1, di = !1;
      const Me = nn.getUniforms(), ln = Bt.uniforms;
      if (ct.useProgram(nn.program) && (zn = !0, Pe = !0, di = !0), X.id !== T && (T = X.id, Pe = !0), zn || S !== E) {
        ct.buffers.depth.getReversed() ? (mt.copy(E.projectionMatrix), Cu(mt), Ru(mt), Me.setValue(R, "projectionMatrix", mt)) : Me.setValue(R, "projectionMatrix", E.projectionMatrix), Me.setValue(R, "viewMatrix", E.matrixWorldInverse);
        const Cn = Me.map.cameraPosition;
        Cn !== void 0 && Cn.setValue(R, Ht.setFromMatrixPosition(E.matrixWorld)), Mt.logarithmicDepthBuffer && Me.setValue(
          R,
          "logDepthBufFC",
          2 / (Math.log(E.far + 1) / Math.LN2)
        ), (X.isMeshPhongMaterial || X.isMeshToonMaterial || X.isMeshLambertMaterial || X.isMeshBasicMaterial || X.isMeshStandardMaterial || X.isShaderMaterial) && Me.setValue(R, "isOrthographic", E.isOrthographicCamera === !0), S !== E && (S = E, Pe = !0, di = !0);
      }
      if (O.isSkinnedMesh) {
        Me.setOptional(R, O, "bindMatrix"), Me.setOptional(R, O, "bindMatrixInverse");
        const $e = O.skeleton;
        $e && ($e.boneTexture === null && $e.computeBoneTexture(), Me.setValue(R, "boneTexture", $e.boneTexture, A));
      }
      O.isBatchedMesh && (Me.setOptional(R, O, "batchingTexture"), Me.setValue(R, "batchingTexture", O._matricesTexture, A), Me.setOptional(R, O, "batchingIdTexture"), Me.setValue(R, "batchingIdTexture", O._indirectTexture, A), Me.setOptional(R, O, "batchingColorTexture"), O._colorsTexture !== null && Me.setValue(R, "batchingColorTexture", O._colorsTexture, A));
      const An = H.morphAttributes;
      if ((An.position !== void 0 || An.normal !== void 0 || An.color !== void 0) && Xt.update(O, H, nn), (Pe || Bt.receiveShadow !== O.receiveShadow) && (Bt.receiveShadow = O.receiveShadow, Me.setValue(R, "receiveShadow", O.receiveShadow)), X.isMeshGouraudMaterial && X.envMap !== null && (ln.envMap.value = Ut, ln.flipEnvMap.value = Ut.isCubeTexture && Ut.isRenderTargetTexture === !1 ? -1 : 1), X.isMeshStandardMaterial && X.envMap === null && z.environment !== null && (ln.envMapIntensity.value = z.environmentIntensity), Pe && (Me.setValue(R, "toneMappingExposure", x.toneMappingExposure), Bt.needsLights && As(ln, di), ut && X.fog === !0 && gt.refreshFogUniforms(ln, ut), gt.refreshMaterialUniforms(ln, X, j, lt, m.state.transmissionRenderTarget[E.id]), lo.upload(R, ui(Bt), ln, A)), X.isShaderMaterial && X.uniformsNeedUpdate === !0 && (lo.upload(R, ui(Bt), ln, A), X.uniformsNeedUpdate = !1), X.isSpriteMaterial && Me.setValue(R, "center", O.center), Me.setValue(R, "modelViewMatrix", O.modelViewMatrix), Me.setValue(R, "normalMatrix", O.normalMatrix), Me.setValue(R, "modelMatrix", O.matrixWorld), X.isShaderMaterial || X.isRawShaderMaterial) {
        const $e = X.uniformsGroups;
        for (let Cn = 0, vn = $e.length; Cn < vn; Cn++) {
          const Cs = $e[Cn];
          N.update(Cs, nn), N.bind(Cs, nn);
        }
      }
      return nn;
    }
    function As(E, z) {
      E.ambientLightColor.needsUpdate = z, E.lightProbe.needsUpdate = z, E.directionalLights.needsUpdate = z, E.directionalLightShadows.needsUpdate = z, E.pointLights.needsUpdate = z, E.pointLightShadows.needsUpdate = z, E.spotLights.needsUpdate = z, E.spotLightShadows.needsUpdate = z, E.rectAreaLights.needsUpdate = z, E.hemisphereLights.needsUpdate = z;
    }
    function Bi(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return C;
    }, this.getActiveMipmapLevel = function() {
      return D;
    }, this.getRenderTarget = function() {
      return L;
    }, this.setRenderTargetTextures = function(E, z, H) {
      At.get(E.texture).__webglTexture = z, At.get(E.depthTexture).__webglTexture = H;
      const X = At.get(E);
      X.__hasExternalTextures = !0, X.__autoAllocateDepthBuffer = H === void 0, X.__autoAllocateDepthBuffer || tt.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), X.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(E, z) {
      const H = At.get(E);
      H.__webglFramebuffer = z, H.__useDefaultFramebuffer = z === void 0;
    }, this.setRenderTarget = function(E, z = 0, H = 0) {
      L = E, C = z, D = H;
      let X = !0, O = null, ut = !1, St = !1;
      if (E) {
        const Ut = At.get(E);
        if (Ut.__useDefaultFramebuffer !== void 0)
          ct.bindFramebuffer(R.FRAMEBUFFER, null), X = !1;
        else if (Ut.__webglFramebuffer === void 0)
          A.setupRenderTarget(E);
        else if (Ut.__hasExternalTextures)
          A.rebindTextures(E, At.get(E.texture).__webglTexture, At.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          const zt = E.depthTexture;
          if (Ut.__boundDepthTexture !== zt) {
            if (zt !== null && At.has(zt) && (E.width !== zt.image.width || E.height !== zt.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(E);
          }
        }
        const Gt = E.texture;
        (Gt.isData3DTexture || Gt.isDataArrayTexture || Gt.isCompressedArrayTexture) && (St = !0);
        const Zt = At.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(Zt[z]) ? O = Zt[z][H] : O = Zt[z], ut = !0) : E.samples > 0 && A.useMultisampledRTT(E) === !1 ? O = At.get(E).__webglMultisampledFramebuffer : Array.isArray(Zt) ? O = Zt[H] : O = Zt, F.copy(E.viewport), W.copy(E.scissor), V = E.scissorTest;
      } else
        F.copy(Pt).multiplyScalar(j).floor(), W.copy($t).multiplyScalar(j).floor(), V = oe;
      if (ct.bindFramebuffer(R.FRAMEBUFFER, O) && X && ct.drawBuffers(E, O), ct.viewport(F), ct.scissor(W), ct.setScissorTest(V), ut) {
        const Ut = At.get(E.texture);
        R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_CUBE_MAP_POSITIVE_X + z, Ut.__webglTexture, H);
      } else if (St) {
        const Ut = At.get(E.texture), Gt = z || 0;
        R.framebufferTextureLayer(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, Ut.__webglTexture, H || 0, Gt);
      }
      T = -1;
    }, this.readRenderTargetPixels = function(E, z, H, X, O, ut, St) {
      if (!(E && E.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Rt = At.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && St !== void 0 && (Rt = Rt[St]), Rt) {
        ct.bindFramebuffer(R.FRAMEBUFFER, Rt);
        try {
          const Ut = E.texture, Gt = Ut.format, Zt = Ut.type;
          if (!Mt.textureFormatReadable(Gt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!Mt.textureTypeReadable(Zt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          z >= 0 && z <= E.width - X && H >= 0 && H <= E.height - O && R.readPixels(z, H, X, O, Kt.convert(Gt), Kt.convert(Zt), ut);
        } finally {
          const Ut = L !== null ? At.get(L).__webglFramebuffer : null;
          ct.bindFramebuffer(R.FRAMEBUFFER, Ut);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, z, H, X, O, ut, St) {
      if (!(E && E.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Rt = At.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && St !== void 0 && (Rt = Rt[St]), Rt) {
        const Ut = E.texture, Gt = Ut.format, Zt = Ut.type;
        if (!Mt.textureFormatReadable(Gt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!Mt.textureTypeReadable(Zt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (z >= 0 && z <= E.width - X && H >= 0 && H <= E.height - O) {
          ct.bindFramebuffer(R.FRAMEBUFFER, Rt);
          const zt = R.createBuffer();
          R.bindBuffer(R.PIXEL_PACK_BUFFER, zt), R.bufferData(R.PIXEL_PACK_BUFFER, ut.byteLength, R.STREAM_READ), R.readPixels(z, H, X, O, Kt.convert(Gt), Kt.convert(Zt), 0);
          const re = L !== null ? At.get(L).__webglFramebuffer : null;
          ct.bindFramebuffer(R.FRAMEBUFFER, re);
          const pe = R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return R.flush(), await Au(R, pe, 4), R.bindBuffer(R.PIXEL_PACK_BUFFER, zt), R.getBufferSubData(R.PIXEL_PACK_BUFFER, 0, ut), R.deleteBuffer(zt), R.deleteSync(pe), ut;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(E, z = null, H = 0) {
      E.isTexture !== !0 && (js("WebGLRenderer: copyFramebufferToTexture function signature has changed."), z = arguments[0] || null, E = arguments[1]);
      const X = Math.pow(2, -H), O = Math.floor(E.image.width * X), ut = Math.floor(E.image.height * X), St = z !== null ? z.x : 0, Rt = z !== null ? z.y : 0;
      A.setTexture2D(E, 0), R.copyTexSubImage2D(R.TEXTURE_2D, H, 0, 0, St, Rt, O, ut), ct.unbindTexture();
    }, this.copyTextureToTexture = function(E, z, H = null, X = null, O = 0) {
      E.isTexture !== !0 && (js("WebGLRenderer: copyTextureToTexture function signature has changed."), X = arguments[0] || null, E = arguments[1], z = arguments[2], O = arguments[3] || 0, H = null);
      let ut, St, Rt, Ut, Gt, Zt, zt, re, pe;
      const xe = E.isCompressedTexture ? E.mipmaps[O] : E.image;
      H !== null ? (ut = H.max.x - H.min.x, St = H.max.y - H.min.y, Rt = H.isBox3 ? H.max.z - H.min.z : 1, Ut = H.min.x, Gt = H.min.y, Zt = H.isBox3 ? H.min.z : 0) : (ut = xe.width, St = xe.height, Rt = xe.depth || 1, Ut = 0, Gt = 0, Zt = 0), X !== null ? (zt = X.x, re = X.y, pe = X.z) : (zt = 0, re = 0, pe = 0);
      const Ye = Kt.convert(z.format), de = Kt.convert(z.type);
      let Bt;
      z.isData3DTexture ? (A.setTexture3D(z, 0), Bt = R.TEXTURE_3D) : z.isDataArrayTexture || z.isCompressedArrayTexture ? (A.setTexture2DArray(z, 0), Bt = R.TEXTURE_2D_ARRAY) : (A.setTexture2D(z, 0), Bt = R.TEXTURE_2D), R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, z.flipY), R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL, z.premultiplyAlpha), R.pixelStorei(R.UNPACK_ALIGNMENT, z.unpackAlignment);
      const gn = R.getParameter(R.UNPACK_ROW_LENGTH), le = R.getParameter(R.UNPACK_IMAGE_HEIGHT), nn = R.getParameter(R.UNPACK_SKIP_PIXELS), zn = R.getParameter(R.UNPACK_SKIP_ROWS), Pe = R.getParameter(R.UNPACK_SKIP_IMAGES);
      R.pixelStorei(R.UNPACK_ROW_LENGTH, xe.width), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, xe.height), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Ut), R.pixelStorei(R.UNPACK_SKIP_ROWS, Gt), R.pixelStorei(R.UNPACK_SKIP_IMAGES, Zt);
      const di = E.isDataArrayTexture || E.isData3DTexture, Me = z.isDataArrayTexture || z.isData3DTexture;
      if (E.isRenderTargetTexture || E.isDepthTexture) {
        const ln = At.get(E), An = At.get(z), $e = At.get(ln.__renderTarget), Cn = At.get(An.__renderTarget);
        ct.bindFramebuffer(R.READ_FRAMEBUFFER, $e.__webglFramebuffer), ct.bindFramebuffer(R.DRAW_FRAMEBUFFER, Cn.__webglFramebuffer);
        for (let vn = 0; vn < Rt; vn++)
          di && R.framebufferTextureLayer(R.READ_FRAMEBUFFER, R.COLOR_ATTACHMENT0, At.get(E).__webglTexture, O, Zt + vn), E.isDepthTexture ? (Me && R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER, R.COLOR_ATTACHMENT0, At.get(z).__webglTexture, O, pe + vn), R.blitFramebuffer(Ut, Gt, ut, St, zt, re, ut, St, R.DEPTH_BUFFER_BIT, R.NEAREST)) : Me ? R.copyTexSubImage3D(Bt, O, zt, re, pe + vn, Ut, Gt, ut, St) : R.copyTexSubImage2D(Bt, O, zt, re, pe + vn, Ut, Gt, ut, St);
        ct.bindFramebuffer(R.READ_FRAMEBUFFER, null), ct.bindFramebuffer(R.DRAW_FRAMEBUFFER, null);
      } else
        Me ? E.isDataTexture || E.isData3DTexture ? R.texSubImage3D(Bt, O, zt, re, pe, ut, St, Rt, Ye, de, xe.data) : z.isCompressedArrayTexture ? R.compressedTexSubImage3D(Bt, O, zt, re, pe, ut, St, Rt, Ye, xe.data) : R.texSubImage3D(Bt, O, zt, re, pe, ut, St, Rt, Ye, de, xe) : E.isDataTexture ? R.texSubImage2D(R.TEXTURE_2D, O, zt, re, ut, St, Ye, de, xe.data) : E.isCompressedTexture ? R.compressedTexSubImage2D(R.TEXTURE_2D, O, zt, re, xe.width, xe.height, Ye, xe.data) : R.texSubImage2D(R.TEXTURE_2D, O, zt, re, ut, St, Ye, de, xe);
      R.pixelStorei(R.UNPACK_ROW_LENGTH, gn), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, le), R.pixelStorei(R.UNPACK_SKIP_PIXELS, nn), R.pixelStorei(R.UNPACK_SKIP_ROWS, zn), R.pixelStorei(R.UNPACK_SKIP_IMAGES, Pe), O === 0 && z.generateMipmaps && R.generateMipmap(Bt), ct.unbindTexture();
    }, this.copyTextureToTexture3D = function(E, z, H = null, X = null, O = 0) {
      return E.isTexture !== !0 && (js("WebGLRenderer: copyTextureToTexture3D function signature has changed."), H = arguments[0] || null, X = arguments[1] || null, E = arguments[2], z = arguments[3], O = arguments[4] || 0), js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(E, z, H, X, O);
    }, this.initRenderTarget = function(E) {
      At.get(E).__webglFramebuffer === void 0 && A.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? A.setTextureCube(E, 0) : E.isData3DTexture ? A.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? A.setTexture2DArray(E, 0) : A.setTexture2D(E, 0), ct.unbindTexture();
    }, this.resetState = function() {
      C = 0, D = 0, L = null, ct.reset(), _e.reset();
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
    e.drawingBufferColorspace = he._getDrawingBufferColorSpace(t), e.unpackColorSpace = he._getUnpackColorSpace();
  }
}
class Xa {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = !0, this.name = "", this.color = new ft(t), this.density = e;
  }
  clone() {
    return new Xa(this.color, this.density);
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
class qh extends Fe {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new In(), this.environmentIntensity = 1, this.environmentRotation = new In(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class O0 {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = 35044, this.updateRanges = [], this.version = 0, this.uuid = $n();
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
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = $n()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = $n()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const rn = /* @__PURE__ */ new b();
class uo {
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
      rn.fromBufferAttribute(this, e), rn.applyMatrix4(t), this.setXYZ(e, rn.x, rn.y, rn.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      rn.fromBufferAttribute(this, e), rn.applyNormalMatrix(t), this.setXYZ(e, rn.x, rn.y, rn.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      rn.fromBufferAttribute(this, e), rn.transformDirection(t), this.setXYZ(e, rn.x, rn.y, rn.z);
    return this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.data.stride + this.offset + e];
    return this.normalized && (n = Fn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = we(n, this.array)), this.data.array[t * this.data.stride + this.offset + e] = n, this;
  }
  setX(t, e) {
    return this.normalized && (e = we(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = we(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = we(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = we(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = Fn(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = we(e, this.array), n = we(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = we(e, this.array), n = we(n, this.array), s = we(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = we(e, this.array), n = we(n, this.array), s = we(s, this.array), r = we(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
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
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new uo(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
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
class ai extends ci {
  static get type() {
    return "SpriteMaterial";
  }
  constructor(t) {
    super(), this.isSpriteMaterial = !0, this.color = new ft(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.rotation = t.rotation, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
let as;
const Vs = /* @__PURE__ */ new b(), ls = /* @__PURE__ */ new b(), cs = /* @__PURE__ */ new b(), hs = /* @__PURE__ */ new nt(), Hs = /* @__PURE__ */ new nt(), Yh = /* @__PURE__ */ new ve(), Zr = /* @__PURE__ */ new b(), Ws = /* @__PURE__ */ new b(), jr = /* @__PURE__ */ new b(), nh = /* @__PURE__ */ new nt(), Ta = /* @__PURE__ */ new nt(), ih = /* @__PURE__ */ new nt();
class wi extends Fe {
  constructor(t = new ai()) {
    if (super(), this.isSprite = !0, this.type = "Sprite", as === void 0) {
      as = new Te();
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
      ]), n = new O0(e, 5);
      as.setIndex([0, 1, 2, 0, 2, 3]), as.setAttribute("position", new uo(n, 3, 0, !1)), as.setAttribute("uv", new uo(n, 2, 3, !1));
    }
    this.geometry = as, this.material = t, this.center = new nt(0.5, 0.5);
  }
  raycast(t, e) {
    t.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), ls.setFromMatrixScale(this.matrixWorld), Yh.copy(t.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse, this.matrixWorld), cs.setFromMatrixPosition(this.modelViewMatrix), t.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && ls.multiplyScalar(-cs.z);
    const n = this.material.rotation;
    let s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    const o = this.center;
    Jr(Zr.set(-0.5, -0.5, 0), cs, o, ls, s, r), Jr(Ws.set(0.5, -0.5, 0), cs, o, ls, s, r), Jr(jr.set(0.5, 0.5, 0), cs, o, ls, s, r), nh.set(0, 0), Ta.set(1, 0), ih.set(1, 1);
    let a = t.ray.intersectTriangle(Zr, Ws, jr, !1, Vs);
    if (a === null && (Jr(Ws.set(-0.5, 0.5, 0), cs, o, ls, s, r), Ta.set(0, 1), a = t.ray.intersectTriangle(Zr, jr, Ws, !1, Vs), a === null))
      return;
    const l = t.ray.origin.distanceTo(Vs);
    l < t.near || l > t.far || e.push({
      distance: l,
      point: Vs.clone(),
      uv: yn.getInterpolation(Vs, Zr, Ws, jr, nh, Ta, ih, new nt()),
      face: null,
      object: this
    });
  }
  copy(t, e) {
    return super.copy(t, e), t.center !== void 0 && this.center.copy(t.center), this.material = t.material, this;
  }
}
function Jr(i, t, e, n, s, r) {
  hs.subVectors(i, e).addScalar(0.5).multiply(n), s !== void 0 ? (Hs.x = r * hs.x - s * hs.y, Hs.y = s * hs.x + r * hs.y) : Hs.copy(hs), i.copy(t), i.x += Hs.x, i.y += Hs.y, i.applyMatrix4(Yh);
}
class k0 extends je {
  constructor(t = null, e = 1, n = 1, s, r, o, a, l, c = 1003, h = 1003, u, d) {
    super(null, o, a, l, c, h, s, r, u, d), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Na extends Ce {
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
const us = /* @__PURE__ */ new ve(), sh = /* @__PURE__ */ new ve(), Kr = [], rh = /* @__PURE__ */ new Li(), G0 = /* @__PURE__ */ new ve(), Xs = /* @__PURE__ */ new B(), qs = /* @__PURE__ */ new Fi();
class Ba extends B {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new Na(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++)
      this.setMatrixAt(s, G0);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Li()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, us), rh.copy(t.boundingBox).applyMatrix4(us), this.boundingBox.union(rh);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Fi()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, us), qs.copy(t.boundingSphere).applyMatrix4(us), this.boundingSphere.union(qs);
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
    if (Xs.geometry = this.geometry, Xs.material = this.material, Xs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), qs.copy(this.boundingSphere), qs.applyMatrix4(n), t.ray.intersectsSphere(qs) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, us), sh.multiplyMatrices(n, us), Xs.matrixWorld = sh, Xs.raycast(t, Kr);
        for (let o = 0, a = Kr.length; o < a; o++) {
          const l = Kr[o];
          l.instanceId = r, l.object = this, e.push(l);
        }
        Kr.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Na(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new k0(new Float32Array(s * this.count), s, this.count, 1028, 1015));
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
class $h extends ci {
  static get type() {
    return "LineBasicMaterial";
  }
  constructor(t) {
    super(), this.isLineBasicMaterial = !0, this.color = new ft(16777215), this.map = null, this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.linewidth = t.linewidth, this.linecap = t.linecap, this.linejoin = t.linejoin, this.fog = t.fog, this;
  }
}
const fo = /* @__PURE__ */ new b(), po = /* @__PURE__ */ new b(), oh = /* @__PURE__ */ new ve(), Ys = /* @__PURE__ */ new Ga(), Qr = /* @__PURE__ */ new Fi(), ba = /* @__PURE__ */ new b(), ah = /* @__PURE__ */ new b();
class V0 extends Fe {
  constructor(t = new Te(), e = new $h()) {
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
        fo.fromBufferAttribute(e, s - 1), po.fromBufferAttribute(e, s), n[s] = n[s - 1], n[s] += fo.distanceTo(po);
      t.setAttribute("lineDistance", new ae(n, 1));
    } else
      console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Qr.copy(n.boundingSphere), Qr.applyMatrix4(s), Qr.radius += r, t.ray.intersectsSphere(Qr) === !1) return;
    oh.copy(s).invert(), Ys.copy(t.ray).applyMatrix4(oh);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, d = n.attributes.position;
    if (h !== null) {
      const f = Math.max(0, o.start), _ = Math.min(h.count, o.start + o.count);
      for (let g = f, p = _ - 1; g < p; g += c) {
        const m = h.getX(g), w = h.getX(g + 1), M = to(this, t, Ys, l, m, w);
        M && e.push(M);
      }
      if (this.isLineLoop) {
        const g = h.getX(_ - 1), p = h.getX(f), m = to(this, t, Ys, l, g, p);
        m && e.push(m);
      }
    } else {
      const f = Math.max(0, o.start), _ = Math.min(d.count, o.start + o.count);
      for (let g = f, p = _ - 1; g < p; g += c) {
        const m = to(this, t, Ys, l, g, g + 1);
        m && e.push(m);
      }
      if (this.isLineLoop) {
        const g = to(this, t, Ys, l, _ - 1, f);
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
function to(i, t, e, n, s, r) {
  const o = i.geometry.attributes.position;
  if (fo.fromBufferAttribute(o, s), po.fromBufferAttribute(o, r), e.distanceSqToSegment(fo, po, ba, ah) > n) return;
  ba.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(ba);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      // What do we want? intersection point on the ray or on the segment??
      // point: raycaster.ray.at( distance ),
      point: ah.clone().applyMatrix4(i.matrixWorld),
      index: s,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i
    };
}
const lh = /* @__PURE__ */ new b(), ch = /* @__PURE__ */ new b();
class H0 extends V0 {
  constructor(t, e) {
    super(t, e), this.isLineSegments = !0, this.type = "LineSegments";
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position, n = [];
      for (let s = 0, r = e.count; s < r; s += 2)
        lh.fromBufferAttribute(e, s), ch.fromBufferAttribute(e, s + 1), n[s] = s === 0 ? 0 : n[s - 1], n[s + 1] = n[s] + lh.distanceTo(ch);
      t.setAttribute("lineDistance", new ae(n, 1));
    } else
      console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
}
class Ci extends ci {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new ft(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const hh = /* @__PURE__ */ new ve(), za = /* @__PURE__ */ new Ga(), eo = /* @__PURE__ */ new Fi(), no = /* @__PURE__ */ new b();
class Ei extends Fe {
  constructor(t = new Te(), e = new Ci()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), eo.copy(n.boundingSphere), eo.applyMatrix4(s), eo.radius += r, t.ray.intersectsSphere(eo) === !1) return;
    hh.copy(s).invert(), za.copy(t.ray).applyMatrix4(hh);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = n.index, u = n.attributes.position;
    if (c !== null) {
      const d = Math.max(0, o.start), f = Math.min(c.count, o.start + o.count);
      for (let _ = d, g = f; _ < g; _++) {
        const p = c.getX(_);
        no.fromBufferAttribute(u, p), uh(no, p, l, s, t, e, this);
      }
    } else {
      const d = Math.max(0, o.start), f = Math.min(u.count, o.start + o.count);
      for (let _ = d, g = f; _ < g; _++)
        no.fromBufferAttribute(u, _), uh(no, _, l, s, t, e, this);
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
function uh(i, t, e, n, s, r, o) {
  const a = za.distanceSqToPoint(i);
  if (a < e) {
    const l = new b();
    za.closestPointToPoint(i, l), l.applyMatrix4(n);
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
class qe extends je {
  constructor(t, e, n, s, r, o, a, l, c) {
    super(t, e, n, s, r, o, a, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Un {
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
    const o = this.getPoint(s), a = this.getPoint(r), l = e || (o.isVector2 ? new nt() : new b());
    return l.copy(a).sub(o).normalize(), l;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new b(), s = [], r = [], o = [], a = new b(), l = new ve();
    for (let f = 0; f <= t; f++) {
      const _ = f / t;
      s[f] = this.getTangentAt(_, new b());
    }
    r[0] = new b(), o[0] = new b();
    let c = Number.MAX_VALUE;
    const h = Math.abs(s[0].x), u = Math.abs(s[0].y), d = Math.abs(s[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), a.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0], a), o[0].crossVectors(s[0], r[0]);
    for (let f = 1; f <= t; f++) {
      if (r[f] = r[f - 1].clone(), o[f] = o[f - 1].clone(), a.crossVectors(s[f - 1], s[f]), a.length() > Number.EPSILON) {
        a.normalize();
        const _ = Math.acos(Xe(s[f - 1].dot(s[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(a, _));
      }
      o[f].crossVectors(s[f], r[f]);
    }
    if (e === !0) {
      let f = Math.acos(Xe(r[0].dot(r[t]), -1, 1));
      f /= t, s[0].dot(a.crossVectors(r[0], r[t])) > 0 && (f = -f);
      for (let _ = 1; _ <= t; _++)
        r[_].applyMatrix4(l.makeRotationAxis(s[_], f * _)), o[_].crossVectors(s[_], r[_]);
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
class qa extends Un {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, o = Math.PI * 2, a = !1, l = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  getPoint(t, e = new nt()) {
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
class W0 extends qa {
  constructor(t, e, n, s, r, o) {
    super(t, e, n, n, s, r, o), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function Ya() {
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
const io = /* @__PURE__ */ new b(), Aa = /* @__PURE__ */ new Ya(), Ca = /* @__PURE__ */ new Ya(), Ra = /* @__PURE__ */ new Ya();
class bn extends Un {
  constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new b()) {
    const n = e, s = this.points, r = s.length, o = (r - (this.closed ? 0 : 1)) * t;
    let a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : l === 0 && a === r - 1 && (a = r - 2, l = 1);
    let c, h;
    this.closed || a > 0 ? c = s[(a - 1) % r] : (io.subVectors(s[0], s[1]).add(s[0]), c = io);
    const u = s[a % r], d = s[(a + 1) % r];
    if (this.closed || a + 2 < r ? h = s[(a + 2) % r] : (io.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = io), this.curveType === "centripetal" || this.curveType === "chordal") {
      const f = this.curveType === "chordal" ? 0.5 : 0.25;
      let _ = Math.pow(c.distanceToSquared(u), f), g = Math.pow(u.distanceToSquared(d), f), p = Math.pow(d.distanceToSquared(h), f);
      g < 1e-4 && (g = 1), _ < 1e-4 && (_ = g), p < 1e-4 && (p = g), Aa.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, _, g, p), Ca.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, _, g, p), Ra.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, _, g, p);
    } else this.curveType === "catmullrom" && (Aa.initCatmullRom(c.x, u.x, d.x, h.x, this.tension), Ca.initCatmullRom(c.y, u.y, d.y, h.y, this.tension), Ra.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return n.set(
      Aa.calc(l),
      Ca.calc(l),
      Ra.calc(l)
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
function dh(i, t, e, n, s) {
  const r = (n - t) * 0.5, o = (s - e) * 0.5, a = i * i, l = i * a;
  return (2 * e - 2 * n + r + o) * l + (-3 * e + 3 * n - 2 * r - o) * a + r * i + e;
}
function X0(i, t) {
  const e = 1 - i;
  return e * e * t;
}
function q0(i, t) {
  return 2 * (1 - i) * i * t;
}
function Y0(i, t) {
  return i * i * t;
}
function Ks(i, t, e, n) {
  return X0(i, t) + q0(i, e) + Y0(i, n);
}
function $0(i, t) {
  const e = 1 - i;
  return e * e * e * t;
}
function Z0(i, t) {
  const e = 1 - i;
  return 3 * e * e * i * t;
}
function j0(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function J0(i, t) {
  return i * i * i * t;
}
function Qs(i, t, e, n, s) {
  return $0(i, t) + Z0(i, e) + j0(i, n) + J0(i, s);
}
class Zh extends Un {
  constructor(t = new nt(), e = new nt(), n = new nt(), s = new nt()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new nt()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Qs(t, s.x, r.x, o.x, a.x),
      Qs(t, s.y, r.y, o.y, a.y)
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
class K0 extends Un {
  constructor(t = new b(), e = new b(), n = new b(), s = new b()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new b()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(
      Qs(t, s.x, r.x, o.x, a.x),
      Qs(t, s.y, r.y, o.y, a.y),
      Qs(t, s.z, r.z, o.z, a.z)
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
class jh extends Un {
  constructor(t = new nt(), e = new nt()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new nt()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new nt()) {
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
class Jh extends Un {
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
class Kh extends Un {
  constructor(t = new nt(), e = new nt(), n = new nt()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new nt()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(
      Ks(t, s.x, r.x, o.x),
      Ks(t, s.y, r.y, o.y)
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
class Qh extends Un {
  constructor(t = new b(), e = new b(), n = new b()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new b()) {
    const n = e, s = this.v0, r = this.v1, o = this.v2;
    return n.set(
      Ks(t, s.x, r.x, o.x),
      Ks(t, s.y, r.y, o.y),
      Ks(t, s.z, r.z, o.z)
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
class $a extends Un {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new nt()) {
    const n = e, s = this.points, r = (s.length - 1) * t, o = Math.floor(r), a = r - o, l = s[o === 0 ? o : o - 1], c = s[o], h = s[o > s.length - 2 ? s.length - 1 : o + 1], u = s[o > s.length - 3 ? s.length - 1 : o + 2];
    return n.set(
      dh(a, l.x, c.x, h.x, u.x),
      dh(a, l.y, c.y, h.y, u.y)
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
      this.points.push(new nt().fromArray(s));
    }
    return this;
  }
}
var mo = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: W0,
  CatmullRomCurve3: bn,
  CubicBezierCurve: Zh,
  CubicBezierCurve3: K0,
  EllipseCurve: qa,
  LineCurve: jh,
  LineCurve3: Jh,
  QuadraticBezierCurve: Kh,
  QuadraticBezierCurve3: Qh,
  SplineCurve: $a
});
class Q0 extends Un {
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
      this.curves.push(new mo[n](e, t));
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
      this.curves.push(new mo[s.type]().fromJSON(s));
    }
    return this;
  }
}
class go extends Q0 {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new nt(), t && this.setFromPoints(t);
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
    const n = new jh(this.currentPoint.clone(), new nt(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    const r = new Kh(
      this.currentPoint.clone(),
      new nt(t, e),
      new nt(n, s)
    );
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, o) {
    const a = new Zh(
      this.currentPoint.clone(),
      new nt(t, e),
      new nt(n, s),
      new nt(r, o)
    );
    return this.curves.push(a), this.currentPoint.set(r, o), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new $a(e);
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
    const c = new qa(t, e, n, s, r, o, a, l);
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
class xo extends Te {
  constructor(t = [new nt(0, -0.5), new nt(0.5, 0), new nt(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = {
      points: t,
      segments: e,
      phiStart: n,
      phiLength: s
    }, e = Math.floor(e), s = Xe(s, 0, Math.PI * 2);
    const r = [], o = [], a = [], l = [], c = [], h = 1 / e, u = new b(), d = new nt(), f = new b(), _ = new b(), g = new b();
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
          p = t[w + 1].x - t[w].x, m = t[w + 1].y - t[w].y, f.x = m * 1, f.y = -p, f.z = m * 0, _.copy(f), f.x += g.x, f.y += g.y, f.z += g.z, f.normalize(), l.push(f.x, f.y, f.z), g.copy(_);
      }
    for (let w = 0; w <= e; w++) {
      const M = n + w * h * s, x = Math.sin(M), U = Math.cos(M);
      for (let C = 0; C <= t.length - 1; C++) {
        u.x = t[C].x * x, u.y = t[C].y, u.z = t[C].x * U, o.push(u.x, u.y, u.z), d.x = w / e, d.y = C / (t.length - 1), a.push(d.x, d.y);
        const D = l[3 * C + 0] * x, L = l[3 * C + 1], T = l[3 * C + 0] * U;
        c.push(D, L, T);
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
    return new xo(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class ps extends xo {
  constructor(t = 1, e = 1, n = 4, s = 8) {
    const r = new go();
    r.absarc(0, -e / 2, t, Math.PI * 1.5, 0), r.absarc(0, e / 2, t, 0, Math.PI * 0.5), super(r.getPoints(n), s), this.type = "CapsuleGeometry", this.parameters = {
      radius: t,
      length: e,
      capSegments: n,
      radialSegments: s
    };
  }
  static fromJSON(t) {
    return new ps(t.radius, t.length, t.capSegments, t.radialSegments);
  }
}
class Mn extends Te {
  constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: s
    }, e = Math.max(3, e);
    const r = [], o = [], a = [], l = [], c = new b(), h = new nt();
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
    return new Mn(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class ge extends Te {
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
    let _ = 0;
    const g = [], p = n / 2;
    let m = 0;
    w(), o === !1 && (t > 0 && M(!0), e > 0 && M(!1)), this.setIndex(h), this.setAttribute("position", new ae(u, 3)), this.setAttribute("normal", new ae(d, 3)), this.setAttribute("uv", new ae(f, 2));
    function w() {
      const x = new b(), U = new b();
      let C = 0;
      const D = (e - t) / n;
      for (let L = 0; L <= r; L++) {
        const T = [], S = L / r, F = S * (e - t) + t;
        for (let W = 0; W <= s; W++) {
          const V = W / s, q = V * l + a, it = Math.sin(q), $ = Math.cos(q);
          U.x = F * it, U.y = -S * n + p, U.z = F * $, u.push(U.x, U.y, U.z), x.set(it, D, $).normalize(), d.push(x.x, x.y, x.z), f.push(V, 1 - S), T.push(_++);
        }
        g.push(T);
      }
      for (let L = 0; L < s; L++)
        for (let T = 0; T < r; T++) {
          const S = g[T][L], F = g[T + 1][L], W = g[T + 1][L + 1], V = g[T][L + 1];
          (t > 0 || T !== 0) && (h.push(S, F, V), C += 3), (e > 0 || T !== r - 1) && (h.push(F, W, V), C += 3);
        }
      c.addGroup(m, C, 0), m += C;
    }
    function M(x) {
      const U = _, C = new nt(), D = new b();
      let L = 0;
      const T = x === !0 ? t : e, S = x === !0 ? 1 : -1;
      for (let W = 1; W <= s; W++)
        u.push(0, p * S, 0), d.push(0, S, 0), f.push(0.5, 0.5), _++;
      const F = _;
      for (let W = 0; W <= s; W++) {
        const q = W / s * l + a, it = Math.cos(q), $ = Math.sin(q);
        D.x = T * $, D.y = p * S, D.z = T * it, u.push(D.x, D.y, D.z), d.push(0, S, 0), C.x = it * 0.5 + 0.5, C.y = $ * 0.5 * S + 0.5, f.push(C.x, C.y), _++;
      }
      for (let W = 0; W < s; W++) {
        const V = U + W, q = F + W;
        x === !0 ? h.push(q, q + 1, V) : h.push(q + 1, q, V), L += 3;
      }
      c.addGroup(m, L, x === !0 ? 1 : 2), m += L;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ge(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Dn extends ge {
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
    return new Dn(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Mo extends Te {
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
      const M = new b(), x = new b(), U = new b();
      for (let C = 0; C < e.length; C += 3)
        f(e[C + 0], M), f(e[C + 1], x), f(e[C + 2], U), l(M, x, U, w);
    }
    function l(w, M, x, U) {
      const C = U + 1, D = [];
      for (let L = 0; L <= C; L++) {
        D[L] = [];
        const T = w.clone().lerp(x, L / C), S = M.clone().lerp(x, L / C), F = C - L;
        for (let W = 0; W <= F; W++)
          W === 0 && L === C ? D[L][W] = T : D[L][W] = T.clone().lerp(S, W / F);
      }
      for (let L = 0; L < C; L++)
        for (let T = 0; T < 2 * (C - L) - 1; T++) {
          const S = Math.floor(T / 2);
          T % 2 === 0 ? (d(D[L][S + 1]), d(D[L + 1][S]), d(D[L][S])) : (d(D[L][S + 1]), d(D[L + 1][S + 1]), d(D[L + 1][S]));
        }
    }
    function c(w) {
      const M = new b();
      for (let x = 0; x < r.length; x += 3)
        M.x = r[x + 0], M.y = r[x + 1], M.z = r[x + 2], M.normalize().multiplyScalar(w), r[x + 0] = M.x, r[x + 1] = M.y, r[x + 2] = M.z;
    }
    function h() {
      const w = new b();
      for (let M = 0; M < r.length; M += 3) {
        w.x = r[M + 0], w.y = r[M + 1], w.z = r[M + 2];
        const x = p(w) / 2 / Math.PI + 0.5, U = m(w) / Math.PI + 0.5;
        o.push(x, 1 - U);
      }
      _(), u();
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
    function _() {
      const w = new b(), M = new b(), x = new b(), U = new b(), C = new nt(), D = new nt(), L = new nt();
      for (let T = 0, S = 0; T < r.length; T += 9, S += 6) {
        w.set(r[T + 0], r[T + 1], r[T + 2]), M.set(r[T + 3], r[T + 4], r[T + 5]), x.set(r[T + 6], r[T + 7], r[T + 8]), C.set(o[S + 0], o[S + 1]), D.set(o[S + 2], o[S + 3]), L.set(o[S + 4], o[S + 5]), U.copy(w).add(M).add(x).divideScalar(3);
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
    return new Mo(t.vertices, t.indices, t.radius, t.details);
  }
}
class Za extends Mo {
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
    return new Za(t.radius, t.detail);
  }
}
class ja extends go {
  constructor(t) {
    super(t), this.uuid = $n(), this.type = "Shape", this.holes = [];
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
      this.holes.push(new go().fromJSON(s));
    }
    return this;
  }
}
const tg = {
  triangulate: function(i, t, e = 2) {
    const n = t && t.length, s = n ? t[0] * e : i.length;
    let r = tu(i, 0, s, e, !0);
    const o = [];
    if (!r || r.next === r.prev) return o;
    let a, l, c, h, u, d, f;
    if (n && (r = rg(i, t, r, e)), i.length > 80 * e) {
      a = c = i[0], l = h = i[1];
      for (let _ = e; _ < s; _ += e)
        u = i[_], d = i[_ + 1], u < a && (a = u), d < l && (l = d), u > c && (c = u), d > h && (h = d);
      f = Math.max(c - a, h - l), f = f !== 0 ? 32767 / f : 0;
    }
    return ir(r, o, e, a, l, f, 0), o;
  }
};
function tu(i, t, e, n, s) {
  let r, o;
  if (s === gg(i, t, e, n) > 0)
    for (r = t; r < e; r += n) o = fh(r, i[r], i[r + 1], o);
  else
    for (r = e - n; r >= t; r -= n) o = fh(r, i[r], i[r + 1], o);
  return o && yo(o, o.next) && (rr(o), o = o.next), o;
}
function Di(i, t) {
  if (!i) return i;
  t || (t = i);
  let e = i, n;
  do
    if (n = !1, !e.steiner && (yo(e, e.next) || Le(e.prev, e, e.next) === 0)) {
      if (rr(e), e = t = e.prev, e === e.next) break;
      n = !0;
    } else
      e = e.next;
  while (n || e !== t);
  return t;
}
function ir(i, t, e, n, s, r, o) {
  if (!i) return;
  !o && r && hg(i, n, s, r);
  let a = i, l, c;
  for (; i.prev !== i.next; ) {
    if (l = i.prev, c = i.next, r ? ng(i, n, s, r) : eg(i)) {
      t.push(l.i / e | 0), t.push(i.i / e | 0), t.push(c.i / e | 0), rr(i), i = c.next, a = c.next;
      continue;
    }
    if (i = c, i === a) {
      o ? o === 1 ? (i = ig(Di(i), t, e), ir(i, t, e, n, s, r, 2)) : o === 2 && sg(i, t, e, n, s, r) : ir(Di(i), t, e, n, s, r, 1);
      break;
    }
  }
}
function eg(i) {
  const t = i.prev, e = i, n = i.next;
  if (Le(t, e, n) >= 0) return !1;
  const s = t.x, r = e.x, o = n.x, a = t.y, l = e.y, c = n.y, h = s < r ? s < o ? s : o : r < o ? r : o, u = a < l ? a < c ? a : c : l < c ? l : c, d = s > r ? s > o ? s : o : r > o ? r : o, f = a > l ? a > c ? a : c : l > c ? l : c;
  let _ = n.next;
  for (; _ !== t; ) {
    if (_.x >= h && _.x <= d && _.y >= u && _.y <= f && ms(s, a, r, l, o, c, _.x, _.y) && Le(_.prev, _, _.next) >= 0) return !1;
    _ = _.next;
  }
  return !0;
}
function ng(i, t, e, n) {
  const s = i.prev, r = i, o = i.next;
  if (Le(s, r, o) >= 0) return !1;
  const a = s.x, l = r.x, c = o.x, h = s.y, u = r.y, d = o.y, f = a < l ? a < c ? a : c : l < c ? l : c, _ = h < u ? h < d ? h : d : u < d ? u : d, g = a > l ? a > c ? a : c : l > c ? l : c, p = h > u ? h > d ? h : d : u > d ? u : d, m = Oa(f, _, t, e, n), w = Oa(g, p, t, e, n);
  let M = i.prevZ, x = i.nextZ;
  for (; M && M.z >= m && x && x.z <= w; ) {
    if (M.x >= f && M.x <= g && M.y >= _ && M.y <= p && M !== s && M !== o && ms(a, h, l, u, c, d, M.x, M.y) && Le(M.prev, M, M.next) >= 0 || (M = M.prevZ, x.x >= f && x.x <= g && x.y >= _ && x.y <= p && x !== s && x !== o && ms(a, h, l, u, c, d, x.x, x.y) && Le(x.prev, x, x.next) >= 0)) return !1;
    x = x.nextZ;
  }
  for (; M && M.z >= m; ) {
    if (M.x >= f && M.x <= g && M.y >= _ && M.y <= p && M !== s && M !== o && ms(a, h, l, u, c, d, M.x, M.y) && Le(M.prev, M, M.next) >= 0) return !1;
    M = M.prevZ;
  }
  for (; x && x.z <= w; ) {
    if (x.x >= f && x.x <= g && x.y >= _ && x.y <= p && x !== s && x !== o && ms(a, h, l, u, c, d, x.x, x.y) && Le(x.prev, x, x.next) >= 0) return !1;
    x = x.nextZ;
  }
  return !0;
}
function ig(i, t, e) {
  let n = i;
  do {
    const s = n.prev, r = n.next.next;
    !yo(s, r) && eu(s, n, n.next, r) && sr(s, r) && sr(r, s) && (t.push(s.i / e | 0), t.push(n.i / e | 0), t.push(r.i / e | 0), rr(n), rr(n.next), n = i = r), n = n.next;
  } while (n !== i);
  return Di(n);
}
function sg(i, t, e, n, s, r) {
  let o = i;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && fg(o, a)) {
        let l = nu(o, a);
        o = Di(o, o.next), l = Di(l, l.next), ir(o, t, e, n, s, r, 0), ir(l, t, e, n, s, r, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== i);
}
function rg(i, t, e, n) {
  const s = [];
  let r, o, a, l, c;
  for (r = 0, o = t.length; r < o; r++)
    a = t[r] * n, l = r < o - 1 ? t[r + 1] * n : i.length, c = tu(i, a, l, n, !1), c === c.next && (c.steiner = !0), s.push(dg(c));
  for (s.sort(og), r = 0; r < s.length; r++)
    e = ag(s[r], e);
  return e;
}
function og(i, t) {
  return i.x - t.x;
}
function ag(i, t) {
  const e = lg(i, t);
  if (!e)
    return t;
  const n = nu(e, i);
  return Di(n, n.next), Di(e, e.next);
}
function lg(i, t) {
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
    r >= e.x && e.x >= l && r !== e.x && ms(o < c ? r : n, o, l, c, o < c ? n : r, o, e.x, e.y) && (u = Math.abs(o - e.y) / (r - e.x), sr(e, i) && (u < h || u === h && (e.x > s.x || e.x === s.x && cg(s, e))) && (s = e, h = u)), e = e.next;
  while (e !== a);
  return s;
}
function cg(i, t) {
  return Le(i.prev, i, t.prev) < 0 && Le(t.next, i, i.next) < 0;
}
function hg(i, t, e, n) {
  let s = i;
  do
    s.z === 0 && (s.z = Oa(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i);
  s.prevZ.nextZ = null, s.prevZ = null, ug(s);
}
function ug(i) {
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
function Oa(i, t, e, n, s) {
  return i = (i - e) * s | 0, t = (t - n) * s | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, i | t << 1;
}
function dg(i) {
  let t = i, e = i;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== i);
  return e;
}
function ms(i, t, e, n, s, r, o, a) {
  return (s - o) * (t - a) >= (i - o) * (r - a) && (i - o) * (n - a) >= (e - o) * (t - a) && (e - o) * (r - a) >= (s - o) * (n - a);
}
function fg(i, t) {
  return i.next.i !== t.i && i.prev.i !== t.i && !pg(i, t) && // dones't intersect other edges
  (sr(i, t) && sr(t, i) && mg(i, t) && // locally visible
  (Le(i.prev, i, t.prev) || Le(i, t.prev, t)) || // does not create opposite-facing sectors
  yo(i, t) && Le(i.prev, i, i.next) > 0 && Le(t.prev, t, t.next) > 0);
}
function Le(i, t, e) {
  return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y);
}
function yo(i, t) {
  return i.x === t.x && i.y === t.y;
}
function eu(i, t, e, n) {
  const s = ro(Le(i, t, e)), r = ro(Le(i, t, n)), o = ro(Le(e, n, i)), a = ro(Le(e, n, t));
  return !!(s !== r && o !== a || s === 0 && so(i, e, t) || r === 0 && so(i, n, t) || o === 0 && so(e, i, n) || a === 0 && so(e, t, n));
}
function so(i, t, e) {
  return t.x <= Math.max(i.x, e.x) && t.x >= Math.min(i.x, e.x) && t.y <= Math.max(i.y, e.y) && t.y >= Math.min(i.y, e.y);
}
function ro(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}
function pg(i, t) {
  let e = i;
  do {
    if (e.i !== i.i && e.next.i !== i.i && e.i !== t.i && e.next.i !== t.i && eu(e, e.next, i, t)) return !0;
    e = e.next;
  } while (e !== i);
  return !1;
}
function sr(i, t) {
  return Le(i.prev, i, i.next) < 0 ? Le(i, t, i.next) >= 0 && Le(i, i.prev, t) >= 0 : Le(i, t, i.prev) < 0 || Le(i, i.next, t) < 0;
}
function mg(i, t) {
  let e = i, n = !1;
  const s = (i.x + t.x) / 2, r = (i.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== i);
  return n;
}
function nu(i, t) {
  const e = new ka(i.i, i.x, i.y), n = new ka(t.i, t.x, t.y), s = i.next, r = t.prev;
  return i.next = t, t.prev = i, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function fh(i, t, e, n) {
  const s = new ka(i, t, e);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function rr(i) {
  i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ);
}
function ka(i, t, e) {
  this.i = i, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
}
function gg(i, t, e, n) {
  let s = 0;
  for (let r = t, o = e - n; r < e; r += n)
    s += (i[o] - i[r]) * (i[r + 1] + i[o + 1]), o = r;
  return s;
}
class tr {
  // calculate area of the contour polygon
  static area(t) {
    const e = t.length;
    let n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++)
      n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return tr.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const n = [], s = [], r = [];
    ph(t), mh(n, t);
    let o = t.length;
    e.forEach(ph);
    for (let l = 0; l < e.length; l++)
      s.push(o), o += e[l].length, mh(n, e[l]);
    const a = tg.triangulate(n, s);
    for (let l = 0; l < a.length; l += 3)
      r.push(a.slice(l, l + 3));
    return r;
  }
}
function ph(i) {
  const t = i.length;
  t > 2 && i[t - 1].equals(i[0]) && i.pop();
}
function mh(i, t) {
  for (let e = 0; e < t.length; e++)
    i.push(t[e].x), i.push(t[e].y);
}
class So extends Te {
  constructor(t = new ja([new nt(0.5, 0.5), new nt(-0.5, 0.5), new nt(-0.5, -0.5), new nt(0.5, -0.5)]), e = {}) {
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
      let d = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, f = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, _ = e.bevelSize !== void 0 ? e.bevelSize : f - 0.1, g = e.bevelOffset !== void 0 ? e.bevelOffset : 0, p = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const m = e.extrudePath, w = e.UVGenerator !== void 0 ? e.UVGenerator : vg;
      let M, x = !1, U, C, D, L;
      m && (M = m.getSpacedPoints(h), x = !0, d = !1, U = m.computeFrenetFrames(h, !1), C = new b(), D = new b(), L = new b()), d || (p = 0, f = 0, _ = 0, g = 0);
      const T = a.extractPoints(c);
      let S = T.shape;
      const F = T.holes;
      if (!tr.isClockWise(S)) {
        S = S.reverse();
        for (let rt = 0, at = F.length; rt < at; rt++) {
          const R = F[rt];
          tr.isClockWise(R) && (F[rt] = R.reverse());
        }
      }
      const V = tr.triangulateShape(S, F), q = S;
      for (let rt = 0, at = F.length; rt < at; rt++) {
        const R = F[rt];
        S = S.concat(R);
      }
      function it(rt, at, R) {
        return at || console.error("THREE.ExtrudeGeometry: vec does not exist"), rt.clone().addScaledVector(at, R);
      }
      const $ = S.length, lt = V.length;
      function j(rt, at, R) {
        let It, tt, Mt;
        const ct = rt.x - at.x, Lt = rt.y - at.y, At = R.x - rt.x, A = R.y - rt.y, y = ct * ct + Lt * Lt, G = ct * A - Lt * At;
        if (Math.abs(G) > Number.EPSILON) {
          const K = Math.sqrt(y), st = Math.sqrt(At * At + A * A), Q = at.x - Lt / K, Nt = at.y + ct / K, gt = R.x - A / st, Ct = R.y + At / st, Jt = ((gt - Q) * A - (Ct - Nt) * At) / (ct * A - Lt * At);
          It = Q + ct * Jt - rt.x, tt = Nt + Lt * Jt - rt.y;
          const ht = It * It + tt * tt;
          if (ht <= 2)
            return new nt(It, tt);
          Mt = Math.sqrt(ht / 2);
        } else {
          let K = !1;
          ct > Number.EPSILON ? At > Number.EPSILON && (K = !0) : ct < -Number.EPSILON ? At < -Number.EPSILON && (K = !0) : Math.sign(Lt) === Math.sign(A) && (K = !0), K ? (It = -Lt, tt = ct, Mt = Math.sqrt(y)) : (It = ct, tt = Lt, Mt = Math.sqrt(y / 2));
        }
        return new nt(It / Mt, tt / Mt);
      }
      const pt = [];
      for (let rt = 0, at = q.length, R = at - 1, It = rt + 1; rt < at; rt++, R++, It++)
        R === at && (R = 0), It === at && (It = 0), pt[rt] = j(q[rt], q[R], q[It]);
      const vt = [];
      let Pt, $t = pt.concat();
      for (let rt = 0, at = F.length; rt < at; rt++) {
        const R = F[rt];
        Pt = [];
        for (let It = 0, tt = R.length, Mt = tt - 1, ct = It + 1; It < tt; It++, Mt++, ct++)
          Mt === tt && (Mt = 0), ct === tt && (ct = 0), Pt[It] = j(R[It], R[Mt], R[ct]);
        vt.push(Pt), $t = $t.concat(Pt);
      }
      for (let rt = 0; rt < p; rt++) {
        const at = rt / p, R = f * Math.cos(at * Math.PI / 2), It = _ * Math.sin(at * Math.PI / 2) + g;
        for (let tt = 0, Mt = q.length; tt < Mt; tt++) {
          const ct = it(q[tt], pt[tt], It);
          mt(ct.x, ct.y, -R);
        }
        for (let tt = 0, Mt = F.length; tt < Mt; tt++) {
          const ct = F[tt];
          Pt = vt[tt];
          for (let Lt = 0, At = ct.length; Lt < At; Lt++) {
            const A = it(ct[Lt], Pt[Lt], It);
            mt(A.x, A.y, -R);
          }
        }
      }
      const oe = _ + g;
      for (let rt = 0; rt < $; rt++) {
        const at = d ? it(S[rt], $t[rt], oe) : S[rt];
        x ? (D.copy(U.normals[0]).multiplyScalar(at.x), C.copy(U.binormals[0]).multiplyScalar(at.y), L.copy(M[0]).add(D).add(C), mt(L.x, L.y, L.z)) : mt(at.x, at.y, 0);
      }
      for (let rt = 1; rt <= h; rt++)
        for (let at = 0; at < $; at++) {
          const R = d ? it(S[at], $t[at], oe) : S[at];
          x ? (D.copy(U.normals[rt]).multiplyScalar(R.x), C.copy(U.binormals[rt]).multiplyScalar(R.y), L.copy(M[rt]).add(D).add(C), mt(L.x, L.y, L.z)) : mt(R.x, R.y, u / h * rt);
        }
      for (let rt = p - 1; rt >= 0; rt--) {
        const at = rt / p, R = f * Math.cos(at * Math.PI / 2), It = _ * Math.sin(at * Math.PI / 2) + g;
        for (let tt = 0, Mt = q.length; tt < Mt; tt++) {
          const ct = it(q[tt], pt[tt], It);
          mt(ct.x, ct.y, u + R);
        }
        for (let tt = 0, Mt = F.length; tt < Mt; tt++) {
          const ct = F[tt];
          Pt = vt[tt];
          for (let Lt = 0, At = ct.length; Lt < At; Lt++) {
            const A = it(ct[Lt], Pt[Lt], It);
            x ? mt(A.x, A.y + M[h - 1].y, M[h - 1].x + R) : mt(A.x, A.y, u + R);
          }
        }
      }
      et(), dt();
      function et() {
        const rt = s.length / 3;
        if (d) {
          let at = 0, R = $ * at;
          for (let It = 0; It < lt; It++) {
            const tt = V[It];
            kt(tt[2] + R, tt[1] + R, tt[0] + R);
          }
          at = h + p * 2, R = $ * at;
          for (let It = 0; It < lt; It++) {
            const tt = V[It];
            kt(tt[0] + R, tt[1] + R, tt[2] + R);
          }
        } else {
          for (let at = 0; at < lt; at++) {
            const R = V[at];
            kt(R[2], R[1], R[0]);
          }
          for (let at = 0; at < lt; at++) {
            const R = V[at];
            kt(R[0] + $ * h, R[1] + $ * h, R[2] + $ * h);
          }
        }
        n.addGroup(rt, s.length / 3 - rt, 0);
      }
      function dt() {
        const rt = s.length / 3;
        let at = 0;
        bt(q, at), at += q.length;
        for (let R = 0, It = F.length; R < It; R++) {
          const tt = F[R];
          bt(tt, at), at += tt.length;
        }
        n.addGroup(rt, s.length / 3 - rt, 1);
      }
      function bt(rt, at) {
        let R = rt.length;
        for (; --R >= 0; ) {
          const It = R;
          let tt = R - 1;
          tt < 0 && (tt = rt.length - 1);
          for (let Mt = 0, ct = h + p * 2; Mt < ct; Mt++) {
            const Lt = $ * Mt, At = $ * (Mt + 1), A = at + It + Lt, y = at + tt + Lt, G = at + tt + At, K = at + It + At;
            Ht(A, y, G, K);
          }
        }
      }
      function mt(rt, at, R) {
        l.push(rt), l.push(at), l.push(R);
      }
      function kt(rt, at, R) {
        Wt(rt), Wt(at), Wt(R);
        const It = s.length / 3, tt = w.generateTopUV(n, s, It - 3, It - 2, It - 1);
        se(tt[0]), se(tt[1]), se(tt[2]);
      }
      function Ht(rt, at, R, It) {
        Wt(rt), Wt(at), Wt(It), Wt(at), Wt(R), Wt(It);
        const tt = s.length / 3, Mt = w.generateSideWallUV(n, s, tt - 6, tt - 3, tt - 2, tt - 1);
        se(Mt[0]), se(Mt[1]), se(Mt[3]), se(Mt[1]), se(Mt[2]), se(Mt[3]);
      }
      function Wt(rt) {
        s.push(l[rt * 3 + 0]), s.push(l[rt * 3 + 1]), s.push(l[rt * 3 + 2]);
      }
      function se(rt) {
        r.push(rt.x), r.push(rt.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return _g(e, n, t);
  }
  static fromJSON(t, e) {
    const n = [];
    for (let r = 0, o = t.shapes.length; r < o; r++) {
      const a = e[t.shapes[r]];
      n.push(a);
    }
    const s = t.options.extrudePath;
    return s !== void 0 && (t.options.extrudePath = new mo[s.type]().fromJSON(s)), new So(n, t.options);
  }
}
const vg = {
  generateTopUV: function(i, t, e, n, s) {
    const r = t[e * 3], o = t[e * 3 + 1], a = t[n * 3], l = t[n * 3 + 1], c = t[s * 3], h = t[s * 3 + 1];
    return [
      new nt(r, o),
      new nt(a, l),
      new nt(c, h)
    ];
  },
  generateSideWallUV: function(i, t, e, n, s, r) {
    const o = t[e * 3], a = t[e * 3 + 1], l = t[e * 3 + 2], c = t[n * 3], h = t[n * 3 + 1], u = t[n * 3 + 2], d = t[s * 3], f = t[s * 3 + 1], _ = t[s * 3 + 2], g = t[r * 3], p = t[r * 3 + 1], m = t[r * 3 + 2];
    return Math.abs(a - h) < Math.abs(o - c) ? [
      new nt(o, 1 - l),
      new nt(c, 1 - u),
      new nt(d, 1 - _),
      new nt(g, 1 - m)
    ] : [
      new nt(a, 1 - l),
      new nt(h, 1 - u),
      new nt(f, 1 - _),
      new nt(p, 1 - m)
    ];
  }
};
function _g(i, t, e) {
  if (e.shapes = [], Array.isArray(i))
    for (let n = 0, s = i.length; n < s; n++) {
      const r = i[n];
      e.shapes.push(r.uuid);
    }
  else
    e.shapes.push(i.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
class Yn extends Mo {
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
    return new Yn(t.radius, t.detail);
  }
}
class ke extends Te {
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
    const h = [], u = new b(), d = new b(), f = [], _ = [], g = [], p = [];
    for (let m = 0; m <= n; m++) {
      const w = [], M = m / n;
      let x = 0;
      m === 0 && o === 0 ? x = 0.5 / e : m === n && l === Math.PI && (x = -0.5 / e);
      for (let U = 0; U <= e; U++) {
        const C = U / e;
        u.x = -t * Math.cos(s + C * r) * Math.sin(o + M * a), u.y = t * Math.cos(o + M * a), u.z = t * Math.sin(s + C * r) * Math.sin(o + M * a), _.push(u.x, u.y, u.z), d.copy(u).normalize(), g.push(d.x, d.y, d.z), p.push(C + x, 1 - M), w.push(c++);
      }
      h.push(w);
    }
    for (let m = 0; m < n; m++)
      for (let w = 0; w < e; w++) {
        const M = h[m][w + 1], x = h[m][w], U = h[m + 1][w], C = h[m + 1][w + 1];
        (m !== 0 || o > 0) && f.push(M, x, C), (m !== n - 1 || l < Math.PI) && f.push(x, U, C);
      }
    this.setIndex(f), this.setAttribute("position", new ae(_, 3)), this.setAttribute("normal", new ae(g, 3)), this.setAttribute("uv", new ae(p, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ke(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class Ne extends Te {
  constructor(t = 1, e = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = {
      radius: t,
      tube: e,
      radialSegments: n,
      tubularSegments: s,
      arc: r
    }, n = Math.floor(n), s = Math.floor(s);
    const o = [], a = [], l = [], c = [], h = new b(), u = new b(), d = new b();
    for (let f = 0; f <= n; f++)
      for (let _ = 0; _ <= s; _++) {
        const g = _ / s * r, p = f / n * Math.PI * 2;
        u.x = (t + e * Math.cos(p)) * Math.cos(g), u.y = (t + e * Math.cos(p)) * Math.sin(g), u.z = e * Math.sin(p), a.push(u.x, u.y, u.z), h.x = t * Math.cos(g), h.y = t * Math.sin(g), d.subVectors(u, h).normalize(), l.push(d.x, d.y, d.z), c.push(_ / s), c.push(f / n);
      }
    for (let f = 1; f <= n; f++)
      for (let _ = 1; _ <= s; _++) {
        const g = (s + 1) * f + _ - 1, p = (s + 1) * (f - 1) + _ - 1, m = (s + 1) * (f - 1) + _, w = (s + 1) * f + _;
        o.push(g, p, w), o.push(p, m, w);
      }
    this.setIndex(o), this.setAttribute("position", new ae(a, 3)), this.setAttribute("normal", new ae(l, 3)), this.setAttribute("uv", new ae(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Ne(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class _s extends Te {
  constructor(t = new Qh(new b(-1, -1, 0), new b(-1, 1, 0), new b(1, 1, 0)), e = 64, n = 1, s = 8, r = !1) {
    super(), this.type = "TubeGeometry", this.parameters = {
      path: t,
      tubularSegments: e,
      radius: n,
      radialSegments: s,
      closed: r
    };
    const o = t.computeFrenetFrames(e, r);
    this.tangents = o.tangents, this.normals = o.normals, this.binormals = o.binormals;
    const a = new b(), l = new b(), c = new nt();
    let h = new b();
    const u = [], d = [], f = [], _ = [];
    g(), this.setIndex(_), this.setAttribute("position", new ae(u, 3)), this.setAttribute("normal", new ae(d, 3)), this.setAttribute("uv", new ae(f, 2));
    function g() {
      for (let M = 0; M < e; M++)
        p(M);
      p(r === !1 ? e : 0), w(), m();
    }
    function p(M) {
      h = t.getPointAt(M / e, h);
      const x = o.normals[M], U = o.binormals[M];
      for (let C = 0; C <= s; C++) {
        const D = C / s * Math.PI * 2, L = Math.sin(D), T = -Math.cos(D);
        l.x = T * x.x + L * U.x, l.y = T * x.y + L * U.y, l.z = T * x.z + L * U.z, l.normalize(), d.push(l.x, l.y, l.z), a.x = h.x + n * l.x, a.y = h.y + n * l.y, a.z = h.z + n * l.z, u.push(a.x, a.y, a.z);
      }
    }
    function m() {
      for (let M = 1; M <= e; M++)
        for (let x = 1; x <= s; x++) {
          const U = (s + 1) * (M - 1) + (x - 1), C = (s + 1) * M + (x - 1), D = (s + 1) * M + x, L = (s + 1) * (M - 1) + x;
          _.push(U, C, L), _.push(C, D, L);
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
    return new _s(
      new mo[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed
    );
  }
}
class me extends ci {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new ft(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new ft(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new nt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new In(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class $s extends me {
  static get type() {
    return "MeshPhysicalMaterial";
  }
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new nt(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return Xe(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new ft(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new ft(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new ft(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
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
const gh = {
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
class xg {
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
        const f = c[u], _ = c[u + 1];
        if (f.global && (f.lastIndex = 0), f.test(h))
          return _;
      }
      return null;
    };
  }
}
const Mg = /* @__PURE__ */ new xg();
class Ja {
  constructor(t) {
    this.manager = t !== void 0 ? t : Mg, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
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
Ja.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class yg extends Ja {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = this, o = gh.get(t);
    if (o !== void 0)
      return r.manager.itemStart(t), setTimeout(function() {
        e && e(o), r.manager.itemEnd(t);
      }, 0), o;
    const a = nr("img");
    function l() {
      h(), gh.add(t, this), e && e(this), r.manager.itemEnd(t);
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
class Sg extends Ja {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    const r = new je(), o = new yg(this.manager);
    return o.setCrossOrigin(this.crossOrigin), o.setPath(this.path), o.load(t, function(a) {
      r.image = a, r.needsUpdate = !0, e !== void 0 && e(r);
    }, n, s), r;
  }
}
class Ka extends Fe {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new ft(t), this.intensity = e;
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
class wg extends Ka {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Fe.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ft(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Pa = /* @__PURE__ */ new ve(), vh = /* @__PURE__ */ new b(), _h = /* @__PURE__ */ new b();
class iu {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new nt(512, 512), this.map = null, this.mapPass = null, this.matrix = new ve(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Va(), this._frameExtents = new nt(1, 1), this._viewportCount = 1, this._viewports = [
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
    vh.setFromMatrixPosition(t.matrixWorld), e.position.copy(vh), _h.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(_h), e.updateMatrixWorld(), Pa.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Pa), n.set(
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
    ), n.multiply(Pa);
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
const xh = /* @__PURE__ */ new ve(), Zs = /* @__PURE__ */ new b(), Da = /* @__PURE__ */ new b();
class Eg extends iu {
  constructor() {
    super(new pn(90, 1, 0.5, 500)), this.isPointLightShadow = !0, this._frameExtents = new nt(4, 2), this._viewportCount = 6, this._viewports = [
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
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Zs.setFromMatrixPosition(t.matrixWorld), n.position.copy(Zs), Da.copy(n.position), Da.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(Da), n.updateMatrixWorld(), s.makeTranslation(-Zs.x, -Zs.y, -Zs.z), xh.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(xh);
  }
}
class fn extends Ka {
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = !0, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new Eg();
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
class Tg extends iu {
  constructor() {
    super(new Ha(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Mh extends Ka {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Fe.DEFAULT_UP), this.updateMatrix(), this.target = new Fe(), this.shadow = new Tg();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class bg {
  constructor(t = !0) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = !1;
  }
  start() {
    this.startTime = yh(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = !0;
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
      const e = yh();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
}
function yh() {
  return performance.now();
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "170"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "170");
const su = {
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
class ar {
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
const Ag = new Ha(-1, 1, 1, -1, 0, 1);
class Cg extends Te {
  constructor() {
    super(), this.setAttribute("position", new ae([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new ae([0, 2, 0, 0, 2, 0], 2));
  }
}
const Rg = new Cg();
class ru {
  constructor(t) {
    this._mesh = new B(Rg, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, Ag);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
}
class Pg extends ar {
  constructor(t, e) {
    super(), this.textureID = e !== void 0 ? e : "tDiffuse", t instanceof Re ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = ho.clone(t.uniforms), this.material = new Re({
      name: t.name !== void 0 ? t.name : "unspecified",
      defines: Object.assign({}, t.defines),
      uniforms: this.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader
    })), this.fsQuad = new ru(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this.fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this.fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this.fsQuad.dispose();
  }
}
class Sh extends ar {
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
class Dg extends ar {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(!1), t.state.buffers.stencil.setTest(!1);
  }
}
class Lg {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      const n = t.getSize(new nt());
      this._width = n.width, this._height = n.height, e = new Sn(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: 1016 }), e.texture.name = "EffectComposer.rt1";
    } else
      this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new Pg(su), this.copyPass.material.blending = 0, this.clock = new bg();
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
        Sh !== void 0 && (o instanceof Sh ? n = !0 : o instanceof Dg && (n = !1));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      const e = this.renderer.getSize(new nt());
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
class Fg extends ar {
  constructor(t, e, n = null, s = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new ft();
  }
  render(t, e, n) {
    const s = t.autoClear;
    t.autoClear = !1;
    let r, o;
    this.overrideMaterial !== null && (o = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor), t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor), this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = o), t.autoClear = s;
  }
}
const Ig = {
  uniforms: {
    tDiffuse: { value: null },
    luminosityThreshold: { value: 1 },
    smoothWidth: { value: 1 },
    defaultColor: { value: new ft(0) },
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
class xs extends ar {
  constructor(t, e, n, s) {
    super(), this.strength = e !== void 0 ? e : 1, this.radius = n, this.threshold = s, this.resolution = t !== void 0 ? new nt(t.x, t.y) : new nt(256, 256), this.clearColor = new ft(0, 0, 0), this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new Sn(r, o, { type: 1016 }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
    for (let u = 0; u < this.nMips; u++) {
      const d = new Sn(r, o, { type: 1016 });
      d.texture.name = "UnrealBloomPass.h" + u, d.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(d);
      const f = new Sn(r, o, { type: 1016 });
      f.texture.name = "UnrealBloomPass.v" + u, f.texture.generateMipmaps = !1, this.renderTargetsVertical.push(f), r = Math.round(r / 2), o = Math.round(o / 2);
    }
    const a = Ig;
    this.highPassUniforms = ho.clone(a.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01, this.materialHighPassFilter = new Re({
      uniforms: this.highPassUniforms,
      vertexShader: a.vertexShader,
      fragmentShader: a.fragmentShader
    }), this.separableBlurMaterials = [];
    const l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    for (let u = 0; u < this.nMips; u++)
      this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new nt(1 / r, 1 / o), r = Math.round(r / 2), o = Math.round(o / 2);
    this.compositeMaterial = this.getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    const c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1), new b(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors;
    const h = su;
    this.copyUniforms = ho.clone(h.uniforms), this.blendMaterial = new Re({
      uniforms: this.copyUniforms,
      vertexShader: h.vertexShader,
      fragmentShader: h.fragmentShader,
      blending: 2,
      depthTest: !1,
      depthWrite: !1,
      transparent: !0
    }), this.enabled = !0, this.needsSwap = !1, this._oldClearColor = new ft(), this.oldClearAlpha = 1, this.basic = new ee(), this.fsQuad = new ru(null);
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
      this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new nt(1 / n, 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(t, e, n, s, r) {
    t.getClearColor(this._oldClearColor), this.oldClearAlpha = t.getClearAlpha();
    const o = t.autoClear;
    t.autoClear = !1, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this.fsQuad.material = this.basic, this.basic.map = n.texture, t.setRenderTarget(null), t.clear(), this.fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this.fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this.fsQuad.render(t);
    let a = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++)
      this.fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = a.texture, this.separableBlurMaterials[l].uniforms.direction.value = xs.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[l]), t.clear(), this.fsQuad.render(t), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = xs.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[l]), t.clear(), this.fsQuad.render(t), a = this.renderTargetsVertical[l];
    this.fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this.fsQuad.render(t), this.fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, r && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this.fsQuad.render(t)) : (t.setRenderTarget(n), this.fsQuad.render(t)), t.setClearColor(this._oldClearColor, this.oldClearAlpha), t.autoClear = o;
  }
  getSeperableBlurMaterial(t) {
    const e = [];
    for (let n = 0; n < t; n++)
      e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new Re({
      defines: {
        KERNEL_RADIUS: t
      },
      uniforms: {
        colorTexture: { value: null },
        invSize: { value: new nt(0.5, 0.5) },
        // inverse texture size
        direction: { value: new nt(0.5, 0.5) },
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
    return new Re({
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
xs.BlurDirectionX = new nt(1, 0);
xs.BlurDirectionY = new nt(0, 1);
class Ug {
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
  pianoTimer = null;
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
      n.gain.value = this.muted ? 0 : 0.72, n.connect(e.destination), this.masterGain = n, this.buildDreamPad(e, n), this.buildWindLayer(e, n), this.buildWaterfallSpatial(e, n), this.scheduleWhispers(), this.schedulePiano(), this.initialized = !0, e.state === "suspended" && e.resume().catch(() => {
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
      const _ = Math.random() * 2 - 1;
      o = 0.99886 * o + _ * 0.0555179, a = 0.99332 * a + _ * 0.0750759, l = 0.969 * l + _ * 0.153852, c = 0.8665 * c + _ * 0.3104856, h = 0.55 * h + _ * 0.5329522, u = -0.7616 * u - _ * 0.016898, r[f] = (o + a + l + c + h + u + d + _ * 0.5362) * 0.04, d = _ * 0.115926;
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
  schedulePiano() {
    const t = [220, 277.18, 329.63, 369.99, 440, 493.88, 554.37, 659.25], e = () => {
      this.pianoTimer = window.setTimeout(() => {
        if (!this.ctx || !this.masterGain || this.muted) {
          e();
          return;
        }
        try {
          const n = this.ctx, s = n.currentTime, r = Math.random() < 0.35 ? 2 : 1;
          for (let o = 0; o < r; o++) {
            const a = t[Math.floor(Math.random() * t.length)], l = s + o * 0.42, c = n.createOscillator();
            c.type = "triangle", c.frequency.setValueAtTime(a, l);
            const h = n.createOscillator();
            h.type = "sine", h.frequency.setValueAtTime(a * 0.5, l);
            const u = n.createBiquadFilter();
            u.type = "lowpass", u.frequency.setValueAtTime(1150, l), u.frequency.exponentialRampToValueAtTime(320, l + 3.8);
            const d = n.createGain();
            d.gain.setValueAtTime(1e-4, l), d.gain.linearRampToValueAtTime(0.055, l + 0.04), d.gain.exponentialRampToValueAtTime(1e-4, l + 4.4), c.connect(u), h.connect(u), u.connect(d).connect(this.masterGain), c.start(l), h.start(l), c.stop(l + 4.5), h.stop(l + 4.5);
          }
        } catch {
        }
        e();
      }, 4200 + Math.random() * 4800);
    };
    e();
  }
  dispose() {
    this.whisperTimer !== null && (window.clearTimeout(this.whisperTimer), this.whisperTimer = null), this.pianoTimer !== null && (window.clearTimeout(this.pianoTimer), this.pianoTimer = null), this.oscillators.forEach((t) => {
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
const co = 1.72, Ng = 0.48, ds = { x: 0, y: 0.4, z: 16.5 };
class Bg {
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
    const r = Math.min(n, 0.05), l = e.sprint ? 10.6 : 6.2, c = Math.sin(t.yaw), h = Math.cos(t.yaw), u = -c, d = -h, f = h, _ = -c;
    let g = u * e.forward + f * e.right, p = d * e.forward + _ * e.right;
    const m = Math.hypot(g, p);
    m > 1 && (g /= m, p /= m);
    const w = t.grounded ? 13.5 : 5.2, M = t.grounded ? 10.2 : 1.6;
    m > 0.01 ? (t.vx += (g * l - t.vx) * Math.min(1, w * r), t.vz += (p * l - t.vz) * Math.min(1, w * r)) : (t.vx -= t.vx * Math.min(1, M * r), t.vz -= t.vz * Math.min(1, M * r), Math.abs(t.vx) < 0.02 && (t.vx = 0), Math.abs(t.vz) < 0.02 && (t.vz = 0)), e.jumpPressed ? t.jumpBufferTimer = 0.14 : t.jumpBufferTimer = Math.max(0, t.jumpBufferTimer - r), t.grounded ? t.coyoteTimer = 0.15 : t.coyoteTimer = Math.max(0, t.coyoteTimer - r), t.jumpBufferTimer > 0 && t.coyoteTimer > 0 && (t.vy = 7.4, t.grounded = !1, t.coyoteTimer = 0, t.jumpBufferTimer = 0);
    const x = t.vy > 0 ? 11.2 : 10;
    t.vy = Math.max(-24, t.vy - x * r);
    let U = t.x + t.vx * r, C = t.z + t.vz * r, D = t.y + t.vy * r;
    for (const T of this.colliders) {
      if (D + co < T.minY || D > T.maxY) continue;
      const S = U - T.x, F = C - T.z, W = Math.hypot(S, F), V = T.radius + Ng;
      if (W < V)
        if (W > 1e-4) {
          const q = S / W, it = F / W;
          U = T.x + q * V, C = T.z + it * V;
        } else
          U = T.x + V;
    }
    const L = this.getGroundHeightAt(U, C, t.y);
    L !== null && D <= L + 0.08 && t.vy <= 0.1 ? (D = L, t.vy = 0, t.grounded = !0) : L !== null && t.grounded && D - L < 0.65 && t.vy <= 0 ? (D = L, t.vy = 0) : t.grounded = !1, t.x = U, t.y = D, t.z = C, t.movingSpeed = Math.hypot(t.vx, t.vz), t.grounded && t.movingSpeed > 0.5 && (t.bobPhase += r * (e.sprint ? 11.5 : 7.8)), t.y < -14 && !t.respawning && (t.respawning = !0, s());
  }
}
function Pi(i, t, e, n) {
  const s = (i % e + e) % e, r = (t % e + e) % e, o = Math.sin(s * 127.1 + r * 311.7 + n * 74.7) * 43758.5453123;
  return o - Math.floor(o);
}
function Qa(i, t, e, n) {
  const s = i * e, r = t * e, o = Math.floor(s), a = Math.floor(r), l = s - o, c = r - a, h = l * l * (3 - 2 * l), u = c * c * (3 - 2 * c), d = Pi(o, a, e, n), f = Pi(o + 1, a, e, n), _ = Pi(o, a + 1, e, n), g = Pi(o + 1, a + 1, e, n);
  return (d * (1 - h) + f * h) * (1 - u) + (_ * (1 - h) + g * h) * u;
}
function cn(i, t, e, n, s) {
  let r = 0, o = 0.5, a = 0, l = e;
  for (let c = 0; c < n; c++)
    r += o * Qa(i, t, l, s + c * 19.3), a += o, o *= 0.5, l *= 2;
  return r / Math.max(a, 1e-4);
}
function ws(i, t, e, n) {
  const s = document.createElement("canvas");
  s.width = t, s.height = e;
  const r = s.getContext("2d"), o = r.createImageData(t, e), a = o.data, l = (h, u) => i[(u + e) % e * t + (h + t) % t];
  for (let h = 0; h < e; h++)
    for (let u = 0; u < t; u++) {
      const d = (l(u + 1, h) - l(u - 1, h)) * n, f = (l(u, h + 1) - l(u, h - 1)) * n, _ = 1 / Math.hypot(d, f, 1), g = (h * t + u) * 4;
      a[g] = Math.round((-d * _ * 0.5 + 0.5) * 255), a[g + 1] = Math.round((-f * _ * 0.5 + 0.5) * 255), a[g + 2] = Math.round((_ * 0.5 + 0.5) * 255), a[g + 3] = 255;
    }
  r.putImageData(o, 0, 0);
  const c = new qe(s);
  return c.wrapS = c.wrapT = 1e3, c.anisotropy = 4, c.needsUpdate = !0, c;
}
function zg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, _ = u / 256, g = f + (cn(f, _, 4, 3, 1.3) - 0.5) * 0.12, p = _ + (cn(f, _, 6, 3, 7.1) - 0.5) * 0.09, m = cn(g * 0.5, p * 2.2, 6, 4, 2.7), w = Math.abs(Qa(g, p * 3, 8, 11.2) - 0.5) * 2, M = Math.max(0, Math.min(1, m * 0.72 + Math.pow(w, 0.75) * 0.32 - 0.08));
      a[u * 256 + d] = M;
      const x = Math.max(0, cn(f, _, 5, 3, 33.4) - 0.56) * 2.2, U = (u * 256 + d) * 4;
      n.data[U] = Math.round(44 + M * 46 - x * 12), n.data[U + 1] = Math.round(46 + M * 48 + x * 42), n.data[U + 2] = Math.round(40 + M * 36 + x * 20), n.data[U + 3] = 255;
      const C = Math.round(218 + (1 - M) * 34);
      o.data[U] = o.data[U + 1] = o.data[U + 2] = C, o.data[U + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new qe(t);
  l.colorSpace = De, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new qe(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = ws(a, 256, 256, 1.8);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function Og() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, _ = u / 256, g = cn(f, _, 4, 4, 14.5), p = cn(f, _, 16, 2, 41.2), m = Math.max(0, cn(f, _, 6, 3, 21.8) - 0.62) * 1.9, w = Math.max(0, Math.min(1, g * 0.72 + p * 0.28));
      a[u * 256 + d] = w;
      const M = (u * 256 + d) * 4;
      n.data[M] = Math.round(52 + w * 46 - m * 10), n.data[M + 1] = Math.round(60 + w * 50 + m * 28), n.data[M + 2] = Math.round(70 + w * 56 + m * 16), n.data[M + 3] = 255;
      const x = Math.round(212 + (1 - w) * 38);
      o.data[M] = o.data[M + 1] = o.data[M + 2] = x, o.data[M + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new qe(t);
  l.colorSpace = De, l.wrapS = l.wrapT = 1e3, l.repeat.set(1, 1), l.anisotropy = 4;
  const c = new qe(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(1, 1);
  const h = ws(a, 256, 256, 0.9);
  return h.repeat.set(1, 1), { map: l, normalMap: h, roughnessMap: c };
}
function kg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, _ = u / 256, g = cn(f, _, 3, 4, 52.1), p = Qa(f, _, 32, 9.4) * 0.08, m = Math.min(1, Math.hypot(f - 0.5, _ - 0.5) * 2), w = Math.max(0, (m - 0.58) * 1.4) * cn(f, _, 6, 2, 18.7), M = Math.max(0, Math.min(1, g * 0.85 + p));
      a[u * 256 + d] = M;
      const x = (u * 256 + d) * 4;
      n.data[x] = Math.round(58 + M * 42 - w * 22), n.data[x + 1] = Math.round(70 + M * 46 + w * 18), n.data[x + 2] = Math.round(82 + M * 48 - w * 14), n.data[x + 3] = 255;
      const U = Math.round(220 + (1 - M) * 30);
      o.data[x] = o.data[x + 1] = o.data[x + 2] = U, o.data[x + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new qe(t);
  l.colorSpace = De, l.wrapS = l.wrapT = 1e3, l.anisotropy = 4;
  const c = new qe(s);
  c.wrapS = c.wrapT = 1e3;
  const h = ws(a, 256, 256, 0.55);
  return { map: l, normalMap: h, roughnessMap: c };
}
function Gg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, _ = u / 256, g = cn(f, _, 5, 4, 3.3), p = 1 - Math.abs(cn(f, _, 9, 3, 27.6) * 2 - 1), m = Math.max(0, Math.min(1, g * 0.68 + p * 0.32));
      a[u * 256 + d] = m;
      const w = (u * 256 + d) * 4;
      n.data[w] = Math.round(34 + m * 36), n.data[w + 1] = Math.round(44 + m * 42), n.data[w + 2] = Math.round(54 + m * 46), n.data[w + 3] = 255;
      const M = Math.round(168 + (1 - m) * 74);
      o.data[w] = o.data[w + 1] = o.data[w + 2] = M, o.data[w + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new qe(t);
  l.colorSpace = De, l.wrapS = l.wrapT = 1e3, l.repeat.set(2, 2), l.anisotropy = 4;
  const c = new qe(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(2, 2);
  const h = ws(a, 256, 256, 1.3);
  return h.repeat.set(2, 2), { map: l, normalMap: h, roughnessMap: c };
}
function Vg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256);
  for (let u = 0; u < 256; u++)
    for (let d = 0; d < 256; d++) {
      const f = d / 256, _ = u / 256, g = cn(f, _, 3, 4, 88.2), p = cn(f, _, 8, 3, 19.9), m = Math.max(0, Math.min(1, g * 0.65 + p * 0.35));
      a[u * 256 + d] = m;
      const w = (u * 256 + d) * 4;
      n.data[w] = Math.round(12 + m * 24), n.data[w + 1] = Math.round(30 + m * 48), n.data[w + 2] = Math.round(24 + m * 34), n.data[w + 3] = 255;
      const M = Math.round(236 + (1 - m) * 18);
      o.data[w] = o.data[w + 1] = o.data[w + 2] = M, o.data[w + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const l = new qe(t);
  l.colorSpace = De, l.wrapS = l.wrapT = 1e3, l.repeat.set(3, 3), l.anisotropy = 4;
  const c = new qe(s);
  c.wrapS = c.wrapT = 1e3, c.repeat.set(3, 3);
  const h = ws(a, 256, 256, 0.45);
  return h.repeat.set(3, 3), { map: l, normalMap: h, roughnessMap: c };
}
function Hg() {
  const t = document.createElement("canvas");
  t.width = t.height = 256;
  const e = t.getContext("2d"), n = e.createImageData(256, 256), s = document.createElement("canvas");
  s.width = s.height = 256;
  const r = s.getContext("2d"), o = r.createImageData(256, 256), a = new Float32Array(256 * 256), l = Array.from({ length: 14 }, (d, f) => ({
    x: Pi(f, 1, 99, 3.1),
    y: Pi(f, 2, 99, 7.3),
    r: 0.04 + Pi(f, 3, 99, 11.7) * 0.09
  }));
  for (let d = 0; d < 256; d++)
    for (let f = 0; f < 256; f++) {
      const _ = f / 256, g = d / 256;
      let p = cn(_, g, 5, 3, 62.4) * 0.6 + 0.25;
      for (const M of l) {
        const x = Math.min(Math.abs(_ - M.x), 1 - Math.abs(_ - M.x)), U = Math.min(Math.abs(g - M.y), 1 - Math.abs(g - M.y)), C = Math.hypot(x, U) / M.r;
        C < 1.25 && (p += C < 0.8 ? -0.18 * (1 - C * C) : Math.exp(-Math.pow((C - 0.96) * 6.5, 2)) * 0.14);
      }
      p = Math.max(0, Math.min(1, p)), a[d * 256 + f] = p;
      const m = (d * 256 + f) * 4;
      n.data[m] = Math.round(52 + p * 54), n.data[m + 1] = Math.round(62 + p * 56), n.data[m + 2] = Math.round(74 + p * 58), n.data[m + 3] = 255;
      const w = Math.round(230 + (1 - p) * 24);
      o.data[m] = o.data[m + 1] = o.data[m + 2] = w, o.data[m + 3] = 255;
    }
  e.putImageData(n, 0, 0), r.putImageData(o, 0, 0);
  const c = new qe(t);
  c.colorSpace = De, c.wrapS = c.wrapT = 1e3, c.anisotropy = 4;
  const h = new qe(s);
  h.wrapS = h.wrapT = 1e3;
  const u = ws(a, 256, 256, 0.9);
  return { map: c, normalMap: u, roughnessMap: h };
}
function Wg() {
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
  const n = new qe(i);
  return n.colorSpace = De, n.needsUpdate = !0, n;
}
function Xg() {
  const i = document.createElement("canvas");
  i.width = 128, i.height = 128;
  const t = i.getContext("2d");
  t.clearRect(0, 0, 128, 128);
  const e = t.createLinearGradient(8, 64, 120, 20);
  e.addColorStop(0, "rgba(255, 230, 163, 0.94)"), e.addColorStop(0.45, "rgba(120, 220, 232, 0.85)"), e.addColorStop(1, "rgba(61, 224, 168, 0.68)"), t.fillStyle = e, t.beginPath(), t.moveTo(8, 66), t.bezierCurveTo(20, 12, 108, 4, 118, 40), t.bezierCurveTo(124, 62, 74, 70, 54, 72), t.bezierCurveTo(96, 86, 84, 122, 42, 108), t.bezierCurveTo(18, 98, 12, 82, 8, 66), t.fill(), t.strokeStyle = "rgba(10, 28, 34, 0.55)", t.lineWidth = 2, t.stroke(), t.strokeStyle = "rgba(228, 245, 255, 0.65)", t.lineWidth = 1.4, t.beginPath(), t.moveTo(10, 66), t.quadraticCurveTo(64, 34, 108, 40), t.moveTo(12, 68), t.quadraticCurveTo(56, 56, 94, 58), t.moveTo(14, 70), t.quadraticCurveTo(46, 88, 66, 102), t.stroke();
  const n = new qe(i);
  return n.colorSpace = De, n.needsUpdate = !0, n;
}
function qg(i) {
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
  const r = new qe(t);
  return r.colorSpace = De, r.needsUpdate = !0, r;
}
function Yg() {
  const i = new qh();
  i.background = new ft("#0C1E2E"), i.add(new B(new ke(20, 16, 12), new ee({ color: "#143044", side: 1 })));
  const t = new B(new Be(18, 18), new ee({ color: "#9BD6EE", side: 2 }));
  t.position.set(0, 11, -8), t.rotation.x = Math.PI * 0.4, i.add(t);
  const e = new B(new Be(24, 24), new ee({ color: "#1D6450", side: 2 }));
  e.position.set(0, -10, 0), e.rotation.x = -Math.PI * 0.5, i.add(e);
  const n = new B(new ke(3.2, 10, 10), new ee({ color: "#FFE6A3" }));
  n.position.set(10, 5, 8), i.add(n);
  const s = new B(new ke(2.6, 10, 10), new ee({ color: "#78DCE8" }));
  return s.position.set(-10, 4, -6), i.add(s), i;
}
function $g(i) {
  return new Re({
    side: 1,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: i.clone().normalize() },
      uDeepSpace: { value: new ft("#040912") },
      uMidnight: { value: new ft("#0D2038") },
      uEmerald: { value: new ft("#195443") },
      uMoonlight: { value: new ft("#E4F5FF") },
      uCyan: { value: new ft("#78DCE8") },
      uJade: { value: new ft("#3DE0A8") },
      uGold: { value: new ft("#FFE6A3") },
      uSapphire: { value: new ft("#2E5EAA") },
      uAmber: { value: new ft("#D98F4E") },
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
function Zg() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    fog: !1,
    uniforms: {
      uLightDir: { value: new b(0.68, 0.32, 0.65).normalize() },
      uLitColor: { value: new ft("#E4F5FF") },
      uAtmoColor: { value: new ft("#78DCE8") },
      uGoldTint: { value: new ft("#FFE6A3") },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 },
      uPupilMorph: { value: 0 }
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
      uniform float uFragmentRatio, uDesaturate, uPupilMorph;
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

        // Secret Ending: moon subtly morphs into a watching emerald-gold pupil!
        if (uPupilMorph > 0.01) {
          float centerDot = max(dot(n, v), 0.0);
          float pupilDisk = smoothstep(0.84, 0.92, centerDot);
          float irisBand = smoothstep(0.42, 0.68, centerDot) * (1.0 - pupilDisk);
          vec3 irisCol = mix(vec3(0.08, 0.44, 0.34), vec3(0.28, 0.85, 0.66), sin(vUv.x * 58.0 + swirl * 8.0) * 0.5 + 0.5);
          vec3 eyeCol = mix(col, irisCol, irisBand * 0.85);
          eyeCol = mix(eyeCol, vec3(0.01, 0.02, 0.03), pupilDisk);
          eyeCol += uGoldTint * exp(-pow((centerDot - 0.86) * 28.0, 2.0)) * 0.55;
          col = mix(col, eyeCol, uPupilMorph);
        }

        col += (hash(gl_FragCoord.xy) - 0.5) * 0.008;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(crescent * 0.96 + rim * 0.72 + 0.16 + uPupilMorph * 0.25, 0.0, 0.98));
      }
    `
    )
  });
}
function jg() {
  return new Re({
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
function Jg() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new ft("#B5EFE8") },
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
function Kg() {
  return new Re({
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
function Qg() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new ft("#78DCE8") },
      uMoon: { value: new ft("#E4F5FF") }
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
function tv(i) {
  const t = [
    new fe(0, 0, -100, 0),
    new fe(0, 0, -100, 0),
    new fe(0, 0, -100, 0),
    new fe(0, 0, -100, 0)
  ];
  return new Re({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: i.clone().normalize() },
      uDeep: { value: new ft("#040A14") },
      uShallow: { value: new ft("#0D2733") },
      uCyan: { value: new ft("#78DCE8") },
      uMoon: { value: new ft("#E4F5FF") },
      uGold: { value: new ft("#FFE6A3") },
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
function ev() {
  return new Re({
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new b(0, 0, 0) },
      uBaseColor: { value: new ft("#091B15") },
      uMidColor: { value: new ft("#195240") },
      uTipColor: { value: new ft("#42947E") },
      uMoonTip: { value: new ft("#B5EAD4") },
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
function nv() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new b(0, 0, 0) },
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
function iv() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    uniforms: {
      uTime: { value: 0 },
      uFreeze: { value: 0 },
      uFrozenTime: { value: 0 },
      uCyan: { value: new ft("#78DCE8") },
      uMoon: { value: new ft("#E4F5FF") },
      uDeep: { value: new ft("#0E2F42") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime, uFreeze, uFrozenTime; varying vec2 vUv;
      void main() {
        vUv = uv;
        float wt = mix(uTime, uFrozenTime, uFreeze);
        vec3 p = position;
        p.z += sin(vUv.y * 8.0 + wt * 2.8) * 0.08 * (1.0 - vUv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uFreeze, uFrozenTime, uDesaturate; uniform vec3 uCyan, uMoon, uDeep; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        float wt = mix(uTime, uFrozenTime, uFreeze);
        vec2 s1 = vec2(vUv.x * 7.5, vUv.y * 2.2 + wt * 1.45);
        vec2 s2 = vec2(vUv.x * 16.0 + 2.1, vUv.y * 4.4 + wt * 2.35);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.84, 1.0, vUv.y);
        float foamBot = smoothstep(0.24, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
        vec3 col = mix(uDeep, uCyan * 0.9, smoothstep(0.18, 0.82, streak));
        col = mix(col, uMoon * 0.96, clamp(foamTop * 0.8 + foamBot * 0.65 + pow(streak, 2.6) * 0.28 + uFreeze * 0.22, 0.0, 0.95));
        float alpha = (0.36 + streak * 0.34 + uFreeze * 0.14) * smoothstep(1.0, 0.72, vUv.y) * smoothstep(0.0, 0.14, vUv.y) * edgeFade;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function sv() {
  return new Re({
    transparent: !0,
    depthWrite: !1,
    side: 2,
    fog: !1,
    blending: 2,
    uniforms: {
      uTime: { value: 0 },
      uEmerald: { value: new ft("#28D89E") },
      uCyan: { value: new ft("#78DCE8") },
      uGold: { value: new ft("#FFE6A3") },
      uDesaturate: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z += sin(p.x * 0.025 + uTime * 0.22) * 8.0 + cos(p.x * 0.014 - uTime * 0.16) * 4.5;
        p.y += sin(p.x * 0.02 + uTime * 0.18) * 2.5;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform float uTime, uDesaturate;
      uniform vec3 uEmerald, uCyan, uGold;
      varying vec2 vUv;
      void main() {
        float fold1 = sin(vUv.x * 16.0 + uTime * 0.36) * 0.5 + 0.5;
        float fold2 = cos(vUv.x * 29.0 - uTime * 0.24) * 0.5 + 0.5;
        float curtain = pow(fold1 * 0.65 + fold2 * 0.35, 1.7);
        float vertical = smoothstep(0.0, 0.22, vUv.y) * pow(smoothstep(1.0, 0.2, vUv.y), 1.5);
        float ends = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
        vec3 col = mix(uEmerald, uCyan, smoothstep(0.15, 0.78, vUv.y));
        col = mix(col, uGold, pow(vUv.y, 3.0) * 0.28);
        float alpha = curtain * vertical * ends * 0.22;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `
    )
  });
}
function oo(i = "#E4F5FF", t = "rgba(120,220,232,0)") {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const n = e.getContext("2d"), s = n.createRadialGradient(64, 64, 2, 64, 64, 64);
  s.addColorStop(0, i), s.addColorStop(0.26, i + "AA"), s.addColorStop(0.58, t), s.addColorStop(1, "rgba(0,0,0,0)"), n.fillStyle = s, n.fillRect(0, 0, 128, 128);
  const r = new qe(e);
  return r.needsUpdate = !0, r;
}
const ou = "pixelhaus_beyond_the_iris_v1", an = ["frag-origin", "frag-archive", "frag-waterfall", "frag-workshop", "frag-astronaut"], er = {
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
function rv() {
  if (typeof window > "u") return "medium";
  const i = window.matchMedia?.("(pointer: coarse)").matches ?? !1, t = navigator.deviceMemory ?? 8, e = navigator.hardwareConcurrency ?? 4;
  return i || t <= 4 || e <= 4 ? "medium" : "high";
}
function ov() {
  const i = {
    fragments: [],
    secretUnlocked: !1,
    secretSeen: !1,
    quality: rv(),
    muted: !1,
    wishesSent: 0,
    lastPlayedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  try {
    const t = window.localStorage.getItem(ou);
    if (!t) return i;
    const e = JSON.parse(t), n = Array.isArray(e.fragments) ? Array.from(new Set(e.fragments.filter((r) => an.includes(r)))) : [], s = e.quality === "low" || e.quality === "medium" || e.quality === "high" ? e.quality : i.quality;
    return {
      fragments: n,
      secretUnlocked: !!(e.secretUnlocked || n.length >= an.length),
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
function Ti(i) {
  try {
    i.lastPlayedAt = (/* @__PURE__ */ new Date()).toISOString(), window.localStorage.setItem(ou, JSON.stringify(i));
  } catch {
  }
}
function Ae(i) {
  return String(i).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const wh = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>', Eh = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>', av = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>', lv = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>', Th = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
function bh(i) {
  const n = 2 * Math.PI * 8.5, s = n / 5, r = 2.6;
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${Array.from({ length: 5 }, (a, l) => {
    const c = l < i, h = -l * s;
    return `<circle cx="12" cy="12" r="${8.5}" fill="none" stroke="${c ? "#78DCE8" : "rgba(228,245,255,0.22)"}" stroke-width="${c ? "2.2" : "1.4"}" stroke-dasharray="${(s - r).toFixed(2)} ${n.toFixed(2)}" stroke-dashoffset="${h.toFixed(2)}" stroke-linecap="round"/>`;
  }).join("")}<circle cx="12" cy="12" r="2.2" fill="${i >= 5 ? "#FFE6A3" : "#E4F5FF"}"/></svg>`;
}
class cv {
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
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" title="${s ? "Unmute Audio" : "Mute Audio"}" aria-label="${s ? "Unmute audio" : "Mute audio"}">${s ? Eh : wh}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" title="Iris Fragments" aria-label="Iris fragments collected (${r} of ${an.length})">
            ${bh(r)}
            <span class="bti-frag-count">${r}/${an.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map (M)" aria-label="Toggle celestial constellation map">${av}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" title="Atmosphere Settings" aria-label="Open dream world settings">${lv}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${Th}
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
            ${d.id !== "hidden-grotto" ? `<text x="${d.x}" y="${d.z + 11.5}" fill="rgba(228,245,255,0.78)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${Ae(d.label.replace("The ", ""))}</text>` : ""}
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
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${Th}</button>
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
      const _ = f[0], g = f[f.length - 1];
      d.shiftKey && document.activeElement === _ ? (d.preventDefault(), g.focus()) : !d.shiftKey && document.activeElement === g && (d.preventDefault(), _.focus());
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
          const _ = 1 - f.age / f.life;
          o.globalAlpha = _ * 0.9, o.fillStyle = f.c, o.beginPath(), o.arc(f.x, f.y, f.r, 0, Math.PI * 2), o.fill();
        }
        o.globalAlpha = 1, d > 0 ? this.arrivalRaf = window.requestAnimationFrame(c) : this.arrivalLayer.hidden = !0;
      };
      this.arrivalRaf = window.requestAnimationFrame(c);
    }, 2900);
  }
  showSpawnControlsHint(t) {
    this.controlsHint.classList.toggle("is-visible", t && !this.isTouch);
  }
  setMuted(t) {
    this.currentMuted = t, this.muteBtn.innerHTML = t ? Eh : wh, this.muteBtn.setAttribute("aria-label", t ? "Unmute audio" : "Mute audio");
    const e = this.el.querySelector('[data-act="mute-mirror"]');
    e && (e.textContent = t ? "Muted" : "Enabled");
  }
  setQuality(t) {
    this.currentQuality = t, this.el.querySelectorAll("[data-q]").forEach((e) => {
      e.classList.toggle("is-on", e.getAttribute("data-q") === t);
    });
  }
  setFragmentCount(t, e) {
    this.fragBtn.innerHTML = `${bh(t)}<span class="bti-frag-count">${t}/${an.length}</span>`, this.fragBtn.setAttribute("aria-label", `Iris fragments collected (${t} of ${an.length})`), this.fragBtn.onclick = () => this.showFragmentLog(e);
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
    const e = an.map((n) => {
      const s = er[n], r = t.includes(n);
      return `<div class="bti-list-item ${r ? "is-found" : ""}"><strong>${Ae(s.name)} ${r ? "— Collected" : ""}</strong><span>${r ? "Resonating inside the Unknown Gate." : Ae(s.clue)}</span></div>`;
    }).join("");
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Ring · ${t.length} of ${an.length}</div>
      <h2>Fragments of the Iris</h2>
      <p>Gather all five segments to awaken the seal behind <strong>The Unknown</strong>.</p>
      <div class="bti-list">${e}</div>
    `);
  }
  showOriginModal(t) {
    const e = t?.brand?.owner ?? "Dakshit Bhandari", n = t?.brand?.name ?? "PixelhausGoat";
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${Ae(e)} — ${Ae(n)}</h2>
      <p>Every path inside this dream world originates from <strong>${Ae(n)}</strong>. I design and build custom websites, interactive leaderboards, and creator platforms where visual atmosphere meets crisp engineering.</p>
      <div class="bti-list">
        <div class="bti-list-item"><strong>Tagline</strong><span>${Ae(t?.brand?.tagline ?? "Pixels That Hit Different.")}</span></div>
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
      <div class="bti-modal__eyebrow">Island 02 · The Archive · ${Ae(t.category)}</div>
      <h2>${Ae(t.title)}</h2>
      ${e ? `<img class="bti-modal__shot" src="${Ae(n)}" alt="${Ae(t.title)} preview">` : ""}
      <p>${Ae(t.description)}</p>
      <ul class="bti-tags">${(t.tags || []).map((s) => `<li>${Ae(s)}</li>`).join("")}</ul>
      <div class="bti-note"><strong>${Ae(t.badge ?? "Concept Project")}:</strong> Interactive demonstration showcase from dakshit.xyz.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${Ae(t.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website</a>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Return to Archive</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  showWorkshopModal(t) {
    const e = (t?.services ?? []).map((s) => `<div class="bti-list-item"><strong>${Ae(s.num)} · ${Ae(s.title)}</strong><span>${Ae(s.short)}</span></div>`).join(""), n = (t?.techStack ?? []).map((s) => `<li>${Ae(s.name)}</li>`).join("");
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
      <div class="bti-note"><strong>Direct Delivery:</strong> No fake backend stores wishes. Your brief opens directly in your email client (<strong>${Ae(e)}</strong>) or copies cleanly to your clipboard.</div>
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
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${Ae(n)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${Ae(s)}</a> on Instagram.</p>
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
    const e = an.filter((n) => !t.includes(n));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Unknown</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${t.length} of ${an.length} segments burn dimly. Gather the remaining fragments to open the gate.</p>
      <div class="bti-list">
        ${e.map((n) => `<div class="bti-list-item"><strong>${Ae(er[n].name)}</strong><span>${Ae(er[n].clue)}</span></div>`).join("")}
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
      <div class="bti-note"><strong>— ${Ae(e)} (PixelhausGoat)</strong><br/>Pixels That Hit Different.</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay in the Sanctuary</button>
      </div>
    `), this.modalBody.querySelector("[data-mclose]")?.addEventListener("click", () => this.closeModal());
  }
  dispose() {
    window.cancelAnimationFrame(this.arrivalRaf), this.toastTimer !== null && window.clearTimeout(this.toastTimer), this.zoneTimer !== null && window.clearTimeout(this.zoneTimer), this.el.remove();
  }
}
function qn(i, t, e) {
  const n = document.createElement("canvas");
  n.width = i, n.height = t;
  const s = n.getContext("2d");
  e(s, i, t);
  const r = new qe(n);
  return r.colorSpace = De, r.needsUpdate = !0, r;
}
function li(i, t, e, n, s = 10) {
  const r = new _s(i, t, 1, s, !1), o = r.attributes.position, a = new b(), l = new b();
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
function Ah(i, t) {
  const e = new ge(i, i * 0.85, 1.5, 48, 3);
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
function Ch(i, t, e) {
  const n = new Dn(i * 0.88, t, 32, 8);
  n.rotateX(Math.PI), n.translate(0, -1.4 - t * 0.5, 0);
  const s = n.attributes.position;
  for (let r = 0; r < s.count; r++) {
    const o = s.getX(r), a = s.getY(r), l = s.getZ(r), c = Math.max(0, Math.min(1, (-a - 1.4) / t)), h = Math.atan2(l, o), u = (Math.sin(h * 4 + a * 0.3 + e) * 0.2 + Math.cos(h * 7 - a * 0.26 + e * 2.1) * 0.1 + Math.sin(h * 11 + e) * 0.04) * (1 - c * 0.58);
    s.setX(r, o * (1 + u)), s.setZ(r, l * (1 + u)), s.setY(r, a + Math.sin(c * Math.PI * 4 + e) * 0.42 * (1 - c));
  }
  return n.computeVertexNormals(), n;
}
function Rh(i, t, e) {
  const s = new ge(i, i * 1.02, t, 128, 1, !0), r = s.attributes.position;
  for (let o = 0; o < r.count; o++) {
    const a = r.getY(o);
    if (a > 0) {
      const l = r.getX(o), c = r.getZ(o), h = Math.atan2(c, l), u = Math.sin(h * 5 + e) * 14 + Math.cos(h * 11 - e * 1.4) * 9 + Math.sin(h * 23 + e * 0.8) * 5.2 + Math.cos(h * 37 + e) * 2.6;
      r.setY(o, a + u);
    }
  }
  return s.computeVertexNormals(), s;
}
function La(i, t, e = 3) {
  const n = e >= 3 ? 24 : 16, s = e >= 3 ? 18 : 12, r = new ke(i, n, s), o = r.attributes.position;
  for (let a = 0; a < o.count; a++) {
    const l = o.getX(a), c = o.getY(a), h = o.getZ(a), u = 1 + Math.sin(l * 1.4 + t) * 0.14 + Math.cos(c * 1.8 - t) * 0.1 + Math.sin(h * 1.5 + t * 2) * 0.12;
    o.setXYZ(a, l * u, c * u * 0.8, h * u);
  }
  return r.computeVertexNormals(), r;
}
function ao(i, t, e, n = 0.06) {
  const s = new ja(), r = i * 0.8, o = Math.PI * 2 / t;
  for (let c = 0; c < t; c++) {
    const h = c * o, u = h + o * 0.18, d = h + o * 0.34, f = h + o * 0.66, _ = h + o * 0.82, g = Math.cos(h) * r, p = Math.sin(h) * r;
    c === 0 ? s.moveTo(g, p) : s.lineTo(g, p), s.lineTo(Math.cos(u) * r, Math.sin(u) * r), s.lineTo(Math.cos(d) * i, Math.sin(d) * i), s.lineTo(Math.cos(f) * i, Math.sin(f) * i), s.lineTo(Math.cos(_) * r, Math.sin(_) * r);
  }
  s.closePath();
  const a = new go();
  a.absarc(0, 0, e, 0, Math.PI * 2, !0), s.holes.push(a);
  const l = new So(s, { depth: n, bevelEnabled: !0, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2 });
  return l.center(), l;
}
function hv(i, t) {
  const e = new ye(), n = t(new me({ color: "#4E6275", emissive: "#0E2428", emissiveIntensity: 0.35, roughness: 0.26, metalness: 0.86 })), s = t(new me({ color: "#DCE9F2", emissive: "#162832", emissiveIntensity: 0.22, roughness: 0.16, metalness: 0.96 })), r = t(new me({ color: "#1B2229", roughness: 0.86, metalness: 0.08 })), o = t(new me({ color: "#5A3A28", roughness: 0.8 })), a = i(new Ne(0.42, 0.038, 12, 36)), l = i(new Ne(0.382, 0.016, 10, 36)), c = i(new ge(0.04, 0.04, 0.1, 10));
  c.rotateX(Math.PI / 2), [-0.58, 0.58].forEach((U) => {
    const C = new ye();
    C.position.set(U, 0.42, 0), C.add(new B(a, r)), C.add(new B(l, s)), C.add(new B(c, s));
    for (let D = 0; D < 8; D++) {
      const L = new B(i(new ge(8e-3, 8e-3, 0.76, 5)), s);
      L.rotation.z = D / 8 * Math.PI, C.add(L);
    }
    e.add(C);
  });
  const h = (U, C, D = 0.025, L = n) => {
    e.add(new B(i(new _s(new Jh(U, C), 2, D, 8, !1)), L));
  }, u = new b(-0.58, 0.42, 0), d = new b(0.58, 0.42, 0), f = new b(-0.1, 0.34, 0), _ = new b(-0.26, 0.94, 0), g = new b(0.38, 0.96, 0), p = new b(0.43, 0.82, 0);
  h(u, f, 0.02), h(u, _, 0.018), h(f, _, 0.026), h(f, p, 0.028), h(_, g, 0.024), h(p, g, 0.028), h(p, d, 0.02, s);
  const m = new b(0.41, 1.12, 0);
  h(g, m, 0.02, s);
  const w = new bn([
    new b(0.35, 1.11, -0.26),
    new b(0.42, 1.13, -0.14),
    m,
    new b(0.42, 1.13, 0.14),
    new b(0.35, 1.11, 0.26)
  ]);
  e.add(new B(i(new _s(w, 14, 0.018, 8, !1)), s)), h(_, new b(-0.29, 1.06, 0), 0.018, s);
  const M = new B(i(new qt(0.24, 0.048, 0.13)), o);
  M.position.set(-0.31, 1.07, 0), e.add(M);
  const x = new B(i(new ke(0.056, 12, 10)), t(new ee({ color: "#FFE6A3" })));
  return x.position.set(0.48, 0.99, 0), e.add(x), e;
}
function au(i, t, e, n, s, r, o) {
  const a = new Ba(r, o, s), l = new Fe(), c = new ft(), h = ["#194E3E", "#266D57", "#388570", "#63A896"];
  for (let u = 0; u < s; u++) {
    const d = Math.random() * Math.PI * 2, f = Math.pow(Math.random(), 0.65) * e, _ = t + Math.cos(f / Math.max(0.1, e) * Math.PI * 0.5) * n + (Math.random() - 0.5) * 1.8;
    l.position.set(Math.cos(d) * f, _, Math.sin(d) * f), l.rotation.set((Math.random() - 0.5) * 1.15, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.75);
    const g = 0.85 + Math.random() * 0.95;
    l.scale.set(g * 1.15, g, g), l.updateMatrix(), a.setMatrixAt(u, l.matrix), c.set(h[u % h.length]), a.setColorAt(u, c);
  }
  return a.instanceMatrix.needsUpdate = !0, a.instanceColor && (a.instanceColor.needsUpdate = !0), i.add(a), a;
}
function uv(i, t, e, n, s, r, o) {
  const a = new ye(), l = new bn([
    new b(0, -0.35, 0),
    new b(Math.sin(t) * 0.44, i * 0.34, Math.cos(t) * 0.3),
    new b(-Math.cos(t) * 0.46, i * 0.68, Math.sin(t * 2) * 0.34),
    new b(Math.sin(t * 1.4) * 0.22, i * 0.9, -Math.cos(t) * 0.16)
  ]);
  a.add(new B(r(li(l, 16, 0.46, 0.15, 10)), e));
  for (let c = 0; c < 5; c++) {
    const h = c / 5 * Math.PI * 2 + t, u = new bn([
      new b(Math.cos(h) * 0.08, 1, Math.sin(h) * 0.08),
      new b(Math.cos(h) * 0.62, 0.28, Math.sin(h) * 0.62),
      new b(Math.cos(h) * 1.38, -0.18, Math.sin(h) * 1.38)
    ]);
    a.add(new B(r(li(u, 8, 0.22, 0.04, 7)), e));
  }
  for (let c = 0; c < 4; c++) {
    const h = c / 4 * Math.PI * 2 + t * 1.3, u = new b(Math.cos(h) * (1.85 + c % 2 * 0.6), i * (0.82 + c % 2 * 0.08), Math.sin(h) * (1.85 + c % 2 * 0.5)), d = new bn([
      new b(Math.sin(t) * 0.1, i * 0.62, Math.cos(t) * 0.08),
      u.clone().multiplyScalar(0.55).setY(i * 0.77),
      u
    ]);
    a.add(new B(r(li(d, 8, 0.16, 0.03, 7)), e));
  }
  return au(a, i * 0.85, 3.2, 1.8, o === "low" ? 18 : 30, n, s), a;
}
function dv(i, t, e, n, s = "./") {
  const r = new ye(), o = [], a = [], l = [], c = [], h = [], u = [], d = [], f = [], _ = (v) => (u.push(v), v), g = (v) => (d.push(v), v), p = (v) => (f.push(v), v), m = zg(), w = Gg(), M = Og(), x = kg(), U = Vg(), C = Hg();
  [m, w, M, x, U, C].forEach((v) => {
    _(v.map), _(v.normalMap), _(v.roughnessMap);
  });
  const D = _(Wg()), L = _(Xg()), T = _(oo("#E4F5FF", "rgba(120,220,232,0)")), S = _(oo("#FFE6A3", "rgba(255,230,163,0)")), F = _(oo("#78DCE8", "rgba(120,220,232,0)")), W = _(oo("#3DE0A8", "rgba(61,224,168,0)")), V = _(
    qn(128, 128, (v, P, I) => {
      const k = v.createRadialGradient(P / 2, I / 2, 4, P / 2, I / 2, P / 2);
      k.addColorStop(0, "rgba(2, 5, 8, 0.72)"), k.addColorStop(0.55, "rgba(2, 5, 8, 0.34)"), k.addColorStop(1, "rgba(2, 5, 8, 0)"), v.fillStyle = k, v.fillRect(0, 0, P, I);
    })
  ), q = new b(0.32, 0.34, -0.88).normalize(), it = p($g(q)), $ = p(Zg()), lt = p(tv(q)), j = p(ev()), pt = p(nv()), vt = p(iv()), Pt = p(Qg()), $t = p(Jg()), oe = p(Kg()), et = p(jg()), dt = p(sv()), bt = p(new me({
    color: "#D2DCE4",
    map: w.map,
    normalMap: w.normalMap,
    normalScale: new nt(0.75, 0.75),
    roughnessMap: w.roughnessMap,
    roughness: 0.78,
    metalness: 0.04,
    flatShading: !1
  })), mt = p(new me({
    color: "#95B5A9",
    map: U.map,
    normalMap: U.normalMap,
    normalScale: new nt(0.28, 0.28),
    roughnessMap: U.roughnessMap,
    roughness: 0.98,
    metalness: 0
  })), kt = p(new me({
    color: "#CBD4DF",
    map: C.map,
    normalMap: C.normalMap,
    normalScale: new nt(0.55, 0.55),
    roughnessMap: C.roughnessMap,
    roughness: 0.95,
    metalness: 0
  })), Ht = p(new me({
    color: "#B5B0A4",
    emissive: "#10241E",
    emissiveIntensity: 0.22,
    map: m.map,
    normalMap: m.normalMap,
    normalScale: new nt(0.85, 0.85),
    roughnessMap: m.roughnessMap,
    roughness: 0.94,
    metalness: 0.02
  })), Wt = g(new Be(3.4, 3)), se = p(new me({
    map: D,
    alphaTest: 0.28,
    side: 2,
    emissive: "#143D30",
    emissiveIntensity: 0.42,
    roughness: 0.88,
    metalness: 0
  })), rt = p(new me({
    color: "#CBD6DF",
    map: x.map,
    normalMap: x.normalMap,
    normalScale: new nt(0.24, 0.24),
    roughnessMap: x.roughnessMap,
    roughness: 0.92,
    metalness: 0.04
  })), at = p(new me({
    color: "#CCD6DF",
    map: M.map,
    normalMap: M.normalMap,
    normalScale: new nt(0.42, 0.42),
    roughnessMap: M.roughnessMap,
    roughness: 0.88,
    metalness: 0.05
  })), R = p(new me({ color: "#293542", roughness: 0.32, metalness: 0.86 })), It = p(new me({ color: "#3E3228", roughness: 0.9, metalness: 0.04 })), tt = p(new me({
    color: "#EBD395",
    emissive: "#62502A",
    emissiveIntensity: 0.28,
    roughness: 0.26,
    metalness: 0.92
  })), Mt = p(new me({ color: "#78DCE8", emissive: "#78DCE8", emissiveIntensity: 1.05, roughness: 0.22 })), ct = (v, P, I, k, Z = k, Tt = 0.65) => {
    const Ft = new B(
      g(new Be(k * 2, Z * 2)),
      p(new ee({ map: V, transparent: !0, opacity: Tt, depthWrite: !1 }))
    );
    Ft.rotation.x = -Math.PI / 2, Ft.position.set(v, P + 0.04, I), r.add(Ft);
  };
  r.add(new wg("#8DC7E2", "#1B4638", 1.18));
  const Lt = new Mh("#D2EEFF", 1.95);
  Lt.position.set(42, 68, -110), t === "high" && (Lt.castShadow = !0, Lt.shadow.mapSize.set(2048, 2048), Lt.shadow.camera.near = 20, Lt.shadow.camera.far = 260, Lt.shadow.camera.left = -80, Lt.shadow.camera.right = 80, Lt.shadow.camera.top = 80, Lt.shadow.camera.bottom = -80, Lt.shadow.bias = -5e-4, Lt.shadow.normalBias = 0.04), r.add(Lt);
  const At = new Mh("#84C2D4", 0.56);
  At.position.set(-28, 32, 80), r.add(At), r.add(new B(g(new ke(360, 48, 32)), it));
  const A = new B(g(new ke(36, 48, 36)), $);
  A.position.copy(q.clone().multiplyScalar(252)).add(new b(-4, 28, 0)), A.renderOrder = -2, r.add(A);
  const y = new wi(
    p(new ai({ map: T, color: "#78DCE8", transparent: !0, opacity: 0.16, depthWrite: !1, fog: !1, blending: 2 }))
  );
  y.position.copy(A.position), y.scale.set(164, 164, 1), r.add(y), [
    { x: -12, y: 74, z: -186, w: 290, h: 46, ry: 0.12, rz: -0.05 },
    { x: 26, y: 84, z: -198, w: 240, h: 38, ry: -0.18, rz: 0.04 }
  ].forEach((v) => {
    const P = new B(g(new Be(v.w, v.h, 64, 4)), dt);
    P.position.set(v.x, v.y, v.z), P.rotation.set(0.18, v.ry, v.rz), r.add(P);
  });
  const G = t === "low" ? 1100 : t === "medium" ? 1850 : 2800, K = new Float32Array(G * 3), st = new Float32Array(G * 3), Q = new Float32Array(G * 3), Nt = [new ft("#E4F5FF"), new ft("#FFE6A3"), new ft("#78DCE8"), new ft("#3DE0A8")];
  for (let v = 0; v < G; v++) {
    const P = Math.random() * Math.PI * 2, I = Math.acos(Math.random() * 0.88 + 0.08), k = 235 + Math.random() * 92, Z = k * Math.sin(I) * Math.cos(P), Tt = k * Math.cos(I) + 12, Ft = k * Math.sin(I) * Math.sin(P);
    K[v * 3] = st[v * 3] = Z, K[v * 3 + 1] = st[v * 3 + 1] = Tt, K[v * 3 + 2] = st[v * 3 + 2] = Ft;
    const Ot = Nt[v % Nt.length];
    Q[v * 3] = Ot.r, Q[v * 3 + 1] = Ot.g, Q[v * 3 + 2] = Ot.b;
  }
  const gt = g(new Te());
  gt.setAttribute("position", new Ce(K, 3)), gt.setAttribute("color", new Ce(Q, 3));
  const Ct = new Ei(
    gt,
    p(new Ci({ size: 1.4, map: T, vertexColors: !0, transparent: !0, opacity: 0.92, depthWrite: !1, fog: !1, blending: 2 }))
  );
  r.add(Ct);
  const Jt = new ye();
  Jt.position.set(18, 88, -68), Jt.rotation.x = 0.72;
  const ht = [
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
  ], Dt = p(new $h({ color: "#78DCE8", transparent: !0, opacity: 0.25, fog: !1 }));
  Jt.add(new H0(g(new Te().setFromPoints(ht)), Dt)), Jt.add(new Ei(g(new Te().setFromPoints(ht)), p(new Ci({ size: 1.9, map: F, color: "#E4F5FF", transparent: !0, opacity: 0.85, depthWrite: !1, fog: !1, blending: 2 })))), r.add(Jt);
  const Vt = [];
  for (let v = 0; v < 3; v++) {
    const P = new B(
      g(new ge(0.02, 0.2, 16, 6)),
      p(new ee({ color: v === 1 ? "#FFE6A3" : "#E4F5FF", transparent: !0, opacity: 0, depthWrite: !1, fog: !1, blending: 2 }))
    );
    P.rotation.z = Math.PI * 0.36, r.add(P), Vt.push({ mesh: P, vel: new b(-44, -14, -10), timer: -1, delay: 4.5 + v * 6.5 });
  }
  const Xt = new b(0, 32, -212), wt = new ye();
  wt.position.copy(Xt);
  const ne = p(new ee({ color: "#C2E4F0", transparent: !0, opacity: 0, fog: !0, depthWrite: !1 }));
  wt.add(new B(g(new ke(32, 48, 32)), ne));
  const Kt = _(
    qn(512, 512, (v, P, I) => {
      const k = P / 2, Z = I / 2, Tt = v.createRadialGradient(k, Z, 18, k, Z, 248);
      Tt.addColorStop(0, "rgba(3,6,9,0.96)"), Tt.addColorStop(0.24, "rgba(5,20,16,0.9)"), Tt.addColorStop(0.42, "rgba(42,188,142,0.72)"), Tt.addColorStop(0.68, "rgba(18,75,58,0.42)"), Tt.addColorStop(0.9, "rgba(8,25,38,0.1)"), Tt.addColorStop(1, "rgba(3,6,9,0)"), v.fillStyle = Tt, v.fillRect(0, 0, P, I);
    })
  ), _e = p(new ee({ map: Kt, transparent: !0, opacity: 0, fog: !0, depthWrite: !1 })), N = new B(g(new Mn(21, 96)), _e);
  N.position.z = 31.2, wt.add(N), wt.visible = !1, r.add(wt);
  const _t = new B(g(new Be(760, 760, 72, 72)), lt);
  _t.rotation.x = -Math.PI / 2, _t.position.y = -24, r.add(_t);
  const J = new B(g(Rh(265, 58, 2.3)), p(new ee({ color: "#091826", side: 1, transparent: !0, opacity: 0.85 })));
  J.position.y = -6;
  const ot = new B(g(Rh(225, 38, 7.1)), p(new ee({ color: "#0D262D", side: 1, transparent: !0, opacity: 0.65 })));
  ot.position.y = -12, r.add(J, ot), [
    { x: -112, y: 18, z: -148, s: 1.45 },
    { x: 118, y: 22, z: -158, s: 1.25 }
  ].forEach((v, P) => {
    const I = new ye();
    I.position.set(v.x, v.y, v.z), I.add(new B(g(Ah(14 * v.s, P + 12)), mt)), I.add(new B(g(Ch(14 * v.s, 28 * v.s, P + 19)), bt));
    const k = new B(g(new Be(3.6 * v.s, 42)), vt);
    k.position.set(0, -21, 11.5 * v.s), k.lookAt(0, -21, 0), I.add(k), r.add(I);
  });
  const Et = _(
    qn(256, 256, (v, P, I) => {
      const k = v.createRadialGradient(P / 2, I / 2, 16, P / 2, I / 2, P / 2);
      k.addColorStop(0, "rgba(136,184,204,0.28)"), k.addColorStop(0.5, "rgba(24,54,68,0.18)"), k.addColorStop(1, "rgba(4,9,18,0)"), v.fillStyle = k, v.fillRect(0, 0, P, I);
    })
  ), yt = [], jt = t === "low" ? 28 : t === "medium" ? 50 : 72;
  for (let v = 0; v < jt; v++) {
    const P = new wi(p(new ai({ map: Et, color: v % 3 === 0 ? "#78DCE8" : "#A9CADB", transparent: !0, opacity: 0.22 + Math.random() * 0.14, depthWrite: !1 }))), I = (Math.random() - 0.5) * 260, k = 36 + Math.random() * 44;
    P.position.set(I, -11.5 - Math.random() * 10, -30 + (Math.random() - 0.5) * 260), P.scale.set(k * 1.45, k * 0.48, 1), r.add(P), yt.push({ sprite: P, baseX: I, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }
  const Ee = new ye();
  Ee.position.set(-72, -16.5, -88), Ee.rotation.set(-0.22, 0.55, 0.08);
  const Ie = p(new me({ color: "#1F3142", roughness: 0.94, metalness: 0.02 })), ue = new B(g(new ke(11, 24, 18)), Ie);
  ue.scale.set(1, 0.65, 1.35);
  const en = new B(g(new Dn(2.6, 8, 8)), Ie);
  en.position.set(0, 6.2, 1.5), en.rotation.x = 0.2;
  const mn = new B(g(new qt(11, 2.2, 2.8)), Ie);
  mn.position.set(0, 4.8, -3.5);
  const Ii = new B(g(new ke(17, 18, 14)), Ie);
  Ii.scale.set(1.5, 0.45, 0.95), Ii.position.set(0, -3.5, -18), Ee.add(ue, en, mn, Ii), r.add(Ee);
  const hn = new ye(), Nn = p(new me({
    vertexColors: !0,
    emissive: "#123846",
    emissiveIntensity: 0.34,
    roughness: 0.76,
    metalness: 0.08
  })), Es = new $a([
    new nt(0.05, -8.4),
    new nt(0.36, -6.6),
    new nt(0.88, -3.9),
    new nt(1.66, -0.8),
    new nt(2.38, 2.4),
    new nt(2.74, 4.9),
    new nt(2.32, 6.8),
    new nt(1.36, 8),
    new nt(0.38, 8.55),
    new nt(0.05, 8.68)
  ]), hi = g(new xo(Es.getPoints(32), 36));
  hi.rotateZ(-Math.PI / 2);
  const Ui = hi.attributes.position, Bn = new Float32Array(Ui.count * 3), lr = new ft("#1B3B54"), Ni = new ft("#6FAEC2"), ui = new ft();
  for (let v = 0; v < Ui.count; v++) {
    const P = Math.max(0, Math.min(1, (Ui.getY(v) + 2.4) / 4.8));
    ui.copy(Ni).lerp(lr, Math.pow(P, 0.7)), Bn[v * 3] = ui.r, Bn[v * 3 + 1] = ui.g, Bn[v * 3 + 2] = ui.b;
  }
  hi.setAttribute("color", new Ce(Bn, 3));
  const Ts = new B(hi, Nn);
  Ts.scale.set(1, 0.88, 0.72), hn.add(Ts);
  const bs = p(new me({
    color: "#20445E",
    emissive: "#103240",
    emissiveIntensity: 0.3,
    roughness: 0.76,
    metalness: 0.08
  })), As = g(new Dn(1.15, 5.4, 14));
  As.scale(1, 1, 0.16);
  const Bi = new B(As, bs);
  Bi.position.set(3.2, -0.7, 2.3), Bi.rotation.set(1.18, 0.32, 0.52);
  const E = new B(As, bs);
  E.position.set(3.2, -0.7, -2.3), E.rotation.set(-1.18, -0.32, 0.52), hn.add(Bi, E);
  const z = new ye();
  z.position.set(-7.9, 0.15, 0);
  const H = new ja();
  H.moveTo(0, 0), H.quadraticCurveTo(-1.2, 2.6, -2.4, 3.8), H.quadraticCurveTo(-1.1, 1.5, -1.2, 0), H.quadraticCurveTo(-1.1, -1.5, -2.4, -3.8), H.quadraticCurveTo(-1.2, -2.6, 0, 0);
  const X = g(new So(H, { depth: 0.22, bevelEnabled: !0, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 }));
  X.rotateX(Math.PI / 2);
  const O = new B(X, bs);
  z.add(O), hn.add(z);
  const ut = new Float32Array(84);
  for (let v = 0; v < 28; v++) {
    const P = v / 27;
    ut[v * 3] = -5.4 + P * 11.8, ut[v * 3 + 1] = (Math.random() - 0.3) * 1.4, ut[v * 3 + 2] = (v % 2 ? 1 : -1) * (1.25 + Math.sin(P * Math.PI) * 0.6);
  }
  const St = g(new Te());
  St.setAttribute("position", new Ce(ut, 3)), hn.add(new Ei(St, p(new Ci({ size: 0.42, map: F, color: "#A9F0E2", transparent: !0, opacity: 0.85, depthWrite: !1, blending: 2 })))), hn.scale.setScalar(1.45), hn.position.set(42, 16.5, -108), r.add(hn);
  const Rt = (v, P, I, k = mt) => {
    o.push(v);
    const Z = new ye();
    Z.position.set(v.x, v.y, v.z);
    const Tt = new B(g(Ah(v.radius, I)), k);
    Tt.receiveShadow = t === "high", Z.add(Tt), Z.add(new B(g(Ch(v.radius, P, I)), bt));
    const Ft = Math.max(4, Math.min(8, Math.floor(v.radius * 0.4)));
    for (let Yt = 0; Yt < Ft; Yt++) {
      const ie = Yt / Ft * Math.PI * 2 + I * 1.3, be = v.radius * (0.62 + Math.random() * 0.24), Ze = 2.6 + Math.random() * 4.8, Ke = new bn([
        new b(Math.cos(ie) * be, -1.1, Math.sin(ie) * be),
        new b(Math.cos(ie) * (be * 0.92), -1.1 - Ze * 0.5, Math.sin(ie) * (be * 0.92)),
        new b(Math.cos(ie + 0.08) * (be * 0.85), -1.1 - Ze, Math.sin(ie + 0.08) * (be * 0.85))
      ]);
      Z.add(new B(g(li(Ke, 6, 0.09, 0.025, 5)), Ht));
    }
    r.add(Z);
    const Ot = new b(v.x, 0, v.z);
    return Ot.lengthSq() > 0.1 && Ot.normalize(), a.push({ group: Z, base: new b(v.x, v.y, v.z), dir: Ot }), Z;
  }, Ut = (v, P, I, k, Z, Tt, Ft, Ot = 3.2, Yt = !0, ie = "#2A3B48") => {
    const be = Z - P, Ze = Ft - k, Ke = Math.hypot(be, Ze), Ue = (P + Z) * 0.5, Pn = (k + Ft) * 0.5, ti = (I + Tt) * 0.5, Y = Math.atan2(-be, -Ze), ce = { id: v, cx: Ue, cz: Pn, halfW: Ot * 0.5, halfL: Ke * 0.5, yaw: Y, yStart: I, yEnd: Tt, active: Yt };
    l.push(ce);
    const ze = p(new me({ color: ie, map: x.map, emissive: "#14333C", emissiveIntensity: 0.24, roughness: 0.8, metalness: 0.12, transparent: !Yt, opacity: Yt ? 1 : 0 })), He = new B(g(new qt(Ot, 0.42, Ke + 0.35)), ze);
    He.position.set(Ue, ti - 0.21, Pn), He.rotation.order = "YXZ", He.rotation.y = Y, He.rotation.x = Math.atan2(Tt - I, Ke);
    const gi = new B(g(new qt(Ot + 0.05, 0.04, Ke * 0.86)), p(new ee({ color: "#78DCE8", transparent: !0, opacity: Yt ? 0.38 : 0.06 })));
    return gi.position.y = 0.22, He.add(gi), r.add(He), { mesh: He, slab: ce };
  }, Gt = (v, P, I, k, Z, Tt, Ft, Ot, Yt = 3.2) => {
    for (let ie = 0; ie < Ot; ie++) {
      const be = ie / Ot, Ze = (ie + 0.86) / Ot;
      Ut(`${v}-${ie}`, P + (Z - P) * be, I + (Tt - I) * be, k + (Ft - k) * be, P + (Z - P) * Ze, I + (Tt - I) * Ze, k + (Ft - k) * Ze, Yt);
    }
  }, Zt = (v, P, I, k = !1) => {
    const Z = k ? "#FFE6A3" : "#A9F0E2", Tt = new B(g(new ge(0.032, 0.052, 0.78, 8)), R);
    Tt.position.set(v, P + 0.39, I);
    const Ft = new B(g(new Dn(0.18, 0.14, 6)), R);
    Ft.position.set(v, P + 0.98, I);
    const Ot = new B(g(new ke(0.088, 12, 10)), p(new ee({ color: Z })));
    Ot.position.set(v, P + 0.82, I);
    const Yt = new wi(p(new ai({ map: k ? S : W, transparent: !0, opacity: 0.56, depthWrite: !1, blending: 2 })));
    Yt.position.set(v, P + 0.82, I), Yt.scale.set(0.8, 0.8, 1);
    const ie = new B(g(new Mn(1.4, 24)), p(new ee({ map: k ? S : W, transparent: !0, opacity: 0.24, depthWrite: !1, blending: 2 })));
    ie.rotation.x = -Math.PI / 2, ie.position.set(v, P + 0.05, I), ct(v, P, I, 0.38, 0.38, 0.58), r.add(Tt, Ft, Ot, Yt, ie);
  }, zt = (v, P, I = 1) => {
    const k = new ye(), Z = v === "frag-workshop" ? new Za(0.4 * I, 0) : new Yn(0.42 * I, 0), Tt = new B(
      g(Z),
      p(new $s({ color: "#E4F5FF", emissive: P, emissiveIntensity: 0.48, roughness: 0.08, metalness: 0.25, clearcoat: 1, transparent: !0, opacity: 0.9 }))
    );
    Tt.scale.set(0.66, 1.48, 0.66), v === "frag-waterfall" && [-1, 1].forEach((Ze) => {
      const Ke = new B(
        g(new Yn(0.24 * I, 0)),
        p(new $s({ color: "#CFEFF5", emissive: P, emissiveIntensity: 0.42, roughness: 0.1, clearcoat: 1, transparent: !0, opacity: 0.84 }))
      );
      Ke.scale.set(0.62, 1.5, 0.62), Ke.position.set(Ze * 0.26 * I, -0.14 * I, 0.06), Ke.rotation.z = Ze * -0.4, k.add(Ke);
    });
    const Ft = new B(g(new Yn(0.18 * I, 0)), p(new ee({ color: P }))), Ot = v === "frag-waterfall" ? Mt : tt, Yt = new B(g(new Ne(0.76 * I, 0.022 * I, 10, 48)), Ot), ie = new B(g(new Ne(0.95 * I, 0.015 * I, 10, 48)), v === "frag-workshop" ? tt : Mt);
    ie.rotation.x = v === "frag-astronaut" ? Math.PI * 0.25 : Math.PI * 0.44, v === "frag-workshop" && Yt.add(new B(g(ao(0.76 * I, 14, 0.62 * I, 0.03)), tt));
    const be = new wi(p(new ai({ map: v === "frag-workshop" ? S : v === "frag-origin" ? W : F, transparent: !0, opacity: 0.42, depthWrite: !1, blending: 2 })));
    return be.scale.set(2.2 * I, 2.2 * I, 1), k.add(Tt, Ft, Yt, ie, be), { group: k, ringA: Yt, ringB: ie };
  };
  Rt({ id: "origin", label: "The Origin", subtitle: "Identity & Ancient Tree", x: 0, y: 0, z: 0, radius: 22, color: "#3DE0A8" }, 18, 1.1);
  const re = [];
  for (let v = 0; v < 8; v++) {
    const P = 15 - v * 1.92, I = Math.sin(v * 0.58) * 0.48;
    re.push({ x: I, z: P });
    const k = new B(g(new ge(0.82 + v % 2 * 0.14, 0.96 + v % 2 * 0.14, 0.14, 14)), rt);
    k.scale.set(1.06 + v % 3 * 0.06, 1, 0.86 + (v + 1) % 3 * 0.07), k.rotation.y = v * 1.1 % Math.PI, k.position.set(I, 0.34, P), k.receiveShadow = t === "high", r.add(k), ct(I, 0.27, P, 1.05, 0.92, 0.48), (v === 1 || v === 4 || v === 6) && Zt(I + (v === 4 ? -2.45 : 2.45), 0.28, P, v === 4);
  }
  [
    { x: -6.2, z: 12, h: 7.4, s: 1.2 },
    { x: 6.2, z: 11.2, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 }
  ].forEach((v) => {
    const P = uv(v.h, v.s, Ht, Wt, se, g, t);
    P.position.set(v.x, 0.24, v.z), ct(v.x, 0.28, v.z, 2.2, 2.2, 0.56), r.add(P);
  });
  const pe = hv(g, p);
  pe.position.set(-3.15, 0.3, 11.4), pe.rotation.set(0.14, 0.54, -0.04), r.add(pe), ct(-3.15, 0.28, 11.4, 1.15, 0.55, 0.72);
  const xe = new fn("#FFE6A3", 2.4, 9, 1.5);
  xe.position.set(-2.3, 1.65, 12.1), r.add(xe);
  const Ye = new fn("#78DCE8", 1.2, 7, 1.5);
  Ye.position.set(-4.2, 1.4, 10.4), r.add(Ye);
  const de = _(
    qn(512, 200, (v, P, I) => {
      v.clearRect(0, 0, P, I);
      const k = v.createLinearGradient(0, 0, 0, I);
      k.addColorStop(0, "rgba(10, 22, 28, 0.92)"), k.addColorStop(1, "rgba(5, 14, 18, 0.96)"), v.fillStyle = k, v.beginPath(), v.roundRect(10, 10, P - 20, I - 20, 10), v.fill(), v.strokeStyle = "rgba(120, 220, 232, 0.42)", v.lineWidth = 2, v.strokeRect(10, 10, P - 20, I - 20), v.strokeStyle = "rgba(255, 230, 163, 0.24)", v.lineWidth = 1, v.strokeRect(18, 18, P - 36, I - 36), v.fillStyle = "#E4F5FF", v.font = '500 22px "Space Grotesk", sans-serif', v.textAlign = "center", v.fillText("WELCOME TO THE WORLD", P / 2, 86), v.fillStyle = "#FFE6A3", v.font = '500 23px "Space Grotesk", sans-serif', v.fillText("BEHIND MY EYES", P / 2, 128);
    })
  ), Bt = new ye();
  Bt.position.set(2.85, 0.3, 10.9), Bt.rotation.y = -0.34;
  const gn = new B(g(new qt(2.3, 0.9, 0.08)), R);
  gn.position.y = 1.48;
  const le = new B(g(new Be(2.22, 0.84)), p(new ee({ map: de, transparent: !0 })));
  le.position.set(0, 1.48, 0.05);
  const nn = new B(g(new ge(0.036, 0.045, 1.45, 8)), R);
  nn.position.set(-0.92, 0.72, 0);
  const zn = nn.clone();
  zn.position.x = 0.92, Bt.add(gn, le, nn, zn), ct(2.85, 0.28, 10.9, 1.25, 0.55, 0.55), r.add(Bt);
  const Pe = new ye();
  Pe.position.set(0, 0.22, -2.5);
  const di = new bn([
    new b(0, -0.55, 0),
    new b(0.38, 2.8, 0.24),
    new b(-0.28, 6.6, -0.18),
    new b(0.16, 9.4, 0.08)
  ]), Me = new B(g(li(di, 24, 1.85, 0.72, 16)), Ht);
  Me.castShadow = t === "high", Pe.add(Me), ct(0, 0.14, -2.5, 5.2, 5.2, 0.68), c.push({ x: 0, z: -2.5, radius: 1.85, minY: 0, maxY: 13 });
  for (let v = 0; v < 7; v++) {
    const P = v / 7 * Math.PI * 2, I = new bn([
      new b(Math.cos(P) * 0.55, 1.85, Math.sin(P) * 0.55),
      new b(Math.cos(P) * 2.8, 0.52, Math.sin(P) * 2.8),
      new b(Math.cos(P) * 5.2, -0.32, Math.sin(P) * 5.2)
    ]);
    Pe.add(new B(g(li(I, 12, 0.56, 0.09, 9)), Ht));
    const k = new bn([
      new b(Math.cos(P) * 0.22, 6.8, Math.sin(P) * 0.22),
      new b(Math.cos(P) * 2.6, 8.9 + v % 2 * 0.8, Math.sin(P) * 2.6),
      new b(Math.cos(P) * 4.8, 10.6 + v % 3 * 0.5, Math.sin(P) * 4.8)
    ]);
    Pe.add(new B(g(li(k, 12, 0.44, 0.08, 8)), Ht));
  }
  au(Pe, 9.2, 8.8, 4.4, t === "low" ? 75 : t === "medium" ? 120 : 175, Wt, se);
  for (let v = 0; v < 3; v++) {
    const P = new B(g(new Be(5.5 + v * 2, 24)), $t);
    P.position.set(-4 + v * 4.2, 8.5, -1.5 + v * 1.4), P.rotation.set(0.18, 0.35 - v * 0.25, -0.34), Pe.add(P);
  }
  const ln = t === "low" ? 120 : t === "medium" ? 240 : 380, An = new Float32Array(ln * 3), $e = new Float32Array(ln * 3), Cn = [new ft("#FFE6A3"), new ft("#3DE0A8"), new ft("#E4F5FF")];
  for (let v = 0; v < ln; v++) {
    const P = Math.random() * Math.PI * 2, I = 1.6 + Math.random() * 8.4;
    An[v * 3] = Math.cos(P) * I, An[v * 3 + 1] = 4.6 + Math.random() * 8.6, An[v * 3 + 2] = Math.sin(P) * I;
    const k = Cn[v % 3];
    $e[v * 3] = k.r, $e[v * 3 + 1] = k.g, $e[v * 3 + 2] = k.b;
  }
  const vn = g(new Te());
  vn.setAttribute("position", new Ce(An, 3)), vn.setAttribute("color", new Ce($e, 3));
  const Cs = new Ei(vn, p(new Ci({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.85, depthWrite: !1, blending: 2 })));
  Pe.add(Cs);
  const fi = new fn("#3DE0A8", 2.9, 30, 1.4);
  fi.position.set(0, 6.2, 2.2), Pe.add(fi), r.add(Pe), h.push({ id: "origin-tree", label: "The Ancient Tree", prompt: "Commune with The Origin", x: 0, y: 1.8, z: 1.5, radius: 6.2, type: "origin-tree", active: !0 });
  const zi = new ye();
  zi.position.set(-11.4, 2.6, -2), zi.rotation.y = 0.85, zi.add(new B(g(new Ne(2.15, 0.16, 14, 56)), R)), zi.add(new B(g(new Ne(2.02, 0.045, 10, 56)), tt)), zi.add(new B(g(new Mn(1.98, 56)), et)), ct(-10.4, 0.28, -1.6, 2, 1, 0.52), r.add(zi), h.push({ id: "alt-mirror", label: "The Memory Window", prompt: "Peer into the other dusk", x: -10.4, y: 1.8, z: -1.6, radius: 4.6, type: "mirror", active: !0 }), Rt({ id: "archive", label: "The Archive", subtitle: "Projects & Portals", x: -42, y: 3.5, z: -24, radius: 16.5, color: "#78DCE8" }, 15, 2.4), Gt("br-origin-archive", -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);
  const tl = i?.projects ?? [], lu = new Sg(), el = [];
  tl.forEach((v, P) => {
    const I = Math.max(tl.length - 1, 1), k = Math.PI * 0.14 + P / I * Math.PI * 0.72, Z = -42 - Math.cos(k) * 10.6, Tt = -24 - Math.sin(k) * 9.8;
    el.push({ x: Z, z: Tt });
    const Ft = 6.08 + P % 2 * 0.22, Ot = new ye();
    Ot.position.set(Z, Ft, Tt), Ot.lookAt(-38, Ft, -18);
    const Yt = v.accent || "#78DCE8";
    Ot.add(new B(g(new qt(5.12, 3.2, 0.16)), R)), Ot.add(new B(g(new qt(5, 3.08, 0.18)), p(new ee({ color: Yt, transparent: !0, opacity: 0.45 }))));
    const ie = p(new ee({ color: "#101829" })), be = v.desktopWebp || v.desktopFallback;
    be && lu.load(be.startsWith("http") ? be : `${s}${be}`, (ce) => {
      ce.colorSpace = De, ce.anisotropy = 4, ie.map = ce, ie.color.set("#FFFFFF"), ie.needsUpdate = !0, u.push(ce);
    }, void 0, () => {
    });
    const Ze = new B(g(new Be(4.86, 2.94)), ie);
    Ze.position.z = 0.1, Ot.add(Ze);
    const Ke = _(qn(512, 80, (ce, ze, He) => {
      ce.fillStyle = "rgba(8,18,26,0.94)", ce.fillRect(0, 0, ze, He), ce.strokeStyle = Yt, ce.lineWidth = 3, ce.strokeRect(2, 2, ze - 4, He - 4), ce.fillStyle = "#E4F5FF", ce.font = '600 28px "Space Grotesk", sans-serif', ce.textAlign = "center", ce.fillText(v.title, ze / 2, 50);
    }));
    Ke.anisotropy = 8;
    const Ue = new B(g(new Be(3.2, 0.52)), p(new ee({ map: Ke })));
    Ue.position.set(0, -1.86, 0.14), Ot.add(Ue);
    const Pn = new B(g(new ge(0.26, 0.58, 1.5, 14)), at);
    Pn.position.set(0, -2.4, -0.2), Ot.add(Pn);
    const ti = new B(g(new qt(2.1, 0.14, 0.18)), R);
    ti.position.set(0, -1.66, -0.14), Ot.add(ti), r.add(Ot), ct(Z, 3.85, Tt, 2.2, 1.2, 0.6);
    const Y = new B(g(new Mn(3.2, 24)), p(new ee({ map: T, color: Yt, transparent: !0, opacity: 0.2, depthWrite: !1, blending: 2 })));
    Y.rotation.x = -Math.PI / 2, Y.position.set(Z, 3.9, Tt), r.add(Y), h.push({ id: `proj-${v.id}`, label: v.title, prompt: `Inspect ${v.title}`, x: Z, y: 4.5, z: Tt, radius: 4.8, type: "project", payload: { project: v }, active: !0 });
  }), Rt({ id: "archive-spire", label: "Archive Spire", subtitle: "High Pedestal", x: -55.5, y: 7.4, z: -34, radius: 3.4, color: "#FFE6A3" }, 9, 4.1), Gt("br-archive-spire", -49.5, 3.8, -29.5, -53.8, 7.5, -32.8, 3, 2.4), Rt({ id: "workshop", label: "The Workshop", subtitle: "Creative Laboratory", x: 40, y: 2.5, z: -22, radius: 16, color: "#3DE0A8" }, 15, 3.7), Gt("br-origin-workshop", 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6), [-4.5, 0, 4.5].forEach((v, P) => {
    const I = _(qg(P)), k = new B(g(new qt(3.85, 2.4, 0.1)), R);
    k.position.set(40 + v, 5.2 + (P === 1 ? 0.25 : 0), -25.6 + Math.abs(v) * 0.25), k.rotation.y = -v * 0.09;
    const Z = new B(g(new Be(3.68, 2.24)), p(new ee({ map: I })));
    Z.position.z = 0.06, k.add(Z), r.add(k);
  });
  const nl = new B(g(new qt(6.6, 0.16, 2.5)), p(new $s({ color: "#1B3440", roughness: 0.16, metalness: 0.58, transparent: !0, opacity: 0.88 })));
  nl.position.set(40, 3.7, -21.8), r.add(nl), [-2.35, 2.35].forEach((v) => {
    const P = new B(g(new qt(0.18, 1.15, 1.55)), R);
    P.position.set(40 + v, 3.1, -21.8), r.add(P);
    const I = new B(g(new qt(0.32, 0.1, 1.9)), at);
    I.position.set(40 + v, 2.56, -21.8), r.add(I);
  });
  const il = new B(g(new qt(4.6, 0.1, 0.12)), tt);
  il.position.set(40, 2.95, -21.8), r.add(il), ct(40, 2.84, -21.8, 3.3, 1.4, 0.62), [-4.5, 0, 4.5].forEach((v) => {
    const P = new B(g(new ge(0.03, 0.08, 1.85, 8)), p(new ee({ color: "#3DE0A8", transparent: !0, opacity: 0.24, depthWrite: !1 })));
    P.position.set(40 + v, 4.55, -25.4 + Math.abs(v) * 0.25), r.add(P);
  });
  const sl = _(qn(512, 192, (v, P, I) => {
    v.fillStyle = "#0D1724", v.fillRect(0, 0, P, I);
    for (let k = 0; k < 5; k++) for (let Z = 0; Z < 14; Z++)
      v.fillStyle = (k + Z) % 7 === 0 ? "#3DE0A8" : (k + Z) % 5 === 0 ? "#FFE6A3" : "#263848", v.fillRect(20 + Z * 34, 22 + k * 30, 26, 22);
  })), rl = new B(g(new qt(4.6, 0.12, 1.75)), p(new me({ map: sl, emissive: "#183C42", emissiveMap: sl, emissiveIntensity: 0.55, roughness: 0.42 })));
  rl.position.set(40, 3.85, -21.8), r.add(rl);
  const ol = (i?.techStack ?? [
    { id: "react", name: "React", role: "UI" },
    { id: "ts", name: "TS", role: "Types" },
    { id: "css", name: "CSS3", role: "Motion" },
    { id: "js", name: "JS", role: "Core" },
    { id: "vite", name: "Vite", role: "Build" },
    { id: "git", name: "Git", role: "Ship" }
  ]).slice(0, 6);
  ol.forEach((v, P) => {
    const I = (P - (ol.length - 1) * 0.5) * 2.15, k = _(qn(220, 72, (Yt, ie, be) => {
      Yt.fillStyle = "rgba(8, 20, 30, 0.9)", Yt.beginPath(), Yt.roundRect(4, 4, ie - 8, be - 8, 12), Yt.fill(), Yt.strokeStyle = P % 2 ? "rgba(255,230,163,0.58)" : "rgba(61,224,168,0.58)", Yt.lineWidth = 2.5, Yt.stroke(), Yt.fillStyle = "#E4F5FF", Yt.font = '600 24px "Space Grotesk", sans-serif', Yt.textAlign = "center", Yt.fillText(v.name, ie / 2, 44);
    })), Z = 7.2, Tt = -25.7, Ft = new B(g(new Be(1.78, 0.58)), p(new ee({ map: k, transparent: !0, side: 2 })));
    Ft.position.set(40 + I, Z, Tt), r.add(Ft);
    const Ot = new B(
      g(new ge(0.012, 0.042, Z - 6.45, 6)),
      p(new ee({ color: P % 2 ? "#FFE6A3" : "#3DE0A8", transparent: !0, opacity: 0.22, depthWrite: !1 }))
    );
    Ot.position.set(40 + I, 6.45 + (Z - 6.45) * 0.5, Tt), r.add(Ot);
  }), h.push({ id: "workshop-console", label: "The Workshop", prompt: "Explore Skills & Services", x: 40, y: 3.4, z: -21.8, radius: 5.5, type: "workshop", active: !0 });
  const _n = new ye();
  _n.position.set(56.5, 7.55, -26.5), _n.rotation.y = -0.9;
  const cu = _(qn(512, 512, (v, P, I) => {
    const k = P / 2, Z = I / 2, Tt = v.createRadialGradient(k, Z, 40, k, Z, 244);
    Tt.addColorStop(0, "#0C1826"), Tt.addColorStop(1, "#060D16"), v.fillStyle = Tt, v.beginPath(), v.arc(k, Z, 242, 0, Math.PI * 2), v.fill(), v.strokeStyle = "rgba(235,211,149,0.52)", v.lineWidth = 3, v.beginPath(), v.arc(k, Z, 212, 0, Math.PI * 2), v.stroke(), v.beginPath(), v.arc(k, Z, 148, 0, Math.PI * 2), v.stroke();
    for (let Ft = 0; Ft < 60; Ft++) {
      const Ot = Ft / 60 * Math.PI * 2, Yt = Ft % 5 === 0 ? 196 : 204;
      v.strokeStyle = Ft % 5 === 0 ? "#FFE6A3" : "rgba(228,245,255,0.45)", v.lineWidth = Ft % 5 === 0 ? 3.5 : 1.5, v.beginPath(), v.moveTo(k + Math.cos(Ot) * Yt, Z + Math.sin(Ot) * Yt), v.lineTo(k + Math.cos(Ot) * 212, Z + Math.sin(Ot) * 212), v.stroke();
    }
    v.fillStyle = "#E4F5FF", v.font = "700 30px Georgia, serif", v.textAlign = "center", v.textBaseline = "middle", ["XII", "XI", "X", "IX", "VIII", "VII", "VI", "V", "IV", "III", "II", "I"].forEach((Ft, Ot) => {
      const Yt = Ot / 12 * Math.PI * 2 - Math.PI / 2;
      v.fillText(Ft, k + Math.cos(Yt) * 173, Z + Math.sin(Yt) * 173);
    });
  }));
  _n.add(new B(g(new Mn(2.38, 48)), p(new ee({ map: cu, side: 2 })))), _n.add(new B(g(new Ne(2.44, 0.14, 14, 56)), tt)), _n.add(new B(g(new Ne(2.6, 0.06, 10, 56)), R));
  const al = new B(g(new Ne(2.92, 0.032, 8, 56)), Mt);
  _n.add(al);
  const hu = p(new me({ color: "#C48A5A", emissive: "#3D2714", emissiveIntensity: 0.22, roughness: 0.28, metalness: 0.9 })), wo = new B(g(ao(0.72, 16, 0.34, 0.06)), tt);
  wo.position.set(-0.56, -0.34, 0.05);
  const Eo = new B(g(ao(0.5, 12, 0.22, 0.06)), hu);
  Eo.position.set(0.52, 0.42, 0.05);
  const To = new B(g(ao(0.36, 10, 0.14, 0.06)), tt);
  To.position.set(0.68, -0.44, 0.05), _n.add(wo, Eo, To);
  const cr = new B(g(new qt(0.085, 1.56, 0.05)), p(new ee({ color: "#FFE6A3" })));
  cr.geometry.translate(0, 0.68, 0), cr.position.z = 0.12;
  const hr = new B(g(new qt(0.115, 1.04, 0.05)), Mt);
  hr.geometry.translate(0, 0.44, 0), hr.position.z = 0.16;
  const ur = new B(g(new qt(0.032, 1.82, 0.03)), p(new ee({ color: "#FFBE6B" })));
  ur.geometry.translate(0, 0.72, 0), ur.position.z = 0.19, _n.add(cr, hr, ur), _n.add(new B(g(new ge(0.11, 0.11, 0.24, 14)).rotateX(Math.PI / 2), tt));
  const ll = new B(g(new Mn(2.38, 48)), p(new $s({ color: "#D2EEFF", roughness: 0.08, metalness: 0.1, transparent: !0, opacity: 0.1, clearcoat: 1 })));
  ll.position.z = 0.22, _n.add(ll);
  const cl = new fn("#FFE6A3", 2.1, 15, 1.5);
  cl.position.set(0, 0, 2.2), _n.add(cl), r.add(_n), h.push({ id: "backwards-clock", label: "Chrono-Reverse Dial", prompt: "Observe the backwards clock", x: 56.5, y: 5, z: -26.5, radius: 7.4, type: "clock", active: !0 }), Rt({ id: "workshop-spire", label: "Clock Spire", subtitle: "Floating Shard", x: 56.5, y: 4, z: -26.5, radius: 3.8, color: "#FFE6A3" }, 8, 5.2), Ut("br-workshop-spire", 49.4, 2.86, -24.1, 52.85, 4.46, -25.45, 2.8, !0);
  const bo = new B(g(new qt(3.2, 0.45, 1.2)), at);
  bo.position.set(53.05, 4.35, -25.5), bo.rotation.y = -0.35, r.add(bo), Rt({ id: "wishing-well", label: "The Wishing Well", subtitle: "Send a Message to the Sky", x: 0, y: 1.5, z: -56, radius: 14, color: "#FFE6A3" }, 14, 6.3), Gt("br-origin-well", 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);
  const jn = new ye();
  jn.position.set(0, 1.85, -56);
  const hl = new B(g(new ge(2.55, 2.75, 1.55, 24)), at);
  hl.position.y = 0.78;
  const uu = g(new qt(0.68, 0.38, 0.42)), Ao = new Ba(uu, at, 48), dr = new Fe();
  let du = 0;
  for (let v = 0; v < 2; v++)
    for (let I = 0; I < 24; I++) {
      const k = I / 24 * Math.PI * 2 + v * (Math.PI / 24);
      dr.position.set(Math.cos(k) * 2.74, 0.3 + v * 0.44, Math.sin(k) * 2.74), dr.rotation.set(0, -k + Math.PI / 2, 0), dr.updateMatrix(), Ao.setMatrixAt(du++, dr.matrix);
    }
  Ao.instanceMatrix.needsUpdate = !0;
  const Co = new B(g(new Ne(2.68, 0.28, 12, 36)), rt);
  Co.rotation.x = Math.PI / 2, Co.position.y = 1.58;
  const Ro = new B(g(new Mn(2.5, 32)), Pt);
  Ro.rotation.x = -Math.PI / 2, Ro.position.y = 1.48;
  const Po = new B(g(new ge(0.08, 0.08, 5.2, 8)), It);
  Po.rotation.z = Math.PI / 2, Po.position.y = 4.55;
  const ul = new B(g(new ge(0.025, 0.025, 2, 6)), tt);
  ul.position.y = 3.55;
  const dl = new B(g(new ge(0.32, 0.24, 0.48, 10)), It);
  dl.position.y = 2.4;
  const fl = new B(g(new ge(0.015, 0.015, 0.65, 6)), R);
  fl.position.set(0, 4.18, 0.9);
  const pl = new B(g(new Yn(0.18, 0)), p(new ee({ color: "#FFE6A3" })));
  pl.position.set(0, 3.82, 0.9);
  const ml = new B(g(new Dn(0.24, 0.16, 6)), R);
  ml.position.set(0, 3.98, 0.9), jn.add(hl, Ao, Co, Ro, Po, ul, dl, fl, pl, ml), [-2.5, 2.5].forEach((v) => {
    const P = new B(g(new qt(0.36, 3.7, 0.36)), It);
    P.position.set(v, 3.25, 0), jn.add(P);
    const I = new B(g(new qt(0.18, 1.1, 0.18)), It);
    I.position.set(v * 0.85, 4.25, 0), I.rotation.z = v > 0 ? 0.68 : -0.68, jn.add(I);
  });
  const gl = new B(g(new Dn(4.05, 1.85, 6)), It);
  gl.position.y = 5.45;
  const fr = new B(g(new Ne(3.88, 0.07, 6, 6)), tt);
  fr.rotation.x = Math.PI / 2, fr.rotation.z = Math.PI / 6, fr.position.y = 4.58, jn.add(gl, fr);
  const vl = new fn("#78DCE8", 2.8, 18, 1.4);
  vl.position.y = 2.4, jn.add(vl);
  const _l = new fn("#FFE6A3", 3.4, 22, 1.3);
  _l.position.set(0, 3.7, 1.2), jn.add(_l), ct(0, 1.84, -56, 4.2, 4.2, 0.68), r.add(jn);
  const fu = _(qn(128, 128, (v, P, I) => {
    const k = v.createLinearGradient(0, I, 0, 0);
    k.addColorStop(0, "#FFAE42"), k.addColorStop(0.35, "#FFE08A"), k.addColorStop(1, "#FFF4CE"), v.fillStyle = k, v.fillRect(0, 0, P, I), v.strokeStyle = "rgba(130, 72, 24, 0.28)", v.lineWidth = 3;
    for (let Z = 22; Z < I; Z += 22)
      v.beginPath(), v.moveTo(0, Z), v.lineTo(P, Z), v.stroke();
  })), xl = [];
  for (let v = 0; v < 22; v++) {
    const P = new B(g(new ge(0.17, 0.12, 0.3, 12)), p(new ee({ map: fu, transparent: !0, opacity: 0.9 }))), I = v / 22 * Math.PI * 2, k = 5.6 + v % 4 * 3.2, Z = Math.cos(I) * k, Tt = -56 + Math.sin(I) * k;
    P.position.set(Z, 3.8 + v % 6 * 2.4, Tt), r.add(P), xl.push({ mesh: P, baseX: Z, baseZ: Tt, offset: v * 1.15, speed: 0.42 + Math.random() * 0.45 });
  }
  c.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 }), h.push({ id: "wishing-well", label: "The Wishing Well", prompt: "Leave a wish (Email / Brief)", x: 0, y: 2.8, z: -56, radius: 5.5, type: "wishing-well", active: !0 }), Rt({ id: "waterfall-ledge", label: "Misty Waterfall", subtitle: "Something Hides Behind It", x: -24, y: 2, z: -48, radius: 9.2, color: "#78DCE8" }, 12, 7.8), Gt("br-origin-wf", -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3);
  const Do = new B(g(new Ne(5.1, 1.35, 18, 36, Math.PI)), bt);
  Do.position.set(-24, 2.1, -52.2), Do.scale.set(1.12, 1.08, 1.65), r.add(Do), [-30.2, -17.8].forEach((v, P) => {
    const I = new B(g(La(2.6, 5.2 + P * 2.1, 3)), bt);
    I.scale.set(1.15, 1.35, 1.4), I.position.set(v, 3.6, -52.2), r.add(I);
  }), [-27.2, -24, -20.8].forEach((v, P) => {
    const I = new B(g(La(2.1 + (P === 1 ? 0.5 : 0), 8.2 + P * 2.3, 3)), bt);
    I.scale.set(1.25, 0.58, 1.05), I.position.set(v, 7.6 + (P === 1 ? 0.35 : 0), -52.4), r.add(I);
  });
  const Ml = t === "low" ? 60 : 120, pr = new Float32Array(Ml * 3);
  for (let v = 0; v < Ml; v++)
    pr[v * 3] = -24 + (Math.random() - 0.5) * 9, pr[v * 3 + 1] = 2.2 + Math.random() * 5.2, pr[v * 3 + 2] = -49.5 + (Math.random() - 0.5) * 1.6;
  const yl = g(new Te());
  yl.setAttribute("position", new Ce(pr, 3)), r.add(new Ei(yl, p(new Ci({ size: 0.28, map: F, color: "#E4F5FF", transparent: !0, opacity: 0.55, depthWrite: !1, blending: 2 }))));
  const Sl = new B(g(new Be(9.6, 16.5, 8, 16)), vt);
  Sl.position.set(-24, -0.8, -50.1);
  const Lo = new B(g(new Be(7.2, 8.2, 6, 12)), vt);
  Lo.position.set(-24, 3.6, -49.7), Lo.rotation.y = 0.04;
  for (let v = 0; v < 4; v++) {
    const P = new wi(p(new ai({ map: F, transparent: !0, opacity: 0.36, depthWrite: !1, blending: 2 })));
    P.position.set(-26.8 + v * 1.85, 2.6 + v % 2 * 0.45, -49.4), P.scale.set(5.4, 3.4, 1), r.add(P);
  }
  const Fo = new B(g(new Mn(5.6, 40)), Pt);
  Fo.rotation.x = -Math.PI / 2, Fo.position.set(-24, 2.38, -46.8), r.add(Sl, Lo, Fo), Rt({ id: "hidden-grotto", label: "Hidden Grotto", subtitle: "Behind the Waterfall", x: -24, y: 2.1, z: -57.5, radius: 5.8, color: "#FFE6A3" }, 10, 8.5, bt), Ut("wf-pass", -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, !0, "#253642");
  const wl = new fn("#3DE0A8", 5.2, 24, 1.25);
  wl.position.set(-24, 4.9, -56.2), r.add(wl);
  const El = new fn("#78DCE8", 2.6, 16, 1.3);
  El.position.set(-27.2, 4.2, -57.2), r.add(El);
  const Tl = new fn("#3DE0A8", 2.4, 16, 1.3);
  Tl.position.set(-20.8, 4.2, -57.2), r.add(Tl);
  const Io = new B(
    g(new ke(6.6, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56)),
    p(new me({ color: "#335B6A", emissive: "#143C4A", emissiveIntensity: 0.78, map: w.map, normalMap: w.normalMap, roughness: 0.62, side: 1 }))
  );
  Io.position.set(-24, 2, -57.5), Io.rotation.y = Math.PI * 0.5;
  for (let v = 0; v < 7; v++) {
    const P = v / 7 * Math.PI * 2, I = 3.1, k = 2 + Math.sqrt(Math.max(0.5, 6.6 * 6.6 - I * I)), Z = 0.95 + v % 3 * 0.35, Tt = new B(g(new Dn(0.28 + v % 2 * 0.12, Z, 8)), bt);
    Tt.rotation.x = Math.PI, Tt.position.set(-24 + Math.cos(P) * I, k - Z * 0.42, -57.5 + Math.sin(P) * I), r.add(Tt);
  }
  r.add(Io);
  const bl = new B(g(new ge(0.85, 1.15, 0.55, 16)), at);
  bl.position.set(-24, 2.58, -57.5), r.add(bl), [
    { x: -26.4, z: -56.4, h: 0.65, r: 0.28, c: "#3DE0A8", tilt: 0.14 },
    { x: -26, z: -56.7, h: 0.38, r: 0.16, c: "#78DCE8", tilt: -0.18 },
    { x: -21.6, z: -56.6, h: 0.58, r: 0.24, c: "#78DCE8", tilt: -0.12 },
    { x: -22.1, z: -56.9, h: 0.34, r: 0.14, c: "#3DE0A8", tilt: 0.22 }
  ].forEach((v) => {
    const P = new bn([
      new b(0, 0, 0),
      new b(Math.sin(v.tilt) * v.h * 0.4, v.h * 0.5, 0),
      new b(Math.sin(v.tilt) * v.h * 0.85, v.h, 0)
    ]), I = new ye();
    I.position.set(v.x, 2.32, v.z), I.add(new B(g(li(P, 6, v.r * 0.22, v.r * 0.12, 7)), p(new me({ color: "#B4CFD8", roughness: 0.7 }))));
    const k = new B(g(new Dn(v.r, v.r * 0.58, 12, 1, !0)), p(new me({ color: v.c, emissive: v.c, emissiveIntensity: 0.55, roughness: 0.4, side: 2 })));
    k.position.set(Math.sin(v.tilt) * v.h * 0.85, v.h + v.r * 0.18, 0), k.rotation.z = -v.tilt * 0.6;
    const Z = new B(g(new Mn(v.r * 0.94, 12)), p(new ee({ color: "#E4F5FF", transparent: !0, opacity: 0.5 })));
    Z.rotation.x = Math.PI / 2, Z.position.set(k.position.x, v.h + 0.04, 0), I.add(k, Z), r.add(I), ct(v.x, 2.28, v.z, v.r * 1.4, v.r * 1.4, 0.5);
  }), Rt({ id: "unknown", label: "The Unknown", subtitle: "Sanctuary Behind the Mist", x: 0, y: 9.5, z: -108, radius: 17, color: "#78DCE8" }, 20, 9.2), Gt("br-well-unknown", 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);
  const Uo = [];
  for (let v = 0; v < 6; v++) {
    const P = v / 6, I = (v + 0.85) / 6;
    Uo.push({ ...Ut(`quantum-${v}`, -46 + 12 * P, 4 + 5.7 * P, -38 - 58 * P, -46 + 12 * I, 4 + 5.7 * I, -38 - 58 * I, 3, !1, "#2E4354"), visibleAlpha: 0 });
  }
  const Jn = new ye();
  Jn.position.set(0, 9.8, -108.5);
  const Al = new B(g(new qt(11.8, 0.32, 5.2)), at);
  Al.position.set(0, 0.16, 1.1);
  const Cl = new B(g(new qt(10.6, 0.32, 4)), rt);
  Cl.position.set(0, 0.48, 0.6);
  const No = new B(g(new qt(1.65, 8.6, 1.65)), at);
  No.position.set(-3.55, 4.5, 0);
  const Rl = No.clone();
  Rl.position.x = 3.55;
  const Bo = new B(g(new qt(0.42, 8, 1.95)), R);
  Bo.position.set(-3.55, 4.5, 0.08);
  const Pl = Bo.clone();
  Pl.position.x = 3.55;
  const Dl = new B(g(new qt(10.2, 1.65, 2)), at);
  Dl.position.set(0, 8.65, 0);
  const Ll = new B(g(new qt(11, 0.32, 2.55)), R);
  Ll.position.set(0, 9.55, 0.05);
  const Fl = new B(g(new qt(9.8, 0.12, 2.1)), tt);
  Fl.position.set(0, 7.82, 0.05);
  const zo = new B(g(new qt(0.1, 7.6, 0.1)), Mt);
  zo.position.set(-2.74, 4.2, 0.88);
  const Il = zo.clone();
  Il.position.x = 2.74;
  const mr = new B(g(new qt(0.24, 7.4, 0.55)), tt);
  mr.position.set(0, 4.1, 0.12), Jn.add(Al, Cl, No, Rl, Bo, Pl, Dl, Ll, Fl, zo, Il, mr), [-5.6, 5.6].forEach((v) => Zt(v, 9.8, -105.8, !0));
  const Ul = p(new me({ color: "#1B2C3E", emissive: "#0E2034", emissiveIntensity: 0.35, roughness: 0.5, metalness: 0.54 })), Oi = new B(g(new qt(2.78, 7.6, 0.52)), Ul);
  Oi.position.set(-1.39, 4.1, 0);
  const ki = new B(g(new qt(2.78, 7.6, 0.52)), Ul);
  ki.position.set(1.39, 4.1, 0), Jn.add(Oi, ki);
  const Oo = [];
  for (let v = 0; v < 5; v++) {
    const P = (v - 2) * 1.48, I = new B(g(new Ne(0.36, 0.05, 8, 24)), tt);
    I.position.set(P, 8.65, 1.02), Jn.add(I);
    const k = e.length > v, Z = new B(
      g(new Yn(0.28, 1)),
      p(new me({
        color: k ? "#3DE0A8" : "#0A1014",
        emissive: k ? "#3DE0A8" : "#000000",
        emissiveIntensity: k ? 2 : 0,
        roughness: k ? 0.16 : 0.9,
        metalness: k ? 0.2 : 0.04
      }))
    );
    Z.position.set(P, 8.65, 1.06), Jn.add(Z), Oo.push(Z);
  }
  const Rs = new fn("#78DCE8", n ? 4.2 : 2.6, 32, 1.3);
  Rs.position.set(0, 4.8, 4.2), Jn.add(Rs);
  for (let v = 0; v < 4; v++) {
    const P = new wi(p(new ai({ map: Et, color: "#78DCE8", transparent: !0, opacity: 0.34, depthWrite: !1 })));
    P.position.set((v - 1.5) * 4.2, 1.3, 2.5 + v % 2 * 1.2), P.scale.set(10, 4, 1), Jn.add(P);
  }
  r.add(Jn);
  const Nl = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  n ? mr.visible = !1 : c.push(Nl), h.push({ id: "unknown-door", label: "The Locked Iris Gate", prompt: "Inspect the 5-Socket Seal", x: 0, y: 11.2, z: -106.5, radius: 5.5, type: "unknown-door", active: !n });
  const Rn = new ye();
  Rn.position.set(0, 9.8, -118);
  const Bl = new B(g(new ge(5.2, 5.6, 0.45, 40)), at);
  Bl.position.y = 0.22;
  const zl = new B(g(new ge(3.8, 4.2, 0.45, 40)), rt);
  zl.position.y = 0.65;
  const Gi = 4.55;
  [-2.62, 2.62].forEach((v) => {
    const P = new B(g(new qt(0.28, 3.8, 0.38)), R);
    P.position.set(v, 2.75, 0);
    const I = new B(g(new qt(0.1, 3.4, 0.42)), tt);
    I.position.set(v, 2.75, 0);
    const k = new B(g(new ge(0.32, 0.44, 0.36, 10)), tt);
    k.position.set(v, 1, 0);
    const Z = new B(g(new ge(0.24, 0.24, 0.32, 12)).rotateZ(Math.PI / 2), tt);
    Z.position.set(v * 0.94, Gi, 0), Rn.add(P, I, k, Z);
  });
  const Ol = new B(g(new Mn(2.15, 64)), oe);
  Ol.position.y = Gi;
  const ko = new B(g(new Ne(2.18, 0.075, 12, 64)), tt);
  ko.position.y = Gi;
  const gr = new B(g(new Ne(2.44, 0.048, 12, 64)), Mt);
  gr.position.y = Gi, gr.rotation.x = Math.PI * 0.42;
  const vr = new B(g(new Ne(2.7, 0.036, 10, 64)), tt);
  vr.position.y = Gi, vr.rotation.y = Math.PI * 0.35;
  const kl = new fn("#3DE0A8", 2.8, 24, 1.4);
  kl.position.y = Gi;
  const Gl = new fn("#3DE0A8", 2.8, 14, 1.3);
  Gl.position.set(0, 2.1, 0.4), Rn.add(Gl);
  for (let v = 0; v < 4; v++) {
    const P = v * (Math.PI * 0.5) + Math.PI * 0.25, I = Math.cos(P) * 5.9, k = Math.sin(P) * 5.9, Z = 2.6 + v % 2 * 0.8, Tt = new B(g(new qt(0.55, Z, 0.55)), at);
    Tt.position.set(I, Z * 0.5, k);
    const Ft = new B(g(new qt(0.72, 0.14, 0.72)), tt);
    Ft.position.set(I, Z + 0.07, k);
    const Ot = new B(g(new ge(0.035, 0.06, 0.36, 8)), tt);
    Ot.position.set(I, Z + 0.3, k);
    const Yt = new B(g(new Yn(0.18, 0)), p(new me({ color: v % 2 ? "#FFE6A3" : "#3DE0A8", emissive: v % 2 ? "#FFE6A3" : "#3DE0A8", emissiveIntensity: 0.95, roughness: 0.12 })));
    Yt.scale.set(0.75, 1.35, 0.75), Yt.position.set(I, Z + 0.56, k);
    const ie = new B(g(new qt(0.08, 0.03, 1.15)), Mt);
    ie.position.set(Math.cos(P) * 4.32, 0.46, Math.sin(P) * 4.32), ie.rotation.y = -P + Math.PI / 2, Rn.add(Tt, Ft, Ot, Yt, ie);
  }
  Rn.add(Bl, zl, Ol, ko, gr, vr, kl), Rn.visible = n, r.add(Rn), h.push({ id: "sanctuary-core", label: "Heart of the Iris", prompt: "Awaken the Universe (Secret Ending)", x: 0, y: 11.4, z: -115.5, radius: 5.5, type: "sanctuary-core", active: n }), Rt({ id: "astronaut-ledge", label: "Outer Drift Ledge", subtitle: "Quiet Orbit", x: 46, y: 4.5, z: -2, radius: 5.4, color: "#78DCE8" }, 10, 10.4, kt), Gt("br-workshop-astro", 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);
  const On = new ye();
  On.position.set(46.2, 7.6, -2);
  const Ps = p(new me({ color: "#DAE4EE", roughness: 0.62, metalness: 0.14 })), _r = p(new me({ color: "#394654", roughness: 0.55, metalness: 0.45 })), pu = new B(g(new ge(0.46, 0.42, 1.05, 16)), Ps), Vl = new B(g(new qt(0.56, 0.42, 0.16)), R);
  Vl.position.set(0, 0.16, 0.42), ["#3DE0A8", "#FFE6A3", "#78DCE8"].forEach((v, P) => {
    const I = new B(g(new qt(0.08, 0.08, 0.04)), p(new ee({ color: v })));
    I.position.set((P - 1) * 0.14, 0.22, 0.52), On.add(I);
  });
  const Hl = new B(g(new ke(0.48, 24, 20)), Ps);
  Hl.position.y = 0.96;
  const Go = new B(g(new Ne(0.43, 0.06, 10, 24)), tt);
  Go.rotation.x = Math.PI / 2, Go.position.y = 0.56;
  const Vo = new B(g(new ke(0.39, 24, 18)), p(new $s({ color: "#0A2230", roughness: 0.04, metalness: 0.96, clearcoat: 1, envMapIntensity: 2.2 })));
  Vo.position.set(0, 0.98, 0.24), Vo.scale.set(0.95, 0.78, 0.76);
  const Wl = new B(g(new qt(0.76, 0.96, 0.46)), Ps);
  Wl.position.set(0, 0.1, -0.52);
  const Xl = new B(g(new qt(0.62, 0.36, 0.5)), R);
  Xl.position.set(0, 0.28, -0.54);
  const ql = new B(g(new ge(0.015, 0.015, 0.92, 6)), R);
  ql.position.set(-0.28, 0.98, -0.52);
  const Yl = new B(g(new ke(0.07, 8, 8)), p(new ee({ color: "#FFE6A3" })));
  Yl.position.set(-0.28, 1.44, -0.52), [-1, 1].forEach((v) => {
    const P = new B(g(new ke(0.19, 14, 12)), _r);
    P.position.set(v * 0.52, 0.38, 0);
    const I = new B(g(new ps(0.115, 0.44, 6, 10)), Ps);
    I.position.set(v * 0.65, 0.14, 0.14), I.rotation.set(0.3, 0, v * -0.34);
    const k = new B(g(new Ne(0.11, 0.025, 8, 14)), tt);
    k.position.set(v * 0.74, -0.06, 0.22), k.rotation.x = Math.PI / 2;
    const Z = new B(g(new ke(0.12, 12, 10)), _r);
    Z.position.set(v * 0.75, -0.08, 0.23), On.add(k);
    const Tt = new B(g(new ps(0.145, 0.5, 6, 10)), Ps);
    Tt.position.set(v * 0.23, -0.82, 0.08 * v), Tt.rotation.x = v * 0.16;
    const Ft = new B(g(new Ne(0.15, 0.03, 8, 18)), _r);
    Ft.position.set(v * 0.23, -0.82, 0.08 * v), Ft.rotation.x = Math.PI / 2;
    const Ot = new B(g(new ps(0.13, 0.18, 6, 10)).rotateX(Math.PI / 2), _r);
    Ot.position.set(v * 0.23, -1.22, 0.14 + 0.08 * v), On.add(P, I, Z, Tt, Ft, Ot);
  });
  const $l = new B(g(new ge(0.08, 0.14, 0.48, 8)), R);
  $l.position.set(44.1, 4.98, -1.35), r.add($l);
  const mu = new B(g(new _s(new bn([
    new b(-0.3, -0.1, -0.35),
    new b(-1.05, -1.55, 0.18),
    new b(-1.65, -2.18, 0.48),
    new b(-2.1, -2.38, 0.65)
  ]), 18, 0.022, 6, !1)), tt), Ho = new wi(p(new ai({ map: S, transparent: !0, opacity: 0.72, depthWrite: !1, blending: 2 })));
  Ho.position.set(-0.28, 1.44, -0.52), Ho.scale.set(0.65, 0.65, 1);
  const Zl = new fn("#78DCE8", 2.8, 14, 1.4);
  Zl.position.set(0.8, 1.4, 2.2), On.rotation.z = 0.08, On.add(pu, Vl, Hl, Go, Vo, Wl, Xl, ql, Yl, Ho, mu, Zl), r.add(On), ct(46.2, 4.82, -2, 1.25, 1.25, 0.45), h.push({ id: "floating-astronaut", label: "The Drifting Astronaut", prompt: "Listen to the radio signal", x: 46.2, y: 6.2, z: -2, radius: 6.2, type: "astronaut", active: !0 });
  const kn = [new b(14.2, 0.35, 6.2), new b(-15.5, 0.35, 7.4), new b(31, 2.8, -14.5)], Kn = new ye();
  Kn.position.copy(kn[0]), Kn.rotation.y = -0.85;
  const jl = new B(g(new qt(2.35, 3.8, 0.24)), tt);
  jl.position.y = 1.9;
  const Jl = new B(g(new qt(1.75, 3.3, 0.28)), R);
  Jl.position.y = 1.85, Kn.add(jl, Jl), r.add(Kn);
  const Ds = { id: "shifting-door", label: "The Restless Door", prompt: "Step closer to the shifting door", x: kn[0].x, y: kn[0].y + 1.5, z: kn[0].z, radius: 4, type: "shifting-door", active: !0 };
  h.push(Ds);
  const gu = [
    { id: "frag-origin", x: -3.4, y: 1.9, z: -3.8, hex: "#3DE0A8" },
    { id: "frag-archive", x: -55.5, y: 9.2, z: -34, hex: "#78DCE8" },
    { id: "frag-waterfall", x: -24, y: 4.15, z: -57.5, hex: "#5AE8F5" },
    { id: "frag-workshop", x: 60.4, y: 5.8, z: -24.2, hex: "#FFE6A3" },
    { id: "frag-astronaut", x: 48.3, y: 6, z: -1.4, hex: "#3DE0A8" }
  ], Ls = /* @__PURE__ */ new Map();
  gu.forEach((v) => {
    const P = e.includes(v.id), I = zt(v.id, v.hex, 0.88);
    I.group.position.set(v.x, v.y, v.z), I.group.visible = !P, r.add(I.group), Ls.set(v.id, { id: v.id, group: I.group, ringA: I.ringA, ringB: I.ringB, baseY: v.y, collected: P }), h.push({ id: v.id, label: er[v.id]?.name ?? "Iris Fragment", prompt: `Collect ${er[v.id]?.name ?? "Iris Fragment"}`, x: v.x, y: v.y, z: v.z, radius: 3.5, type: "fragment", payload: { fragmentId: v.id }, active: !P });
  });
  const Kl = [];
  for (let v = 0; v < 24; v++) {
    const P = v / 24 * Math.PI * 2 + v * 0.45, I = 56 + Math.random() * 82;
    let k = Math.cos(P) * I, Z = -36 + Math.sin(P) * I;
    Math.abs(k + 24) < 15 && Z > -64 && Z < -28 && (k += 22);
    const Tt = -6 + Math.random() * 28, Ft = new B(g(La(0.9 + Math.random() * 1.7, v * 1.7, 3)), bt);
    Ft.position.set(k, Tt, Z), Ft.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3), r.add(Ft), Kl.push({ mesh: Ft, baseY: Tt, phase: Math.random() * 6.28 });
  }
  const Fs = t === "low" ? 2400 : t === "medium" ? 4800 : 8400, xr = g(new Be(0.11, 0.54, 1, 3));
  xr.translate(0, 0.27, 0);
  const Mr = xr.attributes.position;
  for (let v = 0; v < Mr.count; v++) Mr.setX(v, Mr.getX(v) * (1 - Mr.getY(v) / 0.54 * 0.85));
  const Ql = new Float32Array(Fs);
  for (let v = 0; v < Fs; v++) Ql[v] = Math.random();
  xr.setAttribute("aSeed", new Na(Ql, 1));
  const yr = new Ba(xr, j, Fs), Is = new Fe(), Sr = new ft();
  let Wo = 0;
  const wr = o.filter((v) => ["origin", "archive", "workshop", "wishing-well", "unknown"].includes(v.id)), vu = Math.floor(Fs / wr.length), _u = (v, P) => {
    for (const I of re) if (Math.hypot(v - I.x, P - I.z) < 1.25) return !0;
    for (const I of el) if (Math.hypot(v - I.x, P - I.z) < 4.5) return !0;
    return Math.hypot(v - 40, P + 21.8) < 3.8 || Math.hypot(v - 0, P + 56) < 3.6 || Math.hypot(v - 0, P + 118) < 6.4 || Math.abs(v) < 5.2 && P < -105.5 && P > -110.8 || Math.hypot(v - 0, P - 18.8) < 3.2 || Math.hypot(v - 56.5, P + 26.5) < 2.8;
  };
  wr.forEach((v) => {
    for (let P = 0; P < vu && Wo < Fs; P++) {
      const I = Math.random() * Math.PI * 2, k = Math.sqrt(Math.random()) * (v.radius - 1.3), Z = v.x + Math.cos(I) * k, Tt = v.z + Math.sin(I) * k;
      if (_u(Z, Tt)) continue;
      Is.position.set(Z, v.y + Math.cos(k / v.radius * Math.PI * 0.5) * 0.35, Tt), Is.rotation.set(0, Math.random() * Math.PI, 0);
      const Ft = 0.65 + Math.random() * 0.72;
      Is.scale.set(Ft, Ft, Ft), Is.updateMatrix(), yr.setMatrixAt(Wo++, Is.matrix);
    }
  }), yr.count = Wo, yr.instanceMatrix.needsUpdate = !0, r.add(yr);
  const Qn = t === "low" ? 1100 : t === "medium" ? 2400 : 3800, Er = new Float32Array(Qn * 3), Tr = new Float32Array(Qn * 3), tc = new Float32Array(Qn), ec = new Float32Array(Qn), nc = ["#FFE6A3", "#3DE0A8", "#78DCE8", "#E4F5FF"];
  let Je = 0;
  const ic = (v, P, I, k, Z) => {
    Er[Je * 3] = v, Er[Je * 3 + 1] = P, Er[Je * 3 + 2] = I, Sr.set(k), Tr[Je * 3] = Sr.r, Tr[Je * 3 + 1] = Sr.g, Tr[Je * 3 + 2] = Sr.b, tc[Je] = Math.random(), ec[Je] = Z, Je++;
  }, sc = Math.floor(Qn * 0.48);
  for (let v = 0; v < sc && Je < Qn; v++) {
    const P = 18 - Math.random() * 24, k = (Math.random() < 0.5 ? -1 : 1) * (1.2 + Math.pow(Math.random(), 0.75) * 10.5), Z = Math.min(1, Math.hypot(k, P) / 22);
    ic(k, Math.cos(Z * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.16, P, nc[v % 4], 0.34 + Math.random() * 0.4);
  }
  wr.forEach((v) => {
    const P = Math.floor((Qn - sc) / wr.length);
    for (let I = 0; I < P && Je < Qn; I++) {
      const k = Math.random() * Math.PI * 2, Z = 1.6 + Math.sqrt(Math.random()) * (v.radius - 2.2);
      ic(v.x + Math.cos(k) * Z, v.y + Math.cos(Z / v.radius * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.16, v.z + Math.sin(k) * Z, nc[(I + Je) % 4], 0.34 + Math.random() * 0.38);
    }
  });
  const Us = g(new Te());
  Us.setAttribute("position", new Ce(Er.subarray(0, Je * 3), 3)), Us.setAttribute("aColor", new Ce(Tr.subarray(0, Je * 3), 3)), Us.setAttribute("aSeed", new Ce(tc.subarray(0, Je), 1)), Us.setAttribute("aSize", new Ce(ec.subarray(0, Je), 1)), r.add(new Ei(Us, pt));
  const Xo = g(new Be(0.28, 0.28));
  Xo.translate(0.14, 0, 0);
  const rc = [], oc = t === "low" ? 12 : 20;
  for (let v = 0; v < oc; v++) {
    const P = v === 0, I = new ye(), k = new B(g(new ps(0.015, 0.12, 4, 6)).rotateX(Math.PI / 2), R), Z = p(new ee({ map: L, color: P ? "#FFE6A3" : v % 2 ? "#78DCE8" : "#3DE0A8", side: 2, transparent: !0, opacity: P ? 0.94 : 0.78, depthWrite: !1 })), Tt = new B(Xo, Z), Ft = new B(Xo, Z);
    Ft.scale.x = -1, I.add(k, Ft, Tt);
    const Ot = P ? new b(0.35, 2, 12.2) : v > oc * 0.65 ? new b((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new b((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    I.position.copy(Ot), r.add(I), rc.push({ group: I, leftWing: Ft, rightWing: Tt, origin: Ot, pos: Ot.clone(), scatterVel: new b(), phase: Math.random() * 6.28, speed: 0.36 + Math.random() * 0.45, radius: 1.8 + Math.random() * 3.8, isGuide: P });
  }
  const Ns = t === "low" ? 75 : t === "medium" ? 140 : 210, br = new Float32Array(Ns * 3), Vi = new Float32Array(Ns * 3), Ar = new Float32Array(Ns * 3);
  for (let v = 0; v < Ns; v++) {
    const P = (Math.random() - 0.5) * 110, I = 0.9 + Math.random() * 14, k = -34 + (Math.random() - 0.5) * 120;
    br[v * 3] = Vi[v * 3] = P, br[v * 3 + 1] = Vi[v * 3 + 1] = I, br[v * 3 + 2] = Vi[v * 3 + 2] = k;
    const Z = v % 2 === 0 ? new ft("#FFE6A3") : new ft("#3DE0A8");
    Ar[v * 3] = Z.r, Ar[v * 3 + 1] = Z.g, Ar[v * 3 + 2] = Z.b;
  }
  const Cr = g(new Te());
  Cr.setAttribute("position", new Ce(br, 3)), Cr.setAttribute("color", new Ce(Ar, 3)), r.add(new Ei(Cr, p(new Ci({ size: 0.24, map: S, vertexColors: !0, transparent: !0, opacity: 0.78, depthWrite: !1, blending: 2 }))));
  const ac = [], xu = (v = 1) => {
    for (let P = 0; P < Math.min(3, Math.max(1, v)); P++) {
      const I = new B(g(new Yn(0.36, 1)), p(new ee({ color: P % 2 ? "#FFE6A3" : "#E4F5FF" }))), k = new b(0, 3.6, -56), Z = new b((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      I.position.copy(k), r.add(I), ac.push({ mesh: I, startPos: k, targetPos: Z, progress: -P * 0.12, settled: !1 });
    }
  };
  let Hi = n ? 1 : 0, lc = !1, pi = 0, qo = 0, Yo = 0, mi = e.length / 5, Wi = 0, Xi = 0, sn = 0;
  const $o = (v) => {
    mi = Math.max(0, Math.min(1, v)), it.uniforms.uFragmentRatio.value = mi, $.uniforms.uFragmentRatio.value = mi, y.material.opacity = 0.14 + mi * 0.16;
  };
  $o(mi);
  const Mu = (v) => {
    const P = Ls.get(v);
    P && (P.collected = !0, P.group.visible = !1);
    const I = h.find((Z) => Z.id === v);
    I && (I.active = !1);
    const k = Array.from(Ls.values()).filter((Z) => Z.collected).length;
    $o(k / 5), Wi = 1, Oo.forEach((Z, Tt) => {
      const Ft = Tt < k, Ot = Z.material;
      Ot.emissiveIntensity = Ft ? 2 : 0, Ot.emissive.set(Ft ? "#3DE0A8" : "#000000"), Ot.color.set(Ft ? "#3DE0A8" : "#0A1014"), Ot.roughness = Ft ? 0.16 : 0.9;
    });
  }, yu = (v, P, I = 1) => {
    lt.uniforms.uRipples.value[qo].set(v, P, Yo, I), qo = (qo + 1) % 4;
  }, Su = (v) => {
    const P = Math.max(0, Math.min(1, v));
    [it, $, lt, j, vt, pt, oe, et, dt].forEach((Z) => {
      Z.uniforms.uDesaturate && (Z.uniforms.uDesaturate.value = P);
    }), pt.uniforms.uCollapse.value = P;
    const I = gt.attributes.position, k = P * P;
    for (let Z = 0; Z < G; Z++)
      I.setXYZ(Z, st[Z * 3] * (1 - k), st[Z * 3 + 1] + (14 - st[Z * 3 + 1]) * k, st[Z * 3 + 2] + (-45 - st[Z * 3 + 2]) * k);
    I.needsUpdate = !0;
  };
  let cc = !1;
  const wu = (v) => {
    sn = Math.max(0, Math.min(1, v)), !cc && sn > 0.01 && (cc = !0, vt.uniforms.uFrozenTime.value = Yo), vt.uniforms.uFreeze.value = Math.min(1, sn * 2.4), $.uniforms.uPupilMorph.value = sn, pt.uniforms.uAscend.value = sn, wt.visible = sn > 0.01;
    const P = Math.max(1, a.length - 1);
    a.forEach((I, k) => {
      if (k === 0) return;
      const Z = (k - 1) / P * Math.PI * 2 + sn * 0.45, Tt = 54, Ft = Math.cos(Z) * Tt, Ot = -52 + Math.sin(Z) * Tt;
      I.group.position.set(
        I.base.x + (Ft - I.base.x) * sn * 0.55,
        I.base.y + Math.sin(sn * Math.PI * 0.5 + k) * sn * 10,
        I.base.z + (Ot - I.base.z) * sn * 0.55
      );
    }), ne.opacity = sn * 0.92, _e.opacity = sn * 0.96, wt.scale.setScalar(1 + sn * 1.45);
  }, Eu = (v = !0) => {
    lc = !0, Rn.visible = !0, mr.visible = !1;
    const P = c.indexOf(Nl);
    P >= 0 && c.splice(P, 1);
    const I = h.find((Z) => Z.id === "unknown-door");
    I && (I.active = !1);
    const k = h.find((Z) => Z.id === "sanctuary-core");
    k && (k.active = !0), v || (Hi = 1, Oi.visible = !1, ki.visible = !1), Rs.intensity = 4.2, Rs.color.set("#3DE0A8");
  }, qi = { group: Kn, interactable: Ds, spotIdx: 0, cooldown: 0 }, Zo = new b(), Yi = new b();
  return {
    root: r,
    islands: o,
    slabs: l,
    colliders: c,
    interactables: h,
    grassMat: j,
    skyMat: it,
    oceanMat: lt,
    waterfallMat: vt,
    flowerMat: pt,
    fragments: Ls,
    doorSockets: Oo,
    doorLeft: Oi,
    doorRight: ki,
    sanctuaryGroup: Rn,
    quantumSteps: Uo,
    shiftingDoor: qi,
    unknownGateLight: Rs,
    giantEyeWorldPos: Xt,
    update: (v, P, I, k, Z = 0) => {
      Yo = v, [it, lt, vt, j, pt, $t, oe, Pt, et, dt].forEach((Y) => {
        Y.uniforms.uTime && (Y.uniforms.uTime.value = v);
      }), j.uniforms.uPlayerPos.value.copy(I), pt.uniforms.uPlayerPos.value.copy(I);
      const Tt = v * 0.045 + 0.55, Ft = Math.cos(Tt) * 86, Ot = -104 + Math.sin(Tt) * 42, Yt = 16.5 + Math.sin(v * 0.24) * 3, ie = Tt + 0.05, be = Math.cos(ie) * 86, Ze = -104 + Math.sin(ie) * 42;
      hn.position.set(Ft, Yt, Ot), hn.rotation.y = Math.atan2(-(Ze - Ot), be - Ft), hn.rotation.z = Math.cos(v * 0.24) * 0.08, z.rotation.z = Math.sin(v * 1.35) * 0.24, Bi.rotation.x = 1.18 + Math.sin(v * 1.1) * 0.12, E.rotation.x = -1.18 - Math.sin(v * 1.1) * 0.12, Wi > 0 ? (Wi = Math.max(0, Wi - P * 0.55), fi.intensity = 2.9 + Wi * 3.8, Lt.intensity = 1.95 + Wi * 0.85) : mi >= 1 ? (fi.color.set("#A8FFE0"), fi.intensity = 4.2 + Math.sin(v * 1.1) * 0.45, Lt.intensity = 2.3) : (fi.color.set("#3DE0A8"), fi.intensity = 2.9 + Math.sin(v * 0.8) * 0.25, Lt.intensity = 1.95 + mi * 0.35), Ct.rotation.y = v * 5e-3, Dt.opacity = 0.2 + Math.sin(v * 0.7) * 0.1, sn > 0.01 && wt.lookAt(I.x, Math.max(8, I.y), I.z);
      for (const Y of yt) Y.sprite.position.x = Y.baseX + Math.sin(v * 0.036 * Y.speed + Y.phase) * 14;
      for (const Y of xl) {
        const ce = (v * Y.speed + Y.offset) % 18;
        Y.mesh.position.set(Y.baseX + Math.sin(v * 0.65 + Y.offset) * 0.7, 3 + ce, Y.baseZ + Math.cos(v * 0.55 + Y.offset) * 0.7);
      }
      for (const Y of Vt)
        Y.delay -= P, Y.delay <= 0 && Y.timer < 0 && (Y.timer = 1.5, Y.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35)), Y.timer >= 0 && (Y.timer -= P, Y.mesh.position.addScaledVector(Y.vel, P), Y.mesh.material.opacity = Math.sin(Y.timer / 1.5 * Math.PI) * 0.85, Y.timer < 0 && (Y.mesh.material.opacity = 0, Y.delay = 7 + Math.random() * 11));
      for (const Y of Kl)
        Y.mesh.position.y = Y.baseY + Math.sin(v * 0.48 + Y.phase) * 0.65, Y.mesh.rotation.y += P * 0.04;
      cr.rotation.z = v * 0.58, hr.rotation.z = v * 0.075, ur.rotation.z = v * 1.45, al.rotation.z = -v * 0.18, wo.rotation.z = v * 0.55, Eo.rotation.z = -v * 0.85, To.rotation.z = v * 1.1, On.position.y = 7.45 + Math.sin(v * 0.72) * 0.45, On.rotation.y = -0.85 + Math.sin(v * 0.24) * 0.26, Rn.visible && (ko.rotation.z = v * 0.42, gr.rotation.y = -v * 0.35, vr.rotation.x = v * 0.26);
      let Ke = 0;
      Ls.forEach((Y) => {
        Y.collected || (Y.group.position.y = Y.baseY + Math.sin(v * 2 + Ke++) * 0.2, Y.group.rotation.y = v * 0.88, Y.ringA.rotation.x = v * 1.35, Y.ringB.rotation.z = -v * 1.05);
      });
      for (const Y of rc) {
        if (Y.isGuide) {
          Xi = Math.min(1, Xi + P * 0.08);
          const ze = 12.2 - Xi * 10.6, He = Math.sin(v * 1.15) * 1.15 * (1 - Xi * 0.5), gi = 1.9 + Math.sin(v * 2.6) * 0.45 + Xi * 1.1;
          Y.pos.lerp(Xi >= 1 ? new b(Math.cos(v * 0.85) * 3.8, 3.2 + Math.sin(v * 1.6) * 0.6, -2.5 + Math.sin(v * 0.85) * 3.8) : new b(He, gi, ze), Math.min(1, P * 3)), Y.group.position.copy(Y.pos), Y.group.rotation.y = Math.atan2(I.x - Y.pos.x, I.z - Y.pos.z) + Math.PI;
        } else {
          const ze = v * Y.speed + Y.phase, He = Y.pos.x - I.x, gi = Y.pos.z - I.z, Bs = Math.hypot(He, gi);
          if (Bs < 4.2 && Bs > 0.05) {
            const hc = (1 - Bs / 4.2) * 14 * P;
            Y.scatterVel.x += He / Bs * hc, Y.scatterVel.z += gi / Bs * hc, Y.scatterVel.y += 4.2 * P;
          }
          Y.scatterVel.multiplyScalar(Math.pow(0.25, P)), Y.pos.x += (Y.origin.x + Math.cos(ze) * Y.radius - Y.pos.x) * Math.min(1, P * 1.6) + Y.scatterVel.x * P, Y.pos.y += (Y.origin.y + Math.sin(ze * 1.8) * 0.7 - Y.pos.y) * Math.min(1, P * 1.6) + Y.scatterVel.y * P, Y.pos.z += (Y.origin.z + Math.sin(ze * 0.7) * Y.radius - Y.pos.z) * Math.min(1, P * 1.6) + Y.scatterVel.z * P, Y.group.position.copy(Y.pos), Y.group.rotation.y = -ze;
        }
        const ce = Math.sin(v * 15 + Y.phase) * 0.9;
        Y.leftWing.rotation.y = ce, Y.rightWing.rotation.y = -ce;
      }
      const Ue = Cr.attributes.position, Pn = Math.max(0, Math.min(1, (Z - 1.2) / 3.5));
      for (let Y = 0; Y < Ns; Y++) {
        const ce = Y * 3;
        if (Y < 24 && Pn > 0.01) {
          const ze = v * 0.55 + Y * 2.39, He = 2 + Y % 5 * 0.65;
          Ue.setXYZ(Y, Ue.getX(Y) + (I.x + Math.cos(ze) * He - Ue.getX(Y)) * P * 1.5 * Pn, Ue.getY(Y) + (I.y + 1.1 + Math.sin(v * 1.4 + Y) * 0.85 - Ue.getY(Y)) * P * 1.5 * Pn, Ue.getZ(Y) + (I.z + Math.sin(ze) * He - Ue.getZ(Y)) * P * 1.5 * Pn);
        } else
          Ue.setXYZ(Y, Ue.getX(Y) + (Vi[ce] + Math.sin(v * 0.25 + Y) * 1.6 - Ue.getX(Y)) * P * 0.6, Ue.getY(Y) + (Vi[ce + 1] + Math.sin(v * 0.4 + Y * 1.7) * 0.7 - Ue.getY(Y)) * P * 0.6, Ue.getZ(Y) + (Vi[ce + 2] + Math.cos(v * 0.22 + Y * 0.9) * 1.6 - Ue.getZ(Y)) * P * 0.6);
      }
      Ue.needsUpdate = !0, Cs.rotation.y = v * 0.025, Zo.set(-Math.sin(k), 0, -Math.cos(k)).normalize();
      for (const Y of Uo) {
        Yi.set(Y.slab.cx - I.x, 0, Y.slab.cz - I.z).normalize();
        const ce = Zo.dot(Yi) < 0.35 || Math.hypot(Y.slab.cx - I.x, Y.slab.cz - I.z) < 10;
        Y.visibleAlpha += ((ce ? 1 : 0) - Y.visibleAlpha) * Math.min(1, P * 4.5), Y.slab.active = Y.visibleAlpha > 0.3;
        const ze = Y.mesh.material;
        ze.opacity = Y.visibleAlpha, ze.transparent = Y.visibleAlpha < 0.99, Y.mesh.visible = Y.visibleAlpha > 0.03;
      }
      qi.cooldown = Math.max(0, qi.cooldown - P), Yi.set(Kn.position.x - I.x, 0, Kn.position.z - I.z);
      const ti = Yi.length();
      if (ti > 1 && (Yi.divideScalar(ti), Zo.dot(Yi) < -0.35 && qi.cooldown <= 0 && ti < 42 && (pi = (pi + 1) % kn.length, Kn.position.copy(kn[pi]), Ds.x = kn[pi].x, Ds.y = kn[pi].y + 1.5, Ds.z = kn[pi].z, qi.spotIdx = pi, qi.cooldown = 8)), lc && Hi < 1) {
        Hi = Math.min(1, Hi + P * 0.42);
        const Y = 1 - Math.pow(1 - Hi, 3);
        Oi.position.x = -1.39 - Y * 3.1, ki.position.x = 1.39 + Y * 3.1, Hi >= 1 && (Oi.visible = !1, ki.visible = !1);
      }
      for (const Y of ac) {
        if (Y.settled) {
          Y.mesh.scale.setScalar(0.7 + Math.sin(v * 2.5 + Y.targetPos.x) * 0.25);
          continue;
        }
        if (Y.progress += P * 0.24, Y.progress < 0) continue;
        const ce = Math.min(1, Y.progress), ze = 1 - Math.pow(1 - ce, 2.2);
        Y.mesh.position.lerpVectors(Y.startPos, Y.targetPos, ze), Y.mesh.position.x += Math.sin(ce * Math.PI * 3) * (1 - ce) * 2.8, ce >= 1 && (Y.settled = !0);
      }
    },
    setFragmentCollected: Mu,
    setFragmentRatio: $o,
    triggerRipple: yu,
    setWakeProgress: Su,
    setEndingProgress: wu,
    unlockUnknownDoor: Eu,
    launchWishStar: xu,
    dispose: () => {
      d.forEach((v) => v.dispose()), f.forEach((v) => v.dispose()), u.forEach((v) => v.dispose());
    }
  };
}
class fv {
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
  arrivalTitleTimer = null;
  readyFired = !1;
  tmpPos = new b();
  lookFwd = new b();
  toItem = new b();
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
    this.opts = t, this.save = ov(), typeof t.initialMuted == "boolean" && (this.save.muted = t.initialMuted), this.physics = new Bg(), this.audio = new Ug(this.save.muted), t.silentMount || (this.audio.init(), this.audio.playPortalWhoosh(!1)), this.player = {
      x: ds.x,
      y: ds.y,
      z: ds.z,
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
    }, this.scene = new qh(), this.scene.fog = new Xa("#0A1826", 72e-4), this.camera = new pn(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 480), this.camera.rotation.order = "YXZ", this.world = dv(t.config, this.save.quality, this.save.fragments, this.save.secretUnlocked, t.assetBase ?? "./"), this.scene.add(this.world.root), this.physics.islands = this.world.islands, this.physics.slabs = this.world.slabs, this.physics.colliders = this.world.colliders, this.ui = new cv(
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
      this.renderer = new z0({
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
      const o = new Ia(this.renderer), a = Yg();
      this.envRT = o.fromScene(a, 0.04), this.scene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.85, o.dispose();
    } catch {
    }
    this.save.quality === "high" && !r && (this.renderer.shadowMap.enabled = !0, this.renderer.shadowMap.type = 2), r || this.setupPostProcessing(), this.onResize(), this.bindEvents();
    try {
      this.renderer.compile(this.scene, this.camera);
    } catch {
    }
    this.camera.position.set(this.player.x, this.player.y + co, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch, this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), t.silentMount || this.presentWorld(), window.__IRIS_WORLD__ = {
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
      collectAll: () => an.forEach((o) => this.collectFragment(o)),
      triggerSecretEnding: () => this.startSecretEnding()
    }, this.lastFrameTime = performance.now(), this.rafId = window.requestAnimationFrame((o) => this.loop(o));
  }
  presentWorld() {
    if (!(this.presented || this.disposed)) {
      if (this.presented = !0, this.ui.el.classList.remove("is-silent-prep"), this.audio.init(), this.ui.revealScene(), this.ui.setArrivalHidden(!0), this.opts.reducedMotion) {
        this.ui.playArrivalTitle("You've finally arrived.", !0), this.arrivalTimer = window.setTimeout(() => {
          this.disposed || (this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.world.islands[0] ?? null));
        }, 900);
        return;
      }
      this.arrivalTitleTimer = window.setTimeout(() => {
        this.disposed || this.hasMoved || this.ui.playArrivalTitle("You've finally arrived.", !1);
      }, 5800), this.arrivalTimer = window.setTimeout(() => {
        this.disposed || this.hasMoved || (this.ui.setArrivalHidden(!1), this.ui.showZoneBanner(this.world.islands[0] ?? null));
      }, 9200), this.clockHintTimer = window.setTimeout(() => {
        !this.hasMoved && !this.disposed && this.ui.showSpawnControlsHint(!0);
      }, 9800);
    }
  }
  setMuted(t) {
    this.save.muted = !!t, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Ti(this.save);
  }
  startSecretEnding() {
    this.disposed || this.secretEnding || this.wakingUp || (this.secretEnding = !0, this.endingStart = performance.now(), this.save.secretSeen = !0, Ti(this.save), window.__IRIS_MARK_AWAKENED__?.(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.showSpawnControlsHint(!1), this.audio.fadeToSilence(4.5), this.ui.playArrivalTitle("Everything lived behind this eye.", !!this.opts.reducedMotion));
  }
  setupPostProcessing() {
    if (this.composer && (this.composer.dispose(), this.composer = null, this.bloomPass = null), this.save.quality === "low" || this.opts.reducedMotion) return;
    const t = new Sn(window.innerWidth, window.innerHeight, {
      type: 1016
    }), e = new Lg(this.renderer, t);
    e.addPass(new Fg(this.scene, this.camera));
    const n = new xs(
      new nt(window.innerWidth, window.innerHeight),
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
    this.hasMoved || (this.hasMoved = !0, this.arrivalTitleTimer !== null && (window.clearTimeout(this.arrivalTitleTimer), this.arrivalTitleTimer = null), this.arrivalTimer !== null && (window.clearTimeout(this.arrivalTimer), this.arrivalTimer = null), this.ui.setArrivalHidden(!1), this.ui.dimControlsHint(), this.audio.init());
  }
  toggleMute() {
    this.save.muted = !this.save.muted, this.audio.setMuted(this.save.muted), this.ui.setMuted(this.save.muted), Ti(this.save), this.opts.onMuteChange?.(this.save.muted);
  }
  setQuality(t) {
    this.save.quality = t, this.dprScale = 1, this.ui.setQuality(t), this.setupPostProcessing(), this.onResize(), Ti(this.save), this.ui.showToast(`Graphics: ${t.toUpperCase()}`);
  }
  resetProgress() {
    this.save.fragments = [], this.save.secretUnlocked = !1, this.save.secretSeen = !1, this.save.wishesSent = 0, Ti(this.save), this.ui.setFragmentCount(0, []), this.ui.showToast("Fragment progress reset — re-enter to restore every orb.");
  }
  collectFragment(t) {
    this.save.fragments.includes(t) || (this.save.fragments.push(t), this.world.setFragmentCollected(t), this.world.triggerRipple(this.player.x, this.player.z, 1.4), this.audio.playFragmentUnlock(), this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments), this.save.fragments.length >= an.length ? (this.save.secretUnlocked = !0, this.world.unlockUnknownDoor(!0), this.ui.showToast("All 5 Iris Fragments gathered — enter The Unknown Gate.", 4500)) : this.ui.showToast(`Iris Fragment collected (${this.save.fragments.length} / ${an.length})`), Ti(this.save));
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
    }), this.ui.showToast(`Copied for ${s} — wish released into the stars.`)), this.save.wishesSent += 1, Ti(this.save), this.audio.playWishRise(), this.world.launchWishStar(1), this.world.triggerRipple(0, -56, 1.2), this.ui.closeModal();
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
        this.dispose(), this.opts.onWakeUp?.({ muted: c, secretSeen: !0 });
        return;
      }
      this.rafId = window.requestAnimationFrame((c) => this.loop(c));
      return;
    }
    if (this.wakingUp) {
      const o = Math.min(1, (t - this.wakeStart) / (this.opts.reducedMotion ? 320 : 980));
      if (this.world.setWakeProgress(o), this.camera.fov = this.baseFov + o * 22, this.camera.updateProjectionMatrix(), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, 0), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), o >= 1) {
        const a = this.save.muted;
        this.dispose(), this.opts.onWakeUp?.({ muted: a, secretSeen: !1 });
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
          this.player.x = ds.x, this.player.y = ds.y, this.player.z = ds.z, this.player.vx = 0, this.player.vy = 0, this.player.vz = 0, this.player.respawning = !1, this.ui.revealScene();
        }, 520);
      });
    }
    this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + e : 0, this.rippleTimer += e, this.rippleTimer > 1.8 && this.player.movingSpeed > 1 && (this.rippleTimer = 0, this.world.triggerRipple(this.player.x, this.player.z, 0.72));
    const s = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(n * 1.1) * 0.02;
    this.camera.position.set(this.player.x, this.player.y + co + s, this.player.z), this.camera.rotation.y = this.player.yaw, this.camera.rotation.x = this.player.pitch;
    const r = this.player.movingSpeed > 8.5 ? this.baseFov + 6 : this.baseFov;
    if (Math.abs(this.camera.fov - r) > 0.1 && (this.camera.fov += (r - this.camera.fov) * Math.min(1, e * 6), this.camera.updateProjectionMatrix()), this.tmpPos.set(this.player.x, this.player.y, this.player.z), this.world.update(n, e, this.tmpPos, this.player.yaw, this.stillSeconds), this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + co, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw)), this.audio.tickFootsteps(e, this.player.movingSpeed, this.player.grounded);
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
        const _ = u * (1.25 - f * 0.45);
        _ < c && (c = _, l = h);
      }
      if (l?.id === "unknown-door") {
        const h = Math.max(0, an.length - this.save.fragments.length);
        l = { ...l, prompt: `Collect ${h} more Iris fragment${h === 1 ? "" : "s"} (${this.save.fragments.length}/${an.length})` };
      }
      this.activeInteractable = l, this.ui.setTargetInteractable(l);
    }
    this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera), this.readyFired || (this.readyFired = !0, this.opts.onReady?.()), this.rafId = window.requestAnimationFrame((o) => this.loop(o));
  }
  wakeUp() {
    this.disposed || this.wakingUp || this.secretEnding || (this.wakingUp = !0, this.wakeStart = performance.now(), document.pointerLockElement === this.ui.canvas && document.exitPointerLock?.(), this.audio.playPortalWhoosh(!0), this.ui.closePopovers(), this.ui.closeModal(), this.ui.setArrivalHidden(!0), this.ui.fadeToDark());
  }
  dispose() {
    this.disposed || (this.disposed = !0, window.cancelAnimationFrame(this.rafId), this.clockHintTimer !== null && window.clearTimeout(this.clockHintTimer), this.arrivalTimer !== null && window.clearTimeout(this.arrivalTimer), this.arrivalTitleTimer !== null && window.clearTimeout(this.arrivalTitleTimer), window.removeEventListener("keydown", this.boundKeyDown), window.removeEventListener("keyup", this.boundKeyUp), window.removeEventListener("resize", this.boundResize), document.removeEventListener("pointerlockchange", this.boundPointerLockChange), document.removeEventListener("mousemove", this.boundMouseMove), window.removeEventListener("mouseup", this.boundMouseUp), this.ui.canvas.removeEventListener("webglcontextlost", this.boundContextLost), this.envRT?.dispose(), this.world.dispose(), this.audio.dispose(), this.composer?.dispose(), this.renderer.dispose(), this.ui.dispose(), delete window.__IRIS_WORLD__);
  }
}
function pv() {
  if (typeof window > "u" || typeof document > "u") return !1;
  try {
    const t = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: !1 });
    return !!(t && typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext);
  } catch {
    return !1;
  }
}
function _v() {
  return pv();
}
function xv(i) {
  return new fv(i);
}
export {
  pv as isWebGL2Available,
  _v as isWebGLAvailable,
  xv as launchDreamWorld
};
